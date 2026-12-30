// dsh-podwave host 半片：在 DSH 的 webServer 上挂 /podwave/api/*。
// 数据仍然放在 ~/.podwave，和独立版 Podwave 共用媒体库与进度。
import fs from 'node:fs'
import http from 'node:http'
import crypto from 'node:crypto'
import { copyFile, lstat, mkdir, mkdtemp, readdir, realpath, rm, rmdir, stat, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createReadStream, createWriteStream } from 'node:fs'
import { execFile, spawn } from 'node:child_process'
import { once } from 'node:events'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import { DATA_DIR, COVERS_DIR, TAG_COLOR_IDS } from './state.js'
import {
  addFolderState,
  createFolderTagState,
  deleteFolderTagState,
  getState,
  updateState,
  initState,
  removeFolderState,
  removeProgressFor,
  reorderFoldersState,
  setFolderColorState,
  setFolderNameState,
  setFolderTagState,
  setProgress,
  setSettings,
  updateFolderTagState,
} from './state.js'
import {
  loadXyz,
  xyzStatus,
  sendCode,
  loginWithSms,
  loginWithRefreshToken,
  loginFromLocalApp,
  localAppStatus,
  logout,
  getSubscriptions,
  getPodcastEpisodes,
  playEpisode,
  getPublicPodcast,
  getPublicEpisode,
  playPublicEpisode,
  getXyzItems,
  isXyzId,
  proxyStream,
  proxyCover,
  getXyzItem,
  ensureEpisodeAudio,
  xyzCacheStats,
  clearXyzCache,
} from './xyz.js'
import {
  AUDIO_EXTENSIONS,
  addFolder,
  containsPath,
  displayPath,
  expandHome,
  forgetEpisode,
  forgetEpisodesUnder,
  getCoverPath,
  getEpisode,
  getEpisodePaths,
  getEpisodes,
  getScanState,
  inspectFolderCandidate,
  scanLibrary,
  setEpisodeCover,
  suggestFolders,
} from './library.js'
import {
  deleteTranscript,
  getTranscriptionState,
  migrateAllTranscripts,
  sweepWorkDirs,
  readTranscript,
  runtimeInfo,
  startTranscription,
  syncTranscribeConcurrency,
  TRANSCRIPTS_DIR,
  stopAll,
  toMarkdown,
  toSRT,
  cancelTranscription,
  diarizeTranscript,
  editTranscriptLine,
  enqueueBatch,
  mergeTranscriptLine,
  resegmentTranscript,
  saveTranscript,
  splitTranscriptLine,
  validateTranscript,
} from './transcribe.js'
import { closeLiveSpeakers } from './live-speaker.js'
import { captionWindowState, closeCaptionWindow, onCaptionWindowEvent, openCaptionWindow, pushCaption } from './caption-window.js'
import { startTap, stopTap, tapState, tapSupport } from './live-tap.js'
import {
  deleteLiveHistory,
  listLiveHistory,
  LIVE_DIR,
  liveReady,
  liveToMarkdown,
  liveToSrt,
  openLiveSession,
  publicLiveSession,
  queueLiveSegment,
  readLiveHistory,
  resetLiveSessions,
  startLiveSession,
  stopLiveSession,
} from './live-caption.js'
import { draftSupport, stopDraftWorker } from './live-draft.js'
import { transcriptBadges } from './fingerprint.js'
import { isLinux, isMac, isWindows } from './platform.js'
import { listJobs, removeJob, upsertJob, getJob } from './jobs.js'
import { scan as scanSetup, plan as planSetup, install as installSetup, cancelSetup, setupJob, llamaBinary, verify as verifySetup } from './setup.js'
import { getSection, platformDefaults, updateSection } from './config.js'
import { diarizeInfo } from './diarize.js'
import { cancelTranslation, closeLocalTranslator, getTranslationState, listApiModels, publicConfig, saveConfig, setDshContext, startTranslation, stopAllTranslations, translateLine } from './translate.js'
import { ensureDshAsrReady, getDshContext, listDshModels } from './dsh.js'
import { asrApiConfig } from './asr-api.js'
import { listModels, loadModelConfig, modelsDir, modelsMoveState, modelsSummary, removeModel, saveModelConfig, setModelsDir, getWorkspaceRoot } from './models.js'
import { rememberWorkspace, trackWorkspaces } from './dsh-workspaces.js'
import { findEpisode, getProviderById, listAllEpisodes } from './providers.js'
// 设置页每次打开都会拉 /api/update；漏了这个 import 会让整页 500（v0.11.10 起就漏了）。
import { checkUpdate } from './update.js'

export const name = 'dsh-podwave'

const PKG_VERSION = (() => {
  try {
    const pkgPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'package.json')
    return JSON.parse(fs.readFileSync(pkgPath, 'utf8')).version || '0.0.0'
  } catch {
    return '0.0.0'
  }
})()

const IMPORTS_DIR = path.join(DATA_DIR, 'imports')
const BATCH_NAME = /^drop-\d{13}(?:-(?:\d+|[a-zA-Z0-9]{6}))?$/
const pendingImports = new Map()

// 浏览器传完最后一个文件后才调用 /folders。老文件的计时器不能提前释放整个批次。
function reserveImport(dir) {
  const pending = pendingImports.get(dir) || { count: 0, timer: null }
  clearTimeout(pending.timer)
  pending.count++
  pendingImports.set(dir, pending)
  return (grace = 0) => {
    if (--pending.count) return
    if (!grace) return pendingImports.delete(dir)
    pending.timer = setTimeout(() => pendingImports.delete(dir), grace)
    pending.timer.unref?.()
  }
}

function inUse(dir, real) {
  // addFolder 存的是真实路径，数据目录自身可能是联接；也要保护挂载的上层和子目录。
  return pendingImports.has(dir) || getState().folders.some((folder) =>
    containsPath(folder, real) || containsPath(real, folder) || containsPath(folder, dir) || containsPath(dir, folder))
}

function isImportedAudio(file) {
  return file.isFile() && AUDIO_EXTENSIONS.has(path.extname(file.name).toLowerCase())
}

async function importOrphans() {
  const entries = await readdir(IMPORTS_DIR, { withFileTypes: true }).catch(() => [])
  const batches = []
  let bytes = 0
  for (const entry of entries) {
    // 只清理由插件创建的平铺批次，不沿目录联接递归，也不碰用户另放的目录。
    if (!entry.isDirectory() || !BATCH_NAME.test(entry.name)) continue
    const dir = path.join(IMPORTS_DIR, entry.name)
    try {
      const real = await realpath(dir)
      if (inUse(dir, real)) continue
      const files = await readdir(dir, { withFileTypes: true })
      if (!files.every(isImportedAudio)) continue
      let size = 0
      for (const file of files) size += (await lstat(path.join(dir, file.name))).size
      bytes += size
      batches.push({ name: entry.name, path: dir, bytes: size })
    } catch { /* 无法确认状态就不清理 */ }
  }
  return { batches, bytes }
}

function loadUiSettings() {
  return getSection('ui')
}

function saveUiSettings(patch) {
  return updateSection('ui', patch)
}

const MIME = {
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.m4b': 'audio/mp4',
  '.aac': 'audio/aac',
  '.wav': 'audio/wav',
  '.flac': 'audio/flac',
  '.ogg': 'audio/ogg',
  '.oga': 'audio/ogg',
  '.opus': 'audio/ogg',
  '.weba': 'audio/webm',
  '.webm': 'audio/webm',
  '.wma': 'audio/x-ms-wma',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
}

let booted = null
let activeHost = null

// ── 文件夹监听：fs.watch 优先，2 秒防抖；不可用时退回 60 秒轮询 ──
const watchers = new Map()
let rescanTimer = null
let watchPollTimer = null

function scheduleRescan() {
  if (rescanTimer) clearTimeout(rescanTimer)
  rescanTimer = setTimeout(() => {
    rescanTimer = null
    // 大目录扫描可能超过防抖间隔；不能把新文件事件合并到已经读过该目录的扫描里。
    if (getScanState().running) return scheduleRescan()
    scanLibrary().catch((error) => console.error('[dsh-podwave] watch scan failed:', error.message))
  }, 2000)
  if (rescanTimer.unref) rescanTimer.unref()
}

function syncWatchPolling() {
  const missing = getState().folders.some((folder) => !watchers.has(folder))
  if (missing && !watchPollTimer) {
    watchPollTimer = setInterval(() => {
      refreshWatchers() // 移动盘重新接入后恢复实时监听
      if (getScanState().running) return scheduleRescan()
      scanLibrary().catch(() => {})
    }, 60000)
    watchPollTimer.unref?.()
  } else if (!missing && watchPollTimer) {
    clearInterval(watchPollTimer)
    watchPollTimer = null
  }
}

function unwatch(folder) {
  const watcher = watchers.get(folder)
  watchers.delete(folder)
  try { watcher.close() } catch { /* already closed */ }
}

export function refreshWatchers() {
  const folders = new Set(getState().folders)
  if (!folders.size) return closeWatchers()
  for (const folder of watchers.keys()) if (!folders.has(folder)) unwatch(folder)
  for (const folder of folders) {
    if (watchers.has(folder)) continue
    try {
      const watcher = fs.watch(folder, { recursive: true }, () => {
        if (watchers.get(folder) === watcher) scheduleRescan()
      })
      watcher.on('error', () => {
        if (watchers.get(folder) !== watcher) return
        unwatch(folder)
        syncWatchPolling()
      })
      watcher.unref?.()
      watchers.set(folder, watcher)
    } catch { /* fs.watch 在部分平台或网络盘不可用 */ }
  }
  syncWatchPolling()
}

export function watcherStatus() {
  return { watchers: watchers.size, polling: Boolean(watchPollTimer), rescanPending: Boolean(rescanTimer) }
}

export function closeWatchers() {
  for (const folder of watchers.keys()) unwatch(folder)
  if (watchPollTimer) { clearInterval(watchPollTimer); watchPollTimer = null }
  if (rescanTimer) { clearTimeout(rescanTimer); rescanTimer = null }
}

function rescanFolders(host) {
  // 先监听再扫描，避免扫描完成前的变动被漏掉，也不让旧实例卸载后重建监听。
  if (activeHost !== host) return
  refreshWatchers()
  scanLibrary().catch((error) => console.error('[dsh-podwave] scan failed:', error.message))
}

function boot() {
  if (!booted) {
    booted = (async () => {
      await initState()
      loadXyz()
      await sweepWorkDirs().catch(() => {})
      await migrateAllTranscripts().catch((error) => console.error('[dsh-podwave] transcript migration failed:', error.message))
    })().catch((error) => {
      booted = null
      throw error
    })
  }
  return booted
}

// 数值夹取：外观类设置都走它，免得前端拖出离谱的值（透明度 0 → 看不见，字号 300 → 撑爆屏幕）。
function clampNumber(value, min, max, fallback) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.min(max, Math.max(min, number))
}

function json(res, status, body) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(body))
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > 1024 * 1024) throw Object.assign(new Error('内容太大'), { status: 413 })
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks)
  if (!raw.length) return {}
  try {
    return JSON.parse(raw.toString('utf8'))
  } catch {
    throw Object.assign(new Error('请求不是有效的 JSON'), { status: 400 })
  }
}

// 封面这类二进制上传不走 JSON，直接收原始字节。
async function readBinary(req, limit, message = '内容太大') {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw Object.assign(new Error(message), { status: 413 })
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

// 不看 content-type，只看文件头：前端偶尔会拿错 MIME，字节是不会骗人的。
function imageExtension(buffer) {
  if (!buffer || buffer.length < 12) return ''
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'jpg'
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) return 'png'
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'webp'
  return ''
}

// DSH 0.2.2-rc.2 起路由准入由 WebServer + Connection 自动执行（route.auth 默认
// required），旧的 connection.requestRejection 已移除。保留它只给尚未升级的
// DSH 0.2.1/0.2.2 旧版本做兼容；新版本上 WebServer 已先验过准入，这里直接放行。
function legacyRequestRejection(ctx, req) {
  const connection = ctx.get('connection')
  if (typeof connection?.requestRejection !== 'function') return null
  return connection.requestRejection({ headers: req.headers })
}

async function sendFile(req, res, file, cacheControl = 'private, max-age=3600') {
  let info
  try {
    info = await stat(file)
  } catch {
    return json(res, 404, { error: '文件不存在' })
  }
  const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream'
  res.setHeader('content-type', type)
  res.setHeader('accept-ranges', 'bytes')
  res.setHeader('cache-control', cacheControl)
  res.setHeader('x-content-type-options', 'nosniff')

  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '')
  let slice
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, info.size - Number(range[2]))
    const end = range[1] && range[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1
    if (start >= info.size || start > end) {
      res.statusCode = 416
      res.setHeader('content-range', `bytes */${info.size}`)
      return res.end()
    }
    res.statusCode = 206
    res.setHeader('content-range', `bytes ${start}-${end}/${info.size}`)
    res.setHeader('content-length', end - start + 1)
    slice = { start, end }
  } else {
    res.statusCode = 200
    res.setHeader('content-length', info.size)
  }
  if (req.method === 'HEAD') return res.end()
  // 拖动进度条会取消上一个请求；移动盘也可能在 stat 后断开。两端一起释放。
  await pipeline(createReadStream(file, slice), res).catch(() => res.destroy())
}

// 桌面端页面是 dsh-app:// 自定义 scheme，媒体经它代理时可能拿不到 Range，
// 导致 audio.currentTime 赋值被忽略（拖了回起点）。这里另起一个只监听回环的
// 小 HTTP 服务专门提供音频/封面，路径带随机密钥，浏览器可用 Range 正常拖动。
function startMediaServer() {
  const secret = crypto.randomBytes(16).toString('hex')
  const server = http.createServer(async (req, res) => {
    try {
      const prefix = `/m/${secret}/`
      const url = new URL(req.url || '/', 'http://127.0.0.1')
      if (!url.pathname.startsWith(prefix)) {
        res.statusCode = 404
        return res.end()
      }
      res.setHeader('access-control-allow-origin', '*')
      const rest = url.pathname.slice(prefix.length)
      const xyzMatch = /^xyz\/([^/]+)\/(audio|cover)$/.exec(rest)
      if (xyzMatch) {
        const xyzId = 'xyz' + decodeURIComponent(xyzMatch[1])
        return xyzMatch[2] === 'cover' ? proxyCover(xyzId, req, res) : proxyStream(xyzId, req, res)
      }
      const match = /^episodes\/([^/]+)\/(audio|cover)$/.exec(rest)
      if (!match) {
        res.statusCode = 404
        return res.end()
      }
      const targetId = decodeURIComponent(match[1])
      const provider = getProviderById(targetId)
      if (provider.id === 'xyz') {
        return match[2] === 'cover'
          ? provider.streamCover(targetId, req, res)
          : provider.streamAudio(targetId, req, res)
      }
      const episode = findEpisode(targetId)
      if (!episode) {
        res.statusCode = 404
        return res.end()
      }
      if (match[2] === 'cover') {
        const cover = getCoverPath(episode.id)
        if (!cover) {
          res.statusCode = 404
          return res.end()
        }
        return sendFile(req, res, cover, 'public, max-age=86400')
      }
      if (!episode.file) {
        res.statusCode = 404
        return res.end()
      }
      return sendFile(req, res, episode.file, 'no-store')
    } catch (error) {
      res.statusCode = 500
      res.end()
    }
  })
  const ready = new Promise((resolve) => {
    server.on('error', (error) => {
      console.error('[podwave-media]', error.message)
      resolve('') // 监听失败时仍可使用宿主同源媒体接口，不挂住健康检查。
    })
    server.listen(0, '127.0.0.1', () => {
      resolve(`http://127.0.0.1:${server.address().port}/m/${secret}`)
    })
  })
  server.unref()
  return { ready, close: () => ready.then(() => server.close()) }
}

function safeName(name) {
  return String(name || 'audio')
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_')
    .replace(/^\.+/, '_')
    .replace(/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?=\.|$)/i, '_$1')
}

async function openExternal(target) {
  // 直接交给系统，含空格的路径和含 & 的链接都只传一个参数，不经过 cmd。
  const command = isWindows ? 'explorer.exe' : isMac ? 'open' : 'xdg-open'
  const child = spawn(command, [target], { detached: true, stdio: 'ignore', windowsHide: true })
  await once(child, 'spawn') // ENOENT 等异步错误交还给对应路由
  child.unref()
}

function pickFolderDialog() {
  const preset = process.env.PODWAVE_PICK_FOLDER
  if (preset) return Promise.resolve({ path: preset })
  let command
  let args
  if (isMac) {
    command = 'osascript'
    args = ['-e', 'POSIX path of (choose folder with prompt "选择存放播客的文件夹")']
  } else if (isWindows) {
    command = 'powershell.exe'
    args = [
      '-NoProfile',
      '-STA',
      '-Command',
      [
        '[Console]::OutputEncoding = [System.Text.Encoding]::UTF8',
        'Add-Type -AssemblyName System.Windows.Forms',
        '$dialog = New-Object System.Windows.Forms.FolderBrowserDialog',
        "$dialog.Description = '选择存放播客的文件夹'",
        "if ($dialog.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { Write-Output $dialog.SelectedPath }",
      ].join('; '),
    ]
  } else if (isLinux) {
    command = 'zenity'
    args = ['--file-selection', '--directory', '--title=选择存放播客的文件夹']
  } else {
    return Promise.resolve({ error: '当前系统没有可用的文件夹选择器，请手动输入路径' })
  }
  return new Promise((resolve) => {
    execFile(command, args, { timeout: 180000, windowsHide: true }, (error, stdout) => {
      if (error) {
        const message = String(error.stderr || error.message || '')
        if (/canceled|cancelled|-128|exit code 1/i.test(message)) return resolve({ canceled: true })
        if (error.code === 'ENOENT') return resolve({ error: '找不到系统选择器，请手动输入路径' })
        return resolve({ error: `打开系统选择器失败：${message.trim().slice(0, 240)}` })
      }
      const picked = String(stdout || '').trim()
      resolve(picked ? { path: picked } : { canceled: true })
    })
  })
}

async function addFolderByPath(rawPath) {
  const folder = await addFolder(rawPath, { expanded: true })
  if (getState().folders.includes(folder)) return false
  addFolderState(folder)
  return true
}

async function resolveMountedFolder(rawPath) {
  const folders = getState().folders || []
  const input = typeof rawPath === 'string' ? rawPath.trim() : ''
  if (!input) return ''
  if (folders.includes(input)) return input
  const expanded = expandHome(input)
  if (folders.includes(expanded)) return expanded
  try {
    const real = await realpath(expanded)
    if (folders.includes(real)) return real
  } catch {
    /* 目录可能已从硬盘删除，按展开路径兜底 */
  }
  return expanded
}

async function startXyzDownloadAndTranscribe(id, { force = false, resume = false, realtime = false } = {}) {
  const item = getXyzItem(id)
  if (!item) throw new Error('单集不存在')
  if (!force && !resume) {
    const existing = await readTranscript(id)
    if (existing && !existing.partial) return { status: 'done', lines: existing.lines.length }
  }
  const key = `download:${id}`
  upsertJob({ key, type: 'download', episodeId: id, status: 'running', stage: 'downloading', progress: 0, startedAt: Date.now() })
  try {
    const file = await ensureEpisodeAudio(item.eid, {
      onProgress: (progress) => upsertJob({ key, progress: progress ?? 0 }),
    })
    if (getJob(key)?.status === 'cancelled') return
    upsertJob({ key, stage: 'transcribing', progress: 99 })
    await startTranscription({ id, eid: item.eid, file, title: item.title, duration: item.duration }, { force, resume, realtime })
    upsertJob({ key, status: 'done', stage: 'done', progress: 100 })
  } catch (error) {
    upsertJob({ key, status: 'error', error: error.message })
  }
}

function annotateXyzEpisodes(list) {
  const items = Array.isArray(list) ? list : []
  if (!items.length) return items
  const badges = transcriptBadges(items.map((ep) => ({ id: `xyz${ep.eid}`, eid: ep.eid, title: ep.title, duration: ep.duration })))
  return items.map((ep) => {
    const badge = badges.get(`xyz${ep.eid}`)
    return {
      ...ep,
      hasTranscript: Boolean(badge?.hasTranscript),
      hasTranslation: Boolean(badge?.hasTranslation),
      translations: badge?.translations || [],
    }
  })
}

// 旧页面的迟到请求不能写入或结束下一次实时字幕。未指定 id 的查询仍可用于恢复。
function currentLiveSession(id) {
  const session = openLiveSession()
  return id == null || id === session?.id ? session : null
}

async function route(ctx, req, res, host) {
  const url = new URL(req.url || '/', 'http://local')
  const routePath = url.pathname.replace(/^\/podwave\/?/, '')
  const method = req.method || 'GET'

  if (routePath === 'api/setup') {
    return json(res, 200, { ...scanSetup(), version: PKG_VERSION, job: setupJob() })
  }
  if (routePath === 'api/setup/plan' && method === 'GET') {
    const source = url.searchParams.get('source') || 'auto'
    const mode = url.searchParams.get('mode') === 'local' ? 'local' : 'basic'
    return json(res, 200, planSetup({ source, mode }))
  }

  if (routePath === 'api/setup/verify' && method === 'GET') {
    return json(res, 200, await verifySetup())
  }

  if (routePath === 'api/setup/diagnose' && method === 'GET') {
    const { detectPlatform, recommendEngine, ffmpegPath, ffprobePath, venvPython } = await import('./platform.js')
    const platform = detectPlatform()
    let components = null
    try {
      components = (await scanSetup()).components
    } catch (error) {
      components = [{ id: 'scan', label: 'scan', ready: false, detail: String(error.message || error) }]
    }
    return json(res, 200, {
      ok: true,
      generatedAt: new Date().toISOString(),
      version: PKG_VERSION,
      platform,
      engine: recommendEngine(platform),
      paths: {
        data: DATA_DIR,
        ffmpeg: ffmpegPath(),
        ffprobe: ffprobePath(),
        python: venvPython(),
        llama: llamaBinary(platform),
      },
      components,
      setup: setupJob(),
    })
  }

  if (routePath === 'api/setup/install' && method === 'POST') {
    const body = await readJson(req)
    if (setupJob()?.running) return json(res, 409, { error: '安装已在进行中' })
    // basic：只装 ffmpeg，配合云端 API 用；local：额外装 python 运行时 + 本地模型。
    installSetup({ source: body?.source || 'auto', mode: body?.mode === 'local' ? 'local' : 'basic' }).catch(() => {})
    return json(res, 200, { started: true })
  }
  if (routePath === 'api/setup/cancel' && method === 'POST') {
    return json(res, 200, { cancelled: cancelSetup() })
  }
  if (method === 'GET' && routePath === 'api/update') {
    const url = new URL(req.url || '/', 'http://127.0.0.1')
    return json(res, 200, await checkUpdate({ force: url.searchParams.get('force') === '1' }))
  }
  if ((method === 'GET' || method === 'HEAD') && routePath === 'api/health') {
    const mediaBase = await host.ready
    return json(res, 200, { ok: true, app: 'podwave', version: PKG_VERSION, mediaBase, transcribe: runtimeInfo(), diarize: diarizeInfo(), translate: publicConfig() })
  }
  if (method === 'GET' && routePath === 'api/dsh/models') {
    await ensureDshAsrReady({ force: url.searchParams.get('force') === '1' })
    const catalog = await listDshModels({ force: url.searchParams.get('force') === '1' })
    const asr = asrApiConfig()
    return json(res, 200, { ...catalog, asr: { channels: asr.channels, active: asr.activeChannel } })
  }
  if (method === 'POST' && routePath === 'api/preset') {
    const body = await readJson(req)
    const preset = String(body?.preset || '').trim()
    if (!['cloud', 'offline', 'hybrid'].includes(preset)) {
      return json(res, 400, { error: '不支持的配置方案，可选 cloud / offline / hybrid' })
    }
    const asrProviderNext = preset === 'cloud' ? 'api' : 'local'
    const translateProviderNext = preset === 'offline' ? 'local' : 'dsh'
    updateSection('transcribe', { provider: asrProviderNext })
    saveConfig({ provider: translateProviderNext, autoAfterTranscribe: true })
    // 切到本地相关方案时，如果当前选中的模型不可用，自动挑一个已就绪的推荐本地模型。
    if (asrProviderNext === 'local' || translateProviderNext === 'local') {
      const currentModels = loadModelConfig()
      const installed = listModels().filter((m) => m.ready)
      const defaults = platformDefaults().models || {}
      const patch = {}
      if (asrProviderNext === 'local') {
        const readyAsr = installed.filter((m) => m.kind === 'asr')
        if (readyAsr.length && !readyAsr.some((m) => m.name === currentModels.asrModel)) {
          patch.asrModel = readyAsr.find((m) => m.name === defaults.asrModel)?.name || readyAsr[0].name
        }
      }
      if (translateProviderNext === 'local') {
        const readyTr = installed.filter((m) => m.kind === 'translate')
        if (readyTr.length && !readyTr.some((m) => m.name === currentModels.translateModel)) {
          patch.translateModel = readyTr.find((m) => m.name === defaults.translateModel)?.name || readyTr[0].name
        }
      }
      if (Object.keys(patch).length) saveModelConfig(patch)
    }
    await ensureDshAsrReady()
    const section = getSection('transcribe') || {}
    return json(res, 200, {
      preset,
      transcribe: { ...section, runtime: runtimeInfo() },
      translate: publicConfig(),
      models: { config: loadModelConfig(), models: listModels(), storage: modelsSummary() },
    })
  }
  if (method === 'GET' && routePath === 'api/state') {
    const state = getState()
    return json(res, 200, {
      folders: state.folders,
      folderNames: state.folderNames || {},
      folderTags: state.folderTags || [],
      folderTagMap: state.folderTagMap || {},
      folderColors: state.folderColors || {},
      settings: state.settings,
    })
  }
  if (method === 'GET' && routePath === 'api/episodes') {
    const state = getState()
    const favorites = new Set(state.favorites || [])
    const hidden = new Set(state.hidden || [])
    const visible = listAllEpisodes().filter((episode) => !hidden.has(episode.id))
    const badges = transcriptBadges(visible)
    // 每个本地单集归属到哪个「已添加的文件夹」：按路径前缀匹配，取最长的那个，
    // 这样嵌套添加（例如 Downloads 与 Downloads/播客）时算在最具体的文件夹下。
    const roots = [...(state.folders || [])].sort((a, b) => b.length - a.length)
    const rootOf = new Map()
    for (const { id, file } of getEpisodePaths()) {
      const root = roots.find(folder => containsPath(folder, file))
      if (root) rootOf.set(id, root)
    }
    return json(res, 200, {
      items: visible
        .map((episode) => {
          const badge = badges.get(episode.id)
          return {
            ...episode,
            hasTranscript: Boolean(badge?.hasTranscript),
            hasTranslation: Boolean(badge?.hasTranslation),
            translations: badge?.translations || [],
            partialTranscript: Boolean(badge?.partial),
            favorite: favorites.has(episode.id),
            root: rootOf.get(episode.id) || episode.root || null,
          }
        })
        .sort((a, b) => (b.mtime || 0) - (a.mtime || 0)),
      folders: state.folders,
      folderNames: state.folderNames || {},
      folderTags: state.folderTags || [],
      folderTagMap: state.folderTagMap || {},
      folderColors: state.folderColors || {},
      progress: state.progress,
      scan: getScanState(),
    })
  }
  if (method === 'GET' && routePath === 'api/xyz/status') {
    return json(res, 200, xyzStatus())
  }
  if (method === 'POST' && routePath === 'api/xyz/open-web') {
    let url = 'https://www.xiaoyuzhoufm.com'
    const body = await readJson(req)
    if (body?.url) {
      let parsed
      try {
        parsed = new URL(String(body.url))
      } catch {
        return json(res, 400, { error: '链接格式不对' })
      }
      if (parsed.protocol !== 'https:' || !['www.xiaoyuzhoufm.com', 'xiaoyuzhoufm.com'].includes(parsed.hostname)) {
        return json(res, 400, { error: '只支持打开小宇宙链接' })
      }
      url = parsed.toString()
    }
    try {
      await openExternal(url)
    } catch {
      return json(res, 500, { error: '无法打开浏览器' })
    }
    return json(res, 200, { ok: true })
  }
  if (method === 'POST' && routePath === 'api/xyz/auth/send-code') {
    const body = await readJson(req)
    if (!body?.phone) return json(res, 400, { error: '缺少手机号' })
    return json(res, 200, await sendCode(String(body.phone).trim(), body.areaCode || '+86'))
  }
  if (method === 'POST' && routePath === 'api/xyz/auth/login') {
    const body = await readJson(req)
    if (!body?.phone || !body?.code) return json(res, 400, { error: '缺少手机号或验证码' })
    return json(res, 200, await loginWithSms(String(body.phone).trim(), String(body.code).trim(), body.areaCode || '+86'))
  }
  if (method === 'POST' && routePath === 'api/xyz/auth/token') {
    const body = await readJson(req)
    if (!body?.refreshToken) return json(res, 400, { error: '缺少 refresh token' })
    return json(res, 200, await loginWithRefreshToken(body.refreshToken, body.deviceId || ''))
  }
  if (method === 'GET' && routePath === 'api/xyz/local-app') {
    return json(res, 200, localAppStatus())
  }
  if (method === 'POST' && routePath === 'api/xyz/auth/from-app') {
    try {
      return json(res, 200, await loginFromLocalApp())
    } catch (error) {
      // 「这台机器上没有小宇宙 App / 登录已失效」是环境与凭据问题，不是服务器故障：
      // 用 400 让前端能直接展示原因，而不是当成 500 崩掉。
      if (!error.status) error.status = 400
      throw error
    }
  }
  if (method === 'POST' && routePath === 'api/xyz/auth/logout') {
    return json(res, 200, logout())
  }
  if (method === 'GET' && routePath === 'api/xyz/subscriptions') {
    const url = new URL(req.url || '/', 'http://127.0.0.1')
    const refresh = url.searchParams.get('refresh') === '1'
    return json(res, 200, { items: await getSubscriptions({ refresh }) })
  }
  const xyzEpisodesMatch = /^api\/xyz\/podcast\/([^/]+)\/episodes$/.exec(routePath)
  if (xyzEpisodesMatch && method === 'GET') {
    const url = new URL(req.url || '/', 'http://127.0.0.1')
    const limit = Number(url.searchParams.get('limit') || 30)
    const loadMoreKeyRaw = url.searchParams.get('loadMoreKey')
    let loadMoreKey = null
    if (loadMoreKeyRaw) { try { loadMoreKey = JSON.parse(loadMoreKeyRaw) } catch { loadMoreKey = null } }
    const data = await getPodcastEpisodes(decodeURIComponent(xyzEpisodesMatch[1]), { limit, loadMoreKey })
    return json(res, 200, { ...data, items: annotateXyzEpisodes(data?.items) })
  }
  const xyzPlayMatch = /^api\/xyz\/episodes\/([^/]+)\/play$/.exec(routePath)
  if (xyzPlayMatch && method === 'POST') {
    return json(res, 200, { item: await playEpisode(decodeURIComponent(xyzPlayMatch[1])) })
  }
  if (method === 'GET' && routePath === 'api/xyz/public/podcast') {
    const url = new URL(req.url || '/', 'http://127.0.0.1')
    const data = await getPublicPodcast(url.searchParams.get('url') || url.searchParams.get('pid') || '')
    return json(res, 200, { podcast: data ? { ...data, episodes: annotateXyzEpisodes(data.episodes) } : data })
  }
  if (method === 'GET' && routePath === 'api/xyz/public/episode') {
    const url = new URL(req.url || '/', 'http://127.0.0.1')
    const data = await getPublicEpisode(url.searchParams.get('url') || '')
    const ep = data?.episode ? annotateXyzEpisodes([data.episode])[0] : data?.episode
    return json(res, 200, { ...data, episode: ep })
  }
  if (method === 'POST' && routePath === 'api/xyz/public/play') {
    const body = await readJson(req)
    return json(res, 200, { item: playPublicEpisode(body?.pid, body?.eid) })
  }
  if (routePath === 'api/xyz/cache') {
    if (method === 'GET') return json(res, 200, await xyzCacheStats())
    if (method === 'DELETE') {
      const cleared = await clearXyzCache()
      return json(res, 200, { ok: true, ...cleared, ...(await xyzCacheStats()) })
    }
  }
  if (method === 'POST' && routePath === 'api/xyz/cache/clear') {
    const cleared = await clearXyzCache()
    return json(res, 200, { ok: true, ...cleared, ...(await xyzCacheStats()) })
  }
  if (method === 'POST' && routePath === 'api/live/open-privacy') {
    if (process.platform !== 'darwin') return json(res, 400, { ok: false, error: '仅支持 macOS' })
    try {
      await openExternal('x-apple.systempreferences:com.apple.preference.security?Privacy_AudioCapture')
      return json(res, 200, { ok: true })
    } catch {
      return json(res, 500, { ok: false, error: '无法打开系统设置' })
    }
  }
  if (method === 'POST' && routePath === 'api/scan') {
    rescanFolders(host)
    return json(res, 200, { scan: getScanState() })
  }

  if (routePath === 'api/pick-folder') {
    if (method !== 'POST') return json(res, 405, { error: 'Method not allowed' })
    const result = await pickFolderDialog()
    if (result.error) return json(res, 500, { error: result.error })
    return json(res, 200, result)
  }

  if (routePath === 'api/import/upload') {
    if (method !== 'POST') return json(res, 405, { error: 'Method not allowed' })
    const name = safeName(url.searchParams.get('name'))
    if (!AUDIO_EXTENSIONS.has(path.extname(name).toLowerCase())) return json(res, 400, { error: '不支持的音频格式' })
    const batch = url.searchParams.get('batch') || `drop-${Date.now()}`
    if (!BATCH_NAME.test(batch)) return json(res, 400, { error: '导入批次无效' })
    const dir = path.join(IMPORTS_DIR, batch)
    const release = reserveImport(dir)
    try {
      await mkdir(dir, { recursive: true })
      if (!(await lstat(dir)).isDirectory()) return json(res, 400, { error: '导入目录无效' })
      let file = path.join(dir, name)
      let counter = 1
      while (fs.existsSync(file)) file = path.join(dir, `${counter++}-${name}`)
      await pipeline(req, createWriteStream(file, { flags: 'wx' }))
      const size = (await stat(file)).size
      return json(res, 200, { folder: dir, file, size })
    } finally {
      release(60000)
    }
  }

  if (routePath === 'api/import/paths') {
    if (method !== 'POST') return json(res, 405, { error: 'Method not allowed' })
    const body = await readJson(req)
    const inputs = Array.isArray(body?.paths) ? body.paths : []
    const mode = (getSection('import') || {}).mode === 'reference' ? 'reference' : 'copy'
    const library = getEpisodePaths()
    const existing = new Set(library.map((episode) => episode.file))
    const signatures = new Set(library.map((episode) => `${path.basename(episode.file)}:${episode.size || 0}`))
    const skipped = []
    let added = 0
    let copied = 0
    for (const input of inputs) {
      const target = typeof input === 'string' ? expandHome(input) : ''
      if (!target) {
        skipped.push({ path: String(input || ''), reason: 'invalid-path' })
        continue
      }
      let info
      try {
        info = await stat(target)
      } catch {
        skipped.push({ path: target, reason: 'not-found' })
        continue
      }
      try {
        if (info.isDirectory()) {
          if (await addFolderByPath(target)) added++
          else skipped.push({ path: target, reason: 'duplicate' })
          continue
        }
        if (!info.isFile() || !AUDIO_EXTENSIONS.has(path.extname(target).toLowerCase())) {
          skipped.push({ path: target, reason: 'unsupported' })
          continue
        }
        const resolved = await realpath(target).catch(() => target)
        if (existing.has(resolved) || signatures.has(`${path.basename(target)}:${info.size || 0}`)) {
          skipped.push({ path: target, reason: 'duplicate' })
          continue
        }
        if (mode === 'reference') {
          await addFolderByPath(path.dirname(target))
          added++
        } else {
          await mkdir(IMPORTS_DIR, { recursive: true })
          const dir = await mkdtemp(path.join(IMPORTS_DIR, `drop-${Date.now()}-`))
          const release = reserveImport(dir)
          try {
            await copyFile(target, path.join(dir, path.basename(target)))
            await addFolderByPath(dir)
            copied++
          } finally { release() }
        }
        existing.add(resolved)
        signatures.add(`${path.basename(target)}:${info.size || 0}`)
      } catch (error) {
        skipped.push({ path: target, reason: error.status === 409 ? 'overlap' : error.message })
      }
    }
    if (added || copied) rescanFolders(host)
    return json(res, 200, { added: added + copied, copied, skipped, mode, folders: getState().folders })
  }

  const favoriteMatch = /^api\/episodes\/([^/]+)\/favorite$/.exec(routePath)
  if (favoriteMatch) {
    if (method !== 'PUT') return json(res, 405, { error: 'Method not allowed' })
    const id = decodeURIComponent(favoriteMatch[1])
    const body = await readJson(req)
    const favorite = Boolean(body?.favorite)
    const favorites = new Set(getState().favorites || [])
    if (favorite) favorites.add(id)
    else favorites.delete(id)
    updateState({ favorites: [...favorites] })
    return json(res, 200, { id, favorite })
  }

  const hideMatch = /^api\/episodes\/([^/]+)$/.exec(routePath)
  if (hideMatch) {
    if (method !== 'DELETE') return json(res, 405, { error: 'Method not allowed' })
    const id = decodeURIComponent(hideMatch[1])
    const purge = url.searchParams.get('purge') === '1'
    const hidden = new Set(getState().hidden || [])
    hidden.add(id)
    // 默认只从播放列表移除，不销毁辛苦转写/翻译的字幕和封面；显式传 ?purge=1 才清理。
    if (purge) {
      await deleteTranscript(id).catch(() => {})
      for (const ext of ['jpg', 'png', 'webp']) await rm(path.join(COVERS_DIR, `${id}.${ext}`), { force: true }).catch(() => {})
    }
    const favorites = new Set(getState().favorites || [])
    favorites.delete(id)
    const progress = { ...(getState().progress || {}) }
    delete progress[id]
    updateState({ hidden: [...hidden], favorites: [...favorites], progress })
    return json(res, 200, { id, hidden: true, purged: purge })
  }

  if (routePath === 'api/search' && method === 'GET') {
    const query = String(new URL(req.url, 'http://127.0.0.1').searchParams.get('q') || '').trim()
    if (query.length < 2) return json(res, 200, { items: [], total: 0 })
    const needle = query.toLowerCase()
    const titles = new Map(listAllEpisodes().map((episode) => [episode.id, episode]))
    const items = []
    const names = await readdir(TRANSCRIPTS_DIR).catch(() => [])
    for (const name of names) {
      if (name.startsWith('.') || !name.endsWith('.json') || items.length >= 80) continue
      const id = name.slice(0, -5)
      const transcript = await readTranscript(id).catch(() => null)
      if (!transcript) continue
      for (const line of transcript.lines || []) {
        if (items.length >= 80) break
        const trValues = Object.values(line.translations || {}).map((v) => String(v || '')).join(' ')
        const matched = String(line.text || '').toLowerCase().includes(needle) || trValues.toLowerCase().includes(needle)
        if (!matched) continue
        const episode = titles.get(id)
        items.push({
          episodeId: id,
          lineId: line.id,
          start: line.start,
          end: line.end,
          text: line.text,
          translation: line.translations?.zh || line.translations?.en || '',
          title: episode?.title || transcript.title || '',
          episodeTitle: episode?.title || transcript.title || '',
        })
      }
    }
    return json(res, 200, { items, total: items.length })
  }

  if (routePath === 'api/import/settings') {
    if (method === 'GET') {
      const config = getSection('import') || {}
      const { batches, bytes } = await importOrphans()
      return json(res, 200, { mode: config.mode === 'reference' ? 'reference' : 'copy', orphans: batches.length, orphanBytes: bytes })
    }
    if (method === 'PUT') {
      const body = await readJson(req)
      const mode = body?.mode === 'reference' ? 'reference' : 'copy'
      const next = updateSection('import', { mode })
      return json(res, 200, { mode: next.mode })
    }
    return json(res, 405, { error: 'Method not allowed' })
  }

  if (routePath === 'api/imports/orphans') {
    if (method === 'GET') return json(res, 200, await importOrphans())
    if (method === 'DELETE') {
      const { batches } = await importOrphans()
      let removed = 0
      for (const batch of batches) {
        // 再检查一次，只删平铺音频。扫描后新出现的目录、文档或联接不能被递归删除。
        if (!(await lstat(batch.path)).isDirectory()) continue
        const files = await readdir(batch.path, { withFileTypes: true })
        if (!files.every(isImportedAudio)) continue
        const real = await realpath(batch.path).catch(() => null)
        if (!real || inUse(batch.path, real)) continue
        for (const file of files) await unlink(path.join(batch.path, file.name))
        await rmdir(batch.path)
        removed++
      }
      return json(res, 200, { removed })
    }
    return json(res, 405, { error: 'Method not allowed' })
  }

  if (routePath === 'api/folders/suggestions' && method === 'GET') {
    const state = getState()
    const folders = state.folders || []
    const folderNames = state.folderNames || {}
    const sortedRoots = [...folders].sort((a, b) => b.length - a.length)
    const counts = new Map(folders.map((f) => [f, 0]))
    for (const { id, file } of getEpisodePaths()) {
      const root = sortedRoots.find(folder => containsPath(folder, file)) || getEpisode(id)?.root
      if (root) counts.set(root, (counts.get(root) || 0) + 1)
    }
    const suggestions = await suggestFolders()
    return json(res, 200, {
      suggestions,
      folders: folders.map((folder) => ({
        path: folder,
        displayPath: displayPath(folder),
        name: folderNames[folder] || path.basename(folder) || folder,
        customName: folderNames[folder] || '',
        count: counts.get(folder) || 0,
      })),
    })
  }

  if (routePath === 'api/folders/preview' && method === 'POST') {
    const body = await readJson(req)
    return json(res, 200, await inspectFolderCandidate(body?.path || ''))
  }

  if (routePath === 'api/folders') {
    if (method === 'POST') {
      const body = await readJson(req)
      const folder = await addFolder(body?.path)
      addFolderState(folder)
      rescanFolders(host)
      const state = getState()
      return json(res, 200, {
        folder,
        folders: state.folders,
        folderNames: state.folderNames || {},
        folderTags: state.folderTags || [],
        folderTagMap: state.folderTagMap || {},
        folderColors: state.folderColors || {},
      })
    }
    if (method === 'PATCH') {
      const body = await readJson(req)
      const folders = getState().folders || []
      const target = await resolveMountedFolder(body?.path)
      if (!target) return json(res, 400, { error: '缺少文件夹路径' })
      if (!folders.includes(target)) return json(res, 404, { error: '文件夹不在列表中' })
      const hasName = typeof body?.name === 'string'
      const hasTagId = Boolean(body && Object.prototype.hasOwnProperty.call(body, 'tagId'))
      const hasColor = Boolean(body && Object.prototype.hasOwnProperty.call(body, 'color'))
      if (!hasName && !hasTagId && !hasColor) return json(res, 400, { error: '没有可更新的文件夹属性' })
      let tagId = getState().folderTagMap?.[target] || ''
      if (hasTagId) {
        if (body.tagId !== null && body.tagId !== undefined && typeof body.tagId !== 'string') {
          return json(res, 400, { error: '标签参数格式不对' })
        }
        try {
          tagId = setFolderTagState(target, body.tagId || '')
        } catch (error) {
          return json(res, 404, { error: error.message })
        }
      }
      let color = getState().folderColors?.[target] || ''
      if (hasColor) {
        if (body.color !== null && body.color !== undefined && typeof body.color !== 'string') {
          return json(res, 400, { error: '颜色参数格式不对' })
        }
        try {
          color = setFolderColorState(target, body.color || '')
        } catch (error) {
          return json(res, 400, { error: error.message })
        }
      }
      const name = hasName ? setFolderNameState(target, body.name) : (getState().folderNames?.[target] || '')
      const state = getState()
      return json(res, 200, {
        path: target,
        name,
        tagId,
        color,
        folderNames: state.folderNames || {},
        folderTagMap: state.folderTagMap || {},
        folderColors: state.folderColors || {},
      })
    }
    if (method === 'DELETE') {
      const body = await readJson(req)
      const input = body?.path || url.searchParams.get('path')
      const folders = getState().folders || []
      const target = await resolveMountedFolder(input)
      if (!target) return json(res, 400, { error: '缺少文件夹路径' })
      const next = folders.filter((folder) => folder !== target)
      if (next.length === folders.length) return json(res, 404, { error: '文件夹不在列表中' })
      const removed = forgetEpisodesUnder(target)
      removeProgressFor((id) => removed.has(id))
      removeFolderState(target)
      rescanFolders(host)
      const state = getState()
      return json(res, 200, {
        folders: next,
        folderNames: state.folderNames || {},
        folderTags: state.folderTags || [],
        folderTagMap: state.folderTagMap || {},
        folderColors: state.folderColors || {},
      })
    }
    return json(res, 405, { error: '不支持的方法' })
  }

  if (routePath === 'api/folders/order' && method === 'PUT') {
    const body = await readJson(req)
    const folders = getState().folders || []
    let moveTarget = ''
    let hasMoveTag = false
    let moveTagId = ''
    if (body?.move?.path) {
      moveTarget = await resolveMountedFolder(body.move.path)
      if (!moveTarget || !folders.includes(moveTarget)) return json(res, 404, { error: '文件夹不在列表中' })
      hasMoveTag = Object.prototype.hasOwnProperty.call(body.move, 'tagId')
      if (hasMoveTag) {
        if (body.move.tagId !== null && body.move.tagId !== undefined && typeof body.move.tagId !== 'string') {
          return json(res, 400, { error: '标签参数格式不对' })
        }
        moveTagId = String(body.move.tagId || '').trim()
        if (moveTagId && !(getState().folderTags || []).some((tag) => tag.id === moveTagId)) {
          return json(res, 404, { error: '标签不存在' })
        }
      }
    }
    if (Array.isArray(body?.folders)) {
      const resolved = []
      for (const entry of body.folders) {
        if (typeof entry !== 'string') continue
        resolved.push(folders.includes(entry) ? entry : await resolveMountedFolder(entry))
      }
      reorderFoldersState(resolved)
    }
    if (moveTarget && hasMoveTag) {
      setFolderTagState(moveTarget, moveTagId)
    }
    const state = getState()
    return json(res, 200, {
      folders: state.folders,
      folderNames: state.folderNames || {},
      folderTags: state.folderTags || [],
      folderTagMap: state.folderTagMap || {},
      folderColors: state.folderColors || {},
    })
  }

  if (routePath === 'api/folder-tags') {
    if (method === 'GET') {
      const state = getState()
      return json(res, 200, {
        folderTags: state.folderTags || [],
        folderTagMap: state.folderTagMap || {},
        colors: TAG_COLOR_IDS,
      })
    }
    if (method === 'POST') {
      const body = await readJson(req)
      const name = typeof body?.name === 'string' ? body.name.trim() : ''
      if (!name) return json(res, 400, { error: '请输入标签名称' })
      if (body?.color !== undefined && !TAG_COLOR_IDS.includes(body.color)) {
        return json(res, 400, { error: '不支持的标签颜色' })
      }
      const tag = createFolderTagState({ name, color: body?.color || 'teal' })
      const state = getState()
      return json(res, 200, { tag, folderTags: state.folderTags || [], folderTagMap: state.folderTagMap || {} })
    }
    return json(res, 405, { error: '不支持的方法' })
  }

  const folderTagMatch = /^api\/folder-tags\/([^/]+)$/.exec(routePath)
  if (folderTagMatch) {
    const tagId = decodeURIComponent(folderTagMatch[1])
    if (method === 'PATCH') {
      const body = await readJson(req)
      try {
        const tag = updateFolderTagState(tagId, body || {})
        if (!tag) return json(res, 404, { error: '标签不存在' })
        const state = getState()
        return json(res, 200, { tag, folderTags: state.folderTags || [], folderTagMap: state.folderTagMap || {} })
      } catch (error) {
        return json(res, 400, { error: error.message })
      }
    }
    if (method === 'DELETE') {
      const removed = deleteFolderTagState(tagId)
      if (!removed) return json(res, 404, { error: '标签不存在' })
      const state = getState()
      return json(res, 200, { ok: true, folderTags: state.folderTags || [], folderTagMap: state.folderTagMap || {} })
    }
    return json(res, 405, { error: '不支持的方法' })
  }

  const coverMatch = /^api\/episodes\/([^/]+)\/cover$/.exec(routePath)
  if (coverMatch && (method === 'GET' || method === 'HEAD')) {
    const coverId = decodeURIComponent(coverMatch[1])
    // 自己换过的封面优先：在线单集也能被本地图盖掉。
    const local = getCoverPath(coverId)
    if (local) {
      res.setHeader('cache-control', 'public, max-age=86400')
      return sendFile(req, res, local, 'public, max-age=86400')
    }
    const provider = getProviderById(coverId)
    if (provider.id === 'xyz') return provider.streamCover(coverId, req, res)
    const episode = findEpisode(coverId)
    const cover = episode ? provider.getCoverPath(episode.id) : null
    if (!cover) return json(res, 404, { error: '没有封面' })
    res.setHeader('cache-control', 'public, max-age=86400')
    return sendFile(req, res, cover, 'public, max-age=86400')
  }

  if (coverMatch && (method === 'POST' || method === 'PUT')) {
    const coverId = decodeURIComponent(coverMatch[1])
    if (!findEpisode(coverId) && !isXyzId(coverId)) return json(res, 404, { error: '单集不存在' })
    const raw = await readBinary(req, 8 * 1024 * 1024, '图片太大（最大 8 MB）')
    const ext = imageExtension(raw)
    if (!ext) return json(res, 400, { error: '只支持 JPG / PNG / WebP 图片' })
    await mkdir(COVERS_DIR, { recursive: true })
    // 同一集只留一张：换了格式就把旧的删掉。
    for (const other of ['jpg', 'png', 'webp']) {
      if (other === ext) continue
      await rm(path.join(COVERS_DIR, `${coverId}.${other}`), { force: true }).catch(() => {})
    }
    const file = path.join(COVERS_DIR, `${coverId}.${ext}`)
    await writeFile(file, raw)
    forgetEpisode(coverId)
    const info = await stat(file)
    setEpisodeCover(coverId, { hasCover: true, coverAt: info.mtimeMs })
    return json(res, 200, { ok: true, ext, hasCover: true, coverAt: info.mtimeMs })
  }

  if (coverMatch && method === 'DELETE') {
    const coverId = decodeURIComponent(coverMatch[1])
    const removed = []
    for (const ext of ['jpg', 'png', 'webp']) {
      const file = path.join(COVERS_DIR, `${coverId}.${ext}`)
      if (!fs.existsSync(file)) continue
      await rm(file, { force: true }).catch(() => {})
      removed.push(ext)
    }
    forgetEpisode(coverId)
    setEpisodeCover(coverId, { hasCover: false, coverAt: 0 })
    // 删掉自定义封面后重新扫一遍：音频里内嵌的图会被重新导出 —— 那才是「默认封面」。
    scanLibrary().catch((error) => console.error('[dsh-podwave] rescan after cover reset failed:', error.message))
    return json(res, 200, { ok: true, removed })
  }

  const audioMatch = /^api\/episodes\/([^/]+)\/audio$/.exec(routePath)
  if (audioMatch && (method === 'GET' || method === 'HEAD')) {
    const audioId = decodeURIComponent(audioMatch[1])
    const provider = getProviderById(audioId)
    if (provider.id === 'xyz') return provider.streamAudio(audioId, req, res)
    const episode = findEpisode(audioId)
    if (!episode) return json(res, 404, { error: '单集不存在' })
    try {
      await stat(episode.file)
    } catch {
      return json(res, 410, { error: '文件已不存在' })
    }
    return sendFile(req, res, episode.file, 'no-store')
  }

  const transcriptMatch = /^api\/episodes\/([^/]+)\/transcript$/.exec(routePath)
  if (transcriptMatch) {
    const id = decodeURIComponent(transcriptMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    if (method === 'GET') {
      const state = await getTranscriptionState(id)
      if (isXyzId(id) && (state.status === 'none' || state.status === 'error')) {
        const dl = getJob(`download:${id}`)
        if (dl && (dl.status === 'queued' || dl.status === 'running')) {
          return json(res, 200, { status: 'queued', stage: 'downloading', progress: dl.progress || 0, elapsedMs: 0 })
        }
        if (dl && dl.status === 'error') return json(res, 200, { status: 'error', error: dl.error || '下载失败' })
      }
      return json(res, 200, state)
    }
    if (method === 'DELETE') {
      const ok = await deleteTranscript(id)
      return ok ? json(res, 200, { ok: true }) : json(res, 409, { error: '正在转写，完成后再试' })
    }
  }

  const transcribeMatch = /^api\/episodes\/([^/]+)\/transcribe$/.exec(routePath)
  if (transcribeMatch && method === 'POST') {
    const transcribeId = decodeURIComponent(transcribeMatch[1])
    const body = await readJson(req)
    const force = Boolean(body?.force)
    const resume = Boolean(body?.resume)
    const realtime = Boolean(body?.realtime)
    const translate = typeof body?.translate === 'boolean' ? body.translate : undefined
    const translateTarget = body?.target === 'en' ? 'en' : body?.target === 'zh' ? 'zh' : ''
    let episode = getEpisode(transcribeId)
    if (!episode && isXyzId(transcribeId)) {
      const current = await getTranscriptionState(transcribeId)
      if (current.status === 'queued' || current.status === 'running') return json(res, 200, current)
      // 已经有完整字幕且未要求重转时直接复用，绝不反复下载和重新识别！
      if (current.status === 'done' && current.transcript && !current.transcript.partial && !force && !resume) {
        return json(res, 200, { status: 'done', lines: current.transcript.lines?.length || 0 })
      }
      const dl = getJob(`download:${transcribeId}`)
      if (dl && dl.status === 'running') return json(res, 200, { status: 'queued', stage: 'downloading', progress: dl.progress || 0 })
      startXyzDownloadAndTranscribe(transcribeId, { force, resume, realtime }).catch(() => {})
      return json(res, 200, { status: 'queued', stage: 'downloading', progress: 0 })
    }
    if (!episode) return json(res, 404, { error: '单集不存在' })
    const result = await startTranscription(episode, { force, resume, realtime, translate, translateTarget })
    return json(res, 200, result)
  }

  const diarizeMatch = /^api\/episodes\/([^/]+)\/diarize$/.exec(routePath)
  if (diarizeMatch && method === 'POST') {
    const episode = findEpisode(decodeURIComponent(diarizeMatch[1]))
    if (!episode || !episode.file) return json(res, 404, { error: '单集不存在或音频尚未下载到本地' })
    try {
      const transcript = await diarizeTranscript(episode)
      return json(res, 200, { transcript })
    } catch (error) {
      return json(res, 400, { error: error.message })
    }
  }

  const transcribeCancelMatch = /^api\/episodes\/([^/]+)\/transcribe\/cancel$/.exec(routePath)
  if (transcribeCancelMatch && method === 'POST') {
    const id = decodeURIComponent(transcribeCancelMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    const downloadKey = `download:${id}`
    const downloadJob = getJob(downloadKey)
    if (downloadJob && (downloadJob.status === 'queued' || downloadJob.status === 'running')) {
      upsertJob({ key: downloadKey, status: 'cancelled', stage: 'cancelled', error: '用户取消了下载', finishedAt: Date.now() })
    }
    return json(res, 200, cancelTranscription(id))
  }

  if (routePath === 'api/transcribe/batch' && method === 'POST') {
    const body = await readJson(req)
    const ids = Array.isArray(body?.ids) ? body.ids.map((id) => String(id)) : []
    const force = Boolean(body?.force)
    const translate = typeof body?.translate === 'boolean' ? body.translate : undefined
    const target = body?.target === 'en' ? 'en' : body?.target === 'zh' ? 'zh' : ''
    const episodes = ids.map((id) => getEpisode(id)).filter(Boolean)
    if (!episodes.length) return json(res, 400, { error: '没有可转写的单集' })
    const result = await enqueueBatch(episodes, { force, translate, target })
    return json(res, 200, result)
  }

  if (routePath === 'api/transcribe/settings') {
    if (method === 'GET') {
      await ensureDshAsrReady()
      const section = getSection('transcribe') || {}
      return json(res, 200, { ...section, runtime: runtimeInfo() })
    }
    if (method === 'PUT') {
      const body = await readJson(req)
      const patch = {}
      if (typeof body?.provider === 'string') patch.provider = body.provider === 'local' ? 'local' : 'api'
      if (typeof body?.asrChannel === 'string') patch.asrChannel = body.asrChannel.trim() || 'auto'
      if (Array.isArray(body?.hotwords)) patch.hotwords = body.hotwords.map((word) => String(word || '').trim()).filter(Boolean).slice(0, 500)
      if (Number.isFinite(Number(body?.chunkMinutes))) patch.chunkMinutes = Math.max(1, Math.min(60, Number(body.chunkMinutes)))
      if (typeof body?.diarize === 'boolean') patch.diarize = body.diarize
      if (typeof body?.realtime === 'boolean') patch.realtime = body.realtime
      if (Number.isFinite(Number(body?.concurrency))) {
        patch.concurrency = Math.max(1, Math.min(12, Math.round(Number(body.concurrency))))
      }
      if (!Object.keys(patch).length) return json(res, 400, { error: '没有可保存的设置' })
      const saved = updateSection('transcribe', patch)
      syncTranscribeConcurrency()
      await ensureDshAsrReady()
      return json(res, 200, { ...saved, runtime: runtimeInfo() })
    }
  }

  const lineMatch = /^api\/episodes\/([^/]+)\/transcript\/lines\/([^/]+)$/.exec(routePath)
  if (lineMatch && method === 'PUT') {
    const id = decodeURIComponent(lineMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    const before = await readTranscript(id)
    if (!before) return json(res, 404, { error: '还没有转写' })
    const body = await readJson(req)
    try {
      const transcript = await editTranscriptLine(id, decodeURIComponent(lineMatch[2]), body || {})
      return json(res, 200, { transcript })
    } catch (error) {
      return json(res, 400, { error: error.message })
    }
  }

  const splitMatch = /^api\/episodes\/([^/]+)\/transcript\/lines\/([^/]+)\/split$/.exec(routePath)
  if (splitMatch && method === 'POST') {
    const id = decodeURIComponent(splitMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    const before = await readTranscript(id)
    if (!before) return json(res, 404, { error: '还没有转写' })
    const body = await readJson(req)
    try {
      const transcript = await splitTranscriptLine(id, decodeURIComponent(splitMatch[2]), Number(body?.offset))
      return json(res, 200, { transcript })
    } catch (error) {
      return json(res, 400, { error: error.message })
    }
  }

  const mergeMatch = /^api\/episodes\/([^/]+)\/transcript\/lines\/([^/]+)\/merge$/.exec(routePath)
  if (mergeMatch && method === 'POST') {
    const id = decodeURIComponent(mergeMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    const before = await readTranscript(id)
    if (!before) return json(res, 404, { error: '还没有转写' })
    try {
      const transcript = await mergeTranscriptLine(id, decodeURIComponent(mergeMatch[2]))
      return json(res, 200, { transcript })
    } catch (error) {
      return json(res, 400, { error: error.message })
    }
  }

  const resegmentMatch = /^api\/episodes\/([^/]+)\/transcript\/resegment$/.exec(routePath)
  if (resegmentMatch && method === 'POST') {
    const id = decodeURIComponent(resegmentMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    const before = await readTranscript(id)
    if (!before) return json(res, 404, { error: '还没有转写' })
    try {
      const result = await resegmentTranscript(id)
      return json(res, 200, result)
    } catch (error) {
      return json(res, 400, { error: error.message })
    }
  }

  const validateMatch = /^api\/episodes\/([^/]+)\/transcript\/validate$/.exec(routePath)
  if (validateMatch && method === 'GET') {
    return json(res, 200, await validateTranscript(decodeURIComponent(validateMatch[1])))
  }

  const transcriptExportMatch = /^api\/episodes\/([^/]+)\/transcript\/export$/.exec(routePath)
  if (transcriptExportMatch && method === 'GET') {
    const id = decodeURIComponent(transcriptExportMatch[1])
    const transcript = await readTranscript(id)
    if (!transcript) return json(res, 404, { error: '还没有转写' })
    const format = (url.searchParams.get('format') || 'srt').toLowerCase()
    const targetParam = url.searchParams.get('target')
    const target = targetParam === null ? 'auto' : targetParam
    const includeSpeakers = url.searchParams.get('speakers') !== '0'
    const markdown = format === 'md' || format === 'markdown'
    res.statusCode = 200
    res.setHeader('content-type', 'text/plain; charset=utf-8')
    res.setHeader('content-disposition', `attachment; filename="podwave-${id}.${markdown ? 'md' : 'srt'}"`)
    res.setHeader('cache-control', 'no-store')
    return res.end(markdown ? toMarkdown(transcript, { target, includeSpeakers }) : toSRT(transcript, { target, includeSpeakers }))
  }

  if (routePath === 'api/models') {
    const snapshot = async () => {
      await ensureDshAsrReady()
      return { config: loadModelConfig(), models: listModels(), storage: modelsSummary(), transcribe: runtimeInfo(), translate: publicConfig() }
    }
    if (method === 'GET') return json(res, 200, await snapshot())
    if (method === 'PUT') {
      const body = await readJson(req)
      const available = new Set(listModels().filter((model) => model.ready).map((model) => model.name))
      const patch = {}
      if (typeof body?.asrModel === 'string' && available.has(body.asrModel)) patch.asrModel = body.asrModel
      if (typeof body?.translateModel === 'string' && available.has(body.translateModel)) patch.translateModel = body.translateModel
      if (!Object.keys(patch).length) return json(res, 400, { error: '没有可用的模型' })
      saveModelConfig(patch)
      return json(res, 200, await snapshot())
    }
  }

  // 模型目录管理：看当前存放位置、换位置（可带迁移）、删掉不用的模型、在文件管理器里打开。
  if (routePath === 'api/models/dir') {
    if (method === 'GET') return json(res, 200, { storage: modelsSummary(), move: modelsMoveState() })
    if (method === 'POST') {
      const body = await readJson(req)
      if (typeof body?.dir !== 'string') return json(res, 400, { error: '缺少目标目录' })
      try {
        const result = setModelsDir(body.dir, { move: body.move !== false, expectedDir: body.expectedDir, shortcut: body.shortcut === true })
        return json(res, 200, { ...result, storage: modelsSummary(), models: listModels() })
      } catch (error) {
        return json(res, 400, { error: String(error.message || error) })
      }
    }
  }
  if (method === 'POST' && routePath === 'api/models/remove') {
    const body = await readJson(req)
    try {
      const result = removeModel(body?.name, body?.expectedDir)
      return json(res, 200, { ...result, models: listModels() })
    } catch (error) {
      return json(res, 400, { error: String(error.message || error) })
    }
  }
  if (method === 'POST' && routePath === 'api/models/open') {
    const dir = modelsDir()
    try {
      fs.mkdirSync(dir, { recursive: true })
      await openExternal(dir)
    } catch {
      return json(res, 500, { error: '无法打开文件管理器' })
    }
    return json(res, 200, { ok: true, dir })
  }

  if (routePath === 'api/jobs') {
    if (method === 'GET') return json(res, 200, { items: listJobs() })
    if (method === 'DELETE') {
      const body = await readJson(req)
      if (body?.key) removeJob(String(body.key))
      return json(res, 200, { items: listJobs() })
    }
  }

  if (method === 'GET' && routePath === 'api/history') {
    const items = []
    let files = []
    try {
      files = fs.readdirSync(TRANSCRIPTS_DIR).filter((file) => !file.startsWith('.') && file.endsWith('.json'))
    } catch {
      files = []
    }
    for (const file of files) {
      const id = file.replace(/\.json$/, '')
      const transcript = await readTranscript(id)
      if (!transcript) continue
      const episode = findEpisode(id)
      let completedAt = null
      try {
        completedAt = (await stat(path.join(TRANSCRIPTS_DIR, file))).mtimeMs
      } catch {
        completedAt = null
      }
      items.push({
        id,
        title: episode?.title || transcript.title || id,
        artist: episode?.artist || '',
        duration: episode?.duration || null,
        language: transcript.language || null,
        lines: Array.isArray(transcript.lines) ? transcript.lines.length : 0,
        translations: Object.keys(transcript.providers || {}),
        translated: Array.isArray(transcript.lines)
          ? transcript.lines.filter((line) => Object.keys(line.translations || {}).length).length
          : 0,
        provider: Object.values(transcript.providers || {})[0] || null,
        completedAt,
      })
    }
    items.sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0))
    let bytes = 0
    try {
      for (const file of files) bytes += (await stat(path.join(TRANSCRIPTS_DIR, file))).size
    } catch {
      bytes = bytes || 0
    }
    return json(res, 200, { items, dir: TRANSCRIPTS_DIR, bytes })
  }

  if (method === 'POST' && routePath === 'api/history/open') {
    try {
      fs.mkdirSync(TRANSCRIPTS_DIR, { recursive: true })
      await openExternal(TRANSCRIPTS_DIR)
    } catch {
      return json(res, 500, { error: '无法打开文件夹' })
    }
    return json(res, 200, { ok: true, dir: TRANSCRIPTS_DIR })
  }

  if (routePath === 'api/ui-settings') {
    if (method === 'GET') return json(res, 200, loadUiSettings())
    if (method === 'PUT') {
      const body = await readJson(req)
      const patch = {}
      if (typeof body?.showSidebarPanel === 'boolean') patch.showSidebarPanel = body.showSidebarPanel
      if (typeof body?.sidebarCollapsed === 'boolean') patch.sidebarCollapsed = body.sidebarCollapsed
      if (Number.isFinite(Number(body?.subtitleSize))) patch.subtitleSize = Math.max(12, Math.min(42, Math.round(Number(body.subtitleSize))))
      if (typeof body?.captionOpen === 'boolean') patch.captionOpen = body.captionOpen
      if (typeof body?.historyOpen === 'boolean') patch.historyOpen = body.historyOpen
      if (typeof body?.envOpen === 'boolean') patch.envOpen = body.envOpen
      if (typeof body?.modelsOpen === 'boolean') patch.modelsOpen = body.modelsOpen
      if (typeof body?.advancedOpen === 'boolean') patch.advancedOpen = body.advancedOpen
      if (typeof body?.autoShowTranslation === 'boolean') patch.autoShowTranslation = body.autoShowTranslation
      if (body?.translateTarget === '' || body?.translateTarget === 'zh' || body?.translateTarget === 'en') {
        patch.translateTarget = body.translateTarget
      }
      if (body?.themeMode === 'system' || body?.themeMode === 'light' || body?.themeMode === 'dark') {
        patch.themeMode = body.themeMode
      }
      // 悬浮字幕的位置：传 null / 空串表示回到默认位置（注意 Number(null) 是 0，不能直接判有限）。
      const coordinate = (value) => {
        if (value === null || value === undefined || value === '') return null
        const number = Number(value)
        return Number.isFinite(number) ? Math.round(number) : null
      }
      if (body && 'captionX' in body) patch.captionX = coordinate(body.captionX)
      if (body && 'captionY' in body) patch.captionY = coordinate(body.captionY)
      // 悬浮字幕的宽高：null 表示回到自适应，数字则夹到可用范围内。
      const dimension = (value, min, max) => {
        if (value === null || value === undefined || value === '') return null
        const number = Number(value)
        if (!Number.isFinite(number)) return null
        return Math.min(max, Math.max(min, Math.round(number)))
      }
      if (body && 'captionW' in body) patch.captionW = dimension(body.captionW, 240, 1600)
      if (body && 'captionH' in body) patch.captionH = dimension(body.captionH, 92, 1000)
      // 字幕面板的宽高，null = 回到默认。
      if (body && 'transcriptW' in body) patch.transcriptW = dimension(body.transcriptW, 320, 1600)
      if (body && 'transcriptH' in body) patch.transcriptH = dimension(body.transcriptH, 200, 1000)
      // 详情页左栏宽度：太窄封面就没了，太宽字幕没地方放。
      if (body && 'episodeLeftW' in body) patch.episodeLeftW = dimension(body.episodeLeftW, 140, 460)
      if (!Object.keys(patch).length) return json(res, 400, { error: '没有可保存的设置' })
      return json(res, 200, saveUiSettings(patch))
    }
  }

  if (routePath === 'api/translate/settings') {
    if (method === 'GET') return json(res, 200, publicConfig())
    if (method === 'PUT') {
      const body = await readJson(req)
      const patch = {}
      if (body?.provider === 'dsh' || body?.provider === 'api' || body?.provider === 'local') patch.provider = body.provider
      if (typeof body?.dshRoute === 'string') patch.dshRoute = body.dshRoute.trim()
      if (body?.target === 'zh' || body?.target === 'en') patch.target = body.target
      if (typeof body?.autoAfterTranscribe === 'boolean') patch.autoAfterTranscribe = body.autoAfterTranscribe
      if (typeof body?.apiKey === 'string') patch.apiKey = body.apiKey.trim()
      if (typeof body?.apiBase === 'string' && body.apiBase.trim()) patch.apiBase = body.apiBase.trim()
      if (typeof body?.apiModel === 'string' && body.apiModel.trim()) patch.apiModel = body.apiModel.trim()
      if (Number.isFinite(Number(body?.concurrency))) {
        patch.concurrency = Math.max(1, Math.min(12, Math.round(Number(body.concurrency))))
      }
      saveConfig(patch)
      return json(res, 200, publicConfig())
    }
  }

  // 让设置页能列出「这个 API 地址下现在有哪些模型」，不用用户自己猜名字。
  if (routePath === 'api/translate/models') {
    if (method !== 'POST') return json(res, 405, { error: '方法不允许' })
    const body = await readJson(req).catch(() => null)
    try {
      const result = await listApiModels({ base: body?.base, key: body?.key })
      return json(res, 200, result)
    } catch (error) {
      return json(res, error.status || 502, { error: String(error.message || error) })
    }
  }

  const translateLineMatch = /^api\/episodes\/([^/]+)\/translate\/line$/.exec(routePath)
  if (translateLineMatch) {
    const id = decodeURIComponent(translateLineMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    if (method !== 'POST') return json(res, 405, { error: '方法不允许' })
    const body = await readJson(req)
    const target = body?.target === 'en' ? 'en' : 'zh'
    if (!body?.lineId) return json(res, 400, { error: '缺少行号' })
    try {
      return json(res, 200, await translateLine(id, String(body.lineId), { target }))
    } catch (error) {
      return json(res, error.status || 500, { error: String(error.message || error) })
    }
  }

  const translateCancelMatch = /^api\/episodes\/([^/]+)\/translate\/cancel$/.exec(routePath)
  if (translateCancelMatch && method === 'POST') {
    const id = decodeURIComponent(translateCancelMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    const body = await readJson(req)
    const target = body?.target === 'en' ? 'en' : 'zh'
    return json(res, 200, cancelTranslation(id, target))
  }

  const translateMatch = /^api\/episodes\/([^/]+)\/translate$/.exec(routePath)
  if (translateMatch) {
    const id = decodeURIComponent(translateMatch[1])
    if (!findEpisode(id) && !isXyzId(id)) return json(res, 404, { error: '单集不存在' })
    if (method === 'GET') {
      const target = url.searchParams.get('target') === 'en' ? 'en' : 'zh'
      return json(res, 200, await getTranslationState(id, target))
    }
    if (method === 'POST') {
      const body = await readJson(req)
      const target = body?.target === 'en' ? 'en' : 'zh'
      const provider = body?.provider === 'local' || body?.provider === 'api' || body?.provider === 'dsh' ? body.provider : undefined
      const force = body?.force === true
      // force: 连已有的译文一起重翻（整篇重翻用），默认只补缺的。
      return json(res, 200, await startTranslation(id, { target, provider, force }))
    }
  }

  const progressMatch = /^api\/progress\/([^/]+)$/.exec(routePath)
  if (progressMatch && method === 'PUT') {
    const episode = findEpisode(decodeURIComponent(progressMatch[1]))
    if (!episode) return json(res, 404, { error: '单集不存在' })
    const body = await readJson(req)
    const position = Number(body?.position)
    const duration = Number(body?.duration) || episode.duration || 0
    if (!Number.isFinite(position) || position < 0) return json(res, 400, { error: '位置无效' })
    setProgress(episode.id, Math.round(position * 10) / 10, duration)
    return json(res, 200, { ok: true })
  }

  if (routePath === 'api/settings' && method === 'PATCH') {
    const body = await readJson(req)
    const patch = {}
    if (Number.isFinite(Number(body?.rate))) patch.rate = Math.min(3, Math.max(0.5, Number(body.rate)))
    if (Number.isFinite(Number(body?.volume))) patch.volume = Math.min(1, Math.max(0, Number(body.volume)))
    if (typeof body?.lastEpisodeId === 'string' || body?.lastEpisodeId === null) patch.lastEpisodeId = body.lastEpisodeId
    setSettings(patch)
    return json(res, 200, { settings: getState().settings })
  }

  // ── 实时字幕（听系统声音）────────────────────────────────────────────
  // 音频在前端采集与切句，这里只接「一句一段」的 WAV：识别 → 翻译 → 攒成会话。
  if (routePath === 'api/live' && method === 'GET') {
    await ensureDshAsrReady()
    const config = getSection('live') || {}
    const rawHeight = config.height === null || config.height === undefined || config.height === '' || Number(config.height) <= 0
      ? null
      : clampNumber(config.height, 88, 600, null)
    return json(res, 200, {
      ...liveReady(),
      session: publicLiveSession(openLiveSession()),
      deviceId: config.deviceId || '',
      deviceLabel: config.deviceLabel || '',
      saveOnStop: config.saveOnStop !== false,
      opacity: clampNumber(config.opacity, 0.15, 1, 0.78),
      fontSize: clampNumber(config.fontSize, 12, 42, 18),
      width: clampNumber(config.width, 380, 1600, 780),
      translationFontSize: clampNumber(config.translationFontSize, 10, 42, 15),
      height: rawHeight,
      displayMode: ['original', 'bilingual', 'translation'].includes(config.displayMode) ? config.displayMode : 'bilingual',
      source: ['auto', 'tap', 'browser'].includes(config.source) ? config.source : 'auto',
      tap: tapSupport(),
      draft: draftSupport(),
      target: (getSection('translate') || {}).target || 'zh',
    })
  }

  if (routePath === 'api/live/history' && method === 'GET') {
    return json(res, 200, { items: await listLiveHistory(), dir: LIVE_DIR })
  }

  const liveHistoryExportMatch = /^api\/live\/history\/([^/]+)\/export$/.exec(routePath)
  if (liveHistoryExportMatch && method === 'GET') {
    const item = await readLiveHistory(decodeURIComponent(liveHistoryExportMatch[1]))
    if (!item) return json(res, 404, { error: '找不到这条实时字幕记录' })
    const format = (url.searchParams.get('format') || 'md').toLowerCase()
    const srt = format === 'srt'
    res.statusCode = 200
    res.setHeader('content-type', 'text/plain; charset=utf-8')
    res.setHeader('content-disposition', `attachment; filename="${item.id}.${srt ? 'srt' : 'md'}"`)
    res.setHeader('cache-control', 'no-store')
    return res.end(srt ? liveToSrt(item.lines, item.target || 'zh') : liveToMarkdown(item))
  }

  const liveHistoryItemMatch = /^api\/live\/history\/([^/]+)$/.exec(routePath)
  if (liveHistoryItemMatch) {
    const liveId = decodeURIComponent(liveHistoryItemMatch[1])
    if (method === 'GET') {
      const item = await readLiveHistory(liveId)
      if (!item) return json(res, 404, { error: '找不到这条实时字幕记录' })
      return json(res, 200, { item })
    }
    if (method === 'DELETE') {
      const ok = await deleteLiveHistory(liveId)
      return ok ? json(res, 200, { ok: true }) : json(res, 400, { error: '无效的记录编号' })
    }
  }

  if (routePath === 'api/live/settings' && method === 'PUT') {
    const body = await readJson(req)
    const patch = {}
    if (typeof body?.deviceId === 'string') patch.deviceId = body.deviceId.slice(0, 300)
    if (typeof body?.deviceLabel === 'string') patch.deviceLabel = body.deviceLabel.slice(0, 300)
    if (typeof body?.saveOnStop === 'boolean') patch.saveOnStop = body.saveOnStop
    if (Number.isFinite(Number(body?.opacity))) patch.opacity = clampNumber(body.opacity, 0.15, 1, 0.78)
    if (Number.isFinite(Number(body?.fontSize))) patch.fontSize = clampNumber(body.fontSize, 12, 42, 18)
    if (Number.isFinite(Number(body?.width))) patch.width = clampNumber(body.width, 380, 1600, 780)
    if (Number.isFinite(Number(body?.translationFontSize))) {
      patch.translationFontSize = clampNumber(body.translationFontSize, 10, 42, 15)
    }
    if (body && 'height' in body) {
      if (body.height === null || body.height === '' || Number(body.height) <= 0) patch.height = null
      else if (Number.isFinite(Number(body.height))) patch.height = clampNumber(body.height, 88, 600, null)
    }
    if (['original', 'bilingual', 'translation'].includes(body?.displayMode)) {
      patch.displayMode = body.displayMode
      const activeSession = openLiveSession()
      if (activeSession) activeSession.displayMode = body.displayMode
    }
    if (['auto', 'tap', 'browser'].includes(body?.source)) patch.source = body.source
    const next = updateSection('live', patch)
    // 正在显示的字幕框要立刻用上新外观与显示模式。
    if (captionWindowState().open) {
      const payload = {}
      if (patch.opacity !== undefined) payload.opacity = next?.opacity
      if (patch.fontSize !== undefined) payload.fontSize = next?.fontSize
      if (patch.translationFontSize !== undefined) payload.translationFontSize = next?.translationFontSize
      if (patch.width !== undefined) payload.width = next?.width
      if ('height' in patch) payload.height = next?.height || 0
      if (patch.displayMode !== undefined) payload.displayMode = next?.displayMode
      if (patch.saveOnStop !== undefined) payload.saveOnStop = next?.saveOnStop !== false
      if (Object.keys(payload).length) pushCaption(payload)
    }
    return json(res, 200, next || {})
  }

  if (routePath === 'api/live/start' && method === 'POST') {
    await ensureDshAsrReady()
    const ready = liveReady()
    if (!ready.ready) {
      return json(res, 400, { error: ready.error })
    }
    // 读完请求再检查，避免两个窗口同时启动时都认为没有会话。
    const body = await readJson(req).catch(() => ({}))
    const existing = publicLiveSession(openLiveSession())
    if (existing) return json(res, 200, { existing: true, session: existing })
    const target = String(body?.target || (getSection('translate') || {}).target || 'zh')
    const displayMode = String(body?.displayMode || (getSection('live') || {}).displayMode || 'bilingual')
    return json(res, 200, { session: publicLiveSession(startLiveSession({ target, displayMode })) })
  }

  if (routePath === 'api/live/segment' && method === 'POST') {
    const session = currentLiveSession(url.searchParams.get('session'))
    if (!session) return json(res, 409, { error: '实时字幕还没开始' })
    const wav = await readBinary(req, 12 * 1024 * 1024, '这段音频太大')
    const start = Number(url.searchParams.get('start')) || 0
    const end = Number(url.searchParams.get('end')) || 0
    const result = await queueLiveSegment(session, wav, { start, end })
    return json(res, 200, { ...result, session: publicLiveSession(session) })
  }

  if (routePath === 'api/live/stop' && method === 'POST') {
    const body = await readJson(req).catch(() => ({}))
    const session = openLiveSession()
    if (session && body?.session !== session.id) return json(res, 409, { error: '实时字幕会话已变化，请刷新' })
    stopTap()
    const result = session
      ? await stopLiveSession(session, { save: body?.save === true })
      : { ok: true, count: 0, saved: false }
    if (!openLiveSession()) closeCaptionWindow()
    return json(res, 200, result)
  }

  // 系统音频采集（macOS tap helper）：不用虚拟声卡就能听电脑里播放的声音。
  if (routePath === 'api/live/tap' && method === 'POST') {
    const body = await readJson(req).catch(() => ({}))
    const action = String(body?.action || 'start')
    if (action === 'start') {
      await ensureDshAsrReady()
      const ready = liveReady()
      if (!ready.ready) return json(res, 400, { ok: false, error: ready.error })
      const existing = openLiveSession()
      if (existing) return json(res, 200, { ok: true, existing: true, session: publicLiveSession(existing), ...tapState() })
      const displayMode = String(body?.displayMode || (getSection('live') || {}).displayMode || 'bilingual')
      const session = startLiveSession({ target: String(body?.target || (getSection('translate') || {}).target || 'zh'), displayMode })
      const targetChunkMs = Number(body?.chunkMs) || 200
      const pushLatestLines = (all) => {
        if (session.closed) return
        const last = all[all.length - 1]
        const prev = all[all.length - 2]
        if (!last) return
        pushCaption({
          text: last.text || '',
          translation: last.translations?.[session.target] || last.translations?.zh || last.translations?.en || '',
          draft: '',
          previous: prev?.text || '',
          previousTranslation: prev?.translations?.[session.target] || prev?.translations?.zh || prev?.translations?.en || '',
          status: 'listening',
          hint: session.lastError || '',
        })
      }
      try {
        const started = await startTap({
          chunkMs: targetChunkMs,
          onLevel: (value) => {
            session.level = value
          },
          onHint: (text) => {
            session.hint = text || ''
            pushCaption({ hint: text || '' })
          },
          onDraft: (draftText) => {
            session.draft = draftText || ''
            if (draftText) {
              pushCaption({ draft: draftText, status: 'listening', hint: '' })
            } else {
              pushCaption({ draft: '' })
            }
          },
          onSegment: (segment) => {
            queueLiveSegment(session, Buffer.from(segment.wav), {
              start: segment.start,
              end: segment.end,
              // ASR 返回后立刻推送原文到置顶窗（零翻译等待），翻译完成再补上译文。
              onOriginal: (fresh) => {
                if (!fresh?.length) return
                pushLatestLines(session.lines)
              },
            })
              .then((result) => {
                if (!result?.lines?.length) return
                pushLatestLines(session.lines)
              })
              .catch((error) => {
                if (session.closed) return
                session.lastError = error?.message || String(error)
                pushCaption({ hint: session.lastError })
              })
          },
        })
        return json(res, 200, { ok: true, session: publicLiveSession(session), ...started })
      } catch (error) {
        if (openLiveSession() === session) await stopLiveSession(session)
        return json(res, 200, { ok: false, error: error.message || String(error), session: null })
      }
    }
    if (action === 'stop') {
      const session = currentLiveSession(body?.session)
      if (!session && openLiveSession()) return json(res, 409, { error: '实时字幕会话已变化，请刷新' })
      stopTap()
      // keep=true：只停采集、不结束会话。前端要用它在「停止」之后问一句「保存吗」。
      if (body?.keep === true) {
        return json(res, 200, { ok: true, kept: true, session: publicLiveSession(session) })
      }
      let result = null
      if (session) result = await stopLiveSession(session, { save: body?.save === true })
      if (!openLiveSession()) closeCaptionWindow()
      return json(res, 200, { ok: true, ...(result || {}) })
    }
    return json(res, 400, { ok: false, error: '未知操作' })
  }

  if (routePath === 'api/live/lines' && method === 'GET') {
    const windowOpen = captionWindowState().open
    const session = currentLiveSession(url.searchParams.get('session'))
    if (!session) return json(res, 200, { lines: [], recent: [], count: 0, alive: false, windowOpen, draft: '', lastError: null, ...tapState() })
    const since = Number(url.searchParams.get('since')) || 0
    return json(res, 200, {
      session: publicLiveSession(session),
      saveOnStop: getSection('live')?.saveOnStop !== false,
      lines: session.lines.filter((line) => line.id > since),
      // recent 让前端能拿到刚补齐译文的最近几句（即使 id 已经小于等于 since）。
      recent: session.lines.slice(-4),
      count: session.lines.length,
      alive: true,
      windowOpen,
      countDown: false,
      displayMode: session.displayMode || 'bilingual',
      draft: session.draft || '',
      ...tapState(),
      lastError: session.lastError || tapState().lastError || null,
      level: Number(session.level) || tapState().level,
      hint: session.hint || tapState().hint,
    })
  }

  // 独立置顶字幕窗（macOS 原生小窗，盖在所有应用之上）。
  if (routePath === 'api/live/window') {
    if (method === 'GET') return json(res, 200, captionWindowState())
    if (method === 'POST') {
      const body = await readJson(req).catch(() => ({}))
      if (body?.session != null && !currentLiveSession(body.session)) return json(res, 409, { error: '实时字幕会话已变化，请刷新' })
      const action = String(body?.action || 'open')
      if (action === 'open') {
        const result = await openCaptionWindow()
        if (!result.ok) return json(res, 200, { ok: false, error: result.error, ...captionWindowState() })
        const liveCfg = getSection('live') || {}
        const savedHeight = liveCfg.height && Number(liveCfg.height) > 0 ? clampNumber(liveCfg.height, 88, 600, null) : 0
        pushCaption({
          opacity: clampNumber(liveCfg.opacity, 0.15, 1, 0.78),
          fontSize: clampNumber(liveCfg.fontSize, 12, 42, 18),
          width: clampNumber(liveCfg.width, 380, 1600, 780),
          translationFontSize: clampNumber(liveCfg.translationFontSize, 10, 42, 15),
          height: savedHeight,
          displayMode: ['original', 'bilingual', 'translation'].includes(liveCfg.displayMode) ? liveCfg.displayMode : 'bilingual',
          saveOnStop: liveCfg.saveOnStop !== false,
        })
        return json(res, 200, { ok: true, ...captionWindowState() })
      }
      if (action === 'update') return json(res, 200, { ok: pushCaption(body?.payload || {}) })
      if (action === 'close') {
        closeCaptionWindow()
        return json(res, 200, { ok: true })
      }
      return json(res, 400, { error: '未知的窗口操作' })
    }
  }

  return json(res, 404, { error: '接口不存在' })
}

export default {
  inject: ['webServer'],
  apply(ctx) {
    // 字幕窗里的操作：拖滑块写回配置（夹取范围），点 ✕ 结束这次监听。
    onCaptionWindowEvent((payload) => {
      if (payload.event === 'style') {
        const patch = {}
        if (Number.isFinite(Number(payload.opacity))) patch.opacity = clampNumber(payload.opacity, 0.15, 1, 0.78)
        if (Number.isFinite(Number(payload.fontSize))) patch.fontSize = clampNumber(payload.fontSize, 12, 42, 18)
        if (Number.isFinite(Number(payload.width))) patch.width = clampNumber(payload.width, 380, 1600, 780)
        if ('height' in payload) {
          if (payload.height === null || Number(payload.height) <= 0) patch.height = null
          else if (Number.isFinite(Number(payload.height))) patch.height = clampNumber(payload.height, 88, 600, null)
        }
        if (Object.keys(patch).length) updateSection('live', patch)
        return
      }
      if (payload.event === 'displayMode') {
        const mode = String(payload.value || '')
        if (['original', 'bilingual', 'translation'].includes(mode)) {
          updateSection('live', { displayMode: mode })
          const session = openLiveSession()
          if (session) session.displayMode = mode
        }
        return
      }
      if (payload.event === 'saveOnStop') {
        updateSection('live', { saveOnStop: payload.value === true })
        return
      }
      if (payload.event === 'stop') {
        // ✕ 就是「停下来」：停采集、按设置决定存不存、关窗。前端轮询会发现会话没了。
        const live = getSection('live') || {}
        const session = openLiveSession()
        stopTap()
        if (session) {
          stopLiveSession(session, { save: live.saveOnStop !== false }).catch((error) => {
            console.error('[dsh-podwave] 窗口内停止失败:', error.message)
          })
        }
        closeCaptionWindow()
      }
    })
    const host = startMediaServer()
    activeHost = host
    let ready
    const ensureReady = () => ready ??= boot().then(() => {
      if (getState().folders.length) rescanFolders(host)
    }).catch(error => {
      ready = null
      throw error
    })
    // 预热失败不能导致未处理的 rejection；下一次请求会重试，失败则拒绝操作。
    ensureReady().catch(() => {})
    // 翻译默认走 DSH 自己的模型，把 ctx 交给 translate.js 去读 llm / agentDefaultModel。
    setDshContext(ctx)
    ctx.effect(() => trackWorkspaces(ctx), 'dsh-podwave: track workspace')
    ctx.effect(() => () => {
      if (activeHost === host) {
        activeHost = null
        if (getDshContext() === ctx) setDshContext(null)
        closeWatchers()
      }
      return host.close()
    }, 'dsh-podwave: media server')
    ctx.effect(
      () =>
        ctx.webServer.register({
          kind: 'prefix',
          path: '/podwave',
          // DSH 0.3：默认 required；显式声明后由宿主完成令牌/Cookie 校验与来源检查，
          // 再把已准入的 Peer 作为第三个参数传进来。探测请求同样受保护。
          auth: 'required',
          handler: async (req, res) => {
            try {
              const rejection = legacyRequestRejection(ctx, req)
              if (rejection) {
                json(res, rejection, { error: '未授权' })
                return
              }
              await ensureReady()
              // 还没拿到精确 cwd 时，先用「最近更新的工作区」顶一下。
              if (!getWorkspaceRoot()) rememberWorkspace(ctx)
              if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
                const site = req.headers['sec-fetch-site']
                if (site && site !== 'same-origin' && site !== 'none') {
                  json(res, 403, { error: '拒绝跨站请求' })
                  return
                }
              }
              await route(ctx, req, res, host)
            } catch (error) {
              if (res.headersSent) {
                res.end()
                return
              }
              console.error('[podwave-error]', error && error.stack ? error.stack : error)
              json(res, error.status || 500, { error: error.message || '服务器错误' })
            }
          },
        }),
      'dsh-podwave: /podwave routes',
    )
    ctx.effect(() => () => {
      if (activeHost && activeHost !== host) return
      stopAll()
      stopAllTranslations()
      closeLiveSpeakers()
      closeLocalTranslator()
      stopDraftWorker()
      // 插件重载/禁用：实时字幕的会话是内存里的，直接丢掉，别让新实例接到一个半死的会话。
      resetLiveSessions()
      stopTap()
      closeCaptionWindow()
    }, 'dsh-podwave: stop transcription workers')
  },
}
