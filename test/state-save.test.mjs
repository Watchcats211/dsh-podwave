import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

const home = await fs.mkdtemp(path.join(os.tmpdir(), 'podwave-save-'))
process.env.PODWAVE_DATA_DIR = path.join(home, '播放 进度')
const state = await import('../src/state.js')
await state.initState()
test.after(async () => {
  assert.equal(path.dirname(home), os.tmpdir())
  await fs.rm(home, { recursive: true, force: true, maxRetries: 3 })
})

async function savedPosition() {
  return JSON.parse(await fs.readFile(path.join(state.DATA_DIR, 'state.json'), 'utf8')).progress.demo.position
}

test('a short-lived file lock does not lose the last playback position', async (t) => {
  const rename = fs.rename
  let attempts = 0
  t.mock.method(fs, 'rename', async (...args) => {
    if (++attempts === 1) throw Object.assign(new Error('locked'), { code: 'EPERM' })
    return rename(...args)
  })
  state.setProgress('demo', 17, 100)
  await state.closeState()
  assert.equal(await savedPosition(), 17)
  assert.equal(attempts, 2)
})

test('a real write failure is reported without poisoning subsequent saves', async (t) => {
  const fail = Object.assign(new Error('disk full'), { code: 'ENOSPC' })
  t.mock.method(fs, 'writeFile', async () => { throw fail }, { times: 1 })
  state.setProgress('demo', 23, 100)
  await assert.rejects(state.closeState(), { code: 'ENOSPC' })
  state.setProgress('demo', 31, 100)
  await state.closeState()
  assert.equal(await savedPosition(), 31)
})

test('a persistent lock leaves the previous state intact and fails after bounded retries', async (t) => {
  state.setProgress('demo', 40, 100)
  await state.closeState()
  const blocked = t.mock.method(fs, 'rename', async () => {
    throw Object.assign(new Error('busy'), { code: 'EBUSY' })
  })
  state.setProgress('demo', 51, 100)
  await assert.rejects(state.closeState(), { code: 'EBUSY' })
  assert.equal(blocked.mock.callCount(), 4)
  assert.equal(await savedPosition(), 40)
  blocked.mock.restore()
  await state.closeState()
  assert.equal(await savedPosition(), 51)
})

test('locked state retries on open; unreadable or corrupted state cannot be overwritten', async (t) => {
  const file = path.join(state.DATA_DIR, 'state.json')
  const original = JSON.stringify({ folders: [home], progress: { demo: { position: 72 } } })
  await fs.writeFile(file, original)
  const busy = async () => { throw Object.assign(new Error('locked'), { code: 'EBUSY' }) }
  t.mock.method(fs, 'readFile', busy, { times: 1 })
  assert.deepEqual((await state.initState()).folders, [home])
  const lock = t.mock.method(fs, 'readFile', busy)
  await assert.rejects(state.initState(), { code: 'EBUSY', status: 503 })
  lock.mock.restore()
  state.setProgress('demo', 0, 100)
  await assert.rejects(state.closeState(), { code: 'EBUSY' })
  assert.equal(await fs.readFile(file, 'utf8'), original)
  for (const broken of ['{', '{"folders":false}', '{"folders":[null]}']) {
    await fs.writeFile(file, broken)
    await assert.rejects(state.initState(), { code: 'INVALID_STATE' })
    await assert.rejects(state.closeState(), { code: 'INVALID_STATE' })
    assert.equal(await fs.readFile(file, 'utf8'), broken)
  }
  await fs.writeFile(file, original)
  await state.initState()
  await state.closeState()
  assert.equal(await savedPosition(), 72)
})
