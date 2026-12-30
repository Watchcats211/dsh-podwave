// DSH 的目录接口只在这里适配。模型仍由 models.js 选择，不改用户配置、不搬文件。
import path from 'node:path'
import { setWorkspaceRoots } from './models.js'

function absolute(dir) {
  return typeof dir === 'string' && path.isAbsolute(dir) && !dir.includes('\0') ? path.resolve(dir) : ''
}

function directories(registry, workspace) {
  // 0.4：环境资源有序，主目录在前；多个工作区可以共享同一目录。
  const id = workspace.defaultEnvironmentId
  if (id && registry.environments) {
    const store = registry.environments
    const resources = store.get?.(id)?.resources
    if (Array.isArray(resources)) {
      const dirs = resources.filter(item => item?.kind === 'dir').map(item => absolute(item.path)).filter(Boolean)
      if (dirs.length) return dirs
    }
    const main = absolute(store.mainDirectory?.(id))
    if (main) return [main]
  }
  // 0.3：工作区直接记录路径。
  return [absolute(workspace.path)].filter(Boolean)
}

function registeredRoots(ctx) {
  const registry = ctx.get('workspaceRegistry')
  const entries = []
  for (const workspace of registry?.list?.() ?? []) {
    try {
      const dirs = directories(registry, workspace)
      const time = Date.parse(workspace.updatedAt || workspace.createdAt || '') || 0
      entries.push({ dirs, time })
    } catch {
      // 刚被删除或无法读取的环境不影响其他工作区。
    }
  }
  return entries.sort((a, b) => b.time - a.time).flatMap(entry => entry.dirs)
}

function localDirectory(ctx, session) {
  const service = ctx.get('workingDirectory')
  if (service?.host?.(session)) return '' // 远程路径不能当成本机的模型目录。
  const original = absolute(session.header?.cwd)
  const current = absolute(service?.get?.(session))
  // 没有指定目录时，get() 可能只是 DSH 进程的部署目录。
  if (!original && current === service?.defaultDirectory) return ''
  return current || original
}

export function rememberWorkspace(ctx, session) {
  try {
    const cwd = session ? localDirectory(ctx, session) : ''
    if (session && !cwd) return
    const roots = registeredRoots(ctx)
    // 会话归属不代表目录归属。实际 cwd 命中嵌套目录时，选最具体的一层。
    if (cwd) {
      let match = ''
      for (const dir of roots) {
        const rel = path.relative(dir, cwd)
        if (rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel)) continue
        if (dir.length > match.length) match = dir
      }
      roots.unshift(match || cwd)
    }
    setWorkspaceRoots(roots)
  } catch {
    // session/created 上的同步异常会否决 DSH 会话创建；探测失败时保留上次结果。
  }
}

export function trackWorkspaces(ctx) {
  rememberWorkspace(ctx)
  const off = ctx.on?.('session/created', session => rememberWorkspace(ctx, session))
  return () => {
    if (typeof off === 'function') off()
    else off?.dispose?.()
    setWorkspaceRoots([])
  }
}
