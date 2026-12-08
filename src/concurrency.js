// 轻量信号量与并发限流工具：支持优先级插队、AbortSignal 取消与可复用槽位编号。
export function clampConcurrency(value, fallback = 6, min = 1, max = 12) {
  const num = Number(value)
  if (!Number.isFinite(num)) return fallback
  return Math.max(min, Math.min(max, Math.round(num)))
}

export class Semaphore {
  constructor(limit = 1) {
    this.limit = Math.max(1, Math.round(Number(limit) || 1))
    this.active = 0
    this.waiters = []
    this.usedSlots = new Set()
  }

  get activeCount() {
    return this.active
  }

  get pendingCount() {
    return this.waiters.length
  }

  get available() {
    return this.active < this.limit
  }

  setLimit(next) {
    const clamped = Math.max(1, Math.round(Number(next) || 1))
    if (clamped === this.limit) return
    this.limit = clamped
    this._drain()
  }

  _allocateSlot() {
    let slot = 0
    while (this.usedSlots.has(slot)) slot += 1
    this.usedSlots.add(slot)
    return slot
  }

  _makePermit(slotIndex) {
    let released = false
    return {
      slotIndex,
      release: () => {
        if (released) return
        released = true
        this.usedSlots.delete(slotIndex)
        this.active = Math.max(0, this.active - 1)
        this._drain()
      },
    }
  }

  _drain() {
    while (this.active < this.limit && this.waiters.length > 0) {
      const waiter = this.waiters.shift()
      waiter.cleanup?.()
      if (waiter.signal?.aborted) continue
      this.active += 1
      const slotIndex = this._allocateSlot()
      waiter.resolve(this._makePermit(slotIndex))
    }
  }

  acquire({ priority = false, signal = null, abortMessage = '任务已取消' } = {}) {
    if (signal?.aborted) {
      return Promise.reject(new Error(abortMessage))
    }
    if (this.active < this.limit) {
      this.active += 1
      const slotIndex = this._allocateSlot()
      return Promise.resolve(this._makePermit(slotIndex))
    }
    return new Promise((resolve, reject) => {
      const waiter = { resolve, reject, signal, cleanup: null }
      if (signal) {
        const onAbort = () => {
          const idx = this.waiters.indexOf(waiter)
          if (idx >= 0) this.waiters.splice(idx, 1)
          waiter.cleanup?.()
          reject(new Error(abortMessage))
        }
        signal.addEventListener('abort', onAbort, { once: true })
        waiter.cleanup = () => signal.removeEventListener('abort', onAbort)
      }
      if (priority) this.waiters.unshift(waiter)
      else this.waiters.push(waiter)
    })
  }

  async run(fn, opts = {}) {
    const permit = await this.acquire(opts)
    try {
      if (opts.signal?.aborted) throw new Error(opts.abortMessage || '任务已取消')
      return await fn(permit.slotIndex)
    } finally {
      permit.release()
    }
  }
}
