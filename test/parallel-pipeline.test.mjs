// 并行转写与并行翻译调度器回归测试：
// 覆盖 Semaphore、云端并行 ASR、并行翻译、ASR/翻译流水线解耦、单任务取消不影响同批其它任务、以及并发度设置。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'

import { encodeWav } from '../src/live-audio-core.js'
import { Semaphore, clampConcurrency } from '../src/concurrency.js'

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-parallel-'))
const onWindows = process.platform === 'win32'
process.env.HOME = home
process.env.USERPROFILE = home
process.env.PODWAVE_HOME = home
process.env.PODWAVE_DATA_DIR = path.join(home, '.podwave')
process.env.PODWAVE_MODELS_NO_PROJECT = '1'

if (onWindows) {
  process.env.PODWAVE_FFMPEG = 'podwave-test-no-ffmpeg'
  process.env.PODWAVE_FFPROBE = 'podwave-test-no-ffprobe'
} else {
  const binDir = path.join(home, 'bin')
  fs.mkdirSync(binDir, { recursive: true })
  const fakeFfmpegJs = path.join(binDir, 'fake-ffmpeg.mjs')
  const fakeFfprobeJs = path.join(binDir, 'fake-ffprobe.mjs')
  fs.writeFileSync(
    fakeFfmpegJs,
    `import fs from 'node:fs'
import path from 'node:path'
const argv = process.argv.slice(2)
if (argv.includes('segment')) {
  const src = argv[argv.indexOf('-i') + 1]
  const pattern = argv[argv.length - 1]
  const out = pattern.replace('%03d', '000')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.copyFileSync(src, out)
}
process.exit(0)
`,
    'utf8',
  )
  fs.writeFileSync(fakeFfprobeJs, `process.stdout.write('2.0\\n')\nprocess.exit(0)\n`, 'utf8')
  const ffmpegShim = path.join(binDir, 'ffmpeg')
  const ffprobeShim = path.join(binDir, 'ffprobe')
  fs.writeFileSync(ffmpegShim, `#!/bin/sh\nexec "${process.execPath}" "${fakeFfmpegJs}" "$@"\n`, 'utf8')
  fs.writeFileSync(ffprobeShim, `#!/bin/sh\nexec "${process.execPath}" "${fakeFfprobeJs}" "$@"\n`, 'utf8')
  fs.chmodSync(ffmpegShim, 0o755)
  fs.chmodSync(ffprobeShim, 0o755)
  process.env.PODWAVE_FFMPEG = ffmpegShim
  process.env.PODWAVE_FFPROBE = ffprobeShim
}

const { updateSection } = await import('../src/config.js')
const dsh = await import('../src/dsh.js')
const transcribe = await import('../src/transcribe.js')
const translate = await import('../src/translate.js')
const hostMod = await import('../src/host.js')

const { enqueueBatch, readTranscript, saveTranscript, stopAll } = transcribe
const { startTranslation, stopAllTranslations, translateWithApi, translateConcurrency } = translate

function writeWavFile(filePath, seconds = 2, seed = 1) {
  const len = Math.round(16000 * seconds)
  const samples = new Float32Array(len)
  for (let i = 0; i < len; i += 1) {
    samples[i] = Math.sin((i + seed * 97) * 0.015 * seed) * 0.25
  }
  const wav = Buffer.from(encodeWav(samples, 16000))
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, wav)
  return wav
}

async function waitJobsSettled(base, episodeIds, type = 'transcribe', timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs
  let items = []
  while (Date.now() < deadline) {
    const jobsBody = await (await fetch(`${base}/podwave/api/jobs`)).json()
    items = jobsBody.items || []
    const allDone = episodeIds.every((id) => {
      const job = items.find((j) => j.episodeId === id && j.type === type)
      return job && job.status !== 'queued' && job.status !== 'running'
    })
    if (allDone) return items
    await new Promise((resolve) => setTimeout(resolve, 25))
  }
  return items
}

function createHostHarness(llmState) {
  const effects = []
  let handler = null
  const ctx = {
    get: (name) => {
      if (name === 'connection') return { requestRejection: () => null }
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'deepseek', model: 'deepseek-chat' }) }
      if (name === 'llm') {
        return {
          prepareCall: async () => ({
            config: {},
            stream: async function* ({ messages, signal }) {
              llmState.active += 1
              llmState.maxActive = Math.max(llmState.maxActive, llmState.active)
              try {
                await llmState.onEnter?.()
                await new Promise((resolve, reject) => {
                  const timer = setTimeout(resolve, llmState.delayMs ?? 70)
                  if (signal) {
                    const onAbort = () => {
                      clearTimeout(timer)
                      reject(new Error('aborted'))
                    }
                    if (signal.aborted) onAbort()
                    else signal.addEventListener('abort', onAbort, { once: true })
                  }
                })
                const prompt = messages[0]?.content?.[0]?.text || ''
                const lines = prompt.split('\n').filter((line) => /^\d+\.\s/.test(line))
                const out = lines.map((_, idx) => `${idx + 1}. 译文${idx + 1}`).join('\n')
                yield { type: 'text-delta', text: out }
                yield { type: 'finish', reason: { kind: 'stop' } }
              } catch {
                yield { type: 'finish', reason: { kind: 'aborted' } }
              } finally {
                llmState.active -= 1
              }
            },
          }),
        }
      }
      return undefined
    },
    effect: (fn) => {
      const dispose = fn()
      if (typeof dispose === 'function') effects.push(dispose)
      return dispose
    },
    webServer: {
      register: (config) => {
        handler = config.handler
        return () => {}
      },
    },
  }
  const server = http.createServer((req, res) => handler(req, res))
  return { ctx, server, effects }
}

test('Semaphore enforces limit, honors priority, cleans aborted waiters, resizes dynamically, and reuses slotIndex', async () => {
  assert.equal(clampConcurrency('not-a-number', 6, 1, 12), 6)
  assert.equal(clampConcurrency(0, 6, 1, 12), 1)
  assert.equal(clampConcurrency(99, 6, 1, 12), 12)

  const sem = new Semaphore(2)
  let active = 0
  let maxActive = 0
  const seenSlots = []
  await Promise.all(
    Array.from({ length: 5 }, () =>
      sem.run(async (slotIndex) => {
        seenSlots.push(slotIndex)
        active += 1
        maxActive = Math.max(maxActive, active)
        await new Promise((r) => setTimeout(r, 25))
        active -= 1
      }),
    ),
  )
  assert.equal(maxActive, 2)
  assert.equal(sem.activeCount, 0)
  assert.ok(seenSlots.every((s) => s === 0 || s === 1), 'slotIndex 应复用最小空闲槽位')

  // 优先级插队 + AbortSignal 不泄漏 permit
  const sem1 = new Semaphore(1)
  const p1 = await sem1.acquire()
  const order = []
  const ac = new AbortController()
  const wNormal = sem1.acquire().then((p) => { order.push('normal'); p.release() })
  const wAbort = sem1.acquire({ signal: ac.signal, abortMessage: 'cancelled-waiter' }).catch((err) => order.push(err.message))
  const wPrio = sem1.acquire({ priority: true }).then((p) => { order.push('priority'); p.release() })
  ac.abort()
  await wAbort
  p1.release()
  await Promise.all([wNormal, wPrio])
  assert.deepEqual(order, ['cancelled-waiter', 'priority', 'normal'])
  assert.equal(sem1.activeCount, 0)
  assert.equal(sem1.pendingCount, 0)

  // 动态扩容会立刻唤醒等待中的任务
  const semDyn = new Semaphore(1)
  const hold1 = await semDyn.acquire()
  let woke = false
  const wait2 = semDyn.acquire().then((p) => { woke = true; p.release() })
  assert.equal(woke, false)
  semDyn.setLimit(2)
  await wait2
  assert.equal(woke, true)
  hold1.release()
  hold1.release() // 幂等 release 不应把 active 减成负数
  assert.equal(semDyn.activeCount, 0)
})

test('translateWithApi runs batches concurrently up to batch concurrency', async () => {
  const originalFetch = globalThis.fetch
  let active = 0
  let maxActive = 0
  globalThis.fetch = async (url, init) => {
    active += 1
    maxActive = Math.max(maxActive, active)
    try {
      await new Promise((r) => setTimeout(r, 40))
      const prompt = JSON.parse(init.body).messages.at(-1).content
      const lines = prompt.split('\n').map((line) => line.replace(/^\d+\.\s*/, ''))
      return new Response(
        JSON.stringify({ choices: [{ message: { content: lines.map((t, i) => `${i + 1}. 译:${t}`).join('\n') } }] }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      )
    } finally {
      active -= 1
    }
  }
  try {
    const items = Array.from({ length: 60 }, (_, i) => ({ id: i + 1, text: `Line ${i + 1}` }))
    const res = await translateWithApi(items, 'zh', { apiBase: 'https://api.example.test', apiKey: 'sk-test', apiModel: 'm' })
    assert.equal(res.size, 60)
    assert.ok(maxActive >= 2, `期望并行批次数 >= 2，实际 ${maxActive}`)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('parallel translation writes merge different languages without changing newer source text', async () => {
  const line = { id: 1, start: 0, end: 2, text: 'Bonjour tout le monde' }
  await saveTranscript({ id: 'merge-translations', lines: [line], providers: {} })
  await Promise.all([
    transcribe.saveTranslationBatch('merge-translations', 'zh', 'api', [line], new Map([[1, '大家好']])),
    transcribe.saveTranslationBatch('merge-translations', 'en', 'dsh', [line], new Map([[1, 'Hello everyone']])),
  ])
  const saved = await readTranscript('merge-translations')
  assert.deepEqual(saved.lines[0].translations, { zh: '大家好', en: 'Hello everyone' })
  assert.deepEqual(saved.providers, { zh: 'api', en: 'dsh' })
  const stale = { ...line, text: 'Texte remplacé' }
  assert.equal(await transcribe.saveTranslationBatch(saved.id, 'en', 'dsh', [stale], new Map([[1, 'Stale result']])), 0)
})

test('parallel cloud ASR, parallel translation, pipeline decoupling, cancellation, and concurrency settings', async () => {
  let asrActive = 0
  let asrMaxActive = 0
  let asrDelayMs = 80
  let onAsrStart = null

  const asrServer = http.createServer((req, res) => {
    req.resume()
    req.on('end', () => {
      asrActive += 1
      asrMaxActive = Math.max(asrMaxActive, asrActive)
      onAsrStart?.()
      setTimeout(() => {
        asrActive -= 1
        res.setHeader('content-type', 'application/json')
        res.end(JSON.stringify({ text: 'Hello from parallel podcast episode.' }))
      }, asrDelayMs)
    })
  })
  await new Promise((resolve) => asrServer.listen(0, '127.0.0.1', resolve))
  const asrBase = `http://127.0.0.1:${asrServer.address().port}`

  const llmState = { active: 0, maxActive: 0, delayMs: 80, onEnter: null }
  const { ctx, server: hostServer, effects } = createHostHarness(llmState)
  await new Promise((resolve) => hostServer.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${hostServer.address().port}`

  try {
    dsh.setDshContext(null)
    updateSection('api', { base: asrBase, key: 'test-asr-key' })
    updateSection('transcribe', { provider: 'api', asrChannel: 'custom-api', diarize: false, concurrency: 4 })
    updateSection('translate', { provider: 'dsh', dshRoute: '', target: 'zh', autoAfterTranscribe: false, concurrency: 4 })

    hostMod.default.apply(ctx)

    // 1. 设置接口持久化与 1..12 边界夹紧，且 local 翻译始终保持单任务
    const badTxSet = await (await fetch(`${base}/podwave/api/transcribe/settings`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ concurrency: 99 }),
    })).json()
    assert.equal(badTxSet.concurrency, 12)
    await fetch(`${base}/podwave/api/transcribe/settings`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ concurrency: 4 }),
    })

    const badTrSet = await (await fetch(`${base}/podwave/api/translate/settings`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ concurrency: 0 }),
    })).json()
    assert.equal(badTrSet.concurrency, 1)
    assert.equal(translateConcurrency('local'), 1)
    await fetch(`${base}/podwave/api/translate/settings`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ concurrency: 4 }),
    })

    // 准备 6 集音频并扫描进库
    const folder = path.join(home, 'ParallelShows')
    for (let i = 1; i <= 6; i += 1) {
      writeWavFile(path.join(folder, `ep-${i}.wav`), 2, i)
    }
    await fetch(`${base}/podwave/api/folders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: folder }),
    })
    await fetch(`${base}/podwave/api/scan`, { method: 'POST', body: '{}' })

    let eps = []
    const scanDeadline = Date.now() + 5000
    while (Date.now() < scanDeadline) {
      const body = await (await fetch(`${base}/podwave/api/episodes`)).json()
      eps = body.items || []
      if (!body.scan?.running && eps.length === 6) break
      await new Promise((r) => setTimeout(r, 25))
    }
    assert.equal(eps.length, 6)
    const { getEpisode } = await import('../src/library.js')
    const byTitle = new Map(eps.map((e) => [e.title, getEpisode(e.id)]))
    const ep1 = byTitle.get('ep-1')
    const ep2 = byTitle.get('ep-2')
    const ep3 = byTitle.get('ep-3')
    const ep4 = byTitle.get('ep-4')
    const ep5 = byTitle.get('ep-5')
    const ep6 = byTitle.get('ep-6')

    // 2. 并行云端 ASR（macOS/Linux 有 fake ffmpeg）
    if (!onWindows) {
      asrActive = 0
      asrMaxActive = 0
      asrDelayMs = 80
      const res = await enqueueBatch([ep1, ep2, ep3, ep4], { translate: false })
      assert.equal(res.queued, 4)
      const settled = await waitJobsSettled(base, [ep1.id, ep2.id, ep3.id, ep4.id], 'transcribe')
      for (const ep of [ep1, ep2, ep3, ep4]) {
        const job = settled.find((j) => j.episodeId === ep.id && j.type === 'transcribe')
        assert.equal(job?.status, 'done', `ep=${ep.title} job=${JSON.stringify(job)}`)
      }
      assert.ok(asrMaxActive >= 3, `期望多集云端 ASR 并行度 >= 3，实际 ${asrMaxActive}`)
    } else {
      for (const ep of [ep1, ep2, ep3, ep4]) {
        await saveTranscript({
          schemaVersion: 2,
          id: ep.id,
          title: ep.title,
          model: 'test',
          language: 'en',
          duration: 2,
          text: 'Hello from parallel podcast episode.',
          lines: [{ id: 1, start: 0, end: 2, text: 'Hello from parallel podcast episode.', translations: {} }],
          providers: {},
          speakers: [],
        })
      }
    }

    // 3. 已有字幕的单集：enqueueBatch({ translate: true }) 并行补翻
    llmState.active = 0
    llmState.maxActive = 0
    llmState.delayMs = 80
    const trBatch = await enqueueBatch([ep1, ep2, ep3, ep4], { translate: true, target: 'zh' })
    assert.equal(trBatch.translateQueued, 4)
    const trBatchSettled = await waitJobsSettled(base, [ep1.id, ep2.id, ep3.id, ep4.id], 'transcribe')
    for (const ep of [ep1, ep2, ep3, ep4]) {
      const job = trBatchSettled.find((j) => j.episodeId === ep.id && j.type === 'transcribe')
      assert.equal(job?.status, 'done', `ep=${ep.title} job=${JSON.stringify(job)}`)
      assert.equal((await readTranscript(ep.id)).lines[0].translations?.zh, '译文1')
    }
    assert.ok(llmState.maxActive >= 3, `期望批量补翻并行度 >= 3，实际 ${llmState.maxActive}`)

    // 4. 独立 startTranslation 并行 + 单集 POST /translate/cancel 取消
    llmState.active = 0
    llmState.maxActive = 0
    llmState.delayMs = 120
    await Promise.all([ep1, ep2, ep3, ep4].map((ep) => startTranslation(ep.id, { target: 'zh', provider: 'dsh', force: true })))
    const cancelRes = await fetch(`${base}/podwave/api/episodes/${ep2.id}/translate/cancel`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ target: 'zh' }),
    })
    assert.equal((await cancelRes.json()).status, 'cancelled')
    const trJobsSettled = await waitJobsSettled(base, [ep1.id, ep2.id, ep3.id, ep4.id], 'translate')
    assert.equal(trJobsSettled.find((j) => j.episodeId === ep2.id && j.type === 'translate')?.status, 'cancelled')
    for (const ep of [ep1, ep3, ep4]) {
      assert.equal(trJobsSettled.find((j) => j.episodeId === ep.id && j.type === 'translate')?.status, 'done')
    }
    assert.ok(llmState.maxActive >= 3, `期望独立翻译并行度 >= 3，实际 ${llmState.maxActive}`)
    await startTranslation(ep2.id, { target: 'zh', provider: 'dsh', force: true })
    const retried = await waitJobsSettled(base, [ep2.id], 'translate')
    assert.equal(retried.find((j) => j.episodeId === ep2.id && j.type === 'translate')?.status, 'done')

    // 5. ASR 与翻译解耦 + 混合批次并行 + 单集 ASR 取消不影响同批其它集
    if (!onWindows) {
      // 5a. 让第 1 集的翻译等到第 2 集发出 ASR 请求，不假设 ffmpeg 子进程在 160ms 内启动。
      await fetch(`${base}/podwave/api/transcribe/settings`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ concurrency: 1 }),
      })
      updateSection('translate', { autoAfterTranscribe: true })
      asrDelayMs = 40
      llmState.delayMs = 0
      let releaseTranslation
      const secondRequest = new Promise(resolve => { releaseTranslation = resolve })
      llmState.onEnter = () => secondRequest
      let asrRequests = 0
      let asrOverlapWithTranslate = false
      onAsrStart = () => {
        if (++asrRequests !== 2) return
        asrOverlapWithTranslate = llmState.active === 1 && asrActive === 1
        releaseTranslation()
      }
      try {
        await enqueueBatch([ep5, ep6], { force: true, translate: true, target: 'zh' })
        const pipeline = await waitJobsSettled(base, [ep5.id, ep6.id], 'transcribe')
        assert.equal(asrOverlapWithTranslate, true, '第 1 集释放 ASR 槽位进入翻译时，第 2 集应立刻开始 ASR')
        for (const ep of [ep5, ep6]) {
          assert.equal(pipeline.find(j => j.episodeId === ep.id && j.type === 'transcribe')?.status, 'done')
          assert.equal((await readTranscript(ep.id)).lines[0].translations?.zh, '译文1')
        }
      } finally {
        releaseTranslation() // 超时或断言失败也不能挂住模拟翻译。
        onAsrStart = null
        llmState.onEnter = null
      }

      // 5b. 混合批次：一集补听写，另一集直接补翻。
      await fetch(`${base}/podwave/api/transcribe/settings`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ concurrency: 4 }),
      })
      asrDelayMs = 120
      llmState.delayMs = 800
      let mixedOverlap = false
      onAsrStart = () => { if (llmState.active > 0) mixedOverlap = true }
      llmState.onEnter = () => { if (asrActive > 0) mixedOverlap = true }
      await saveTranscript({ ...(await readTranscript(ep6.id)), partial: true })
      await saveTranscript({
        ...(await readTranscript(ep2.id)),
        lines: [{ id: 1, start: 0, end: 2, text: 'This missing translation should be filled in.' }],
        providers: {},
      })
      const mixed = await (await fetch(`${base}/podwave/api/transcribe/batch`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ids: [ep6.id, ep2.id], translate: true, target: 'zh' }),
      })).json()
      assert.equal(mixed.transcribeQueued, 1)
      assert.equal(mixed.translateQueued, 1)
      const mixedJobs = await waitJobsSettled(base, [ep6.id, ep2.id])
      for (const ep of [ep6, ep2]) {
        assert.equal(mixedJobs.find((j) => j.episodeId === ep.id && j.type === 'transcribe')?.status, 'done')
      }
      onAsrStart = null
      llmState.onEnter = null
      assert.equal(mixedOverlap, true, '混合批次中待转写与待补翻应并行执行')

      // 5c. 并行中取消一集，不影响其余并行转写完成
      asrDelayMs = 150
      await enqueueBatch([ep3, ep4, ep5], { force: true, translate: false })
      await new Promise((r) => setTimeout(r, 30))
      await fetch(`${base}/podwave/api/episodes/${ep4.id}/transcribe/cancel`, { method: 'POST', body: '{}' })
      const afterCancel = await waitJobsSettled(base, [ep3.id, ep4.id, ep5.id], 'transcribe')
      assert.equal(afterCancel.find((j) => j.episodeId === ep4.id && j.type === 'transcribe')?.status, 'cancelled')
      assert.equal(afterCancel.find((j) => j.episodeId === ep3.id && j.type === 'transcribe')?.status, 'done')
      assert.equal(afterCancel.find((j) => j.episodeId === ep5.id && j.type === 'transcribe')?.status, 'done')
    }
  } finally {
    stopAll()
    stopAllTranslations()
    dsh.setDshContext(null)
    hostServer.closeAllConnections?.()
    asrServer.closeAllConnections?.()
    await new Promise((resolve) => hostServer.close(resolve))
    await new Promise((resolve) => asrServer.close(resolve))
    hostMod.closeWatchers?.()
    for (const dispose of effects) {
      try {
        dispose()
      } catch {
        /* ignore */
      }
    }
  }
})
