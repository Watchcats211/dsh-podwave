import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { EventEmitter } from 'node:events'
import os from 'node:os'
import path from 'node:path'

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-watch-'))
const lib = path.join(tmp, 'library')
fs.mkdirSync(lib)
process.env.HOME = process.env.USERPROFILE = process.env.PODWAVE_HOME = tmp
process.env.PODWAVE_DATA_DIR = path.join(tmp, 'data')
process.env.PODWAVE_MODELS_NO_PROJECT = '1'
const state = await import('../src/state.js')
await state.initState()
const host = await import('../src/host.js')

test.beforeEach(() => state.updateState({ folders: [lib] }))
test.afterEach(() => host.closeWatchers())
test.after(async () => {
  await state.closeState()
  assert.equal(path.dirname(tmp), os.tmpdir())
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 })
})

test('folder watchers start for existing folders and stop cleanly', () => {
  host.refreshWatchers()
  assert.equal(host.watcherStatus().watchers, 1)
  assert.equal(host.watcherStatus().polling, false)

  host.closeWatchers()
  assert.equal(host.watcherStatus().watchers, 0)
  assert.equal(host.watcherStatus().polling, false)
})

test('an offline drive still gets polling when a different folder is watched', () => {
  const other = path.join(tmp, 'offline')
  state.addFolderState(other)
  host.refreshWatchers()
  assert.deepEqual(host.watcherStatus(), { watchers: 1, polling: true, rescanPending: false })
  fs.mkdirSync(other)
  host.refreshWatchers()
  assert.deepEqual(host.watcherStatus(), { watchers: 2, polling: false, rescanPending: false })
  state.updateState({ folders: [] })
  host.refreshWatchers()
  assert.deepEqual(host.watcherStatus(), { watchers: 0, polling: false, rescanPending: false })
})

test('a watcher failing after startup enables fallback, but late events cannot revive it', (t) => {
  const watch = new EventEmitter()
  watch.close = () => {}
  t.mock.method(fs, 'watch', (dir, options, callback) => watch.on('change', callback))
  host.refreshWatchers()
  watch.emit('error', Object.assign(new Error('disconnected'), { code: 'EPERM' }))
  assert.deepEqual(host.watcherStatus(), { watchers: 0, polling: true, rescanPending: false })
  host.closeWatchers()
  watch.emit('change')
  watch.emit('error', new Error('stale event'))
  assert.deepEqual(host.watcherStatus(), { watchers: 0, polling: false, rescanPending: false })
})

test('a drive reconnected during a scan gets a follow-up even if polling stops', async (t) => {
  const { scanLibrary } = await import('../src/library.js')
  const other = path.join(tmp, 'returning')
  state.updateState({ folders: [other, lib] })
  let poll
  t.mock.method(globalThis, 'setInterval', fn => { poll = fn; return {} })
  host.refreshWatchers()
  const scanning = scanLibrary()
  fs.mkdirSync(other)
  poll()
  assert.deepEqual(host.watcherStatus(), { watchers: 2, polling: false, rescanPending: true })
  await scanning
})
