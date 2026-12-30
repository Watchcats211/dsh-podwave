import test from 'node:test'
import assert from 'node:assert/strict'
import childProcess from 'node:child_process'
import { EventEmitter } from 'node:events'
import fs from 'node:fs'
import { syncBuiltinESMExports } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { PassThrough } from 'node:stream'
import { setTimeout as delay } from 'node:timers/promises'

test('先加载插件再安装工具：云端切分、本地切分和 MOSS PATH 都用本次任务的路径', async (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-tools-'))
  const data = path.join(home, '自定义 数据目录')
  Object.assign(process.env, {
    HOME: home, USERPROFILE: home, PODWAVE_DATA_DIR: data, PODWAVE_RUNTIME_VENV: path.join(home, 'venv'),
    PODWAVE_MODELS_NO_PROJECT: '1', PYTHONIOENCODING: 'gbk', PYTHONUTF8: '0',
  })
  delete process.env.PODWAVE_FFMPEG
  delete process.env.PODWAVE_FFPROBE
  t.after(() => {
    t.mock.restoreAll()
    syncBuiltinESMExports()
    fs.rmSync(home, { recursive: true, force: true })
  })
  // 隔离开发机 PATH 和系统默认目录里的工具，不依赖 sh 或真实二进制。
  const exists = fs.existsSync
  t.mock.method(fs, 'existsSync', file => {
    if (/[/\\]ff(mpeg|probe)(\.\w+)?$/i.test(file) && !String(file).startsWith(home)) return false
    return exists(file)
  })
  t.mock.method(globalThis, 'fetch', async () => Response.json({ text: '云端样例。' }))
  const { startTranscription, readTranscript } = await import('../src/transcribe.js')
  const { saveConfig } = await import('../src/config.js')
  const { getJob } = await import('../src/jobs.js')
  const { venvPython } = await import('../src/platform.js')
  const python = venvPython()
  const models = path.join(home, '本地 模型')
  const asrModel = 'moss-transcribe-diarize'
  const file = path.join(home, '访谈 🎙.mp3')
  const bin = path.join(data, 'runtime', 'ffmpeg', '工具 包', 'bin')
  const ext = process.platform === 'win32' ? '.exe' : ''
  let ffmpeg = path.join(bin, `ffmpeg${ext}`)
  let ffprobe = path.join(bin, `ffprobe${ext}`)
  for (const name of [file, ffmpeg, ffprobe, python, path.join(models, asrModel, 'config.json')]) {
    fs.mkdirSync(path.dirname(name), { recursive: true })
    fs.writeFileSync(name, '{}')
  }

  const calls = []
  let mossEnv
  const spawn = t.mock.method(childProcess, 'spawn', (command, args, options) => {
    const child = Object.assign(new EventEmitter(), { stdout: new PassThrough(), stderr: new PassThrough() })
    calls.push({ command, args, windowsHide: options.windowsHide })
    if (command === ffprobe) {
      const chunkDuration = path.dirname(command) === bin ? '10' : '300'
      const seconds = args.at(-1) === file ? '600' : chunkDuration
      queueMicrotask(() => child.stdout.end(seconds))
    } else if (command === ffmpeg) {
      if (args.at(-1) !== '-') fs.writeFileSync(args.at(-1).replace('%03d', '000'), 'mock wav')
    } else if (command === python) {
      mossEnv = options.env
      const out = args[args.indexOf('--out-dir') + 1]
      for (const chunk of args.slice(1, args.indexOf('--model'))) {
        fs.writeFileSync(path.join(out, `${path.parse(chunk).name}.json`), JSON.stringify({
          engine: 'moss', segments: [{ start: 0, end: 1, text: '本地样例。' }],
        }))
      }
    } else throw new Error(`不应调用 ${command}`)
    queueMicrotask(() => child.emit('close', 0))
    return child
  })
  syncBuiltinESMExports()

  async function run(id, duration, expected = 'done') {
    await startTranscription({ id, file, duration }, { translate: false })
    const job = () => getJob(`transcribe:${id}`)
    const deadline = Date.now() + 5000
    while (['queued', 'running'].includes(job()?.status) && Date.now() < deadline) await delay(10)
    assert.equal(job()?.status, expected, job()?.error)
    return readTranscript(id)
  }
  saveConfig({
    models: { dir: models, asrModel },
    api: { key: 'mock', base: 'https://example.invalid' },
    transcribe: { provider: 'api', asrChannel: 'custom-api', diarize: false },
  })
  assert.equal((await run('cloud', 10)).lines[0].text, '云端样例。')
  assert.deepEqual(calls.map(({ command }) => command), [ffmpeg, ffmpeg, ffprobe])
  assert.ok(calls[1].args.includes('segment'))

  // 不重载宿主，再切到自定义路径；无时长的长音频要先探测，再逐块切分。
  ffmpeg = path.join(home, '自定义 工具', `ffmpeg${ext}`)
  ffprobe = path.join(home, '自定义 工具', `ffprobe${ext}`)
  Object.assign(process.env, { PODWAVE_FFMPEG: ffmpeg, PODWAVE_FFPROBE: ffprobe })
  saveConfig({ transcribe: { provider: 'local' } })
  assert.deepEqual((await run('local', 0)).lines.map(line => line.start), [0, 300])
  assert.ok(calls.some(call => call.command === ffprobe && call.args.at(-1) === file))
  assert.equal(calls.filter(call => call.command === ffmpeg && call.args.includes('-ss')).length, 2)
  assert.ok(calls.every(call => call.windowsHide))
  assert.equal(mossEnv.PATH.split(path.delimiter)[0], path.dirname(ffmpeg))
  assert.equal(mossEnv.PYTHONIOENCODING, 'utf-8')
  assert.equal(mossEnv.PYTHONUTF8, '1')
  assert.equal(mossEnv.HF_HUB_OFFLINE, '1')

  await t.test('本地转写进程启动失败时必须清除进度定时器', async (t) => {
    const ticker = {}
    const start = t.mock.method(globalThis, 'setInterval', () => ticker)
    const stop = t.mock.method(globalThis, 'clearInterval', () => {})
    spawn.mock.mockImplementationOnce(() => {
      const child = new EventEmitter()
      queueMicrotask(() => child.emit('error', new Error('spawn python.exe EACCES')))
      return child
    })
    await run('blocked', 10, 'error')
    assert.match(getJob('transcribe:blocked').error, /EACCES/)
    assert.equal(start.mock.callCount(), 1)
    assert.equal(stop.mock.callCount(), 1)
    assert.equal(stop.mock.calls[0].arguments[0], ticker)
  })
})
