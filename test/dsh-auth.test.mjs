// 只用本地替身；不读真实账号、不调用云端识别。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import * as dsh from '../src/dsh.js'

const wav = Buffer.from('RIFF')
const endpoint = kind => `https://${kind}.example.invalid/v1/tools/asr`
const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-auth-'))
process.env.PODWAVE_DATA_DIR = home
test.after(() => fs.rmSync(home, { recursive: true, force: true }))
const { updateSection } = await import('../src/config.js')
const { asrApiConfig, transcribeChunk } = await import('../src/asr-api.js')
const file = path.join(home, 'fixture.wav')
fs.writeFileSync(file, wav)

async function setup(t, authorize) {
  const auth = {
    candidates({ accepts, billing, destination }) {
      assert.deepEqual(accepts, [billing])
      assert.deepEqual(destination, { path: '/v1/tools/asr' })
      return [{ kind: billing, endpoint: endpoint(billing), configured: async () => true }]
    },
    authorize,
  }
  const legacy = t.mock.fn(() => 'unused')
  const services = { deepseekAuth: auth, deepseekAccount: { resolveToken: legacy }, credentials: { resolve: legacy } }
  const events = new Map()
  const ctx = { get: name => services[name], on: (event, listener) => {
    events.set(event, listener)
    return () => events.delete(event)
  } }
  dsh.setDshContext(ctx)
  t.after(() => {
    dsh.setDshContext(null)
    assert.equal(legacy.mock.callCount(), 0)
  })
  const channels = await dsh.refreshDshAsrChannels()
  assert.deepEqual(channels.map(ch => ch.id), ['dsh-deepseek-account', 'dsh-deepseek-key'])
  return { ctx, services, events, account: channels[0], key: channels[1] }
}

test('deepseekAuth checks readiness without authorizing and pins each request to its credential and endpoint', async t => {
  const authorize = t.mock.fn(async ({ accepts, billing, destination }) => {
    assert.deepEqual(accepts, [billing])
    assert.deepEqual(destination, { url: endpoint(billing) })
    return { kind: billing, endpoint: destination.url, headers: { 'x-test-identity': billing } }
  })
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ text: 'ok' }))
  const { account, key } = await setup(t, authorize)
  assert.equal(authorize.mock.callCount(), 0)
  assert.equal(dsh.resolveActiveAsrChannel('auto'), null)
  for (const [channel, kind] of [[account, 'account'], [key, 'api-key']]) {
    assert.equal((await dsh.transcribeViaDshChannel(channel, wav)).text, 'ok')
    const [url, options] = fetch.mock.calls.at(-1).arguments
    assert.equal(url, endpoint(kind))
    assert.deepEqual(options.headers, { 'x-test-identity': kind })
    assert.equal(options.redirect, 'error')
  }
  assert.equal(authorize.mock.callCount(), 2)
  assert.ok(!JSON.stringify(dsh.getDshAsrSnapshot()).includes('x-test-identity'))
})

test('deepseekAuth never substitutes a missing credential, stale deployment or wrong billing kind', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ text: 'unexpected' }))
  let grant
  const { services, account } = await setup(t, async () => grant)
  const send = () => dsh.transcribeViaDshChannel(account, wav)
  await assert.rejects(send, { status: 401 })
  grant = { kind: 'api-key', endpoint: account.url, headers: {} }
  await assert.rejects(send, { status: 401 })
  grant = { kind: 'account', endpoint: endpoint('elsewhere'), headers: {} }
  await assert.rejects(send, { status: 401 })
  delete services.deepseekAuth
  await assert.rejects(send, { status: 401 })
  assert.equal(fetch.mock.callCount(), 0)
})

test('deepseekAuth invalidates a rejected credential and never sends a revoked one', async t => {
  const reject = t.mock.fn(async () => {})
  const revoked = new AbortController()
  const { account } = await setup(t, async () => ({
    kind: 'account', endpoint: endpoint('account'), headers: {}, reject, revoked: revoked.signal,
  }))
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({}, { status: 401 }))
  await assert.rejects(() => dsh.transcribeViaDshChannel(account, wav), { status: 401 })
  assert.equal(reject.mock.callCount(), 1)
  revoked.abort()
  await assert.rejects(() => dsh.transcribeViaDshChannel(account, wav), /退出登录/)
  assert.equal(fetch.mock.callCount(), 1)
})

test('unconfigured or unresolved sources do not fall back to the private account token', async t => {
  const { services } = await setup(t, async () => undefined)
  services.deepseekAuth.candidates = ({ billing }) => [billing === 'account'
    ? { kind: billing, configured: async () => false }
    : { kind: billing, unresolved: 'connection' }]
  assert.deepEqual(await dsh.refreshDshAsrChannels(), [])
  delete services.deepseekAuth
  delete services.credentials
  assert.deepEqual(await dsh.refreshDshAsrChannels(), [])
})

test('a slow account check cannot resurrect a signed-out source', async t => {
  const { services } = await setup(t, async () => undefined)
  let finish
  const ready = new Promise(resolve => { finish = resolve })
  services.deepseekAuth.candidates = ({ billing }) => [{ kind: billing, endpoint: endpoint(billing), configured: () => ready }]
  const pending = dsh.refreshDshAsrChannels()
  services.deepseekAuth.candidates = () => []
  assert.deepEqual(await dsh.refreshDshAsrChannels(), [])
  finish(true)
  await pending
  assert.deepEqual(dsh.getDshAsrSnapshot(), [])
})

test('unloading unified auth never enables a legacy key, including on refresh or reattaching the same context', async t => {
  const { ctx, services, events, key } = await setup(t, async () => undefined)
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({}))
  const legacy = t.mock.fn(async () => ({ value: 'legacy' }))
  services.credentials = { describe: async () => ({ configured: true }), resolve: legacy }
  delete services.deepseekAuth
  events.get('deepseek-auth/sources-changed')()
  assert.deepEqual(dsh.getDshAsrSnapshot(), [])
  assert.deepEqual(await dsh.ensureDshAsrReady(), [])
  dsh.setDshContext(ctx)
  assert.deepEqual(await dsh.refreshDshAsrChannels(), [])
  await assert.rejects(dsh.transcribeViaDshChannel(key, wav), { status: 401 })
  assert.equal(legacy.mock.callCount(), 0)
  assert.equal(fetch.mock.callCount(), 0)
})

test('a job keeps its exact endpoint across chunks even when the channel id is reused', async t => {
  const { services, key } = await setup(t, async ({ billing, destination }) => ({ kind: billing, endpoint: destination.url, headers: {} }))
  updateSection('transcribe', { asrChannel: key.id })
  const job = asrApiConfig()
  assert.equal(job.activeChannel.id, key.id)
  assert.ok(!JSON.stringify(job).includes(key.url))
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ text: 'ok' }))
  await transcribeChunk(file, job)
  await dsh.refreshDshAsrChannels()
  await transcribeChunk(file, job)
  services.deepseekAuth.candidates = ({ billing }) => [{ kind: billing, endpoint: endpoint('other'), configured: () => true }]
  await dsh.refreshDshAsrChannels()
  await assert.rejects(transcribeChunk(file, job), /授权已变更/)
  assert.deepEqual(fetch.mock.calls.map(call => call.arguments[0]), [key.url, key.url])
  await transcribeChunk(file, asrApiConfig())
  assert.equal(fetch.mock.calls.at(-1).arguments[0], endpoint('other'))
})

test('changing a key reference or introducing unified auth invalidates a legacy job even at the same URL', async t => {
  const cfg = { apiKeyEnv: 'FIRST', baseURL: 'https://test.example.invalid' }
  const services = {
    config: { resolveConfigByPackage: () => cfg },
    credentials: { describe: () => ({ configured: true }), resolve: () => ({ value: 'test' }) },
  }
  dsh.setDshContext({ get: name => services[name] })
  t.after(() => dsh.setDshContext(null))
  await dsh.ensureDshAsrReady()
  updateSection('transcribe', { asrChannel: 'dsh-deepseek-key' })
  const job = asrApiConfig()
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({}))
  cfg.apiKeyEnv = 'SECOND'
  await dsh.refreshDshAsrChannels()
  await assert.rejects(transcribeChunk(file, job), { status: 401 })
  const next = asrApiConfig()
  const authorize = t.mock.fn()
  services.deepseekAuth = { authorize }
  await assert.rejects(transcribeChunk(file, next), { status: 401 })
  assert.equal(authorize.mock.callCount(), 0)
  assert.equal(fetch.mock.callCount(), 0)
})
