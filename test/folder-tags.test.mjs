// 侧边栏文件夹拖拽排序、标签分组与标签配色持久化测试（纯函数 + HTTP 接口 + 状态落盘）。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-folder-tags-'))
process.env.HOME = home
process.env.USERPROFILE = home
process.env.PODWAVE_HOME = home
process.env.PODWAVE_DATA_DIR = path.join(home, '.podwave')
process.env.PODWAVE_MODELS_NO_PROJECT = '1'

const {
  TAG_COLORS,
  EPISODE_GROUP_MODES,
  computeFolderMove,
  filterEpisodesByColor,
  filterEpisodesByTag,
  getTagColorLabel,
  groupEpisodes,
  groupFoldersByTag,
} = await import('../client/src/lib/folderLayout.js')
const stateMod = await import('../src/state.js')
const hostMod = await import('../src/host.js')
const { isScanning, scanLibrary } = await import('../src/library.js')

test('groupFoldersByTag groups folders by tag order and puts orphan/untagged folders into ungrouped', () => {
  const tags = [
    { id: 't1', name: '英语', color: 'coral' },
    { id: 't2', name: '科技', color: 'blue' },
  ]
  const folders = ['/a', '/b', '/c', '/d']
  const map = { '/b': 't2', '/c': 't1', '/d': 'missing-tag' }
  const grouped = groupFoldersByTag(folders, tags, map)

  assert.equal(grouped.groups.length, 2)
  assert.deepEqual(grouped.groups[0].folders, ['/c'])
  assert.deepEqual(grouped.groups[1].folders, ['/b'])
  assert.deepEqual(grouped.ungrouped, ['/a', '/d'])
  assert.equal(TAG_COLORS.length, 8)
})

test('computeFolderMove handles intra-group reorder, cross-tag drop, ungrouping, and no-op drops', () => {
  const folders = ['/a', '/b', '/c']
  const map = { '/b': 't1', '/c': 't1' }

  // 1. 未分类内部拖拽重排（/a 放到 /b 前后、以及把 /c 拖到 /b 前面）
  const intra = computeFolderMove(folders, map, { folder: '/c', targetFolder: '/b', position: 'before' })
  assert.equal(intra.changed, true)
  assert.deepEqual(intra.folders, ['/a', '/c', '/b'])
  assert.equal(intra.tagId, 't1')

  // 2. 把未分类的 /a 拖到标签 t1（targetTagId）
  const toTag = computeFolderMove(folders, map, { folder: '/a', targetTagId: 't1' })
  assert.equal(toTag.changed, true)
  assert.deepEqual(toTag.folders, ['/b', '/c', '/a'])
  assert.equal(toTag.folderTagMap['/a'], 't1')

  // 3. 把标签内的 /c 直接拖到未分类 /a 前面（同时重排顺序并移出标签）
  const cross = computeFolderMove(folders, map, { folder: '/c', targetFolder: '/a', position: 'before' })
  assert.equal(cross.changed, true)
  assert.deepEqual(cross.folders, ['/c', '/a', '/b'])
  assert.equal(cross.tagId, '')
  assert.equal(cross.folderTagMap['/c'], undefined)

  // 4. 通过 targetTagId='' 移出标签到未分类
  const ungroup = computeFolderMove(folders, map, { folder: '/b', targetTagId: '' })
  assert.equal(ungroup.changed, true)
  assert.equal(ungroup.folderTagMap['/b'], undefined)

  // 5. 拖到自身或相同标签页头应判定为 no-op
  const noopSelf = computeFolderMove(folders, map, { folder: '/a', targetFolder: '/a', position: 'before' })
  assert.equal(noopSelf.changed, false)
  const noopSameTag = computeFolderMove(folders, map, { folder: '/b', targetTagId: 't1' })
  assert.equal(noopSameTag.changed, false)
})

test('folder tags CRUD, folder drag order persistence, and state.json reload', async () => {
  const effects = []
  let handler = null
  const ctx = {
    get: (name) => (name === 'connection' ? { requestRejection: () => null } : undefined),
    effect: (fn) => {
      const dispose = fn()
      if (typeof dispose === 'function') effects.push(dispose)
      return dispose
    },
    webServer: {
      register: (config) => {
        handler = config.handler
        return () => {}
      },
    },
  }
  const server = http.createServer((req, res) => handler(req, res))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${server.address().port}`

  try {
    hostMod.default.apply(ctx)

    const dirA = path.join(home, 'PodsA')
    const dirB = path.join(home, 'PodsB')
    const dirC = path.join(home, 'PodsC')
    fs.mkdirSync(dirA, { recursive: true })
    fs.mkdirSync(dirB, { recursive: true })
    fs.mkdirSync(dirC, { recursive: true })

    const realA = (await (await fetch(`${base}/podwave/api/folders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: dirA }),
    })).json()).folder
    const realB = (await (await fetch(`${base}/podwave/api/folders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: dirB }),
    })).json()).folder
    const realC = (await (await fetch(`${base}/podwave/api/folders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: dirC }),
    })).json()).folder

    // 1. 创建不同颜色的标签 + 校验错误参数
    const emptyTagRes = await fetch(`${base}/podwave/api/folder-tags`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: '   ', color: 'coral' }),
    })
    assert.equal(emptyTagRes.status, 400)

    const badColorRes = await fetch(`${base}/podwave/api/folder-tags`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: '坏颜色', color: 'neon-pink' }),
    })
    assert.equal(badColorRes.status, 400)

    const tag1Res = await fetch(`${base}/podwave/api/folder-tags`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: '英语精听', color: 'coral' }),
    })
    assert.equal(tag1Res.status, 200)
    const tag1 = (await tag1Res.json()).tag
    assert.equal(tag1.name, '英语精听')
    assert.equal(tag1.color, 'coral')

    const tag2Res = await fetch(`${base}/podwave/api/folder-tags`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: '科技闲聊', color: 'blue' }),
    })
    assert.equal(tag2Res.status, 200)
    const tag2 = (await tag2Res.json()).tag
    assert.equal(tag2.color, 'blue')

    // 2. 修改标签名称和颜色
    const patchTagRes = await fetch(`${base}/podwave/api/folder-tags/${encodeURIComponent(tag1.id)}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: '英文节目', color: 'purple' }),
    })
    assert.equal(patchTagRes.status, 200)
    const patchedTag = (await patchTagRes.json()).tag
    assert.equal(patchedTag.name, '英文节目')
    assert.equal(patchedTag.color, 'purple')

    const missingTagRes = await fetch(`${base}/podwave/api/folder-tags/tag-missing`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ color: 'amber' }),
    })
    assert.equal(missingTagRes.status, 404)

    // 3. 拖拽重排并分类：PUT /api/folders/order
    const orderRes = await fetch(`${base}/podwave/api/folders/order`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        folders: [realC, realA, realB],
        move: { path: realC, tagId: tag1.id },
      }),
    })
    assert.equal(orderRes.status, 200)
    const orderBody = await orderRes.json()
    assert.deepEqual(orderBody.folders, [realC, realA, realB])
    assert.equal(orderBody.folderTagMap[realC], tag1.id)

    // GET /api/state 与 GET /api/episodes 均保持新顺序与标签映射
    const stateBody = await (await fetch(`${base}/podwave/api/state`)).json()
    assert.deepEqual(stateBody.folders, [realC, realA, realB])
    assert.equal(stateBody.folderTags.length, 2)
    assert.equal(stateBody.folderTagMap[realC], tag1.id)

    const epBody = await (await fetch(`${base}/podwave/api/episodes`)).json()
    assert.deepEqual(epBody.folders, [realC, realA, realB])
    assert.equal(epBody.folderTagMap[realC], tag1.id)

    // 4. PATCH /api/folders 可同时/分别改显示别名、tagId 与独立色标 color
    const patchFolderRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realA, name: '科技主站', tagId: tag2.id, color: 'coral' }),
    })
    assert.equal(patchFolderRes.status, 200)
    const patchFolderBody = await patchFolderRes.json()
    assert.equal(patchFolderBody.name, '科技主站')
    assert.equal(patchFolderBody.tagId, tag2.id)
    assert.equal(patchFolderBody.color, 'coral')
    assert.equal(patchFolderBody.folderNames[realA], '科技主站')
    assert.equal(patchFolderBody.folderTagMap[realA], tag2.id)
    assert.equal(patchFolderBody.folderColors[realA], 'coral')

    // 无效颜色返回 400
    const badFolderColorRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realA, color: 'neon' }),
    })
    assert.equal(badFolderColorRes.status, 400)

    // PUT /api/folders/order、GET /api/state 与 GET /api/episodes 均保留 folderColors
    const orderRes2 = await fetch(`${base}/podwave/api/folders/order`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ folders: [realC, realA, realB] }),
    })
    assert.equal(orderRes2.status, 200)
    assert.equal((await orderRes2.json()).folderColors[realA], 'coral')

    const stateBody2 = await (await fetch(`${base}/podwave/api/state`)).json()
    assert.equal(stateBody2.folderColors[realA], 'coral')

    const epBody2 = await (await fetch(`${base}/podwave/api/episodes`)).json()
    assert.equal(epBody2.folderColors[realA], 'coral')

    // 5. flushState + initState 落盘后重读验证持久化
    await stateMod.flushState()
    await stateMod.initState()
    const reloaded = stateMod.getState()
    assert.deepEqual(reloaded.folders, [realC, realA, realB])
    assert.equal(reloaded.folderTags.find((t) => t.id === tag1.id)?.color, 'purple')
    assert.equal(reloaded.folderTagMap[realC], tag1.id)
    assert.equal(reloaded.folderTagMap[realA], tag2.id)
    assert.equal(reloaded.folderColors[realA], 'coral')

    // 清空文件夹颜色（恢复默认绿）
    const clearColorRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realA, color: '' }),
    })
    assert.equal(clearColorRes.status, 200)
    const clearColorBody = await clearColorRes.json()
    assert.equal(clearColorBody.color, '')
    assert.equal(clearColorBody.folderColors[realA], undefined)

    // 再设颜色以便验证删除文件夹时清理 folderColors
    const reColorRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realA, color: 'blue' }),
    })
    assert.equal(reColorRes.status, 200)
    assert.equal((await reColorRes.json()).folderColors[realA], 'blue')

    // 6. 删除工作区标签：文件夹回到未归类，目录本身与文件夹色标不移除
    const delTagRes = await fetch(`${base}/podwave/api/folder-tags/${encodeURIComponent(tag1.id)}`, {
      method: 'DELETE',
    })
    assert.equal(delTagRes.status, 200)
    const delTagBody = await delTagRes.json()
    assert.equal(delTagBody.folderTags.length, 1)
    assert.equal(delTagBody.folderTagMap[realC], undefined)
    assert.equal(delTagBody.folderTagMap[realA], tag2.id)
    assert.equal(stateMod.getState().folders.includes(realC), true, '删工作区不能把文件夹删掉')

    // 7. 移除文件夹：一并清理 folderTagMap 与 folderColors
    const delFolderRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'DELETE',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realA }),
    })
    assert.equal(delFolderRes.status, 200)
    const delFolderBody = await delFolderRes.json()
    assert.equal(delFolderBody.folderTagMap[realA], undefined)
    assert.equal(delFolderBody.folderColors[realA], undefined)
  } finally {
    server.closeAllConnections?.()
    await new Promise((resolve) => server.close(resolve))
    // DELETE 返回时扫描可能还没结束。先等本轮扫描更新监听器，再卸载测试宿主；
    // 否则回调会在清理之后重建监听器，Linux 上测试进程无法退出。
    try {
      if (isScanning()) await scanLibrary()
    } finally {
      for (const dispose of effects) {
        try {
          dispose()
        } catch {
          /* ignore */
        }
      }
    }
    assert.deepEqual(hostMod.watcherStatus(), { watchers: 0, polling: false, rescanPending: false })
  }
})

test('filterEpisodesByTag, filterEpisodesByColor, and groupEpisodes support workspace/color filtering and arrangement', () => {
  const tags = [
    { id: 't1', name: '英语', color: 'coral' },
    { id: 't2', name: '科技', color: 'blue' },
  ]
  const folders = ['/f1', '/f2', '/f3']
  const folderNames = { '/f1': 'BBC 精听' }
  const folderTagMap = { '/f1': 't1', '/f2': 't2', '/f-orphan': 'deleted' }
  const folderColors = { '/f1': 'coral', '/f2': 'blue' }
  const episodes = [
    { id: 'e1', root: '/f1', hasTranscript: true, hasTranslation: true },
    { id: 'e2', root: '/f2', hasTranscript: true, hasTranslation: false },
    { id: 'e3', root: '/f3', hasTranscript: false, hasTranslation: false },
    { id: 'e4', root: null, hasTranscript: true, partialTranscript: true, hasTranslation: false },
  ]

  assert.equal(EPISODE_GROUP_MODES.length, 5)
  assert.equal(getTagColorLabel('coral'), '朱红')
  assert.equal(getTagColorLabel(''), '默认绿')
  assert.deepEqual(filterEpisodesByTag(episodes, '', tags, folderTagMap).map((e) => e.id), ['e1', 'e2', 'e3', 'e4'])
  assert.deepEqual(filterEpisodesByTag(episodes, 't1', tags, folderTagMap).map((e) => e.id), ['e1'])
  assert.deepEqual(filterEpisodesByTag(episodes, '__ungrouped__', tags, folderTagMap).map((e) => e.id), ['e3', 'e4'])
  assert.deepEqual(filterEpisodesByTag(episodes, 'deleted', tags, folderTagMap).map((e) => e.id), [])

  assert.deepEqual(filterEpisodesByColor(episodes, '', folderColors).map((e) => e.id), ['e1', 'e2', 'e3', 'e4'])
  assert.deepEqual(filterEpisodesByColor(episodes, 'coral', folderColors).map((e) => e.id), ['e1'])
  assert.deepEqual(filterEpisodesByColor(episodes, '__default__', folderColors).map((e) => e.id), ['e3', 'e4'])

  const byWorkspace = groupEpisodes(episodes, { groupBy: 'workspace', folders, folderTags: tags, folderTagMap, folderNames })
  assert.deepEqual(byWorkspace.map((g) => [g.label, g.color, g.items.map((i) => i.id)]), [
    ['英语', 'coral', ['e1']],
    ['科技', 'blue', ['e2']],
    ['未归类', '', ['e3', 'e4']],
  ])
  // 旧配置 'tag' 向后兼容映射到工作区排布
  const byLegacyTag = groupEpisodes(episodes, { groupBy: 'tag', folders, folderTags: tags, folderTagMap, folderNames })
  assert.deepEqual(byLegacyTag.map((g) => [g.label, g.items.map((i) => i.id)]), [
    ['英语', ['e1']],
    ['科技', ['e2']],
    ['未归类', ['e3', 'e4']],
  ])

  const byColor = groupEpisodes(episodes, { groupBy: 'color', folders, folderColors })
  assert.deepEqual(byColor.map((g) => [g.label, g.color, g.items.map((i) => i.id)]), [
    ['朱红', 'coral', ['e1']],
    ['钴蓝', 'blue', ['e2']],
    ['默认绿', '', ['e3', 'e4']],
  ])

  const byFolder = groupEpisodes(episodes, {
    groupBy: 'folder',
    folders,
    folderTags: tags,
    folderTagMap,
    folderColors,
    folderNames,
    fallbackFolderLabel: (f) => f.slice(1),
  })
  assert.deepEqual(byFolder.map((g) => [g.label, g.color, g.items.map((i) => i.id)]), [
    ['BBC 精听', 'coral', ['e1']],
    ['f2', 'blue', ['e2']],
    ['f3', '', ['e3']],
    ['其他来源', '', ['e4']],
  ])

  const byTx = groupEpisodes(episodes, { groupBy: 'transcript' })
  assert.deepEqual(byTx.map((g) => [g.label, g.items.map((i) => i.id)]), [
    ['双语字幕', ['e1']],
    ['仅有字幕', ['e2']],
    ['未听写', ['e3', 'e4']],
  ])
})
