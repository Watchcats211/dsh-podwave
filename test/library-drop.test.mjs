import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { dropPaths, importSummary } from '../client/src/lib/dropPaths.js'

const home = await fsp.mkdtemp(path.join(os.tmpdir(), 'podwave-library-drop-'))
after(() => fsp.rm(home, { recursive: true, force: true }))
process.env.PODWAVE_HOME = home
process.env.PODWAVE_DATA_DIR = path.join(home, '.podwave')
process.env.PODWAVE_LITERAL = 'expanded'
const { getState } = await import('../src/state.js')
const { addFolder, expandHome, getEpisodes, getScanState, scanLibrary } = await import('../src/library.js')

test('Windows 解析资源管理器路径、盘符和 UNC，保留文件 URL 的字面字符', () => {
  const win = (input) => expandHome(input, { windows: true })
  assert.equal(win('  "D:\\音乐 2026\\播客" '), 'D:\\音乐 2026\\播客')
  assert.equal(win('"D:\\%PODWAVE_LITERAL%\\播客"'), 'D:\\%PODWAVE_LITERAL%\\播客')
  assert.equal(win('"\\\\nas\\share\\播客"'), '\\\\nas\\share\\播客')
  assert.equal(win('file:///D:/%E9%9F%B3%E4%B9%90%202026/%23%2520%25PODWAVE_LITERAL%25'), 'D:\\音乐 2026\\#%20%PODWAVE_LITERAL%')
  assert.equal(win('file://nas/share/播客%201'), '\\\\nas\\share\\播客 1')
  assert.equal(expandHome('/tmp/"节目"', { windows: false }), '/tmp/"节目"')
  assert.equal(expandHome('file:///tmp/%23%3F%25', { windows: false }), '/tmp/#?%')
  for (const bad of ['file:', 'file:relative', 'file://', 'file://localhost', 'file:///D:/%ZZ', 'file:///D:/%2F', 'file:///D:/%00']) {
    assert.equal(win(bad), '', bad)
    assert.equal(expandHome(bad, { windows: false }), '', bad)
  }
  assert.equal(win('file:///D:relative'), '')
  assert.equal(win('"D:relative"'), '')
  assert.equal(expandHome('file://nas/share/a', { windows: false }), '')
})

test('拖放只取一份原生绝对路径；没有时原样传递 file: URL，由宿主逐个判断', () => {
  const uri = 'file:///D:/音乐%202026'
  const getData = () => `# comment\r\n${uri}\r\nhttps://example.invalid\n${uri}\nfile:///D:/%ZZ`
  const files = ['D:\\音乐 2026', 'D:\\音乐 2026', '\\\\nas\\share', '/tmp/播客'].map((path) => ({ path }))
  assert.deepEqual(dropPaths({ files, getData }), ['D:\\音乐 2026', '\\\\nas\\share', '/tmp/播客'])
  assert.deepEqual(dropPaths({ files: [{ path: 'relative.mp3' }], getData }), [uri, 'file:///D:/%ZZ'])
  assert.deepEqual(dropPaths({ files: [{ name: 'upload.mp3' }] }), [])
})

test('拖放结果区分不存在、重复、重叠、无效路径和其他错误，不把失败说成重复', () => {
  const summary = (...reasons) => importSummary({ skipped: reasons.map((reason) => ({ reason })) })
  assert.equal(summary('not-found'), '跳过 1 项：找不到文件或文件夹')
  assert.match(summary('invalid-path'), /路径无效/)
  assert.match(summary('duplicate'), /已在媒体库中/)
  assert.match(summary('overlap'), /重叠/)
  assert.match(summary('unsupported'), /不支持的音频格式/)
  assert.match(summary('unknown'), /导入失败/)
  assert.equal(importSummary({ added: 1, skipped: [{ reason: 'duplicate' }] }), '已导入 1 项；跳过 1 项：已在媒体库中')
})

test('URL 解析后挂载时不再展开文件夹名里的环境变量或百分号', async () => {
  const folder = path.join(home, '%PODWAVE_LITERAL% # %20 100%')
  await fsp.mkdir(folder)
  const target = expandHome(pathToFileURL(folder).href)
  assert.equal(target, folder)
  assert.equal(expandHome(target), folder, '拖放原生路径也不能展开文件名中的环境变量')
  assert.equal(await addFolder(target, { expanded: true }), await fsp.realpath(folder))
})

test('扫描中换根时共享同一 Promise，补扫最新集合并更新缓存里的目录归属；重排不补扫', async (t) => {
  const parent = path.join(home, '音乐')
  const child = path.join(parent, '专辑')
  const old = path.join(home, '旧目录')
  const next = path.join(home, '新目录')
  for (const dir of [child, old, next]) {
    await fsp.mkdir(dir, { recursive: true })
    await fsp.writeFile(path.join(dir, `${path.basename(dir)}.mp3`), Buffer.alloc(64))
  }
  const reads = t.mock.method(fsp, 'readdir')
  const passes = (dir) => reads.mock.calls.filter(({ arguments: [root] }) => root === dir).length
  const state = getState()
  state.folders = [parent, old]
  const active = scanLibrary()
  state.folders = [child, next]
  assert.equal(scanLibrary(), active)
  assert.equal(getScanState().running, true)
  const scanned = await active
  assert.equal(getScanState().running, false)
  assert.deepEqual(new Set(scanned.map((item) => item.title)), new Set(['专辑', '新目录']))
  assert.equal(passes(parent), 1)
  assert.equal(passes(child), 2)
  assert.equal(passes(next), 1)
  const cached = getEpisodes().find((item) => item.title === '专辑')
  assert.equal(cached.root, child)
  assert.equal(cached.rel, '')

  const shared = scanLibrary()
  assert.equal(scanLibrary(), shared)
  state.folders = [next, child]
  assert.equal(scanLibrary(), shared)
  await shared
  assert.equal(passes(child), 3)
  assert.equal(passes(next), 2)
})
