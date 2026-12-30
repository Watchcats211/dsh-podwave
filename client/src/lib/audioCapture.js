// 采集「系统正在播放的声音」（或麦克风），切成一句一句往前端送。
//
// 采集靠虚拟声卡：macOS 用 BlackHole，Windows 用 VB-Cable / 立体声混音。
// 这些设备在浏览器里就是一个普通的音频输入设备，所以不需要任何原生插件 ——
// 用户在系统里建一个「多输出设备」把声音同时送到扬声器和虚拟声卡即可。
//
// 切句在 src/live-audio-core.js 里做（纯逻辑，能单测）；这里只负责把浏览器
// 的音频帧喂进去，并把切好的句子编码成 WAV 交出去。
import {
  LIVE_SAMPLE_RATE,
  LiveSegmenter,
  encodeWav,
  pickCaptureDevice,
  rms,
} from '../../../src/live-audio-core.js'

// AudioWorklet 必须是一个独立的模块文件；插件没法往宿主里塞静态资源，
// 所以用 Blob URL 现造一个。只在采集期间存在，停掉就回收。
const WORKLET_SOURCE = `
class PodwaveTap extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0]
    const channel = input && input[0]
    if (channel && channel.length) this.port.postMessage(channel.slice(0))
    return true
  }
}
registerProcessor('podwave-tap', PodwaveTap)
`

/** 列出所有音频输入设备（没授权时 label 是空的，只有 deviceId）。 */
export async function listInputDevices(mediaDevices = globalThis.navigator?.mediaDevices) {
  if (!mediaDevices?.enumerateDevices) {
    throw new Error('这个环境读不到音频设备列表（需要安全上下文）')
  }
  const devices = await mediaDevices.enumerateDevices()
  return devices.filter((device) => device.kind === 'audioinput')
}

export { pickCaptureDevice }

/**
 * 开始采集。
 * @returns {Promise<{label:string, sampleRate:number, stop:()=>Promise<void>}>}
 */
export async function startLiveCapture({
  deviceId = '',
  signal,
  onSegment,
  onLevel,
  onEnded,
  segmenterOptions = {},
} = {}, env = globalThis) {
  signal?.throwIfAborted()
  const mediaDevices = env.navigator?.mediaDevices
  if (!mediaDevices?.getUserMedia) throw new Error('这个环境拿不到音频输入接口')

  // 只有未指定输入时才自动选设备；本次挑中的设备也不写回用户偏好。
  const picked = deviceId ? null : pickCaptureDevice(await listInputDevices(mediaDevices).catch(() => []))
  const requested = deviceId || picked?.deviceId || ''
  signal?.throwIfAborted()

  let stream
  try {
    stream = await mediaDevices.getUserMedia({
      audio: {
        ...(requested ? { deviceId: { exact: requested } } : {}),
        channelCount: 1,
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
      video: false,
    })
  } catch (error) {
    // 默认输入可能是麦克风。选定声卡失效时绝不能放宽 exact 再录一次。
    throw new Error(explainCaptureError(error))
  }

  let track, context, source, node, sink, flush
  let stopped = false
  const ended = () => {
    if (stopped) return
    void stop()
    onEnded?.()
  }
  // 初始化中途失败、拔掉设备、主动停止都要释放已经打开的资源。
  async function stop() {
    if (stopped) return
    stopped = true
    signal?.removeEventListener('abort', stop)
    track?.removeEventListener?.('ended', ended)
    if (node?.port) node.port.onmessage = null
    else if (node) node.onaudioprocess = null
    for (const target of [source, node, sink]) {
      try { target?.disconnect() } catch { /* 可能没连上 */ }
    }
    for (const input of stream.getTracks()) {
      try { input.stop() } catch { /* 继续释放其它轨道 */ }
    }
    try { flush?.() } catch { /* 最后半句失败也得关掉上下文 */ }
    try { await context?.close() } catch { /* 可能已经关闭 */ }
  }

  try {
    signal?.throwIfAborted()
    signal?.addEventListener('abort', stop, { once: true })
    track = stream.getAudioTracks()[0]
    const actual = track?.getSettings?.().deviceId
    if (!track || track.readyState === 'ended' || (requested && actual && requested !== actual && !['default', 'communications'].includes(requested))) {
      throw new Error('所选音频设备不可用，请在设置里重新选择输入设备')
    }
    try {
      context = new env.AudioContext({ sampleRate: LIVE_SAMPLE_RATE })
    } catch {
      context = new env.AudioContext()
    }
    // 有的环境不认 16k 请求，按实际采样率切句和编码。
    const sampleRate = context.sampleRate || LIVE_SAMPLE_RATE
    const segmenter = new LiveSegmenter({ ...segmenterOptions, sampleRate })
    const emit = (piece) => {
      onSegment?.({
        wav: encodeWav(piece.samples, sampleRate),
        start: piece.start,
        end: piece.end,
        seconds: piece.seconds,
        reason: piece.reason,
      })
    }
    const handleFrame = (frame) => {
      if (!frame || !flush || stopped) return
      onLevel?.(rms(frame))
      for (const piece of segmenter.push(frame)) emit(piece)
    }

    source = context.createMediaStreamSource(stream)
    try {
      const url = env.URL.createObjectURL(new Blob([WORKLET_SOURCE], { type: 'application/javascript' }))
      try {
        await context.audioWorklet.addModule(url)
      } finally {
        env.URL.revokeObjectURL(url)
      }
      signal?.throwIfAborted()
      node = new env.AudioWorkletNode(context, 'podwave-tap', {
        numberOfInputs: 1,
        numberOfOutputs: 1,
        channelCount: 1,
        channelCountMode: 'explicit',
      })
      node.port.onmessage = (event) => handleFrame(event.data)
    } catch {
      // 没有 AudioWorklet 时只切换处理节点，不切换输入设备。
      signal?.throwIfAborted()
      node = context.createScriptProcessor(2048, 1, 1)
      node.onaudioprocess = (event) => handleFrame(new Float32Array(event.inputBuffer.getChannelData(0)))
    }

    // 必须接到 destination 才会被调度：用一个 0 音量的 gain 收尾，不会真的出声。
    sink = context.createGain()
    sink.gain.value = 0
    source.connect(node)
    node.connect(sink)
    sink.connect(context.destination)
    await context.resume()
    signal?.throwIfAborted()
    if (track.readyState === 'ended') throw new Error('音频设备已断开，请重新选择输入设备')
    if (context.state && context.state !== 'running') throw new Error('音频采集未能启动，请重试')
    track.addEventListener?.('ended', ended)
    flush = () => { for (const piece of segmenter.flush()) emit(piece) }
    return { label: track.label || picked?.label || '', sampleRate, stop }
  } catch (error) {
    await stop()
    throw new Error(explainCaptureError(error))
  }
}

function explainCaptureError(error) {
  const name = String(error?.name || '')
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    return '没有音频权限。在系统里允许 DSH 使用麦克风/音频输入之后再试'
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') {
    return '所选音频设备不可用，请在设置里重新检测并选择输入设备（如 VB-Cable、立体声混音或 BlackHole）'
  }
  if (name === 'NotReadableError') {
    return '这个设备被别的程序占用了，换一个输入设备试试'
  }
  return error?.message || '打不开音频设备'
}
