// 发布版的模型默认位置由 host 从 DSH 的 workspaceRegistry 里学：
// 挑「最近更新」的工作区当当前工作区，其余工作区留在候选里，
// 这样切工作区时已下载的模型不会突然「消失」。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-host-workspace-'))
process.env.HOME = home
process.env.PODWAVE_DATA_DIR = path.join(home, '.podwave')
process.env.PODWAVE_UPDATE_REGISTRY = 'http://127.0.0.1:9'

const models = await import('../src/models.js')
const { trackWorkspaces } = await import('../src/dsh-workspaces.js')

function publishedStart() {
  // 一份「没有 .git、也没有 file: 依赖」的安装目录 = 发布版的样子
  const dir = path.join(home, 'published', 'node_modules', 'dsh-podwave', 'src')
  fs.mkdirSync(dir, { recursive: true })
  return dir
}

function fakeCtx(workspaces) {
  return {
    get: (name) => {
      if (name === 'connection') return { requestRejection: () => null }
      if (name === 'workspaceRegistry') return { list: () => workspaces }
      return undefined
    },
    effect: (fn) => {
      const dispose = fn()
      return dispose
    },
    webServer: {
      register: () => () => {},
    },
  }
}

test('host learns the current workspace from workspaceRegistry', async () => {
  const older = path.join(home, 'ws-older')
  const newer = path.join(home, 'ws-newer')
  fs.mkdirSync(older, { recursive: true })
  fs.mkdirSync(newer, { recursive: true })

  const host = (await import('../src/host.js')).default
  host.apply(
    fakeCtx([
      { path: older, updatedAt: '2026-08-01T00:00:00.000Z', createdAt: '2026-07-01T00:00:00.000Z' },
      { path: newer, updatedAt: '2026-11-16T00:00:00.000Z', createdAt: '2026-10-01T00:00:00.000Z' },
    ]),
  )

  assert.equal(models.getWorkspaceRoot(), newer)
  // 两个工作区都在候选里：当前第一，旧的后备
  assert.deepEqual(models.knownWorkspaceRoots(), [newer, older])
  assert.equal(models.defaultModelsDir(publishedStart()), path.join(newer, 'models'))

  // 旧工作区里已经有模型时，切过去也能接着用
  fs.mkdirSync(path.join(older, 'models', 'qwen3-asr-1.7b-8bit'), { recursive: true })
  fs.writeFileSync(path.join(older, 'models', 'qwen3-asr-1.7b-8bit', 'model.safetensors'), 'x')
  assert.equal(models.defaultModelsDir(publishedStart()), path.join(older, 'models'))

  models.setWorkspaceRoot('')
})

function track(t, registry, workingDirectory) {
  let listener
  const dispose = trackWorkspaces({
    get: name => ({ workspaceRegistry: registry, workingDirectory })[name],
    on(event, fn) {
      assert.equal(event, 'session/created')
      listener = fn
      return { dispose() { listener = null } }
    },
  })
  t.after(() => {
    dispose()
    assert.equal(listener, null)
    assert.deepEqual(models.knownWorkspaceRoots(), [])
  })
  return (cwd, data) => listener({ header: { cwd }, ...data })
}

test('DSH 0.4 preserves environment order, selects the closest local root and finds old downloads', t => {
  const main = path.join(home, 'main')
  const nested = path.join(main, 'nested')
  const shared = path.join(home, 'shared')
  const old = path.join(home, 'previous')
  for (const root of [nested, shared, old]) fs.mkdirSync(root, { recursive: true })
  const dir = path => ({ kind: 'dir', path })
  const environments = new Map([
    ['a', { resources: [dir(main), dir(shared), dir(nested), dir('relative'), { kind: 'other', path: home }] }],
    ['b', { resources: [dir(old), dir(shared)] }],
  ])
  const registry = {
    list: () => [
      { defaultEnvironmentId: 'b', updatedAt: '2026-01-01' },
      { defaultEnvironmentId: 'a', updatedAt: '2026-02-01' },
    ],
    environments,
  }
  const created = track(t, registry, { get: session => session.current, host: session => session.remote })
  assert.deepEqual(models.knownWorkspaceRoots(), [main, shared, nested, old])
  assert.equal(models.defaultModelsDir(publishedStart()), path.join(main, 'models'))
  created(old, { current: path.join(nested, 'child') })
  assert.deepEqual(models.knownWorkspaceRoots(), [nested, main, shared, old])
  created(old, { current: path.join(shared, 'child'), remote: { id: 'remote', cwd: old } })
  assert.equal(models.getWorkspaceRoot(), nested)
  created(path.join(main, 'nested-sibling'))
  assert.equal(models.getWorkspaceRoot(), main)
  fs.mkdirSync(path.join(shared, 'models', 'application-code'), { recursive: true })
  fs.mkdirSync(path.join(old, 'models', 'sensevoice-small-int8'), { recursive: true })
  fs.writeFileSync(path.join(old, 'models', 'sensevoice-small-int8', 'model.int8.onnx'), 'fixture')
  assert.equal(models.defaultModelsDir(publishedStart()), path.join(old, 'models'))
  environments.set('a', { resources: [dir(shared)] })
  created(shared)
  assert.deepEqual(models.knownWorkspaceRoots(), [shared, old])
})

test('a broken environment cannot hide other main directories or veto session creation', t => {
  const main = path.join(home, 'main-only')
  const fallback = path.join(home, 'deployment')
  const registry = {
    list: () => [null, { defaultEnvironmentId: 'gone' }, { defaultEnvironmentId: 'ok' }, { path: 'relative' }],
    environments: { mainDirectory(id) { if (id === 'gone') throw new Error('deleted'); return main } },
  }
  const service = { defaultDirectory: fallback, get: () => fallback }
  const created = track(t, registry, service)
  assert.deepEqual(models.knownWorkspaceRoots(), [main])
  created(undefined)
  assert.equal(models.getWorkspaceRoot(), main)
  service.host = () => { throw new Error('not ready') }
  assert.doesNotThrow(() => created(fallback))
  delete service.host
  registry.list = () => { throw new Error('not ready') }
  assert.doesNotThrow(() => created(fallback))
  assert.equal(models.getWorkspaceRoot(), main)
})

test('no registry: use only explicit absolute local session directories', t => {
  const created = track(t, undefined, undefined)
  created('relative')
  assert.equal(models.getWorkspaceRoot(), '')
  const other = path.join(home, 'unregistered')
  created(other)
  assert.deepEqual(models.knownWorkspaceRoots(), [other])
  fs.mkdirSync(path.join(other, 'models', 'source-code'), { recursive: true })
  assert.equal(models.defaultModelsDir(publishedStart()), models.LEGACY_MODELS_DIR)
})

test('a mixed source tree stays untouched and a new install does not spill into another workspace', t => {
  const mixed = path.join(home, 'mixed')
  const other = path.join(home, 'empty')
  fs.mkdirSync(path.join(mixed, 'models', 'source-code'), { recursive: true })
  fs.mkdirSync(path.join(mixed, 'models', 'sensevoice-small-int8'), { recursive: true })
  fs.writeFileSync(path.join(mixed, 'models', 'sensevoice-small-int8', 'model.int8.onnx'), 'fixture')
  fs.mkdirSync(other, { recursive: true })
  track(t, { list: () => [{ path: mixed }, { path: other }] })
  assert.equal(models.defaultModelsDir(publishedStart()), models.LEGACY_MODELS_DIR)
  const custom = path.join(other, 'models', 'my-custom-asr')
  fs.mkdirSync(custom, { recursive: true })
  fs.writeFileSync(path.join(custom, 'model.onnx'), 'fixture')
  const original = models.loadModelConfig().asrModel
  t.after(() => models.saveModelConfig({ asrModel: original }))
  models.saveModelConfig({ asrModel: 'my-custom-asr' })
  assert.equal(models.defaultModelsDir(publishedStart()), path.join(other, 'models'))
  assert.equal(models.modelsSummary(publishedStart()).projectDir, '')
})

test('source names, empty catalog directories, fake weights and missing roots do not establish ownership', t => {
  t.after(() => models.setWorkspaceRoots([]))
  const missing = path.join(home, 'missing')
  models.setWorkspaceRoots([missing])
  assert.equal(models.defaultModelsDir(publishedStart()), models.LEGACY_MODELS_DIR)
  assert.equal(models.modelsSummary(publishedStart()).projectDir, '')
  assert.throws(() => models.setModelsDir(path.join(missing, 'models')), /工作区/)
  assert.ok(!fs.existsSync(missing))
  for (const name of ['sensevoice-utils', 'diarization', 'sensevoice-small-int8']) {
    const root = path.join(home, `code-${name}`)
    const dir = path.join(root, 'models', name)
    fs.mkdirSync(dir, { recursive: true })
    models.setWorkspaceRoots([root])
    assert.equal(models.defaultModelsDir(publishedStart()), models.LEGACY_MODELS_DIR)
    fs.writeFileSync(path.join(dir, 'index.js'), 'source')
    fs.mkdirSync(path.join(dir, 'model.onnx'))
    assert.equal(models.modelsSummary(publishedStart()).projectDir, '')
    assert.throws(() => models.setModelsDir(path.join(root, 'models') + path.sep, { move: false }), /工作区/)
  }
})

test('a linked models root is not auto-adopted, but explicit external storage still works', t => {
  const root = path.join(home, 'linked')
  const target = path.join(home, 'external')
  const name = 'sensevoice-small-int8'
  fs.mkdirSync(root)
  fs.mkdirSync(path.join(target, name), { recursive: true })
  fs.writeFileSync(path.join(target, name, 'model.int8.onnx'), 'fixture')
  fs.symlinkSync(target, path.join(root, 'models'), 'junction')
  models.setWorkspaceRoots([root])
  t.after(() => { models.setWorkspaceRoots([]); models.saveModelConfig({ dir: '' }) })
  assert.equal(models.defaultModelsDir(publishedStart()), models.LEGACY_MODELS_DIR)
  assert.throws(() => models.setModelsDir(path.join(root, 'models')), /工作区/)
  models.saveModelConfig({ dir: target })
  assert.equal(models.modelsDir(), target)
  assert.equal(models.listModels()[0].ready, true)
})

test('published settings and the migration API reject stale workspace targets; only model files confer ownership', async () => {
  const src = publishedStart()
  fs.writeFileSync(path.join(src, '..', 'package.json'), '{"type":"module"}')
  for (const name of ['models', 'state', 'config', 'catalog', 'platform', 'downloader']) {
    fs.copyFileSync(new URL(`../src/${name}.js`, import.meta.url), path.join(src, `${name}.js`))
  }
  const published = await import(pathToFileURL(path.join(src, 'models.js')))
  const root = path.join(home, 'published-workspace')
  const other = path.join(home, 'other-workspace')
  fs.mkdirSync(root)
  fs.mkdirSync(other)
  published.setWorkspaceRoots([root, other])
  const shortcut = published.modelsSummary().projectDir
  assert.equal(shortcut, path.join(root, 'models'))
  const code = path.join(shortcut, 'sensevoice-utils')
  fs.mkdirSync(code, { recursive: true })
  fs.writeFileSync(path.join(code, 'index.js'), 'source')
  assert.equal(published.modelsSummary().projectDir, '')
  assert.equal(published.modelsDir(), published.LEGACY_MODELS_DIR)
  assert.throws(() => published.removeModel('sensevoice-utils'), /没有找到/)
  assert.throws(() => published.setModelsDir(shortcut, { shortcut: true }), /工作区/)
  assert.throws(() => published.setModelsDir(shortcut + path.sep), /工作区/)
  assert.ok(!fs.existsSync(path.join(other, 'models')))
  published.setWorkspaceRoots([other])
  assert.throws(() => published.setModelsDir(shortcut, { shortcut: true }), /工作区/)
  const name = 'qwen3-asr-custom'
  const actual = path.join(shortcut, name)
  fs.mkdirSync(actual)
  fs.writeFileSync(path.join(actual, 'model.onnx'), 'fixture')
  published.saveModelConfig({ dir: shortcut }) // 旧版留下的混合自定义目录
  assert.deepEqual(published.listModels().map(model => model.name), [name])
  assert.throws(() => published.removeModel(name, published.LEGACY_MODELS_DIR), /已变化/)
  assert.throws(() => published.removeModel('sensevoice-utils'), /没有找到/)
  const moved = published.setModelsDir(path.join(home, 'migrated'), { expectedDir: shortcut })
  assert.deepEqual(moved.moved, [name])
  assert.equal(fs.readFileSync(path.join(code, 'index.js'), 'utf8'), 'source')
  published.saveModelConfig({ dir: '' })
})

test('incomplete catalog downloads can resume from their own marker or an old weight partial', async t => {
  const root = path.join(home, 'resume')
  const dir = path.join(root, 'models')
  fs.mkdirSync(root)
  models.setWorkspaceRoots([root])
  t.after(() => models.setWorkspaceRoots([]))
  const { CATALOG } = await import('../src/catalog.js')
  const { downloadArtifact } = await import('../src/downloader.js')
  const artifact = CATALOG['sensevoice-int8']
  const prior = path.join(dir, artifact.dir)
  fs.mkdirSync(prior, { recursive: true })
  fs.writeFileSync(path.join(prior, 'model.int8.onnx.part'), 'partial')
  assert.equal(models.defaultModelsDir(publishedStart()), dir)
  const configOnly = { ...CATALOG['moss-transcribe-diarize'], source: { type: 'github-assets', assets: [{ url: 'https://test.invalid/config', file: 'config.json' }] } }
  t.mock.method(globalThis, 'fetch', async () => new Response('{}'))
  await downloadArtifact(configOnly, { baseDir: dir, sourceId: 'intl' })
  assert.equal(models.defaultModelsDir(publishedStart()), dir)
  assert.deepEqual(models.modelsSummary(publishedStart()).items.map(item => item.ready), [false, false])
  fs.mkdirSync(path.join(dir, 'app'))
  await assert.rejects(downloadArtifact(CATALOG.diarization, { baseDir: dir, sourceId: 'intl' }), /工作区/)
  assert.ok(!fs.existsSync(path.join(dir, 'diarization')))
})
