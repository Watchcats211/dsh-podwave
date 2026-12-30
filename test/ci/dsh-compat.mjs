// 用真实 CLI 组合临时 web profile，不启动服务器，不读用户配置，不打印配置树。
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import semver from 'semver'

const root = fileURLToPath(new URL('../../', import.meta.url))
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'podwave-compat-'))
const home = path.join(tmp, 'dsh')
const profile = path.join(home, 'profiles', 'web')
const env = { HOME: tmp, USERPROFILE: tmp, DSH_HOME: home, PATH: process.env.PATH }
const dsh = (...args) => execFileSync('dsh', args, { cwd: tmp, env, encoding: 'utf8', timeout: 60000, maxBuffer: 8 * 1024 * 1024 })
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'))

try {
  const version = dsh('--version').trim()
  const pkg = read(path.join(root, 'package.json'))
  assert.ok(semver.satisfies(version, pkg.engines.dsh, { includePrerelease: true }), `DSH ${version} 不在 ${pkg.engines.dsh} 内`)
  dsh('web', '--dump-config') // 初始化空 profile
  const manifest = path.join(profile, 'package.json')
  const data = read(manifest)
  const dest = path.join(profile, 'node_modules', pkg.name)
  fs.mkdirSync(dest, { recursive: true })
  if (!process.argv[2]) execFileSync('npm', ['pack', '--pack-destination', tmp, '--silent'], { cwd: root })
  const tgz = process.argv[2] || path.join(tmp, `${pkg.name}-${pkg.version}.tgz`)
  execFileSync('tar', ['-xzf', tgz, '-C', dest, '--strip-components=1'])
  const packed = read(path.join(dest, 'package.json'))
  assert.equal(packed.version, pkg.version)
  assert.equal(packed.engines.dsh, pkg.engines.dsh)
  for (const entry of ['.', './client', './cordis.patch.yml']) assert.ok(fs.statSync(path.join(dest, packed.exports[entry])).isFile())
  data.dependencies[pkg.name] = pkg.version
  data.dsh.profile.bundles.push(pkg.name)
  fs.writeFileSync(manifest, JSON.stringify(data))
  const tree = dsh('web', '--dump-config')
  assert.ok(/^- id: podwave\s+name: ['"]?dsh-podwave['"]?\s*$/m.test(tree), `DSH ${version} 未组合 Podwave 条目`)
  console.log(`DSH ${version}: Podwave ${pkg.version} 发行包通过 web profile 组合检查`)
} finally {
  fs.rmSync(tmp, { recursive: true, force: true })
}
