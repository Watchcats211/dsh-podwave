// 应用内确认框的 store：不依赖浏览器 window.confirm，任何组件都能 await。
import { test } from 'node:test'
import assert from 'node:assert/strict'

const { askConfirm, settleConfirm, subscribeConfirm } = await import('../client/src/lib/confirm.js')

test('askConfirm: 确定返回 true，取消返回 false', async () => {
  const events = []
  const off = subscribeConfirm((state) => events.push(state.open))
  const first = askConfirm({ title: '重新翻译', message: '会覆盖' })
  assert.deepEqual(events.slice(-1), [true])
  settleConfirm(true)
  assert.equal(await first, true)

  const second = askConfirm('简单一句话')
  settleConfirm(false)
  assert.equal(await second, false)
  off()
})

test('askConfirm: 新确认会先结算上一个，不会让 Promise 永远挂着', async () => {
  const first = askConfirm({ message: '第一个' })
  const second = askConfirm({ message: '第二个' })
  assert.equal(await first, false, '被顶掉的确认按取消结算')
  settleConfirm(true)
  assert.equal(await second, true)
})

test('askConfirm: 支持字符串简写', async () => {
  const pending = askConfirm('删除这一集？')
  let seen = null
  const off = subscribeConfirm((state) => { seen = state })
  assert.equal(seen.options.message, '删除这一集？')
  settleConfirm(true)
  assert.equal(await pending, true)
  off()
})
