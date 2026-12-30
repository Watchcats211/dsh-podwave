// Node 的 JSON 管道使用 UTF-8。Windows 可能默认用本地代码页，且继承的
// PYTHONIOENCODING 优先于 PYTHONUTF8，所以要在合并宿主环境后同时指定。
export function pythonEnv(extra = {}) {
  return { ...process.env, ...extra, PYTHONUTF8: '1', PYTHONIOENCODING: 'utf-8' }
}
