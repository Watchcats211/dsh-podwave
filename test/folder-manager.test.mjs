// 添加与管理文件夹系统的后端接口测试：常用目录自动探测 + 手动路径实时预览 + 重叠检查。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-folders-'))
process.env.HOME = home
process.env.USERPROFILE = home
process.env.PODWAVE_HOME = home
process.env.PODWAVE_DATA_DIR = path.join(home, '.podwave')
process.env.PODWAVE_MODELS_NO_PROJECT = '1'

const downloadsDir = path.join(home, 'Downloads')
const podcastsDir = path.join(home, 'Music', 'Podcasts')
const nestedChild = path.join(podcastsDir, 'show-a')
fs.mkdirSync(downloadsDir, { recursive: true })
fs.mkdirSync(nestedChild, { recursive: true })
fs.writeFileSync(path.join(downloadsDir, 'ep1.mp3'), 'dummy')
fs.writeFileSync(path.join(downloadsDir, 'ep2.m4a'), 'dummy')
fs.writeFileSync(path.join(nestedChild, 'ep3.mp3'), 'dummy')

test('host: folders suggestions & preview endpoints detect local directories and overlap', async () => {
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
    const host = (await import('../src/host.js')).default
    host.apply(ctx)

    // 1. suggestions 应发现 ~/Downloads (2) 与 ~/Music/Podcasts (1)
    const sugRes = await fetch(`${base}/podwave/api/folders/suggestions`)
    assert.equal(sugRes.status, 200)
    const sugBody = await sugRes.json()
    const dl = sugBody.suggestions.find((s) => s.label === '下载')
    const pod = sugBody.suggestions.find((s) => s.label === 'Music / Podcasts')
    assert.ok(dl && dl.audioCount === 2 && dl.alreadyAdded === false)
    assert.ok(pod && pod.audioCount === 1 && pod.alreadyAdded === false)

    // 2. preview 有效路径返回 audioCount，无效路径返回 ok: false
    const okPreview = await (await fetch(`${base}/podwave/api/folders/preview`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: '~/Downloads' }),
    })).json()
    assert.equal(okPreview.ok, true)
    assert.equal(okPreview.audioCount, 2)

    const missingPreview = await (await fetch(`${base}/podwave/api/folders/preview`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: '~/NonExistentDirXYZ' }),
    })).json()
    assert.equal(missingPreview.ok, false)

    // 3. 添加 ~/Music/Podcasts 后，suggestions 应标为 alreadyAdded，preview 子目录应报 overlap
    const addRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: '~/Music/Podcasts' }),
    })
    assert.equal(addRes.status, 200)

    const sugAfter = await (await fetch(`${base}/podwave/api/folders/suggestions`)).json()
    const podAfter = sugAfter.suggestions.find((s) => s.label === 'Music / Podcasts')
    assert.equal(podAfter.alreadyAdded, true)
    assert.equal(sugAfter.folders.length, 1)

    const childPreview = await (await fetch(`${base}/podwave/api/folders/preview`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: '~/Music/Podcasts/show-a' }),
    })).json()
    assert.equal(childPreview.ok, false)
    assert.match(childPreview.error, /重叠/)

    // 4. 小宇宙离线音频缓存统计与清理（不删字幕）
    const xyzDir = path.join(home, '.podwave', 'xyz-media')
    const txDir = path.join(home, '.podwave', 'transcripts')
    fs.mkdirSync(xyzDir, { recursive: true })
    fs.mkdirSync(txDir, { recursive: true })
    fs.writeFileSync(path.join(xyzDir, 'ep-test-1.m4a'), Buffer.alloc(2048, 1))
    fs.writeFileSync(path.join(xyzDir, 'ep-test-2.m4a.part'), Buffer.alloc(1024, 2))
    fs.writeFileSync(path.join(txDir, 'keep-me.json'), '{"ok":true}')

    const cacheBefore = await (await fetch(`${base}/podwave/api/xyz/cache`)).json()
    assert.equal(cacheBefore.files, 2)
    assert.equal(cacheBefore.bytes, 3072)

    const cleared = await (await fetch(`${base}/podwave/api/xyz/cache`, { method: 'DELETE' })).json()
    assert.equal(cleared.ok, true)
    assert.equal(cleared.removedFiles, 2)
    assert.equal(cleared.freedBytes, 3072)
    assert.equal(cleared.files, 0)
    assert.equal(cleared.bytes, 0)
    assert.equal(fs.existsSync(path.join(txDir, 'keep-me.json')), true)

    // 5. 文件夹重命名（只改侧边栏显示别名，不动磁盘目录；空字符串恢复默认；删除文件夹清理别名）
    const renameRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: '~/Music/Podcasts', name: '  科技与AI播客  ' }),
    })
    assert.equal(renameRes.status, 200)
    const renameBody = await renameRes.json()
    const realPodcastsDir = renameBody.path
    assert.equal(renameBody.name, '科技与AI播客')
    assert.equal(renameBody.folderNames[realPodcastsDir], '科技与AI播客')
    assert.equal(fs.existsSync(podcastsDir), true, '重命名只改显示名称，不能改动磁盘目录')

    const stateAfterRename = await (await fetch(`${base}/podwave/api/state`)).json()
    assert.equal(stateAfterRename.folderNames[realPodcastsDir], '科技与AI播客')

    const epAfterRename = await (await fetch(`${base}/podwave/api/episodes`)).json()
    assert.equal(epAfterRename.folderNames[realPodcastsDir], '科技与AI播客')

    const sugRenamed = await (await fetch(`${base}/podwave/api/folders/suggestions`)).json()
    const renamedEntry = sugRenamed.folders.find((f) => f.path === realPodcastsDir)
    assert.equal(renamedEntry?.name, '科技与AI播客')
    assert.equal(renamedEntry?.customName, '科技与AI播客')

    // 空名称恢复默认
    const resetRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realPodcastsDir, name: '   ' }),
    })
    assert.equal(resetRes.status, 200)
    const resetBody = await resetRes.json()
    assert.equal(resetBody.name, '')
    assert.equal(resetBody.folderNames[realPodcastsDir], undefined)

    const sugReset = await (await fetch(`${base}/podwave/api/folders/suggestions`)).json()
    const resetEntry = sugReset.folders.find((f) => f.path === realPodcastsDir)
    assert.equal(resetEntry?.name, 'Podcasts')
    assert.equal(resetEntry?.customName, '')

    // 错误参数校验：不存在的目录 404，缺少 name 400
    const missingFolderRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: '~/NotAddedFolder', name: 'abc' }),
    })
    assert.equal(missingFolderRes.status, 404)

    const badNameRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realPodcastsDir }),
    })
    assert.equal(badNameRes.status, 400)

    // 先重命名再删除文件夹，别名映射应随之一并清理
    await fetch(`${base}/podwave/api/folders`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realPodcastsDir, name: '待删别名' }),
    })
    const delRes = await fetch(`${base}/podwave/api/folders`, {
      method: 'DELETE',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: realPodcastsDir }),
    })
    assert.equal(delRes.status, 200)
    const delBody = await delRes.json()
    assert.equal(delBody.folderNames[realPodcastsDir], undefined)
    const stateAfterDel = await (await fetch(`${base}/podwave/api/state`)).json()
    assert.equal(stateAfterDel.folderNames[realPodcastsDir], undefined)
  } finally {
    await new Promise((resolve) => server.close(resolve))
    for (const dispose of effects) {
      try {
        dispose()
      } catch {
        /* ignore */
      }
    }
  }
})
