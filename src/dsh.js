// DSH 宿主能力桥接：统一读取已接入的 LLM 模型列表、默认模型、DeepSeek 账号/凭证、
// OpenAI 兼容语音接口以及 DSH 内置语音识别（speechToText），免去插件内重复填 API Key。
const MODEL_CACHE_TTL_MS = 30_000
const ASR_CACHE_TTL_MS = 5_000
const PROVIDER_MODELS_TIMEOUT_MS = 4_000
const REQUEST_TIMEOUT_MS = 180_000
const MAX_ATTEMPTS = 4

let dshContext = null
let contextGeneration = 0
let unsubscribers = []
let modelsCache = { ctx: null, at: 0, value: null }
let asrSnapshot = { ctx: null, at: 0, channels: [] }
let asrRefreshPromise = null
let asrRefreshId = 0
// 同一个宿主一旦提供统一授权，服务重载的空窗不再视为旧版宿主。
const unifiedContexts = new WeakSet()

function clearWatchers() {
  for (const off of unsubscribers) {
    try {
      off?.()
    } catch {
      /* ignore */
    }
  }
  unsubscribers = []
}

export function setDshContext(ctx) {
  clearWatchers()
  dshContext = ctx || null
  contextGeneration += 1
  modelsCache = { ctx: dshContext, at: 0, value: null }
  asrSnapshot = { ctx: dshContext, at: 0, channels: [] }
  asrRefreshPromise = null

  if (dshContext && typeof dshContext.on === 'function') {
    const gen = contextGeneration
    const invalidate = () => {
      if (gen !== contextGeneration) return
      modelsCache.at = 0
      asrSnapshot = { ctx: dshContext, at: 0, channels: [] }
      refreshDshAsrChannels().catch(() => {})
    }
    for (const event of [
      'credentials/record-updated',
      'credentials/reference-updated',
      'deepseek-account/signed-out',
      'deepseek-auth/sources-changed',
      'loader/volatile-update',
    ]) {
      try {
        const off = dshContext.on(event, invalidate)
        if (typeof off === 'function') unsubscribers.push(off)
        else if (off?.dispose) unsubscribers.push(() => off.dispose())
      } catch {
        /* ignore */
      }
    }
  }

  if (dshContext) {
    refreshDshAsrChannels().catch(() => {})
  }
}

export function getDshContext() {
  return dshContext
}

export function parseDshRoute(raw) {
  const text = String(raw || '').trim()
  if (!text) return null
  const sep = text.indexOf('::')
  if (sep <= 0 || sep >= text.length - 2) return null
  const provider = text.slice(0, sep).trim()
  const model = text.slice(sep + 2).trim()
  if (!provider || !model) return null
  return { provider, model }
}

export function defaultDshSelection() {
  try {
    const selection = dshContext?.get?.('agentDefaultModel')?.currentSelection?.()
    if (!selection?.provider || !selection?.model) return null
    return {
      provider: String(selection.provider),
      model: String(selection.model),
      label: `${selection.provider} / ${selection.model}`,
    }
  } catch {
    return null
  }
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms)
    if (timer.unref) timer.unref()
    Promise.resolve(promise).then(
      (val) => {
        clearTimeout(timer)
        resolve(val)
      },
      (err) => {
        clearTimeout(timer)
        reject(err)
      },
    )
  })
}

export async function listDshModels({ force = false } = {}) {
  const def = defaultDshSelection()
  const defaultSelection = def ? { provider: def.provider, model: def.model } : null
  const llm = dshContext?.get?.('llm')
  if (!llm || typeof llm.listProviders !== 'function' || typeof llm.listModels !== 'function') {
    return { defaultSelection, providers: [] }
  }

  if (!force && modelsCache.ctx === dshContext && modelsCache.value && Date.now() - modelsCache.at < MODEL_CACHE_TTL_MS) {
    return { defaultSelection, providers: modelsCache.value.providers }
  }

  let rawProviders = []
  try {
    rawProviders = (await llm.listProviders()) || []
  } catch {
    rawProviders = []
  }

  const resolved = await Promise.all(
    rawProviders.map(async (p) => {
      const providerId = String(p?.id || '').trim()
      if (!providerId) return null
      const providerName = String(p?.name || providerId).trim()
      try {
        const list = (await withTimeout(llm.listModels(providerId), PROVIDER_MODELS_TIMEOUT_MS)) || []
        const models = []
        const seen = new Set()
        for (const item of list) {
          const id = String(item?.id || '').trim()
          if (!id || seen.has(id)) continue
          seen.add(id)
          const name = String(item?.name || id).trim()
          models.push({
            id,
            name,
            provider: providerId,
            providerName,
            value: `${providerId}::${id}`,
            label: `${providerName} / ${name}`,
          })
        }
        if (!models.length) return null
        return { id: providerId, name: providerName, models }
      } catch {
        return null
      }
    }),
  )

  const providers = resolved.filter(Boolean)
  modelsCache = { ctx: dshContext, at: Date.now(), value: { providers } }
  return { defaultSelection, providers }
}

function readVolatile(value) {
  if (value && typeof value.get === 'function') {
    try {
      return value.get()
    } catch {
      return undefined
    }
  }
  return value
}

function originOf(urlStr, fallback = 'https://api.deepseek.com') {
  try {
    return new URL(String(urlStr || fallback)).origin
  } catch {
    return fallback
  }
}

function findSyncedConfig(ctx, pkgName) {
  try {
    const config = ctx?.get?.('config') || ctx?.config
    if (typeof config?.resolveConfigByPackage !== 'function') return null
    return config.resolveConfigByPackage(pkgName) || null
  } catch {
    return null
  }
}

function findLoaderConfig(ctx, { id, pkgName }) {
  try {
    const loader = ctx?.get?.('loader')
    if (!loader || typeof loader.entries !== 'function') return null
    for (const entry of loader.entries()) {
      const matchId = id && entry?.options?.id === id
      const matchPkg = pkgName && entry?.options?.name === pkgName
      if ((matchId || matchPkg) && entry?.fiber?.state === 2) {
        return entry.fiber.effectiveConfig || null
      }
    }
  } catch {
    /* ignore */
  }
  return null
}

// DSH 0.3 起跨插件读配置走 ctx.config.resolveConfigByPackage；旧版仍返回
// loader 里的 effectiveConfig。两者的可挥发字段都是 { get() }，readVolatile 一并处理。
function findPackageConfig(ctx, { id, pkgName }) {
  return findSyncedConfig(ctx, pkgName) || findLoaderConfig(ctx, { id, pkgName })
}

async function isCredentialConfigured(ctx, ref) {
  if (!ref) return false
  const credentials = ctx?.get?.('credentials')
  if (credentials) {
    try {
      if (typeof credentials.describe === 'function') {
        const desc = await credentials.describe(ref)
        if (desc?.configured) return true
      }
    } catch {
      /* ignore */
    }
    try {
      if (typeof credentials.resolve === 'function') {
        const hit = await credentials.resolve(ref)
        if (hit?.value) return true
      }
    } catch {
      /* ignore */
    }
  }
  try {
    const envVal = ctx?.get?.('launchEnvironment')?.get?.(ref)?.value
    if (envVal) return true
  } catch {
    /* ignore */
  }
  return false
}

async function resolveCredentialValue(ctx, ref) {
  if (!ref) return ''
  const credentials = ctx?.get?.('credentials')
  if (credentials && typeof credentials.resolve === 'function') {
    try {
      const hit = await credentials.resolve(ref)
      if (hit?.value) return String(hit.value).trim()
    } catch {
      /* ignore */
    }
  }
  try {
    const envVal = ctx?.get?.('launchEnvironment')?.get?.(ref)?.value
    if (envVal) return String(envVal).trim()
  } catch {
    /* ignore */
  }
  return ''
}

function audioTranscriptionsUrl(baseURL) {
  const clean = String(baseURL || '').trim().replace(/\/+$/, '')
  if (!clean) return ''
  if (/\/audio\/transcriptions$/i.test(clean)) return clean
  if (/\/v\d+$/i.test(clean) || /\/openai\/v\d+$/i.test(clean)) return `${clean}/audio/transcriptions`
  return `${clean}/v1/audio/transcriptions`
}

function defaultWhisperModel(providerId) {
  const id = String(providerId || '').toLowerCase()
  if (id === 'groq') return 'whisper-large-v3-turbo'
  if (id === 'siliconflow') return 'FunAudioLLM/SenseVoiceSmall'
  return 'whisper-1'
}

const deepseekChannels = [
  { kind: 'dsh-deepseek-account', billing: 'account', label: 'DSH 已登录 DeepSeek 账号（云端识别）' },
  { kind: 'dsh-deepseek-key', billing: 'api-key', label: 'DSH 模型页 DeepSeek Key（云端识别）' },
]

// 新版 DSH 统一管理两种凭证。始终锁定所选通道，不让 auto 改变付款方。
function asrRequest(billing, destination) {
  return { consumer: 'dsh-podwave', accepts: [billing], billing, destination }
}

function unifiedAuth(ctx) {
  const auth = ctx.get('deepseekAuth')
  if (auth) unifiedContexts.add(ctx)
  return auth
}

async function discoverDeepseek(ctx, billing) {
  const auth = unifiedAuth(ctx)
  if (auth) {
    const [candidate] = auth.candidates(asrRequest(billing, { path: '/v1/tools/asr' }))
    if (candidate?.kind !== billing || !candidate.endpoint || candidate.unresolved || !await candidate.configured()) return null
    // 快照里只留端点，不保留授权对象或请求头。
    return { url: candidate.endpoint, useDeepseekAuth: true }
  }
  if (unifiedContexts.has(ctx)) return null
  if (billing === 'account') {
    const account = ctx.get('deepseekAccount')
    if (typeof account?.resolveRequestCredential !== 'function') return null
    const cfg = findPackageConfig(ctx, { id: 'llm-deepseek-account', pkgName: '@deepseek-ai/dsh-llm-deepseek-account' })
    const url = `${originOf(readVolatile(cfg?.baseURL), 'https://api.deepseek.com')}/v1/tools/asr`
    const available = (await account.resolveRequestCredential(url))?.headers
    return available ? { url } : null
  }
  const cfg = findPackageConfig(ctx, { id: 'llm-deepseek', pkgName: '@deepseek-ai/dsh-llm-deepseek-api-key' })
  const ref = String(readVolatile(cfg?.apiKeyEnv) || 'DEEPSEEK_API_KEY').trim()
  if (!await isCredentialConfigured(ctx, ref)) return null
  return { url: `${originOf(readVolatile(cfg?.baseURL), 'https://api.deepseek.com')}/v1/tools/asr`, apiKeyEnv: ref }
}

export function refreshDshAsrChannels() {
  const pending = discoverAsrChannels().finally(() => {
    if (asrRefreshPromise === pending) asrRefreshPromise = null
  })
  asrRefreshPromise = pending
  return pending
}

async function discoverAsrChannels() {
  const ctx = dshContext
  const id = ++asrRefreshId
  if (!ctx || typeof ctx.get !== 'function') {
    asrSnapshot = { ctx, at: Date.now(), channels: [] }
    return []
  }

  const channels = []

  // 1–2. 已登录的 DeepSeek 账号与模型页 API Key 各自探测。
  for (const { kind, billing, label } of deepseekChannels) {
    try {
      const endpoint = await discoverDeepseek(ctx, billing)
      if (endpoint) channels.push({ id: kind, kind, label, ...endpoint, ready: true, autoEligible: true })
    } catch {
      // 单个来源未就绪时，其他通道仍然可用。
    }
  }

  // 3. DSH 内置语音识别（speechToText，如 SenseVoice）
  try {
    const stt = ctx.get('speechToText')
    const list = stt?.snapshot?.()?.providers || []
    for (const p of list) {
      const phase = p?.preparation?.phase
      if (phase !== 'ready' && phase !== 'standby') continue
      const id = String(p.id || '').trim()
      if (!id) continue
      channels.push({
        id: `dsh-speech:${id}`,
        kind: 'dsh-speech',
        providerId: id,
        location: p.location || 'host-local',
        label: `DSH 内置语音 · ${p.name || id}`,
        ready: true,
        autoEligible: p.location === 'cloud',
      })
    }
  } catch {
    /* ignore */
  }

  // 4. DSH 已接 OpenAI 兼容渠道（Whisper / SenseVoice 接口）
  try {
    const llm = ctx.get('llm')
    const configurable = typeof llm?.listConfigurableProviders === 'function' ? llm.listConfigurableProviders() || [] : []
    const piAiCfg = findPackageConfig(ctx, { id: 'llm-pi-ai', pkgName: '@deepseek-ai/dsh-llm-pi-ai' })
    const rawProfiles = readVolatile(piAiCfg?.providers)

    for (const entry of configurable) {
      const providerId = String(entry?.provider || '').trim()
      if (!providerId || providerId === 'deepseek-official' || providerId === 'deepseek-account') continue
      if (/anthropic|claude/i.test(providerId)) continue

      const profile = rawProfiles instanceof Map ? rawProfiles.get(providerId) : rawProfiles?.[providerId]
      const baseURL = String(profile?.baseURL || entry?.defaultBaseURL || '').trim()
      if (!baseURL || !/^https?:\/\//i.test(baseURL)) continue

      const candidateRefs = [
        profile?.apiKeyEnv,
        ...(Array.isArray(entry?.nativeAuth?.env) ? entry.nativeAuth.env : []),
      ].filter(Boolean)

      let configuredRef = ''
      for (const ref of candidateRefs) {
        if (await isCredentialConfigured(ctx, ref)) {
          configuredRef = ref
          break
        }
      }
      if (!configuredRef) continue

      channels.push({
        id: `dsh-openai:${providerId}`,
        kind: 'dsh-openai',
        providerId,
        label: `DSH 已接 ${entry.displayName || providerId}（Whisper 语音识别）`,
        url: audioTranscriptionsUrl(baseURL),
        apiKeyEnv: configuredRef,
        model: defaultWhisperModel(providerId),
        ready: true,
        autoEligible: /^(openai|groq|siliconflow)$/i.test(providerId),
      })
    }
  } catch {
    /* ignore */
  }

  // 热重载或退出登录可能在探测中途触发另一次刷新，不能把旧结果写回去。
  if (id !== asrRefreshId || ctx !== dshContext) return getDshAsrSnapshot()
  asrSnapshot = { ctx, at: Date.now(), channels }
  return channels
}

export async function ensureDshAsrReady({ force = false, maxAgeMs = ASR_CACHE_TTL_MS } = {}) {
  if (!dshContext) return []
  if (!force && asrSnapshot.ctx === dshContext && asrSnapshot.at > 0 && Date.now() - asrSnapshot.at < maxAgeMs) {
    return asrSnapshot.channels
  }
  return asrRefreshPromise || refreshDshAsrChannels()
}

export function getDshAsrSnapshot() {
  if (asrSnapshot.ctx !== dshContext) return []
  return asrSnapshot.channels
}

export function resolveActiveAsrChannel(asrChannelPref = 'auto', { base = 'https://api.deepseek.com', key = '' } = {}) {
  const dshChannels = getDshAsrSnapshot()
  const customChannel = key
    ? {
        id: 'custom-api',
        kind: 'custom-api',
        label: '自定义 API Key',
        url: `${String(base || 'https://api.deepseek.com').trim().replace(/\/+$/, '')}/v1/tools/asr`,
        key,
        ready: true,
        autoEligible: true,
      }
    : null

  const all = customChannel ? [...dshChannels, customChannel] : [...dshChannels]
  const pref = String(asrChannelPref || 'auto').trim() || 'auto'

  if (pref !== 'auto') {
    return all.find((ch) => ch.id === pref && ch.ready) || null
  }

  // 自动仅跟随宿主选中的确切语音模型。同供应商的对话模型不等于语音模型。
  const selected = defaultDshSelection()
  if (!selected) return null
  return dshChannels.find((ch) => ch.ready && ch.kind === 'dsh-openai'
    && ch.autoEligible && ch.providerId === selected.provider && ch.model === selected.model) || null
}

/**
 * 把任意带额外块（如 LIST/JUNK）的 RIFF PCM WAV 规整成标准 44 字节头部，
 * 以便直接通过 DSH speechToText 的 validateWave() 校验。
 */
export function toCanonicalPcmWav(buffer) {
  const buf = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer)
  if (buf.length < 44) return buf
  if (buf.subarray(0, 4).toString('ascii') !== 'RIFF' || buf.subarray(8, 12).toString('ascii') !== 'WAVE') {
    return buf
  }
  let fmt = null
  let data = null
  let offset = 12
  while (offset + 8 <= buf.length) {
    const id = buf.subarray(offset, offset + 4).toString('ascii')
    const size = buf.readUInt32LE(offset + 4)
    const start = offset + 8
    const end = Math.min(buf.length, start + size)
    if (id === 'fmt ') fmt = buf.subarray(start, Math.min(end, start + 16))
    else if (id === 'data') data = buf.subarray(start, end)
    offset = start + size + (size % 2)
  }
  if (!fmt || fmt.length < 16 || !data) return buf
  if (buf.subarray(12, 16).toString('ascii') === 'fmt ' && buf.subarray(36, 40).toString('ascii') === 'data' && buf.readUInt32LE(16) === 16) {
    return buf
  }
  const out = Buffer.alloc(44 + data.length)
  out.write('RIFF', 0, 'ascii')
  out.writeUInt32LE(36 + data.length, 4)
  out.write('WAVE', 8, 'ascii')
  out.write('fmt ', 12, 'ascii')
  out.writeUInt32LE(16, 16)
  fmt.copy(out, 20, 0, 16)
  out.write('data', 36, 'ascii')
  out.writeUInt32LE(data.length, 40)
  data.copy(out, 44)
  return out
}

function sleep(ms, signal) {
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

function backoffDelayMs(attempt, status, retryAfterHeader) {
  if (status === 429) {
    const sec = Number(retryAfterHeader)
    if (Number.isFinite(sec) && sec > 0) {
      return Math.max(500, Math.min(8000, Math.round(sec * 1000)))
    }
    return 900 * attempt + Math.floor(Math.random() * 200)
  }
  return 600 * attempt
}

function describeFailure(status, payload, kind) {
  const message = String(payload?.error?.message || payload?.message || '').trim()
  if (status === 401 || status === 403) {
    if (kind === 'dsh-deepseek-account') return 'DSH 登录的 DeepSeek 账号凭证已过期或无权限，请在 DSH 重新登录'
    return 'DSH 模型凭证无效或没有语音识别权限，请检查 DSH 设置'
  }
  if (status === 402) return '账户余额不足，请充值后再转写'
  if (status === 413) return '音频块太大，超过接口限制'
  if (status === 429) return '请求太频繁被限流，稍后会自动重试'
  if (message) return `语音识别失败：${message}`
  return `语音识别失败（HTTP ${status}）`
}

// 同一 ID 可以对应不同部署、凭证引用甚至本机/云端。分块、重试都只能用任务开始时的目标。
const routeFields = ['kind', 'providerId', 'model', 'location', 'url', 'apiKeyEnv', 'useDeepseekAuth']
function checkAsrRoute(ctx, channel) {
  const current = getDshAsrSnapshot().find(item => item.id === channel.id)
  const deepseek = deepseekChannels.find(entry => entry.kind === channel.kind)
  const auth = deepseek && unifiedAuth(ctx)
  if (ctx !== dshContext || !current?.ready || routeFields.some(field => current[field] !== channel[field])
    || (deepseek && (channel.useDeepseekAuth ? !auth : unifiedContexts.has(ctx)))) {
    throw Object.assign(new Error('DSH 转写通道或授权已变更，请检查设置后重新开始转写'), { status: 401 })
  }
  return { deepseek, auth }
}

async function requestCredential(ctx, channel, signal) {
  const { deepseek, auth } = checkAsrRoute(ctx, channel)
  if (auth) {
    const request = asrRequest(deepseek.billing, { url: channel.url })
    const grant = await auth.authorize(request, signal)
    if (grant?.kind !== deepseek.billing || grant.endpoint !== channel.url || !grant.headers) {
      throw Object.assign(new Error('所选 DSH 转写通道授权不可用，请检查账号或 API Key'), { status: 401 })
    }
    return grant
  }
  if (channel.kind === 'dsh-deepseek-account') {
    const account = ctx.get('deepseekAccount')
    if (typeof account?.resolveRequestCredential === 'function') {
      const grant = await account.resolveRequestCredential(channel.url).catch(() => undefined)
      if (grant?.headers) return grant
    }
    throw Object.assign(new Error('DSH 中的 DeepSeek 账号未登录或已过期，请先登录'), { status: 401 })
  }
  if (channel.kind === 'dsh-deepseek-key' || channel.kind === 'dsh-openai') {
    const key = await resolveCredentialValue(ctx, channel.apiKeyEnv)
    if (!key) throw Object.assign(new Error(`DSH 凭证 ${channel.apiKeyEnv} 未配置或为空`), { status: 401 })
    return { headers: { authorization: `Bearer ${key}` } }
  }
  throw new Error(`未知的 DSH 语音通道：${channel.kind}`)
}

export async function transcribeViaDshChannel(channel, bytes, { signal } = {}) {
  const ctx = dshContext
  if (!ctx || !channel) throw new Error('DSH 语音通道不可用')

  if (signal?.aborted) throw new Error('用户取消了转写')
  if (asrRefreshPromise) await asrRefreshPromise
  if (channel.kind === 'dsh-speech') {
    checkAsrRoute(ctx, channel)
    const stt = ctx.get('speechToText')
    if (!stt) throw Object.assign(new Error('DSH 内置语音服务未就绪'), { status: 503 })
    const canonical = toCanonicalPcmWav(bytes)
    const spec = stt.resolve({ audio: canonical, providerId: channel.providerId, language: 'auto' })
    const controller = new AbortController()
    const onAbort = () => controller.abort()
    if (signal) signal.addEventListener('abort', onAbort, { once: true })
    try {
      const result = await stt.transcribe(spec, controller.signal)
      return { text: String(result?.text || ''), durationMs: 0 }
    } finally {
      if (signal) signal.removeEventListener('abort', onAbort)
    }
  }

  let lastError = null
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    if (signal?.aborted) throw new Error('用户取消了转写')
    const grant = await requestCredential(ctx, channel, signal)
    if (signal?.aborted) throw new Error('用户取消了转写')
    checkAsrRoute(ctx, channel) // 授权期间也可能切到另一个部署
    const accountRevoked = grant.revoked
    if (accountRevoked?.aborted) {
      throw Object.assign(new Error('DSH DeepSeek 账号已退出登录，请重新登录后再转写'), { status: 401 })
    }
    let retryDelay = 600 * attempt
    const form = new FormData()
    form.append('file', new Blob([bytes], { type: 'audio/wav' }), 'chunk.wav')
    if (channel.kind === 'dsh-openai') {
      form.append('model', channel.model || 'whisper-1')
    }
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    const onAbort = () => controller.abort()
    const onRevoked = () => controller.abort()
    if (signal) signal.addEventListener('abort', onAbort, { once: true })
    accountRevoked?.addEventListener('abort', onRevoked, { once: true })
    try {
      const response = await fetch(channel.url, {
        method: 'POST',
        headers: grant.headers,
        redirect: 'error',
        body: form,
        signal: controller.signal,
      })
      const raw = await response.text()
      let payload = null
      try {
        payload = raw ? JSON.parse(raw) : null
      } catch {
        payload = null
      }
      if (!response.ok) {
        retryDelay = backoffDelayMs(attempt, response.status, response.headers?.get?.('retry-after'))
        if (response.status === 401 && grant.reject) {
          try { await grant.reject() } catch { /* 仍报告上游拒绝 */ }
        }
        const error = Object.assign(new Error(describeFailure(response.status, payload, channel.kind)), { status: response.status })
        if (response.status !== 429 && response.status < 500) throw error
        lastError = error
      } else {
        return {
          text: String(payload?.text || ''),
          durationMs: Number(payload?.duration_ms) || 0,
        }
      }
    } catch (error) {
      if (error?.name === 'AbortError') {
        if (accountRevoked?.aborted) {
          throw Object.assign(new Error('DSH DeepSeek 账号已退出登录，请重新登录后再转写'), { status: 401 })
        }
        if (signal?.aborted) throw new Error('用户取消了转写')
        lastError = Object.assign(new Error('语音识别超时，稍后会自动重试'), { status: 504 })
      } else if (error?.status && error.status !== 429 && error.status < 500) {
        throw error
      } else {
        lastError = error
      }
    } finally {
      clearTimeout(timer)
      if (signal) signal.removeEventListener('abort', onAbort)
      if (accountRevoked) accountRevoked.removeEventListener('abort', onRevoked)
    }
    if (signal?.aborted) throw new Error('用户取消了转写')
    if (attempt < MAX_ATTEMPTS) await sleep(retryDelay, signal)
    if (signal?.aborted) throw new Error('用户取消了转写')
  }
  throw lastError || new Error('语音识别失败')
}
