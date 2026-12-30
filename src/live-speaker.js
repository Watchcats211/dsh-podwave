// 实时说话人：常驻声纹服务 + 在线聚类。
//
// 整段说话人分离（diarize.js）要等全部音频转完才跑，实时跟播用不了。
// 这里的做法是「边播边猜」：每行字幕出来就取那一小段音频算一个声纹向量，
// 和已知说话人的质心比余弦相似度，够像就归入，不像就新建一个。
// 播完以后 transcribe.js 还会用整段 diarize 再校正一遍。
//
// 声纹模型和 diarize 用的是同一份 3D-Speaker embedding 模型（本地模型目录里已有）。
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { venvPython } from './platform.js'
import { pythonEnv } from './python-env.js'
import { diarizationPaths } from './diarize.js'

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'speaker_server.py')
const READY_TIMEOUT_MS = 20000
const REQUEST_TIMEOUT_MS = 12000
// 同一个人在相邻片段上的余弦相似度一般 0.75 以上，不同人通常低于 0.5。
// 取 0.72 宁可多认出一个人，也别把两个人并成一个（后面还有整段校正兜底）。
const MATCH_THRESHOLD = 0.72
const MAX_SPEAKERS = 12

export function liveSpeakerInfo() {
  const python = venvPython()
  const { embModel } = diarizationPaths()
  return {
    available: fs.existsSync(python) && fs.existsSync(SCRIPT) && fs.existsSync(embModel),
    python,
    script: SCRIPT,
    embModel,
  }
}

function normalize(vector) {
  let sum = 0
  for (const value of vector) sum += value * value
  const length = Math.sqrt(sum) || 1
  return vector.map((value) => value / length)
}

function cosine(left, right) {
  let sum = 0
  for (let index = 0; index < left.length; index += 1) sum += left[index] * right[index]
  return sum
}

// 常驻进程：模型加载一次要一两秒，每行都起进程肯定来不及。
class SpeakerServer {
  constructor(child) {
    this.child = child
    this.pending = new Map()
    this.nextId = 0
    this.buffer = ''
    this.closed = false
  }

  static async start(info) {
    const child = spawn(info.python, [SCRIPT, '--model', info.embModel], {
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
      env: pythonEnv({ PYTHONUNBUFFERED: '1' }),
    })
    const server = new SpeakerServer(child)
    const ready = new Promise((resolve, reject) => {
      const timer = setTimeout(() => server.close(new Error('声纹服务启动超时')), READY_TIMEOUT_MS)
      server.finishReady = (error) => {
        clearTimeout(timer)
        server.finishReady = null
        if (error) reject(error)
        else resolve()
      }
    })
    server.wire()
    await ready
    return server
  }

  wire() {
    // 启动受阻时可能只有 error、没有 exit；断管错误则在流上单独触发。
    const child = this.child
    for (const source of [child, child.stdin, child.stdout, child.stderr]) {
      source?.on('error', (error) => this.close(error))
    }
    child.once('exit', () => this.finish())
    child.stdout?.setEncoding('utf8').on('data', (chunk) => {
      this.buffer += chunk
      let index = this.buffer.indexOf('\n')
      while (index >= 0) {
        const line = this.buffer.slice(0, index).trim()
        this.buffer = this.buffer.slice(index + 1)
        if (line) this.handle(line)
        index = this.buffer.indexOf('\n')
      }
    })
    child.stderr?.on('data', () => { /* 服务端日志忽略，出错会从 stdout 回来 */ })
  }

  handle(line) {
    let payload
    try {
      payload = JSON.parse(line)
    } catch {
      return
    }
    if (payload.ready) {
      this.finishReady?.()
      return
    }
    if (payload.error && payload.id === undefined) {
      this.close(new Error(payload.error))
      return
    }
    const entry = this.pending.get(payload.id)
    if (!entry) return
    this.pending.delete(payload.id)
    clearTimeout(entry.timer)
    if (payload.error) entry.reject(new Error(payload.error))
    else entry.resolve(payload.embedding || null)
  }

  request(audio, start, end) {
    if (this.closed) return Promise.reject(new Error('声纹服务已退出'))
    const id = (this.nextId += 1)
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id)
        reject(new Error('声纹计算超时'))
      }, REQUEST_TIMEOUT_MS)
      this.pending.set(id, { resolve, reject, timer })
      try {
        this.child.stdin.write(`${JSON.stringify({ id, audio, start, end })}\n`, (error) => {
          if (error) this.close(error)
        })
      } catch (error) {
        this.close(error)
      }
    })
  }

  finish(error = new Error('声纹服务已退出')) {
    this.closed = true
    this.finishReady?.(error)
    for (const entry of this.pending.values()) {
      clearTimeout(entry.timer)
      entry.reject(error)
    }
    this.pending.clear()
  }

  close(error) {
    if (this.closed) return
    this.finish(error)
    try { this.child.stdin?.end() } catch { /* 已经关了 */ }
    try { this.child.kill() } catch { /* 已经退了 */ }
  }
}

// 多个转写任务共用一个常驻进程（同一个 profile 只有一个用户），闲置 120 秒自动释放内存。
let sharedServer = null
let startingServer = null
let speakerIdleMs = 120_000
let speakerIdleTimer = null

export function setSpeakerIdleMs(ms) {
  speakerIdleMs = Math.max(50, Number(ms) || 120_000)
}

function touchSpeakerIdle() {
  if (speakerIdleTimer) clearTimeout(speakerIdleTimer)
  speakerIdleTimer = setTimeout(() => {
    speakerIdleTimer = null
    if (sharedServer && sharedServer.pending.size === 0) closeLiveSpeakers()
    else if (sharedServer) touchSpeakerIdle()
  }, speakerIdleMs)
  speakerIdleTimer.unref?.()
}

async function ensureServer() {
  const info = liveSpeakerInfo()
  if (!info.available) return null
  if (!sharedServer || sharedServer.closed) {
    if (!startingServer) {
      const pending = SpeakerServer.start(info).then((server) => {
        if (startingServer !== pending) {
          server.close()
          return null
        }
        sharedServer = server
        return server
      }).finally(() => {
        if (startingServer === pending) startingServer = null
      })
      startingServer = pending
    }
    if (!(await startingServer)) return null
  }
  touchSpeakerIdle()
  return sharedServer
}

async function sharedEmbed(audio, start, end) {
  const server = await ensureServer()
  if (!server) return null
  try {
    return await server.request(audio, start, end)
  } finally {
    if (sharedServer && !sharedServer.closed) touchSpeakerIdle()
  }
}

export function closeLiveSpeakers() {
  startingServer = null
  if (speakerIdleTimer) {
    clearTimeout(speakerIdleTimer)
    speakerIdleTimer = null
  }
  if (sharedServer) {
    sharedServer.close()
    sharedServer = null
  }
}

export function partForTime(parts, time) {
  for (const part of parts) {
    if (time >= part.start - 0.001 && time < part.end) return part
  }
  return parts[parts.length - 1] || null
}

export class OnlineSpeakers {
  constructor(embed) {
    this.embed = embed
    this.centroids = []
    this.counts = []
    this.cache = new Map()
  }

  assign(vector) {
    const unit = normalize(vector)
    let best = -1
    let bestScore = -Infinity
    for (let index = 0; index < this.centroids.length; index += 1) {
      const score = cosine(unit, this.centroids[index])
      if (score > bestScore) {
        bestScore = score
        best = index
      }
    }
    if (best >= 0 && bestScore >= MATCH_THRESHOLD) {
      const count = this.counts[best] + 1
      const merged = this.centroids[best].map((value, index) => (value * this.counts[best] + unit[index]) / count)
      this.centroids[best] = normalize(merged)
      this.counts[best] = count
      return best
    }
    if (this.centroids.length >= MAX_SPEAKERS) return best >= 0 ? best : null
    this.centroids.push(unit)
    this.counts.push(1)
    return this.centroids.length - 1
  }

  speakers() {
    return this.centroids.map((_, index) => ({ id: index, label: `说话人 ${index + 1}` }))
  }

  // 给还没有 speaker 的行打实时标签。已有的不覆盖（可能来自整段校正）。
  async labelLines(lines, parts) {
    for (const line of lines) {
      if (line.speaker !== null && line.speaker !== undefined) continue
      const key = `${Math.round(line.start * 100)}|${line.text}`
      let index = this.cache.get(key)
      if (index === undefined) {
        const part = partForTime(parts, line.start)
        if (!part) continue
        const start = Math.max(0, line.start - part.start)
        const end = Math.min(part.duration, line.end - part.start)
        if (end - start < 0.4) continue
        let vector = null
        try {
          vector = await this.embed(part.file, start, end)
        } catch {
          vector = null
        }
        if (!vector) continue
        index = this.assign(vector)
        if (index === null) continue
        this.cache.set(key, index)
      }
      line.speaker = index
    }
  }
}

// 拿不到本地声纹服务（没装 python 运行时/模型）就返回 null，实时只做转写和翻译。
export async function createLiveSpeakers() {
  try {
    const server = await ensureServer()
    if (!server) return null
    return new OnlineSpeakers(sharedEmbed)
  } catch {
    return null
  }
}
