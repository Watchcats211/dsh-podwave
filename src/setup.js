// 安装中心：扫描本机、推荐模型、下载环境与模型，并把结果写进任务记录。
import fs from 'node:fs'
import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { execFile, spawn } from 'node:child_process'
import { DATA_DIR } from './state.js'
import { getSection, updateSection } from './config.js'
import { getJob, upsertJob } from './jobs.js'
import { CATALOG, FFMPEG_BINARY, LLAMA_BINARY, SOURCE_LABELS, artifactByDir, artifactFor, ffmpegAsset, llamaAsset, platformKey, sourcesFor } from './catalog.js'
import { modelsDir } from './models.js'
import { downloadArtifact, extractArchive } from './downloader.js'
import { detectPlatform, findExecutable, ffmpegPath, ffprobePath, killTree, recommendEngine, venvBin, venvDir, venvPython, isWindows } from './platform.js'
import { asrProvider } from './asr-api.js'

const RUNTIME_DIR = path.join(DATA_DIR, 'runtime')
const SETUP_PATH = path.join(DATA_DIR, 'setup.json')
const UV_VERSION = '0.11.5'
const JOB_KEY = 'setup'

let current = null

export function setupJob() {
  const stored = getJob('setup')
  if (stored) return { ...stored, running: Boolean(current?.running) }
  return current ? { status: 'running', running: true, stage: '检查环境' } : null
}

export function cancelSetup() {
  if (!current) return false
  current.cancelled = true
  // Windows 上 SIGTERM 等于硬杀，uv/Python 拉起的子进程会变孤儿；killTree 处理平台差异。
  killTree(current.child?.pid)
  return true
}

function readSetup() {
  try {
    return JSON.parse(fs.readFileSync(SETUP_PATH, 'utf8'))
  } catch {
    return {}
  }
}

function writeSetup(patch) {
  const next = { ...readSetup(), ...patch, updatedAt: Date.now() }
  fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.writeFileSync(SETUP_PATH, JSON.stringify(next, null, 2), { mode: 0o600 })
  return next
}

function venvSitePackages() {
  const dir = venvDir()
  if (isWindows) return path.join(dir, 'Lib', 'site-packages')
  try {
    const lib = path.join(dir, 'lib')
    const versions = fs.readdirSync(lib).filter((name) => name.startsWith('python'))
    if (versions.length) return path.join(lib, versions[0], 'site-packages')
  } catch {
    // fall through
  }
  return path.join(dir, 'lib', 'site-packages')
}

export function pythonModule(moduleName) {
  return fs.existsSync(path.join(venvSitePackages(), moduleName))
}

function findUv() {
  return process.env.PODWAVE_UV || findExecutable('uv', [path.join(os.homedir(), '.local', 'bin'), path.join(os.homedir(), '.cargo', 'bin'), path.join(RUNTIME_DIR, 'bin')])
}

export function uvAssetName(platform) {
  const target = uvTarget(platform)
  return platform.os === 'win32' ? `uv-${target}.zip` : `uv-${target}.tar.gz`
}

function uvTarget(platform) {
  if (platform.os === 'darwin') return platform.arch === 'arm64' ? 'aarch64-apple-darwin' : 'x86_64-apple-darwin'
  if (platform.os === 'win32') return platform.arch === 'arm64' ? 'aarch64-pc-windows-msvc' : 'x86_64-pc-windows-msvc'
  return platform.arch === 'arm64' ? 'aarch64-unknown-linux-gnu' : 'x86_64-unknown-linux-gnu'
}

async function ensureUv(platform, source, onProgress) {
  const existing = findUv()
  if (existing) return existing
  const asset = uvAssetName(platform)
  const url = `https://github.com/astral-sh/uv/releases/download/${UV_VERSION}/${asset}`
  const urls = source === 'cn' ? [`https://gh-proxy.com/${url}`] : source === 'intl' ? [url] : [url, `https://gh-proxy.com/${url}`]
  const binDir = path.join(RUNTIME_DIR, 'bin')
  await fsp.mkdir(binDir, { recursive: true })
  const { extractArchive } = await import('./downloader.js')
  for (const chosen of urls) {
    try {
      await downloadArtifact(
        {
          id: 'uv',
          dir: 'bin',
          source: { type: 'github-assets', assets: [{ url: chosen, file: asset }] },
          approxBytes: 30_000_000,
        },
        { baseDir: RUNTIME_DIR, sourceId: 'intl', onProgress, signal: current?.signal },
      )
      const archivePath = path.join(binDir, asset)
      if (fs.existsSync(archivePath)) {
        await extractArchive(archivePath, binDir)
        await fsp.rm(archivePath, { force: true })
      }
      if (findUv()) break
    } catch {
      // 换下一条线路
    }
  }
  const found = findUv()
  if (!found) throw new Error('uv 安装失败，请手动安装 uv 后重试（https://docs.astral.sh/uv/）')
  return found
}

function run(cmd, args, { cwd, env, onLine } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { cwd, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true })
    if (current) current.child = child
    let out = ''
    const handle = (chunk) => {
      const text = chunk.toString()
      out += text
      onLine?.(text)
    }
    child.stdout.on('data', handle)
    child.stderr.on('data', handle)
    child.on('error', reject)
    child.on('exit', (code) => {
      if (current) current.child = null
      if (code === 0) resolve(out)
      else reject(new Error(`${path.basename(cmd)} 退出码 ${code}：${out.slice(-400)}`))
    })
  })
}

// 扫描只查文件，主动检查才真的导入。MLX 转写 CLI 与 MLX 翻译模块各自独立。
const PYTHON_DEPS = {
  onnx: { id: 'python-sherpa', label: 'sherpa-onnx', modules: ['sherpa_onnx', 'numpy'] },
  moss: { id: 'python-moss', label: 'MOSS', modules: ['torch', 'transformers', 'av', 'librosa'] },
  mlx: { id: 'python-mlx', label: 'MLX 转写', modules: ['mlx_qwen3_asr'], cli: 'mlx-qwen3-asr' },
  mlxTranslate: { id: 'python-mlx-lm', label: 'MLX 翻译', modules: ['mlx_lm'] },
}

function pythonDeps({ asr, translate }) {
  const deps = []
  if (asr) deps.push(PYTHON_DEPS[asr.engine])
  if (translate?.engine === 'mlx') deps.push(PYTHON_DEPS.mlxTranslate)
  return deps
}

export function runtimeReady(platform, deps = pythonDeps(artifactFor(platform, recommendEngine(platform)))) {
  return fs.existsSync(venvPython()) && deps.every(({ cli, modules }) =>
    (!cli || fs.existsSync(venvBin(cli))) && modules.every(pythonModule))
}

export function llamaBinary(platform) {
  if (process.env.PODWAVE_LLAMA && fs.existsSync(process.env.PODWAVE_LLAMA)) return process.env.PODWAVE_LLAMA
  const direct = findExecutable('llama-cli')
  if (direct) return direct
  const root = path.join(RUNTIME_DIR, 'llama')
  const name = isWindows ? 'llama-cli.exe' : 'llama-cli'
  const stack = [root]
  while (stack.length) {
    const dir = stack.pop()
    let entries = []
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) stack.push(full)
      else if (entry.name === name) return full
    }
  }
  return null
}

// 与翻译后端一样，实际运行的是 server；只有 CLI 不代表本地翻译可用。
function llamaServer(platform) {
  const override = process.env.PODWAVE_LLAMA_SERVER
  if (override && fs.existsSync(override)) return override
  const cli = llamaBinary(platform)
  if (!cli) return null
  const server = path.join(path.dirname(cli), isWindows ? 'llama-server.exe' : 'llama-server')
  return fs.existsSync(server) ? server : null
}

export function modelState(artifact, root = modelsDir()) {
  const dir = path.join(root, artifact.dir)
  if (artifact.kind === 'diarization') {
    const seg = path.join(dir, 'sherpa-onnx-pyannote-segmentation-3-0', 'model.onnx')
    const emb = path.join(dir, '3dspeaker_speech_campplus_sv_zh_en_16k-common_advanced.onnx')
    return { ready: fs.existsSync(seg) && fs.existsSync(emb), dir }
  }
  if (artifact.file) {
    return { ready: fs.existsSync(path.join(dir, artifact.file)), dir }
  }
  const safetensors = path.join(dir, 'model.safetensors')
  const onnx = path.join(dir, 'model.int8.onnx')
  if (fs.existsSync(safetensors) || fs.existsSync(onnx)) return { ready: true, dir }
  // 分片权重（MOSS 的 model-00000-of-00001.safetensors）走这一条。
  let sharded = false
  try {
    sharded = fs.readdirSync(dir).some((file) => file.endsWith('.safetensors'))
  } catch {
    sharded = false
  }
  return { ready: sharded, dir }
}

function runCapture(cmd, args, timeout = 15000) {
  return new Promise((resolve) => {
    execFile(cmd, args, { timeout, windowsHide: true }, (error, stdout, stderr) => {
      const output = String(stdout || '').trim() || String(stderr || '').trim()
      resolve({
        ok: !error,
        detail: output ? output.split('\n')[0].slice(0, 180) : String(error?.message || '').slice(0, 180),
      })
    })
  })
}

// 两个工具随同一包安装。PATH 里只有其中一个时，仍要补齐另一半。
function mediaTools(platform) {
  const paths = { ffmpeg: ffmpegPath(), ffprobe: ffprobePath() }
  const missing = Object.keys(paths).filter((name) => !paths[name])
  const asset = ffmpegAsset(platform)
  const brew = missing.length && platform.os === 'darwin' ? findExecutable('brew', ['/opt/homebrew/bin', '/usr/local/bin']) : null
  const manual = missing.length && !asset && !brew
    ? `缺少 ${missing.join(' / ')}；${platform.os === 'darwin' ? '请安装 Homebrew 或' : '请'}手动安装 ffmpeg 和 ffprobe 并加入 PATH`
    : ''
  return { paths, missing, asset, brew, manual }
}

// 自检跟随用户实际选择；一键安装仍按硬件推荐。未知或跨平台配置必须报错，不能
// 因为推荐模型恰好已经安装而亮绿，也不能把未校验的配置字符串当文件路径。
function inspectionProfile(platform, engine) {
  const recommended = artifactFor(platform, engine)
  const artifacts = { ...recommended }
  const config = getSection('models') || {}
  const required = {
    asr: asrProvider() === 'local',
    translate: getSection('translate')?.provider === 'local',
    diarization: false,
  }
  const problems = {}
  for (const kind of ['asr', 'translate']) {
    if (!required[kind]) continue
    const value = config[`${kind}Model`]
    const name = typeof value === 'string' ? value : ''
    const selected = artifactByDir(name, kind)
    if (selected && (selected.platforms.includes('*') || selected.platforms.includes(platformKey(platform)))) {
      // 配置通常存 dir；旧配置也可能把 id 当作实际目录名。
      artifacts[kind] = { ...selected, dir: name }
    } else {
      const label = kind === 'asr' ? '转写' : '翻译'
      problems[kind] = `${label}模型应为 ${recommended[kind].dir}（或本平台其它可用的${label}模型），当前 ${name || '未设置'}`
    }
  }
  const deps = pythonDeps({ asr: required.asr && artifacts.asr, translate: required.translate && artifacts.translate })
  required.runtime = deps.length > 0
  required.llama = required.translate && artifacts.translate.engine === 'llama'
  return { artifacts, recommended, config, required, problems, deps: required.runtime ? deps : pythonDeps(recommended) }
}

export async function verify({ platform = detectPlatform() } = {}) {
  const engine = recommendEngine(platform)
  const { artifacts, config, required, problems, deps } = inspectionProfile(platform, engine)
  const dir = modelsDir()
  const checks = []

  for (const [id, tool] of Object.entries(mediaTools(platform).paths)) {
    checks.push({ id, label: `${id} 已找到`, ok: Boolean(tool), detail: tool || '未找到' })
    if (tool) {
      const result = await runCapture(tool, ['-version'])
      checks.push({ id: `${id}-run`, label: `${id} 可执行`, ...result })
    }
  }

  const python = venvPython()
  if (fs.existsSync(python)) {
    checks.push({ id: 'python', label: 'Python 环境存在', ok: true, optional: !required.runtime, detail: python })
    for (const { id, label, modules, cli } of deps) {
      const imports = modules.join(', ')
      const result = cli && !fs.existsSync(venvBin(cli))
        ? { ok: false, detail: `未找到 ${cli}` }
        : await runCapture(python, ['-c', `import ${imports}; print("${imports} ok")`])
      checks.push({ id, label: `${label} 依赖可用`, optional: !required.runtime, ...result })
    }
  } else {
    checks.push({
      id: 'python',
      label: 'Python 环境存在（本地模型才需要）',
      ok: false,
      optional: !required.runtime,
      detail: '虚拟环境不存在；只用云端 API 的话可以忽略',
    })
  }

  if (engine.id !== 'mlx') {
    const server = llamaServer(platform)
    checks.push({ id: 'llama', label: 'llama.cpp 已找到', optional: !required.llama, ok: Boolean(server), detail: server || '未找到' })
    if (server) {
      const result = await runCapture(server, ['--version'])
      checks.push({ id: 'llama-run', label: 'llama-server 可执行', optional: !required.llama, ...result })
    }
  }

  for (const artifact of [artifacts.asr, artifacts.translate, artifacts.diarization]) {
    const state = modelState(artifact, dir)
    const optional = !required[artifact.kind]
    const problem = problems[artifact.kind]
    checks.push({
      id: `model-${artifact.id}`,
      label: `模型就绪：${artifact.label}`,
      ok: !problem && state.ready,
      optional,
      detail: problem || (state.ready ? state.dir : optional ? '当前模式不需要下载' : artifact.note || '未下载'),
    })
  }

  const problem = Object.values(problems).join('；')
  checks.push({
    id: 'config',
    label: '模型配置与当前平台匹配',
    ok: !problem,
    optional: !required.asr && !required.translate,
    detail: problem || `${config.asrModel} / ${config.translateModel}`,
  })

  return {
    // 只有「必须项」才决定通过与否；标了 optional 的缺了不算失败。
    ok: checks.every((check) => check.ok || check.optional),
    checkedAt: new Date().toISOString(),
    platform,
    engine,
    checks,
  }
}

// 预览和安装用同一份规则。一次任务只解析一次模型目录，不因中途切换工作区而拆散模型。
function pendingComponents(platform, engine, local) {
  const tools = mediaTools(platform)
  if (!local) return { tools, targets: [] }
  const artifacts = artifactFor(platform, engine)
  const dir = modelsDir()
  return {
    tools, artifacts, dir,
    runtime: !runtimeReady(platform),
    llama: engine.id !== 'mlx' && !llamaServer(platform),
    targets: Object.values(artifacts).filter((artifact) => !modelState(artifact, dir).ready),
  }
}

// mode: 'basic' 只装云端转写必需的 ffmpeg / ffprobe；'local' 才装 Python 运行时 + 本地模型。
// 默认 basic —— 绝大多数用户填个 key 就能用，不该为 2.4 GB 模型等上半小时。
export function plan({ source = 'auto', mode = 'basic', platform = detectPlatform() } = {}) {
  const engine = recommendEngine(platform)
  const local = mode === 'local'
  const { tools, runtime, llama, targets } = pendingComponents(platform, engine, local)
  const items = []
  if (tools.missing.length && !tools.manual) {
    items.push({
      id: 'ffmpeg',
      label: tools.brew ? 'ffmpeg / ffprobe（Homebrew）' : FFMPEG_BINARY.label,
      kind: 'tool',
      bytes: tools.asset?.bytes || 0,
      sources: tools.brew ? ['Homebrew'] : ['GitHub', 'gh-proxy.com'],
    })
  }
  if (runtime) {
    const moss = engine.asr === 'moss-transcribe-diarize'
    items.push({
      id: 'runtime',
      label: moss ? `Python 运行时 + 依赖（含 PyTorch${platform.cuda ? ' CUDA 版' : ''}）` : 'Python 运行时 + 依赖（uv / PyPI）',
      kind: 'runtime',
      bytes: moss ? 0 : 80_000_000,
      sources: ['PyPI 官方', '清华镜像'],
      note: moss ? 'PyTorch 等依赖大小不固定，可能需要数 GB' : '按 60–100 MB 估算，实际以 pip 下载为准',
    })
  }
  if (llama) {
    items.push({
      id: 'llama',
      label: 'llama.cpp 运行时',
      kind: 'engine',
      bytes: 40_000_000,
      sources: ['GitHub', 'gh-proxy.com'],
    })
  }
  for (const artifact of targets) {
    items.push({
      id: artifact.id,
      label: artifact.label,
      kind: 'model',
      bytes: artifact.approxBytes || 0,
      sources: sourcesFor(artifact.source).map((item) => item.label),
      note: artifact.note,
    })
  }
  const totalBytes = items.reduce((sum, item) => sum + (item.bytes || 0), 0)
  return {
    platform,
    engine,
    source,
    mode: local ? 'local' : 'basic',
    items,
    totalBytes,
    blocked: tools.manual || (llama && !llamaAsset(platform) ? '当前平台没有 llama.cpp 预编译包' : ''),
    note: local ? engine.note : '只安装 ffmpeg 和 ffprobe，不下载离线模型。',
  }
}

export function scan({ platform = detectPlatform() } = {}) {
  const engine = recommendEngine(platform)
  const { artifacts, recommended, required, problems, deps } = inspectionProfile(platform, engine)
  const dir = modelsDir()
  const pythonOk = fs.existsSync(venvPython())
  const runtimeOk = runtimeReady(platform, deps)
  const llama = engine.id === 'mlx' ? null : llamaServer(platform)
  const components = []
  const push = (item) => components.push(item)

  const tools = mediaTools(platform)
  push({
    id: 'ffmpeg',
    kind: 'tool',
    label: 'ffmpeg / ffprobe',
    required: true,
    ready: !tools.missing.length,
    detail: tools.manual || (tools.missing.length
      ? `缺少 ${tools.missing.join(' / ')}；${tools.brew ? '可通过 Homebrew 安装' : '可下载静态构建'}`
      : tools.paths.ffmpeg),
    bytes: tools.asset?.bytes || 0,
  })
  push({
    id: 'runtime',
    kind: 'runtime',
    label: `Python 运行时（${deps.map((item) => item.label).join(' + ')}）`,
    required: required.runtime,
    ready: runtimeOk,
    detail: runtimeOk ? venvPython() : !required.runtime ? '当前模式不需要安装' : pythonOk ? '运行时依赖不完整' : '未安装',
    bytes: 0,
  })
  const recommendedDownloads = []
  for (const artifact of [artifacts.asr, artifacts.translate, artifacts.diarization]) {
    const state = modelState(artifact, dir)
    const problem = problems[artifact.kind]
    const target = recommended[artifact.kind]
    recommendedDownloads.push({
      id: target.kind, label: target.label, bytes: target.approxBytes || 0,
      ready: target.dir === artifact.dir ? state.ready : modelState(target, dir).ready,
    })
    push({
      id: artifact.kind,
      kind: 'model',
      label: artifact.label,
      required: required[artifact.kind],
      ready: !problem && state.ready,
      detail: problem || (state.ready ? state.dir : required[artifact.kind] ? artifact.note : '当前模式不需要下载'),
      bytes: artifact.approxBytes || 0,
      artifactId: artifact.id,
    })
  }
  if (engine.id !== 'mlx') {
    const asset = llamaAsset(platform)
    push({
      id: 'llama',
      kind: 'engine',
      label: 'llama.cpp 运行时',
      required: required.llama,
      ready: Boolean(llama),
      detail: llama || (!required.llama ? '当前模式不需要安装' : asset ? `${asset.name}（安装时下载）` : '该平台暂无可用的预编译包'),
      bytes: 0,
    })
  }
  const missing = components.filter((item) => !item.ready && item.required)
  const downloadBytes = missing.reduce((sum, item) => sum + item.bytes, 0)
  const disk = platform.freeDiskGB
  return {
    platform,
    engine,
    sourceLabels: SOURCE_LABELS,
    components,
    missing: missing.map((item) => item.id),
    recommendedDownloads,
    downloadBytes,
    diskWarning: disk != null && downloadBytes > 0 && disk * 2 ** 30 < downloadBytes * 1.25 + 1.5 * 2 ** 30,
    setup: readSetup(),
  }
}

function updateJob(patch) {
  const job = upsertJob({
    key: JOB_KEY,
    type: 'setup',
    label: '安装环境与模型',
    status: 'running',
    updatedAt: Date.now(),
    ...patch,
  })
  return job
}

export async function install({ source = 'auto', mode = 'basic' } = {}) {
  if (current?.running) throw new Error('安装已在进行中')
  const platform = detectPlatform()
  const engine = recommendEngine(platform)
  const local = mode === 'local'
  const { tools, runtime, llama, artifacts, dir, targets } = pendingComponents(platform, engine, local)
  const totalBytes =
    targets.reduce((sum, artifact) => sum + (artifact.approxBytes || 0), 0) + (tools.missing.length ? tools.asset?.bytes || 0 : 0)
  let doneBytes = 0
  const summary = []
  current = { running: true, cancelled: false, startedAt: Date.now(), child: null, signal: null }
  updateJob({ status: 'running', stage: '检查环境', progress: 0, bytes: 0, expected: totalBytes, summary: [], error: null })
  const report = (extra) => {
    const progress = totalBytes ? Math.min(99, Math.round((doneBytes / totalBytes) * 100)) : 0
    updateJob({ status: 'running', ...extra, progress, bytes: doneBytes, expected: totalBytes, summary })
  }

  try {
    // 0. ffmpeg（Windows / Linux 直接下载静态构建；macOS 优先用系统/Homebrew）
    if (tools.missing.length) {
      const { asset: ffAsset, brew, manual } = tools
      if (manual) throw new Error(manual)
      if (brew) {
        report({ stage: '通过 Homebrew 安装 ffmpeg' })
        await run(brew, ['install', 'ffmpeg'])
      } else {
        report({ stage: '下载 ffmpeg / ffprobe' })
        await downloadArtifact(
          {
            id: 'ffmpeg',
            dir: FFMPEG_BINARY.dir,
            approxBytes: ffAsset.bytes,
            source: { type: 'github-assets', assets: [{ url: ffAsset.url, file: ffAsset.file }] },
          },
          { baseDir: RUNTIME_DIR, sourceId: source, signal: current.signal, onProgress: () => {} },
        )
        const archive = path.join(RUNTIME_DIR, FFMPEG_BINARY.dir, ffAsset.file)
        const target = path.join(RUNTIME_DIR, 'ffmpeg')
        await fsp.mkdir(target, { recursive: true })
        if (fs.existsSync(archive)) await extractArchive(archive, target)
        doneBytes += ffAsset.bytes
      }
      const { missing } = mediaTools(platform)
      if (missing.length) throw new Error(`安装后仍未找到 ${missing.join(' / ')}，请检查安装目录或 PATH`)
      summary.push({ id: 'ffmpeg', label: brew ? 'ffmpeg / ffprobe（Homebrew）' : FFMPEG_BINARY.label, bytes: ffAsset?.bytes || 0 })
    }

    // 1. Python 运行时（只有本地模型才需要；云端转写不碰 python）
    if (runtime) {
      report({ stage: '安装 uv 与 Python 运行时' })
      const uv = await ensureUv(platform, source, () => {})
      const venv = venvDir()
      if (!fs.existsSync(venvPython())) {
        await run(uv, ['venv', '--python', '3.12', venv])
      }
      const index = source === 'cn' ? 'https://pypi.tuna.tsinghua.edu.cn/simple' : undefined
      const moss = engine.asr === 'moss-transcribe-diarize'
      const args = ['pip', 'install', '--python', venvPython(), 'sherpa-onnx', 'numpy']
      if (engine.id === 'mlx') args.push('mlx-qwen3-asr', 'mlx-lm')
      if (moss) args.push('transformers>=5.6', 'av', 'librosa', 'numba', 'soundfile', 'soxr', 'fastapi', 'uvicorn', 'python-multipart')
      if (index) args.push('--index-url', index)
      report({ stage: '安装 Python 依赖（sherpa-onnx' + (engine.id === 'mlx' ? '、mlx' : moss ? '、transformers' : '') + '）' })
      try {
        await run(uv, args)
      } catch (error) {
        if (index) await run(uv, args.filter((part) => part !== '--index-url' && part !== index))
        else throw error
      }
      if (moss) {
        // torch 单独装：CUDA 版只在 pytorch 官方源里，混在清华镜像那一轮会解析失败。
        const torchArgs = ['pip', 'install', '--python', venvPython(), 'torch', 'torchaudio']
        const torchIndex = platform.cuda ? 'https://download.pytorch.org/whl/cu128' : index
        if (torchIndex) torchArgs.push('--index-url', torchIndex)
        report({ stage: `安装 PyTorch（${platform.cuda ? 'CUDA 版' : 'CPU 版'}）` })
        try {
          await run(uv, torchArgs)
        } catch (error) {
          if (!torchIndex) throw error
          // CUDA 源不通就退回普通版：慢一点但能跑。
          await run(uv, ['pip', 'install', '--python', venvPython(), 'torch', 'torchaudio'])
        }
      }
      summary.push({ id: 'runtime', label: 'Python 运行时 + 依赖', bytes: 0 })
    }

    // 2. llama.cpp 运行时
    if (llama) {
      const asset = llamaAsset(platform)
      if (!asset) throw new Error('当前平台没有 llama.cpp 预编译包')
      report({ stage: '下载 llama.cpp 运行时' })
      await downloadArtifact(
        {
          id: 'llama-cpp',
          dir: 'llama-download',
          approxBytes: 40_000_000,
          source: { type: 'github-assets', assets: [{ url: asset.url, file: asset.name }] },
        },
        { baseDir: RUNTIME_DIR, sourceId: source, signal: current.signal, onProgress: () => {} },
      )
      const { extractArchive } = await import('./downloader.js')
      const archive = path.join(RUNTIME_DIR, 'llama-download', asset.name)
      const target = path.join(RUNTIME_DIR, 'llama')
      await fsp.mkdir(target, { recursive: true })
      if (fs.existsSync(archive)) await extractArchive(archive, target)
      summary.push({ id: 'llama', label: 'llama.cpp 运行时', bytes: 40_000_000 })
    }

    // 3. 模型
    // 说话人分离是可选组件：它失败不该把已经下完的 1.6 GB 判定成整次安装失败。
    // 之前任何一个 tar 解压失败都会让整个 install 走到 catch，用户看到「安装失败」。
    const optionalFailures = []
    for (const artifact of targets) {
      if (current.cancelled) throw new Error('用户取消了安装')
      const optional = artifact.kind === 'diarization'
      report({ stage: `下载 ${artifact.label}` })
      try {
        const result = await downloadArtifact(artifact, {
          baseDir: dir,
          sourceId: source,
          signal: current.signal,
          onProgress: (event) => {
            doneBytes += event.delta || 0
            report({ stage: `下载 ${artifact.label}` })
          },
        })
        doneBytes = Math.max(doneBytes, summary.reduce((sum, item) => sum + item.bytes, 0) + result.bytes)
        summary.push({ id: artifact.id, label: artifact.label, bytes: result.bytes, source: result.sourceLabel })
      } catch (error) {
        if (current.cancelled) throw new Error('用户取消了安装')
        if (!optional) throw error
        const message = String(error?.message || error)
        optionalFailures.push({ id: artifact.id, label: artifact.label, error: message })
        summary.push({ id: artifact.id, label: artifact.label, bytes: 0, optional: true, skipped: true, error: message })
        report({ stage: `跳过可选组件：${artifact.label}（${message}）` })
      }
    }

    // 4. 写配置（只有真下了本地模型才写，否则会把 asrModel 指向一个不存在的目录）
    if (local) updateSection('models', { asrModel: artifacts.asr.dir, translateModel: artifacts.translate.dir })
    writeSetup({ engine: engine.id, source, installedAt: Date.now(), lastSummary: summary })
    const warning = optionalFailures.length
      ? `可选组件失败，已跳过：${optionalFailures.map((item) => `${item.label}（${item.error}）`).join('；')}。核心转写与翻译已就绪，可以正常使用。`
      : null
    // 把落盘位置写进任务，安装完成后用户能直接看到「装在哪」。
    const job = updateJob({
      status: 'done',
      stage: warning ? '完成（部分可选组件已跳过）' : '完成',
      progress: 100,
      bytes: doneBytes,
      expected: totalBytes || doneBytes,
      summary,
      modelsDir: dir,
      error: null,
      warning,
      optionalFailures,
    })
    current.running = false
    return job
  } catch (error) {
    current.running = false
    const job = updateJob({
      status: 'error',
      stage: '失败',
      error: String(error.message || error),
      summary,
    })
    return job
  }
}

export { CATALOG, LLAMA_BINARY, sourcesFor }
