// 安装分档：basic 只要 ffmpeg（配云端 API 用），local 才装运行时和本地模型。
import test from 'node:test'
import assert from 'node:assert/strict'
import childProcess from 'node:child_process'
import fs from 'node:fs'
import { syncBuiltinESMExports } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { runInNewContext } from 'node:vm'

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-setup-mode-'))
process.env.HOME = home
process.env.USERPROFILE = home
const dataDir = path.join(home, '.podwave')
process.env.PODWAVE_DATA_DIR = dataDir
process.env.PODWAVE_MODELS_NO_PROJECT = '1'
process.env.PODWAVE_RUNTIME_VENV = path.join(home, 'venv')
fs.mkdirSync(dataDir, { recursive: true })
test.after(() => {
  assert.equal(path.dirname(path.resolve(home)), path.resolve(os.tmpdir()))
  fs.rmSync(home, { recursive: true, force: true })
})

const { CATALOG, plan, scan, verify } = await import('../src/setup.js')
const { updateSection } = await import('../src/config.js')
const { venvBin, venvPython } = await import('../src/platform.js')

// 把模型目录指到一个空目录：否则本机已装好的模型会让 plan 跳过下载项，断言就变成看环境脸色。
updateSection('models', { dir: path.join(home, 'models-empty') })

test('basic 模式只装 ffmpeg，不带运行时和模型', () => {
  const basic = plan({ mode: 'basic' })
  assert.equal(basic.mode, 'basic')
  const kinds = basic.items.map((item) => item.kind)
  assert.ok(!kinds.includes('runtime'), `basic 不该要求 python 运行时：${JSON.stringify(basic.items)}`)
  assert.ok(!kinds.includes('model'), `basic 不该下载模型：${JSON.stringify(basic.items)}`)
})

test('local 模式才列运行时和模型', () => {
  const local = plan({ mode: 'local' })
  assert.equal(local.mode, 'local')
  const kinds = local.items.map((item) => item.kind)
  // 干净的临时 HOME 里两种都没有，所以这两类一定出现在计划里。
  assert.ok(kinds.includes('runtime'), `local 至少要列 python 运行时：${JSON.stringify(local.items)}`)
  assert.ok(kinds.includes('model'), `local 应列出模型下载项：${JSON.stringify(local.items)}`)
  assert.ok(local.totalBytes > plan({ mode: 'basic' }).totalBytes, '本地档的总字节数应该更大')
})

test('不传 mode 时默认 basic —— 新用户不该被 2.4 GB 模型拦住', () => {
  assert.equal(plan().mode, 'basic')
})

const cpu = { os: 'win32', arch: 'x64', osLabel: 'Windows', memoryGB: 16, mlxCapable: false, cuda: false }
const cuda = { ...cpu, cuda: true }
const mac = { ...cpu, os: 'darwin', arch: 'arm64', osLabel: 'macOS', mlxCapable: true }

function localFixture(t) {
  const root = fs.mkdtempSync(path.join(home, 'models-'))
  const touch = (file) => {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, 'fixture')
    return file
  }
  Object.assign(process.env, {
    PATH: '', PODWAVE_FFMPEG: touch(path.join(root, 'ffmpeg')), PODWAVE_FFPROBE: touch(path.join(root, 'ffprobe')),
    PODWAVE_LLAMA_SERVER: touch(path.join(root, 'llama-server')), PODWAVE_RUNTIME_VENV: path.join(root, 'absent'),
  })
  delete process.env.PODWAVE_LLAMA
  let installed = []
  t.mock.method(childProcess, 'execFile', (cmd, args, options, callback) => {
    if (cmd === venvPython()) {
      const imports = args[1].match(/^import ([\w, ]+);/)[1].split(', ')
      const missing = imports.find((mod) => !installed.includes(mod))
      if (missing) return callback(new Error(`No module named ${missing}`), '', '')
    }
    callback(null, 'ok', '')
  })
  syncBuiltinESMExports()
  t.after(() => { t.mock.restoreAll(); syncBuiltinESMExports() })
  updateSection('models', { dir: root })
  return {
    model(id) {
      const { dir, file, engine } = CATALOG[id]
      touch(path.join(root, dir, file || (engine === 'onnx' ? 'model.int8.onnx' : 'model.safetensors')))
      if (engine === 'moss') touch(path.join(root, dir, 'config.json'))
      return dir
    },
    runtime(...modules) {
      installed = modules
      const venv = fs.mkdtempSync(path.join(root, 'venv-'))
      process.env.PODWAVE_RUNTIME_VENV = venv
      touch(venvPython())
      const lib = process.platform === 'win32' ? 'Lib' : 'lib/python3.12'
      for (const name of modules) fs.mkdirSync(path.join(venv, lib, 'site-packages', name), { recursive: true })
    },
    touch,
  }
}

test('CUDA 手选 SenseVoice + GGUF：检查按所选模型，安装仍推荐 MOSS 并注明未知依赖大小', async (t) => {
  const { model, runtime } = localFixture(t)
  updateSection('transcribe', { provider: 'local' })
  updateSection('translate', { provider: 'local' })
  updateSection('models', { asrModel: model('sensevoice-int8'), translateModel: model('hy-mt2-1.8b-2bit') })
  runtime('sherpa_onnx', 'numpy')
  const scanned = scan({ platform: cuda })
  assert.deepEqual(scanned.missing, [])
  assert.equal(scanned.components.find((c) => c.id === 'asr').artifactId, 'sensevoice-int8')
  assert.equal(scanned.components.find((c) => c.id === 'translate').artifactId, 'hy-mt2-1.8b-2bit')
  assert.ok(scanned.recommendedDownloads.some((c) => c.label.includes('MOSS') && !c.ready))
  const report = await verify({ platform: cuda })
  assert.equal(report.ok, true)
  assert.ok(report.checks.some((c) => c.id === 'python-sherpa' && !c.optional))
  assert.ok(!report.checks.some((c) => c.id.includes('moss') && !c.optional))
  const local = plan({ platform: cuda, mode: 'local' })
  assert.ok(local.items.some((c) => c.id === 'moss-transcribe-diarize'))
  const torch = local.items.find((c) => c.id === 'runtime')
  assert.equal(torch.bytes, 0)
  assert.match(torch.label, /CUDA/)
  assert.match(torch.note, /PyTorch.*GB/)
  assert.equal(plan({ platform: cpu, mode: 'local' }).items.some((c) => c.id === 'runtime'), false)

  updateSection('models', { asrModel: model('moss-transcribe-diarize') })
  assert.deepEqual(scan({ platform: cuda }).missing, ['runtime'])
  const broken = await verify({ platform: cuda })
  assert.equal(broken.ok, false)
  assert.match(broken.checks.find((c) => c.id === 'python-moss').detail, /torch/)
  runtime('torch', 'transformers', 'av', 'librosa')
  for (const platform of [cpu, cuda]) {
    assert.deepEqual(scan({ platform }).missing, [])
    assert.equal((await verify({ platform })).ok, true, '手选 MOSS 不强制安装 sherpa')
  }
  updateSection('transcribe', { provider: 'api' })
  process.env.PODWAVE_RUNTIME_VENV = path.join(home, 'no-python')
  assert.deepEqual(scan({ platform: cpu }).missing, [])
  assert.equal((await verify({ platform: cpu })).ok, true, 'GGUF 翻译不需要 Python')
  delete process.env.PODWAVE_LLAMA_SERVER
  assert.deepEqual(scan({ platform: cpu }).missing, ['llama'])
  assert.equal((await verify({ platform: cpu })).ok, false)
})

test('手选 MLX 转写和翻译各查自身依赖，Windows 不认可 Mac 模型', async (t) => {
  const { model, runtime, touch } = localFixture(t)
  updateSection('models', { asrModel: model('qwen3-asr-1.7b-8bit'), translateModel: model('hy-mt2-1.8b-4bit-mlx') })
  updateSection('transcribe', { provider: 'api' })
  updateSection('translate', { provider: 'local' })
  delete process.env.PODWAVE_LLAMA_SERVER
  runtime('mlx_lm')
  assert.deepEqual(scan({ platform: mac }).missing, [])
  assert.equal((await verify({ platform: mac })).ok, true, 'MLX 翻译无需 llama.cpp、MLX 转写或 MOSS')
  updateSection('transcribe', { provider: 'local' })
  updateSection('translate', { provider: 'dsh' })
  runtime('mlx_qwen3_asr')
  assert.deepEqual(scan({ platform: mac }).missing, ['runtime'])
  assert.equal((await verify({ platform: mac })).ok, false, '缺少实际使用的 MLX 转写命令')
  touch(venvBin('mlx-qwen3-asr'))
  assert.deepEqual(scan({ platform: mac }).missing, [])
  assert.equal((await verify({ platform: mac })).ok, true)
  assert.ok(scan({ platform: cuda }).missing.includes('asr'))
  assert.equal((await verify({ platform: cuda })).checks.find((c) => c.id === 'config').ok, false)
  updateSection('translate', { provider: 'local' })
  assert.deepEqual(scan({ platform: mac }).missing, ['runtime'])
  assert.equal((await verify({ platform: mac })).ok, false, '同时使用 MLX 翻译时必须安装 mlx_lm')
  runtime('mlx_qwen3_asr', 'mlx_lm')
  touch(venvBin('mlx-qwen3-asr'))
  assert.equal((await verify({ platform: mac })).ok, true)
  updateSection('models', { asrModel: ['qwen3-asr-1.7b-8bit'] })
  assert.ok(scan({ platform: mac }).missing.includes('asr'))
  assert.equal((await verify({ platform: mac })).checks.find((c) => c.id === 'config').ok, false)
})

test('设置页提供基础安装入口，只禁用不支持的系统音频选项', () => {
  const page = fs.readFileSync(new URL('../client/src/SettingsPage.jsx', import.meta.url), 'utf8')
  assert.match(page, /needsBasicInstall[\s\S]*?startSetup\('basic'\)/)
  assert.match(page, /<ConfirmHost \/>/)
  assert.match(page, /<option value="tap" disabled=\{!liveTapOk\}>/)
  assert.match(page, /setLiveSource\(liveData\?\.source \|\| 'auto'\)/)
})

test('安装按实际点击的 mode / source 先确认；取消、空计划、清单不匹配时不提交', async () => {
  // 只运行无 JSX 的请求函数，不挂载界面；fetch 与用户选择都由本用例提供。
  const page = fs.readFileSync(new URL('../client/src/SettingsPage.jsx', import.meta.url), 'utf8')
  const calls = []
  const tool = { id: 'ffmpeg', label: 'ffmpeg / ffprobe', bytes: 1024 ** 2 }
  const model = { id: 'asr', label: '本地转写模型', bytes: 1024 ** 3 }
  let preview = { mode: 'basic', source: 'cn', items: [tool], totalBytes: tool.bytes }
  let accept = false
  const requestSetup = runInNewContext(page.slice(page.indexOf('const API ='), page.indexOf('function SetupCheck(')) + '\nrequestSetup', {
    fetch: async (url, options) => {
      calls.push(options ? [url, options.method, JSON.parse(options.body)] : url)
      return Response.json(preview)
    },
    askConfirm: async ({ message }) => { calls.push(message); return accept },
  })
  assert.equal(await requestSetup('basic', 'cn'), 'cancelled')
  assert.equal(calls[0], '/podwave/api/setup/plan?source=cn&mode=basic')
  assert.match(calls[1], /ffmpeg \/ ffprobe：1.0 MB/)
  assert.equal(calls.length, 2)
  accept = true
  for (const mode of ['basic', 'local']) {
    if (mode === 'local') preview = { mode, source: 'intl', items: [model, { label: 'PyTorch', bytes: 0, note: '可能需要数 GB' }], totalBytes: model.bytes }
    const { source } = preview
    calls.length = 0
    assert.equal(await requestSetup(mode, source), 'started')
    assert.equal(calls[0], `/podwave/api/setup/plan?source=${source}&mode=${mode}`)
    assert.ok(calls[1].includes(preview.items[0].label))
    if (mode === 'local') assert.match(calls[1], /PyTorch：可能需要数 GB\n已知大小约 1.0 GB/)
    assert.deepEqual(calls[2], ['/podwave/api/setup/install', 'POST', { source, mode }])
  }
  calls.length = 0
  await assert.rejects(requestSetup('basic', 'intl'), /计划不匹配/)
  await assert.rejects(requestSetup('local', 'cn'), /计划不匹配/)
  preview.mode = 'basic'
  await assert.rejects(requestSetup('basic', 'intl'), /计划不匹配/)
  preview.items = []
  assert.equal(await requestSetup('basic', 'intl'), 'ready')
  preview.blocked = '请手动安装'
  await assert.rejects(requestSetup('basic', 'intl'), /请手动安装/)
  assert.ok(calls.every((item) => typeof item === 'string' && item.startsWith('/podwave/api/setup/plan?')))
})
