import assert from 'node:assert/strict'
import { test } from 'node:test'
import { startLiveCapture } from '../client/src/lib/audioCapture.js'
import { recoverLiveSource, startLiveSource } from '../client/src/lib/liveSource.js'

const cable = { kind: 'audioinput', deviceId: 'cable', label: 'VB-Cable' }
const mic = { kind: 'audioinput', deviceId: 'mic', label: 'Microphone' }

// 不接触真实设备：模拟输入轨、节点、权限及 Worklet 加载。
function fakeAudio(device = cable) {
  const calls = { inputs: [], contexts: 0, stops: 0, closes: 0, revoked: [], disconnected: [] }
  const track = Object.assign(new EventTarget(), {
    label: device.label,
    readyState: 'live',
    getSettings: () => ({ deviceId: device.deviceId }),
    stop() { calls.stops += 1 },
  })
  const stream = { getAudioTracks: () => [track], getTracks: () => [track] }
  const mediaDevices = {
    enumerateDevices: async () => [mic, cable],
    async getUserMedia(constraints) {
      calls.inputs.push(constraints.audio.deviceId)
      return stream
    },
  }
  const node = (name) => ({ connect() {}, disconnect() { calls.disconnected.push(name) } })
  const worklet = { ...node('worklet'), port: {} }
  const processor = node('processor')
  const context = {
    state: 'running', sampleRate: 16000,
    audioWorklet: { async addModule() {} },
    createMediaStreamSource: () => node('source'),
    createGain: () => ({ ...node('gain'), gain: {} }),
    createScriptProcessor: () => processor,
    async resume() {},
    async close() { calls.closes += 1 },
  }
  const env = {
    navigator: { mediaDevices },
    AudioContext: class { constructor() { calls.contexts += 1; return context } },
    AudioWorkletNode: class { constructor() { return worklet } },
    URL: { createObjectURL: () => 'blob:fake', revokeObjectURL: (url) => calls.revoked.push(url) },
  }
  return { env, calls, context, mediaDevices, track, stream, processor, worklet }
}

test('指定输入失效时只请求该 ID 一次，绝不重试默认麦克风', async () => {
  const { env, mediaDevices, calls } = fakeAudio()
  mediaDevices.getUserMedia = async ({ audio }) => {
    calls.inputs.push(audio.deviceId)
    throw Object.assign(new Error('missing'), { name: 'OverconstrainedError' })
  }
  await assert.rejects(startLiveCapture({ deviceId: 'missing' }, env), /重新检测/)
  assert.deepEqual(calls.inputs, [{ exact: 'missing' }])
  assert.equal(calls.contexts, 0)
})

test('浏览器返回错误或失效的音轨时，在建立音频处理链前释放它', async () => {
  for (const fault of ['mismatch', 'ended', 'missing']) {
    const { env, calls, track, stream } = fakeAudio(fault === 'mismatch' ? mic : cable)
    if (fault === 'ended') track.readyState = 'ended'
    if (fault === 'missing') stream.getAudioTracks = () => []
    await assert.rejects(startLiveCapture({ deviceId: 'cable' }, env), /设备不可用/)
    assert.equal(calls.stops, 1)
    assert.equal(calls.contexts, 0)
  }
})

test('未指定输入时优先虚拟声卡，只有麦克风时仍可选它', async () => {
  for (const device of [cable, mic]) {
    const { env, mediaDevices, calls } = fakeAudio(device)
    if (device === mic) mediaDevices.enumerateDevices = async () => [mic]
    const capture = await startLiveCapture({}, env)
    assert.equal(capture.label, device.label)
    assert.deepEqual(calls.inputs, [{ exact: device.deviceId }])
    await capture.stop()
  }
})

test('设备断开只通知一次，交出尾句并释放所有资源；重复停止不会重复处理', async () => {
  const { env, calls, track, worklet } = fakeAudio()
  const events = []
  const capture = await startLiveCapture({
    onEnded: () => events.push('ended'),
    onSegment: (piece) => events.push(piece.reason),
  }, env)
  worklet.port.onmessage({ data: new Float32Array(16000).fill(0.2) })
  track.dispatchEvent(new Event('ended'))
  track.dispatchEvent(new Event('ended'))
  await capture.stop()
  assert.deepEqual(events, ['flush', 'ended'])
  assert.equal(worklet.port.onmessage, null)
  assert.equal(calls.stops, 1)
  assert.equal(calls.closes, 1)
  assert.deepEqual(calls.revoked, ['blob:fake'])
  assert.deepEqual(calls.disconnected, ['source', 'worklet', 'gain'])
})

test('无法建立或恢复音频上下文时不会留下活跃音轨和节点', async () => {
  for (const fault of ['context', 'resume', 'suspended', 'processor']) {
    const { env, calls, context } = fakeAudio()
    if (fault === 'context') env.AudioContext = class { constructor() { throw new Error('unavailable') } }
    if (fault === 'resume') context.resume = async () => { throw new Error('resume') }
    if (fault === 'suspended') context.state = 'suspended'
    if (fault === 'processor') {
      context.audioWorklet = null
      context.createScriptProcessor = () => { throw new Error('processor') }
    }
    await assert.rejects(startLiveCapture({}, env), /unavailable|resume|未能启动|processor/)
    assert.equal(calls.stops, 1)
    assert.equal(calls.closes, fault === 'context' ? 0 : 1)
    assert.deepEqual(calls.revoked, fault === 'context' ? [] : ['blob:fake'])
    if (fault !== 'context') assert.ok(calls.disconnected.includes('source'))
  }
})

test('Worklet 加载失败时回收 URL，只切换处理节点而不改变输入', async () => {
  const { env, context, calls, processor } = fakeAudio()
  context.audioWorklet.addModule = async () => { throw new Error('blocked') }
  const capture = await startLiveCapture({ deviceId: 'cable' }, env)
  assert.deepEqual(calls.inputs, [{ exact: 'cable' }])
  assert.deepEqual(calls.revoked, ['blob:fake'])
  assert.equal(typeof processor.onaudioprocess, 'function')
  await capture.stop()
  assert.equal(processor.onaudioprocess, null)
  assert.deepEqual(calls.disconnected, ['source', 'processor', 'gain'])
})

test('在授权或 Worklet 加载期间取消，迟到的音轨和上下文也会释放', async () => {
  for (const stage of ['permission', 'worklet']) {
    const { env, mediaDevices, stream, context, calls, worklet } = fakeAudio()
    const controller = new AbortController()
    if (stage === 'permission') mediaDevices.getUserMedia = async () => { controller.abort(); return stream }
    else context.audioWorklet.addModule = async () => controller.abort()
    await assert.rejects(startLiveCapture({ signal: controller.signal }, env))
    assert.equal(calls.stops, 1)
    assert.equal(calls.closes, stage === 'permission' ? 0 : 1)
    assert.equal(worklet.port.onmessage, undefined)
  }
})

test('仅系统音频在不支持、启动失败及请求异常时都不会启动浏览器输入', async () => {
  const calls = []
  for (const supported of [false, true]) {
    for (const fail of [() => ({ ok: false, error: '无法采集' }), () => { throw new Error('无法采集') }]) {
      const info = { ready: true, source: 'tap', tap: { supported, reason: '不支持' } }
      await assert.rejects(startLiveSource(info, {
        startTap: () => { calls.push('tap'); return fail() },
        startBrowser: () => calls.push('browser'),
      }), supported ? /无法采集/ : /不支持/)
    }
  }
  assert.deepEqual(calls, ['tap', 'tap'])
})

test('自动模式可退回浏览器，指定浏览器不会调用系统采集', async () => {
  for (const source of ['auto', 'browser']) {
    const calls = []
    const result = await startLiveSource({ ready: true, source }, {
      startTap: () => { calls.push('tap'); return { ok: false } },
      onFallback: () => calls.push('fallback'),
      startBrowser: () => ({ session: { id: 'new' } }),
      startCapture: (id) => calls.push(id),
    })
    assert.equal(result.kind, 'browser')
    assert.deepEqual(calls, source === 'auto' ? ['tap', 'fallback', 'new'] : ['new'])
  }
})

test('已有会话只恢复，不开启采集或清理（包括启动时另一窗口抢先创建）', async () => {
  const session = { id: 'earlier', count: 0 }
  for (const source of ['tap', 'browser', 'auto']) {
    const calls = []
    const info = source === 'auto' ? { session } : { ready: true, source }
    const result = await startLiveSource(info, {
      startTap: () => { calls.push('tap'); return { ok: true, existing: true, session } },
      startBrowser: () => { calls.push('browser'); return { existing: true, session } },
      startCapture: () => calls.push('capture'),
      closeEmpty: () => calls.push('close'),
    })
    assert.deepEqual(result, { kind: 'existing', session })
    assert.deepEqual(calls, source === 'auto' ? [] : [source])
  }
})

test('采集初始化失败只清理这次新建的会话，清理冲突不能覆盖原错误', async () => {
  const closed = []
  await assert.rejects(startLiveSource({ ready: true, source: 'browser' }, {
    startBrowser: () => ({ session: { id: 'new' } }),
    startCapture: () => { throw new Error('设备不可用') },
    closeEmpty: (id) => { closed.push(id); throw new Error('409') },
  }), /设备不可用/)
  assert.deepEqual(closed, ['new'])
})

test('刷新后保留已有字幕和时间，仅仍在运行的宿主采集显示监听中', () => {
  const session = { id: 'one', startedAt: 1000, displayMode: 'original' }
  const lines = [{ id: 1, text: '一' }, { id: 2, text: '二' }]
  const data = { alive: true, session, lines, windowOpen: true, saveOnStop: false }
  assert.deepEqual(recoverLiveSource(data), {
    ...session, lines, lastLineId: 2, status: 'asking', tap: false, native: false, saveOnStop: false,
  })
  const running = recoverLiveSource({ ...data, running: true }, 'one')
  assert.equal(running.status, 'listening')
  assert.equal(running.native, true)
  assert.equal(recoverLiveSource(data, 'old'), null)
  assert.equal(recoverLiveSource({ ...data, session: null }), null)
  assert.equal(recoverLiveSource({ ...data, alive: false }), null)
  assert.equal(recoverLiveSource({ ...data, session: { ...session, closed: true } }), null)
})
