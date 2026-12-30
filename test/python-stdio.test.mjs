import test, { after } from 'node:test'
import assert from 'node:assert/strict'
import childProcess from 'node:child_process'
import { EventEmitter, once } from 'node:events'
import fs from 'node:fs'
import { syncBuiltinESMExports } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { PassThrough } from 'node:stream'
import { setImmediate as nextTurn } from 'node:timers/promises'

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-stdio-'))
after(() => fs.rmSync(home, { recursive: true, force: true }))
Object.assign(process.env, {
  HOME: home, USERPROFILE: home, PODWAVE_DATA_DIR: path.join(home, '.podwave'),
  PODWAVE_RUNTIME_VENV: path.join(home, '测试 环境'), PODWAVE_FFMPEG: path.join(home, '音频 工具', 'ffmpeg.exe'),
  PODWAVE_MODELS_NO_PROJECT: '1', PYTHONIOENCODING: 'gbk', PYTHONUTF8: '0',
})
const { updateSection } = await import('../src/config.js')
updateSection('models', { dir: path.join(home, '离线 模型') })
const { createLiveSpeakers, closeLiveSpeakers, liveSpeakerInfo } = await import('../src/live-speaker.js')
const { runDiarization } = await import('../src/diarize.js')
const { python, embModel } = liveSpeakerInfo()
for (const file of [python, embModel]) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, '')
}

function fakeChild() {
  const child = new EventEmitter()
  return Object.assign(child, {
    stdin: new PassThrough(), stdout: new PassThrough(), stderr: new PassThrough(),
    kill: () => child.emit('exit', 0),
  })
}

function mockSpawn(t, spawn) {
  t.mock.method(childProcess, 'spawn', spawn)
  syncBuiltinESMExports()
  t.after(() => {
    closeLiveSpeakers()
    t.mock.restoreAll()
    syncBuiltinESMExports()
  })
}

test('宿主使用 GBK 时，声纹管道仍能传递中文路径和跨块错误消息', async (t) => {
  const audio = 'C:\\Users\\王 一\\播客 目录\\访谈🎙.wav'
  const options = []
  mockSpawn(t, (command, args, opts) => {
    assert.equal(command, python)
    options.push(opts)
    const child = fakeChild()
    if (args[0].endsWith('speaker_server.py')) {
      child.stdin.on('data', bytes => {
        const req = JSON.parse(new TextDecoder(opts.env.PYTHONIOENCODING).decode(bytes))
        child.stdout.write(JSON.stringify({ id: req.id, embedding: req.audio === audio ? [1, 0] : null }) + '\r\n')
      })
      child.stdout.write('{"ready":true}\r\n')
    } else {
      assert.equal(args[args.indexOf('--audio') + 1], audio)
      queueMicrotask(() => {
        const bytes = Buffer.from('音频解码失败')
        child.stderr.write(bytes.subarray(0, 1))
        child.stderr.write(bytes.subarray(1))
        child.emit('close', 1)
      })
    }
    return child
  })
  const speakers = await createLiveSpeakers()
  const lines = [{ start: 0, end: 2, text: '测试' }]
  await speakers.labelLines(lines, [{ file: audio, start: 0, end: 12, duration: 12 }])
  assert.equal(lines[0].speaker, 0)
  await assert.rejects(runDiarization(audio), /音频解码失败/)
  assert.equal(options[1].env.PODWAVE_FFMPEG, process.env.PODWAVE_FFMPEG)
  for (const { env, windowsHide } of options) {
    assert.equal(windowsHide, true)
    assert.equal(env.PYTHONIOENCODING, 'utf-8')
    assert.equal(env.PYTHONUTF8, '1')
    assert.equal(env.PYTHONUNBUFFERED, '1')
  }
})

// 不让真实的 12 / 20 秒超时掩盖错误分支未及时清理的问题。
function trackTimers(t) {
  const timers = new Set()
  t.mock.method(globalThis, 'setTimeout', () => {
    const timer = { unref() {} }
    timers.add(timer)
    return timer
  })
  t.mock.method(globalThis, 'clearTimeout', timer => timers.delete(timer))
  return timers
}

test('声纹进程启动受阻，只收到 error 没收到 exit 也立即降级', async (t) => {
  const child = Object.assign(new EventEmitter(), { kill: () => false })
  mockSpawn(t, () => child)
  const timers = trackTimers(t)
  const starting = createLiveSpeakers()
  await Promise.resolve()
  child.emit('error', new Error('spawn python.exe EACCES'))
  assert.equal(await Promise.race([starting, nextTurn('仍在等待')]), null)
  assert.equal(timers.size, 0)
})

for (const failure of ['error', 'throw', 'callback']) {
  test(`声纹 stdin ${failure} 立即结束请求并允许重启`, async (t) => {
    const workers = []
    mockSpawn(t, () => {
      const child = fakeChild()
      workers.push(child)
      child.stdout.write('{"ready":true}\n')
      return child
    })
    const timers = trackTimers(t)
    const speakers = await createLiveSpeakers()
    const { stdin } = workers[0]
    const broken = new Error('write EPIPE')
    if (failure === 'throw') stdin.write = () => { throw broken }
    if (failure === 'callback') stdin.write = (_, callback) => queueMicrotask(() => callback(broken))
    const lines = [{ start: 0, end: 2, text: '测试' }]
    const labeling = speakers.labelLines(lines, [{ file: '模拟.wav', start: 0, end: 12, duration: 12 }])
    if (failure === 'error') {
      await once(stdin, 'data')
      stdin.emit('error', broken)
    }
    assert.equal(await Promise.race([labeling, nextTurn('仍在等待')]), undefined)
    assert.equal(lines[0].speaker, undefined)
    assert.ok(await createLiveSpeakers())
    assert.equal(workers.length, 2)
    closeLiveSpeakers()
    assert.equal(timers.size, 0)
  })
}
