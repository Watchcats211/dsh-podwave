import test from 'node:test'
import assert from 'node:assert/strict'
import { EventEmitter, once } from 'node:events'
import childProcess from 'node:child_process'
import { syncBuiltinESMExports } from 'node:module'
import fs from 'node:fs/promises'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const home = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'podwave-import-')))
const data = path.join(home, '数据 目录')
const alias = path.join(home, '数据 联接')
await fs.mkdir(data)
await fs.symlink(data, alias, process.platform === 'win32' ? 'junction' : 'dir')
Object.assign(process.env, {
  HOME: home, USERPROFILE: home, PODWAVE_HOME: home, PODWAVE_DATA_DIR: alias,
  PODWAVE_MODELS_NO_PROJECT: '1', PODWAVE_UPDATE_REGISTRY: 'http://127.0.0.1:9',
})
const host = await import('../src/host.js')
const state = await import('../src/state.js')
const library = await import('../src/library.js')

const running = new Set()
async function mount({ initialize = true } = {}) {
  let handler
  const effects = []
  host.default.apply({
    get() {},
    effect(fn) { const dispose = fn(); if (dispose) effects.push(dispose) },
    webServer: { register(route) { handler = route.handler; return () => {} } },
  })
  const server = http.createServer(handler)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const api = async (route, body, method = body ? 'POST' : 'GET', status = 200) => {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/podwave/api/${route}`, {
      method, body: JSON.stringify(body), headers: { 'content-type': 'application/json' },
    })
    const result = await res.json()
    assert.equal(res.status, status, JSON.stringify(result))
    return result
  }
  const close = async () => {
    running.delete(close)
    for (const dispose of effects.reverse()) await dispose()
    server.closeAllConnections()
    await new Promise(resolve => server.close(resolve))
  }
  running.add(close)
  if (initialize) await api('state')
  return { api, close }
}

async function finishScan() {
  if (library.isScanning()) await library.scanLibrary()
}

test.afterEach(async () => {
  for (const close of running) await close()
  await finishScan()
  state.updateState({ folders: [] })
  await library.scanLibrary()
  await state.closeState() // 清除本用例的写盘定时器，再开始下一轮模拟时钟。
})
test.after(async () => {
  assert.equal(path.dirname(home), await fs.realpath(os.tmpdir()))
  assert.match(path.basename(home), /^podwave-import-/)
  await fs.rm(home, { recursive: true, force: true, maxRetries: 3 })
})

async function album(name) {
  const dir = path.join(home, name)
  await fs.mkdir(dir)
  await fs.writeFile(path.join(dir, '第一集.wav'), '0123456789')
  return dir
}

// 固定在读目录前暂停，不能用 sleep 猜系统扫描速度。
function holdScan(t, folder) {
  const readdir = fs.readdir
  let release
  const gate = new Promise(resolve => { release = resolve })
  t.mock.method(fs, 'readdir', async (dir, ...rest) => {
    if (dir === folder) await gate
    return readdir(dir, ...rest)
  })
  return release
}

test('a failed startup refuses cleanup until the original library is readable again', async () => {
  const file = path.join(data, 'state.json')
  const dir = path.join(data, 'imports', 'drop-1730000000000')
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(path.join(dir, 'kept.wav'), 'keep')
  await fs.writeFile(file, '{')
  const { api, close } = await mount({ initialize: false })
  const error = await api('imports/orphans', {}, 'DELETE', 503)
  assert.match(error.error, /暂停写入和清理/)
  assert.equal(await fs.readFile(file, 'utf8'), '{')
  await fs.writeFile(file, JSON.stringify({ folders: [dir] }))
  assert.equal((await api('imports/orphans', {}, 'DELETE')).removed, 0)
  assert.equal(await fs.readFile(path.join(dir, 'kept.wav'), 'utf8'), 'keep')
  await finishScan()
  await close()
  assert.equal(path.dirname(dir), path.join(data, 'imports'))
  await fs.rename(dir, path.join(data, 'imports', 'retained'))
})

test('one drop indexes and watches every folder; duplicates, overlaps and bad paths are reported', async (t) => {
  const { api } = await mount()
  const a = await album('音乐 甲')
  const b = await album('访谈 %USERPROFILE% #乙')
  const nested = path.join(a, '内层')
  await fs.mkdir(nested)
  const release = holdScan(t, a)
  try {
    const result = await api('import/paths', { paths: [a, b, pathToFileURL(b).href, a, nested, 'file:///bad%GG', path.join(home, '离线')] })
    assert.equal(result.added, 2)
    assert.deepEqual(result.skipped.map(item => item.reason), ['duplicate', 'duplicate', 'overlap', 'invalid-path', 'not-found'])
    assert.deepEqual(result.folders, [a, b])
    assert.ok(library.isScanning())
  } finally { release() }
  await finishScan()
  const { items } = await api('episodes')
  assert.deepEqual(items.map(item => item.root).sort(), [a, b].sort())
  assert.equal(host.watcherStatus().watchers, 2)
  const { mediaBase } = await api('health')
  const url = `${mediaBase}/episodes/${items[0].id}/audio`
  const partial = await fetch(url, { headers: { range: 'bytes=2-5' } })
  assert.equal(partial.status, 206)
  assert.equal(partial.headers.get('content-range'), 'bytes 2-5/10')
  assert.equal(await partial.text(), '2345')
  const head = await fetch(url, { method: 'HEAD', headers: { range: 'bytes=-3' } })
  assert.equal(head.status, 206)
  assert.equal(head.headers.get('content-length'), '3')
  assert.equal(await head.text(), '')
})

test('disabling mid-scan leaves no late watches and re-enabling restores playback and watching', async (t) => {
  const first = await mount()
  const dir = await album('重载')
  const oldBase = (await first.api('health')).mediaBase
  const release = holdScan(t, dir)
  try {
    await first.api('folders', { path: dir })
    assert.ok(library.isScanning())
    await first.close()
  } finally { release() }
  await finishScan()
  assert.deepEqual(host.watcherStatus(), { watchers: 0, polling: false, rescanPending: false })
  const { api } = await mount()
  await finishScan()
  assert.equal(host.watcherStatus().watchers, 1)
  const { mediaBase } = await api('health')
  assert.notEqual(mediaBase, oldBase)
  const [{ id }] = (await api('episodes')).items
  assert.equal(await (await fetch(`${mediaBase}/episodes/${id}/audio`)).text(), '0123456789')
})

test('copy cleanup protects mounted batches through a junction and ignores unrelated directories', async () => {
  const { api } = await mount()
  const src = await album('副本')
  await api('import/settings', { mode: 'copy' }, 'PUT')
  const result = await api('import/paths', { paths: [path.join(src, '第一集.wav')] })
  assert.equal(result.copied, 1)
  await finishScan()
  const imports = path.join(data, 'imports')
  const kept = path.join(imports, 'drop-1730000000002', '已挂载的子目录')
  await fs.mkdir(kept, { recursive: true })
  await api('folders', { path: kept })
  await fs.mkdir(path.join(imports, '个人资料'))
  await fs.mkdir(path.join(imports, 'drop-123'))
  const mixed = path.join(imports, 'drop-1730000000010')
  await fs.mkdir(mixed)
  await fs.writeFile(path.join(mixed, 'notes.txt'), 'keep')
  const old = 'drop-1730000000003-0'
  await fs.mkdir(path.join(imports, old))
  await fs.writeFile(path.join(imports, old, 'old.wav'), 'old')
  const { batches, bytes } = await api('imports/orphans')
  assert.deepEqual(batches.map(x => x.name), [old])
  assert.equal(bytes, 3)
  assert.equal((await api('import/settings')).orphans, 1)
  assert.equal((await api('imports/orphans', {}, 'DELETE')).removed, 1)
  assert.equal((await api('import/settings')).orphans, 0)
  assert.equal(await fs.readFile(path.join(result.folders[0], '第一集.wav'), 'utf8'), '0123456789')
  await fs.access(kept)
  await fs.access(path.join(imports, '个人资料'))
  await fs.access(path.join(imports, 'drop-123'))
  await fs.access(path.join(mixed, 'notes.txt'))
})

test('reference mode accepts multiple distinct files in the same folder without duplicate watchers', async () => {
  const { api } = await mount()
  const dir = await album('原地 引用')
  const a = path.join(dir, '第一集.wav')
  const b = path.join(dir, '第二集.wav')
  await fs.writeFile(b, 'another')
  await api('import/settings', { mode: 'reference' }, 'PUT')
  const result = await api('import/paths', { paths: [a, b, pathToFileURL(a).href] })
  assert.equal(result.added, 2)
  assert.deepEqual(result.skipped.map(item => item.reason), ['duplicate'])
  assert.deepEqual(result.folders, [dir])
  await finishScan()
  assert.equal((await api('episodes')).items.length, 2)
  assert.equal(host.watcherStatus().watchers, 1)
})

test('uploads reject unsupported formats and retain the whole batch until the last grace period ends', async (t) => {
  const { api } = await mount()
  const name = 'drop-1730000000004'
  const upload = `import/upload?batch=${name}&name=`
  await api(upload + 'notes.txt', 'data', 'POST', 400)
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const first = await api(upload + '节目.wav', 'one')
  t.mock.timers.tick(30000)
  const second = await api(upload + '节目.wav', 'two')
  assert.notEqual(first.file, second.file)
  t.mock.timers.tick(30001)
  const listed = async () => (await api('imports/orphans')).batches.some(batch => batch.name === name)
  assert.equal(await listed(), false)
  t.mock.timers.tick(30000)
  assert.equal(await listed(), true)
  t.mock.timers.reset()
})

test('external links stay one argument; a missing desktop helper reports an error', async (t) => {
  const { api } = await mount()
  const url = 'https://www.xiaoyuzhoufm.com/episode/example?a=1&b=2'
  const calls = []
  t.mock.method(childProcess, 'spawn', (command, args, options) => {
    calls.push({ command, args, options })
    const child = Object.assign(new EventEmitter(), { unref() {} })
    queueMicrotask(() => calls.length === 1 ? child.emit('spawn') : child.emit('error', new Error('ENOENT')))
    return child
  })
  syncBuiltinESMExports()
  t.after(() => { t.mock.restoreAll(); syncBuiltinESMExports() })
  assert.equal((await api('xyz/open-web', { url })).ok, true)
  assert.deepEqual(calls[0].args, [url])
  if (process.platform === 'win32') assert.equal(calls[0].command, 'explorer.exe')
  assert.equal(calls[0].options.windowsHide, true)
  assert.match((await api('history/open', {}, 'POST', 500)).error, /无法打开/)
})
