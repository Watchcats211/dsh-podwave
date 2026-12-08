// 侧边栏文件夹分组与拖拽排布的纯函数（方便直接在 node 里单测）。

export const TAG_COLORS = [
  { id: 'coral', label: '朱红' },
  { id: 'amber', label: '琥珀' },
  { id: 'emerald', label: '翠绿' },
  { id: 'teal', label: '青蓝' },
  { id: 'blue', label: '钴蓝' },
  { id: 'purple', label: '紫罗兰' },
  { id: 'pink', label: '玫粉' },
  { id: 'slate', label: '石板灰' },
]

export function getTagColorLabel(colorId) {
  if (!colorId) return '默认绿'
  return TAG_COLORS.find((c) => c.id === colorId)?.label || '默认绿'
}

/**
 * 按标签顺序把侧边栏文件夹分桶；不存在或已删除标签里的目录归入 ungrouped。
 */
export function groupFoldersByTag(folders = [], folderTags = [], folderTagMap = {}) {
  const tagIds = new Set(folderTags.map((tag) => tag.id))
  const buckets = new Map(folderTags.map((tag) => [tag.id, []]))
  const ungrouped = []
  for (const folder of folders) {
    const tagId = folderTagMap?.[folder]
    if (tagId && tagIds.has(tagId)) {
      buckets.get(tagId).push(folder)
    } else {
      ungrouped.push(folder)
    }
  }
  return {
    groups: folderTags.map((tag) => ({ tag, folders: buckets.get(tag.id) || [] })),
    ungrouped,
  }
}

/**
 * 计算拖拽移动后的文件夹顺序与目标标签，未发生有效变化时 changed = false。
 */
export function computeFolderMove(
  folders = [],
  folderTagMap = {},
  { folder, targetFolder = '', position = 'after', targetTagId } = {},
) {
  const prevTagId = folderTagMap?.[folder] || ''
  if (!folder || !folders.includes(folder)) {
    return { folders: [...folders], folderTagMap: { ...folderTagMap }, tagId: prevTagId, changed: false }
  }

  let nextFolders = [...folders]
  let nextTagId = prevTagId

  if (targetFolder) {
    if (targetFolder === folder || !folders.includes(targetFolder)) {
      return { folders: [...folders], folderTagMap: { ...folderTagMap }, tagId: prevTagId, changed: false }
    }
    nextTagId = folderTagMap?.[targetFolder] || ''
    const rest = folders.filter((entry) => entry !== folder)
    const idx = rest.indexOf(targetFolder)
    const insertAt = position === 'before' ? idx : idx + 1
    rest.splice(insertAt, 0, folder)
    nextFolders = rest
  } else if (targetTagId !== undefined) {
    nextTagId = String(targetTagId || '')
    if (nextTagId === prevTagId) {
      return { folders: [...folders], folderTagMap: { ...folderTagMap }, tagId: prevTagId, changed: false }
    }
    const rest = folders.filter((entry) => entry !== folder)
    let lastSameTagIndex = -1
    for (let i = 0; i < rest.length; i += 1) {
      if ((folderTagMap?.[rest[i]] || '') === nextTagId) lastSameTagIndex = i
    }
    const insertAt = lastSameTagIndex >= 0 ? lastSameTagIndex + 1 : rest.length
    rest.splice(insertAt, 0, folder)
    nextFolders = rest
  } else {
    return { folders: [...folders], folderTagMap: { ...folderTagMap }, tagId: prevTagId, changed: false }
  }

  const nextTagMap = { ...folderTagMap }
  if (nextTagId) nextTagMap[folder] = nextTagId
  else delete nextTagMap[folder]

  const orderChanged = nextFolders.length !== folders.length || nextFolders.some((entry, idx) => entry !== folders[idx])
  const changed = orderChanged || nextTagId !== prevTagId
  return { folders: nextFolders, folderTagMap: nextTagMap, tagId: nextTagId, changed }
}

export const EPISODE_GROUP_MODES = [
  { id: 'none', label: '平铺列表' },
  { id: 'workspace', label: '按工作区排布' },
  { id: 'color', label: '按色标排布' },
  { id: 'folder', label: '按文件夹排布' },
  { id: 'transcript', label: '按听写状态排布' },
]

/**
 * 按文件夹色标筛选单集：'' = 全部；'__default__' = 默认绿；其余匹配 folderColors[root]。
 */
export function filterEpisodesByColor(items = [], colorFilter = '', folderColors = {}) {
  if (!colorFilter) return items
  if (colorFilter === '__default__') {
    return items.filter((item) => !item?.root || !folderColors?.[item.root])
  }
  return items.filter((item) => item?.root && folderColors?.[item.root] === colorFilter)
}

/**
 * 按逻辑工作区筛选单集：'' = 全部工作区；'__ungrouped__' = 未归类；其余按文件夹归属工作区过滤。
 */
export function filterEpisodesByTag(items = [], tagFilter = '', folderTags = [], folderTagMap = {}) {
  if (!tagFilter) return items
  const validTagIds = new Set(folderTags.map((tag) => tag.id))
  if (tagFilter === '__ungrouped__') {
    return items.filter((item) => !item?.root || !validTagIds.has(folderTagMap?.[item.root]))
  }
  if (!validTagIds.has(tagFilter)) return []
  return items.filter((item) => item?.root && folderTagMap?.[item.root] === tagFilter)
}

/**
 * 按类型对单集列表分组排布：支持平铺 / 按工作区 / 按色标 / 按文件夹 / 按听写状态，跳过空分组。
 */
export function groupEpisodes(
  items = [],
  { groupBy = 'none', folders = [], folderTags = [], folderTagMap = {}, folderColors = {}, folderNames = {}, fallbackFolderLabel = (f) => f } = {},
) {
  if (groupBy === 'none' || !items.length) {
    return [{ key: 'all', label: '', color: '', kind: 'none', items }]
  }

  if (groupBy === 'workspace' || groupBy === 'tag') {
    const validTagIds = new Set(folderTags.map((tag) => tag.id))
    const buckets = new Map(folderTags.map((tag) => [tag.id, []]))
    const ungrouped = []
    for (const item of items) {
      const tagId = item?.root ? folderTagMap?.[item.root] : ''
      if (tagId && validTagIds.has(tagId)) buckets.get(tagId).push(item)
      else ungrouped.push(item)
    }
    const groups = []
    for (const tag of folderTags) {
      const list = buckets.get(tag.id) || []
      if (list.length) groups.push({ key: `tag:${tag.id}`, label: tag.name, color: tag.color, kind: 'workspace', items: list })
    }
    if (ungrouped.length) {
      groups.push({ key: 'tag:__ungrouped__', label: '未归类', color: '', kind: 'workspace', items: ungrouped })
    }
    return groups
  }

  if (groupBy === 'color') {
    const buckets = new Map(TAG_COLORS.map((c) => [c.id, []]))
    const uncolored = []
    for (const item of items) {
      const colorId = item?.root ? folderColors?.[item.root] : ''
      if (colorId && buckets.has(colorId)) buckets.get(colorId).push(item)
      else uncolored.push(item)
    }
    const groups = []
    for (const c of TAG_COLORS) {
      const list = buckets.get(c.id) || []
      if (list.length) groups.push({ key: `color:${c.id}`, label: c.label, color: c.id, kind: 'color', items: list })
    }
    if (uncolored.length) {
      groups.push({ key: 'color:__default__', label: '默认绿', color: '', kind: 'color', items: uncolored })
    }
    return groups
  }

  if (groupBy === 'folder') {
    const buckets = new Map()
    for (const item of items) {
      const key = item?.root || '__other__'
      const list = buckets.get(key) || []
      list.push(item)
      buckets.set(key, list)
    }
    const groups = []
    const seen = new Set()
    for (const folder of folders) {
      const list = buckets.get(folder)
      if (!list?.length) continue
      seen.add(folder)
      groups.push({
        key: `folder:${folder}`,
        label: folderNames?.[folder] || fallbackFolderLabel(folder),
        color: folderColors?.[folder] || '',
        kind: 'folder',
        items: list,
      })
    }
    for (const [key, list] of buckets.entries()) {
      if (seen.has(key) || !list.length) continue
      groups.push({
        key: `folder:${key}`,
        label: key === '__other__' ? '其他来源' : (folderNames?.[key] || fallbackFolderLabel(key)),
        color: key === '__other__' ? '' : (folderColors?.[key] || ''),
        kind: 'folder',
        items: list,
      })
    }
    return groups
  }

  if (groupBy === 'transcript') {
    const bilingual = []
    const transcribed = []
    const pending = []
    for (const item of items) {
      if (item?.hasTranscript && !item?.partialTranscript && item?.hasTranslation) bilingual.push(item)
      else if (item?.hasTranscript && !item?.partialTranscript) transcribed.push(item)
      else pending.push(item)
    }
    const groups = []
    if (bilingual.length) groups.push({ key: 'tx:bilingual', label: '双语字幕', color: 'teal', kind: 'transcript', items: bilingual })
    if (transcribed.length) groups.push({ key: 'tx:transcribed', label: '仅有字幕', color: 'emerald', kind: 'transcript', items: transcribed })
    if (pending.length) groups.push({ key: 'tx:pending', label: '未听写', color: 'slate', kind: 'transcript', items: pending })
    return groups
  }

  return [{ key: 'all', label: '', color: '', kind: 'none', items }]
}
