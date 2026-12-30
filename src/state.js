import crypto from 'node:crypto'
import fs from 'node:fs'
import fsp from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import { setTimeout as delay } from 'node:timers/promises'

// 允许用 PODWAVE_DATA_DIR 覆盖数据目录（测试、便携安装或自定义位置）。
export const DATA_DIR = process.env.PODWAVE_DATA_DIR
  ? path.resolve(process.env.PODWAVE_DATA_DIR)
  : path.join(os.homedir(), '.podwave')
export const COVERS_DIR = path.join(DATA_DIR, 'covers')
const STATE_FILE = path.join(DATA_DIR, 'state.json')

export const TAG_COLOR_IDS = ['coral', 'amber', 'emerald', 'teal', 'blue', 'purple', 'pink', 'slate']
const VALID_TAG_COLORS = new Set(TAG_COLOR_IDS)

const DEFAULT_STATE = {
  folders: [],
  folderNames: {},
  folderTags: [],
  folderTagMap: {},
  folderColors: {},
  progress: {},
  favorites: [],
  hidden: [],
  settings: { rate: 1, volume: 0.9, lastEpisodeId: null },
}

let state = structuredClone(DEFAULT_STATE)
let saveTimer = null
let saveChain = Promise.resolve()
let loadError = null

// 索引器、杀毒软件可能短暂锁定状态文件。磁盘满、无效数据等不是锁，不反复尝试。
async function retryFileLock(operation) {
  const retries = [30, 90, 180]
  for (let attempt = 0; ; attempt++) {
    try {
      return await operation()
    } catch (error) {
      if (attempt >= retries.length || !['EPERM', 'EACCES', 'EBUSY'].includes(error.code)) throw error
      await delay(retries[attempt])
    }
  }
}

function sanitizeFolderNames(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const cleaned = {}
  for (const [folder, value] of Object.entries(raw)) {
    if (typeof value !== 'string') continue
    const trimmed = value.trim().slice(0, 80)
    if (trimmed) cleaned[folder] = trimmed
  }
  return cleaned
}

function sanitizeFolderTags(raw) {
  if (!Array.isArray(raw)) return []
  const seen = new Set()
  const list = []
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue
    const id = typeof item.id === 'string' ? item.id.trim() : ''
    const name = typeof item.name === 'string' ? item.name.trim().slice(0, 40) : ''
    if (!id || !name || seen.has(id)) continue
    seen.add(id)
    const color = VALID_TAG_COLORS.has(item.color) ? item.color : 'teal'
    list.push({ id, name, color })
  }
  return list
}

function sanitizeFolderTagMap(raw, validFolders, validTagIds) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const cleaned = {}
  for (const [folder, tagId] of Object.entries(raw)) {
    if (!validFolders.has(folder)) continue
    if (typeof tagId !== 'string' || !validTagIds.has(tagId)) continue
    cleaned[folder] = tagId
  }
  return cleaned
}

function sanitizeFolderColors(raw, validFolders) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const cleaned = {}
  for (const [folder, color] of Object.entries(raw)) {
    if (!validFolders.has(folder)) continue
    if (typeof color !== 'string' || !VALID_TAG_COLORS.has(color)) continue
    cleaned[folder] = color
  }
  return cleaned
}

export async function initState() {
  await fsp.mkdir(DATA_DIR, { recursive: true })
  await fsp.mkdir(COVERS_DIR, { recursive: true })
  try {
    const raw = await retryFileLock(() => fsp.readFile(STATE_FILE, 'utf8'))
    const parsed = JSON.parse(raw)
    const folders = parsed?.folders
    if (!Array.isArray(folders) || !folders.every(folder => typeof folder === 'string' && folder.trim())) {
      throw new Error('无效的媒体库文件夹列表')
    }
    const folderTags = sanitizeFolderTags(parsed.folderTags)
    const validFolders = new Set(folders)
    const validTagIds = new Set(folderTags.map((tag) => tag.id))
    state = {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      folders,
      folderNames: sanitizeFolderNames(parsed.folderNames),
      folderTags,
      folderTagMap: sanitizeFolderTagMap(parsed.folderTagMap, validFolders, validTagIds),
      folderColors: sanitizeFolderColors(parsed.folderColors, validFolders),
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
    }
  } catch (error) {
    // 不能把读取失败当成空库：这会覆盖原进度，还会把正在用的导入副本列为可清理。
    if (error.code !== 'ENOENT') {
      loadError = Object.assign(new Error('无法读取媒体库状态，已暂停写入和清理。请检查 state.json 的权限或内容后重试。'), {
        code: error.code || 'INVALID_STATE', status: 503,
      })
      throw loadError
    }
  }
  loadError = null
  return state
}

export function getState() {
  return state
}

export function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveTimer = null
    flushState().catch((err) => console.error('[podwave] failed to save state:', err.message))
  }, 250)
}

export function flushState() {
  // 这次错误仍交给调用方，但不能让后续的保存永远跳过。
  saveChain = saveChain.catch(() => {}).then(async () => {
    if (loadError) throw loadError
    const tmp = `${STATE_FILE}.tmp`
    const contents = JSON.stringify(state, null, 2)
    await retryFileLock(() => fsp.writeFile(tmp, contents))
    // 始终原子替换，绝不先删旧进度。
    await retryFileLock(() => fsp.rename(tmp, STATE_FILE))
  })
  return saveChain
}

export async function closeState() {
  if (saveTimer) {
    clearTimeout(saveTimer)
    saveTimer = null
  }
  await flushState()
}

export function updateState(patch) {
  state = { ...state, ...patch }
  scheduleSave()
}

export function setProgress(id, position, duration) {
  state.progress = {
    ...state.progress,
    [id]: { position, duration, updatedAt: Date.now() },
  }
  scheduleSave()
}

export function setSettings(patch) {
  state.settings = { ...state.settings, ...patch }
  scheduleSave()
}

export function addFolderState(folder) {
  if (state.folders.includes(folder)) return
  state.folders = [...state.folders, folder]
  scheduleSave()
}

export function removeFolderState(folder) {
  state.folders = state.folders.filter((entry) => entry !== folder)
  if (state.folderNames && Object.prototype.hasOwnProperty.call(state.folderNames, folder)) {
    const nextNames = { ...state.folderNames }
    delete nextNames[folder]
    state.folderNames = nextNames
  }
  if (state.folderTagMap && Object.prototype.hasOwnProperty.call(state.folderTagMap, folder)) {
    const nextMap = { ...state.folderTagMap }
    delete nextMap[folder]
    state.folderTagMap = nextMap
  }
  if (state.folderColors && Object.prototype.hasOwnProperty.call(state.folderColors, folder)) {
    const nextColors = { ...state.folderColors }
    delete nextColors[folder]
    state.folderColors = nextColors
  }
  scheduleSave()
}

export function setFolderNameState(folder, name) {
  const cleaned = String(name || '').trim().slice(0, 80)
  const next = { ...(state.folderNames || {}) }
  if (!cleaned) delete next[folder]
  else next[folder] = cleaned
  state.folderNames = next
  scheduleSave()
  return cleaned
}

export function reorderFoldersState(order) {
  const existing = state.folders || []
  const existingSet = new Set(existing)
  const seen = new Set()
  const next = []
  if (Array.isArray(order)) {
    for (const folder of order) {
      if (typeof folder !== 'string' || !existingSet.has(folder) || seen.has(folder)) continue
      seen.add(folder)
      next.push(folder)
    }
  }
  for (const folder of existing) {
    if (seen.has(folder)) continue
    seen.add(folder)
    next.push(folder)
  }
  state.folders = next
  scheduleSave()
  return state.folders
}

export function createFolderTagState({ name, color = 'teal' } = {}) {
  const cleaned = String(name || '').trim().slice(0, 40)
  if (!cleaned) return null
  const safeColor = VALID_TAG_COLORS.has(color) ? color : 'teal'
  const tag = { id: `tag-${crypto.randomBytes(4).toString('hex')}`, name: cleaned, color: safeColor }
  state.folderTags = [...(state.folderTags || []), tag]
  scheduleSave()
  return tag
}

export function updateFolderTagState(id, patch = {}) {
  const tags = state.folderTags || []
  const index = tags.findIndex((tag) => tag.id === id)
  if (index < 0) return null
  const current = tags[index]
  let nextName = current.name
  if (typeof patch.name === 'string') {
    const cleaned = patch.name.trim().slice(0, 40)
    if (!cleaned) throw new Error('标签名不能为空')
    nextName = cleaned
  }
  let nextColor = current.color
  if (typeof patch.color === 'string') {
    if (!VALID_TAG_COLORS.has(patch.color)) throw new Error('不支持的标签颜色')
    nextColor = patch.color
  }
  const updated = { ...current, name: nextName, color: nextColor }
  state.folderTags = tags.map((tag, i) => (i === index ? updated : tag))
  scheduleSave()
  return updated
}

export function deleteFolderTagState(id) {
  const tags = state.folderTags || []
  if (!tags.some((tag) => tag.id === id)) return false
  state.folderTags = tags.filter((tag) => tag.id !== id)
  const nextMap = {}
  for (const [folder, tagId] of Object.entries(state.folderTagMap || {})) {
    if (tagId !== id) nextMap[folder] = tagId
  }
  state.folderTagMap = nextMap
  scheduleSave()
  return true
}

export function setFolderTagState(folder, tagId) {
  const cleaned = typeof tagId === 'string' ? tagId.trim() : ''
  const nextMap = { ...(state.folderTagMap || {}) }
  if (!cleaned) {
    delete nextMap[folder]
    state.folderTagMap = nextMap
    scheduleSave()
    return ''
  }
  if (!(state.folderTags || []).some((tag) => tag.id === cleaned)) {
    throw new Error('标签不存在')
  }
  nextMap[folder] = cleaned
  state.folderTagMap = nextMap
  scheduleSave()
  return cleaned
}

export function setFolderColorState(folder, color) {
  const cleaned = typeof color === 'string' ? color.trim() : ''
  const nextColors = { ...(state.folderColors || {}) }
  if (!cleaned) {
    delete nextColors[folder]
    state.folderColors = nextColors
    scheduleSave()
    return ''
  }
  if (!VALID_TAG_COLORS.has(cleaned)) {
    throw new Error('不支持的标签颜色')
  }
  nextColors[folder] = cleaned
  state.folderColors = nextColors
  scheduleSave()
  return cleaned
}

export function removeProgressFor(predicate) {
  const next = {}
  for (const [id, value] of Object.entries(state.progress)) {
    if (!predicate(id)) next[id] = value
  }
  state.progress = next
  scheduleSave()
}

export function stateFileExists() {
  return fs.existsSync(STATE_FILE)
}
