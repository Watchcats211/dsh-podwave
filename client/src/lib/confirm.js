// 应用内确认框：替代 window.confirm。
//
// 为什么需要它：DSH 的窗口里 window.confirm 可能被宿主禁用（点了等于没反应，
// 或者直接抛异常），「重新翻译」这类按钮就会看起来完全没用。这里用一个
// 模块级的小 store + <ConfirmHost /> 组件实现同样的「等用户点确定/取消」语义，
// 任何组件都能 await askConfirm(...)，不依赖浏览器原生对话框。
let current = { open: false, options: null, resolve: null }
const listeners = new Set()

function emit() {
  for (const listener of listeners) listener(current)
}

/** 弹出确认框，返回 Promise<boolean>：确定 = true，取消/关闭 = false。 */
export function askConfirm(options) {
  // 已有未处理的确认：先按「取消」结算，避免 Promise 永远挂着。
  if (current.resolve) current.resolve(false)
  const normalized = typeof options === 'string' ? { message: options } : options || {}
  return new Promise((resolve) => {
    current = { open: true, options: normalized, resolve }
    emit()
  })
}

export function subscribeConfirm(listener) {
  listeners.add(listener)
  listener(current)
  return () => listeners.delete(listener)
}

export function settleConfirm(result) {
  const resolve = current.resolve
  current = { open: false, options: null, resolve: null }
  emit()
  if (resolve) resolve(Boolean(result))
}
