import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Icon from './components/Icon.jsx'
import Cover from './components/Cover.jsx'
import AddFolderModal from './components/AddFolderModal.jsx'
import TranscriptPanel from './components/TranscriptPanel.jsx'
import LiveCaptionOverlay from './components/LiveCaptionOverlay.jsx'
import ConfirmHost from './components/ConfirmHost.jsx'
import { askConfirm } from './lib/confirm.js'
import { startLiveCapture } from './lib/audioCapture.js'
import { recoverLiveSource, startLiveSource } from './lib/liveSource.js'
import { episodeStartPosition } from './lib/playback.js'
import PopMenu, { MenuAction } from './components/PopMenu.jsx'
import XyzPanel from './components/XyzPanel.jsx'
import LiveHistoryPanel from './components/LiveHistoryPanel.jsx'
import { useThemeControl } from './lib/theme.js'
import { fmtTime, fmtDuration, fmtDate, initialOf, shortPath } from './lib/format.js'
import { dropPaths, importSummary } from './lib/dropPaths.js'
import { childDirs as buildChildDirs, crumbsFor, itemsUnderDir } from './lib/tree.js'
import { TAG_COLORS, EPISODE_GROUP_MODES, computeFolderMove, filterEpisodesByColor, filterEpisodesByTag, getTagColorLabel, groupEpisodes, groupFoldersByTag } from './lib/folderLayout.js'
import { jobLabel } from './lib/jobLabel.js'
import { stripHtml } from './lib/speaker.js'

const API = '/podwave/api'
const FOLDER_DRAG_MIME = 'application/x-podwave-folder'

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]

// 单集列表独立 memo：播放进度跳动（400ms）不再重绘整张列表，长列表播放期 CPU 占用趋近于零。
const EpisodeList = React.memo(function EpisodeList({
  visible,
  progress,
  currentId,
  playing,
  batchMode,
  selected,
  onOpenEpisode,
  onToggleSelected,
  onToggleFavorite,
}) {
  return (
    <div className="episode-list">
      {visible.map((item, index) => {
        const saved = progress[item.id]
        const ratio = saved && item.duration ? saved.position / item.duration : 0
        const finished = ratio >= 0.97
        const pct = Math.min(100, Math.max(0, ratio * 100))
        const active = currentId === item.id
        return (
          <button
            key={item.id}
            className={`row ${active ? 'is-current' : ''} ${finished ? 'is-finished' : ''} ${batchMode && selected.includes(item.id) ? 'is-selected' : ''}`}
            onClick={() => (batchMode ? onToggleSelected(item.id) : onOpenEpisode(item, true))}
          >
            <span className="col-index row-index">
              {batchMode ? (
                selected.includes(item.id) ? <span className="row-check"><Icon name="check" size={14} /></span> : null
              ) : active && playing ? <span className="playing-bars"><i /><i /><i /></span> : index + 1}
            </span>
            <span className="row-main">
              <Cover item={item} size={40} />
              <span className="row-text">
                <span className="row-title">{item.title}</span>
                <span className="row-meta">
                  <span className="row-meta-text">{item.artist}{item.album ? ` · ${item.album}` : ''} · {fmtDate(item.mtime)}</span>
                  {item.hasTranscript ? <span className="row-badge">字幕</span> : null}
                  {item.hasTranslation ? <span className="row-badge is-bilingual">双语</span> : null}
                </span>
              </span>
            </span>
            <span className="col-duration row-duration">{fmtDuration(item.duration)}</span>
            <span
              className={`row-star ${item.favorite ? 'is-on' : ''}`}
              role="button"
              title={item.favorite ? '取消收藏' : '收藏'}
              onClick={(event) => {
                event.stopPropagation()
                onToggleFavorite(item)
              }}
            >
              ★
            </span>
            <span className="col-progress row-progress">
              {finished ? <span className="finished-mark"><Icon name="check" size={14} /> 已播完</span> : pct > 0 ? <span className="mini-track"><span style={{ width: `${pct}%` }} /></span> : null}
            </span>
          </button>
        )
      })}
    </div>
  )
})

async function getJSON(url) {
  const res = await fetch(url)
  if (!res.ok) {
    const payload = await res.json().catch(() => ({}))
    throw new Error(payload.error || res.statusText)
  }
  return res.json()
}

async function sendJSON(url, method, body) {
  const res = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const payload = await res.json().catch(() => ({}))
    throw new Error(payload.error || res.statusText)
  }
  return res.json()
}

// 用户选中一张图之后先在浏览器里压到 1200px 的 JPEG：
// 手机拍的原图动辄 5 MB，传上去当封面没必要，解码一次也要等。
async function coverBlob(file, longest = 1200) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, longest / Math.max(bitmap.width, bitmap.height))
  const width = Math.max(1, Math.round(bitmap.width * scale))
  const height = Math.max(1, Math.round(bitmap.height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  // 透明 PNG 直接转 JPEG 会变黑，先铺一层面板底色。
  context.fillStyle = '#16161a'
  context.fillRect(0, 0, width, height)
  context.drawImage(bitmap, 0, 0, width, height)
  if (typeof bitmap.close === 'function') bitmap.close()
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9))
  if (!blob) throw new Error('这张图读不出来，换一张试试')
  return blob
}


export default function App() {
  const { mode: themeMode, setMode: setThemeMode } = useThemeControl()
  const [items, setItems] = useState([])
  const [folders, setFolders] = useState([])
  const [folderNames, setFolderNames] = useState({})
  const [editingFolder, setEditingFolder] = useState('')
  const [folderDraft, setFolderDraft] = useState('')
  const renameSettledRef = useRef(false)
  const [folderBatchBusy, setFolderBatchBusy] = useState(false)
  const prevDoneTxRef = useRef(null)
  const [folderTags, setFolderTags] = useState([])
  const [folderTagMap, setFolderTagMap] = useState({})
  const [folderColors, setFolderColors] = useState({})
  const [folderMenuPath, setFolderMenuPath] = useState('')
  const [collapsedTags, setCollapsedTags] = useState({})
  const [creatingTag, setCreatingTag] = useState(false)
  const [newTagName, setNewTagName] = useState('')
  const [newTagColor, setNewTagColor] = useState('coral')
  const [pendingWorkspaceFolder, setPendingWorkspaceFolder] = useState('')
  const [editingTagId, setEditingTagId] = useState('')
  const [tagDraft, setTagDraft] = useState('')
  const tagRenameSettledRef = useRef(false)
  const [colorPickerTagId, setColorPickerTagId] = useState('')
  const [draggingFolder, setDraggingFolder] = useState('')
  const draggedFolderRef = useRef('')
  const [dropIndicator, setDropIndicator] = useState(null)
  const [progress, setProgress] = useState({})
  const [scan, setScan] = useState({ running: false })
  const [settings, setSettings] = useState({ rate: 1, volume: 0.9, lastEpisodeId: null })
  const [rateOpen, setRateOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [sleepMinutes, setSleepMinutes] = useState(0)
  const [sleepAt, setSleepAt] = useState(0)
  const [sleepRemaining, setSleepRemaining] = useState(0)
  const [sleepOpen, setSleepOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [hits, setHits] = useState([])
  const [sort, setSort] = useState('recent')
  const [view, setView] = useState('all')
  const [folderView, setFolderView] = useState('')
  const [workspaceView, setWorkspaceView] = useState('')
  // folderView 是「添加进来的根文件夹」，subDir 是点进去的子目录（绝对路径）。
  const [subDir, setSubDir] = useState('')
  const [filter, setFilter] = useState('all')
  const [tagFilter, setTagFilter] = useState('')
  const [colorFilter, setColorFilter] = useState('')
  const [groupBy, setGroupBy] = useState(() => {
    try {
      const saved = window.localStorage.getItem('podwave:groupBy')
      const normalized = saved === 'tag' ? 'workspace' : saved
      return EPISODE_GROUP_MODES.some((mode) => mode.id === normalized) ? normalized : 'none'
    } catch {
      return 'none'
    }
  })
  const [collapsedEpGroups, setCollapsedEpGroups] = useState({})

  const [detailId, setDetailId] = useState(null)
  const [current, setCurrent] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  const [loading, setLoading] = useState(true)
  const [addOpen, setAddOpen] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [transcript, setTranscript] = useState(null)
  const [txStatus, setTxStatus] = useState('none')
  const [txLoadedId, setTxLoadedId] = useState(null)
  const [txSettings, setTxSettings] = useState(null)
  const realtimeTried = useRef(new Set())
  // 字幕字号（面板共用）与面板尺寸，都存在 ui 设置里。
  const [subtitleSize, setSubtitleSize] = useState(15)
  // 字幕面板自己的大小（null = 用样式里的默认值）。
  const [panelSize, setPanelSize] = useState({ width: null, height: null })
  // 详情页左栏宽度（封面 + 简介那一栏），null = 默认 240px。
  const [leftWidth, setLeftWidth] = useState(null)
  const coverInputRef = useRef(null)
  const [coverBusy, setCoverBusy] = useState(false)
  const [txElapsed, setTxElapsed] = useState(0)
  const [txError, setTxError] = useState('')
  const [subsOpen, setSubsOpen] = useState(false)
  const [detailSubsOpen, setDetailSubsOpen] = useState(true)
  const [trConfig, setTrConfig] = useState(null)
  const [trTarget, setTrTarget] = useState('zh')
  const [autoShowTranslation, setAutoShowTranslation] = useState(true)
  const [trJob, setTrJob] = useState({ status: 'none' })
  const [liveHistory, setLiveHistory] = useState([])
  const [liveDraft, setLiveDraft] = useState('')
  const [navCollapsed, setNavCollapsed] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [txInfo, setTxInfo] = useState(null)
  const [jobsOpen, setJobsOpen] = useState(false)
  const [jobs, setJobs] = useState([])
  const [batchMode, setBatchMode] = useState(false)
  const [selected, setSelected] = useState([])
  const [editingLineId, setEditingLineId] = useState(null)
  const [draftText, setDraftText] = useState('')
  const [txIssues, setTxIssues] = useState([])
  // 实时字幕（听系统声音）：idle → starting → listening → asking（问要不要保存）→ saving
  const [liveStatus, setLiveStatus] = useState('idle')
  const [liveLines, setLiveLines] = useState([])
  const [liveError, setLiveError] = useState('')
  const [liveDevice, setLiveDevice] = useState('')
  const [liveStartedAt, setLiveStartedAt] = useState(0)
  const [liveNow, setLiveNow] = useState(0)
  // 输入电平（0~1 RMS）：用来判断「到底有没有声音进来」，静音是这条链路最常见的失败原因。
  const [liveLevel, setLiveLevel] = useState(0)
  const [liveHint, setLiveHint] = useState('')
  // 独立置顶窗（macOS 原生小窗）是否开着：开着就把字幕画到屏幕上，页面里只留控制条。
  const [liveNative, setLiveNative] = useState(false)
  // 采集来源：tap = 系统音频 helper（不用 BlackHole）；false = 浏览器 getUserMedia。
  const [liveTapMode, setLiveTapMode] = useState(false)
  // 这次监听预期会用系统原生字幕框：那么在它出来之前，页面里也绝对不能先冒一块——
  // 否则用户看到的就是「先一个框，再变成另一个框」。
  const [liveExpectNative, setLiveExpectNative] = useState(false)
  // 独立窗外观：不透明度（只作用于底板）、字号、宽度。都存在 config 的 live 段里。
  const [liveOpacity, setLiveOpacity] = useState(0.78)
  const [liveStyleSize, setLiveStyleSize] = useState(18)
  const [liveWidth, setLiveWidth] = useState(780)
  const [liveDisplayMode, setLiveDisplayMode] = useState('bilingual')

  const audioRef = useRef(null)
  const mediaBaseRef = useRef('')
  const seekRef = useRef(null)
  const currentRef = useRef(null)
  const transcriptRef = useRef(null)
  const durationRef = useRef(0)
  const settingsRef = useRef(settings)
  const pendingSeekRef = useRef(0)
  const lastTickRef = useRef(0)
  const lastSaveRef = useRef(0)
  const toastedRef = useRef(0)
  const restoredRef = useRef(false)
  const seekDraggingRef = useRef(false)
  // 实时字幕的采集句柄、待发队列、会话 id；放 ref 里是因为音频回调里读不到最新 state。
  const liveCaptureRef = useRef(null)
  const liveStartingRef = useRef(null)
  const liveQueueRef = useRef([])
  const liveSendingRef = useRef('')
  const liveSessionRef = useRef('')
  const liveLinesRef = useRef([])
  const liveLevelRef = useRef(0)
  // 最近一次「听到声音」的时刻：静音超过 6 秒就提示用户去检查系统输出。
  const liveLastSoundRef = useRef(0)
  const liveLastLineRef = useRef(0)
  const liveSaveOnStopRef = useRef(true)
  const liveStyleTimerRef = useRef(0)
  const trTargetRef = useRef(trTarget)
  const autoShowTranslationRef = useRef(autoShowTranslation)

  useEffect(() => {
    setNotesOpen(false)
    if (detailId) setDetailSubsOpen(true)
  }, [detailId])
  useEffect(() => { settingsRef.current = settings }, [settings])
  useEffect(() => { currentRef.current = current }, [current])
  useEffect(() => { transcriptRef.current = transcript }, [transcript])
  useEffect(() => { durationRef.current = duration }, [duration])
  useEffect(() => { trTargetRef.current = trTarget }, [trTarget])
  useEffect(() => { autoShowTranslationRef.current = autoShowTranslation }, [autoShowTranslation])

  const loadLiveHistory = useCallback(async () => {
    try {
      const data = await getJSON(`${API}/live/history`)
      setLiveHistory(Array.isArray(data?.items) ? data.items : [])
    } catch {
      /* 忽略旧宿主无此接口 */
    }
  }, [])

  useEffect(() => {
    loadLiveHistory()
  }, [loadLiveHistory])

  useEffect(() => {
    let cancelled = false
    getJSON(`${API}/transcribe/settings`)
      .then((data) => { if (!cancelled) setTxSettings(data || null) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const cfg = await getJSON(`${API}/ui-settings`)
        if (!cancelled && cfg) {
          setNavCollapsed(Boolean(cfg.sidebarCollapsed))
          if (Number.isFinite(Number(cfg.subtitleSize))) setSubtitleSize(Number(cfg.subtitleSize))
          setPanelSize({
            width: Number.isFinite(Number(cfg.transcriptW)) && cfg.transcriptW !== null ? Number(cfg.transcriptW) : null,
            height: Number.isFinite(Number(cfg.transcriptH)) && cfg.transcriptH !== null ? Number(cfg.transcriptH) : null,
          })
          if (Number.isFinite(Number(cfg.episodeLeftW)) && cfg.episodeLeftW !== null) setLeftWidth(Number(cfg.episodeLeftW))
          if (typeof cfg.autoShowTranslation === 'boolean') setAutoShowTranslation(cfg.autoShowTranslation)
          if (cfg.translateTarget === '' || cfg.translateTarget === 'zh' || cfg.translateTarget === 'en') {
            setTrTarget(cfg.translateTarget)
          }
        }
      } catch {
        /* 旧版本没有这个接口时保持默认展开 */
      }
    })()
    return () => { cancelled = true }
  }, [])

  const saveUi = useCallback((patch) => {
    fetch(`${API}/ui-settings`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(patch),
    }).catch(() => {})
  }, [])

  const changeSubtitleSize = useCallback((value) => {
    const next = Math.max(12, Math.min(42, Math.round(Number(value) || 15)))
    setSubtitleSize(next)
    saveUi({ subtitleSize: next })
  }, [saveUi])

  // 拖字幕面板改大小：null = 回到默认；松手时才写盘。
  const resizeTranscript = useCallback((width, height, commit) => {
    const next = { width: width ?? null, height: height ?? null }
    setPanelSize(next)
    if (commit) saveUi({ transcriptW: next.width, transcriptH: next.height })
  }, [saveUi])

  // 拖详情页中间那条分隔线：改左栏宽度（封面跟着缩），松手才写盘。
  const splitRef = useRef(null)
  const leftRef = useRef(null)
  const widthAtSplit = (event) => {
    const start = splitRef.current
    if (!start) return null
    return Math.round(Math.min(460, Math.max(140, start.width + (event.clientX - start.startX))))
  }
  const onSplitDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return
    const holder = leftRef.current
    if (!holder) return
    event.preventDefault()
    splitRef.current = { startX: event.clientX, width: holder.getBoundingClientRect().width }
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }
  const onSplitMove = (event) => {
    const next = widthAtSplit(event)
    if (next == null) return
    setLeftWidth(next)
  }
  const onSplitUp = (event) => {
    if (!splitRef.current) return
    const next = widthAtSplit(event)
    splitRef.current = null
    event.currentTarget.releasePointerCapture?.(event.pointerId)
    if (next == null) return
    setLeftWidth(next)
    saveUi({ episodeLeftW: next })
  }
  const resetSplit = () => {
    setLeftWidth(null)
    saveUi({ episodeLeftW: null })
  }

  // —— 封面 ——
  const pickCover = () => coverInputRef.current?.click()

  const changeCover = async (file) => {
    if (!file || !detailId) return
    setCoverBusy(true)
    try {
      const blob = await coverBlob(file)
      const res = await fetch(`${API}/episodes/${encodeURIComponent(detailId)}/cover`, {
        method: 'POST',
        headers: { 'content-type': 'image/jpeg' },
        body: blob,
      })
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}))
        throw new Error(payload.error || '换封面失败')
      }
      // 重新拉一遍媒体库：hasCover / coverAt 变了，列表和播放条也要跟着换。
      await loadLibrary()
      flash('封面已更新')
    } catch (error) {
      flash(String(error.message || error))
    } finally {
      setCoverBusy(false)
    }
  }

  const resetCover = async () => {
    if (!detailId) return
    setCoverBusy(true)
    try {
      const res = await fetch(`${API}/episodes/${encodeURIComponent(detailId)}/cover`, { method: 'DELETE' })
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}))
        throw new Error(payload.error || '恢复默认封面失败')
      }
      await loadLibrary()
      flash('已恢复默认封面')
    } catch (error) {
      flash(String(error.message || error))
    } finally {
      setCoverBusy(false)
    }
  }

  const toggleNav = useCallback(() => {
    setNavCollapsed((prev) => {
      const next = !prev
      fetch(`${API}/ui-settings`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sidebarCollapsed: next }),
      }).catch(() => {})
      return next
    })
  }, [])

  const flash = useCallback((message) => {
    setToast(message)
    window.clearTimeout(toastedRef.current)
    toastedRef.current = window.setTimeout(() => setToast(''), 2600)
  }, [])

  // 计时：Listening 时每秒刷新一次，悬浮窗上显示「听了多久」。
  useEffect(() => {
    if (liveStatus !== 'listening' && liveStatus !== 'asking') return undefined
    setLiveNow(Date.now())
    const timer = window.setInterval(() => setLiveNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [liveStatus])

  // 电平条单独跑快一点，才有「有声音进来」的即时反馈。
  useEffect(() => {
    if (liveStatus !== 'listening') return undefined
    const timer = window.setInterval(() => setLiveLevel(liveLevelRef.current), 200)
    return () => window.clearInterval(timer)
  }, [liveStatus])

  // 静音看门狗：只在浏览器虚拟声卡模式下生效；macOS 系统音频直采模式有自己的静音提示，别覆盖它。
  useEffect(() => {
    if (liveStatus !== 'listening' || liveTapMode) return undefined
    const timer = window.setInterval(() => {
      const silent = Date.now() - (liveLastSoundRef.current || 0)
      if (silent > 6000 && liveLinesRef.current.length === 0) {
        setLiveHint('没收到声音。请确认正在播放声音，并已把系统音频送到所选输入设备（如 VB-Cable、立体声混音或 BlackHole）')
      } else if (silent < 1500) {
        setLiveHint('')
      }
    }, 1200)
    return () => window.clearInterval(timer)
  }, [liveStatus, liveTapMode])

  // 往「独立置顶窗」推一屏内容；窗口没开时宿主会静默忽略。
  const pushLiveWindow = useCallback((payload) => {
    const session = liveSessionRef.current
    if (!session) return
    fetch(`${API}/live/window`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'update', session, payload }),
    }).catch(() => {})
  }, [])

  // 一段一段串行发给宿主：乱序到达会让字幕和译文错位，而且识别本身也吃不消并发。
  const pumpLive = useCallback(async () => {
    const session = liveSessionRef.current
    if (!session || liveSendingRef.current === session) return
    liveSendingRef.current = session
    try {
      while (liveSessionRef.current === session && liveQueueRef.current.length) {
        const segment = liveQueueRef.current.shift()
        try {
          const res = await fetch(
            `${API}/live/segment?session=${encodeURIComponent(session)}&start=${segment.start}&end=${segment.end}`,
            { method: 'POST', headers: { 'content-type': 'audio/wav' }, body: segment.wav },
          )
          const data = await res.json().catch(() => ({}))
          if (liveSessionRef.current !== session) return
          if (!res.ok) throw new Error(data.error || res.statusText)
          if (data.lines?.length) {
            const fresh = data.lines.filter((line) => line.id > liveLastLineRef.current)
            liveLinesRef.current = [...liveLinesRef.current, ...fresh]
            liveLastLineRef.current = liveLinesRef.current.at(-1)?.id || 0
            setLiveLines(liveLinesRef.current)
            // 独立窗只显示「最新一句 + 上一句」，够读又不挡视线。
            const all = liveLinesRef.current
            const last = all[all.length - 1]
            const prev = all[all.length - 2]
            pushLiveWindow({
              text: last?.text || '',
              translation: last?.translations?.zh || last?.translations?.en || '',
              previous: prev?.text || '',
              previousTranslation: prev?.translations?.zh || prev?.translations?.en || '',
              status: 'listening',
              hint: '',
            })
          }
          setLiveError(data.lastError || '')
        } catch (err) {
          if (liveSessionRef.current === session) setLiveError(err.message || String(err))
        }
      }
    } finally {
      if (liveSendingRef.current === session) liveSendingRef.current = ''
    }
  }, [pushLiveWindow])

  // 拖滑块时立刻生效（推给原生窗），松手后再防抖存一次盘。
  const changeLiveStyle = useCallback((patch) => {
    if (Number.isFinite(Number(patch.opacity))) setLiveOpacity(Number(patch.opacity))
    if (Number.isFinite(Number(patch.fontSize))) setLiveStyleSize(Number(patch.fontSize))
    if (Number.isFinite(Number(patch.width))) setLiveWidth(Number(patch.width))
    pushLiveWindow(patch)
    window.clearTimeout(liveStyleTimerRef.current)
    liveStyleTimerRef.current = window.setTimeout(() => {
      sendJSON(`${API}/live/settings`, 'PUT', patch).catch(() => {})
    }, 600)
  }, [pushLiveWindow])

  // 离开页面只释放本页设备，不关宿主会话。先摘掉 id，避免 stop 的尾句送入别的会话。
  const releaseLiveCapture = useCallback(() => {
    liveSessionRef.current = ''
    liveStartingRef.current?.abort()
    liveStartingRef.current = null
    liveQueueRef.current = []
    const capture = liveCaptureRef.current
    liveCaptureRef.current = null
    capture?.stop().catch(() => {})
  }, [])
  useEffect(() => releaseLiveCapture, [releaseLiveCapture])

  const resetLive = useCallback(() => {
    releaseLiveCapture()
    liveLastLineRef.current = 0
    liveLinesRef.current = []
    liveLevelRef.current = 0
    setLiveLevel(0)
    setLiveNative(false)
    setLiveTapMode(false)
    setLiveExpectNative(false)
    setLiveStatus('idle')
    setLiveLines([])
    setLiveDraft('')
    setLiveError('')
    setLiveHint('')
    setLiveDevice('')
    setLiveStartedAt(0)
  }, [releaseLiveCapture])

  const restoreLive = useCallback((data, expectedId) => {
    const live = recoverLiveSource(data, expectedId)
    if (!live) return false
    liveSessionRef.current = live.id
    liveLinesRef.current = live.lines
    liveLastLineRef.current = live.lastLineId
    liveSaveOnStopRef.current = live.saveOnStop
    setLiveLines(live.lines)
    setLiveTapMode(live.tap)
    setLiveNative(live.native)
    setLiveExpectNative(false)
    setLiveStartedAt(live.startedAt || Date.now())
    setLiveDisplayMode(live.displayMode)
    setLiveDevice(live.tap ? '系统音频' : '')
    setLiveHint(live.tap ? data.hint || '' : '本页未采集声音。保存或放弃会结束原会话（包括其他窗口）；点 × 仅收起。')
    setLiveStatus(live.status)
    return true
  }, [])

  // 输入中断并不等于用户放弃字幕；保留原会话等待保存或明确放弃。
  const liveInputEnded = useCallback((session, message) => {
    if (liveSessionRef.current !== session) return
    liveStartingRef.current?.abort()
    liveCaptureRef.current = null
    liveLevelRef.current = 0
    setLiveLevel(0)
    setLiveTapMode(false)
    setLiveNative(false)
    setLiveExpectNative(false)
    setLiveDraft('')
    setLiveError('')
    setLiveHint(message)
    setLiveStatus('asking')
  }, [])

  const finishLive = useCallback(async (save) => {
    const session = liveSessionRef.current
    if (!session) return
    setLiveStatus('saving')
    try {
      // 宿主按 id 校验会话、停止 tap 并关窗，不能另外发无归属的 close。
      const result = await sendJSON(`${API}/live/stop`, 'POST', { session, save: Boolean(save) })
      if (liveSessionRef.current !== session) return
      resetLive()
      if (result.saved) {
        loadLiveHistory()
        flash('实时字幕已保存，可在左侧「实时记录」查看')
      } else {
        flash('实时字幕已结束')
      }
    } catch (err) {
      if (liveSessionRef.current !== session) return
      setLiveNative(false)
      setLiveExpectNative(false)
      setLiveError(`结束实时字幕失败：${err.message || err}`)
      setLiveStatus(liveTapMode ? 'listening' : 'asking')
    }
  }, [flash, liveTapMode, loadLiveHistory, resetLive])

  const stopLive = useCallback(async () => {
    if (liveStatus === 'starting') return resetLive()
    const session = liveSessionRef.current
    if (!session || liveStatus !== 'listening') return
    setLiveStatus('saving')
    const capture = liveCaptureRef.current
    liveCaptureRef.current = null
    if (capture) await capture.stop().catch(() => {})
    // capture.stop() 会把最后半句推给队列，等它发完再决定「要不要保存」。
    const deadline = Date.now() + 5000
    const pending = () => liveQueueRef.current.length || liveSendingRef.current === session
    while (liveSessionRef.current === session && pending() && Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 150))
    }
    if (liveSessionRef.current !== session) return
    // 原生模式沿用保存偏好，让宿主判断是否有内容；不能以本页还没收到字幕为由丢弃。
    if (liveTapMode || liveNative) return finishLive(liveSaveOnStopRef.current)
    if (!liveLinesRef.current.length && !pending()) {
      const data = await getJSON(`${API}/live/lines?since=0&session=${encodeURIComponent(session)}`).catch(() => null)
      if (liveSessionRef.current !== session) return
      if (data?.alive === false) return resetLive()
      if (data?.session?.id === session && data.count === 0) return finishLive(liveSaveOnStopRef.current)
      if (data?.session?.id === session && data.lines?.length) {
        liveLinesRef.current = data.lines
        liveLastLineRef.current = data.lines.at(-1).id
        setLiveLines(data.lines)
      }
    }
    setLiveHint('')
    setLiveStatus('asking')
  }, [finishLive, liveStatus, liveNative, liveTapMode, resetLive])

  // 在其他窗口结束会话时，本页也应释放设备。恢复的页面只读已有字幕和增量。
  useEffect(() => {
    const session = liveSessionRef.current
    if (!session || (liveStatus !== 'listening' && liveStatus !== 'asking')) return undefined
    let cancelled = false
    const timer = window.setInterval(async () => {
      try {
        const data = await getJSON(`${API}/live/lines?since=${liveLastLineRef.current}&session=${encodeURIComponent(session)}`)
        if (cancelled || liveSessionRef.current !== session) return
        if (data?.alive === false || (data?.session?.id && data.session.id !== session)) {
          resetLive()
          loadLiveHistory()
          return
        }
        if (typeof data?.saveOnStop === 'boolean') liveSaveOnStopRef.current = data.saveOnStop
        if (liveTapMode || liveStatus === 'asking') {
          let changed = false
          const next = [...liveLinesRef.current]
          if (Array.isArray(data?.lines) && data.lines.length) {
            for (const line of data.lines) {
              if (!next.some((item) => item.id === line.id)) next.push(line)
            }
            changed = true
          }
          // 异步翻译后补回来的译文通过 recent 同步进已有行。
          if (Array.isArray(data?.recent) && data.recent.length) {
            for (const item of data.recent) {
              const idx = next.findIndex((existing) => existing.id === item.id)
              if (idx >= 0 && item.translations && JSON.stringify(next[idx].translations) !== JSON.stringify(item.translations)) {
                next[idx] = { ...next[idx], translations: item.translations }
                changed = true
              }
            }
          }
          if (changed) {
            liveLinesRef.current = next
            setLiveLines(next)
            liveLastLineRef.current = next[next.length - 1]?.id || liveLastLineRef.current
          }
        }
        if (liveTapMode) {
          if (data?.running === false) {
            liveInputEnded(session, data.lastError || '系统音频采集已中断，请检查系统音频权限。')
            return
          }
          setLiveDraft(typeof data?.draft === 'string' ? data.draft : '')
          if (['original', 'bilingual', 'translation'].includes(data?.displayMode)) {
            setLiveDisplayMode(data.displayMode)
          }
          if (Number.isFinite(Number(data?.level))) {
            liveLevelRef.current = Number(data.level)
            if (Number(data.level) > 0.004) liveLastSoundRef.current = Date.now()
          }
          if (typeof data?.hint === 'string' && data.hint !== liveHint) setLiveHint(data.hint)
          if (data?.lastError) setLiveError(String(data.lastError))
        }
      } catch {
        /* 宿主重启时拉取会失败，下一轮自动恢复 */
      }
    }, liveTapMode || liveNative ? 500 : 2000)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [liveTapMode, liveNative, liveStatus, liveHint, liveInputEnded, loadLiveHistory, resetLive])

  const changeLiveDisplayMode = useCallback((mode) => {
    if (!['original', 'bilingual', 'translation'].includes(mode)) return
    setLiveDisplayMode(mode)
    pushLiveWindow({ displayMode: mode })
    sendJSON(`${API}/live/settings`, 'PUT', { displayMode: mode }).catch(() => {})
  }, [pushLiveWindow])

  // 打开独立置顶窗（两条采集路径共用）。打不开就留在页面浮层里，并说明原因。
  const openNativeWindow = useCallback(async (info = {}) => {
    const session = liveSessionRef.current
    const signal = liveStartingRef.current?.signal
    const capture = liveCaptureRef.current
    if (!session || info.tap?.supported === false) return false
    try {
      const opacity = Number.isFinite(Number(info.opacity)) ? Number(info.opacity) : 0.78
      const size = Number.isFinite(Number(info.fontSize)) ? Number(info.fontSize) : 18
      const width = Number.isFinite(Number(info.width)) ? Number(info.width) : 780
      const height = Number.isFinite(Number(info.height)) && Number(info.height) >= 88 ? Number(info.height) : 0
      const mode = ['original', 'bilingual', 'translation'].includes(info.displayMode) ? info.displayMode : 'bilingual'
      setLiveOpacity(opacity)
      setLiveStyleSize(size)
      setLiveWidth(width)
      setLiveDisplayMode(mode)
      const opened = await sendJSON(`${API}/live/window`, 'POST', { action: 'open', session })
      if (signal?.aborted || liveSessionRef.current !== session || liveCaptureRef.current !== capture) return false
      if (opened?.ok) {
        setLiveNative(true)
        pushLiveWindow({
          text: '',
          status: 'listening',
          hint: '听着呢，播放声音就会出字幕',
          opacity,
          fontSize: size,
          width,
          height,
          displayMode: mode,
          saveOnStop: liveSaveOnStopRef.current,
        })
        return true
      }
      setLiveNative(false)
      if (opened?.error) flash(`独立字幕窗没打开，字幕显示在卡片里：${opened.error}`)
    } catch {
      if (liveSessionRef.current === session) setLiveNative(false)
    }
    return false
  }, [flash, pushLiveWindow])

  const startLive = useCallback(async () => {
    if (liveStatus !== 'idle' || liveSessionRef.current || liveStartingRef.current) return
    const request = new AbortController()
    liveStartingRef.current = request
    const { signal } = request
    setLiveError('')
    setLiveStatus('starting')
    try {
      const info = await getJSON(`${API}/live`)
      if (signal.aborted) return
      liveSaveOnStopRef.current = info.saveOnStop !== false
      const displayMode = ['original', 'bilingual', 'translation'].includes(info.displayMode) ? info.displayMode : 'bilingual'
      setLiveDisplayMode(displayMode)
      const options = { target: info.target || 'zh', displayMode }
      const started = await startLiveSource(info, {
        startTap: () => {
          setLiveExpectNative(true)
          return sendJSON(`${API}/live/tap`, 'POST', { ...options, chunkMs: 200 })
        },
        onFallback: (error) => {
          signal.throwIfAborted()
          setLiveExpectNative(false)
          flash(`系统音频没起来，改用浏览器输入设备：${error.message || error}`)
        },
        startBrowser: () => sendJSON(`${API}/live/start`, 'POST', options),
        closeEmpty: (session) => sendJSON(`${API}/live/stop`, 'POST', { session, save: false }),
        startCapture: (session) => {
          return startLiveCapture({
            signal,
            deviceId: info.deviceId,
            onLevel: (value) => {
              if (liveSessionRef.current !== session) return
              liveLevelRef.current = value
              if (value > 0.004) liveLastSoundRef.current = Date.now()
            },
            onSegment: (segment) => {
              if (liveSessionRef.current !== session) return
              // 识别跟不上时最多排 9 段（约 40 秒），再多就丢最老的。
              if (liveQueueRef.current.length > 8) liveQueueRef.current.shift()
              liveQueueRef.current.push(segment)
              pumpLive()
            },
            onEnded: () => liveInputEnded(session, '音频设备已断开，已停止采集。请在设置中检查输入设备。'),
          })
        },
      })
      if (signal.aborted) {
        await started.capture?.stop()
        return
      }
      const { kind, session, capture } = started
      if (kind === 'existing') {
        const data = await getJSON(`${API}/live/lines?since=0&session=${encodeURIComponent(session.id)}`)
        if (signal.aborted) return
        if (!restoreLive(data, session.id)) throw new Error('这次实时字幕已结束，请重试')
        return
      }
      liveSessionRef.current = session.id
      liveCaptureRef.current = capture || null
      setLiveTapMode(kind === 'tap')
      setLiveDevice(kind === 'tap' ? '系统音频' : capture.label || info.deviceLabel || '音频输入')
      setLiveStartedAt(session.startedAt || Date.now())
      setLiveStatus('listening')
      liveLastSoundRef.current = Date.now()
      const opened = await openNativeWindow(info)
      if (!opened && liveSessionRef.current === session.id) setLiveExpectNative(false)
    } catch (err) {
      if (signal.aborted) return
      resetLive()
      const message = err.message || String(err)
      flash(`实时字幕没起来：${message}`)
    } finally {
      if (liveStartingRef.current === request) liveStartingRef.current = null
    }
  }, [flash, liveInputEnded, liveStatus, openNativeWindow, pumpLive, resetLive, restoreLive])

  const loadLibrary = useCallback(async () => {
    const data = await getJSON(`${API}/episodes`)
    setItems(data.items || [])
    setFolders(data.folders || [])
    setFolderNames(data.folderNames || {})
    setFolderTags(data.folderTags || [])
    setFolderTagMap(data.folderTagMap || {})
    setFolderColors(data.folderColors || {})
    setProgress(data.progress || {})
    setScan(data.scan || { running: false })
    return data
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const health = await getJSON(`${API}/health`).catch(() => ({}))
        if (health.mediaBase) mediaBaseRef.current = health.mediaBase
        const state = await getJSON(`${API}/state`)
        if (cancelled) return
        setSettings(state.settings)
        setFolders(state.folders || [])
        setFolderNames(state.folderNames || {})
        setFolderTags(state.folderTags || [])
        setFolderTagMap(state.folderTagMap || {})
        setFolderColors(state.folderColors || {})
        const live = await getJSON(`${API}/live/lines?since=0`).catch(() => null)
        if (!cancelled && !liveStartingRef.current && !liveSessionRef.current) restoreLive(live)
        const data = await loadLibrary()
        if (cancelled) return
        const lastId = state.settings?.lastEpisodeId
        const last = lastId ? (data.items || []).find((item) => item.id === lastId) : null
        if (last) {
          setCurrent(last)
          setDuration(last.duration || 0)
          const saved = data.progress?.[last.id]?.position || 0
          pendingSeekRef.current = saved > 5 ? saved : 0
          setPosition(pendingSeekRef.current)
          const audio = audioRef.current
          if (audio) {
            audio.src = mediaBaseRef.current
              ? `${mediaBaseRef.current}/episodes/${last.id}/audio`
              : `${API}/episodes/${last.id}/audio`
            audio.load()
            audio.playbackRate = state.settings?.rate || 1
            audio.volume = state.settings?.volume ?? 0.9
          }
        }
        setLoading(false)
        restoredRef.current = true
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      }
    })()
    return () => { cancelled = true }
  }, [loadLibrary, restoreLive])

  useEffect(() => {
    if (!scan.running) return
    const timer = setInterval(() => { loadLibrary().catch(() => {}) }, 1500)
    return () => clearInterval(timer)
  }, [scan.running, loadLibrary])

  useEffect(() => {
    let cancelled = false
    setTranscript(null)
    setTxLoadedId(null)
    setTxError('')
    setTxElapsed(0)
    if (!current?.id) {
      setTxStatus('none')
      return () => { cancelled = true }
    }
    const targetId = current.id
    ;(async () => {
      try {
        const state = await getJSON(`${API}/episodes/${targetId}/transcript`)
        if (cancelled) return
        setTxStatus(state.status)
        setTxInfo(state.status === 'queued' || state.status === 'running' ? state : null)
        if (state.status === 'done' && state.transcript) {
          setTranscript(state.transcript)
          // 打开已有译文的单集时默认展示双语（除非用户关掉了 autoShowTranslation）。
          if (autoShowTranslationRef.current && !trTargetRef.current) {
            const avail = Object.keys(state.transcript.providers || {}).filter((k) => k && k !== '_provider')[0]
              || (state.transcript.lines?.some((l) => l.translations?.zh) ? 'zh' : state.transcript.lines?.some((l) => l.translations?.en) ? 'en' : '')
            if (avail) setTrTarget(avail)
          }
        } else if (state.status === 'queued' || state.status === 'running') {
          setTxElapsed(state.elapsedMs || 0)
          if (state.transcript) setTranscript(state.transcript)
        } else if (state.status === 'error') {
          setTxError(state.error || '转写失败')
        }
        setTxLoadedId(targetId)
      } catch (err) {
        if (!cancelled) {
          setTxError(err.message)
          setTxLoadedId(targetId)
        }
      }
    })()
    return () => { cancelled = true }
  }, [current?.id])

  useEffect(() => {
    getJSON(`${API}/translate/settings`).then(setTrConfig).catch(() => {})
  }, [])

  // 切换单集或对照语言时，从后端读取持久状态：报错、已翻/待翻行数都要能在刷新页面后恢复。
  useEffect(() => {
    let cancelled = false
    const id = current?.id
    if (!id || !trTarget) {
      setTrJob({ status: 'none' })
      return () => { cancelled = true }
    }
    ;(async () => {
      try {
        const state = await getJSON(`${API}/episodes/${id}/translate?target=${trTarget}`)
        if (!cancelled) setTrJob(state)
      } catch {
        if (!cancelled) setTrJob({ status: 'none' })
      }
    })()
    return () => { cancelled = true }
  }, [current?.id, trTarget])

  useEffect(() => {
    if (txStatus !== 'queued' && txStatus !== 'running') return
    let cancelled = false
    const timer = setInterval(async () => {
      const id = currentRef.current?.id
      if (!id) return
      try {
        const state = await getJSON(`${API}/episodes/${id}/transcript`)
        if (cancelled) return
        setTxStatus(state.status)
        setTxInfo(state.status === 'queued' || state.status === 'running' ? state : null)
        setTxElapsed(state.elapsedMs || 0)
        if ((state.status === 'queued' || state.status === 'running') && state.transcript) {
          setTranscript(state.transcript)
        } else if (state.status === 'done' && state.transcript) {
          setTranscript(state.transcript)
          setSubsOpen(true)
          loadLibrary().catch(() => {})
          flash('转写完成')
        } else if (state.status === 'error') {
          setTxError(state.error || '转写失败')
        }
      } catch {
        /* 轮询失败时继续等下一次 */
      }
    }, 2000)
    return () => { cancelled = true; clearInterval(timer) }
  }, [txStatus, flash])

  // 轮询只读后端状态：翻译按批落盘，这里把增量译文同步到列表。
  useEffect(() => {
    if (trJob.status !== 'running' && trJob.status !== 'queued') return
    let cancelled = false
    const sync = async (id) => {
      const state = await getJSON(`${API}/episodes/${id}/translate?target=${trTarget}`)
      if (cancelled) return
      setTrJob(state)
      if (state.status === 'done') {
        loadLibrary().catch(() => {})
        flash('翻译完成')
      }
      try {
        const fresh = await getJSON(`${API}/episodes/${id}/transcript`)
        if (!cancelled && fresh.transcript) setTranscript(fresh.transcript)
      } catch {
        /* 字幕读不到就先不刷新，等下一次 */
      }
    }
    const timer = setInterval(() => {
      const id = currentRef.current?.id
      if (!id) return
      sync(id).catch(() => { /* 忽略轮询错误，等下一次 */ })
    }, 2000)
    return () => { cancelled = true; clearInterval(timer) }
  }, [trJob.status, trTarget, flash])

  const activeJobs = useMemo(() => jobs.filter((job) => job.status === 'queued' || job.status === 'running'), [jobs])
  const runningJobsCount = useMemo(() => jobs.filter((job) => job.status === 'running').length, [jobs])
  const queuedJobsCount = useMemo(() => jobs.filter((job) => job.status === 'queued').length, [jobs])
  const displayJobs = useMemo(() => {
    const rank = (status) => (status === 'running' ? 0 : status === 'queued' ? 1 : 2)
    return [...jobs].sort((a, b) => {
      const ra = rank(a.status)
      const rb = rank(b.status)
      if (ra !== rb) return ra - rb
      if (ra <= 1) {
        const diff = (a.queuedAt || a.startedAt || 0) - (b.queuedAt || b.startedAt || 0)
        if (diff !== 0) return diff
        return String(a.key || '').localeCompare(String(b.key || ''))
      }
      return (b.updatedAt || 0) - (a.updatedAt || 0)
    })
  }, [jobs])
  const hasActiveJobs = activeJobs.length > 0

  const refreshJobs = useCallback(async () => {
    const data = await getJSON(`${API}/jobs`)
    setJobs(data.items || [])
    return data.items || []
  }, [])

  useEffect(() => {
    let cancelled = false
    const sync = async () => {
      try {
        const data = await getJSON(`${API}/jobs`)
        if (!cancelled) setJobs(data.items || [])
      } catch {
        /* 忽略轮询错误 */
      }
    }
    sync()
    const timer = setInterval(sync, jobsOpen || hasActiveJobs ? 2500 : 20000)
    return () => { cancelled = true; clearInterval(timer) }
  }, [jobsOpen, hasActiveJobs])

  // 队列里有转写或翻译任务新完成时刷新列表，让「字幕 / 译文」标记和未处理数量及时更新。
  useEffect(() => {
    const doneKeys = new Set(
      jobs
        .filter((job) => (job.type === 'transcribe' || job.type === 'translate') && job.status === 'done')
        .map((job) => `${job.key}:${job.finishedAt || ''}`),
    )
    if (prevDoneTxRef.current === null) {
      prevDoneTxRef.current = doneKeys
      return
    }
    let hasNewDone = false
    for (const key of doneKeys) {
      if (!prevDoneTxRef.current.has(key)) {
        hasNewDone = true
        break
      }
    }
    prevDoneTxRef.current = doneKeys
    if (hasNewDone) loadLibrary().catch(() => {})
  }, [jobs, loadLibrary])

  const saveProgress = useCallback((id, pos, dur, immediate = false) => {
    if (!id) return
    const now = Date.now()
    if (!immediate && now - lastSaveRef.current < 4000) return
    lastSaveRef.current = now
    sendJSON(`${API}/progress/${id}`, 'PUT', { position: pos, duration: dur }).catch(() => {})
    setProgress((prev) => ({ ...prev, [id]: { position: pos, duration: dur, updatedAt: now } }))
  }, [])

  const patchSettings = useCallback((patch) => {
    setSettings((prev) => ({ ...prev, ...patch }))
    sendJSON(`${API}/settings`, 'PATCH', patch).catch(() => {})
  }, [])

  // 边播边出字幕：必须等当前单集的已有字幕加载完（txLoadedId === current.id）再判断，
  // 彻底杜绝「播放触发早于 GET /transcript 返回」导致的误重转！
  useEffect(() => {
    if (!playing || !current) return
    if (txLoadedId !== current.id) return
    if (txSettings?.realtime === false || txSettings?.provider === 'local') return
    if (txStatus === 'done' || txStatus === 'queued' || txStatus === 'running') return
    if (transcript && !transcript.partial) return
    const id = current.id
    if (realtimeTried.current.has(id)) return
    realtimeTried.current.add(id)
    sendJSON(`${API}/episodes/${id}/transcribe`, 'POST', { realtime: true })
      .then((res) => {
        if (res?.status === 'queued') setTxStatus('queued')
      })
      .catch(() => { /* 没 key 之类的原因起不来就静默放弃，用户手动点转写时会给提示 */ })
  }, [playing, current, txLoadedId, transcript, txStatus, txSettings])

  const startTranscript = useCallback(async () => {
    const episode = currentRef.current
    if (!episode) return
    setTxError('')
    setSubsOpen(true)
    // 这个按钮在「已经有字幕」时是「重新转写」：必须显式带 force，
    // 否则后端只会回一句「已完成」，点了像没反应。
    const existing = transcriptRef.current
    const redo = Boolean(existing) && !existing.partial
    if (redo) {
      const lines = Array.isArray(existing.lines) ? existing.lines.length : 0
      const cloud = (txSettings?.provider || 'api') === 'api'
      const ask = [
        `重新转写这一集？现有字幕（${lines} 行）会被覆盖。`,
        '',
        cloud ? '走云端转写，会重新计费一次。' : '走本地模型，不联网、不花钱，但会占 CPU/GPU。',
      ].join('\n')
      if (!(await askConfirm({ title: '重新转写', message: ask, confirmLabel: '重新转写' }))) return
    }
    try {
      const res = await sendJSON(`${API}/episodes/${episode.id}/transcribe`, 'POST', redo ? { force: true } : {})
      setTxStatus(res.status || 'queued')
      if (redo) flash('重新转写已开始')
    } catch (err) {
      setTxError(err.message)
    }
  }, [flash, txSettings])

  const toggleSubs = useCallback(() => {
    if (detailId) {
      setDetailSubsOpen((value) => !value)
      return
    }
    if (subsOpen) {
      setSubsOpen(false)
      return
    }
    if (transcript || txStatus === 'queued' || txStatus === 'running') {
      setSubsOpen(true)
      return
    }
    startTranscript()
  }, [detailId, subsOpen, transcript, txStatus, startTranscript])

  const cancelTranscript = useCallback(async () => {
    if (!currentRef.current) return
    try {
      await sendJSON(`${API}/episodes/${currentRef.current.id}/transcribe/cancel`, 'POST', {})
      flash('正在取消转写…')
    } catch (err) {
      setTxError(err.message)
    }
  }, [flash])

  const jobAction = useCallback(async (job, action) => {
    try {
      if (action === 'cancel') {
        if (job.type === 'translate') {
          const res = await sendJSON(`${API}/episodes/${job.episodeId}/translate/cancel`, 'POST', { target: job.target || 'zh' })
          if (res?.status === 'none') flash('这个任务已经不在队列里了')
          else flash('已取消翻译')
        } else {
          const res = await sendJSON(`${API}/episodes/${job.episodeId}/transcribe/cancel`, 'POST', {})
          if (res?.status === 'none') flash('这个任务已经不在队列里了')
          else flash(res?.status === 'cancelling' ? '正在取消转写…' : '已取消转写')
        }
      } else if (action === 'retry') {
        if (job.type === 'translate') {
          await sendJSON(`${API}/episodes/${job.episodeId}/translate`, 'POST', { target: job.target || 'zh' })
        } else {
          await sendJSON(`${API}/episodes/${job.episodeId}/transcribe`, 'POST', {
            resume: true,
            ...(typeof job.translate === 'boolean' ? { translate: job.translate } : {}),
            ...(job.translateTarget ? { target: job.translateTarget } : {}),
          })
        }
      } else if (action === 'clear') await sendJSON(`${API}/jobs`, 'DELETE', { key: job.key })
    } catch (err) {
      flash(`操作失败：${err.message}`)
    }
    const data = await getJSON(`${API}/jobs`).catch(() => ({ items: [] }))
    setJobs(data.items || [])
  }, [flash])

  const submitBatch = useCallback(async (ids, { force = false, translate, target = '', openJobs = false } = {}) => {
    const unique = [...new Set(ids)]
    if (!unique.length) return null
    try {
      const payload = {
        ids: unique,
        ...(force ? { force: true } : {}),
        ...(typeof translate === 'boolean' ? { translate } : {}),
        ...(target ? { target } : {}),
      }
      const res = await sendJSON(`${API}/transcribe/batch`, 'POST', payload)
      await refreshJobs().catch(() => {})
      if (res.queued > 0 && openJobs) setJobsOpen(true)
      if (res.queued === 0 && res.errors?.length) {
        const reason = res.errors[0]?.error || '转写启动失败'
        setError(reason)
        flash(reason)
      } else {
        flash(`已启动 ${res.queued} 集任务${res.skipped ? `，跳过 ${res.skipped} 集` : ''}${res.errors?.length ? `，失败 ${res.errors.length} 集` : ''}`)
      }
      setSelected([])
      setBatchMode(false)
      return res
    } catch (err) {
      flash(err.message)
      return null
    }
  }, [flash, refreshJobs])

  const toggleSelected = useCallback((id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]))
  }, [])

  const transcriptMutate = useCallback(async (path, method, body) => {
    try {
      const data = await sendJSON(`${API}${path}`, method, body || {})
      if (data?.transcript) setTranscript(data.transcript)
      return data
    } catch (err) {
      flash(err.message)
      return null
    }
  }, [flash])

  const editLine = useCallback((line) => {
    setEditingLineId(line.id)
    setDraftText(line.text)
    setTxIssues([])
  }, [])

  const saveLine = useCallback(async (lineId) => {
    if (!transcript) return
    const data = await transcriptMutate(`/episodes/${transcript.id}/transcript/lines/${lineId ?? editingLineId}`, 'PUT', { text: draftText })
    if (data) {
      setEditingLineId(null)
      flash('这一行已保存')
    }
  }, [transcript, editingLineId, draftText, transcriptMutate, flash])

  const splitLine = useCallback(async (lineId, offset) => {
    if (!transcript) return
    const data = await transcriptMutate(`/episodes/${transcript.id}/transcript/lines/${lineId ?? editingLineId}/split`, 'POST', { offset })
    if (data) {
      setEditingLineId(null)
      flash('已拆成两行')
    }
  }, [transcript, editingLineId, transcriptMutate, flash])

  const mergeLine = useCallback(async (lineId) => {
    if (!transcript) return
    const data = await transcriptMutate(`/episodes/${transcript.id}/transcript/lines/${lineId}/merge`, 'POST', {})
    if (data) flash('已与下一行合并')
  }, [transcript, transcriptMutate, flash])

  const resegmentTx = useCallback(async () => {
    if (!transcript) return
    const data = await transcriptMutate(`/episodes/${transcript.id}/transcript/resegment`, 'POST', {})
    if (!data) return
    if (data.cleared) {
      setTrJob({ status: 'none', missing: data.after })
      flash(`断句已整理：${data.before} 行 → ${data.after} 行，旧译文已备份，需要重新翻译`)
    } else {
      flash(`断句已整理：${data.before} 行 → ${data.after} 行`)
    }
  }, [transcript, transcriptMutate, flash])

  const validateTx = useCallback(async () => {
    if (!transcript) return
    try {
      const data = await getJSON(`${API}/episodes/${transcript.id}/transcript/validate`)
      setTxIssues(data.issues || [])
      flash(data.ok ? '字幕校验通过' : `发现 ${(data.issues || []).length} 个问题`)
    } catch (err) {
      flash(err.message)
    }
  }, [transcript, flash])

  const refreshTranscript = useCallback(async () => {
    const id = currentRef.current?.id
    if (!id) return
    const fresh = await getJSON(`${API}/episodes/${id}/transcript`)
    if (fresh.transcript) setTranscript(fresh.transcript)
  }, [])

  // 显式动作：只有用户点「翻译 / 续翻 / 重新翻译」才会发起（可能计费的）请求。
  // force = true 时连已有译文一起重翻（整篇重翻）。
  const runTranslate = useCallback(async (force = false) => {
    const id = currentRef.current?.id
    const target = trTarget
    if (!id || !target) return
    if (!force && (trJob.status === 'running' || trJob.status === 'queued')) return
    setTrJob({ status: 'running' })
    try {
      const res = await sendJSON(`${API}/episodes/${id}/translate`, 'POST', { target, force })
      setTrJob(res)
      if (res.skipped) {
        flash(res.reason || '这一集不需要翻译')
      } else if (res.status === 'done') {
        await refreshTranscript()
        flash(force ? '重新翻译完成' : '翻译完成')
      }
    } catch (err) {
      // 保留上一次的行数统计，别让「没有 API key」这类错误把待翻行数抹成 0。
      setTrJob((prev) => ({ ...prev, status: 'error', error: err.message }))
    }
  }, [trTarget, trJob.status, refreshTranscript, flash])
  const startTranslate = useCallback(() => runTranslate(false), [runTranslate])

  // 整篇重翻：会覆盖现有译文，先问一句（可能计费）。
  const retranslateAll = useCallback(async () => {
    const label = trTarget === 'en' ? 'English' : '中文'
    const ok = await askConfirm({
      title: '重新翻译整篇',
      message: `现有的 ${label} 译文会被全部覆盖重翻一遍，按整篇计费。\n只想改某一行的话，点那一行的 ✎，里面有「重翻」。`,
      confirmLabel: '覆盖重翻',
    })
    if (!ok) return
    runTranslate(true)
  }, [runTranslate, trTarget])

  // 单行重翻：只重翻这一行，成本可以忽略。
  const retranslateLine = useCallback(async (line) => {
    const id = currentRef.current?.id
    if (!id || !trTarget || !line?.id) return
    try {
      await sendJSON(`${API}/episodes/${id}/translate/line`, 'POST', { lineId: line.id, target: trTarget })
      await refreshTranscript()
      flash('这一行已重翻')
    } catch (err) {
      flash(err.message || '重翻失败')
    }
  }, [trTarget, refreshTranscript, flash])

  // 切换对照语言：记住选择（刷新后仍保持），绝不自动发起额外付费请求。
  const changeTarget = useCallback((value) => {
    const next = value || ''
    setTrTarget(next)
    saveUi({ translateTarget: next })
  }, [saveUi])

  const openEpisodeWeb = async () => {
    if (!detailItem?.eid) return
    try {
      await fetch(`${API}/xyz/open-web`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ url: `https://www.xiaoyuzhoufm.com/episode/${detailItem.eid}` }),
      })
    } catch {
      flash('无法打开浏览器')
    }
  }

  const toggleFavorite = useCallback((item) => {
    const favorite = !item.favorite
    setItems((list) => list.map((entry) => (entry.id === item.id ? { ...entry, favorite } : entry)))
    sendJSON(`${API}/episodes/${item.id}/favorite`, 'PUT', { favorite }).catch((error) => flash(error.message))
  }, [flash])

  const removeEpisodes = async (ids) => {
    if (!ids.length) return
    if (!(await askConfirm({ title: '移除单集', message: `从播放器移除 ${ids.length} 集？只删索引，不会动源文件。`, confirmLabel: '移除' }))) return
    for (const id of ids) {
      try {
        await fetch(`${API}/episodes/${id}`, { method: 'DELETE' })
      } catch {
        /* ignore */
      }
    }
    setItems((list) => list.filter((entry) => !ids.includes(entry.id)))
    setSelected([])
    if (ids.includes(detailId)) setDetailId(null)
    flash(`已移除 ${ids.length} 集，源文件未动`)
  }

  const ordered = useMemo(() => {
    const list = [...items]
    if (sort === 'title') list.sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN'))
    else if (sort === 'duration') list.sort((a, b) => (b.duration || 0) - (a.duration || 0))
    else list.sort((a, b) => b.mtime - a.mtime)
    return list
  }, [items, sort])

  // 选中根文件夹后逐层往下钻：subDir 是当前目录相对根文件夹的路径（'' 就是根目录本身），
  // 服务端已经算好每个单集的 rel，前端不用再拼绝对路径，Windows 上也不会踩分隔符的坑。
  const currentRel = folderView ? subDir : ''
  const dirItems = useMemo(
    () => (folderView ? items.filter((item) => item.root === folderView) : []),
    [items, folderView],
  )
  const childDirs = useMemo(
    () => (folderView ? buildChildDirs(dirItems, currentRel) : []),
    [dirItems, folderView, currentRel],
  )

  const activeWorkspace = useMemo(
    () => (workspaceView ? folderTags.find((tag) => tag.id === workspaceView) || null : null),
    [workspaceView, folderTags],
  )
  const activeWorkspaceFolders = useMemo(
    () => (activeWorkspace ? folders.filter((folder) => folderTagMap[folder] === activeWorkspace.id) : []),
    [activeWorkspace, folders, folderTagMap],
  )
  const activeWorkspaceFolderSet = useMemo(() => new Set(activeWorkspaceFolders), [activeWorkspaceFolders])
  const usedFolderColors = useMemo(() => {
    const scopeFolders = activeWorkspace ? activeWorkspaceFolders : folders
    const used = new Set(scopeFolders.map((folder) => folderColors[folder]).filter(Boolean))
    return TAG_COLORS.filter((c) => used.has(c.id))
  }, [activeWorkspace, activeWorkspaceFolders, folders, folderColors])
  const availableGroupModes = useMemo(
    () => (workspaceView ? EPISODE_GROUP_MODES.filter((mode) => mode.id !== 'workspace') : EPISODE_GROUP_MODES),
    [workspaceView],
  )
  const effectiveGroupBy = availableGroupModes.some((mode) => mode.id === groupBy) ? groupBy : 'none'

  const changeGroupBy = useCallback((next) => {
    setGroupBy(next)
    setCollapsedEpGroups({})
    try {
      window.localStorage.setItem('podwave:groupBy', next)
    } catch {
      /* ignore */
    }
  }, [])

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase()
    let result = ordered.filter((item) => {
      // 选中某个文件夹时只看这个文件夹里的内容；选中工作区时只看工作区里归类的文件夹内容。
      if (folderView && item.root !== folderView) return false
      if (folderView) {
        // 只看当前这一层：子目录里的内容要点进去才出现，避免所有目录的音频混在一起。
        if ((item.rel || '') !== currentRel) return false
      } else if (workspaceView) {
        if (!item.root || !activeWorkspaceFolderSet.has(item.root)) return false
      }
      if (text && !`${item.title} ${item.artist} ${item.album}`.toLowerCase().includes(text)) return false
      const saved = progress[item.id]
      const pos = saved?.position || 0
      const total = item.duration || 0
      const ratio = total ? pos / total : 0
      if (view === 'inprogress') return pos > 5 && ratio < 0.97
      if (view === 'finished') return ratio >= 0.97
      if (filter === 'unheard') return pos <= 5
      if (filter === 'transcribed') return Boolean(item.hasTranscript)
      if (filter === 'translated') return Boolean(item.hasTranslation)
      if (filter === 'favorites') return Boolean(item.favorite)
      return true
    })
    if (!folderView && !workspaceView && tagFilter) {
      result = filterEpisodesByTag(result, tagFilter, folderTags, folderTagMap)
    }
    if (!folderView && colorFilter) {
      result = filterEpisodesByColor(result, colorFilter, folderColors)
    }
    return result
  }, [
    ordered,
    query,
    view,
    filter,
    progress,
    folderView,
    workspaceView,
    activeWorkspaceFolderSet,
    currentRel,
    tagFilter,
    colorFilter,
    folderTags,
    folderTagMap,
    folderColors,
  ])

  const episodeGroups = useMemo(
    () => (!folderView && effectiveGroupBy !== 'none'
      ? groupEpisodes(visible, {
        groupBy: effectiveGroupBy,
        folders: activeWorkspace ? activeWorkspaceFolders : folders,
        folderTags,
        folderTagMap,
        folderColors,
        folderNames,
        fallbackFolderLabel: shortPath,
      })
      : []),
    [
      folderView,
      effectiveGroupBy,
      visible,
      activeWorkspace,
      activeWorkspaceFolders,
      folders,
      folderTags,
      folderTagMap,
      folderColors,
      folderNames,
    ],
  )

  const unTranscribed = useMemo(() => visible.filter((item) => !item.hasTranscript || item.partialTranscript), [visible])

  const inProgressItems = useMemo(() => {
    return items
      .filter((item) => {
        const saved = progress[item.id]
        if (!saved || !saved.position || saved.position < 5) return false
        return item.duration ? saved.position / item.duration < 0.97 : true
      })
      .sort((a, b) => (progress[b.id]?.updatedAt || 0) - (progress[a.id]?.updatedAt || 0))
  }, [items, progress])

  const continueList = useMemo(() => inProgressItems.slice(0, 4), [inProgressItems])

  const totalSeconds = useMemo(() => items.reduce((sum, item) => sum + (item.duration || 0), 0), [items])
  const totalHours = Math.round((totalSeconds / 3600) * 10) / 10

  const folderLabel = useCallback((folder) => (folder && folderNames[folder]) || shortPath(folder), [folderNames])

  // 面包屑：根文件夹 → 逐层子目录，点任意一段跳回去。
  const crumbs = useMemo(
    () => (folderView ? crumbsFor(folderLabel(folderView), currentRel) : []),
    [folderView, folderLabel, currentRel],
  )

  const viewTitle = folderView
    ? crumbs.length > 1 ? crumbs[crumbs.length - 1].label : folderLabel(folderView)
    : activeWorkspace
      ? activeWorkspace.name
      : view === 'inprogress'
        ? '继续收听'
        : view === 'finished'
          ? '已播完'
          : view === 'xyz'
            ? '小宇宙'
            : view === 'live'
              ? '实时记录'
              : '全部单集'

  const activeTranscribeIds = useMemo(
    () => new Set(activeJobs.filter((job) => job.type === 'transcribe').map((job) => job.episodeId)),
    [activeJobs],
  )
  const folderScopeItems = useMemo(
    () => (folderView
      ? itemsUnderDir(dirItems, currentRel)
      : activeWorkspace
        ? items.filter((item) => item.root && activeWorkspaceFolderSet.has(item.root))
        : []),
    [folderView, dirItems, currentRel, activeWorkspace, items, activeWorkspaceFolderSet],
  )
  const folderActiveItems = useMemo(
    () => folderScopeItems.filter((item) => activeTranscribeIds.has(item.id)),
    [folderScopeItems, activeTranscribeIds],
  )
  const folderPendingItems = useMemo(
    () => folderScopeItems.filter((item) => (!item.hasTranscript || item.partialTranscript) && !activeTranscribeIds.has(item.id)),
    [folderScopeItems, activeTranscribeIds],
  )
  const folderTranslateTarget = trTarget === 'en' ? 'en' : (trConfig?.target === 'en' ? 'en' : 'zh')
  const folderTranslateLabel = folderTranslateTarget === 'en' ? '英文' : '中文'
  const activeTranslateIds = useMemo(
    () => new Set(
      activeJobs
        .filter((job) => job.type === 'translate' && (job.target || 'zh') === folderTranslateTarget)
        .map((job) => job.episodeId),
    ),
    [activeJobs, folderTranslateTarget],
  )
  const folderTranslatePendingItems = useMemo(
    () => folderScopeItems.filter((item) => {
      if (activeTranscribeIds.has(item.id) || activeTranslateIds.has(item.id)) return false
      if (!item.hasTranscript || item.partialTranscript) return true
      return !(item.translations || []).includes(folderTranslateTarget)
    }),
    [folderScopeItems, activeTranscribeIds, activeTranslateIds, folderTranslateTarget],
  )
  const detailItem = detailId ? (items.find((item) => item.id === detailId) || (current?.id === detailId ? current : null)) : null
  const subline = loading
    ? '正在读取媒体库…'
    : view === 'live'
      ? `${liveHistory.length} 条已保存的实时字幕`
      : scan.running
        ? '正在扫描文件夹…'
        : folderView
          ? `${visible.length} 集${childDirs.length ? ` · ${childDirs.length} 个子文件夹` : ''} · 只看这一层`
          : activeWorkspace
            ? `${visible.length} 集 · ${activeWorkspaceFolders.length} 个文件夹 · 逻辑工作区（不改变本地路径）`
            : `${visible.length} 集 · 共 ${totalHours} 小时 · ${folders.length} 个文件夹`

  const currentIndex = useMemo(() => {
    if (!current) return -1
    return ordered.findIndex((item) => item.id === current.id)
  }, [ordered, current])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (!currentRef.current) {
      const first = visible[0] || ordered[0]
      if (first) selectEpisode(first, true)
      return
    }
    if (audio.paused) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [visible, ordered])

  const selectEpisode = useCallback((item, autoplay = true, startAt) => {
    const audio = audioRef.current
    if (!audio || !item) return
    if (currentRef.current && currentRef.current.id === item.id) {
      if (autoplay) togglePlay()
      return
    }
    if (currentRef.current && !audio.ended && audio.currentTime > 1) {
      saveProgress(currentRef.current.id, audio.currentTime, audio.duration || durationRef.current, true)
    }
    currentRef.current = item
    setCurrent(item)
    setDetailId((prev) => (prev ? item.id : prev))
    setDuration(item.duration || 0)
    const start = episodeStartPosition(progress[item.id]?.position, item.duration, startAt)
    pendingSeekRef.current = start
    setPosition(start)
    if (item.source === 'xyz') {
      audio.src = mediaBaseRef.current
        ? `${mediaBaseRef.current}/xyz/${item.id.slice(3)}/audio`
        : `${API}/episodes/${item.id}/audio`
    } else {
      audio.src = mediaBaseRef.current
        ? `${mediaBaseRef.current}/episodes/${item.id}/audio`
        : `${API}/episodes/${item.id}/audio`
    }
    audio.load()
    audio.playbackRate = settingsRef.current.rate || 1
    audio.volume = settingsRef.current.volume ?? 0.9
    if (autoplay) audio.play().catch(() => {})
    patchSettings({ lastEpisodeId: item.id })
  }, [progress, saveProgress, patchSettings, togglePlay])

  const playXyz = useCallback(async (episode) => {
    const endpoint = episode.public ? `${API}/xyz/public/play` : `${API}/xyz/episodes/${encodeURIComponent(episode.eid)}/play`
    const payload = episode.public ? { pid: episode.pid, eid: episode.eid } : {}
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || '打开单集失败')
    await loadLibrary()
    selectEpisode(data.item, true)
  }, [loadLibrary, selectEpisode])

  useEffect(() => {
    const text = query.trim()
    if (text.length < 2) {
      setHits([])
      return undefined
    }
    const timer = window.setTimeout(() => {
      getJSON(`${API}/search?q=${encodeURIComponent(text)}`)
        .then((data) => setHits(Array.isArray(data.items) ? data.items : []))
        .catch(() => setHits([]))
    }, 250)
    return () => window.clearTimeout(timer)
  }, [query])

  const openEpisode = useCallback((item, autoplay = true, startAt) => {
    if (!item) return
    selectEpisode(item, autoplay, startAt)
    setDetailId(item.id)
  }, [selectEpisode])

  const seekTo = useCallback((value) => {
    const audio = audioRef.current
    if (!audio || !currentRef.current) return
    const raw = Number(value)
    if (!Number.isFinite(raw)) return
    const fallback = Number(durationRef.current) || 0
    const total = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : fallback
    const target = Math.max(0, total > 0 ? Math.min(raw, total) : raw)
    // 元数据加载中连续点选同集不同命中时，以最后一次定位为准。
    if (audio.readyState === 0) {
      pendingSeekRef.current = target
      setPosition(target)
      return
    }
    try {
      audio.currentTime = target
    } catch {
      // 元数据还没就绪时赋值可能抛错，等 loadedmetadata 后再恢复
      pendingSeekRef.current = target
      setPosition(target)
      return
    }
    setPosition(target)
    saveProgress(currentRef.current.id, target, total || fallback, true)
  }, [saveProgress])

  const jumpToHit = useCallback((hit) => {
    const item = items.find((entry) => entry.id === hit.episodeId)
    if (!item) return
    if (currentRef.current?.id === hit.episodeId) {
      seekTo(hit.start)
      setDetailId(item.id)
      return
    }
    openEpisode(item, false, hit.start)
  }, [items, openEpisode, seekTo])

  const seekRatio = useCallback((event) => {
    const el = seekRef.current
    if (!el) return null
    const rect = el.getBoundingClientRect()
    if (!rect.width) return null
    return Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  }, [])

  const seekAtEvent = useCallback((event) => {
    const ratio = seekRatio(event)
    const total = Number.isFinite(durationRef.current) && durationRef.current > 0
      ? durationRef.current
      : (Number.isFinite(audioRef.current?.duration) ? audioRef.current.duration : 0)
    if (ratio == null || !total) return
    seekTo(ratio * total)
  }, [seekRatio, seekTo])

  const onSeekPointerDown = useCallback((event) => {
    event.preventDefault()
    seekDraggingRef.current = true
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch {}
    seekAtEvent(event)
  }, [seekAtEvent])

  const onSeekPointerMove = useCallback((event) => {
    if (!seekDraggingRef.current) return
    seekAtEvent(event)
  }, [seekAtEvent])

  const onSeekPointerUp = useCallback((event) => {
    seekDraggingRef.current = false
    try { event.currentTarget.releasePointerCapture(event.pointerId) } catch {}
  }, [])

  const onSeekKeyDown = useCallback((event) => {
    const audio = audioRef.current
    if (!audio) return
    const step = event.shiftKey ? 30 : 5
    if (event.key === 'ArrowLeft') { event.preventDefault(); seekTo((audio.currentTime || 0) - step) }
    if (event.key === 'ArrowRight') { event.preventDefault(); seekTo((audio.currentTime || 0) + step) }
    if (event.key === 'Home') { event.preventDefault(); seekTo(0) }
    if (event.key === 'End') { event.preventDefault(); seekTo(Number.isFinite(audio.duration) ? audio.duration : 0) }
  }, [seekTo])

  const skip = useCallback((delta) => {
    const audio = audioRef.current
    if (!audio || !currentRef.current) return
    const next = Math.max(0, Math.min((audio.currentTime || 0) + delta, (audio.duration || durationRef.current || 0) - 1))
    audio.currentTime = next
    setPosition(next)
  }, [])

  const stepEpisode = useCallback((direction) => {
    if (!ordered.length) return
    const index = currentRef.current ? ordered.findIndex((item) => item.id === currentRef.current.id) : -1
    const nextIndex = (index + direction + ordered.length) % ordered.length
    selectEpisode(ordered[nextIndex], true)
  }, [ordered, selectEpisode])

  const pickRate = useCallback((next) => {
    const audio = audioRef.current
    if (audio) audio.playbackRate = next
    patchSettings({ rate: next })
    setRateOpen(false)
  }, [patchSettings])

  useEffect(() => {
    if (!rateOpen) return
    const close = (event) => {
      if (event.type === 'keydown' && event.key !== 'Escape') return
      if (event.type === 'pointerdown' && event.target.closest?.('.rate-wrap')) return
      setRateOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [rateOpen])

  useEffect(() => {
    if (!sleepAt) return undefined
    const tick = () => {
      const remain = Math.max(0, Math.round((sleepAt - Date.now()) / 1000))
      setSleepRemaining(remain)
      if (remain <= 0) {
        const audio = audioRef.current
        if (audio && !audio.paused) audio.pause()
        setSleepAt(0)
        setSleepMinutes(0)
        flash('睡眠定时结束，已暂停')
      }
    }
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [sleepAt, flash])

  useEffect(() => {
    if (!sleepOpen) return undefined
    const close = (event) => {
      if (event.type === 'keydown' && event.key !== 'Escape') return
      if (event.type === 'pointerdown' && event.target.closest?.('.sleep-wrap')) return
      setSleepOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [sleepOpen])

  const pickSleep = useCallback((value) => {
    setSleepOpen(false)
    if (value === 'off') {
      setSleepAt(0)
      setSleepMinutes(0)
      setSleepRemaining(0)
      return
    }
    if (value === 'end') {
      setSleepAt(0)
      setSleepMinutes(-1)
      setSleepRemaining(0)
      flash('本集播完自动暂停')
      return
    }
    setSleepMinutes(value)
    setSleepAt(Date.now() + value * 60000)
    flash(`将在 ${value} 分钟后暂停`)
  }, [flash])

  const changeVolume = useCallback((value) => {
    const volume = Math.max(0, Math.min(1, value))
    const audio = audioRef.current
    if (audio) audio.volume = volume
    patchSettings({ volume })
  }, [patchSettings])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    const volume = settingsRef.current.volume > 0 ? 0 : 0.9
    if (audio) audio.volume = volume
    patchSettings({ volume })
  }, [patchSettings])

  const onTimeUpdate = () => {
    const audio = audioRef.current
    if (!audio || !currentRef.current) return
    const now = performance.now()
    if (now - (lastTickRef.current || 0) < 400) return
    lastTickRef.current = now
    setPosition(audio.currentTime)
    saveProgress(currentRef.current.id, audio.currentTime, audio.duration || durationRef.current)
  }

  const onLoadedMetadata = () => {
    const audio = audioRef.current
    const item = currentRef.current
    if (!audio || !item) return
    const total = Number.isFinite(audio.duration) ? audio.duration : item.duration || 0
    setDuration(total)
    const seekToValue = pendingSeekRef.current
    pendingSeekRef.current = 0
    if (seekToValue > 0 && seekToValue < total) {
      audio.currentTime = seekToValue
      setPosition(seekToValue)
    }
  }

  const onEnded = () => {
    const audio = audioRef.current
    if (currentRef.current) {
      saveProgress(currentRef.current.id, audio?.duration || durationRef.current || 0, audio?.duration || durationRef.current || 0, true)
    }
    if (sleepMinutes === -1) {
      setSleepMinutes(0)
      setSleepAt(0)
      setSleepRemaining(0)
      flash('本集结束，已暂停')
      return
    }
    stepEpisode(1)
  }

  const folderCounts = useMemo(() => {
    const map = new Map()
    for (const item of items) {
      if (!item?.root) continue
      map.set(item.root, (map.get(item.root) || 0) + 1)
    }
    return map
  }, [items])

  const rescanLibrary = async () => {
    await sendJSON(`${API}/scan`, 'POST', {})
    await loadLibrary()
    flash('正在重新扫描媒体库')
  }

  const addFolder = async (folderPath) => {
    await sendJSON(`${API}/folders`, 'POST', { path: folderPath })
    await loadLibrary()
    flash('已添加文件夹，正在扫描')
  }

  const pickFolder = async () => {
    const res = await fetch(`${API}/pick-folder`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || '打开系统选择器失败')
    return data
  }

  const onDragOver = (event) => {
    if (draggedFolderRef.current) return
    const types = [...(event.dataTransfer?.types || [])]
    if (types.includes(FOLDER_DRAG_MIME) || !types.includes('Files')) return
    event.preventDefault()
    if (!dragging) setDragging(true)
  }

  const onDragLeave = (event) => {
    if (event.currentTarget.contains(event.relatedTarget)) return
    setDragging(false)
  }

  const handleDropFiles = async (dataTransfer) => {
    const direct = dropPaths(dataTransfer)
    if (direct.length) {
      try {
        const result = await sendJSON(`${API}/import/paths`, 'POST', { paths: direct })
        await loadLibrary()
        flash(importSummary(result))
      } catch (err) {
        setError(err.message)
      }
      return
    }
    const files = [...(dataTransfer?.files || [])]
    const uploads = files.filter((file) => file.size > 0)
    if (!uploads.length) {
      flash('没有可上传的文件。如果是文件夹，请用「选择文件夹」')
      return
    }
    const batch = `drop-${Date.now()}`
    let folder = ''
    let ok = 0
    let firstError = ''
    for (const file of uploads) {
      try {
        const res = await fetch(`${API}/import/upload?name=${encodeURIComponent(file.name)}&batch=${batch}`, { method: 'POST', body: file })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || !data?.folder) throw new Error(data?.error || '上传失败')
        folder = data.folder
        ok += 1
      } catch (err) {
        firstError ||= err.message || '上传失败'
      }
    }
    const skipped = files.length - ok
    const reason = firstError && skipped > 1 ? `首个错误：${firstError}` : firstError || '空文件或文件夹'
    const note = skipped ? `；跳过 ${skipped} 项（${reason}）` : ''
    if (!ok) {
      setError(`导入失败${note}`)
      return
    }
    try {
      await sendJSON(`${API}/folders`, 'POST', { path: folder })
    } catch (err) {
      setError(`已上传 ${ok} 个音频，但添加到媒体库失败：${err.message}${note}`)
      return
    }
    try {
      await loadLibrary()
      flash(`已导入 ${ok} 个音频${note}`)
    } catch (err) {
      setError(`已添加文件夹，但刷新媒体库失败：${err.message}${note}`)
    }
  }

  const onDrop = async (event) => {
    event.preventDefault()
    setDragging(false)
    if (draggedFolderRef.current) return
    const types = [...(event.dataTransfer?.types || [])]
    if (types.includes(FOLDER_DRAG_MIME) || !types.includes('Files')) return
    await handleDropFiles(event.dataTransfer)
  }

  const startRenameFolder = useCallback((folder) => {
    renameSettledRef.current = false
    setEditingFolder(folder)
    setFolderDraft(folderNames[folder] || shortPath(folder))
  }, [folderNames])

  const cancelRenameFolder = useCallback(() => {
    renameSettledRef.current = true
    setEditingFolder('')
    setFolderDraft('')
  }, [])

  const commitRenameFolder = useCallback(async (folder, rawName) => {
    if (renameSettledRef.current) return
    renameSettledRef.current = true
    setEditingFolder('')
    setFolderDraft('')
    const trimmed = String(rawName || '').trim().slice(0, 80)
    const currentCustom = folderNames[folder] || ''
    const defaultLabel = shortPath(folder)
    if ((!currentCustom && trimmed === defaultLabel) || (currentCustom && trimmed === currentCustom) || (!currentCustom && !trimmed)) {
      return
    }
    const nextName = trimmed === defaultLabel ? '' : trimmed
    try {
      const res = await sendJSON(`${API}/folders`, 'PATCH', { path: folder, name: nextName })
      setFolderNames(res.folderNames || {})
      flash(nextName ? `已重命名为「${nextName}」` : '已恢复默认文件夹名称')
    } catch (err) {
      setError(err.message)
    }
  }, [folderNames, flash])

  const removeFolder = async (folderPath, opts = {}) => {
    if (!opts?.skipConfirm && !(await askConfirm({ title: '移除文件夹', message: `从媒体库移除这个文件夹？\n${folderPath}\n\n不会删除你的文件。`, confirmLabel: '移除' }))) return
    try {
      const res = await sendJSON(`${API}/folders`, 'DELETE', { path: folderPath })
      setFolderView((prev) => (prev === folderPath ? '' : prev))
      setFolderMenuPath((prev) => (prev === folderPath ? '' : prev))
      if (editingFolder === folderPath) cancelRenameFolder()
      if (res?.folderNames) setFolderNames(res.folderNames)
      if (res?.folderTags) setFolderTags(res.folderTags)
      if (res?.folderTagMap) setFolderTagMap(res.folderTagMap)
      if (res?.folderColors) setFolderColors(res.folderColors)
      await loadLibrary()
      flash('已移除文件夹')
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    if (!folderMenuPath) return undefined
    const onPointerDown = (event) => {
      if (event.target?.closest?.('.folder-meta-popover, .slot-bar, .folder-tag-btn')) return
      setFolderMenuPath('')
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setFolderMenuPath('')
    }
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [folderMenuPath])

  const folderLayout = useMemo(
    () => groupFoldersByTag(folders, folderTags, folderTagMap),
    [folders, folderTags, folderTagMap],
  )

  const changeFolderColor = useCallback(async (folder, color) => {
    setFolderColors((prev) => {
      const next = { ...prev }
      if (color) next[folder] = color
      else delete next[folder]
      return next
    })
    try {
      const res = await sendJSON(`${API}/folders`, 'PATCH', { path: folder, color })
      if (res?.folderColors) setFolderColors(res.folderColors)
    } catch (err) {
      await loadLibrary().catch(() => {})
      setError(err.message)
    }
  }, [loadLibrary])

  const assignFolderWorkspace = useCallback(async (folder, tagId) => {
    setFolderTagMap((prev) => {
      const next = { ...prev }
      if (tagId) next[folder] = tagId
      else delete next[folder]
      return next
    })
    if (tagId) {
      setCollapsedTags((prev) => (prev[tagId] ? { ...prev, [tagId]: false } : prev))
    }
    try {
      const res = await sendJSON(`${API}/folders`, 'PATCH', { path: folder, tagId })
      if (res?.folderTagMap) setFolderTagMap(res.folderTagMap)
    } catch (err) {
      await loadLibrary().catch(() => {})
      setError(err.message)
    }
  }, [loadLibrary])

  const createTag = useCallback(async (event) => {
    event?.preventDefault?.()
    const name = newTagName.trim().slice(0, 40)
    if (!name) {
      flash('请输入工作区名称')
      return
    }
    try {
      const res = await sendJSON(`${API}/folder-tags`, 'POST', { name, color: newTagColor })
      setFolderTags(res.folderTags || [])
      setFolderTagMap(res.folderTagMap || {})
      setNewTagName('')
      setCreatingTag(false)
      const idx = TAG_COLORS.findIndex((c) => c.id === newTagColor)
      setNewTagColor(TAG_COLORS[(idx + 1) % TAG_COLORS.length].id)
      const targetFolder = pendingWorkspaceFolder
      setPendingWorkspaceFolder('')
      if (targetFolder && res.tag?.id) {
        await assignFolderWorkspace(targetFolder, res.tag.id)
        flash(`已创建工作区「${name}」并归入文件夹`)
      } else {
        flash(`已创建工作区「${name}」`)
      }
    } catch (err) {
      setError(err.message)
    }
  }, [newTagName, newTagColor, pendingWorkspaceFolder, assignFolderWorkspace, flash])

  const startRenameTag = useCallback((tag) => {
    tagRenameSettledRef.current = false
    setEditingTagId(tag.id)
    setTagDraft(tag.name)
    setColorPickerTagId('')
  }, [])

  const cancelRenameTag = useCallback(() => {
    tagRenameSettledRef.current = true
    setEditingTagId('')
    setTagDraft('')
  }, [])

  const commitRenameTag = useCallback(async (tag, rawName) => {
    if (tagRenameSettledRef.current) return
    tagRenameSettledRef.current = true
    setEditingTagId('')
    setTagDraft('')
    const trimmed = String(rawName || '').trim().slice(0, 40)
    if (!trimmed || trimmed === tag.name) return
    try {
      const res = await sendJSON(`${API}/folder-tags/${encodeURIComponent(tag.id)}`, 'PATCH', { name: trimmed })
      setFolderTags(res.folderTags || [])
      setFolderTagMap(res.folderTagMap || {})
      flash(`工作区已重命名为「${trimmed}」`)
    } catch (err) {
      setError(err.message)
    }
  }, [flash])

  const changeTagColor = useCallback(async (tagId, color) => {
    setColorPickerTagId('')
    setFolderTags((prev) => prev.map((t) => (t.id === tagId ? { ...t, color } : t)))
    try {
      const res = await sendJSON(`${API}/folder-tags/${encodeURIComponent(tagId)}`, 'PATCH', { color })
      setFolderTags(res.folderTags || [])
    } catch (err) {
      await loadLibrary().catch(() => {})
      setError(err.message)
    }
  }, [loadLibrary])

  const deleteTag = useCallback(async (tag, memberCount) => {
    if (memberCount > 0) {
      const ok = await askConfirm({
        title: '删除工作区',
        message: `删除工作区「${tag.name}」？\n里面的 ${memberCount} 个文件夹会回到「未归类」，本地文件不会被移动或删除。`,
        confirmLabel: '删除工作区',
        danger: true,
      })
      if (!ok) return
    }
    try {
      const res = await sendJSON(`${API}/folder-tags/${encodeURIComponent(tag.id)}`, 'DELETE')
      setFolderTags(res.folderTags || [])
      setFolderTagMap(res.folderTagMap || {})
      if (colorPickerTagId === tag.id) setColorPickerTagId('')
      if (editingTagId === tag.id) cancelRenameTag()
      if (tagFilter === tag.id) setTagFilter('')
      if (workspaceView === tag.id) setWorkspaceView('')
      flash(`已删除工作区「${tag.name}」`)
    } catch (err) {
      setError(err.message)
    }
  }, [colorPickerTagId, editingTagId, tagFilter, workspaceView, cancelRenameTag, flash])

  const setDropTarget = useCallback((next) => {
    setDropIndicator((prev) => {
      if (prev === next) return prev
      if (
        prev &&
        next &&
        prev.type === next.type &&
        prev.folder === next.folder &&
        prev.position === next.position &&
        prev.tagId === next.tagId
      ) {
        return prev
      }
      return next
    })
  }, [])

  const clearFolderDrag = useCallback(() => {
    draggedFolderRef.current = ''
    setDraggingFolder('')
    setDropIndicator(null)
  }, [])

  const applyFolderMove = useCallback(async (moveSpec) => {
    const moved = computeFolderMove(folders, folderTagMap, moveSpec)
    if (!moved.changed) return
    setFolders(moved.folders)
    setFolderTagMap(moved.folderTagMap)
    if (moved.tagId) {
      setCollapsedTags((prev) => (prev[moved.tagId] ? { ...prev, [moved.tagId]: false } : prev))
    }
    try {
      const res = await sendJSON(`${API}/folders/order`, 'PUT', {
        folders: moved.folders,
        move: { path: moveSpec.folder, tagId: moved.tagId },
      })
      if (Array.isArray(res.folders)) setFolders(res.folders)
      if (res.folderTagMap) setFolderTagMap(res.folderTagMap)
      if (Array.isArray(res.folderTags)) setFolderTags(res.folderTags)
      if (res.folderColors) setFolderColors(res.folderColors)
    } catch (err) {
      await loadLibrary().catch(() => {})
      setError(err.message)
    }
  }, [folders, folderTagMap, loadLibrary])

  const handleGroupDragOver = (event, target) => {
    if (!draggedFolderRef.current) return
    event.preventDefault()
    event.stopPropagation()
    event.dataTransfer.dropEffect = 'move'
    setDropTarget(target)
  }

  const handleGroupDrop = (event, targetTagId) => {
    if (!draggedFolderRef.current && ![...(event.dataTransfer?.types || [])].includes(FOLDER_DRAG_MIME)) return
    event.preventDefault()
    event.stopPropagation()
    const source = draggedFolderRef.current || event.dataTransfer.getData(FOLDER_DRAG_MIME)
    clearFolderDrag()
    if (source) applyFolderMove({ folder: source, targetTagId })
  }

  const renderFolderItem = (folder) => {
    const count = folderCounts.get(folder) || 0
    const isEditing = editingFolder === folder
    const isMenuOpen = folderMenuPath === folder
    const folderColor = folderColors[folder] || ''
    const assignedWorkspaceId = folderTagMap[folder] || ''
    const label = folderLabel(folder)
    const isDropItem = dropIndicator?.type === 'folder' && dropIndicator.folder === folder
    const selectFolder = () => {
      setDetailId(null)
      setView('all')
      setFilter('all')
      setTagFilter('')
      setColorFilter('')
      setWorkspaceView('')
      setQuery('')
      setSubDir('')
      setFolderView((prev) => (prev === folder ? '' : folder))
    }
    return (
      <li
        key={folder}
        title={folder}
        draggable={!isEditing && !isMenuOpen}
        className={[
          folderView === folder ? 'is-active' : '',
          isEditing ? 'is-editing' : '',
          isMenuOpen ? 'is-menu-open' : '',
          draggingFolder === folder ? 'is-dragging' : '',
          isDropItem ? `is-drop-${dropIndicator.position}` : '',
        ].filter(Boolean).join(' ')}
        role="button"
        tabIndex={0}
        onDragStart={(event) => {
          if (isEditing || isMenuOpen) {
            event.preventDefault()
            return
          }
          draggedFolderRef.current = folder
          setDraggingFolder(folder)
          event.dataTransfer.effectAllowed = 'move'
          event.dataTransfer.setData(FOLDER_DRAG_MIME, folder)
          event.dataTransfer.setData('text/plain', folder)
        }}
        onDragOver={(event) => {
          if (!draggedFolderRef.current || draggedFolderRef.current === folder) return
          event.preventDefault()
          event.stopPropagation()
          event.dataTransfer.dropEffect = 'move'
          const rect = event.currentTarget.getBoundingClientRect()
          const position = event.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
          setDropTarget({ type: 'folder', folder, position })
        }}
        onDragLeave={(event) => {
          if (event.currentTarget.contains(event.relatedTarget)) return
          if (dropIndicator?.type === 'folder' && dropIndicator.folder === folder) {
            setDropTarget(null)
          }
        }}
        onDrop={(event) => {
          if (!draggedFolderRef.current && ![...(event.dataTransfer?.types || [])].includes(FOLDER_DRAG_MIME)) return
          event.preventDefault()
          event.stopPropagation()
          const source = draggedFolderRef.current || event.dataTransfer.getData(FOLDER_DRAG_MIME)
          const rect = event.currentTarget.getBoundingClientRect()
          const position = event.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
          clearFolderDrag()
          if (source && source !== folder) {
            applyFolderMove({ folder: source, targetFolder: folder, position })
          }
        }}
        onDragEnd={clearFolderDrag}
        onClick={() => {
          if (isEditing) return
          selectFolder()
        }}
        onKeyDown={(event) => {
          if (isEditing) return
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          selectFolder()
        }}
      >
        <div className="folder-item-row">
          <button
            type="button"
            className={`slot-bar ${folderColor ? 'is-colored' : ''}`}
            data-tag-color={folderColor || undefined}
            title={`颜色标签：${getTagColorLabel(folderColor)}（点击设置色标与工作区）`}
            aria-label={`设置 ${label} 颜色标签`}
            onClick={(event) => {
              event.stopPropagation()
              setColorPickerTagId('')
              setFolderMenuPath((prev) => (prev === folder ? '' : folder))
            }}
          />
          <span className="slot-info">
            {isEditing ? (
              <input
                className="folder-rename-input"
                type="text"
                value={folderDraft}
                autoFocus
                maxLength={80}
                aria-label="重命名文件夹"
                onFocus={(event) => event.target.select()}
                onClick={(event) => event.stopPropagation()}
                onChange={(event) => setFolderDraft(event.target.value)}
                onKeyDown={(event) => {
                  event.stopPropagation()
                  if (event.nativeEvent?.isComposing || event.keyCode === 229) return
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    commitRenameFolder(folder, event.currentTarget.value)
                  } else if (event.key === 'Escape') {
                    event.preventDefault()
                    cancelRenameFolder()
                  }
                }}
                onBlur={(event) => commitRenameFolder(folder, event.currentTarget.value)}
              />
            ) : (
              <span className="folder-name">{label}</span>
            )}
            <span className="slot-path">{count} 集</span>
          </span>
          {isEditing ? (
            <span className="folder-actions">
              <button
                type="button"
                className="folder-rename"
                title="保存"
                aria-label="保存文件夹名称"
                onMouseDown={(event) => event.preventDefault()}
                onClick={(event) => {
                  event.stopPropagation()
                  commitRenameFolder(folder, folderDraft)
                }}
              ><Icon name="check" size={13} /></button>
              <button
                type="button"
                className="folder-remove"
                title="取消"
                aria-label="取消重命名"
                onMouseDown={(event) => event.preventDefault()}
                onClick={(event) => {
                  event.stopPropagation()
                  cancelRenameFolder()
                }}
              >×</button>
            </span>
          ) : (
            <span className="folder-actions">
              <button
                type="button"
                className={`folder-tag-btn ${isMenuOpen ? 'is-on' : ''}`}
                data-tag-color={folderColor || undefined}
                title="色标与工作区"
                aria-label={`设置 ${label} 色标与工作区`}
                onClick={(event) => {
                  event.stopPropagation()
                  setColorPickerTagId('')
                  setFolderMenuPath((prev) => (prev === folder ? '' : folder))
                }}
              ><Icon name="tag" size={13} /></button>
              <button
                type="button"
                className="folder-rename"
                title="重命名"
                aria-label={`重命名 ${label}`}
                onClick={(event) => {
                  event.stopPropagation()
                  setFolderMenuPath('')
                  startRenameFolder(folder)
                }}
              ><Icon name="edit" size={13} /></button>
              <button
                type="button"
                className="folder-remove"
                title="移除"
                aria-label={`移除 ${label}`}
                onClick={(event) => {
                  event.stopPropagation()
                  removeFolder(folder)
                }}
              >×</button>
            </span>
          )}
        </div>
        {isMenuOpen ? (
          <div
            className="folder-meta-popover"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              event.stopPropagation()
              if (event.key === 'Escape') setFolderMenuPath('')
            }}
          >
            <div className="folder-meta-head">
              <span className="folder-meta-label">竖条色标</span>
              <button
                type="button"
                className="folder-meta-close"
                aria-label="关闭颜色与工作区面板"
                onClick={() => setFolderMenuPath('')}
              >×</button>
            </div>
            <div className="color-bar-row" role="radiogroup" aria-label={`选择「${label}」竖条颜色`}>
              <button
                type="button"
                className={`color-bar-swatch is-default ${!folderColor ? 'is-selected' : ''}`}
                title="默认绿"
                aria-label="默认绿"
                aria-checked={!folderColor}
                role="radio"
                onClick={() => changeFolderColor(folder, '')}
              />
              {TAG_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  data-tag-color={c.id}
                  className={`color-bar-swatch ${folderColor === c.id ? 'is-selected' : ''}`}
                  title={c.label}
                  aria-label={c.label}
                  aria-checked={folderColor === c.id}
                  role="radio"
                  onClick={() => changeFolderColor(folder, c.id)}
                />
              ))}
            </div>
            <div className="folder-meta-label">逻辑工作区</div>
            <div className="workspace-assign-row">
              <button
                type="button"
                className={`workspace-pill ${!assignedWorkspaceId ? 'is-selected' : ''}`}
                onClick={() => assignFolderWorkspace(folder, '')}
              >未归类</button>
              {folderTags.map((ws) => (
                <button
                  key={ws.id}
                  type="button"
                  data-tag-color={ws.color}
                  className={`workspace-pill ${assignedWorkspaceId === ws.id ? 'is-selected' : ''}`}
                  onClick={() => assignFolderWorkspace(folder, ws.id)}
                >
                  <span className="workspace-pill-dot" aria-hidden="true" />
                  <span>{ws.name}</span>
                </button>
              ))}
              <button
                type="button"
                className="workspace-pill is-add"
                onClick={() => {
                  setPendingWorkspaceFolder(folder)
                  setCreatingTag(true)
                  setFolderMenuPath('')
                }}
              >+ 新建工作区</button>
            </div>
          </div>
        ) : null}
      </li>
    )
  }

  const transcribeFolderAll = useCallback(async () => {
    if ((!folderView && !activeWorkspace) || folderBatchBusy) return
    const scopeUnit = activeWorkspace ? '工作区' : '文件夹'
    if (!folderScopeItems.length) {
      flash(`这个${scopeUnit}里还没有可听写的音频`)
      return
    }
    const cloud = (txSettings?.provider || 'api') === 'api'
    const costTip = cloud ? '走云端语音识别，按音频时长计费。' : '走本地模型转写，不花钱但会占用 CPU/GPU。'
    if (folderPendingItems.length > 0) {
      const skippedCount = folderScopeItems.length - folderPendingItems.length
      const lines = [`将「${viewTitle}」下还没听写的 ${folderPendingItems.length} 集${cloud ? '并行听写' : '加入转写队列'}？`]
      if (skippedCount > 0) lines.push(`已有字幕或已在队列中的 ${skippedCount} 集会自动跳过。`)
      lines.push('', costTip)
      const ok = await askConfirm({
        title: '全部听写',
        message: lines.join('\n'),
        confirmLabel: `开始听写（${folderPendingItems.length} 集）`,
      })
      if (!ok) return
      setFolderBatchBusy(true)
      try {
        await submitBatch(folderPendingItems.map((item) => item.id), { translate: false, openJobs: true })
      } finally {
        setFolderBatchBusy(false)
      }
      return
    }
    if (folderActiveItems.length > 0) {
      setJobsOpen(true)
      flash(`这个${scopeUnit}有 ${folderActiveItems.length} 集正在听写队列中`)
      return
    }
    const ok = await askConfirm({
      title: '全部重新听写',
      message: [
        `「${viewTitle}」下的 ${folderScopeItems.length} 集都已经有字幕了。要全部覆盖重新听写吗？`,
        '',
        costTip,
      ].join('\n'),
      confirmLabel: `全部重听（${folderScopeItems.length} 集）`,
    })
    if (!ok) return
    setFolderBatchBusy(true)
    try {
      await submitBatch(folderScopeItems.map((item) => item.id), { force: true, translate: false, openJobs: true })
    } finally {
      setFolderBatchBusy(false)
    }
  }, [folderView, activeWorkspace, folderBatchBusy, folderScopeItems, folderPendingItems, folderActiveItems, viewTitle, txSettings, submitBatch, flash])

  const transcribeAndTranslateFolderAll = useCallback(async () => {
    if ((!folderView && !activeWorkspace) || folderBatchBusy) return
    const scopeUnit = activeWorkspace ? '工作区' : '文件夹'
    if (!folderScopeItems.length) {
      flash(`这个${scopeUnit}里还没有可听写的音频`)
      return
    }
    const asrCloud = (txSettings?.provider || 'api') === 'api'
    const trLocal = (trConfig?.provider || 'dsh') === 'local'
    const costTip = asrCloud
      ? '走云端语音识别 + 翻译，会消耗识别与模型调用额度。'
      : (trLocal ? '走本地模型转写与翻译，不花钱但会占用 CPU/GPU。' : '走本地模型转写 + 云端模型翻译。')

    if (folderTranslatePendingItems.length > 0) {
      const needTranscribeCount = folderTranslatePendingItems.filter((item) => !item.hasTranscript || item.partialTranscript).length
      const needTranslateOnlyCount = folderTranslatePendingItems.length - needTranscribeCount
      const skippedCount = folderScopeItems.length - folderTranslatePendingItems.length
      const lines = [`将「${viewTitle}」下待处理的 ${folderTranslatePendingItems.length} 集加入${asrCloud || !trLocal ? '并行' : ''}队列（目标语言：${folderTranslateLabel}）？`]
      if (needTranscribeCount > 0 && needTranslateOnlyCount > 0) {
        lines.push(`其中 ${needTranscribeCount} 集听写并自动翻译，${needTranslateOnlyCount} 集已有字幕将直接${trLocal ? '依次' : '并行'}补翻。`)
      } else if (needTranscribeCount > 0) {
        lines.push(`共 ${needTranscribeCount} 集将${asrCloud ? '并行' : '依次'}完成听写并自动翻译成${folderTranslateLabel}。`)
      } else {
        lines.push(`这 ${needTranslateOnlyCount} 集已有字幕，将只${trLocal ? '依次' : '并行'}补翻成${folderTranslateLabel}，不重复听写。`)
      }
      if (skippedCount > 0) lines.push(`已有字幕和译文或已在队列中的 ${skippedCount} 集会自动跳过。`)
      lines.push('', costTip)
      const ok = await askConfirm({
        title: '全部听写加翻译',
        message: lines.join('\n'),
        confirmLabel: `开始听写+翻译（${folderTranslatePendingItems.length} 集）`,
      })
      if (!ok) return
      setFolderBatchBusy(true)
      try {
        await submitBatch(folderTranslatePendingItems.map((item) => item.id), {
          translate: true,
          target: folderTranslateTarget,
          openJobs: true,
        })
      } finally {
        setFolderBatchBusy(false)
      }
      return
    }

    if (folderActiveItems.length > 0) {
      setJobsOpen(true)
      flash(`这个${scopeUnit}有 ${folderActiveItems.length} 集正在处理队列中`)
      return
    }

    const ok = await askConfirm({
      title: '全部重新听写加翻译',
      message: [
        `「${viewTitle}」下的 ${folderScopeItems.length} 集都已经有字幕和${folderTranslateLabel}译文了。要全部覆盖重新听写并重翻吗？`,
        '',
        costTip,
      ].join('\n'),
      confirmLabel: `全部重听+重翻（${folderScopeItems.length} 集）`,
    })
    if (!ok) return
    setFolderBatchBusy(true)
    try {
      await submitBatch(folderScopeItems.map((item) => item.id), {
        force: true,
        translate: true,
        target: folderTranslateTarget,
        openJobs: true,
      })
    } finally {
      setFolderBatchBusy(false)
    }
  }, [
    folderView,
    activeWorkspace,
    folderBatchBusy,
    folderScopeItems,
    folderTranslatePendingItems,
    folderActiveItems,
    folderTranslateTarget,
    folderTranslateLabel,
    viewTitle,
    txSettings,
    trConfig,
    submitBatch,
    flash,
  ])

  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.code === 'Space') { event.preventDefault(); togglePlay() }
      else if (event.key === 'ArrowRight') { event.preventDefault(); skip(15) }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); skip(-15) }
      else if (event.key === 'ArrowUp') { event.preventDefault(); changeVolume(settingsRef.current.volume + 0.05) }
      else if (event.key === 'ArrowDown') { event.preventDefault(); changeVolume(settingsRef.current.volume - 0.05) }
      else if (event.key === '/') { event.preventDefault(); document.querySelector('.search input')?.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [togglePlay, skip, changeVolume])

  const isFinished = (item) => {
    const saved = progress[item.id]
    if (!saved || !item.duration) return false
    return saved.position / item.duration >= 0.97
  }

  const progressPct = (item) => {
    const saved = progress[item.id]
    if (!saved || !item.duration) return 0
    return Math.min(100, Math.max(0, (saved.position / item.duration) * 100))
  }

  const renderGlobalTools = () => (
    <>
      <button
        className={`tool-btn ${liveStatus !== 'idle' ? 'is-on is-live' : ''}`}
        onClick={() => {
          if (liveStatus === 'idle') startLive()
          else if (liveStatus === 'listening') stopLive()
          else if (liveStatus === 'asking') finishLive(true)
        }}
        disabled={liveStatus === 'starting' || liveStatus === 'saving'}
        title={liveStatus === 'idle' ? '实时字幕：听系统正在播放的声音（YouTube、直播、会议都能用）' : liveStatus === 'asking' ? '结束并保存这次字幕' : '停止并关闭实时字幕'}
      >
        <span className="live-dot" aria-hidden="true" />
        <span>{liveStatus === 'starting' ? '打开字幕窗…' : liveStatus === 'saving' ? '正在停止…' : liveStatus === 'asking' ? '保存字幕' : liveStatus !== 'idle' ? '停止字幕' : '实时字幕'}</span>
      </button>
      <button className={`tool-btn ${jobsOpen ? 'is-on' : ''}`} onClick={() => setJobsOpen((value) => !value)} title="转写任务">
        <Icon name="tasks" size={14} />
        <span>任务{activeJobs.length ? ` ${activeJobs.length}` : ''}</span>
      </button>
    </>
  )

  const renderScopeBatchActions = (scopeUnit) => (
    <div className="folder-bar-actions">
      {folderScopeItems.length > 0 ? (
        folderActiveItems.length > 0 ? (
          <button
            type="button"
            className="folder-bar-status is-running"
            onClick={() => setJobsOpen(true)}
            title="点击查看转写任务队列"
          >
            队列中 {folderActiveItems.length} 集
          </button>
        ) : folderPendingItems.length > 0 ? (
          <span className="folder-bar-status">未听写 {folderPendingItems.length} / {folderScopeItems.length} 集</span>
        ) : (
          <span className="folder-bar-status">已全部听写（{folderScopeItems.length} 集）</span>
        )
      ) : null}
      <button
        type="button"
        className={`btn ${folderPendingItems.length > 0 ? 'primary' : ''} folder-transcribe-btn`}
        onClick={transcribeFolderAll}
        disabled={folderBatchBusy || folderScopeItems.length === 0}
        title={
          folderScopeItems.length === 0
            ? `这个${scopeUnit}里没有音频`
            : folderPendingItems.length > 0
              ? `批量听写当前${scopeUnit}下未转写的 ${folderPendingItems.length} 集`
              : folderActiveItems.length > 0
                ? '查看正在进行的听写任务'
                : '所有单集都已有字幕，点击可全部重新听写'
        }
      >
        <Icon name="wave" size={14} />
        <span>{folderBatchBusy ? '排队中…' : '全部听写'}</span>
        {folderPendingItems.length > 0 ? <span className="folder-transcribe-badge">{folderPendingItems.length}</span> : null}
      </button>
      <button
        type="button"
        className={`btn ${folderTranslatePendingItems.length > 0 ? 'is-translate' : ''} folder-transcribe-btn`}
        onClick={transcribeAndTranslateFolderAll}
        disabled={folderBatchBusy || folderScopeItems.length === 0}
        title={
          folderScopeItems.length === 0
            ? `这个${scopeUnit}里没有音频`
            : folderTranslatePendingItems.length > 0
              ? `一键完成当前${scopeUnit}的听写与${folderTranslateLabel}翻译，待处理 ${folderTranslatePendingItems.length} 集`
              : folderActiveItems.length > 0
                ? '查看正在进行的听写与翻译任务'
                : `所有单集都已有字幕和${folderTranslateLabel}译文，点击可全部重新听写加翻译`
        }
      >
        <Icon name="translate" size={14} />
        <span>{folderBatchBusy ? '排队中…' : '全部听写加翻译'}</span>
        {folderTranslatePendingItems.length > 0 ? (
          <span className="folder-transcribe-badge">{folderTranslatePendingItems.length}</span>
        ) : null}
      </button>
    </div>
  )

  return (
    <div
      className={`shell ${navCollapsed ? 'nav-collapsed' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {dragging ? (
        <div className="drop-hint">
          <span>松开以添加音频</span>
          <span>文件夹请用「选择文件夹」</span>
        </div>
      ) : null}
      {navCollapsed ? (
        <div className="nav-rail">
          <button className="nav-reopen" title="展开侧边栏" onClick={toggleNav}>
            <Icon name="chevron-right" size={16} />
          </button>
        </div>
      ) : null}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark"><Icon name="wave" size={16} /></span>
          <span className="brand-name">Podwave</span>
          <span className="brand-version">0.20</span>
          <button className="icon-btn brand-collapse" title="收起侧边栏" onClick={toggleNav}>
            <Icon name="chevron-left" size={16} />
          </button>
        </div>

        <nav className="nav">
          {[
            ['all', '全部单集', items.length],
            ['inprogress', '继续收听', inProgressItems.length],
            ['finished', '已播完', items.filter(isFinished).length],
            ['xyz', '小宇宙', ''],
            ['live', '实时记录', liveHistory.length],
          ].map(([key, label, count]) => (
            <button
              key={key}
              className={`nav-item ${view === key && !folderView && !workspaceView ? 'active' : ''}`}
              onClick={() => {
                setDetailId(null)
                setFolderView('')
                setWorkspaceView('')
                setColorFilter('')
                setFolderMenuPath('')
                setSubDir('')
                setView(key)
                if (key === 'live') loadLiveHistory()
              }}
            >
              <span className="nav-label">
                <span className="nav-led" aria-hidden="true" />
                <span>{label}</span>
              </span>
              <span className="nav-count">{count || ''}</span>
            </button>
          ))}
        </nav>

        <div className="side-section">
          <div className="side-head">
            <span>音频目录</span>
            <div className="side-head-actions">
              <button
                type="button"
                className={`rack-tag-btn ${creatingTag ? 'is-on' : ''}`}
                title="新建逻辑工作区（仅归类，不移动本地文件夹）"
                onClick={() => {
                  setCreatingTag((prev) => {
                    if (prev) setPendingWorkspaceFolder('')
                    return !prev
                  })
                  setColorPickerTagId('')
                }}
              >
                <Icon name="workspace" size={12} />
                <span>工作区</span>
              </button>
              <button className="rack-add-btn" title="添加与管理文件夹" onClick={() => setAddOpen(true)}>
                <Icon name="plus" size={13} />
                <span>添加</span>
              </button>
            </div>
          </div>

          {creatingTag ? (
            <form className="tag-editor-card" onSubmit={createTag}>
              <input
                className="tag-editor-input"
                type="text"
                value={newTagName}
                autoFocus
                maxLength={40}
                placeholder="工作区名称，如 英语精听 / 科技"
                aria-label="新工作区名称"
                onChange={(event) => setNewTagName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.nativeEvent?.isComposing || event.keyCode === 229) return
                  if (event.key === 'Escape') {
                    event.preventDefault()
                    setCreatingTag(false)
                    setPendingWorkspaceFolder('')
                    setNewTagName('')
                  }
                }}
              />
              <div className="tag-editor-hint">
                {pendingWorkspaceFolder
                  ? `逻辑归类「${folderLabel(pendingWorkspaceFolder)}」，不改动本地路径`
                  : '逻辑归类，不改变磁盘上的真实目录位置'}
              </div>
              <div className="tag-color-row" role="radiogroup" aria-label="工作区颜色">
                {TAG_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    data-tag-color={c.id}
                    className={`tag-swatch ${newTagColor === c.id ? 'is-selected' : ''}`}
                    title={c.label}
                    aria-label={c.label}
                    aria-checked={newTagColor === c.id}
                    role="radio"
                    onClick={() => setNewTagColor(c.id)}
                  />
                ))}
              </div>
              <div className="tag-editor-actions">
                <button
                  type="button"
                  className="mini-link"
                  onClick={() => {
                    setCreatingTag(false)
                    setPendingWorkspaceFolder('')
                    setNewTagName('')
                  }}
                >取消</button>
                <button type="submit" className="btn primary tag-create-btn">创建</button>
              </div>
            </form>
          ) : null}

          {folders.length === 0 && folderTags.length === 0 ? (
            <div className="side-empty-card">
              <p className="side-empty">还没有添加播客目录</p>
              <button type="button" className="btn primary side-empty-cta" onClick={() => setAddOpen(true)}>
                <Icon name="folder-plus" size={14} />
                <span>选择文件夹</span>
              </button>
            </div>
          ) : (
            <div className="folder-groups">
              {folderLayout.groups.map(({ tag, folders: groupFolders }) => {
                const isCollapsed = Boolean(collapsedTags[tag.id])
                const isEditingTag = editingTagId === tag.id
                const isDropTarget = dropIndicator?.type === 'tag' && dropIndicator.tagId === tag.id
                const toggleWorkspaceView = () => {
                  setDetailId(null)
                  setFolderView('')
                  setSubDir('')
                  setView('all')
                  setFilter('all')
                  setTagFilter('')
                  setColorFilter('')
                  setQuery('')
                  setWorkspaceView((prev) => (prev === tag.id ? '' : tag.id))
                  setCollapsedTags((prev) => (prev[tag.id] ? { ...prev, [tag.id]: false } : prev))
                }
                return (
                  <section
                    key={tag.id}
                    data-tag-color={tag.color}
                    className={`tag-group ${isCollapsed ? 'is-collapsed' : ''} ${isDropTarget ? 'is-drop-target' : ''}`}
                  >
                    <div
                      className={`tag-head ${workspaceView === tag.id ? 'is-active' : ''}`}
                      role="button"
                      tabIndex={0}
                      title={`打开「${tag.name}」工作区（共 ${groupFolders.length} 个文件夹）`}
                      onClick={() => {
                        if (isEditingTag) return
                        toggleWorkspaceView()
                      }}
                      onKeyDown={(event) => {
                        if (isEditingTag) return
                        if (event.key !== 'Enter' && event.key !== ' ') return
                        event.preventDefault()
                        toggleWorkspaceView()
                      }}
                      onDragOver={(event) => handleGroupDragOver(event, { type: 'tag', tagId: tag.id })}
                      onDragLeave={(event) => {
                        if (event.currentTarget.contains(event.relatedTarget)) return
                        if (dropIndicator?.type === 'tag' && dropIndicator.tagId === tag.id) setDropTarget(null)
                      }}
                      onDrop={(event) => handleGroupDrop(event, tag.id)}
                    >
                      <button
                        type="button"
                        className="tag-chevron-btn"
                        aria-label={isCollapsed ? `展开工作区 ${tag.name}` : `折叠工作区 ${tag.name}`}
                        title={isCollapsed ? '展开' : '折叠'}
                        onClick={(event) => {
                          event.stopPropagation()
                          setCollapsedTags((prev) => ({ ...prev, [tag.id]: !prev[tag.id] }))
                        }}
                      >
                        <Icon name="chevron-right" size={12} />
                      </button>
                      <span className="tag-dot" aria-hidden="true" />
                      {isEditingTag ? (
                        <input
                          className="tag-rename-input"
                          type="text"
                          value={tagDraft}
                          autoFocus
                          maxLength={40}
                          aria-label="重命名工作区"
                          onFocus={(event) => event.target.select()}
                          onClick={(event) => event.stopPropagation()}
                          onChange={(event) => setTagDraft(event.target.value)}
                          onKeyDown={(event) => {
                            event.stopPropagation()
                            if (event.nativeEvent?.isComposing || event.keyCode === 229) return
                            if (event.key === 'Enter') {
                              event.preventDefault()
                              commitRenameTag(tag, event.currentTarget.value)
                            } else if (event.key === 'Escape') {
                              event.preventDefault()
                              cancelRenameTag()
                            }
                          }}
                          onBlur={(event) => commitRenameTag(tag, event.currentTarget.value)}
                        />
                      ) : (
                        <>
                          <span className="tag-title">{tag.name}</span>
                          <span className="tag-count">{groupFolders.length}</span>
                        </>
                      )}
                      {isEditingTag ? (
                        <span className="tag-actions">
                          <button
                            type="button"
                            className="folder-rename"
                            title="保存"
                            aria-label="保存工作区名称"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={(event) => {
                              event.stopPropagation()
                              commitRenameTag(tag, tagDraft)
                            }}
                          ><Icon name="check" size={12} /></button>
                          <button
                            type="button"
                            className="folder-remove"
                            title="取消"
                            aria-label="取消重命名工作区"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={(event) => {
                              event.stopPropagation()
                              cancelRenameTag()
                            }}
                          >×</button>
                        </span>
                      ) : (
                        <span className="tag-actions">
                          <button
                            type="button"
                            className="tag-color-btn"
                            title="更换颜色"
                            aria-label={`更换「${tag.name}」工作区颜色`}
                            onClick={(event) => {
                              event.stopPropagation()
                              setColorPickerTagId((prev) => (prev === tag.id ? '' : tag.id))
                            }}
                          />
                          <button
                            type="button"
                            className="folder-rename"
                            title="重命名工作区"
                            aria-label={`重命名工作区 ${tag.name}`}
                            onClick={(event) => {
                              event.stopPropagation()
                              startRenameTag(tag)
                            }}
                          ><Icon name="edit" size={12} /></button>
                          <button
                            type="button"
                            className="folder-remove"
                            title="删除工作区"
                            aria-label={`删除工作区 ${tag.name}`}
                            onClick={(event) => {
                              event.stopPropagation()
                              deleteTag(tag, groupFolders.length)
                            }}
                          >×</button>
                        </span>
                      )}
                    </div>

                    {colorPickerTagId === tag.id ? (
                      <div className="tag-color-popover" role="radiogroup" aria-label={`选择「${tag.name}」颜色`}>
                        {TAG_COLORS.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            data-tag-color={c.id}
                            className={`tag-swatch ${tag.color === c.id ? 'is-selected' : ''}`}
                            title={c.label}
                            aria-label={c.label}
                            aria-checked={tag.color === c.id}
                            role="radio"
                            onClick={(event) => {
                              event.stopPropagation()
                              changeTagColor(tag.id, c.id)
                            }}
                          />
                        ))}
                      </div>
                    ) : null}

                    {!isCollapsed ? (
                      groupFolders.length > 0 ? (
                        <ul className="folder-list">
                          {groupFolders.map((folder) => renderFolderItem(folder))}
                        </ul>
                      ) : (
                        <div
                          className={`tag-empty-drop ${isDropTarget ? 'is-drop-target' : ''}`}
                          onDragOver={(event) => handleGroupDragOver(event, { type: 'tag', tagId: tag.id })}
                          onDragLeave={(event) => {
                            if (event.currentTarget.contains(event.relatedTarget)) return
                            if (dropIndicator?.type === 'tag' && dropIndicator.tagId === tag.id) setDropTarget(null)
                          }}
                          onDrop={(event) => handleGroupDrop(event, tag.id)}
                        >
                          拖动文件夹到这里归入工作区
                        </div>
                      )
                    ) : null}
                  </section>
                )
              })}

              {folderTags.length === 0 ? (
                <ul className="folder-list">
                  {folderLayout.ungrouped.map((folder) => renderFolderItem(folder))}
                </ul>
              ) : folderLayout.ungrouped.length > 0 ? (
                <section className="ungrouped-section">
                  <div
                    className={`ungrouped-head ${dropIndicator?.type === 'ungrouped' ? 'is-drop-target' : ''}`}
                    onDragOver={(event) => handleGroupDragOver(event, { type: 'ungrouped' })}
                    onDragLeave={(event) => {
                      if (event.currentTarget.contains(event.relatedTarget)) return
                      if (dropIndicator?.type === 'ungrouped') setDropTarget(null)
                    }}
                    onDrop={(event) => handleGroupDrop(event, '')}
                  >
                    <span>未归类</span>
                    <span className="tag-count">{folderLayout.ungrouped.length}</span>
                  </div>
                  <ul className="folder-list">
                    {folderLayout.ungrouped.map((folder) => renderFolderItem(folder))}
                  </ul>
                </section>
              ) : draggingFolder && folderTagMap[draggingFolder] ? (
                <div
                  className={`ungrouped-drop-zone ${dropIndicator?.type === 'ungrouped' ? 'is-drop-target' : ''}`}
                  onDragOver={(event) => handleGroupDragOver(event, { type: 'ungrouped' })}
                  onDragLeave={(event) => {
                    if (event.currentTarget.contains(event.relatedTarget)) return
                    if (dropIndicator?.type === 'ungrouped') setDropTarget(null)
                  }}
                  onDrop={(event) => handleGroupDrop(event, '')}
                >
                  拖到这里移出工作区（未归类）
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="side-foot">
          <div className="theme-switch" role="group" aria-label="外观模式">
            {[
              ['light', '浅色'],
              ['dark', '深色'],
              ['system', '系统'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`theme-seg ${themeMode === id ? 'is-on' : ''}`}
                aria-pressed={themeMode === id}
                onClick={() => setThemeMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <strong>本地只读播放</strong>
          <span>音频仅从硬盘读取，不会上传。</span>
        </div>
      </aside>

      <main className="main">
        {detailItem ? (
          <header className="topbar is-detail">
            <div className="topbar-detail-left">
              <button type="button" className="back-link" onClick={() => setDetailId(null)}>← {viewTitle}</button>
              <span className="topbar-sep" aria-hidden="true">/</span>
              <span className="detail-count" title={`${detailItem.artist}${detailItem.album ? ` · ${detailItem.album}` : ''}`}>
                {detailItem.artist}{detailItem.album ? ` · ${detailItem.album}` : ''}
              </span>
            </div>
            <div className="tools is-detail">
              {renderGlobalTools()}
            </div>
          </header>
        ) : (
          <header className="topbar">
            <div className="topbar-title">
              <h1>{viewTitle}</h1>
              <span className="subline">{subline}</span>
            </div>
            <div className="tools">
              <div className="tools-actions">
                <button
                  className="tool-btn"
                  onClick={() => setAddOpen(true)}
                  title="添加与管理本地播客文件夹"
                >
                  <Icon name="folder-plus" size={14} />
                  <span>目录</span>
                </button>
                {renderGlobalTools()}
                {view !== 'xyz' && view !== 'live' ? (
                  <button className={`tool-btn ${batchMode ? 'is-on' : ''}`} onClick={() => { setBatchMode((value) => !value); setSelected([]) }} title="批量选择">
                    <Icon name="check" size={14} />
                    <span>选择</span>
                  </button>
                ) : null}
              </div>
              {view !== 'xyz' && view !== 'live' ? (
                <div className="tools-query">
                  <label className="search">
                    <Icon name="search" size={14} />
                    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索单集…" />
                  </label>
                  <select className="sort" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="排序方式">
                    <option value="recent">最近添加</option>
                    <option value="title">标题</option>
                    <option value="duration">时长</option>
                  </select>
                </div>
              ) : null}
            </div>
          </header>
        )}

        {batchMode && !detailItem ? (
          <div className="batch-bar">
            <span>已选 {selected.length} 集</span>
            <button className="btn ghost" onClick={() => setSelected(visible.map((item) => item.id))}>全选当前</button>
            <PopMenu
              className="batch-transcribe"
              buttonClassName="btn primary"
              title="批量转写"
              placement="down"
              disabled={!unTranscribed.length && !selected.length}
              trigger="转写"
            >
              {({ close }) => (
                <>
                  <MenuAction
                    hint={`${unTranscribed.length} 集`}
                    disabled={!unTranscribed.length}
                    onSelect={() => { close(); submitBatch(unTranscribed.map((item) => item.id)) }}
                  >
                    转写未转写的
                  </MenuAction>
                  <MenuAction
                    hint={`${selected.length} 集`}
                    disabled={!selected.length}
                    onSelect={() => { close(); submitBatch(selected) }}
                  >
                    转写选中的
                  </MenuAction>
                  <MenuAction
                    hint={`${selected.length} 集`}
                    disabled={!selected.length}
                    onSelect={() => { close(); submitBatch(selected, { translate: true, target: folderTranslateTarget, openJobs: true }) }}
                  >
                    听写并翻译选中的
                  </MenuAction>
                </>
              )}
            </PopMenu>
            <button className="btn ghost danger" disabled={!selected.length} onClick={() => removeEpisodes(selected)}>移除选中</button>
            <button className="btn ghost" onClick={() => { setSelected([]); setBatchMode(false) }}>取消</button>
          </div>
        ) : null}

        {error ? (
          <div className="banner error" onClick={() => setError('')}>
            {error} <span className="banner-dismiss">知道了</span>
          </div>
        ) : null}

        {detailItem ? (
          <>
            <div className="episode-view" style={leftWidth ? { '--episode-left-w': `${leftWidth}px` } : undefined}>
              <div className="episode-left" ref={leftRef}>
                <div className="episode-cover">
                  <button
                    className="cover-swap"
                    onClick={pickCover}
                    disabled={coverBusy}
                    title="点击更换封面"
                    aria-label="更换封面"
                  >
                    <Cover item={detailItem} size={288} />
                    <span className="cover-swap-hint">{coverBusy ? '上传中…' : '换封面'}</span>
                  </button>
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(event) => {
                      const file = event.target.files?.[0]
                      event.target.value = ''
                      changeCover(file)
                    }}
                  />
                </div>
                <h2 className="episode-title">{detailItem.title}</h2>
                <p className="episode-sub">{detailItem.artist}{detailItem.album ? ` · ${detailItem.album}` : ''}</p>
                <p className="episode-path" title={detailItem.file}>{detailItem.location || detailItem.file}</p>
                <p className="episode-stats">{fmtDuration(detailItem.duration)} · {fmtDate(detailItem.mtime)} · 已听 {Math.round(progressPct(detailItem))}%</p>
                {detailItem.shownotes ? (
                  <div className={`episode-notes ${notesOpen ? 'is-open' : ''}`}>
                    <button className="notes-head" onClick={() => setNotesOpen((prev) => !prev)}>
                      单集介绍 {notesOpen ? '收起' : '展开'}
                    </button>
                    <p className="notes-body">{stripHtml(detailItem.shownotes)}</p>
                  </div>
                ) : null}
                <div className="episode-actions">
                  <button className="btn primary" onClick={togglePlay}>{playing && current?.id === detailItem.id ? '暂停' : '播放'}</button>
                  {txStatus === 'queued' || txStatus === 'running' ? (
                    <button className="btn ghost" onClick={cancelTranscript}>取消转写</button>
                  ) : (
                    <button className="btn ghost" onClick={startTranscript}>
                      {detailItem.source === 'xyz' ? (transcript ? '重新下载并转写' : '下载并转写') : transcript ? '重新转写' : '转写字幕'}
                    </button>
                  )}
                  <PopMenu
                    className="detail-more"
                    buttonClassName="btn ghost"
                    title="更多操作"
                    placement="down"
                    trigger="更多"
                  >
                    {({ close }) => (
                      <>
                        {detailItem.source === 'xyz' ? (
                          <MenuAction onSelect={() => { close(); openEpisodeWeb() }}>在浏览器打开</MenuAction>
                        ) : null}
                        {detailItem.hasCover ? (
                          <MenuAction hint="换回音频自带的图" onSelect={() => { close(); resetCover() }}>恢复默认封面</MenuAction>
                        ) : null}
                        <MenuAction danger onSelect={() => { close(); removeEpisodes([detailItem.id]) }}>从播放器移除</MenuAction>
                      </>
                    )}
                  </PopMenu>
                </div>
              </div>
              {detailSubsOpen ? (
              <div className="episode-right">
                {/* 分隔条挂在字幕这一栏里：高度跟面板走，不会在面板下面多出一截悬空的线。 */}
                <span
                  className="episode-split"
                  onPointerDown={onSplitDown}
                  onPointerMove={onSplitMove}
                  onPointerUp={onSplitUp}
                  onPointerCancel={onSplitUp}
                  onDoubleClick={resetSplit}
                  title="左右拖动调整封面栏宽度（双击恢复默认）"
                />
                <TranscriptPanel
                  inline
                  transcript={transcript}
                  status={txStatus}
                  progress={txInfo?.progress}
                  stage={txInfo?.stage}
                  chunks={txInfo?.chunks}
                  queued={txInfo?.queued}
                  elapsed={txElapsed}
                  editingId={editingLineId}
                  draft={draftText}
                  onDraftChange={setDraftText}
                  onEditLine={editLine}
                  onSaveLine={saveLine}
                  onCancelEdit={() => setEditingLineId(null)}
                  onSplitLine={splitLine}
                  onMergeLine={mergeLine}
                  onValidate={validateTx}
                  onResegment={resegmentTx}
                  issues={txIssues}
                  onCancel={cancelTranscript}
                  error={txError}
                  position={position}
                  fontSize={subtitleSize}
                  onFontSize={changeSubtitleSize}
                  width={panelSize.width}
                  height={panelSize.height}
                  onResize={resizeTranscript}
                  onSeek={seekTo}
                  onClose={() => setDetailSubsOpen(false)}
                  onStart={startTranscript}
                  target={trTarget}
                  job={trJob}
                  onChangeTarget={changeTarget}
                  onTranslate={startTranslate}
                  onRetranslate={retranslateAll}
                  onRetranslateLine={retranslateLine}
                  onOpenSettings={() => flash('请在 DSH 左侧「设置 → Podwave」中一键调整方案与选项')}
                />
              </div>
              ) : null}
            </div>
          </>
        ) : view === 'xyz' ? (
          <XyzPanel onPlay={playXyz} currentId={current?.id} />
        ) : view === 'live' ? (
          <LiveHistoryPanel items={liveHistory} onRefresh={loadLiveHistory} onFlash={flash} />
        ) : (
          <>
        <div className="filter-bar">
          <div className="filter-chips">
            {[
              ['all', '全部'],
              ['unheard', '未听'],
              ['transcribed', '有字幕'],
              ['translated', '有译文'],
              ['favorites', '收藏'],
            ].map(([key, label]) => (
              <button key={key} className={`chip ${filter === key ? 'is-on' : ''}`} onClick={() => setFilter(key)}>
                {label}
              </button>
            ))}
            {!folderView && !workspaceView && folderTags.length > 0 ? (
              <>
                <span className="chip-sep" aria-hidden="true" />
                <button
                  type="button"
                  className={`chip ${!tagFilter ? 'is-on' : ''}`}
                  onClick={() => setTagFilter('')}
                >
                  全部工作区
                </button>
                {folderTags.map((tag) => (
                  <button
                    key={tag.id}
                    type="button"
                    data-tag-color={tag.color}
                    className={`chip ${tagFilter === tag.id ? 'is-on' : ''}`}
                    onClick={() => setTagFilter((prev) => (prev === tag.id ? '' : tag.id))}
                  >
                    <span className="chip-dot" aria-hidden="true" />
                    <span>{tag.name}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className={`chip ${tagFilter === '__ungrouped__' ? 'is-on' : ''}`}
                  onClick={() => setTagFilter((prev) => (prev === '__ungrouped__' ? '' : '__ungrouped__'))}
                >
                  未归类
                </button>
              </>
            ) : null}
            {!folderView && usedFolderColors.length > 0 ? (
              <>
                <span className="chip-sep" aria-hidden="true" />
                {colorFilter ? (
                  <button
                    type="button"
                    className="chip"
                    onClick={() => setColorFilter('')}
                  >
                    全部色标
                  </button>
                ) : null}
                {usedFolderColors.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    data-tag-color={c.id}
                    className={`chip ${colorFilter === c.id ? 'is-on' : ''}`}
                    onClick={() => setColorFilter((prev) => (prev === c.id ? '' : c.id))}
                  >
                    <span className="chip-bar" aria-hidden="true" />
                    <span>{c.label}</span>
                  </button>
                ))}
              </>
            ) : null}
          </div>
          {!folderView ? (
            <div className="filter-arrange">
              <label className="group-select-wrap">
                <span>排布</span>
                <select
                  className="group-select"
                  value={effectiveGroupBy}
                  onChange={(event) => changeGroupBy(event.target.value)}
                  aria-label="单集排布方式"
                >
                  {availableGroupModes.map((mode) => (
                    <option key={mode.id} value={mode.id}>{mode.label}</option>
                  ))}
                </select>
              </label>
            </div>
          ) : null}
        </div>
        {view === 'all' && !workspaceView && !query && continueList.length > 0 ? (
          <section className="continue">
            <h2>接着听</h2>
            <div className="continue-row">
              {continueList.map((item) => {
                const pct = progressPct(item)
                return (
                  <button key={item.id} className={`continue-card ${current?.id === item.id ? 'is-current' : ''}`} onClick={() => openEpisode(item, true)}>
                    <Cover item={item} size={64} />
                    <div className="continue-text">
                      <div className="continue-title">{item.title}</div>
                      <div className="continue-meta">{item.artist}</div>
                      <div className="mini-track"><div style={{ width: `${pct}%` }} /></div>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        ) : null}

        {query.trim().length >= 2 && hits.length > 0 ? (
          <section className="search-hits">
            <div className="list-head">
              <span>字幕匹配</span>
              <span className="col-duration">{hits.length}</span>
            </div>
            {hits.map((hit) => (
              <button key={`${hit.episodeId}-${hit.lineId}`} className="hit-row" onClick={() => jumpToHit(hit)}>
                <span className="hit-time">{fmtTime(hit.start)}</span>
                <span className="hit-text">{hit.text}</span>
                <span className="hit-title">{hit.title}</span>
              </button>
            ))}
          </section>
        ) : null}

        {folderView ? (() => {
          const folderWsId = folderTagMap[folderView] || ''
          const folderWs = folderWsId ? folderTags.find((t) => t.id === folderWsId) : null
          const folderColor = folderColors[folderView] || ''
          return (
            <div className="folder-bar">
              <div className="folder-bar-left">
                <span
                  className={`slot-bar-mini ${folderColor ? 'is-colored' : ''}`}
                  data-tag-color={folderColor || undefined}
                  title={`竖条色标：${getTagColorLabel(folderColor)}`}
                  aria-hidden="true"
                />
                <nav className="crumbs" aria-label="目录">
                  {crumbs.map((crumb, index) => (
                    <span key={crumb.rel || 'root'} className="crumb-item">
                      {index > 0 ? <span className="crumb-sep">/</span> : <Icon name="folder" size={14} />}
                      <button
                        className={`crumb ${index === crumbs.length - 1 ? 'is-current' : ''}`}
                        onClick={() => setSubDir(crumb.rel)}
                        disabled={index === crumbs.length - 1}
                      >
                        {crumb.label}
                      </button>
                    </span>
                  ))}
                </nav>
                {folderWs ? (
                  <button
                    type="button"
                    className="folder-ws-pill"
                    data-tag-color={folderWs.color}
                    title={`打开工作区「${folderWs.name}」`}
                    onClick={() => {
                      setFolderView('')
                      setSubDir('')
                      setColorFilter('')
                      setWorkspaceView(folderWs.id)
                    }}
                  >
                    <span className="workspace-pill-dot" aria-hidden="true" />
                    <span>{folderWs.name}</span>
                  </button>
                ) : null}
              </div>
              {renderScopeBatchActions('文件夹')}
            </div>
          )
        })() : activeWorkspace ? (
          <div className="workspace-bar">
            <div className="workspace-bar-left">
              <div className="workspace-bar-head">
                <span className="workspace-badge" data-tag-color={activeWorkspace.color}>
                  <Icon name="workspace" size={13} />
                  <span>{activeWorkspace.name}</span>
                </span>
                <span className="workspace-kind-tag">逻辑工作区</span>
                {activeWorkspaceFolders.length === 0 ? (
                  <span className="workspace-empty-hint">拖动左侧文件夹到这里归类，本地文件夹不会移动</span>
                ) : null}
              </div>
              {activeWorkspaceFolders.length > 0 ? (
                <div className="workspace-folder-pills">
                  {activeWorkspaceFolders.map((folder) => {
                    const color = folderColors[folder] || ''
                    return (
                      <button
                        key={folder}
                        type="button"
                        className="workspace-folder-pill"
                        title={`进入文件夹「${folderLabel(folder)}」（${folder}）`}
                        onClick={() => {
                          setWorkspaceView('')
                          setSubDir('')
                          setColorFilter('')
                          setFolderView(folder)
                        }}
                      >
                        <span
                          className={`slot-bar-mini ${color ? 'is-colored' : ''}`}
                          data-tag-color={color || undefined}
                          aria-hidden="true"
                        />
                        <span className="workspace-folder-name">{folderLabel(folder)}</span>
                        <span className="workspace-folder-count">{folderCounts.get(folder) || 0}</span>
                      </button>
                    )
                  })}
                </div>
              ) : null}
            </div>
            {renderScopeBatchActions('工作区')}
          </div>
        ) : null}

        <section className="list-section">
          <div className="list-head">
            <span className="col-index">#</span>
            <span>单集</span>
            <span className="col-duration">时长</span>
            <span className="col-star" aria-hidden="true" />
            <span className="col-progress">进度</span>
          </div>

          {!loading && folderView && childDirs.length > 0 && !query ? (
            <div className="folder-rows">
              {childDirs.map((dir) => (
                <button key={dir.rel} className="row folder-row" onClick={() => setSubDir(dir.rel)} title={dir.name}>
                  <span className="col-index row-index"><Icon name="folder" size={16} /></span>
                  <span className="row-main">
                    <span className="row-text">
                      <span className="row-title">{dir.name}</span>
                      <span className="row-meta">{dir.count} 个音频 · 点进去只看这个文件夹</span>
                    </span>
                  </span>
                  <span className="col-duration row-duration">›</span>
                  <span className="col-star" aria-hidden="true" />
                  <span className="col-progress" aria-hidden="true" />
                </button>
              ))}
            </div>
          ) : null}

          {loading ? (
            <div className="empty">正在读取…</div>
          ) : visible.length === 0 && !(folderView && childDirs.length > 0 && !query) ? (
            <div className="empty">
              <p>{items.length === 0 ? '媒体库还是空的' : '没有符合条件的单集'}</p>
              <p className="empty-hint">
                {items.length === 0
                  ? '添加一个存放播客音频的文件夹，Podwave 会自动列出所有单集。'
                  : folderView
                    ? `这个文件夹里没有直接放在这里的音频${childDirs.length ? '，点上面的子文件夹进去看看' : '。'}`
                    : activeWorkspace && activeWorkspaceFolders.length === 0
                      ? '这个工作区里还没有文件夹，可以把左侧的文件夹拖进来或点击文件夹彩色按钮归类。'
                      : '换个关键词或切回全部单集。'}
              </p>
              {items.length === 0 ? <button className="btn primary" onClick={() => setAddOpen(true)}>添加文件夹</button> : null}
              {items.length > 0 && folderView ? <button className="btn" onClick={() => setFolderView('')}>清除文件夹筛选</button> : null}
              {items.length > 0 && activeWorkspace ? <button className="btn" onClick={() => setWorkspaceView('')}>返回全部单集</button> : null}
            </div>
          ) : !folderView && effectiveGroupBy !== 'none' && episodeGroups.length > 0 ? (
            <div className="episode-groups">
              {episodeGroups.map((group) => {
                const isCollapsed = Boolean(collapsedEpGroups[group.key])
                return (
                  <div key={group.key} className={`episode-group ${isCollapsed ? 'is-collapsed' : ''}`}>
                    <button
                      type="button"
                      className="episode-group-head"
                      data-tag-color={group.color || undefined}
                      onClick={() => setCollapsedEpGroups((prev) => ({ ...prev, [group.key]: !prev[group.key] }))}
                    >
                      <span className="episode-group-chevron" aria-hidden="true">
                        <Icon name="chevron-right" size={13} />
                      </span>
                      {group.color || group.key === 'color:__default__' ? (
                        <span
                          className={`episode-group-bar ${group.key === 'color:__default__' ? 'is-default' : ''}`}
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="episode-group-title">{group.label}</span>
                      <span className="episode-group-count">{group.items.length} 集</span>
                    </button>
                    {!isCollapsed ? (
                      <EpisodeList
                        visible={group.items}
                        progress={progress}
                        currentId={current?.id}
                        playing={playing}
                        batchMode={batchMode}
                        selected={selected}
                        onOpenEpisode={openEpisode}
                        onToggleSelected={toggleSelected}
                        onToggleFavorite={toggleFavorite}
                      />
                    ) : null}
                  </div>
                )
              })}
            </div>
          ) : (
            <EpisodeList
              visible={visible}
              progress={progress}
              currentId={current?.id}
              playing={playing}
              batchMode={batchMode}
              selected={selected}
              onOpenEpisode={openEpisode}
              onToggleSelected={toggleSelected}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </section>
          </>
        )}
      </main>

      {subsOpen && current && !detailItem ? (
        <TranscriptPanel
          transcript={transcript}
          status={txStatus}
          progress={txInfo?.progress}
          stage={txInfo?.stage}
          chunks={txInfo?.chunks}
          queued={txInfo?.queued}
          elapsed={txElapsed}
          editingId={editingLineId}
          draft={draftText}
          onDraftChange={setDraftText}
          onEditLine={editLine}
          onSaveLine={saveLine}
          onCancelEdit={() => setEditingLineId(null)}
          onSplitLine={splitLine}
          onMergeLine={mergeLine}
          onValidate={validateTx}
          onResegment={resegmentTx}
          issues={txIssues}
          onCancel={cancelTranscript}
          error={txError}
          position={position}
          fontSize={subtitleSize}
          onFontSize={changeSubtitleSize}
          width={panelSize.width}
          height={panelSize.height}
          onResize={resizeTranscript}
          onSeek={seekTo}
          onClose={() => setSubsOpen(false)}
          onStart={startTranscript}
          target={trTarget}
          job={trJob}
          onChangeTarget={changeTarget}
          onTranslate={startTranslate}
          onRetranslate={retranslateAll}
          onRetranslateLine={retranslateLine}
          onOpenSettings={() => flash('请在 DSH 左侧「设置 → Podwave」中一键调整方案与选项')}
        />
      ) : null}

      {jobsOpen ? (
        <section className="jobs-panel">
          <header className="jobs-head">
            <h3>
              任务
              {runningJobsCount ? ` · ${runningJobsCount} 进行中` : ''}
              {queuedJobsCount ? ` · ${queuedJobsCount} 排队` : ''}
            </h3>
            <button className="mini-link" onClick={() => setJobsOpen(false)}>关闭</button>
          </header>
          <div className="jobs-body">
            {displayJobs.length === 0 ? (
              <p className="jobs-empty">还没有任务。点「转写字幕」，或在下面批量转写未转写的单集。</p>
            ) : (
              displayJobs.map((job) => (
                <div key={job.key} className={`job-row job-${job.status}`}>
                  <div className="job-main">
                    <span className="job-title">{job.episodeTitle || job.episodeId}</span>
                    <span className="job-meta">{jobLabel(job)}</span>
                    {job.status === 'running' && job.progress?.percent != null ? (
                      <span className="job-bar"><span style={{ width: `${job.progress.percent}%` }} /></span>
                    ) : null}
                  </div>
                  <div className="job-actions">
                    {['queued', 'running', 'interrupted'].includes(job.status) ? <button className="mini-link" onClick={() => jobAction(job, 'cancel')}>取消</button> : null}
                    {job.status === 'error' || job.status === 'interrupted' || job.status === 'cancelled' ? <button className="mini-link" onClick={() => jobAction(job, 'retry')}>重试</button> : null}
                    {['done', 'error', 'cancelled', 'interrupted'].includes(job.status) ? <button className="mini-link" onClick={() => jobAction(job, 'clear')}>清除</button> : null}
                  </div>
                </div>
              ))
            )}
          </div>
          <footer className="jobs-foot">
            <button className="btn primary" disabled={!unTranscribed.length} onClick={() => submitBatch(unTranscribed.map((item) => item.id))}>
              转写当前视图未转写的 {unTranscribed.length} 集
            </button>
            <button className="btn ghost" disabled={!selected.length} onClick={() => submitBatch(selected)}>转写已选 {selected.length} 集</button>
          </footer>
        </section>
      ) : null}

      <footer className="player">
        <div
          className="seek-wrap"
          ref={seekRef}
          role="slider"
          tabIndex={0}
          aria-label="播放进度"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration || 0)}
          aria-valuenow={Math.round(position || 0)}
          aria-valuetext={`${fmtTime(position)} / ${fmtTime(duration)}`}
          onPointerDown={onSeekPointerDown}
          onPointerMove={onSeekPointerMove}
          onPointerUp={onSeekPointerUp}
          onPointerCancel={onSeekPointerUp}
          onKeyDown={onSeekKeyDown}
        >
          <div className="seek-ticks" aria-hidden="true" />
          <div className="seek-track">
            <div className="seek-fill" style={{ width: `${duration ? Math.min(100, Math.max(0, (position / duration) * 100)) : 0}%` }} />
          </div>
          <div className="seek-thumb" style={{ left: `${duration ? Math.min(100, Math.max(0, (position / duration) * 100)) : 0}%` }} />
        </div>
        <div className="player-body">
          <div className="now">
            {current ? (
              <button className="now-open" onClick={() => setDetailId(current.id)} aria-label="打开当前单集详情" title="打开详情">
                <Cover item={current} size={48} />
                <div className="now-text">
                  <div className="now-title" title={current.title}>{current.title}</div>
                  <div className="now-artist">{current.artist}</div>
                </div>
              </button>
            ) : (
              <div className="now-empty">选择一集开始播放</div>
            )}
          </div>

          <div className="transport">
            <button className="icon-btn" title="上一集" onClick={() => stepEpisode(-1)}><Icon name="prev" /></button>
            <button className="skip-btn" title="后退 15 秒" onClick={() => skip(-15)}>−15</button>
            <button className="play-btn" onClick={togglePlay} disabled={!current && visible.length === 0} title="播放/暂停 (空格)">
              <Icon name={playing ? 'pause' : 'play'} size={20} />
            </button>
            <button className="skip-btn" title="前进 15 秒" onClick={() => skip(15)}>+15</button>
            <button className="icon-btn" title="下一集" onClick={() => stepEpisode(1)}><Icon name="next" /></button>
          </div>

          <div className="player-right">
            <button
              className={`subs-btn ${(detailItem ? detailSubsOpen : subsOpen) ? 'active' : ''}`}
              disabled={!current}
              onClick={toggleSubs}
              title={(detailItem ? detailSubsOpen : subsOpen) ? '收起字幕面板' : '展开字幕面板'}
            >
              <Icon name="wave" size={15} />
              <span>{transcript ? '字幕' : txStatus === 'queued' || txStatus === 'running' ? '转写中' : '转写'}</span>
            </button>
            <span className="time">{fmtTime(position)} / {fmtTime(duration)}</span>
            <span className="rate-wrap">
              <button
                className="rate-btn"
                onClick={() => { setSleepOpen(false); setRateOpen((value) => !value) }}
                title="播放速度"
                aria-haspopup="menu"
                aria-expanded={rateOpen}
              >
                {settings.rate}×
              </button>
              {rateOpen ? (
                <span className="rate-menu" role="menu">
                  {SPEEDS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      role="menuitemradio"
                      aria-checked={rate === settings.rate}
                      className={rate === settings.rate ? 'is-on' : ''}
                      onClick={() => pickRate(rate)}
                    >
                      {rate}×
                    </button>
                  ))}
                </span>
              ) : null}
            </span>
            <span className="sleep-wrap">
              <button
                className={`rate-btn sleep-btn ${sleepAt ? 'active' : ''}`}
                onClick={() => { setRateOpen(false); setSleepOpen((value) => !value) }}
                title="睡眠定时"
                aria-haspopup="menu"
                aria-expanded={sleepOpen}
              >
                <Icon name="moon" size={14} />
                {sleepAt ? <span className="sleep-left">{fmtTime(sleepRemaining)}</span> : null}
              </button>
              {sleepOpen ? (
                <span className="sleep-menu" role="menu">
                  <button type="button" role="menuitemradio" aria-checked={!sleepAt && sleepMinutes !== -1} className={!sleepAt && sleepMinutes !== -1 ? 'is-on' : ''} onClick={() => pickSleep('off')}>关闭</button>
                  {[15, 30, 45, 60].map((minutes) => (
                    <button key={minutes} type="button" role="menuitemradio" aria-checked={sleepMinutes === minutes} className={sleepMinutes === minutes ? 'is-on' : ''} onClick={() => pickSleep(minutes)}>{minutes} 分钟</button>
                  ))}
                  <button type="button" role="menuitemradio" aria-checked={sleepMinutes === -1} className={sleepMinutes === -1 ? 'is-on' : ''} onClick={() => pickSleep('end')}>本集结束</button>
                </span>
              ) : null}
            </span>
            <button className="icon-btn" onClick={toggleMute} title="静音">
              <Icon name={settings.volume > 0 ? 'volume' : 'mute'} />
            </button>
            <input
              className="volume"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.volume}
              onChange={(event) => changeVolume(Number(event.target.value))}
              aria-label="音量"
            />
          </div>
        </div>
      </footer>

      {addOpen ? (
        <AddFolderModal
          folders={folders}
          folderNames={folderNames}
          items={items}
          onClose={() => setAddOpen(false)}
          onSubmit={addFolder}
          onPick={pickFolder}
          onRemoveFolder={removeFolder}
          onRescan={rescanLibrary}
          onDropFiles={handleDropFiles}
        />
      ) : null}
      {toast ? <div className="toast">{toast}</div> : null}

      {liveStatus !== 'idle' && !liveNative && !liveExpectNative ? (
        <LiveCaptionOverlay
          lines={liveLines}
          draft={liveDraft}
          displayMode={liveDisplayMode}
          onDisplayMode={changeLiveDisplayMode}
          status={liveStatus}
          error={liveError}
          device={liveDevice}
          count={liveLines.length}
          elapsed={liveStartedAt ? Math.max(0, Math.round((liveNow - liveStartedAt) / 1000)) : 0}
          fontSize={subtitleSize}
          level={liveLevel}
          hint={liveHint}
          onStop={stopLive}
          onSave={finishLive}
          onClose={resetLive}
        />
      ) : null}

      <ConfirmHost />

      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => {
          setPlaying(false)
          const audio = audioRef.current
          if (currentRef.current && audio && audio.currentTime > 0 && !audio.ended) {
            saveProgress(currentRef.current.id, audio.currentTime, audio.duration || durationRef.current, true)
          }
        }}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={onEnded}
        onError={() => { setPlaying(false); flash('这个文件无法播放') }}
      />
    </div>
  )
}
