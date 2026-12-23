// 字幕翻译：支持 DeepSeek API 与本地 MLX 模型（Qwen3-8B-4bit）。
// v2 transcript 下，译文存在 line.translations[target]，来源记在 transcript.providers[target]。
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { DATA_DIR } from './state.js'
import { readTranscript, saveTranslationBatch } from './transcribe.js'
import { loadModelConfig, modelDir } from './models.js'
import { buildUserPrompt, translateWithLlama } from './llama.js'
import { getSection, updateSection } from './config.js'
import { defaultDshSelection, getDshContext, parseDshRoute, setDshContext as setBridgeContext } from './dsh.js'
import { flushJobs, getJob, getJobFresh, jobKey, upsertJob } from './jobs.js'
import { venvPython } from './platform.js'
import { artifactByDir } from './catalog.js'
import { Semaphore, clampConcurrency } from './concurrency.js'

// Windows 的虚拟环境是 .venv\Scripts\python.exe，不是 .venv/bin/python。
const PYTHON = venvPython()
const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'translate_local.py')
const SERVER_SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'translate_server.py')
const DSH_BATCH_SIZE = 40
const DSH_CONCURRENCY = 3
const API_TRANSLATE_CONCURRENCY = 3
const DEFAULT_TRANSLATE_CONCURRENCY = 6
const LOCAL_BATCH_SIZE = 15
const LOCAL_WORKER_IDLE_MS = 120_000

const cloudEpisodeSem = new Semaphore(DEFAULT_TRANSLATE_CONCURRENCY)
const localEpisodeSem = new Semaphore(1)
const requestSem = new Semaphore(12)
const localRequestSem = new Semaphore(1)
let interactiveSession = 0
const activeTranslations = new Map() // key -> { key, episodeId, target, abortController }

// API 地址/密钥/对话模型统一放在 config.api，转写和翻译共用，用户只填一次。
// 这里把 api 段叠加到 translate 段上，下游代码照旧读 config.apiBase / apiModel / apiKey。
export function loadConfig() {
  const translate = getSection('translate') || {}
  const api = getSection('api') || {}
  return {
    ...translate,
    apiBase: api.base || translate.apiBase || 'https://api.deepseek.com',
    apiModel: api.model || translate.apiModel || 'deepseek-chat',
    apiKey: api.key || translate.apiKey || '',
  }
}

export function saveConfig(patch) {
  const rest = { ...patch }
  const api = {}
  if (typeof rest.apiBase === 'string') {
    api.base = rest.apiBase.trim() || 'https://api.deepseek.com'
    delete rest.apiBase
  }
  if (typeof rest.apiModel === 'string') {
    api.model = rest.apiModel.trim() || 'deepseek-chat'
    delete rest.apiModel
  }
  if (typeof rest.apiKey === 'string') {
    api.key = rest.apiKey.trim()
    delete rest.apiKey
  }
  if (Object.keys(api).length) {
    updateSection('api', api)
    // 老版本插件仍从 translate 段读这三项，顺手镜像一份，降级回去也不会丢 key。
    const mirror = {}
    if (api.base !== undefined) mirror.apiBase = api.base
    if (api.model !== undefined) mirror.apiModel = api.model
    if (api.key !== undefined) mirror.apiKey = api.key
    updateSection('translate', mirror)
  }
  // 用户亲手选了引擎就记一笔，别让「老配置迁移」下次又改回去。
  if (typeof rest.provider === 'string') rest.providerPinned = true
  if (typeof rest.dshRoute === 'string') rest.dshRoute = rest.dshRoute.trim()
  if (rest.concurrency !== undefined) {
    rest.concurrency = clampConcurrency(rest.concurrency, DEFAULT_TRANSLATE_CONCURRENCY, 1, 12)
  }
  if (Object.keys(rest).length) updateSection('translate', rest)
  syncTranslateSemaphores()
  return loadConfig()
}

export function translateConcurrency(provider) {
  const config = loadConfig()
  const useProvider = provider || config.provider
  if (useProvider === 'local') return 1
  return clampConcurrency(config.concurrency, DEFAULT_TRANSLATE_CONCURRENCY, 1, 12)
}

function syncTranslateSemaphores() {
  const limit = translateConcurrency('dsh')
  cloudEpisodeSem.setLimit(limit)
  requestSem.setLimit(Math.max(6, Math.min(20, limit * 2)))
}

export function hasFreeTranslateSlot(provider) {
  syncTranslateSemaphores()
  const config = loadConfig()
  const useProvider = provider || config.provider
  return (useProvider === 'local' ? localEpisodeSem : cloudEpisodeSem).available
}

export function acquireTranslateSlot(provider, { priority = false, signal = null } = {}) {
  syncTranslateSemaphores()
  const config = loadConfig()
  const useProvider = provider || config.provider
  const sem = useProvider === 'local' ? localEpisodeSem : cloudEpisodeSem
  return sem.acquire({ priority, signal, abortMessage: '用户取消了翻译' })
}

// 默认翻译通道走 DeepSeek Harness 自己的模型：插件不再单独存 API 地址、密钥和模型名，
// 可跟随 DSH 默认模型，也可直接从 DSH 已接入的模型列表里固定选一个。
export function setDshContext(ctx) {
  setBridgeContext(ctx)
}

// DSH 的网关（opencode-go 之类）按会话路由，缺 sessionId 会直接 400，插件自带一个固定会话号。
const DSH_SESSION = 'dsh-podwave-translate'
const DSH_SYSTEM_PROMPT =
  'You are a fast, accurate podcast subtitle translator. Translate each numbered line directly without explanation, commentary, or merging lines. Output strictly numbered lines in the format "1. translation" matching the exact input line count.'

/**
 * 为字幕翻译挑选最轻量、低延迟的思考档位：优先关闭思考（off/none/minimal），其次用最低档（low）或最小 budget。
 */
export function pickFastReasoningEffort(model) {
  const efforts = Array.isArray(model?.reasoning?.efforts) ? model.reasoning.efforts : []
  if (!efforts.length) return undefined
  for (const preferred of ['off', 'none', 'minimal', 'low']) {
    const hit = efforts.find((item) => item?.id === preferred)
    if (hit) return hit.id
  }
  const budget = efforts
    .filter((item) => typeof item?.id === 'string' && item.id.startsWith('budget:'))
    .sort((a, b) => Number(a.id.slice(7)) - Number(b.id.slice(7)))[0]
  if (budget) return budget.id
  return efforts[0]?.id
}

export function dshSelection() {
  const config = loadConfig()
  const pinned = parseDshRoute(config.dshRoute)
  if (pinned && getDshContext()?.get?.('llm')) {
    return {
      provider: pinned.provider,
      model: pinned.model,
      label: `${pinned.provider} / ${pinned.model}`,
      pinned: true,
    }
  }
  return defaultDshSelection()
}

async function requestDshBatch(llm, route, batch, target, { signal, sessionId = DSH_SESSION } = {}) {
  const maxTokens = Math.min(8192, Math.max(4096, batch.length * 120 + 1536))
  const call = await llm.prepareCall(
    {
      provider: route.provider,
      model: route.model,
      maxTokens,
    },
    signal,
    (controls, model) => {
      const effort = pickFastReasoningEffort(model)
      return effort === undefined ? controls : { ...controls, reasoningEffort: effort }
    },
  )
  let text = ''
  for await (const chunk of call.stream({
    ...call.config,
    system: DSH_SYSTEM_PROMPT,
    messages: [
      // DSH 0.3 的一次性用户输入不需要（也不应携带）持久消息的 id/source。
      { role: 'user', content: [{ type: 'text', text: buildUserPrompt(batch, target) }] },
    ],
    sessionId,
    ...(signal ? { signal } : {}),
  })) {
    if (chunk.type === 'text-delta') text += chunk.text
    else if (chunk.type === 'finish' && (chunk.reason?.kind === 'error' || chunk.reason?.kind === 'aborted')) {
      throw new Error(chunk.reason.failure?.message || '模型调用失败')
    }
  }
  const parsed = parseNumbered(text, batch.length)
  if (parsed.size === batch.length) return parsed
  // 长段落或短行合并导致编号错位/截断时对半降批重试，保证一行对一行。
  if (batch.length > 1) {
    const mid = Math.ceil(batch.length / 2)
    const merged = new Map()
    for (const [index, value] of await requestDshBatch(llm, route, batch.slice(0, mid), target, { signal, sessionId })) merged.set(index, value)
    for (const [index, value] of await requestDshBatch(llm, route, batch.slice(mid), target, { signal, sessionId })) merged.set(index + mid, value)
    return merged
  }
  const single = String(parsed.get(1) || text.trim().replace(/^\d+[.、)]\s*/, '')).trim()
  return single ? new Map([[1, single]]) : new Map()
}

export async function translateWithDsh(
  items,
  target,
  {
    onBatch,
    shouldContinue = () => true,
    concurrency = DSH_CONCURRENCY,
    batchSize = DSH_BATCH_SIZE,
    signal = null,
    sessionPrefix = DSH_SESSION,
    priority = false,
  } = {},
) {
  const llm = getDshContext()?.get?.('llm')
  const route = dshSelection()
  if (!llm || !route) throw Object.assign(new Error('当前没有可用的 DSH 模型，先在 DSH 里选一个模型'), { status: 503 })
  if (!items.length) return new Map()
  if (signal?.aborted) throw new Error('翻译已取消')

  const batches = []
  for (let start = 0; start < items.length; start += batchSize) {
    batches.push(items.slice(start, start + batchSize))
  }

  const result = new Map()
  const abortController = new AbortController()
  const onExternalAbort = () => abortController.abort()
  if (signal) signal.addEventListener('abort', onExternalAbort, { once: true })
  let nextIndex = 0
  let notifyChain = Promise.resolve()
  let firstError = null

  const enqueueSave = (batchMap, batch) => {
    if (!batchMap.size || !onBatch) return Promise.resolve()
    const runSave = notifyChain.then(() => onBatch(batchMap, batch))
    notifyChain = runSave.catch(() => {})
    return runSave
  }

  const workerCount = Math.min(Math.max(1, concurrency), batches.length)
  const worker = async (workerIndex) => {
    const sessionId = workerIndex === 0 ? sessionPrefix : `${sessionPrefix}-${workerIndex}`
    for (;;) {
      if (firstError) return
      if (abortController.signal.aborted || !shouldContinue()) {
        const err = new Error('翻译已取消')
        if (!firstError) firstError = err
        abortController.abort()
        throw err
      }
      const index = nextIndex
      nextIndex += 1
      if (index >= batches.length) return
      const batch = batches[index]
      const parsed = await requestSem.run(
        () => requestDshBatch(llm, route, batch, target, { signal: abortController.signal, sessionId }),
        { priority, signal: abortController.signal, abortMessage: '翻译已取消' },
      )
      const batchMap = new Map()
      batch.forEach((line, lineIndex) => {
        const value = parsed.get(lineIndex + 1)
        if (value) {
          result.set(line.id, value)
          batchMap.set(line.id, value)
        }
      })
      await enqueueSave(batchMap, batch)
    }
  }

  try {
    const outcomes = await Promise.allSettled(
      Array.from({ length: workerCount }, (_, workerIndex) =>
        worker(workerIndex).catch((err) => {
          if (!firstError) firstError = err
          if (abortController.signal.aborted || !shouldContinue()) abortController.abort()
          throw err
        }),
      ),
    )
    if (!firstError) {
      const rejected = outcomes.find((item) => item.status === 'rejected')
      if (rejected) firstError = rejected.reason
    }
  } finally {
    if (signal) signal.removeEventListener('abort', onExternalAbort)
    await notifyChain.catch(() => {})
  }

  if (firstError) throw firstError
  if (!result.size) throw new Error('模型没有返回可解析的译文')
  return result
}

export function currentLocalModel() {
  const name = loadModelConfig().translateModel
  const dir = modelDir(name)
  const gguf = fs.existsSync(dir) ? fs.readdirSync(dir).find((file) => file.endsWith('.gguf')) : null
  const mlx = fs.existsSync(path.join(dir, 'model.safetensors'))
  // 同样以 catalog 元数据为准，别靠文件存在与否猜引擎（MLX 与 llama 目录都可能有两种文件）。
  const artifact = artifactByDir(name, 'translate')
  const engine = artifact ? (artifact.engine === 'mlx' ? 'mlx' : 'llama') : mlx ? 'mlx' : gguf ? 'llama' : 'none'
  return { name, dir, ready: Boolean(mlx || gguf), engine }
}

export function canTranslate(provider) {
  const config = loadConfig()
  const useProvider = provider || config.provider
  if (useProvider === 'api') return Boolean(config.apiKey)
  if (useProvider === 'local') return currentLocalModel().ready
  return Boolean(dshSelection())
}

export function publicConfig() {
  const config = loadConfig()
  const local = currentLocalModel()
  const dsh = dshSelection()
  const dshDefault = defaultDshSelection()
  return {
    provider: config.provider,
    target: config.target,
    autoAfterTranscribe: config.autoAfterTranscribe !== false,
    dshRoute: config.dshRoute || '',
    dshProvider: dsh?.provider || '',
    dshModel: dsh?.model || '',
    dshLabel: dsh?.label || '',
    dshDefaultLabel: dshDefault?.label || '',
    dshReady: Boolean(dsh),
    apiBase: config.apiBase,
    apiModel: config.apiModel,
    apiKeyMasked: config.apiKey ? `${config.apiKey.slice(0, 3)}****${config.apiKey.slice(-4)}` : '',
    hasApiKey: Boolean(config.apiKey),
    localModel: local.name,
    localReady: local.ready,
    concurrency: clampConcurrency(config.concurrency, DEFAULT_TRANSLATE_CONCURRENCY, 1, 12),
  }
}

// 列出当前 API 地址下能调用的模型（OpenAI 兼容的 GET /models）。
// 用户换了第三方中转或本地 ollama / vLLM 时，不想自己猜模型名；也允许留空 key（本机服务常常不要）。
export async function listApiModels({ base, key } = {}) {
  const config = loadConfig()
  // undefined 才算「没传，用已保存的」；显式传空串表示用户把这个框清空了，要报错而不是偷偷回落到默认地址。
  const rawBase = base === undefined ? config.apiBase : base
  const rawKey = key === undefined ? config.apiKey : key
  const apiBase = String(rawBase || '').trim().replace(/\/+$/, '')
  const apiKey = String(rawKey || '').trim()
  if (!apiBase) throw Object.assign(new Error('还没有填 API 地址'), { status: 400 })
  const headers = { accept: 'application/json' }
  if (apiKey) headers.authorization = `Bearer ${apiKey}`
  const endpoints = [`${apiBase}/models`]
  // 有些网关只暴露 /v1/models，而用户把地址填成根域名。
  if (!/\/v\d+$/.test(apiBase)) endpoints.push(`${apiBase}/v1/models`)
  let lastError = null
  for (const url of endpoints) {
    let response
    try {
      response = await fetch(url, { headers, signal: AbortSignal.timeout(15_000) })
    } catch (error) {
      lastError = error
      continue
    }
    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      lastError = Object.assign(new Error(`列模型失败 ${response.status}：${detail.slice(0, 200)}`), { status: 502 })
      if (response.status === 404 || response.status === 405) continue
      throw lastError
    }
    const data = await response.json().catch(() => null)
    const rows = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : []
    const models = []
    for (const row of rows) {
      const id = typeof row === 'string' ? row : row?.id || row?.name || ''
      if (id && !models.includes(id)) models.push(String(id))
    }
    models.sort((a, b) => a.localeCompare(b))
    return { base: apiBase, models, current: config.apiModel, url }
  }
  const reason = lastError?.message || '连不上'
  throw Object.assign(new Error(`列模型失败：${reason}`), { status: 502 })
}

const KANA_RE = /[\u3040-\u30ff\u31f0-\u31ff\uff66-\uff9f]/
const HANGUL_RE = /[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/
const HAN_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/
// 拉丁字母 + 常见带音标的拉丁字母（法/德/西/葡…）+ 希腊/西里尔，都算「非汉字」。
const LATIN_RE = /[A-Za-z\u00c0-\u024f\u0370-\u03ff\u0400-\u04ff]/

export function scriptCounts(text) {
  const counts = { han: 0, kana: 0, hangul: 0, latin: 0 }
  for (const char of Array.from(String(text || ''))) {
    if (KANA_RE.test(char)) counts.kana += 1
    else if (HANGUL_RE.test(char)) counts.hangul += 1
    else if (HAN_RE.test(char)) counts.han += 1
    else if (LATIN_RE.test(char)) counts.latin += 1
  }
  return counts
}

function looksChinese(text) {
  const { han, kana, hangul, latin } = scriptCounts(text)
  if (!han || kana || hangul) return false
  return han >= latin
}

function looksEnglish(text) {
  const { han, kana, hangul, latin } = scriptCounts(text)
  if (!latin) return false
  return latin >= han + kana + hangul
}

/**
 * 只翻与目标语言不同的行。
 *
 * 以前按「CJK 字符占比」判断，假名和谚文都被算进 CJK：日语行占比接近 1，
 * 就被当成「已经是中文 → 不用翻」，日语/韩语视频一行译文都生不出来。
 * 现在按文字体系判断：有假名或谚文一定不是中文，纯汉字才算中文。
 */
export function needsTranslation(line, target) {
  const text = String(line?.text || '')
  const { han, kana, hangul, latin } = scriptCounts(text)
  if (!han && !kana && !hangul && !latin) return false // 纯数字/标点不用翻
  if (target === 'zh') {
    if (kana || hangul) return true
    return !looksChinese(text)
  }
  if (target === 'en') {
    if (han || kana || hangul) return true
    return !looksEnglish(text)
  }
  return true
}

export function parseNumbered(text, count) {
  const result = new Map()
  for (const line of String(text || '').split('\n')) {
    const match = /^\s*(\d+)[.、)]\s*(.+?)\s*$/.exec(line)
    if (!match) continue
    const index = Number(match[1])
    if (index >= 1 && index <= count) result.set(index, match[2])
  }
  return result
}

// API 对超长或不完整输出不能假装成功：只保存已确认的行，并明确指出哪些行需要重试。
export function missingNumberedItems(batch, parsed) {
  const missing = []
  batch.forEach((line, index) => {
    if (!String(parsed.get(index + 1) || '').trim()) missing.push(line)
  })
  return missing
}

function waitBackoff(ms, signal) {
  if (signal?.aborted) return Promise.resolve()
  return new Promise((resolve) => {
    const onAbort = () => {
      clearTimeout(timer)
      resolve()
    }
    const timer = setTimeout(() => {
      if (signal) signal.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    if (signal) signal.addEventListener('abort', onAbort, { once: true })
  })
}

async function fetchWithRetry(url, init, { attempts = 3, timeoutMs = 120000, signal = null } = {}) {
  if (signal?.aborted) throw new Error('翻译已取消')
  let lastError = null
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const timeoutSignal = AbortSignal.timeout(timeoutMs)
      const reqSignal = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal
      const response = await fetch(url, { ...init, signal: reqSignal })
      if (response.status === 429 || response.status >= 500) {
        const detail = await response.text().catch(() => '')
        lastError = new Error(`翻译 API ${response.status}：${detail.slice(0, 200)}`)
        let delayMs = attempt * 1500
        if (response.status === 429) {
          const sec = Number(response.headers?.get?.('retry-after'))
          if (Number.isFinite(sec) && sec > 0) {
            delayMs = Math.max(500, Math.min(8000, Math.round(sec * 1000)))
          }
        }
        if (attempt < attempts) {
          await waitBackoff(delayMs, signal)
          if (signal?.aborted) throw new Error('翻译已取消')
          continue
        }
        throw lastError
      }
      return response
    } catch (error) {
      if (signal?.aborted) throw new Error('翻译已取消')
      lastError = error
      const retryable = error?.name === 'TimeoutError' || /fetch failed|network|ECONN|ETIMEDOUT/i.test(String(error?.message || error))
      if (retryable && attempt < attempts) {
        await waitBackoff(attempt * 1500, signal)
        if (signal?.aborted) throw new Error('翻译已取消')
        continue
      }
      throw error
    }
  }
  throw lastError
}

async function requestApiBatch(batch, system, config, { signal = null } = {}) {
  if (signal?.aborted) throw new Error('翻译已取消')
  const content = batch.map((line, index) => `${index + 1}. ${line.text}`).join('\n')
  const response = await fetchWithRetry(
    `${config.apiBase.replace(/\/+$/, '')}/chat/completions`,
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.apiModel,
        temperature: 0.2,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content },
        ],
      }),
    },
    { signal },
  )
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`翻译 API ${response.status}：${detail.slice(0, 200)}`)
  }
  const data = await response.json().catch(() => null)
  if (!data || !Array.isArray(data.choices) || typeof data.choices[0]?.message?.content !== 'string') {
    throw new Error(data?.error?.message ? `翻译 API：${String(data.error.message).slice(0, 200)}` : '翻译 API 返回格式不正确：没有字幕内容')
  }
  const parsed = parseNumbered(data.choices[0].message.content, batch.length)
  if (parsed.size === batch.length) return parsed
  // 行数对不上说明模型把几行并成一行（短行尤其常见），编号会整体后移。
  // 降批重试，直到一行对一行；单行不可能再错位。
  if (batch.length > 1) {
    const mid = Math.ceil(batch.length / 2)
    const merged = new Map()
    for (const [index, text] of await requestApiBatch(batch.slice(0, mid), system, config, { signal })) merged.set(index, text)
    for (const [index, text] of await requestApiBatch(batch.slice(mid), system, config, { signal })) merged.set(index + mid, text)
    return merged
  }
  const single = String(parsed.get(1) || '').trim()
  return single ? new Map([[1, single]]) : new Map()
}

export async function translateWithApi(
  items,
  target,
  config,
  { onBatch, shouldContinue = () => true, concurrency = API_TRANSLATE_CONCURRENCY, batchSize = 20, signal = null, priority = false } = {},
) {
  const language = target === 'zh' ? 'Simplified Chinese' : 'English'
  const system = `You are a professional subtitle translator. Translate each numbered line into ${language}. Preserve proper names, numbers and terminology. Output only numbered lines in the format "1. translation".`
  if (!items.length) return new Map()
  if (signal?.aborted) throw new Error('翻译已取消')

  const batches = []
  for (let start = 0; start < items.length; start += batchSize) {
    batches.push(items.slice(start, start + batchSize))
  }

  const result = new Map()
  const abortController = new AbortController()
  const onExternalAbort = () => abortController.abort()
  if (signal) signal.addEventListener('abort', onExternalAbort, { once: true })
  let nextIndex = 0
  let incomplete = 0
  let firstError = null
  let notifyChain = Promise.resolve()

  const enqueueSave = (parsed, batch) => {
    if (!onBatch) return Promise.resolve()
    const runSave = notifyChain.then(() => onBatch(parsed, batch))
    notifyChain = runSave.catch(() => {})
    return runSave
  }

  const workerCount = Math.min(Math.max(1, concurrency), batches.length)
  const worker = async () => {
    for (;;) {
      if (firstError) return
      if (abortController.signal.aborted || !shouldContinue()) {
        const err = new Error('翻译已取消')
        if (!firstError) firstError = err
        abortController.abort()
        throw err
      }
      const index = nextIndex
      nextIndex += 1
      if (index >= batches.length) return
      const batch = batches[index]
      const parsed = await requestSem.run(
        () => requestApiBatch(batch, system, config, { signal: abortController.signal }),
        { priority, signal: abortController.signal, abortMessage: '翻译已取消' },
      )
      const missing = missingNumberedItems(batch, parsed)
      incomplete += missing.length
      batch.forEach((line, lineIndex) => {
        const text = parsed.get(lineIndex + 1)
        if (text) result.set(line.id, text)
      })
      // 先落盘当前批，后续 API 失败时不会把前面成功的译文一起丢掉。
      await enqueueSave(parsed, batch)
    }
  }

  try {
    const outcomes = await Promise.allSettled(
      Array.from({ length: workerCount }, () =>
        worker().catch((err) => {
          if (!firstError) firstError = err
          if (abortController.signal.aborted || !shouldContinue()) abortController.abort()
          throw err
        }),
      ),
    )
    if (!firstError) {
      const rejected = outcomes.find((item) => item.status === 'rejected')
      if (rejected) firstError = rejected.reason
    }
  } finally {
    if (signal) signal.removeEventListener('abort', onExternalAbort)
    await notifyChain.catch(() => {})
  }

  if (firstError) throw firstError
  if (incomplete) {
    const error = new Error(`API 返回不完整：${incomplete} 行缺少编号译文；已保存其它行，可重试缺失部分`)
    error.incomplete = incomplete
    throw error
  }
  return result
}

// llama-server 也会把短行并起来，编号一错就整批错位；行数对不上就降批重试。
async function translateWithLlamaAligned(items, target) {
  const parsed = await translateWithLlama(items, target)
  if (parsed.length === items.length) return parsed
  if (items.length <= 1) return parsed.slice(0, 1)
  const mid = Math.ceil(items.length / 2)
  const left = await translateWithLlamaAligned(items.slice(0, mid), target)
  const right = await translateWithLlamaAligned(items.slice(mid), target)
  return [...left, ...right.map((entry) => ({ index: entry.index + mid, text: entry.text }))]
}

// 常驻本地 MLX 翻译进程：实时字幕或分批翻译不再每句冷启动重载 1GB 模型。
// 空闲超过 2 分钟自动退出释放统一内存；插件重载/禁用时由 closeLocalTranslator() 显式关闭。
let localWorker = null

function touchLocalWorkerIdle(worker) {
  if (worker.idleTimer) clearTimeout(worker.idleTimer)
  worker.idleTimer = setTimeout(() => {
    if (localWorker === worker) closeLocalTranslator()
  }, LOCAL_WORKER_IDLE_MS)
  worker.idleTimer.unref?.()
}

export function closeLocalTranslator() {
  const worker = localWorker
  localWorker = null
  if (!worker) return
  if (worker.idleTimer) clearTimeout(worker.idleTimer)
  worker.dead = true
  for (const [, waiter] of worker.pending) {
    waiter.reject(new Error('本地翻译进程已关闭'))
  }
  worker.pending.clear()
  try {
    worker.child.stdin?.write('{"cmd":"quit"}\n')
    worker.child.stdin?.end()
  } catch {
    /* ignore */
  }
  try {
    worker.child.kill('SIGTERM')
  } catch {
    /* ignore */
  }
}

function ensureLocalWorker(dir) {
  if (localWorker && localWorker.modelDir === dir && !localWorker.dead) {
    touchLocalWorkerIdle(localWorker)
    return localWorker
  }
  closeLocalTranslator()
  const child = spawn(PYTHON, [SERVER_SCRIPT, '--model-dir', dir], {
    env: { ...process.env, HF_HUB_OFFLINE: '1', TOKENIZERS_PARALLELISM: 'false', PYTHONUNBUFFERED: '1' },
    stdio: ['pipe', 'pipe', 'pipe'],
  })
  const worker = {
    child,
    modelDir: dir,
    dead: false,
    ready: false,
    stderr: '',
    buf: '',
    seq: 0,
    pending: new Map(),
    idleTimer: null,
    readyPromise: null,
  }
  let resolveReady
  let rejectReady
  worker.readyPromise = new Promise((resolve, reject) => {
    resolveReady = resolve
    rejectReady = reject
  })

  child.stdout.on('data', (chunk) => {
    worker.buf += chunk.toString('utf8')
    for (;;) {
      const idx = worker.buf.indexOf('\n')
      if (idx < 0) break
      const line = worker.buf.slice(0, idx).trim()
      worker.buf = worker.buf.slice(idx + 1)
      if (!line) continue
      let msg
      try {
        msg = JSON.parse(line)
      } catch {
        continue
      }
      if (msg.ready) {
        worker.ready = true
        resolveReady()
        continue
      }
      const waiter = worker.pending.get(msg.id)
      if (!waiter) continue
      worker.pending.delete(msg.id)
      if (msg.error) waiter.reject(new Error(String(msg.error)))
      else waiter.resolve(msg.results || {})
    }
  })
  child.stderr.on('data', (chunk) => {
    worker.stderr = (worker.stderr + chunk.toString('utf8')).slice(-4000)
  })
  const failAll = (reason) => {
    if (worker.dead) return
    worker.dead = true
    if (worker.idleTimer) clearTimeout(worker.idleTimer)
    if (localWorker === worker) localWorker = null
    if (!worker.ready) rejectReady(reason)
    for (const [, waiter] of worker.pending) waiter.reject(reason)
    worker.pending.clear()
  }
  child.on('error', (err) => failAll(new Error(`本地翻译启动失败：${err.message}`)))
  child.on('close', (code) => {
    const tail = worker.stderr.trim().split('\n').slice(-4).join('\n')
    failAll(new Error(`本地翻译进程退出（code=${code}）${tail ? `\n${tail}` : ''}`))
  })
  touchLocalWorkerIdle(worker)
  localWorker = worker
  return worker
}

async function runOneShotLocal(dir, items, target) {
  const work = path.join(DATA_DIR, 'transcripts', '.work')
  await mkdir(work, { recursive: true })
  const input = path.join(work, `translate-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.json`)
  await writeFile(
    input,
    JSON.stringify({
      model_dir: dir,
      target,
      items: items.map((line) => ({ id: line.id, text: line.text })),
    }),
    'utf8',
  )
  try {
    const child = spawn(PYTHON, [SCRIPT, input], {
      env: { ...process.env, HF_HUB_OFFLINE: '1', TOKENIZERS_PARALLELISM: 'false' },
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', (chunk) => { stdout += chunk.toString() })
    child.stderr.on('data', (chunk) => { stderr = (stderr + chunk.toString()).slice(-4000) })
    const code = await new Promise((resolve, reject) => {
      child.on('error', reject)
      child.on('close', resolve)
    })
    if (code !== 0) throw new Error(`本地翻译退出码 ${code}${stderr ? `\n${stderr.split('\n').slice(-4).join('\n')}` : ''}`)
    return JSON.parse(stdout)
  } finally {
    rm(input, { force: true }).catch(() => {})
  }
}

async function requestLocalMlxBatch(dir, batch, target) {
  if (fs.existsSync(SERVER_SCRIPT)) {
    const worker = ensureLocalWorker(dir)
    await worker.readyPromise
    touchLocalWorkerIdle(worker)
    const id = ++worker.seq
    const payload = { id, target, items: batch.map((line) => ({ id: line.id, text: line.text })) }
    return new Promise((resolve, reject) => {
      worker.pending.set(id, { resolve, reject })
      try {
        worker.child.stdin.write(`${JSON.stringify(payload)}\n`)
      } catch (err) {
        worker.pending.delete(id)
        reject(err)
      }
    })
  }
  return runOneShotLocal(dir, batch, target)
}

async function translateWithLocal(items, target, { onBatch, shouldContinue = () => true, signal = null } = {}) {
  const model = currentLocalModel()
  const result = new Map()
  if (model.engine === 'llama') {
    for (let start = 0; start < items.length; start += LOCAL_BATCH_SIZE) {
      if (signal?.aborted || !shouldContinue()) throw new Error('翻译已取消')
      const batch = items.slice(start, start + LOCAL_BATCH_SIZE)
      const parsed = await translateWithLlamaAligned(batch, target)
      const batchMap = new Map()
      for (const entry of parsed) {
        const line = batch[entry.index]
        if (line && entry.text) {
          result.set(line.id, entry.text)
          batchMap.set(line.id, entry.text)
        }
      }
      if (batchMap.size) await onBatch?.(batchMap, batch)
    }
    return result
  }
  for (let start = 0; start < items.length; start += LOCAL_BATCH_SIZE) {
    if (signal?.aborted || !shouldContinue()) throw new Error('翻译已取消')
    const batch = items.slice(start, start + LOCAL_BATCH_SIZE)
    const parsed = await requestLocalMlxBatch(model.dir, batch, target)
    const batchMap = new Map()
    for (const line of batch) {
      const text = String(parsed?.[String(line.id)] ?? parsed?.[line.id] ?? '').trim()
      if (text) {
        result.set(line.id, text)
        batchMap.set(line.id, text)
      }
    }
    if (batchMap.size) await onBatch?.(batchMap, batch)
  }
  return result
}

/**
 * 按当前配置把一批 `{ id, text }` 翻成 target，返回 Map<id, 译文>。
 *
 * 实时字幕和自动翻译共用它：确保「走哪条通道」与整集翻译完全一致。
 * provider 显式传入时以传入的为准；onBatch 统一收到 `(batchMap, batch)`。
 */
export async function translateItems(
  items,
  target = 'zh',
  { provider, onBatch, shouldContinue, signal = null, sessionSlot = null, priority = false } = {},
) {
  const list = (items || []).filter((item) => item && item.id !== undefined && String(item.text || '').trim())
  if (!list.length) return new Map()
  const config = loadConfig()
  const useProvider = provider || config.provider
  if (useProvider === 'api') {
    if (!config.apiKey) throw Object.assign(new Error('还没有填 DeepSeek API key，去设置里填一个'), { status: 400 })
    const apiOnBatch = onBatch
      ? async (parsed, batch) => {
          const translated = new Map()
          batch.forEach((line, index) => {
            const text = parsed.get(index + 1)
            if (text) translated.set(line.id, text)
          })
          if (translated.size) await onBatch(translated, batch)
        }
      : undefined
    return translateWithApi(list, target, config, { onBatch: apiOnBatch, shouldContinue, signal, priority })
  }
  if (useProvider === 'local') {
    return localRequestSem.run(() => translateWithLocal(list, target, { onBatch, shouldContinue, signal }), { signal, priority })
  }
  const sessionPrefix = sessionSlot === null ? `${DSH_SESSION}-live${++interactiveSession}`
    : sessionSlot > 0 ? `${DSH_SESSION}-e${sessionSlot}` : DSH_SESSION
  return translateWithDsh(list, target, { onBatch, shouldContinue, signal, sessionPrefix, priority })
}

function translationKey(episodeId, target) {
  return jobKey({ type: 'translate', episodeId, target })
}

// 哪些行需要翻译：默认只挑还没有译文的；force 时把已有的也一起挑出来重翻。
export function pendingTranslationLines(lines, target, { force = false } = {}) {
  return (lines || []).filter((line) => needsTranslation(line, target) && (force || !line.translations?.[target]))
}

export async function startTranslation(episodeId, { target = 'zh', provider, force = false } = {}) {
  const config = loadConfig()
  const useProvider = provider || config.provider
  const transcript = await readTranscript(episodeId)
  if (!transcript) throw Object.assign(new Error('先转写这一集'), { status: 409 })
  if (useProvider === 'api' && !config.apiKey) throw Object.assign(new Error('还没有填 DeepSeek API key'), { status: 400 })
  if (useProvider === 'dsh' && !dshSelection()) {
    throw Object.assign(new Error('当前没有可用的 DSH 模型，先在 DSH 里选一个模型'), { status: 503 })
  }
  if (useProvider === 'local' && !currentLocalModel().ready) {
    throw Object.assign(new Error('本地翻译模型还没下载好'), { status: 503 })
  }

  const key = translationKey(episodeId, target)
  const current = getJob(key)
  // 已有任务在跑时不重复开一个（避免重复计费），直接把当前状态回给调用方。
  if (activeTranslations.has(key) || (current && (current.status === 'queued' || current.status === 'running'))) {
    return getTranslationState(episodeId, target)
  }

  const pending = pendingTranslationLines(transcript.lines, target, { force })
  const eligible = transcript.lines.filter((line) => needsTranslation(line, target)).length
  if (!pending.length) {
    const existing = transcript.lines.filter((line) => line.translations?.[target]).length
    upsertJob({ key, type: 'translate', episodeId, target, provider: useProvider, status: 'done', finishedAt: Date.now(), progress: { done: existing, total: eligible }, error: null })
    // 一行都不用翻时要说清楚原因，否则「重新翻译」看起来像按钮坏了。
    return {
      ...(await getTranslationState(episodeId, target)),
      skipped: true,
      reason: eligible === 0
        ? '这一集本来就是目标语言，没有需要翻译的行'
        : '所有行都已有译文，这次没有需要重翻的内容',
    }
  }

  const slotFree = hasFreeTranslateSlot(useProvider)
  const abortController = new AbortController()
  activeTranslations.set(key, { key, episodeId, target, abortController })

  upsertJob({
    key,
    type: 'translate',
    episodeId,
    episodeTitle: transcript.title || '',
    target,
    provider: useProvider,
    status: slotFree ? 'running' : 'queued',
    stage: slotFree ? 'translating' : 'queued',
    queuedAt: Date.now(),
    startedAt: slotFree ? Date.now() : null,
    finishedAt: null,
    progress: { done: 0, total: pending.length, percent: 0, unit: 'lines' },
    error: null,
  })

  ;(async () => {
    let saved = 0
    let slot = null
    const saveBatch = async (mapping, batch) => {
      saved += await saveTranslationBatch(episodeId, target, useProvider, batch, mapping, abortController.signal)
      const pct = Math.min(99.5, Math.round((saved / Math.max(1, pending.length)) * 1000) / 10)
      if (!abortController.signal.aborted && getJob(key)?.status !== 'cancelled') {
        upsertJob({ key, stage: 'translating', progress: { done: saved, total: pending.length, percent: pct, unit: 'lines' } })
      }
    }
    try {
      slot = await acquireTranslateSlot(useProvider, { signal: abortController.signal })
      if (abortController.signal.aborted || getJob(key)?.status === 'cancelled') {
        throw new Error('用户取消了翻译')
      }
      upsertJob({ key, status: 'running', stage: 'translating', startedAt: Date.now() })
      const items = pending.map((line) => ({ id: line.id, text: line.text }))
      await translateItems(items, target, {
        provider: useProvider,
        signal: abortController.signal,
        sessionSlot: slot.slotIndex,
        shouldContinue: () => !abortController.signal.aborted && getJob(key)?.status !== 'cancelled',
        onBatch: saveBatch,
      })
      const disk = getJobFresh(key)
      if (abortController.signal.aborted || disk?.status === 'cancelled' || disk?.stage === 'cancelling') {
        throw new Error('用户取消了翻译')
      }
      upsertJob({
        key,
        status: 'done',
        stage: 'done',
        finishedAt: Date.now(),
        progress: { done: saved, total: pending.length, percent: 100, unit: 'lines' },
        error: null,
      })
    } catch (error) {
      const disk = getJobFresh(key)
      const cancelled = abortController.signal.aborted || disk?.status === 'cancelled' || disk?.stage === 'cancelling'
      const pct = Math.round((saved / Math.max(1, pending.length)) * 1000) / 10
      if (cancelled) {
        upsertJob({
          key,
          status: 'cancelled',
          stage: 'cancelled',
          finishedAt: Date.now(),
          progress: { done: saved, total: pending.length, percent: pct, unit: 'lines' },
          error: '用户取消了翻译',
        })
      } else {
        const message = error.message || String(error)
        console.error(`[dsh-podwave] translation failed (${episodeId}, ${target}, ${useProvider}, ${saved}/${pending.length} saved): ${message}`)
        upsertJob({
          key,
          status: 'error',
          stage: 'error',
          finishedAt: Date.now(),
          progress: { done: saved, total: pending.length, percent: pct, unit: 'lines' },
          error: message,
        })
      }
    } finally {
      slot?.release()
      activeTranslations.delete(key)
      flushJobs()
    }
  })()

  return getTranslationState(episodeId, target)
}

export function cancelTranslation(episodeId, target = 'zh') {
  const key = translationKey(episodeId, target)
  const job = getJob(key)
  if (!job) return { status: 'none' }
  if (job.status === 'done' || job.status === 'error' || job.status === 'cancelled') {
    return { status: job.status }
  }
  const active = activeTranslations.get(key)
  if (active) {
    active.abortController.abort()
  }
  upsertJob({
    key,
    status: 'cancelled',
    stage: 'cancelled',
    finishedAt: Date.now(),
    error: '用户取消了翻译',
  })
  flushJobs()
  return { status: 'cancelled' }
}

export function stopAllTranslations() {
  for (const entry of activeTranslations.values()) {
    entry.abortController.abort()
    const disk = getJobFresh(entry.key) || getJob(entry.key)
    if (disk && (disk.status === 'queued' || disk.status === 'running')) {
      upsertJob({
        key: entry.key,
        status: 'cancelled',
        stage: 'cancelled',
        finishedAt: Date.now(),
        error: '翻译已停止（插件重新加载），已保存的译文保留，可以重试续翻',
      })
    }
  }
  flushJobs()
}

// 单行重翻：某一行翻得不对时，只重翻这一行（一次调用，成本可忽略），不动别的行。
export async function translateLine(episodeId, lineId, { target = 'zh', provider } = {}) {
  const config = loadConfig()
  const useProvider = provider || config.provider
  const transcript = await readTranscript(episodeId)
  if (!transcript) throw Object.assign(new Error('先转写这一集'), { status: 409 })
  const line = transcript.lines.find((item) => String(item.id) === String(lineId))
  if (!line) throw Object.assign(new Error('找不到这一行'), { status: 404 })
  if (useProvider === 'api' && !config.apiKey) throw Object.assign(new Error('还没有填 DeepSeek API key'), { status: 400 })
  if (useProvider === 'dsh' && !dshSelection()) {
    throw Object.assign(new Error('当前没有可用的 DSH 模型，先在 DSH 里选一个模型'), { status: 503 })
  }
  if (useProvider === 'local' && !currentLocalModel().ready) {
    throw Object.assign(new Error('本地翻译模型还没下载好'), { status: 503 })
  }
  const items = [{ id: line.id, text: line.text }]
  const mapping = await translateItems(items, target, { provider: useProvider, priority: true })
  const text = mapping?.get?.(line.id)
  if (!text) throw Object.assign(new Error('这一行没有拿到译文，可以稍后再试'), { status: 502 })
  if (!(await saveTranslationBatch(episodeId, target, useProvider, items, mapping))) {
    throw Object.assign(new Error('这一行已修改，请重新翻译'), { status: 409 })
  }
  const fresh = await readTranscript(episodeId)
  return { line: fresh?.lines.find((item) => String(item.id) === String(lineId)), translation: text, provider: useProvider }
}

// 后端以 transcript 为准统计「已翻/待翻」，并保留持久 job 的错误与进度。
// status: none（未开始）/ running|queued / error（含已落盘进度）/ partial（部分完成）/ done。
export async function getTranslationState(episodeId, target = 'zh') {
  const transcript = await readTranscript(episodeId)
  const key = translationKey(episodeId, target)
  const job = getJob(key)
  const lines = transcript?.lines || []
  const eligible = lines.filter((line) => needsTranslation(line, target)).length
  const translated = lines.filter((line) => needsTranslation(line, target) && line.translations?.[target]).length
  const missing = Math.max(0, eligible - translated)
  const progress = job?.progress || { done: 0, total: 0 }
  const base = { translated, total: eligible, missing, provider: transcript?.providers?.[target] || null, progress }

  if (job && (job.status === 'queued' || job.status === 'running')) {
    return { ...base, status: job.status }
  }
  // 字幕是落盘结果的唯一事实来源：全部翻完时，清掉可能残留的旧错误/中断标记。
  if (lines.length && !missing) return { ...base, status: 'done' }
  if (job && (job.status === 'error' || job.status === 'interrupted')) {
    return { ...base, status: 'error', error: job.error || '任务已中断' }
  }
  if (!transcript) return { ...base, status: 'none' }
  return { ...base, status: translated > 0 ? 'partial' : 'none' }
}
