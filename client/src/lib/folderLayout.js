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
