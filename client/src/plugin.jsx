import React from 'react'
import css from './styles.prefixed.css'
import App from './App.jsx'
import { HostThemeProvider, useThemeControl } from './lib/theme.js'
import SettingsPage from './SettingsPage.jsx'

function PodcastIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="6" width="1.8" height="4" rx="0.9" fill="currentColor" opacity="0.5" />
      <rect x="4.4" y="3.6" width="1.8" height="8.8" rx="0.9" fill="currentColor" opacity="0.75" />
      <rect x="7.3" y="1.6" width="1.8" height="12.8" rx="0.9" fill="currentColor" />
      <rect x="10.2" y="4.4" width="1.8" height="7.2" rx="0.9" fill="currentColor" opacity="0.75" />
      <rect x="13.1" y="6.6" width="1.8" height="2.8" rx="0.9" fill="currentColor" opacity="0.5" />
    </svg>
  )
}

function PodwaveFrame() {
  const { theme } = useThemeControl()
  return (
    <div className="podwave-root" data-pw-theme={theme}>
      <style>{css}</style>
      <App />
    </div>
  )
}

function PodwavePage({ useTheme }) {
  return (
    <HostThemeProvider useTheme={useTheme}>
      <PodwaveFrame />
    </HostThemeProvider>
  )
}

function PodwaveSettingsPage({ useTheme }) {
  return (
    <HostThemeProvider useTheme={useTheme}>
      <SettingsPage />
    </HostThemeProvider>
  )
}

function apply(ctx) {
  ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'podwave' }, PodwavePage))
  ctx.slots.inject('settings.section', () =>
    ctx.slots.register(
      { name: 'settings.section', id: 'podwave', order: 40, label: () => 'Podwave' },
      PodwaveSettingsPage,
    ),
  )

  let navEntry = null
  let navWanted = true // 默认显示；配置回来之前不藏，免得整块入口消失
  let navInjected = false
  let navMounted = false
  const STYLE_ID = 'podwave-hide-nav'
  const applyNavCss = (hide) => {
    if (typeof document === 'undefined') return
    let style = document.getElementById(STYLE_ID)
    if (hide && !style) {
      style = document.createElement('style')
      style.id = STYLE_ID
      style.textContent = 'button[aria-label="Podwave"]{display:none!important}'
      document.head.appendChild(style)
    } else if (!hide && style) {
      style.remove()
    }
  }
  // 把「Podwave」放进 DSH 的侧栏面板列表。
  //
  // 必须在 inject('sidebar.panellist') 里注册：冷启动时插件的客户端半片可能比侧栏
  // 那个槽先就绪，直接 register 会被静默丢掉 —— 表现就是重启后侧栏里没有 Podwave，
  // 而把插件关掉再打开（热重载）又会出现。这个 bug 在 0.11.57 上线后才暴露。
  ctx.slots.inject('sidebar.panellist', () => {
    navInjected = true
    if (!navWanted || navEntry) return undefined
    navEntry = ctx.slots.register(
      { name: 'sidebar.panellist', id: 'podwave', order: 8, label: () => 'Podwave' },
      PodcastIcon,
    )
    navMounted = true
    return () => {
      navEntry = null
      navMounted = false
    }
  })

  const syncNav = (show) => {
    applyNavCss(!show)
    navWanted = show
    // 槽已经就绪但之前因为配置没显示：现在补注册。
    if (show && navInjected && !navEntry) {
      navEntry = ctx.slots.register(
        { name: 'sidebar.panellist', id: 'podwave', order: 8, label: () => 'Podwave' },
        PodcastIcon,
      )
      navMounted = true
    } else if (!show && navEntry) {
      const entry = navEntry
      navEntry = null
      try {
        if (typeof entry?.dispose === 'function') entry.dispose()
        else if (typeof entry === 'function') entry()
        else if (typeof entry?.dispose === 'undefined' && typeof entry?.unregister === 'function') entry.unregister()
      } catch {
        /* 老版本不提供注销句柄，忽略 */
      }
    }
  }

  fetch('/podwave/api/ui-settings')
    .then((res) => (res.ok ? res.json() : null))
    .then((config) => syncNav(config?.showSidebarPanel !== false))
    .catch(() => syncNav(true))

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('podwave:ui-settings', (event) => {
      syncNav(event?.detail?.showSidebarPanel !== false)
    })
  }
}

export const inject = ['slots']
export { apply }
