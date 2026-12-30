import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'

import { encodeWav } from '../src/live-audio-core.js'

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-dsh-int-'))
process.env.HOME = home
process.env.PODWAVE_DATA_DIR = path.join(home, '.podwave')
process.env.PODWAVE_MODELS_NO_PROJECT = '1'
process.env.PODWAVE_UPDATE_REGISTRY = 'http://127.0.0.1:9'

const { updateSection } = await import('../src/config.js')
const dsh = await import('../src/dsh.js')
const translate = await import('../src/translate.js')
const asrApi = await import('../src/asr-api.js')
const hostMod = await import('../src/host.js')

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks)))
  })
}

function writeTmpWav(extraChunk = false) {
  const wav = encodeWav(new Float32Array(1600).fill(0.15), 16000)
  let buf = Buffer.from(wav)
  if (extraChunk) {
    // 插入一个 LIST chunk 验证规范化逻辑能拆出纯 44 字节 PCM WAV
    const listPayload = Buffer.from('LIST\x04\x00\x00\x00INFO', 'ascii')
    const dataHeaderOffset = 36
    const out = Buffer.concat([buf.subarray(0, dataHeaderOffset), listPayload, buf.subarray(dataHeaderOffset)])
    out.writeUInt32LE(out.length - 8, 4)
    buf = out
  }
  const file = path.join(home, `test-${Date.now()}-${Math.random().toString(36).slice(2)}.wav`)
  fs.writeFileSync(file, buf)
  return file
}

test('listDshModels queries providers in parallel and tolerates failing providers', async () => {
  dsh.setDshContext({
    get(name) {
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'deepseek-account', model: 'deepseek-flash' }) }
      if (name === 'llm') {
        return {
          listProviders: () => [
            { id: 'deepseek-account', name: 'DeepSeek Account' },
            { id: 'broken', name: 'Broken Provider' },
            { id: 'opencode2dsh', name: 'OpenCode Zen' },
          ],
          async listModels(providerId) {
            if (providerId === 'broken') throw new Error('network down')
            if (providerId === 'deepseek-account') return [{ id: 'deepseek-flash', name: 'DeepSeek-V4.1-Flash' }]
            return [{ id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' }]
          },
        }
      }
      return undefined
    },
  })

  const catalog = await dsh.listDshModels({ force: true })
  assert.deepEqual(catalog.defaultSelection, { provider: 'deepseek-account', model: 'deepseek-flash' })
  assert.equal(catalog.providers.length, 2)
  assert.equal(catalog.providers[0].id, 'deepseek-account')
  assert.equal(catalog.providers[0].models[0].value, 'deepseek-account::deepseek-flash')
  assert.equal(catalog.providers[1].id, 'opencode2dsh')
  assert.equal(catalog.providers[1].models[0].value, 'opencode2dsh::gemini-2.5-flash')
})

test('dshSelection and translateWithDsh honor pinned dshRoute', async () => {
  const calls = []
  dsh.setDshContext({
    get(name) {
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'deepseek-account', model: 'deepseek-flash' }) }
      if (name === 'llm') {
        return {
          async prepareCall(cfg) {
            calls.push(cfg)
            return {
              config: cfg,
              async *stream() {
                yield { type: 'text-delta', text: '1. 你好\n2. 世界' }
                yield { type: 'finish', reason: { kind: 'stop' } }
              },
            }
          },
        }
      }
      return undefined
    },
  })

  updateSection('translate', { provider: 'dsh', dshRoute: '' })
  assert.equal(translate.dshSelection().provider, 'deepseek-account')
  assert.equal(translate.dshSelection().model, 'deepseek-flash')
  assert.equal(Boolean(translate.dshSelection().pinned), false)

  updateSection('translate', { provider: 'dsh', dshRoute: 'opencode2dsh::gemini-2.5-flash' })
  const pinned = translate.dshSelection()
  assert.equal(pinned.provider, 'opencode2dsh')
  assert.equal(pinned.model, 'gemini-2.5-flash')
  assert.equal(pinned.pinned, true)

  const out = await translate.translateWithDsh([{ id: 1, text: 'Hello' }, { id: 2, text: 'World' }], 'zh')
  assert.equal(out.get(1), '你好')
  assert.equal(out.get(2), '世界')
  assert.equal(calls[0].provider, 'opencode2dsh')
  assert.equal(calls[0].model, 'gemini-2.5-flash')
  updateSection('translate', { dshRoute: '' })
})

test('dsh-deepseek-account ASR channel works without api.key and rejects token on 401', async () => {
  const requests = []
  const rejected = []
  let nextStatus = 200
  const upstream = http.createServer(async (req, res) => {
    const body = await readBody(req)
    requests.push({ url: req.url, headers: req.headers, hasWav: body.includes(Buffer.from('RIFF')) })
    res.statusCode = nextStatus
    res.setHeader('content-type', 'application/json')
    if (nextStatus === 200) res.end(JSON.stringify({ text: 'Hello from DSH account.', duration_ms: 1000 }))
    else res.end(JSON.stringify({ error: { message: 'token expired' } }))
  })
  await new Promise((resolve) => upstream.listen(0, '127.0.0.1', resolve))
  const origin = `http://127.0.0.1:${upstream.address().port}`

  try {
    updateSection('api', { key: '', base: 'https://api.deepseek.com' })
    updateSection('transcribe', { provider: 'api', asrChannel: 'dsh-deepseek-account' })
    dsh.setDshContext({
      get(name) {
        if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'dsh-opencode-go', model: 'deepseek-v4.1-flash' }) }
        if (name === 'loader') {
          return {
            entries: () => [
              {
                options: { id: 'llm-deepseek-account', name: '@deepseek-ai/dsh-llm-deepseek-account' },
                fiber: { state: 2, effectiveConfig: { baseURL: { get: () => `${origin}/anthropic` } } },
              },
            ],
          }
        }
        if (name === 'deepseekAccount') {
          return {
            getState: async () => ({ status: 'credential-stored' }),
            resolveRequestCredential: async () => ({
              headers: { 'x-dsh-auth-token': 'acct-tok' },
              reject: async () => { rejected.push('acct-tok') },
            }),
          }
        }
        return undefined
      },
    })

    await dsh.ensureDshAsrReady({ force: true })
    const wavFile = writeTmpWav()
    // OC Go 对话模型不能偷偷借用已登录的 DeepSeek 官方语音服务。
    updateSection('transcribe', { asrChannel: 'auto' })
    await assert.rejects(() => asrApi.transcribeChunk(wavFile), /dsh-opencode-go.*没有匹配/)
    updateSection('transcribe', { asrChannel: 'dsh-openai:dsh-opencode-go' })
    await assert.rejects(() => asrApi.transcribeChunk(wavFile), /不可用.*不会切换/)
    assert.equal(requests.length, 0)
    updateSection('transcribe', { asrChannel: 'dsh-deepseek-account' })
    const cfg = asrApi.asrApiConfig()
    assert.equal(cfg.hasKey, true)
    assert.equal(cfg.activeChannel?.id, 'dsh-deepseek-account')

    const res = await asrApi.transcribeChunk(wavFile, cfg)
    assert.equal(res.text, 'Hello from DSH account.')
    assert.equal(requests[0].headers['x-dsh-auth-token'], 'acct-tok')
    assert.equal(requests[0].headers.authorization, undefined)
    assert.equal(requests[0].hasWav, true)

    nextStatus = 401
    await assert.rejects(() => asrApi.transcribeChunk(wavFile, cfg), /失效|过期|401|权限|检查/)
    assert.deepEqual(rejected, ['acct-tok'])
  } finally {
    await new Promise((resolve) => upstream.close(resolve))
  }
})

test('dsh-deepseek-key, dsh-speech, and dsh-openai ASR channels execute properly', async () => {
  const seen = []
  const upstream = http.createServer(async (req, res) => {
    const body = await readBody(req)
    seen.push({ url: req.url, auth: req.headers.authorization, body: body.toString('latin1') })
    res.setHeader('content-type', 'application/json')
    res.end(JSON.stringify({ text: req.url.includes('/audio/transcriptions') ? 'Whisper text' : 'DeepSeek key text' }))
  })
  await new Promise((resolve) => upstream.listen(0, '127.0.0.1', resolve))
  const origin = `http://127.0.0.1:${upstream.address().port}`

  try {
    updateSection('api', { key: '' })
    const speechCalls = []
    dsh.setDshContext({
      get(name) {
        if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'openai', model: 'whisper-1' }) }
        if (name === 'llm') {
          return {
            listProviders: () => [{ id: 'openai', name: 'OpenAI' }],
            listConfigurableProviders: () => [
              { provider: 'deepseek-official', settingsNs: 'llm-deepseek', settingsPath: [] },
              { provider: 'openai', displayName: 'OpenAI', settingsNs: 'llm-pi-ai', settingsPath: ['providers', 'openai'], defaultBaseURL: `${origin}/v1`, nativeAuth: { env: ['OPENAI_API_KEY'] } },
            ],
          }
        }
        if (name === 'loader') {
          return {
            entries: () => [
              {
                options: { id: 'llm-deepseek', name: '@deepseek-ai/dsh-llm-deepseek-api-key' },
                fiber: { state: 2, effectiveConfig: { baseURL: { get: () => `${origin}/anthropic` }, apiKeyEnv: { get: () => 'DEEPSEEK_API_KEY' } } },
              },
            ],
          }
        }
        if (name === 'credentials') {
          return {
            describe: async (ref) => ({ configured: ref === 'DEEPSEEK_API_KEY' || ref === 'OPENAI_API_KEY' }),
            resolve: async (ref) => (ref === 'DEEPSEEK_API_KEY' ? { value: 'sk-dsh-managed' } : ref === 'OPENAI_API_KEY' ? { value: 'sk-openai-dsh' } : undefined),
          }
        }
        if (name === 'speechToText') {
          return {
            snapshot: () => ({
              providers: [{ id: 'sensevoice-local', name: 'SenseVoice Local', location: 'host-local', preparation: { phase: 'ready' } }],
            }),
            resolve: (req) => ({ providerId: req.providerId, audio: req.audio, language: req.language }),
            transcribe: async (spec) => {
              speechCalls.push(spec)
              return { text: 'Built-in speech text' }
            },
          }
        }
        return undefined
      },
    })

    await dsh.ensureDshAsrReady({ force: true })
    const wavFile = writeTmpWav(true)

    updateSection('transcribe', { provider: 'api', asrChannel: 'dsh-deepseek-key' })
    let cfg = asrApi.asrApiConfig()
    assert.equal(cfg.activeChannel?.id, 'dsh-deepseek-key')
    let r = await asrApi.transcribeChunk(wavFile, cfg)
    assert.equal(r.text, 'DeepSeek key text')
    assert.equal(seen[0].auth, 'Bearer sk-dsh-managed')

    updateSection('transcribe', { provider: 'api', asrChannel: 'dsh-speech:sensevoice-local' })
    cfg = asrApi.asrApiConfig()
    assert.equal(cfg.activeChannel?.id, 'dsh-speech:sensevoice-local')
    r = await asrApi.transcribeChunk(wavFile, cfg)
    assert.equal(r.text, 'Built-in speech text')
    assert.equal(speechCalls[0].audio.subarray(36, 40).toString('ascii'), 'data')

    updateSection('transcribe', { provider: 'api', asrChannel: 'dsh-openai:openai' })
    cfg = asrApi.asrApiConfig()
    assert.equal(cfg.activeChannel?.id, 'dsh-openai:openai')
    r = await asrApi.transcribeChunk(wavFile, cfg)
    assert.equal(r.text, 'Whisper text')
    assert.equal(seen[1].auth, 'Bearer sk-openai-dsh')
    assert.ok(seen[1].url.endsWith('/v1/audio/transcriptions'))
    assert.ok(seen[1].body.includes('whisper-1'))

    updateSection('transcribe', { asrChannel: 'auto' })
    cfg = asrApi.asrApiConfig()
    assert.equal(cfg.activeChannel?.id, 'dsh-openai:openai')
    assert.equal((await asrApi.transcribeChunk(wavFile, cfg)).text, 'Whisper text')
    assert.ok(seen[2].url.endsWith('/v1/audio/transcriptions'))
  } finally {
    await new Promise((resolve) => upstream.close(resolve))
  }
})

test('host exposes /api/dsh/models and live captions work with zero local api.key', async () => {
  updateSection('api', { key: '' })
  updateSection('transcribe', { provider: 'api', asrChannel: 'dsh-deepseek-account' })
  updateSection('translate', { provider: 'dsh', dshRoute: '' })

  let handler = null
  const effects = []
  const ctx = {
    get(name) {
      if (name === 'connection') return { requestRejection: () => null }
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'deepseek-account', model: 'deepseek-flash' }) }
      if (name === 'llm') {
        return {
          listProviders: () => [{ id: 'deepseek-account', name: 'DeepSeek Account' }],
          listModels: async () => [{ id: 'deepseek-flash', name: 'DeepSeek-V4.1-Flash' }],
        }
      }
      if (name === 'deepseekAccount') {
        return {
          getState: async () => ({ status: 'credential-stored' }),
          resolveRequestCredential: async () => ({ headers: { 'x-dsh-auth-token': 'acct-tok' } }),
        }
      }
      return undefined
    },
    effect(fn) {
      const dispose = fn()
      if (typeof dispose === 'function') effects.push(dispose)
      return dispose
    },
    webServer: {
      register(cfg) {
        handler = cfg.handler
        return () => {}
      },
    },
  }

  const server = http.createServer((req, res) => handler(req, res))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${server.address().port}`

  try {
    hostMod.default.apply(ctx)
    const modelsRes = await (await fetch(`${base}/podwave/api/dsh/models`)).json()
    assert.equal(modelsRes.providers.length, 1)
    assert.equal(modelsRes.asr.active.id, 'dsh-deepseek-account')

    const liveRes = await (await fetch(`${base}/podwave/api/live`)).json()
    assert.equal(liveRes.ready, true)

    const startRes = await fetch(`${base}/podwave/api/live/start`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{}',
    })
    assert.equal(startRes.status, 200)

    const txRes = await (
      await fetch(`${base}/podwave/api/transcribe/settings`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ asrChannel: 'dsh-deepseek-account' }),
      })
    ).json()
    assert.equal(txRes.asrChannel, 'dsh-deepseek-account')

    const trRes = await (
      await fetch(`${base}/podwave/api/translate/settings`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dshRoute: 'deepseek-account::deepseek-flash' }),
      })
    ).json()
    assert.equal(trRes.dshRoute, 'deepseek-account::deepseek-flash')
  } finally {
    await new Promise((resolve) => server.close(resolve))
    for (const dispose of effects) {
      try { dispose() } catch {}
    }
  }
})

test('translateWithDsh minimizes reasoningEffort and sets sufficient maxTokens + system prompt', async () => {
  assert.equal(translate.pickFastReasoningEffort({ reasoning: { efforts: [{ id: 'low' }, { id: 'high' }, { id: 'max' }] } }), 'low')
  assert.equal(translate.pickFastReasoningEffort({ reasoning: { efforts: [{ id: 'off' }, { id: 'low' }, { id: 'high' }] } }), 'off')
  assert.equal(translate.pickFastReasoningEffort({ reasoning: { efforts: [{ id: 'none' }, { id: 'medium' }] } }), 'none')
  assert.equal(translate.pickFastReasoningEffort({ reasoning: { efforts: [{ id: 'budget:2048' }, { id: 'budget:1024' }] } }), 'budget:1024')
  assert.equal(translate.pickFastReasoningEffort({}), undefined)
  assert.equal(translate.pickFastReasoningEffort(null), undefined)

  const prepareCalls = []
  const streamCalls = []
  let configuredControls = null
  dsh.setDshContext({
    get(name) {
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'dsh-opencode-go', model: 'deepseek-v4.1-flash' }) }
      if (name === 'llm') {
        return {
          async prepareCall(cfg, signal, configure) {
            prepareCalls.push({ cfg, signal })
            configuredControls = configure?.(
              { reasoningEffort: undefined },
              { id: 'deepseek-v4.1-flash', reasoning: { efforts: [{ id: 'low' }, { id: 'high' }, { id: 'max' }] } },
            )
            return {
              config: { ...cfg, ...configuredControls },
              async *stream(req) {
                streamCalls.push(req)
                yield { type: 'text-delta', text: '1. 你好\n2. 世界' }
                yield { type: 'finish', reason: { kind: 'stop' } }
              },
            }
          },
        }
      }
      return undefined
    },
  })

  updateSection('translate', { provider: 'dsh', dshRoute: '' })
  const out = await translate.translateWithDsh(
    [
      { id: 1, text: 'Hello' },
      { id: 2, text: 'World' },
    ],
    'zh',
  )
  assert.equal(out.get(1), '你好')
  assert.equal(out.get(2), '世界')
  assert.equal(configuredControls?.reasoningEffort, 'low')
  assert.ok(prepareCalls[0].cfg.maxTokens >= 4096)
  assert.equal(typeof streamCalls[0].system, 'string')
  assert.ok(streamCalls[0].system.length > 0)
})

test('translateWithDsh batches 40 lines with bounded concurrency (3) while serializing onBatch', async () => {
  let activeStreams = 0
  let maxConcurrentStreams = 0
  let activeOnBatch = 0
  let maxConcurrentOnBatch = 0
  const batchSizes = []

  dsh.setDshContext({
    get(name) {
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'dsh-opencode-go', model: 'deepseek-v4.1-flash' }) }
      if (name === 'llm') {
        return {
          async prepareCall(cfg) {
            return {
              config: cfg,
              async *stream(req) {
                activeStreams += 1
                maxConcurrentStreams = Math.max(maxConcurrentStreams, activeStreams)
                try {
                  const userText = req.messages?.[0]?.content?.[0]?.text || ''
                  const itemLines = userText
                    .split('\n')
                    .map((line) => line.match(/^(\d+)\.\s*(.+)$/))
                    .filter(Boolean)
                  batchSizes.push(itemLines.length)
                  // 让第 2 批比第 1 批更快完成，验证并发执行与串行 onBatch
                  const delayMs = itemLines.length === 40 && itemLines[0][2] === 'Line 41' ? 15 : 45
                  await new Promise((resolve) => setTimeout(resolve, delayMs))
                  const reply = itemLines.map(([, idx, text]) => `${idx}. 译:${text}`).join('\n')
                  yield { type: 'text-delta', text: reply }
                  yield { type: 'finish', reason: { kind: 'stop' } }
                } finally {
                  activeStreams -= 1
                }
              },
            }
          },
        }
      }
      return undefined
    },
  })

  updateSection('translate', { provider: 'dsh', dshRoute: '' })
  const items = Array.from({ length: 95 }, (_, index) => ({ id: index + 1, text: `Line ${index + 1}` }))
  const out = await translate.translateWithDsh(items, 'zh', {
    onBatch: async () => {
      activeOnBatch += 1
      maxConcurrentOnBatch = Math.max(maxConcurrentOnBatch, activeOnBatch)
      await new Promise((resolve) => setTimeout(resolve, 15))
      activeOnBatch -= 1
    },
  })

  assert.equal(out.size, 95)
  assert.equal(out.get(1), '译:Line 1')
  assert.equal(out.get(41), '译:Line 41')
  assert.equal(out.get(95), '译:Line 95')
  assert.deepEqual(
    [...batchSizes].sort((a, b) => b - a),
    [40, 40, 15],
  )
  assert.equal(maxConcurrentStreams, 3)
  assert.equal(maxConcurrentOnBatch, 1)
})
