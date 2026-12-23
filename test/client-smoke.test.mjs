// 前端关键防回归检查 + 打包清单完整性校验。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

test('SettingsPage has no modelOptions TDZ crash and no __saved literal value bug', () => {
  const src = read('client/src/SettingsPage.jsx')
  assert.doesNotMatch(src, /const asrChoices = .*modelOptions/, '不得在声明前引用 modelOptions')
  assert.doesNotMatch(src, /value="__saved"/, '不得用 __saved 作为下拉值')
  assert.match(src, /\$\{API\}\/preset|api\/preset/, '应包含一键方案切换接口')
  assert.match(src, /\$\{API\}\/dsh\/models/, '应拉取 DSH 已接入的模型列表')
  assert.match(src, /asrChannel/, '应提供线上转写通道选择')
  assert.match(src, /dshRoute/, '应提供 DSH 翻译模型选择')
  assert.match(src, /高级设置/, '低频技术项应折叠进高级设置')
})

test('App.jsx removes legacy TranslateSettingsDialog, guards realtime auto-transcribe, and resets subDir', () => {
  const src = read('client/src/App.jsx')
  assert.doesNotMatch(src, /TranslateSettingsDialog/, '不应保留过时的翻译弹窗')
  assert.doesNotMatch(src, /Qwen3-8B-4bit/, '不应残留过时模型文案')
  assert.match(src, /txLoadedId !== current\.id/, '边播边出字幕必须等待既有字幕加载完成')
  assert.match(src, /setSubDir\(''\)/, '切换侧栏文件夹时应重置 subDir')
  assert.match(src, /liveTapMode\)\s*return\s*undefined/, 'tap 模式下静音看门狗不得误报 BlackHole')
  assert.match(src, /folderNames/, 'App.jsx 应维护 folderNames 文件夹别名状态')
  assert.match(src, /sendJSON\(`\$\{API\}\/folders`, 'PATCH'/, 'App.jsx 应通过 PATCH /folders 提交文件夹重命名')
  assert.match(src, /folder-rename-input/, 'App.jsx 应包含侧边栏内联重命名输入框')
  assert.match(src, /isComposing/, '文件夹重命名回车应处理输入法组合态')
  assert.match(src, /全部听写/, '进入文件夹后应渲染「全部听写」操作按钮')
  assert.match(src, /itemsUnderDir/, '全部听写应覆盖当前文件夹及其子目录下的单集')
  assert.match(src, /folderTags/, 'App.jsx 应维护 folderTags 标签列表')
  assert.match(src, /folderTagMap/, 'App.jsx 应维护 folderTagMap 文件夹分类映射')
  assert.match(src, /folder-tags/, 'App.jsx 应接入标签增删改接口')
  assert.match(src, /folders\/order/, 'App.jsx 应接入文件夹拖拽排序持久化接口')
  assert.match(src, /application\/x-podwave-folder/, '内部文件夹拖拽应使用专用 MIME，不触发外部文件导入')
  assert.match(src, /computeFolderMove/, 'App.jsx 应使用 computeFolderMove 计算拖拽目标')
  assert.match(src, /TAG_COLORS/, 'App.jsx 应提供多色标签调色板')
  assert.match(src, /全部听写加翻译/, '文件夹栏应提供「全部听写加翻译」按钮')
  assert.match(src, /transcribeAndTranslateFolderAll/, 'App.jsx 应实现 transcribeAndTranslateFolderAll')
  assert.match(src, /folderTranslatePendingItems/, 'App.jsx 应统计待听写/补翻单集')
  assert.match(src, /EPISODE_GROUP_MODES/, 'App.jsx 应接入全部单集排布模式')
  assert.match(src, /groupEpisodes/, 'App.jsx 应按类型分组排布全部单集')
  assert.match(src, /tagFilter/, 'App.jsx 应提供按标签筛选全部单集')
  assert.match(src, /有译文/, '筛选栏应提供「有译文」快捷筛选')
  assert.match(src, /folderColors/, 'App.jsx 应维护独立文件夹竖条色标 folderColors')
  assert.match(src, /slot-bar/, 'App.jsx 应使用竖条色标替代原小圆点')
  assert.match(src, /folder-meta-popover/, 'App.jsx 应提供文件夹色标与工作区快捷设置面板')
  assert.match(src, /workspaceView/, 'App.jsx 应支持逻辑工作区视图 workspaceView')
  assert.match(src, /workspace-bar/, 'App.jsx 应渲染工作区总览工具栏 workspace-bar')
  assert.match(src, /工作区/, 'App.jsx 应展示逻辑工作区入口与引导')
  assert.match(src, /filterEpisodesByColor/, 'App.jsx 应接入按色标筛选单集')
  assert.match(src, /colorFilter/, 'App.jsx 应维护 colorFilter 状态')
  assert.match(src, /changeFolderColor/, 'App.jsx 应实现 changeFolderColor')
  assert.match(src, /assignFolderWorkspace/, 'App.jsx 应实现 assignFolderWorkspace')
  assert.match(src, /topbar is-detail/, 'App.jsx 详情页应合并成单行紧凑顶栏')
  assert.match(src, /topbar-title/, 'App.jsx 列表页应使用紧凑标题行 topbar-title')
  assert.match(src, /tools-query/, 'App.jsx 应将搜索与排序组合成不换行的 tools-query')
  assert.match(src, /renderGlobalTools/, 'App.jsx 应抽取全局工具按钮渲染 renderGlobalTools')
  assert.match(src, /displayJobs/, 'App.jsx 任务列表应使用稳定排序 displayJobs')
  assert.match(src, /translate\/cancel/, 'App.jsx 应接入独立翻译取消接口 translate/cancel')
  assert.match(src, /听写并翻译选中的/, 'App.jsx 批量选中菜单应支持听写并翻译选中的')

  const settingsSrc = read('client/src/SettingsPage.jsx')
  assert.match(settingsSrc, /并行转写数/, 'SettingsPage 应提供并行转写数配置')
  assert.match(settingsSrc, /并行翻译数/, 'SettingsPage 应提供并行翻译数配置')
})

test('Player bar toggles transcript panel directly without duplicate floating caption menu', () => {
  const src = read('client/src/App.jsx')
  assert.doesNotMatch(src, /悬浮字幕窗/, '播放条不应再出现与实时字幕重复的悬浮字幕窗菜单项')
  assert.doesNotMatch(src, /<CaptionOverlay/, '不应再渲染重复的网页内悬浮字幕窗')
  assert.match(src, /if \(subsOpen\) \{\s*setSubsOpen\(false\)/, '转写中点击字幕按钮也必须能正常关掉字幕面板')
})

test('Theme mode switcher, SettingsPage appearance cards, and AddFolderModal are wired', () => {
  const themeSrc = read('client/src/lib/theme.js')
  assert.match(themeSrc, /'system'.*'light'.*'dark'|VALID_MODES/, 'theme.js 应支持 system / light / dark 三态')
  assert.match(themeSrc, /useThemeControl/, 'theme.js 应导出 useThemeControl')
  assert.match(themeSrc, /HostThemeProvider/, 'theme.js 应通过 DSH 标准 useTheme prop 读取宿主主题')
  assert.match(themeSrc, /active\.colorScheme|selectHostScheme/, '主题判断应使用 DSH ThemeSnapshot 的 active.colorScheme')

  const settingsSrc = read('client/src/SettingsPage.jsx')
  assert.match(settingsSrc, /外观模式/, '设置页应包含明/暗/跟随系统外观切换卡片')
  const pluginSrc = read('client/src/plugin.jsx')
  assert.match(pluginSrc, /HostThemeProvider[\s\S]*?useTheme=\{useTheme\}/, 'Slot 入口应把标准 useTheme 传给主题桥接')

  const modalSrc = read('client/src/components/AddFolderModal.jsx')
  assert.match(modalSrc, /<dialog[\s\S]*closedby="any"/, 'AddFolderModal 应使用原生 dialog + closedby="any"')
  assert.match(modalSrc, /folders\/suggestions/, 'AddFolderModal 应探测本机常用目录')
  assert.match(modalSrc, /folders\/preview/, 'AddFolderModal 应支持手动路径实时校验')
})

test('Plugin entry, SettingsPage heading, and zh locale register display title as Podwave', () => {
  const pluginSrc = read('client/src/plugin.jsx')
  assert.match(pluginSrc, /sidebar\.panellist[\s\S]*?label:\s*\(\)\s*=>\s*'Podwave'/, '侧边栏主入口应注册为 Podwave')
  assert.match(pluginSrc, /settings\.section[\s\S]*?label:\s*\(\)\s*=>\s*'Podwave'/, '设置页分区入口应注册为 Podwave')
  assert.match(pluginSrc, /button\[aria-label="Podwave"\]/, '侧边栏显隐样式选择器应匹配 Podwave')
  assert.doesNotMatch(pluginSrc, /label:\s*\(\)\s*=>\s*'播客'/, 'plugin.jsx 不应再把插件入口硬编码为 播客')

  const zhMeta = JSON.parse(read('locale/zh.json'))
  assert.equal(zhMeta.meta?.title, 'Podwave', 'locale/zh.json meta.title 应为 Podwave')

  const settingsSrc = read('client/src/SettingsPage.jsx')
  assert.match(settingsSrc, /<h1>Podwave<\/h1>/, 'SettingsPage 标题应显示为 Podwave')
})

test('package.json ships moss_pkg and persistent Python helper scripts exist', () => {
  const pkg = JSON.parse(read('package.json'))
  assert.ok(pkg.files.includes('scripts/moss_pkg/*.py'), 'package.json 必须包含 scripts/moss_pkg/*.py')
  assert.ok(fs.existsSync(path.join(ROOT, 'scripts', 'translate_server.py')), '常驻翻译脚本应存在')
  assert.ok(fs.existsSync(path.join(ROOT, 'scripts', 'live_draft_server.py')), '瞬时草稿脚本应存在')
})
