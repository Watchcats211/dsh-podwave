import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { downloadArtifact, isSafeArchivePath } from '../src/downloader.js'
import { FFMPEG_BINARY } from '../src/catalog.js'

test('isSafeArchivePath accepts normal nested names', () => {
  assert.equal(isSafeArchivePath('model.onnx'), true)
  assert.equal(isSafeArchivePath('sub/dir/file.txt'), true)
  assert.equal(isSafeArchivePath('dir/../file.txt'), false)
})

test('isSafeArchivePath rejects traversal and absolute paths', () => {
  assert.equal(isSafeArchivePath('../evil.sh'), false)
  assert.equal(isSafeArchivePath('/etc/passwd'), false)
  assert.equal(isSafeArchivePath('C:/Windows/system32'), false)
  assert.equal(isSafeArchivePath('a\\..\\b'), false)
})

test('runtime downloads never follow a custom model path, and model batches keep one destination', async t => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-runtime-dir-'))
  t.after(() => fs.rmSync(home, { recursive: true, force: true }))
  process.env.PODWAVE_DATA_DIR = path.join(home, 'data')
  const runtime = path.join(process.env.PODWAVE_DATA_DIR, 'runtime')
  const { saveModelConfig } = await import('../src/models.js')
  const custom = path.join(home, 'custom', 'models')
  saveModelConfig({ dir: custom })
  const source = { type: 'github-assets', assets: [{ url: 'https://test.invalid/archive', file: 'fixture' }] }
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response('fixture'))
  const options = { baseDir: runtime, sourceId: 'intl' }
  for (const dir of ['bin', FFMPEG_BINARY.dir, 'llama-download']) {
    await downloadArtifact({ dir, source }, options)
    assert.ok(fs.existsSync(path.join(runtime, dir, 'fixture')))
  }
  assert.ok(!fs.existsSync(path.dirname(custom)))
  const model = { dir: 'diarization', source }
  await downloadArtifact(model, { sourceId: 'intl' })
  assert.ok(fs.existsSync(path.join(custom, model.dir, 'fixture')))
  saveModelConfig({ dir: path.join(home, 'changed') })
  await downloadArtifact({ ...model, dir: 'asr' }, { ...options, baseDir: custom })
  assert.ok(fs.existsSync(path.join(custom, 'asr', 'fixture')))
  await assert.rejects(downloadArtifact({ dir: '../runtime', source }, options), /下载目录/)
  await assert.rejects(downloadArtifact({ dir: 'bin', source: { ...source, assets: [{ file: '../other' }] } }, options), /下载文件名/)
  assert.equal(fetch.mock.callCount(), 5)
})
