// DSH 0.3 适配回归：路由准入、跨包配置、DeepSeek 账号请求凭证与一次性消息。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import semver from 'semver'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-dsh03-'))
process.env.HOME = tmp
process.env.PODWAVE_DATA_DIR = path.join(tmp, '.podwave')
process.env.PODWAVE_MODELS_NO_PROJECT = '1'
process.env.PODWAVE_UPDATE_REGISTRY = 'http://127.0.0.1:9'

const dsh = await import('../src/dsh.js')
const hostMod = await import('../src/host.js')

function listen(server) {
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)))
}

function readReqBody(req) {
  return new Promise((resolve) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks)))
  })
}

test('DSH loader admits supported 0.x releases and prereleases, but not 1.0 previews', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
  const supported = version => semver.satisfies(version, pkg.engines.dsh, { includePrerelease: true })
  for (const version of ['0.3.0-rc.4', '0.3.0', '0.4.0-rc.2', '0.4.1-alpha.1', '0.5.0-rc.1', '0.5.0']) {
    assert.equal(supported(version), true, version)
  }
  for (const version of ['0.2.9', '0.3.0-rc.3', '1.0.0-alpha.1', '1.0.0']) {
    assert.equal(supported(version), false, version)
  }
})

test('resolveConfigByPackage (DSH 0.3) is preferred for provider configs and speech channels', async () => {
  const configCalls = []
  const upstream = http.createServer((req, res) => {
    res.setHeader('content-type', 'application/json')
    res.end('{}')
  })
  const port = await listen(upstream)
  const origin = `http://127.0.0.1:${port}`
  let rejected = 0
  let probeCredential = null

  try {
    const configs = {
      '@deepseek-ai/dsh-llm-deepseek-account': { baseURL: { get: () => `${origin}/anthropic` } },
      '@deepseek-ai/dsh-llm-deepseek-api-key': {
        baseURL: { get: () => `${origin}/anthropic` },
        apiKeyEnv: { get: () => 'DEEPSEEK_API_KEY' },
      },
      '@deepseek-ai/dsh-llm-pi-ai': {
        providers: { get: () => ({ openai: { baseURL: `${origin}/v1`, apiKeyEnv: 'OPENAI_API_KEY' } }) },
      },
    }
    const ctx = {
      get(name) {
        if (name === 'config') {
          return {
            resolveConfigByPackage(pkgName) {
              configCalls.push(pkgName)
              return configs[pkgName]
            },
          }
        }
        if (name === 'agentDefaultModel') return { currentSelection: () => null }
        if (name === 'deepseekAccount') {
          return {
            async resolveRequestCredential(url) {
              probeCredential = url
              return {
                headers: { 'x-dsh-auth-token': 'acct-tok', 'x-dsh-client-version': 'test-client' },
                async reject() { rejected += 1 },
              }
            },
          }
        }
        if (name === 'credentials') {
          return {
            async describe(ref) { return { configured: ref === 'DEEPSEEK_API_KEY' || ref === 'OPENAI_API_KEY' } },
            async resolve(ref) {
              return ref === 'DEEPSEEK_API_KEY'
                ? { value: 'sk-deepseek-managed' }
                : ref === 'OPENAI_API_KEY' ? { value: 'sk-openai-managed' } : undefined
            },
          }
        }
        if (name === 'llm') {
          return {
            listConfigurableProviders: () => [
              { provider: 'deepseek-official' },
              {
                provider: 'openai',
                displayName: 'OpenAI',
                settingsNs: 'llm-pi-ai',
                settingsPath: ['providers', 'openai'],
                defaultBaseURL: `${origin}/v1`,
                nativeAuth: { env: ['OPENAI_API_KEY'] },
              },
            ],
          }
        }
        return undefined
      },
    }
    dsh.setDshContext(ctx)
    const channels = await dsh.refreshDshAsrChannels()
    const ids = channels.map((item) => item.id)

    assert.ok(ids.includes('dsh-deepseek-account'), '应发现 DSH 0.3 账号语音通道')
    assert.ok(ids.includes('dsh-deepseek-key'), '应从新配置服务读取 DeepSeek Key 通道')
    assert.ok(ids.includes('dsh-openai:openai'), '应从新配置服务读取 pi-ai 兼容通道')
    assert.ok(configCalls.includes('@deepseek-ai/dsh-llm-deepseek-account'))
    assert.ok(configCalls.includes('@deepseek-ai/dsh-llm-deepseek-api-key'))
    assert.ok(configCalls.includes('@deepseek-ai/dsh-llm-pi-ai'))
    assert.equal(probeCredential, `${origin}/v1/tools/asr`)
  } finally {
    await new Promise((resolve) => upstream.close(resolve))
  }
})

test('DeepSeek account ASR sends DSH 0.3 credential headers and rejects the credential on 401', async () => {
  const requests = []
  let nextStatus = 200
  let rejected = 0
  const upstream = http.createServer(async (req, res) => {
    const body = await readReqBody(req)
    requests.push({ url: req.url, headers: req.headers, hasWav: body.includes(Buffer.from('RIFF')) })
    res.statusCode = nextStatus
    res.setHeader('content-type', 'application/json')
    if (nextStatus === 200) res.end(JSON.stringify({ text: 'Hello from DSH account.', duration_ms: 1000 }))
    else res.end(JSON.stringify({ error: { message: 'token expired' } }))
  })
  const port = await listen(upstream)
  const origin = `http://127.0.0.1:${port}`

  try {
    const ctx = {
      get(name) {
        if (name === 'config') {
          return {
            resolveConfigByPackage(pkgName) {
              if (pkgName === '@deepseek-ai/dsh-llm-deepseek-account') return { baseURL: { get: () => `${origin}/anthropic` } }
              return undefined
            },
          }
        }
        if (name === 'agentDefaultModel') return { currentSelection: () => null }
        if (name === 'deepseekAccount') {
          return {
            async resolveRequestCredential(url) {
              return {
                headers: { 'x-dsh-auth-token': 'acct-tok', 'x-dsh-client-version': 'test-client' },
                revoked: new AbortController().signal,
                async reject() { rejected += 1 },
              }
            },
          }
        }
        return undefined
      },
    }
    dsh.setDshContext(ctx)
    const channels = await dsh.refreshDshAsrChannels()
    const accountChannel = channels.find((item) => item.id === 'dsh-deepseek-account')
    assert.ok(accountChannel, '应存在账号转写通道')

    const wav = Buffer.from('RIFF\x24\x00\x00\x00WAVEfmt \x10\x00\x00\x00\x01\x00\x01\x00\x80\x3e\x00\x00\x00\x7d\x00\x00\x02\x00\x10\x00data\x00\x00\x00\x00', 'latin1')
    const ok = await dsh.transcribeViaDshChannel(accountChannel, wav)
    assert.equal(ok.text, 'Hello from DSH account.')
    assert.equal(requests.length, 1)
    assert.equal(requests[0].headers['x-dsh-auth-token'], 'acct-tok')
    assert.equal(requests[0].headers['x-dsh-client-version'], 'test-client')
    assert.equal(requests[0].headers.authorization, undefined)
    assert.equal(requests[0].hasWav, true)
    assert.equal(requests[0].url, '/v1/tools/asr')

    nextStatus = 401
    await assert.rejects(() => dsh.transcribeViaDshChannel(accountChannel, wav), /失效|过期|401|权限|检查/)
    assert.equal(rejected, 1, '401 时应调用新凭证 API 的 reject()')
  } finally {
    await new Promise((resolve) => upstream.close(resolve))
  }
})

test('DeepSeek account ASR aborts and reports when the account signs out mid-request', async () => {
  const controller = new AbortController()
  const upstream = http.createServer(async () => {
    // Intentionally never respond; the revoked signal must abort the fetch.
  })
  const port = await listen(upstream)
  const origin = `http://127.0.0.1:${port}`
  try {
    dsh.setDshContext({
      get(name) {
        if (name === 'config') {
          return {
            resolveConfigByPackage(pkgName) {
              if (pkgName === '@deepseek-ai/dsh-llm-deepseek-account') return { baseURL: { get: () => `${origin}/anthropic` } }
              return undefined
            },
          }
        }
        if (name === 'agentDefaultModel') return { currentSelection: () => null }
        if (name === 'deepseekAccount') {
          return {
            async resolveRequestCredential() {
              return {
                headers: { 'x-dsh-auth-token': 'acct-tok' },
                revoked: controller.signal,
                async reject() {},
              }
            },
          }
        }
        return undefined
      },
    })
    const channels = await dsh.refreshDshAsrChannels()
    const accountChannel = channels.find((item) => item.id === 'dsh-deepseek-account')
    const pending = dsh.transcribeViaDshChannel(accountChannel, Buffer.from('RIFF0000WAVE'))
    setTimeout(() => controller.abort(), 30)
    await assert.rejects(() => pending, /已退出登录/)
  } finally {
    upstream.closeAllConnections?.()
    await new Promise((resolve) => upstream.close(resolve))
  }
})

test('host route registers required auth for DSH 0.3 and works without legacy requestRejection', async () => {
  const effects = []
  const registrations = []
  let sessionListener = null
  const ctx = {
    get(name) {
      if (name === 'config') return { resolveConfigByPackage: () => undefined }
      return undefined
    },
    effect(fn) {
      const dispose = fn()
      if (typeof dispose === 'function') effects.push(dispose)
      return dispose
    },
    on(event, listener) {
      if (event === 'session/created') sessionListener = listener
      return () => { sessionListener = null }
    },
    webServer: {
      register(config) {
        registrations.push(config)
        return () => {}
      },
    },
  }
  hostMod.default.apply(ctx)
  const route = registrations.find((item) => item.path === '/podwave')
  assert.ok(route, '应注册 /podwave 路由')
  assert.equal(route.kind, 'prefix')
  assert.equal(route.auth, 'required', 'DSH 0.3 必须显式要求宿主鉴权（默认即 required）')
  assert.equal(typeof sessionListener, 'function', '应仍能监听 session/created')

  const server = http.createServer((req, res) => route.handler(req, res))
  const port = await listen(server)
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/podwave/api/health`)).json()
    assert.equal(health.app, 'podwave')
    assert.equal(health.ok, true)
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
    assert.equal(health.version, pkg.version)
    const setup = await (await fetch(`http://127.0.0.1:${port}/podwave/api/setup`)).json()
    assert.equal(setup.version, pkg.version)
  } finally {
    await new Promise((resolve) => server.close(resolve))
    for (const dispose of effects.reverse()) {
      try { dispose() } catch {}
    }
  }
})
