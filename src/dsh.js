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
      asrSnapshot.at = 0
      refreshDshAsrChannels().catch(() => {})
    }
    for (const event of [
      'credentials/record-updated',
      'credentials/reference-updated',
      'deepseek-account/signed-out',
      'loader/volatile-update',
    ]) {
      try {
        const off = dshContext.on(event, invalidate)
        if (typeof off === 'function') unsubscribers.push(off)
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

export async function refreshDshAsrChannels() {
  const ctx = dshContext
  if (!ctx || typeof ctx.get !== 'function') {
    asrSnapshot = { ctx, at: Date.now(), channels: [] }
    return []
  }

  const channels = []

  // 1. DSH 已登录 DeepSeek 账号
  try {
    const account = ctx.get('deepseekAccount')
    if (account) {
      const acctCfg = findPackageConfig(ctx, { id: 'llm-deepseek-account', pkgName: '@deepseek-ai/dsh-llm-deepseek-account' })
      const baseOrigin = originOf(readVolatile(acctCfg?.baseURL), 'https://api.deepseek.com')
      const endpoint = `${baseOrigin}/v1/tools/asr`
      let available = false
      if (typeof account.resolveRequestCredential === 'function') {
        // DSH 0.3：公开凭证入口，返回可直接随请求发送的 headers（含账号令牌与客户端身份）。
        try {
          const credential = await account.resolveRequestCredential(endpoint)
          available = Boolean(credential?.headers)
        } catch {
          available = false
        }
      } else if (typeof account.resolveToken === 'function') {
        available = Boolean(await account.resolveToken(endpoint).catch(() => undefined))
      }
      if (available) {
        channels.push({
          id: 'dsh-deepseek-account',
          kind: 'dsh-deepseek-account',
          label: 'DSH 已登录 DeepSeek 账号（云端识别）',
          url: endpoint,
          ready: true,
          autoEligible: true,
        })
      }
    }
  } catch {
    /* ignore */
  }

  // 2. DSH「模型」页配置的 DeepSeek Key
  try {
    const dsCfg = findPackageConfig(ctx, { id: 'llm-deepseek', pkgName: '@deepseek-ai/dsh-llm-deepseek-api-key' })
    const ref = String(readVolatile(dsCfg?.apiKeyEnv) || 'DEEPSEEK_API_KEY').trim()
    const baseOrigin = originOf(readVolatile(dsCfg?.baseURL), 'https://api.deepseek.com')
    if (await isCredentialConfigured(ctx, ref)) {
      channels.push({
        id: 'dsh-deepseek-key',
        kind: 'dsh-deepseek-key',
        label: 'DSH 模型页 DeepSeek Key（云端识别）',
        url: `${baseOrigin}/v1/tools/asr`,
        apiKeyEnv: ref,
        ready: true,
        autoEligible: true,
      })
    }
  } catch {
    /* ignore */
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

  asrSnapshot = { ctx, at: Date.now(), channels }
  return channels
}

export async function ensureDshAsrReady({ force = false, maxAgeMs = ASR_CACHE_TTL_MS } = {}) {
  if (!dshContext) return []
  if (!force && asrSnapshot.ctx === dshContext && asrSnapshot.at > 0 && Date.now() - asrSnapshot.at < maxAgeMs) {
    return asrSnapshot.channels
  }
  if (!asrRefreshPromise) {
    asrRefreshPromise = refreshDshAsrChannels().finally(() => {
      asrRefreshPromise = null
    })
  }
  return asrRefreshPromise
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

export async function transcribeViaDshChannel(channel, bytes, { signal } = {}) {
  const ctx = dshContext
  if (!ctx || !channel) throw new Error('DSH 语音通道不可用')

  if (signal?.aborted) throw new Error('用户取消了转写')
  if (channel.kind === 'dsh-speech') {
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

  let headers = {}
  let accountToken = ''
  let accountSvc = null
  let accountReject = null
  let accountRevoked = null
  if (channel.kind === 'dsh-deepseek-account') {
    accountSvc = ctx.get('deepseekAccount')
    if (typeof accountSvc?.resolveRequestCredential === 'function') {
      // DSH 0.3：令牌不再裸传；使用账号服务给出的请求头，并在账号退出时中止请求。
      const credential = await accountSvc.resolveRequestCredential(channel.url).catch(() => undefined)
      if (!credential?.headers) {
        throw Object.assign(new Error('DSH 中的 DeepSeek 账号未登录或已过期，请先登录'), { status: 401 })
      }
      headers = { ...credential.headers }
      if (typeof credential.reject === 'function') accountReject = () => credential.reject()
      if (credential.revoked?.addEventListener) accountRevoked = credential.revoked
    } else {
      // 兼容尚未升级到 DSH 0.3 的旧宿主。
      accountToken = String((await accountSvc?.resolveToken?.(channel.url)) || '')
      if (!accountToken) {
        throw Object.assign(new Error('DSH 中的 DeepSeek 账号未登录或已过期，请先登录'), { status: 401 })
      }
      headers = { 'x-dsh-auth-token': accountToken }
      accountReject = async () => {
        await accountSvc?.rejectToken?.(accountToken)
      }
    }
  } else if (channel.kind === 'dsh-deepseek-key' || channel.kind === 'dsh-openai') {
    const key = await resolveCredentialValue(ctx, channel.apiKeyEnv)
    if (!key) {
      throw Object.assign(new Error(`DSH 凭证 ${channel.apiKeyEnv} 未配置或为空`), { status: 401 })
    }
    headers = { authorization: `Bearer ${key}` }
  } else {
    throw new Error(`未知的 DSH 语音通道：${channel.kind}`)
  }

  let lastError = null
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    if (signal?.aborted) throw new Error('用户取消了转写')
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
    if (accountRevoked) {
      if (accountRevoked.aborted) {
        clearTimeout(timer)
        throw Object.assign(new Error('DSH DeepSeek 账号已退出登录，请重新登录后再转写'), { status: 401 })
      }
      accountRevoked.addEventListener('abort', onRevoked, { once: true })
    }
    try {
      const response = await fetch(channel.url, {
        method: 'POST',
        headers,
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
        if (response.status === 401 && channel.kind === 'dsh-deepseek-account' && accountReject) {
          await accountReject().catch(() => {})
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
