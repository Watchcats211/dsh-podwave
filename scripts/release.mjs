#!/usr/bin/env node
// 发布脚本：node scripts/release.mjs 0.8.0
// 一条链路走完：改版本号 → 跑测试 → 构建 → 打包 → 隐私闸门 → 提交 → 打 tag → 推送
//              → GitHub Release（附 tgz）→ npm publish → 等 registry 生效。
// Release 说明取自 CHANGELOG.md 里对应的 "## <version> — <date>" 小节。
//
// 隐私闸门（scripts/privacy-scan.mjs）扫的是真实打包产物：有家目录路径、凭证、
// 模型权重或 Python 字节码就直接中止，绝不发布。
// npm 用一个不绕 2FA 的普通 token 发布不了（EOTP），所以发布单独走
// ~/.npmrc-publish（bypass token）。这个 token 不能做 unpublish/deprecate，
// 只能发布，正好够用。
import { execFileSync, execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const version = process.argv[2]
if (!version || !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version)) {
  console.error('用法: node scripts/release.mjs <version>，例如 0.8.0')
  process.exit(1)
}
const [major, minor] = version.split('.')
const tag = `v${version}`
const branch = execFileSync('git', ['branch', '--show-current'], { cwd: root, encoding: 'utf8' }).trim()
if (branch !== 'main') throw new Error('只能从 main 分支发布，未修改文件')

function run(command) {
  console.log(`\n$ ${command}`)
  execSync(command, { cwd: root, stdio: 'inherit' })
}
function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8')
}
function write(rel, content) {
  fs.writeFileSync(path.join(root, rel), content)
}

// 1. CHANGELOG 小节
const changelog = read('CHANGELOG.md')
const heading = new RegExp(`^## ${version.replace(/\./g, '\\.')} — .+$`, 'm')
if (changelog.search(heading) !== changelog.search(/^## /m) || !heading.test(changelog)) {
  console.error(`CHANGELOG.md 的首个小节必须是 ${version}（## ${version} — YYYY-MM-DD）`)
  process.exit(1)
}
const start = changelog.search(heading)
const rest = changelog.slice(start)
const end = rest.indexOf('\n## ', 1)
const notes = rest.slice(0, end === -1 ? undefined : end).trim()
const lines = notes.split('\n')
const headingText = lines[0].replace(/^##\s*/, '')
const descLine = lines.slice(1).map((line) => line.trim()).find(Boolean) || headingText
const title = `${tag} ${descLine.replace(/^[-*]\s*/, '').replace(/\*\*/g, '').slice(0, 90)}`

// 2. 版本号：package.json / host health / 客户端 brand
const pkg = JSON.parse(read('package.json'))
const lock = JSON.parse(read('package-lock.json'))
pkg.version = lock.version = lock.packages[''].version = version
lock.packages[''].engines = pkg.engines
write('package.json', JSON.stringify(pkg, null, 2) + '\n')
write('package-lock.json', JSON.stringify(lock, null, 2) + '\n')
let app = read('client/src/App.jsx')
if (!/<span className="brand-version">[\d.]+<\/span>/.test(app)) throw new Error('App.jsx 里找不到 brand-version')
app = app.replace(/<span className="brand-version">[\d.]+<\/span>/, `<span className="brand-version">${major}.${minor}</span>`)
write('client/src/App.jsx', app)

// 3. 测试 + 构建
run('npm test')
run('npm run build')

// 4. 版本一致性校验；测试还会对两条实际路由的响应做断言。
const pkgVersion = JSON.parse(read('package.json')).version
const hostAfter = read('src/host.js')
if (pkgVersion !== version) throw new Error(`package.json 版本是 ${pkgVersion}，不是 ${version}`)
for (const route of ['api/setup', 'api/health']) {
  const block = hostAfter.split(`routePath === '${route}'`)[1]?.split('\n  }')[0]
  if (!block?.includes('version: PKG_VERSION')) throw new Error(`${route} 未使用 PKG_VERSION`)
}
if (!read('client/src/App.jsx').includes(`<span className="brand-version">${major}.${minor}</span>`)) throw new Error('客户端版本不一致')
console.log(`版本号校验通过：package.json / host.js 两处 / CHANGELOG ${version}，客户端 ${major}.${minor}`)

// 5. 隐私闸门、宿主组合检查、GitHub 附件和 npm 发布共用同一份包。
const packDir = fs.mkdtempSync('/tmp/podwave-release-')
const tgz = path.join(packDir, `dsh-podwave-${version}.tgz`)
run(`node scripts/privacy-scan.mjs --output "${tgz}"`)
if (!fs.existsSync(tgz)) throw new Error(`没有找到打包产物 ${tgz}`)
run(`npm run test:dsh -- "${tgz}"`)

// 6. 提交、打 tag、推送。已存在的 tag 不能覆盖。
run('git add -A')
const description = title.replace(/^v\S+\s+/, '')
execFileSync('git', ['commit', '-m', `${tag}: ${description}`], { cwd: root, stdio: 'inherit' })
run(`git tag ${tag}`)
run(`git push --atomic origin main ${tag}`)

// 7. Release
const notesFile = path.join(packDir, 'notes.md')
fs.writeFileSync(notesFile, notes)
execFileSync('gh', ['release', 'create', tag, tgz, '--verify-tag', '--title', title, '--notes-file', notesFile], { cwd: root, stdio: 'inherit' })

// 8. npm publish（走 bypass token；普通 token 会 EOTP）
const npmrc = path.join(process.env.HOME || '', '.npmrc-publish')
if (!fs.existsSync(npmrc)) {
  console.error(`\n缺少 ${npmrc}（bypass token），npm 还没发。补上文件后单独跑：`)
  console.error(`  npm_config_userconfig="${npmrc}" npm publish "${tgz}"`)
  console.log(`GitHub 已完成：https://github.com/Watchcats211/dsh-podwave/releases/tag/${tag}`)
  process.exit(1)
}
const registry = '--registry=https://registry.npmjs.org/'
execFileSync('npm', ['publish', tgz, registry], { cwd: root, stdio: 'inherit', env: { ...process.env, npm_config_userconfig: npmrc } })

// 9. 等 registry 真正生效（实测 publish 成功到能查到最新版有 1-5 分钟延迟）
console.log('\n等 registry 生效…')
let live = ''
for (let attempt = 0; attempt < 20; attempt += 1) {
  await new Promise((resolve) => setTimeout(resolve, 15000))
  live = execFileSync('npm', ['view', 'dsh-podwave', 'version', registry], { encoding: 'utf8', cwd: root }).trim()
  console.log(`  第 ${attempt + 1} 次：registry 上是 ${live}`)
  if (live === version) break
}
if (live !== version) {
  console.error(`\n发布了但 registry 还停在 ${live}，过几分钟再查：npm view dsh-podwave version`)
  process.exit(1)
}

console.log(`\n全部完成
  GitHub：https://github.com/Watchcats211/dsh-podwave/releases/tag/${tag}
  npm：   https://www.npmjs.com/package/dsh-podwave/v/${version}
  dsh market：被动同步，对方的 nightly（UTC 02:23）之后才会更新版本号`)
