import React, { useEffect, useState } from 'react'
import { settleConfirm, subscribeConfirm } from '../lib/confirm.js'

// 挂在 App 根节点上的确认框宿主；配合 lib/confirm.js 的 askConfirm 使用。
export default function ConfirmHost() {
  const [state, setState] = useState({ open: false, options: null })

  useEffect(() => subscribeConfirm(setState), [])

  useEffect(() => {
    if (!state.open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') settleConfirm(false)
      if (event.key === 'Enter') settleConfirm(true)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [state.open])

  if (!state.open) return null
  const options = state.options || {}
  const title = options.title || ''
  const message = String(options.message || '')
  const confirmLabel = options.confirmLabel || '确定'
  const cancelLabel = options.cancelLabel || '取消'

  return (
    <div className="confirm-overlay" role="dialog" aria-modal="true" aria-label={title || '确认'}>
      <div className="confirm-card">
        {title ? <h3 className="confirm-title">{title}</h3> : null}
        <p className="confirm-message">{message}</p>
        <div className="confirm-actions">
          <button type="button" className="confirm-btn" onClick={() => settleConfirm(false)}>
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`confirm-btn is-primary ${options.danger ? 'is-danger' : ''}`}
            onClick={() => settleConfirm(true)}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
