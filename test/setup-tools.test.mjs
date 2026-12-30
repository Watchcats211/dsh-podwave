import assert from 'node:assert/strict'
import childProcess from 'node:child_process'
import { EventEmitter } from 'node:events'
import fs from 'node:fs'
import { syncBuiltinESMExports } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

test('Windows 基础安装：单缺 ffprobe、解压复查、自定义目录和云端可选项', async (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-setup-tools-'))
  const data = path.join(home, '播客 数据')
  const bin = path.join(data, 'runtime', 'ffmpeg', '静态 包', 'bin')
  const ffmpeg = path.join(bin, 'ffmpeg.exe')
  const ffprobe = path.join(bin, 'ffprobe.exe')
  const platform = Object.getOwnPropertyDescriptor(process, 'platform')
  const arch = Object.getOwnPropertyDescriptor(process, 'arch')
  const timers = t.mock.method(globalThis, 'setTimeout')
  t.after(() => {
    // jobs.js 的延迟落盘不能在临时目录清理后再触发。
    for (const call of timers.mock.calls) if (call.arguments[1] === 300) clearTimeout(call.result)
    t.mock.restoreAll()
    syncBuiltinESMExports()
    Object.defineProperty(process, 'platform', platform)
    Object.defineProperty(process, 'arch', arch)
    assert.equal(path.dirname(path.resolve(home)), path.resolve(os.tmpdir()))
    fs.rmSync(home, { recursive: true, force: true })
  })
  Object.defineProperty(process, 'platform', { value: 'win32' })
  Object.defineProperty(process, 'arch', { value: 'x64' })
  Object.assign(process.env, {
    HOME: home, USERPROFILE: home, PODWAVE_DATA_DIR: data, PODWAVE_RUNTIME_VENV: path.join(home, 'venv'),
    PATH: '', PATHEXT: '.exe',
  })
  for (const key of ['PODWAVE_FFMPEG', 'PODWAVE_FFPROBE', 'PODWAVE_LLAMA', 'PODWAVE_LLAMA_SERVER']) delete process.env[key]
  const exists = fs.existsSync
  t.mock.method(fs, 'existsSync', (file) => !/^C:[\\/]([Pp]rogram Files[\\/])?ffmpeg[\\/]/i.test(file) && exists(file))
  t.mock.method(childProcess, 'execFileSync', () => { throw new Error('无 GPU') })
  t.mock.method(childProcess, 'execFile', (cmd, args, options, callback) => {
    if (cmd === ffmpeg || cmd === ffprobe) callback(null, 'version ok', '')
    else callback(new Error('本地依赖损坏'), '', '')
  })
  const downloads = []
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url.startsWith('https://api.github.com/')) return Response.json({ assets: [] })
    downloads.push(url)
    return new Response('fixture')
  })
  let complete = false
  t.mock.method(childProcess, 'spawn', (cmd, args) => {
    assert.equal(cmd, 'unzip', '基础安装不应调用 Python、uv 等程序')
    const child = Object.assign(new EventEmitter(), { stdout: new EventEmitter() })
    queueMicrotask(() => {
      if (args[0] === '-Z1') child.stdout.emit('data', 'bin/ffmpeg.exe\nbin/ffprobe.exe\n')
      else {
        assert.equal(args.at(-1), path.join(data, 'runtime', 'ffmpeg'))
        if (complete) fs.writeFileSync(ffprobe, 'fixture')
      }
      child.emit('exit', 0)
    })
    return child
  })
  syncBuiltinESMExports()

  const { scan, plan, install, verify } = await import('../src/setup.js')
  const { ffmpegPath, ffprobePath, venvPython } = await import('../src/platform.js')
  const { getSection, updateSection } = await import('../src/config.js')
  updateSection('models', { dir: path.join(home, '空 模型目录'), asrModel: 'totally-bogus-model', translateModel: 'hy-mt2-1.8b-4bit' })
  const models = getSection('models')
  fs.mkdirSync(bin, { recursive: true })
  fs.writeFileSync(ffmpeg, 'fixture')
  assert.equal(ffmpegPath(), ffmpeg)
  assert.equal(ffprobePath(), null)
  assert.deepEqual(scan().missing, ['ffmpeg'])
  assert.match(scan().components.find((item) => item.id === 'ffmpeg').detail, /缺少 ffprobe/)
  const options = { mode: 'basic', source: 'intl' }
  const basic = plan(options)
  assert.deepEqual(basic.items.map((item) => item.id), ['ffmpeg'])
  assert.ok(basic.totalBytes > 0)
  assert.ok(plan({ mode: 'local' }).items.some((item) => item.id === 'ffmpeg'))
  const arm = plan({ platform: { ...basic.platform, arch: 'arm64' } })
  assert.match(arm.blocked, /手动安装/)
  assert.doesNotMatch(arm.blocked, /Homebrew|macOS/)
  assert.equal((await verify()).ok, false)

  const incomplete = await install(options)
  assert.equal(incomplete.status, 'error')
  assert.match(incomplete.error, /仍未找到 ffprobe/)
  assert.deepEqual(scan().missing, ['ffmpeg'])
  complete = true
  const done = await install(options)
  assert.equal(done.status, 'done', done.error)
  assert.equal(done.error, null)
  assert.deepEqual(done.summary.map((item) => item.id), ['ffmpeg'])
  assert.equal(ffprobePath(), ffprobe)
  assert.deepEqual(scan().missing, [])
  assert.deepEqual(plan().items, [])
  assert.deepEqual((await install(options)).summary, [])
  assert.equal(downloads.length, 2)
  for (const url of downloads) assert.match(url, /ffmpeg-.*-win64-gpl\.zip$/)
  assert.deepEqual(getSection('models'), models)
  assert.ok(!exists(models.dir))
  assert.equal((await verify()).ok, true, '纯云端只需音频工具')

  const python = venvPython()
  const server = path.join(home, 'llama-server.exe')
  fs.mkdirSync(path.dirname(python), { recursive: true })
  fs.writeFileSync(python, 'broken')
  fs.writeFileSync(server, 'broken')
  process.env.PODWAVE_LLAMA_SERVER = server
  assert.equal(scan().components.find((item) => item.id === 'llama').detail, server)
  assert.equal(plan({ mode: 'local' }).items.some((item) => item.id === 'llama'), false)
  const cloud = await verify()
  assert.equal(cloud.ok, true, '可选依赖装坏不影响纯云端')
  for (const id of ['llama-run', 'python-sherpa', 'model-diarization']) {
    const check = cloud.checks.find((item) => item.id === id)
    assert.equal(check.ok, false, id)
    assert.equal(check.optional, true, id)
  }
  updateSection('transcribe', { provider: 'local' })
  const hybrid = await verify()
  const check = hybrid.checks.find((item) => item.id === 'config')
  assert.equal(check.ok, false)
  assert.equal(check.optional, false)
  assert.match(check.detail, /转写模型应为.*totally-bogus-model/)
  assert.doesNotMatch(check.detail, /翻译模型应为/)
  assert.equal(hybrid.checks.find((item) => item.id === 'llama-run').optional, true)
  assert.equal(hybrid.checks.find((item) => item.id === 'python-sherpa').optional, false)
  updateSection('translate', { provider: 'local' })
  const local = await verify()
  assert.match(local.checks.find((item) => item.id === 'config').detail, /翻译模型应为.*hy-mt2-1.8b-4bit/)
  assert.equal(local.checks.find((item) => item.id === 'llama-run').optional, false)
  assert.equal(local.checks.find((item) => item.id === 'model-diarization').optional, true)

  process.env.PODWAVE_FFMPEG = path.join(home, '自定义 ffmpeg.exe')
  process.env.PODWAVE_FFPROBE = path.join(home, '自定义 ffprobe.exe')
  assert.equal(ffmpegPath(), process.env.PODWAVE_FFMPEG)
  assert.equal(ffprobePath(), process.env.PODWAVE_FFPROBE)
})
