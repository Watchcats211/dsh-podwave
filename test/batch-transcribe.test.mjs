// 批量转写（全部听写）接口与排队逻辑测试：跳过已完成、补全半截（partial）、支持 force 重听、错误快速失败。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'

import { encodeWav } from '../src/live-audio-core.js'

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-batch-tx-'))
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
const hostMod = await import('../src/host.js')

const { enqueueBatch, readTranscript, saveTranscript, stopAll } = transcribe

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

async function waitJobsSettled(base, episodeIds, timeoutMs = 8000) {
  const deadline = Date.now() + timeoutMs
  let items = []
  while (Date.now() < deadline) {
    const jobsBody = await (await fetch(`${base}/podwave/api/jobs`)).json()
    items = jobsBody.items || []
    const allDone = episodeIds.every((id) => {
      const job = items.find((j) => j.episodeId === id)
      return job && job.status !== 'queued' && job.status !== 'running'
    })
    if (allDone) return items
    await new Promise((resolve) => setTimeout(resolve, 30))
  }
  return items
}

test('enqueueBatch fails fast on 400 missing ASR config instead of repeating N errors', async () => {
  dsh.setDshContext(null)
  updateSection('transcribe', { provider: 'api', asrChannel: 'auto', diarize: false })
  updateSection('api', { base: '', key: '' })
  updateSection('translate', { apiBase: '', apiKey: '', autoAfterTranscribe: false })

  const result = await enqueueBatch([
    { id: 'miss-1', title: 'One', file: path.join(home, '1.wav'), duration: 2 },
    { id: 'miss-2', title: 'Two', file: path.join(home, '2.wav'), duration: 2 },
    { id: 'miss-3', title: 'Three', file: path.join(home, '3.wav'), duration: 2 },
  ])
  assert.equal(result.queued, 0)
  assert.equal(result.skipped, 0)
  assert.equal(result.errors.length, 1, '缺少语音通道时应在第一集快速失败，不重复刷出 N 条错误')
  assert.match(result.errors[0].error, /语音识别通道/)
})

test('POST /podwave/api/transcribe/batch queues untranscribed + partial episodes, skips done, and honors force', async () => {
  let asrCalls = 0
  const asrServer = http.createServer((req, res) => {
    req.resume()
    req.on('end', () => {
      asrCalls += 1
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify({ text: '这是批量听写出来的完整字幕。' }))
    })
  })
  await new Promise((resolve) => asrServer.listen(0, '127.0.0.1', resolve))
  const asrBase = `http://127.0.0.1:${asrServer.address().port}`

  const effects = []
  let handler = null
  const ctx = {
    get: (name) => (name === 'connection' ? { requestRejection: () => null } : undefined),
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
  const hostServer = http.createServer((req, res) => handler(req, res))
  await new Promise((resolve) => hostServer.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${hostServer.address().port}`

  try {
    dsh.setDshContext(null)
    updateSection('api', { base: asrBase, key: 'test-asr-key' })
    updateSection('transcribe', { provider: 'api', asrChannel: 'custom-api', diarize: false })
    updateSection('translate', { autoAfterTranscribe: false })

    hostMod.default.apply(ctx)

    const folder = path.join(home, 'BatchPodcasts')
    writeWavFile(path.join(folder, 'ep-done.wav'), 2, 1)
    writeWavFile(path.join(folder, 'sub', 'ep-partial.wav'), 2, 2)
    writeWavFile(path.join(folder, 'sub', 'ep-fresh.wav'), 2, 3)

    const addRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: folder }),
    })
    assert.equal(addRes.status, 200)

    const scanRes = await fetch(`${base}/podwave/api/scan`, { method: 'POST', body: '{}' })
    assert.equal(scanRes.status, 200)

    let listBefore = null
    const scanDeadline = Date.now() + 5000
    while (Date.now() < scanDeadline) {
      listBefore = await (await fetch(`${base}/podwave/api/episodes`)).json()
      if (!listBefore.scan?.running && listBefore.items.length === 3) break
      await new Promise((resolve) => setTimeout(resolve, 30))
    }
    assert.equal(listBefore.items.length, 3)
    const byTitle = new Map(listBefore.items.map((item) => [item.title, item]))
    const epDone = byTitle.get('ep-done')
    const epPartial = byTitle.get('ep-partial')
    const epFresh = byTitle.get('ep-fresh')
    assert.ok(epDone && epPartial && epFresh)

    await saveTranscript({
      id: epDone.id,
      title: epDone.title,
      duration: 2,
      model: 'test',
      language: 'zh',
      text: '原有完整字幕',
      lines: [{ id: 1, start: 0, end: 2, text: '原有完整字幕', translations: {} }],
      partial: false,
    })
    await saveTranscript({
      id: epPartial.id,
      title: epPartial.title,
      duration: 2,
      model: 'test',
      language: 'zh',
      text: '半截字幕',
      lines: [{ id: 1, start: 0, end: 1, text: '半截字幕', translations: {} }],
      partial: true,
    })

    // 空列表应返回 400
    const emptyRes = await fetch(`${base}/podwave/api/transcribe/batch`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: ['not-found'] }),
    })
    assert.equal(emptyRes.status, 400)

    // 批量听写：已有完整字幕跳过，半截与未听写的两集都应排队
    const batchRes = await fetch(`${base}/podwave/api/transcribe/batch`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: [epDone.id, epPartial.id, epFresh.id] }),
    })
    assert.equal(batchRes.status, 200)
    const batchBody = await batchRes.json()
    assert.equal(batchBody.queued, 2)
    assert.equal(batchBody.skipped, 1)
    assert.equal(batchBody.errors.length, 0)

    const settled = await waitJobsSettled(base, [epPartial.id, epFresh.id])
    if (!onWindows) {
      assert.equal(settled.find((j) => j.episodeId === epPartial.id)?.status, 'done')
      assert.equal(settled.find((j) => j.episodeId === epFresh.id)?.status, 'done')
      assert.equal(asrCalls, 2, '应仅识别半截与未听写的两集')

      const listAfter = await (await fetch(`${base}/podwave/api/episodes`)).json()
      const afterMap = new Map(listAfter.items.map((item) => [item.id, item]))
      assert.equal(afterMap.get(epDone.id).hasTranscript, true)
      assert.equal(afterMap.get(epDone.id).partialTranscript, false)
      assert.equal((await readTranscript(epDone.id)).text, '原有完整字幕')
      assert.equal(afterMap.get(epPartial.id).hasTranscript, true)
      assert.equal(afterMap.get(epPartial.id).partialTranscript, false)
      assert.equal((await readTranscript(epPartial.id)).text, '这是批量听写出来的完整字幕。')
      assert.equal(afterMap.get(epFresh.id).hasTranscript, true)
      assert.equal(afterMap.get(epFresh.id).partialTranscript, false)
      assert.equal((await readTranscript(epFresh.id)).text, '这是批量听写出来的完整字幕。')
    }

    // force: true 应允许强制重新排队已完成的单集
    const forceRes = await fetch(`${base}/podwave/api/transcribe/batch`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: [epDone.id], force: true }),
    })
    assert.equal(forceRes.status, 200)
    const forceBody = await forceRes.json()
    assert.equal(forceBody.queued, 1)
    assert.equal(forceBody.skipped, 0)

    const forceSettled = await waitJobsSettled(base, [epDone.id], 5000)
    if (!onWindows) {
      assert.equal(forceSettled.find((j) => j.episodeId === epDone.id)?.status, 'done')
      assert.equal(asrCalls, 3)
      assert.equal((await readTranscript(epDone.id)).text, '这是批量听写出来的完整字幕。')
    }
  } finally {
    stopAll()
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

test('POST /podwave/api/transcribe/batch supports translate=false, translate=true (transcribe+translate & translate-only), and fail-fast', async () => {
  let asrCalls = 0
  let llmCalls = 0
  const asrServer = http.createServer((req, res) => {
    req.resume()
    req.on('end', () => {
      asrCalls += 1
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify({ text: 'Hello from English podcast.' }))
    })
  })
  await new Promise((resolve) => asrServer.listen(0, '127.0.0.1', resolve))
  const asrBase = `http://127.0.0.1:${asrServer.address().port}`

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
            stream: async function* ({ messages }) {
              llmCalls += 1
              const prompt = messages[0]?.content?.[0]?.text || ''
              const lines = prompt.split('\n').filter((line) => /^\d+\.\s/.test(line))
              const out = lines.map((_, idx) => `${idx + 1}. 中文译文${idx + 1}`).join('\n')
              yield { type: 'text-delta', text: out }
              yield { type: 'finish', reason: { kind: 'stop' } }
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
  const hostServer = http.createServer((req, res) => handler(req, res))
  await new Promise((resolve) => hostServer.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${hostServer.address().port}`

  try {
    updateSection('api', { base: asrBase, key: 'test-asr-key' })
    updateSection('transcribe', { provider: 'api', asrChannel: 'custom-api', diarize: false })
    updateSection('translate', { provider: 'dsh', dshRoute: '', target: 'zh', autoAfterTranscribe: true })

    hostMod.default.apply(ctx)

    const folder = path.join(home, 'BatchTranslatePodcasts')
    writeWavFile(path.join(folder, 'ep-only-tx.wav'), 2, 4)
    writeWavFile(path.join(folder, 'ep-both.wav'), 2, 5)
    writeWavFile(path.join(folder, 'ep-tr-only.wav'), 2, 6)
    writeWavFile(path.join(folder, 'ep-already-bi.wav'), 2, 7)

    await fetch(`${base}/podwave/api/folders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: folder }),
    })
    await fetch(`${base}/podwave/api/scan`, { method: 'POST', body: '{}' })

    let list = null
    const scanDeadline = Date.now() + 5000
    while (Date.now() < scanDeadline) {
      list = await (await fetch(`${base}/podwave/api/episodes`)).json()
      const hit = list.items.filter((i) => i.title.startsWith('ep-only-tx') || i.title.startsWith('ep-both') || i.title.startsWith('ep-tr-only') || i.title.startsWith('ep-already-bi'))
      if (!list.scan?.running && hit.length === 4) break
      await new Promise((resolve) => setTimeout(resolve, 30))
    }
    const byTitle = new Map(list.items.map((item) => [item.title, item]))
    const epOnlyTx = byTitle.get('ep-only-tx')
    const epBoth = byTitle.get('ep-both')
    const epTrOnly = byTitle.get('ep-tr-only')
    const epAlreadyBi = byTitle.get('ep-already-bi')
    assert.ok(epOnlyTx && epBoth && epTrOnly && epAlreadyBi)

    await saveTranscript({
      id: epTrOnly.id,
      title: epTrOnly.title,
      duration: 2,
      model: 'test',
      language: 'en',
      text: 'This line already has text.',
      lines: [{ id: 1, start: 0, end: 2, text: 'This line already has text.', translations: {} }],
      partial: false,
    })
    await saveTranscript({
      id: epAlreadyBi.id,
      title: epAlreadyBi.title,
      duration: 2,
      model: 'test',
      language: 'en',
      text: 'Already bilingual.',
      lines: [{ id: 1, start: 0, end: 2, text: 'Already bilingual.', translations: { zh: '已是双语。' } }],
      providers: { zh: 'dsh' },
      partial: false,
    })

    // 1. translate: false 时即使 autoAfterTranscribe: true 也只转写不翻译
    const onlyTxRes = await fetch(`${base}/podwave/api/transcribe/batch`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: [epOnlyTx.id], translate: false }),
    })
    assert.equal(onlyTxRes.status, 200)
    const onlyTxBody = await onlyTxRes.json()
    assert.equal(onlyTxBody.queued, 1)
    await waitJobsSettled(base, [epOnlyTx.id])
    if (!onWindows) {
      assert.equal(llmCalls, 0, 'translate: false 时不应触发自动翻译')
      const txOnly = await readTranscript(epOnlyTx.id)
      assert.equal(txOnly.lines[0].translations?.zh, undefined)
    }

    // 2. translate: true 时：即使关掉 autoAfterTranscribe，仍会把未听写的听写+翻译、已听写未翻译的只补翻、已有译文的跳过
    updateSection('translate', { provider: 'dsh', dshRoute: '', target: 'zh', autoAfterTranscribe: false })
    const asrBeforeBoth = asrCalls
    const bothRes = await fetch(`${base}/podwave/api/transcribe/batch`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: [epBoth.id, epTrOnly.id, epAlreadyBi.id], translate: true, target: 'zh' }),
    })
    assert.equal(bothRes.status, 200)
    const bothBody = await bothRes.json()
    assert.equal(bothBody.queued, 2)
    assert.equal(bothBody.skipped, 1)
    assert.equal(bothBody.transcribeQueued, 1)
    assert.equal(bothBody.translateQueued, 1)
    assert.equal(bothBody.errors.length, 0)

    const settled = await waitJobsSettled(base, [epBoth.id, epTrOnly.id])
    assert.equal(settled.find((j) => j.episodeId === epTrOnly.id)?.status, 'done')
    const trOnlyFresh = await readTranscript(epTrOnly.id)
    assert.equal(trOnlyFresh.lines[0].translations?.zh, '中文译文1')

    if (!onWindows) {
      assert.equal(settled.find((j) => j.episodeId === epBoth.id)?.status, 'done')
      assert.equal(asrCalls - asrBeforeBoth, 1, '已听写的单集只做补翻，不得重复调 ASR')
      const bothFresh = await readTranscript(epBoth.id)
      assert.equal(bothFresh.lines[0].translations?.zh, '中文译文1')

      const listAfter = await (await fetch(`${base}/podwave/api/episodes`)).json()
      const afterMap = new Map(listAfter.items.map((item) => [item.id, item]))
      assert.equal(afterMap.get(epBoth.id).hasTranslation, true)
      assert.equal(afterMap.get(epTrOnly.id).hasTranslation, true)
      assert.deepEqual(afterMap.get(epBoth.id).translations, ['zh'])
      assert.deepEqual(afterMap.get(epTrOnly.id).translations, ['zh'])
    }

    // 3. translate: true 但没有可用翻译模型时应快速失败（不重复刷多条错误）
    dsh.setDshContext(null)
    const failRes = await fetch(`${base}/podwave/api/transcribe/batch`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: [epOnlyTx.id, epAlreadyBi.id], translate: true, target: 'zh' }),
    })
    assert.equal(failRes.status, 200)
    const failBody = await failRes.json()
    assert.equal(failBody.queued, 0)
    assert.equal(failBody.errors.length, 1)
    assert.match(failBody.errors[0].error, /翻译模型/)
  } finally {
    stopAll()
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
