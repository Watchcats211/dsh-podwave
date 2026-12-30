// 仅「自动」允许从系统直采退到浏览器；已存在的会话只接回字幕，不能另开音源。
export async function startLiveSource(info, { startTap, startBrowser, startCapture, closeEmpty, onFallback }) {
  if (info.session?.id) return { kind: 'existing', session: info.session }
  if (!info.ready) throw new Error(info.error || '所选语音识别通道不可用，请检查 Podwave 设置')
  const source = info.source || 'auto'
  if (source === 'tap' && info.tap?.supported === false) {
    throw new Error(info.tap.reason || '当前系统不支持直接采集系统音频，请在设置里选择虚拟声卡')
  }
  if (source !== 'browser' && info.tap?.supported !== false) {
    let result
    try {
      result = await startTap()
      if (!result?.ok && !result?.existing) throw new Error(result?.error || '无法启动系统音频采集')
    } catch (error) {
      if (source !== 'auto') throw error
      onFallback?.(error)
    }
    if (result?.ok || result?.existing) {
      if (!result.session?.id) throw new Error('宿主没给出会话 id')
      return { kind: result.existing ? 'existing' : 'tap', session: result.session }
    }
  }

  const result = await startBrowser()
  const session = result?.session
  if (!session?.id) throw new Error('宿主没给出会话 id')
  if (result.existing || session.count > 0) return { kind: 'existing', session }
  try {
    const capture = await startCapture(session.id)
    return { kind: 'browser', session, capture }
  } catch (error) {
    // 只有本次新建且还没开始送音频的空会话可以自动清理。
    try { await closeEmpty(session.id) } catch { /* 会话可能已变化，不覆盖采集错误 */ }
    throw error
  }
}

// 页面刷新后浏览器没有原来的采集句柄；只有仍在运行的宿主 tap 能继续监听。
export function recoverLiveSource(data, expectedId = '') {
  const session = data?.session
  if (!data?.alive || !session?.id || session.closed || (expectedId && expectedId !== session.id)) return null
  const lines = Array.isArray(data.lines) ? data.lines : []
  const tap = data.running === true
  return {
    id: session.id,
    startedAt: session.startedAt,
    displayMode: session.displayMode || data.displayMode || 'bilingual',
    lines,
    lastLineId: lines.at(-1)?.id || 0,
    tap,
    native: tap && Boolean(data.windowOpen),
    status: tap ? 'listening' : 'asking',
    saveOnStop: data.saveOnStop !== false,
  }
}
