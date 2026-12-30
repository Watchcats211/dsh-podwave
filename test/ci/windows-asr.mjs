// 用和插件一样的进程环境启动真实 Python。即使日志被重定向，输出中文也不能崩溃。
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync } from 'node:fs'
import { pythonEnv } from '../../src/python-env.js'

const file = '播客 样本/访谈 🎙.wav'
mkdirSync('播客 样本', { recursive: true })
copyFileSync('test-speech.wav', file)
const stdout = execFileSync('python', [
  'scripts/asr_sherpa_batch.py', file, ...process.argv.slice(2), '--out-dir', '字幕 结果',
], { env: pythonEnv(), encoding: 'utf8', windowsHide: true })
assert.match(stdout, /done 访谈 🎙/)
