import { test } from 'node:test'
import assert from 'node:assert/strict'
import { episodeStartPosition } from '../client/src/lib/playback.js'

test('跨集搜索命中时间优先于该集的续播进度，包括开头与最后一秒', () => {
  for (const saved of [undefined, 0, 42, 297]) {
    assert.equal(episodeStartPosition(saved, 300, 126), 126)
    assert.equal(episodeStartPosition(saved, 300, '126.5'), 126.5)
    assert.equal(episodeStartPosition(saved, 300, 0), 0)
    assert.equal(episodeStartPosition(saved, 300, 299.8), 299.8)
  }
})

test('普通打开不恢复过短或已接近结尾的进度，未知时长可以续播', () => {
  assert.equal(episodeStartPosition(5, 300), 0)
  assert.equal(episodeStartPosition(42, 300), 42)
  assert.equal(episodeStartPosition(290, 300), 0)
  assert.equal(episodeStartPosition(42, 0), 42)
  assert.equal(episodeStartPosition(undefined, 0), 0)
})

test('无效定位参数不应被当成 0 秒覆盖正常续播', () => {
  for (const invalid of [null, '', ' ', false, -1, NaN, Infinity, 'invalid']) {
    assert.equal(episodeStartPosition(42, 300, invalid), 42)
  }
})
