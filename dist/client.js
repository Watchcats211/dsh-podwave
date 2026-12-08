window.__ModuleLoader__.load({id:"dsh-podwave",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var ps=Object.create;var Jn=Object.defineProperty;var cs=Object.getOwnPropertyDescriptor;var us=Object.getOwnPropertyNames;var vs=Object.getPrototypeOf,ms=Object.prototype.hasOwnProperty;var gs=(r,i)=>{for(var s in i)Jn(r,s,{get:i[s],enumerable:!0})},nr=(r,i,s,p)=>{if(i&&typeof i=="object"||typeof i=="function")for(let u of us(i))!ms.call(r,u)&&u!==s&&Jn(r,u,{get:()=>i[u],enumerable:!(p=cs(i,u))||p.enumerable});return r};var nt=(r,i,s)=>(s=r!=null?ps(vs(r)):{},nr(i||!r||!r.__esModule?Jn(s,"default",{value:r,enumerable:!0}):s,r)),fs=r=>nr(Jn({},"__esModule",{value:!0}),r);var _s={};gs(_s,{apply:()=>Hs,inject:()=>Vs});module.exports=fs(_s);var Pt=nt(require("react"),1);var Xn=`/* Podwave \xB7 Direction 1: \u58F0\u97F3\u5DE5\u4F5C\u53F0\uFF08Studio Deck\uFF09\u5168\u91CF\u8BBE\u8BA1\u7CFB\u7EDF */

.podwave-root {
  color-scheme: dark;
  position: relative;
  container-type: inline-size;
  height: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font-family: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Noto Sans SC", sans-serif;
  font-size: 14px;
  line-height: 1.5;
  font-synthesis: none;
  line-break: strict;
  -webkit-font-smoothing: antialiased;
  accent-color: var(--accent);

  /* \u6DF1\u8272\uFF1A\u9633\u6781\u6C27\u5316\u77F3\u58A8\u673A\u58F3\uFF08L 0.12 - 0.24\uFF09+ VU \u4FE1\u53F7\u6731\u7EA2 + \u76D1\u542C\u84DD\u9752 */
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --bg: #121316;
  --rack: #17191D;
  --sidebar: var(--rack);
  --surface: #1C1E23;
  --elev: var(--surface);
  --surface-2: #24272E;
  --hover: var(--surface-2);
  --deck: #15171B;
  --line: #2C3039;
  --line-soft: #23262E;
  --line-strong: #404654;
  --text: #F2F1ED;
  --muted: #B8BCC6;
  --dim: #898E9B;
  --accent: #F05E3D;
  --accent-hover: #FF704F;
  --accent-soft: rgba(240, 94, 61, 0.16);
  --accent-ink: #121316;
  --teal: #57BDD4;
  --teal-soft: rgba(87, 189, 212, 0.15);
  --ok: #4DC484;
  --ok-soft: rgba(77, 196, 132, 0.15);
  --danger: #EC6C61;
  --danger-soft: rgba(236, 108, 97, 0.14);
  --bevel: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  --shadow-card: 0 10px 28px rgba(0, 0, 0, 0.42);
  --shadow-modal: 0 28px 72px rgba(0, 0, 0, 0.65), 0 0 0 1px #323743;
  --radius: 6px;
  --player-h: 92px;
  --scrollbar-thumb: #3A3F4B;
  --scrollbar-track: transparent;
}

.podwave-root[data-pw-theme="light"] {
  color-scheme: light;
  /* \u6D45\u8272\uFF1A\u62C9\u4E1D\u6696\u7070\u94DD\u9762\uFF08L 0.96 - 0.90\uFF09+ \u4FE1\u53F7\u6731\u7EA2 + \u76D1\u542C\u84DD\u9752 */
  --bg: #F3F2EE;
  --rack: #EAE8E2;
  --sidebar: var(--rack);
  --surface: #FCFBF9;
  --elev: var(--surface);
  --surface-2: #F0EFEA;
  --hover: var(--surface-2);
  --deck: #E7E5DE;
  --line: #D5D2C9;
  --line-soft: #E3E0D8;
  --line-strong: #B9B4A7;
  --text: #161719;
  --muted: #4B4D52;
  --dim: #6C6E75;
  --accent: #D64526;
  --accent-hover: #BD381B;
  --accent-soft: rgba(214, 69, 38, 0.11);
  --accent-ink: #FFFFFF;
  --teal: #15748A;
  --teal-soft: rgba(21, 116, 138, 0.12);
  --ok: #1D7F4E;
  --ok-soft: rgba(29, 127, 78, 0.12);
  --danger: #C2362B;
  --danger-soft: rgba(194, 54, 43, 0.10);
  --bevel: inset 0 1px 0 rgba(255, 255, 255, 0.72);
  --shadow-card: 0 10px 26px rgba(22, 23, 25, 0.12);
  --shadow-modal: 0 24px 60px rgba(22, 23, 25, 0.22), 0 2px 8px rgba(22, 23, 25, 0.08);
  --scrollbar-thumb: #C2BEB3;
  --scrollbar-track: transparent;
}

.podwave-root.podwave-settings-host {
  max-width: 860px;
  background: var(--bg);
  color: var(--text);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 20px 24px 28px;
}

.podwave-root * { box-sizing: border-box; }
.podwave-root h1, .podwave-root h2, .podwave-root h3 { text-wrap: balance; }
.podwave-root button, .podwave-root input, .podwave-root select, .podwave-root textarea { font-family: inherit; color: inherit; }
.podwave-root button { cursor: pointer; }

.podwave-root button:focus-visible,
.podwave-root input:focus-visible,
.podwave-root select:focus-visible,
.podwave-root textarea:focus-visible,
.podwave-root [role="button"]:focus-visible,
.podwave-root [role="slider"]:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* \u6EDA\u52A8\u6761\u7EDF\u4E00\u8DDF\u968F\u660E\u6697\u8272\u503C\uFF08\u4E0D\u505A color \u52A8\u753B\u4EE5\u89C4\u907F WebKit \u95EA\u70C1\uFF09 */
.podwave-root .sidebar,
.podwave-root .main,
.podwave-root .transcript-body,
.podwave-root .jobs-body,
.podwave-root .folder-list,
.podwave-root .folder-dialog .dlg-body {
  scrollbar-width: thin;
  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
}

@supports not (scrollbar-color: auto) {
  .podwave-root ::-webkit-scrollbar { width: 9px; height: 9px; }
  .podwave-root ::-webkit-scrollbar-thumb { background: var(--scrollbar-thumb); border-radius: 5px; border: 2px solid transparent; background-clip: content-box; }
  .podwave-root ::-webkit-scrollbar-track { background: transparent; }
}

.podwave-root .shell {
  display: grid;
  grid-template-columns: 244px minmax(0, 1fr);
  height: 100%;
  min-height: 0;
  padding-bottom: var(--player-h);
  position: relative;
  background: var(--bg);
}

/* ---------- \u5DE6\u4FA7\u8BBE\u5907\u673A\u67B6 ---------- */

.podwave-root .sidebar {
  background: var(--rack);
  border-right: 1px solid var(--line);
  padding: 16px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
}

.podwave-root .brand {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 4px 6px 12px;
  border-bottom: 1px solid var(--line);
}

.podwave-root .brand-mark {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: var(--surface);
  border: 1px solid var(--line-strong);
  box-shadow: var(--bevel);
  display: inline-grid;
  place-items: center;
  color: var(--accent);
  flex-shrink: 0;
}

.podwave-root .brand-name {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.podwave-root .brand-version {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
}

.podwave-root .brand-collapse {
  margin-left: auto;
}

.podwave-root .nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.podwave-root .nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--muted);
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  transition: background 0.12s, border-color 0.12s, color 0.12s;
}

.podwave-root .nav-item:hover { background: var(--surface-2); color: var(--text); }

.podwave-root .nav-item.active {
  background: var(--surface);
  border-color: var(--line-strong);
  box-shadow: var(--bevel);
  color: var(--text);
  font-weight: 600;
}

.podwave-root .nav-label {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}

.podwave-root .nav-led {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: transparent;
  flex-shrink: 0;
}

.podwave-root .nav-item.active .nav-led {
  background: var(--accent);
}

.podwave-root .nav-count {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
}

/* \u5DE6\u4FA7\u5377\u69FD\u5F0F\u76EE\u5F55\u5217\u8868 */

.podwave-root .side-section {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.podwave-root .side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dim);
}

.podwave-root .rack-add-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid var(--line-strong);
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
  font-size: 12px;
  font-weight: 500;
}

.podwave-root .rack-add-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.podwave-root .side-empty-card {
  padding: 12px;
  border-radius: 6px;
  border: 1px dashed var(--line-strong);
  background: var(--surface);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.podwave-root .side-empty {
  margin: 0;
  font-size: 12.5px;
  color: var(--dim);
  line-height: 1.55;
}

.podwave-root .side-empty-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  font-size: 12.5px;
}

.podwave-root .folder-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-y: auto;
}

.podwave-root .folder-list li {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--muted);
  cursor: pointer;
  transition: border-color 0.12s, background 0.12s;
}

.podwave-root .folder-list li:hover {
  border-color: var(--line-strong);
  color: var(--text);
}

.podwave-root .folder-list li.is-active {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--text);
}

.podwave-root .folder-list li.is-editing {
  border-color: var(--line-strong);
  color: var(--text);
}

.podwave-root .slot-dot {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: var(--ok);
  flex-shrink: 0;
}

.podwave-root .slot-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.podwave-root .folder-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .slot-path {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
}

.podwave-root .folder-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.podwave-root .folder-rename,
.podwave-root .folder-remove {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  background: transparent;
  color: var(--dim);
  font-size: 16px;
  line-height: 1;
  padding: 2px 4px;
  border-radius: 4px;
  opacity: 0;
  transition: opacity 0.12s, color 0.12s, background 0.12s;
}

.podwave-root .folder-list li:hover .folder-rename,
.podwave-root .folder-list li:focus-within .folder-rename,
.podwave-root .folder-list li.is-editing .folder-rename,
.podwave-root .folder-list li:hover .folder-remove,
.podwave-root .folder-list li:focus-within .folder-remove,
.podwave-root .folder-list li.is-editing .folder-remove { opacity: 1; }
.podwave-root .folder-rename:hover { color: var(--text); background: var(--surface-2); }
.podwave-root .folder-remove:hover { color: var(--danger); background: var(--danger-soft); }

.podwave-root .folder-rename-input {
  width: 100%;
  min-width: 0;
  height: 24px;
  padding: 0 6px;
  border: 1px solid var(--accent);
  border-radius: 4px;
  background: var(--bg);
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  outline: 0;
}

/* \u4FA7\u680F\u5E95\u90E8\uFF1A\u6D45\u8272 / \u6DF1\u8272 / \u7CFB\u7EDF \u4E09\u6001\u62E8\u7247 */

.podwave-root .side-foot {
  border-top: 1px solid var(--line);
  padding: 12px 2px 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: var(--dim);
}

.podwave-root .side-foot strong {
  color: var(--muted);
  font-weight: 600;
  font-size: 12px;
}

.podwave-root .theme-switch {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 2px;
  gap: 2px;
  margin-bottom: 4px;
}

.podwave-root .theme-seg {
  height: 28px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
  transition: background 0.12s, color 0.12s;
}

.podwave-root .theme-seg:hover { color: var(--text); }

.podwave-root .theme-seg.is-on {
  background: var(--surface);
  color: var(--text);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16);
}

/* ---------- \u4FA7\u680F\u6536\u8D77 ---------- */

.podwave-root .shell.nav-collapsed { grid-template-columns: 48px minmax(0, 1fr); }
.podwave-root .shell.nav-collapsed .sidebar { display: none; }
.podwave-root .nav-rail { position: relative; }

.podwave-root .nav-reopen {
  position: absolute;
  top: 16px;
  left: 10px;
  z-index: 25;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--muted);
}

.podwave-root .nav-reopen:hover { color: var(--text); background: var(--surface-2); }

/* ---------- \u53F3\u4FA7\u4E3B\u5DE5\u4F5C\u533A ---------- */

.podwave-root .main {
  padding: 20px 26px 42px;
  width: 100%;
  height: 100%;
  min-width: 0;
  overflow-y: auto;
  background: var(--bg);
}

.podwave-root .topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  padding: 14px 18px;
  margin-bottom: 18px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--bevel);
}

.podwave-root .topbar > div:first-child {
  min-width: 0;
}

.podwave-root .topbar h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.podwave-root .subline {
  margin: 4px 0 0;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
}

.podwave-root .tools {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
  justify-content: flex-end;
  min-width: 0;
  flex-wrap: wrap;
}

.podwave-root .search {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--dim);
}

.podwave-root .search:focus-within { border-color: var(--accent); }

.podwave-root .search input {
  width: 172px;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--text);
  font-size: 14px;
}

.podwave-root .search input::placeholder { color: var(--dim); }

.podwave-root .sort {
  height: 34px;
  padding: 0 9px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  font-size: 13px;
  cursor: pointer;
}

.podwave-root .topbar .tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
}

.podwave-root .topbar .tool-btn:hover { background: var(--surface-2); }

.podwave-root .topbar .tool-btn.is-on {
  color: var(--accent);
  border-color: var(--accent);
  background: var(--accent-soft);
}

.podwave-root .live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dim);
  flex-shrink: 0;
}

.podwave-root .topbar .tool-btn.is-live .live-dot {
  background: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.podwave-root .banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--radius);
  font-size: 13px;
  margin-bottom: 16px;
  cursor: pointer;
}

.podwave-root .banner.error {
  color: var(--danger);
  background: var(--danger-soft);
  border: 1px solid var(--danger);
}

.podwave-root .banner-dismiss { color: var(--dim); font-size: 12px; }

/* ---------- \u7B5B\u9009\u4E0E\u7EE7\u7EED\u6536\u542C ---------- */

.podwave-root .filter-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 16px; }

.podwave-root .chip {
  height: 30px;
  padding: 0 12px;
  border-radius: 5px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
}

.podwave-root .chip:hover { color: var(--text); border-color: var(--line-strong); }

.podwave-root .chip.is-on {
  background: var(--text);
  border-color: var(--text);
  color: var(--surface);
  font-weight: 600;
}

.podwave-root .continue { margin-bottom: 20px; }

.podwave-root .continue h2 {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dim);
}

.podwave-root .continue-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.podwave-root .continue-card {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
  text-align: left;
  min-width: 0;
  transition: border-color 0.12s;
}

.podwave-root .continue-card:hover { border-color: var(--line-strong); background: var(--surface-2); }
.podwave-root .continue-card.is-current { border-color: var(--accent); background: var(--accent-soft); }

.podwave-root .continue-text { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 3px; }

.podwave-root .continue-title {
  font-size: 13.5px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .continue-meta {
  font-size: 12px;
  color: var(--dim);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .continue-text .mini-track { margin-top: 4px; }

/* \u76EE\u5F55\u9762\u5305\u5C51\u4E0E\u5B50\u6587\u4EF6\u5939\u884C */

.podwave-root .folder-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 8px 12px;
  margin-bottom: 10px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 6px;
}

.podwave-root .folder-bar .crumbs {
  flex: 1 1 auto;
  min-width: 0;
  padding: 0;
  margin-bottom: 0;
  background: transparent;
  border: 0;
  border-radius: 0;
}

.podwave-root .folder-bar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.podwave-root .folder-bar-status {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
}

.podwave-root .folder-bar-status.is-running {
  border: 0;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--teal-soft);
  color: var(--teal);
  font-weight: 600;
  cursor: pointer;
}

.podwave-root .folder-bar-status.is-running:hover {
  filter: brightness(1.08);
}

.podwave-root .folder-transcribe-btn {
  height: 30px;
  padding: 0 12px;
  font-size: 12.5px;
}

.podwave-root .folder-transcribe-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent-ink) 16%, transparent);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.podwave-root .crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  margin-bottom: 10px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 6px;
  font-size: 13px;
  color: var(--dim);
}

.podwave-root .crumb-item { display: inline-flex; align-items: center; gap: 4px; }

.podwave-root .crumb {
  padding: 2px 7px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--text);
  font-weight: 500;
}

.podwave-root .crumb:hover:not(:disabled) { background: var(--surface-2); }
.podwave-root .crumb.is-current { color: var(--dim); cursor: default; font-weight: 400; }
.podwave-root .crumb-sep { color: var(--dim); }

.podwave-root .folder-row .row-title { font-weight: 600; }
.podwave-root .folder-row .col-duration { color: var(--dim); }

/* ---------- \u5355\u96C6\u7CBE\u5BC6\u5217\u8868 ---------- */

.podwave-root .list-section {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow: hidden;
}

.podwave-root .list-head,
.podwave-root .row {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr) 88px 28px 110px;
  gap: 12px;
  align-items: center;
  padding: 0 14px;
}

.podwave-root .list-head {
  height: 36px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dim);
  background: var(--surface-2);
  border-bottom: 1px solid var(--line);
}

.podwave-root .col-index { text-align: right; }
.podwave-root .col-duration { text-align: right; }
.podwave-root .col-progress { text-align: right; }

.podwave-root .episode-list { display: flex; flex-direction: column; }

.podwave-root .row {
  width: 100%;
  min-height: 62px;
  padding-top: 9px;
  padding-bottom: 9px;
  border: 0;
  border-bottom: 1px solid var(--line-soft);
  background: transparent;
  color: var(--text);
  text-align: left;
  transition: background 0.1s;
}

.podwave-root .row:last-child { border-bottom: 0; }
.podwave-root .row:hover { background: var(--surface-2); }

.podwave-root .row.is-current { background: var(--accent-soft); }
.podwave-root .row.is-current .row-title { color: var(--accent); }
.podwave-root .row.is-selected { background: var(--accent-soft); }

.podwave-root .row-index {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
  text-align: right;
  padding-right: 2px;
}

.podwave-root .row.is-current .row-index { color: var(--accent); font-weight: 700; }

.podwave-root .row-main {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.podwave-root .row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.podwave-root .row-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .row-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 12px;
  color: var(--dim);
}

.podwave-root .row-meta-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.podwave-root .row-duration {
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.podwave-root .row-progress { display: flex; justify-content: flex-end; align-items: center; }

.podwave-root .mini-track {
  display: block;
  width: 100%;
  max-width: 100px;
  height: 4px;
  border-radius: 2px;
  background: var(--surface-2);
  overflow: hidden;
}

.podwave-root .mini-track > span,
.podwave-root .mini-track > div {
  display: block;
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
}

.podwave-root .finished-mark {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--ok);
  font-weight: 500;
}

.podwave-root .row-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  background: var(--accent);
  color: var(--accent-ink);
}

.podwave-root .row-badge {
  display: inline-block;
  flex-shrink: 0;
  margin-left: 0;
  padding: 1px 6px;
  border-radius: 4px;
  border: 1px solid var(--line);
  background: var(--surface-2);
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.45;
  white-space: nowrap;
}

.podwave-root .row-badge.is-bilingual {
  border-color: transparent;
  background: var(--teal-soft);
  color: var(--teal);
  font-weight: 600;
}

.podwave-root .row-star {
  flex: none;
  width: 22px;
  text-align: center;
  color: var(--line-strong);
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
}

.podwave-root .row-star:hover { color: var(--accent); }
.podwave-root .row-star.is-on { color: var(--accent); }

.podwave-root .playing-bars {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
  justify-content: center;
}

.podwave-root .playing-bars i {
  display: block;
  width: 2.5px;
  height: 4px;
  background: var(--accent);
  border-radius: 1px;
  animation: pw-bars 1s ease-in-out infinite;
}

.podwave-root .playing-bars i:nth-child(2) { animation-delay: 0.25s; }
.podwave-root .playing-bars i:nth-child(3) { animation-delay: 0.5s; }

@keyframes pw-bars {
  0%, 100% { height: 4px; }
  50% { height: 12px; }
}

/* ---------- \u5C01\u9762 ---------- */

.podwave-root .cover {
  border-radius: 5px;
  object-fit: cover;
  flex-shrink: 0;
  background: var(--surface-2);
  border: 1px solid var(--line);
  display: block;
}

.podwave-root .cover-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text);
  background: var(--surface-2);
  font-size: 15px;
  font-weight: 700;
  user-select: none;
}

/* ---------- \u7A7A\u72B6\u6001 ---------- */

.podwave-root .empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 64px 24px;
  color: var(--muted);
  font-size: 15px;
  font-weight: 500;
}

.podwave-root .empty p { margin: 0; }
.podwave-root .empty-hint { color: var(--dim); font-size: 13px; max-width: 400px; text-align: center; font-weight: 400; line-height: 1.6; }
.podwave-root .empty .btn { margin-top: 8px; }

/* ---------- \u5E95\u90E8\u7CBE\u5BC6\u523B\u5EA6\u8D70\u5E26\u63A7\u5236\u53F0 ---------- */

.podwave-root .player {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: var(--player-h);
  background: var(--deck);
  border-top: 1px solid var(--line-strong);
  padding: 0 22px 8px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 2px;
  z-index: 40;
}

.podwave-root .seek-wrap {
  position: relative;
  height: 22px;
  display: flex;
  align-items: center;
  cursor: pointer;
  touch-action: none;
  border-radius: 4px;
  outline: none;
}

.podwave-root .seek-ticks {
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    90deg,
    var(--line-strong) 0 1px,
    transparent 1px 16px
  );
  opacity: 0.48;
  mask-image: linear-gradient(180deg, transparent 58%, #000 58%);
  pointer-events: none;
}

.podwave-root .seek-track {
  position: relative;
  width: 100%;
  height: 4px;
  background: var(--line);
  border-radius: 2px;
  overflow: hidden;
  pointer-events: none;
}

.podwave-root .seek-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
}

.podwave-root .seek-thumb {
  position: absolute;
  top: 50%;
  width: 10px;
  height: 14px;
  transform: translate(-50%, -50%);
  border-radius: 2px;
  background: var(--text);
  border: 1.5px solid var(--accent);
  pointer-events: none;
  transition: transform 0.1s ease;
}

.podwave-root .seek-wrap:hover .seek-thumb { transform: translate(-50%, -50%) scale(1.12); }

.podwave-root .player-body {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) auto auto;
  align-items: center;
  gap: 12px;
  height: 58px;
}

.podwave-root .now {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.podwave-root .now-open {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  text-align: left;
  border-radius: 6px;
}

.podwave-root .now-open:hover .now-title { color: var(--accent); }
.podwave-root .now-text { min-width: 0; flex: 1 1 auto; }

.podwave-root .now-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .now-artist {
  font-size: 12px;
  color: var(--dim);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .now-empty { color: var(--dim); font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.podwave-root .transport {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.podwave-root .icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--muted);
  white-space: nowrap;
}

.podwave-root .icon-btn:hover { background: var(--surface-2); color: var(--text); }
.podwave-root .transport .icon-btn {
  border-color: var(--line);
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
}
.podwave-root .transport .icon-btn:hover { border-color: var(--line-strong); }

.podwave-root .skip-btn {
  flex-shrink: 0;
  height: 34px;
  min-width: 42px;
  padding: 0 9px;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.podwave-root .skip-btn:hover { border-color: var(--muted); background: var(--surface-2); }

.podwave-root .play-btn {
  flex-shrink: 0;
  width: 46px;
  height: 38px;
  border-radius: 6px;
  border: 1px solid var(--accent);
  background: var(--accent);
  color: var(--accent-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  transition: background 0.1s ease, transform 0.1s ease;
}

.podwave-root .play-btn:hover { background: var(--accent-hover); }
.podwave-root .play-btn:active { transform: scale(0.97); }
.podwave-root .play-btn:disabled { opacity: 0.4; cursor: default; transform: none; }

.podwave-root .player-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-shrink: 0;
  min-width: 0;
}

.podwave-root .time {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 5px;
  padding: 4px 8px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.podwave-root .rate-btn {
  flex-shrink: 0;
  height: 30px;
  padding: 0 8px;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.podwave-root .rate-btn:hover { border-color: var(--muted); background: var(--surface-2); }

.podwave-root .volume {
  flex-shrink: 0;
  width: 72px;
  accent-color: var(--accent);
  cursor: pointer;
}

/* ---------- \u901A\u7528\u6309\u94AE & \u539F\u751F\u6587\u4EF6\u5939\u7BA1\u7406\u5F39\u7A97 ---------- */

.podwave-root .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 6px;
  height: 34px;
  padding: 0 14px;
  border-radius: var(--radius);
  border: 1px solid var(--line-strong);
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
}

.podwave-root .btn:hover:not(:disabled) { background: var(--surface-2); }
.podwave-root .btn:disabled { opacity: 0.45; cursor: default; }

.podwave-root .btn.primary {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
  box-shadow: none;
  font-weight: 600;
}

.podwave-root .btn.primary:hover:not(:disabled) { background: var(--accent-hover); border-color: var(--accent-hover); }

.podwave-root .btn.ghost {
  background: var(--surface);
  border-color: var(--line-strong);
  color: var(--text);
}

.podwave-root .btn.danger { color: var(--danger); border-color: var(--danger); }
.podwave-root .btn.danger:hover:not(:disabled) { background: var(--danger-soft); }

/* \u5E94\u7528\u5185\u786E\u8BA4\u6846\uFF08\u66FF\u4EE3 window.confirm\uFF0CDSH \u7A97\u53E3\u91CC\u539F\u751F confirm \u53EF\u80FD\u4E0D\u53EF\u7528\uFF09 */
.podwave-root .confirm-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(12, 13, 16, 0.56);
  backdrop-filter: blur(5px);
}

.podwave-root .confirm-card {
  width: min(440px, calc(100vw - 32px));
  padding: 20px 22px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow-modal);
}

.podwave-root .confirm-title {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 600;
}

.podwave-root .confirm-message {
  margin: 0 0 18px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-dim);
  white-space: pre-wrap;
}

.podwave-root .confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.podwave-root .confirm-btn {
  height: 30px;
  padding: 0 14px;
  border: 1px solid var(--line-strong);
  border-radius: 7px;
  background: var(--surface-2);
  color: var(--text);
  font-size: 13px;
  cursor: pointer;
}

.podwave-root .confirm-btn:hover { border-color: var(--text-dim); }

.podwave-root .confirm-btn.is-primary {
  border-color: var(--accent);
  background: var(--accent);
  color: #14100a;
}

.podwave-root .confirm-btn.is-danger {
  border-color: var(--danger);
  background: var(--danger);
  color: #fff;
}

/* \u539F\u751F\u6A21\u6001 <dialog closedby="any"> */
.podwave-root dialog.folder-dialog {
  width: min(640px, calc(100vw - 32px));
  max-height: min(86vh, 760px);
  padding: 0;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow-modal);
  overflow: hidden;
}

.podwave-root dialog.folder-dialog[open] {
  display: flex;
  flex-direction: column;
}

.podwave-root dialog.folder-dialog:modal {
  overscroll-behavior: contain;
}

.podwave-root dialog.folder-dialog::backdrop {
  background: rgba(12, 13, 16, 0.56);
  backdrop-filter: blur(5px);
  overflow: hidden;
  overscroll-behavior: contain;
}

.podwave-root .dlg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
  background: var(--surface-2);
  border-bottom: 1px solid var(--line);
  flex-shrink: 0;
}

.podwave-root .dlg-head-title {
  display: flex;
  align-items: center;
  gap: 9px;
}

.podwave-root .dlg-head-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--accent);
}

.podwave-root .dlg-head h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
}

.podwave-root .dlg-close {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  display: grid;
  place-items: center;
}

.podwave-root .dlg-close:hover { color: var(--text); border-color: var(--line-strong); }

.podwave-root .dlg-body {
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;
}

.podwave-root .drop-zone {
  border: 1.5px dashed var(--line-strong);
  border-radius: 8px;
  background: var(--bg);
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  transition: border-color 0.14s, background 0.14s;
}

.podwave-root .drop-zone.is-over {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.podwave-root .drop-left {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.podwave-root .drop-icon {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: var(--accent-soft);
  color: var(--accent);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.podwave-root .drop-left strong {
  display: block;
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.podwave-root .drop-left span {
  display: block;
  font-size: 13px;
  color: var(--dim);
  margin-top: 2px;
}

.podwave-root .dlg-sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
}

.podwave-root .dlg-sec-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--dim);
}

.podwave-root .dlg-sec-meta {
  font-size: 12px;
  color: var(--dim);
}

.podwave-root .dlg-muted {
  margin: 0;
  font-size: 13px;
  color: var(--dim);
}

.podwave-root .suggest-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.podwave-root .suggest-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: var(--bg);
  text-align: left;
  transition: border-color 0.12s, background 0.12s;
}

.podwave-root .suggest-item:hover:not(:disabled) { border-color: var(--accent); }
.podwave-root .suggest-item.is-added { border-color: var(--ok); background: var(--ok-soft); }
.podwave-root .suggest-item.is-overlap { opacity: 0.55; cursor: not-allowed; }

.podwave-root .suggest-info { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 2px; }
.podwave-root .suggest-name { font-size: 14px; font-weight: 600; color: var(--text); }
.podwave-root .suggest-path {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--dim);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .suggest-badge {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
  background: var(--surface);
  border: 1px solid var(--line);
  color: var(--muted);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}

.podwave-root .suggest-item.is-added .suggest-badge {
  background: var(--ok);
  border-color: var(--ok);
  color: #FFFFFF;
}

.podwave-root .dlg-rescan-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--muted);
  font-size: 12px;
}

.podwave-root .dlg-rescan-btn:hover:not(:disabled) { color: var(--text); border-color: var(--line-strong); }

.podwave-root .mounted-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--bg);
  overflow: hidden;
}

.podwave-root .mounted-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-bottom: 1px solid var(--line-soft);
}

.podwave-root .mounted-row:last-child { border-bottom: 0; }
.podwave-root .mounted-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.podwave-root .mounted-name { font-size: 13.5px; font-weight: 600; color: var(--text); }
.podwave-root .mounted-path {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--dim);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.podwave-root .mounted-count { font-family: var(--font-mono); font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.podwave-root .mounted-del {
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  border-radius: 5px;
  height: 26px;
  padding: 0 9px;
  font-size: 12px;
}
.podwave-root .mounted-del:hover { color: var(--danger); border-color: var(--danger); background: var(--danger-soft); }

.podwave-root .path-row {
  display: flex;
  gap: 8px;
}

.podwave-root .path-row input {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 13px;
  outline: 0;
}

.podwave-root .path-row input:focus { border-color: var(--accent); }
.podwave-root .path-row input::placeholder { color: var(--dim); font-family: inherit; }

.podwave-root .preview-strip {
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
}

.podwave-root .preview-strip.is-pending { background: var(--surface-2); color: var(--dim); }
.podwave-root .preview-strip.is-ok { background: var(--ok-soft); color: var(--ok); }
.podwave-root .preview-strip.is-err { background: var(--danger-soft); color: var(--danger); }
.podwave-root .preview-code { font-family: var(--font-mono); font-size: 12px; font-weight: 600; flex-shrink: 0; }

.podwave-root .dialog-error { color: var(--danger); font-size: 13px; }

.podwave-root .dlg-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  border-top: 1px solid var(--line);
  background: var(--surface-2);
  font-size: 12px;
  color: var(--dim);
  flex-shrink: 0;
}

.podwave-root .toast {
  position: absolute;
  left: 50%;
  bottom: calc(var(--player-h) + 14px);
  transform: translateX(-50%);
  background: var(--surface);
  border: 1px solid var(--line-strong);
  box-shadow: var(--shadow-card);
  color: var(--text);
  font-size: 13px;
  padding: 9px 14px;
  border-radius: 6px;
  z-index: 35;
  pointer-events: none;
}

/* ---------- \u5B57\u5E55\u9762\u677F & \u53CC\u8BED\u9605\u8BFB ---------- */

.podwave-root .subs-btn {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  gap: 6px;
  height: 30px;
  padding: 0 10px;
  border-radius: var(--radius);
  border: 1px solid var(--line-strong);
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
}
.podwave-root .subs-btn:hover:not(:disabled) { background: var(--surface-2); }
.podwave-root .subs-btn.active { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }
.podwave-root .subs-btn:disabled { opacity: 0.45; cursor: default; }

.podwave-root .transcript-panel {
  position: absolute;
  right: 18px;
  bottom: 104px;
  width: min(560px, 52%);
  max-height: 58%;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  box-shadow: var(--shadow-card);
  z-index: 30;
  overflow: visible;
}

.podwave-root .transcript-head {
  display: flex;
  flex-wrap: wrap;
  row-gap: 6px;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  background: var(--surface-2);
  border-bottom: 1px solid var(--line);
  border-radius: 8px 8px 0 0;
}

.podwave-root .transcript-head h3 { margin: 0; font-size: 14px; font-weight: 700; color: var(--text); }
.podwave-root .transcript-meta { color: var(--dim); font-family: var(--font-mono); font-size: 12px; font-variant-numeric: tabular-nums; }
.podwave-root .transcript-actions { margin-left: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.podwave-root .transcript-close { border: 0; background: none; color: var(--muted); font-size: 18px; line-height: 1; padding: 2px 5px; border-radius: 4px; }
.podwave-root .transcript-close:hover { color: var(--text); background: var(--surface); }

.podwave-root .transcript-grip { position: absolute; z-index: 2; }
.podwave-root .transcript-grip.is-left { left: 0; top: 16px; bottom: 16px; width: 7px; cursor: ew-resize; }
.podwave-root .transcript-grip.is-top { top: 0; left: 16px; right: 16px; height: 7px; cursor: ns-resize; }
.podwave-root .transcript-grip.is-left:hover { background: linear-gradient(90deg, var(--accent-soft), transparent); }
.podwave-root .transcript-grip.is-top:hover { background: linear-gradient(180deg, var(--accent-soft), transparent); }

.podwave-root .transcript-resize {
  position: absolute;
  left: 2px;
  bottom: 2px;
  z-index: 2;
  width: 22px;
  height: 22px;
  border: 0;
  padding: 0;
  border-bottom-left-radius: 8px;
  cursor: nesw-resize;
  touch-action: none;
  background-image: repeating-linear-gradient(135deg, var(--muted) 0 1.5px, transparent 1.5px 5px);
  -webkit-mask-image: linear-gradient(135deg, transparent 40%, #000 40%);
  mask-image: linear-gradient(135deg, transparent 40%, #000 40%);
}
.podwave-root .transcript-resize:hover { background-image: repeating-linear-gradient(135deg, var(--accent) 0 1.5px, transparent 1.5px 5px); }

.podwave-root .transcript-resize.is-inline {
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  width: 100%;
  height: 12px;
  border-radius: 0 0 8px 8px;
  background-image: none;
  background-color: transparent;
  cursor: ns-resize;
}
.podwave-root .transcript-resize.is-inline::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 3px;
  width: 56px;
  height: 4px;
  transform: translateX(-50%);
  border-radius: 999px;
  background-color: var(--line-strong);
  transition: background-color 0.15s ease, width 0.15s ease;
}
.podwave-root .transcript-resize.is-inline:hover::after {
  width: 84px;
  background-color: var(--accent);
}

.podwave-root .transcript-body { overflow-y: auto; padding: 8px; border-radius: 0 0 8px 8px; flex: 1 1 auto; min-height: 0; }

.podwave-root .seg-row {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  width: 100%;
  padding: 9px 12px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: none;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.podwave-root .seg-row:hover { background: var(--surface-2); }
.podwave-root .seg-row.active { background: var(--accent-soft); border-color: var(--accent); }
.podwave-root .seg-row.is-editing { background: var(--surface-2); cursor: default; }

.podwave-root .seg-time {
  flex: none;
  width: 56px;
  color: var(--dim);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  padding-top: 3px;
}
.podwave-root .seg-row.active .seg-time { color: var(--accent); font-weight: 600; }

.podwave-root .seg-text { font-size: var(--sub-size, 15px); line-height: 1.6; color: var(--text); min-width: 0; flex: 1; }
.podwave-root .seg-trans { display: block; margin-top: 4px; color: var(--muted); font-size: calc(var(--sub-size, 15px) * 0.9); line-height: 1.55; }

.podwave-root .transcript-status { padding: 20px; font-size: 13.5px; color: var(--muted); line-height: 1.65; }
.podwave-root .transcript-status .err { color: var(--danger); white-space: pre-wrap; }

.podwave-root .tr-select {
  height: 28px;
  border-radius: 5px;
  border: 1px solid var(--line-strong);
  background: var(--surface);
  color: var(--text);
  font-size: 12.5px;
  padding: 0 7px;
}

.podwave-root .tr-running { padding: 8px 12px; color: var(--accent); font-size: 12.5px; }
.podwave-root .tr-running.err { color: var(--danger); white-space: pre-wrap; }

.podwave-root .seg-tools { display: flex; gap: 2px; margin-left: auto; opacity: 0; transition: opacity 0.12s ease; }
.podwave-root .seg-row:hover .seg-tools, .podwave-root .seg-row:focus-within .seg-tools { opacity: 1; }
.podwave-root .seg-tool { border: 0; background: none; color: var(--dim); font-size: 12px; padding: 2px 5px; border-radius: 4px; }
.podwave-root .seg-tool:hover { color: var(--accent); background: var(--accent-soft); }
.podwave-root .seg-edit { display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 0; }
.podwave-root .seg-edit textarea {
  width: 100%;
  resize: vertical;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  background: var(--bg);
  color: var(--text);
  font: inherit;
  font-size: 13.5px;
  line-height: 1.55;
  padding: 7px 10px;
}
.podwave-root .seg-edit textarea:focus { outline: none; border-color: var(--accent); }
.podwave-root .seg-edit-actions { display: flex; gap: 12px; }
.podwave-root .tr-issues { margin: 6px 12px 8px; padding: 8px 10px; border: 1px solid var(--danger); border-radius: 6px; background: var(--danger-soft); color: var(--danger); font-size: 12.5px; line-height: 1.6; }

/* \u8BF4\u8BDD\u4EBA\u6807\u7B7E\uFF1A\u9002\u914D\u660E\u6697\u4E24\u79CD\u5BF9\u6BD4\u5EA6 */
.podwave-root .seg-speaker {
  flex: none;
  align-self: flex-start;
  margin-top: 2px;
  padding: 1px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  background: var(--surface-2);
  color: var(--muted);
  white-space: nowrap;
}
.podwave-root .spk-0 { color: var(--teal); background: var(--teal-soft); }
.podwave-root .spk-1 { color: var(--accent); background: var(--accent-soft); }
.podwave-root .spk-2 { color: var(--ok); background: var(--ok-soft); }
.podwave-root .spk-3 { color: var(--text); background: var(--surface-2); border: 1px solid var(--line); }
.podwave-root .spk-4 { color: var(--danger); background: var(--danger-soft); }

.podwave-root .tr-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 2px 4px 8px;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--surface-2);
  color: var(--muted);
  font-size: 12.5px;
  position: sticky;
  top: 0;
  z-index: 2;
}

/* ---------- \u5355\u96C6\u8BE6\u60C5\u9875 ---------- */

.podwave-root .detail-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
.podwave-root .back-link { border: 0; background: none; color: var(--muted); font-size: 13.5px; font-weight: 500; padding: 4px 0; }
.podwave-root .back-link:hover { color: var(--text); }
.podwave-root .detail-count { color: var(--dim); font-size: 12.5px; }

.podwave-root .episode-view { position: relative; display: flex; gap: 26px; align-items: flex-start; }
.podwave-root .episode-left {
  position: relative;
  flex: 0 0 var(--episode-left-w, 256px);
  width: var(--episode-left-w, 256px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--bevel);
}

.podwave-root .episode-split {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -27px;
  width: 28px;
  z-index: 6;
  border: 0;
  padding: 0;
  background: none;
  cursor: ew-resize;
  touch-action: none;
}
.podwave-root .episode-split::after {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 12px;
  width: 3px;
  border-radius: 999px;
  background: var(--line-strong);
  opacity: 0.7;
  transition: background 0.15s, opacity 0.15s;
}
.podwave-root .episode-split:hover::after { background: var(--accent); opacity: 1; }

.podwave-root .episode-cover { width: 100%; aspect-ratio: 1 / 1; border-radius: 6px; overflow: hidden; border: 1px solid var(--line); background: var(--surface-2); position: relative; }
.podwave-root .episode-cover .cover { width: 100% !important; height: 100% !important; object-fit: cover; border-radius: 0; border: 0; }

.podwave-root .cover-swap { position: relative; display: block; width: 100%; height: 100%; padding: 0; border: 0; background: none; color: inherit; }
.podwave-root .cover-swap:disabled { cursor: progress; }
.podwave-root .cover-swap-hint {
  position: absolute; left: 0; right: 0; bottom: 0; padding: 26px 0 10px;
  font-size: 12.5px; text-align: center; color: #fff;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.74), rgba(0, 0, 0, 0));
  opacity: 0; transition: opacity 0.16s ease;
}
.podwave-root .cover-swap:hover .cover-swap-hint,
.podwave-root .cover-swap:focus-visible .cover-swap-hint { opacity: 1; }

.podwave-root .episode-title { margin: 4px 0 0; font-size: 18px; font-weight: 700; line-height: 1.35; color: var(--text); }
.podwave-root .episode-sub { margin: 0; color: var(--muted); font-size: 13px; }
.podwave-root .episode-path { margin: 0; color: var(--dim); font-family: var(--font-mono); font-size: 12px; word-break: break-all; }
.podwave-root .episode-stats { margin: 0; color: var(--dim); font-family: var(--font-mono); font-size: 12px; font-variant-numeric: tabular-nums; }
.podwave-root .episode-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
.podwave-root .episode-right { position: relative; flex: 1; min-width: 0; }

.podwave-root .transcript-panel.inline {
  position: relative;
  top: auto;
  right: auto;
  bottom: auto;
  left: auto;
  width: auto;
  max-height: none;
  height: min(580px, calc(100vh - 280px));
  min-height: 360px;
  box-shadow: none;
}

.podwave-root .episode-notes { margin-top: 8px; border-top: 1px solid var(--line); padding-top: 10px; }
.podwave-root .notes-head { background: none; border: 0; color: var(--accent); font-size: 12.5px; font-weight: 500; padding: 0; }
.podwave-root .notes-head:hover { text-decoration: underline; }
.podwave-root .notes-body { margin: 8px 0 0; color: var(--muted); font-size: 13px; line-height: 1.65; white-space: pre-line; word-break: break-word; max-height: 96px; overflow: hidden; mask-image: linear-gradient(#000 55%, transparent); }
.podwave-root .episode-notes.is-open .notes-body { max-height: none; mask-image: none; }

@media (max-width: 1024px) {
  .podwave-root .episode-view { flex-direction: column; align-items: stretch; }
  .podwave-root .episode-left { flex: auto; width: 100%; }
  .podwave-root .episode-cover { max-width: 240px; }
  .podwave-root .episode-right { width: 100%; flex: none; }
  .podwave-root .episode-split { display: none; }
  .podwave-root .transcript-panel.inline { width: 100%; height: 420px; }
}

/* ---------- \u5F39\u51FA\u83DC\u5355 / \u500D\u901F / \u7761\u7720 / \u4EFB\u52A1\u9762\u677F ---------- */

.podwave-root .pop-wrap { position: relative; display: inline-flex; }
.podwave-root .pop-btn {
  border: 1px solid transparent;
  background: none;
  padding: 3px 7px;
  border-radius: 5px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.5;
}
.podwave-root .pop-btn:hover { color: var(--text); background: var(--surface); border-color: var(--line); }

.podwave-root .pop-panel,
.podwave-root .rate-menu,
.podwave-root .sleep-menu {
  position: absolute;
  right: 0;
  z-index: 45;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: var(--shadow-card);
}

.podwave-root .pop-panel { top: calc(100% + 6px); min-width: 176px; }
.podwave-root .pop-panel.is-start { right: auto; left: 0; }
.podwave-root .pop-panel.is-up { top: auto; bottom: calc(100% + 6px); }
.podwave-root .rate-wrap, .podwave-root .sleep-wrap { position: relative; display: inline-flex; flex-shrink: 0; }
.podwave-root .rate-menu { bottom: calc(100% + 8px); min-width: 76px; }
.podwave-root .sleep-menu { bottom: calc(100% + 8px); min-width: 128px; }

.podwave-root .pop-item,
.podwave-root .rate-menu button,
.podwave-root .sleep-menu button {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 6px 9px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--text);
  font-size: 13px;
  text-align: left;
  text-decoration: none;
  white-space: nowrap;
}

.podwave-root .pop-item:hover:not(:disabled),
.podwave-root .rate-menu button:hover,
.podwave-root .sleep-menu button:hover { background: var(--surface-2); color: var(--accent); }

.podwave-root .pop-item.is-on > span:first-child::before { content: '\u2713 '; color: var(--accent); }
.podwave-root .rate-menu button.is-on,
.podwave-root .sleep-menu button.is-on { color: var(--accent); font-weight: 600; }
.podwave-root .pop-item.is-danger { color: var(--danger); }
.podwave-root .pop-item.is-danger:hover:not(:disabled) { background: var(--danger-soft); color: var(--danger); }
.podwave-root .pop-item:disabled { color: var(--dim); opacity: 0.55; cursor: default; }
.podwave-root .pop-hint { color: var(--dim); font-size: 12px; }
.podwave-root .pop-fs { display: flex; align-items: center; padding: 4px 6px 2px; }

.podwave-root .batch-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  padding: 10px 14px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: var(--accent-soft);
  font-size: 13px;
  color: var(--text);
}
.podwave-root .batch-bar > span:first-child { margin-right: auto; font-weight: 600; }

.podwave-root .jobs-panel {
  position: absolute;
  top: 90px;
  right: 26px;
  width: min(390px, calc(100% - 52px));
  max-height: calc(100% - 120px);
  z-index: 30;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}
.podwave-root .jobs-head { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; background: var(--surface-2); border-bottom: 1px solid var(--line); }
.podwave-root .jobs-head h3 { margin: 0; font-size: 13.5px; font-weight: 700; }
.podwave-root .jobs-body { max-height: min(300px, calc(100vh - 260px)); overflow-y: auto; padding: 6px 8px; }
.podwave-root .jobs-empty { margin: 10px 8px; color: var(--dim); font-size: 13px; }
.podwave-root .job-row { display: flex; align-items: center; gap: 10px; padding: 9px 8px; border-radius: 6px; }
.podwave-root .job-row + .job-row { border-top: 1px solid var(--line-soft); }
.podwave-root .job-row:hover { background: var(--surface-2); }
.podwave-root .job-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
.podwave-root .job-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 500; }
.podwave-root .job-meta { color: var(--dim); font-size: 12px; }
.podwave-root .job-bar { display: block; width: 100%; height: 4px; margin-top: 4px; border-radius: 2px; background: var(--line); overflow: hidden; }
.podwave-root .job-bar > span { display: block; height: 100%; background: var(--accent); transition: width 0.3s ease; }
.podwave-root .job-actions { display: flex; gap: 10px; flex: none; }
.podwave-root .job-done .job-meta { color: var(--ok); }
.podwave-root .job-error .job-meta, .podwave-root .job-interrupted .job-meta { color: var(--danger); }
.podwave-root .jobs-foot { display: flex; gap: 10px; padding: 12px 14px; background: var(--surface-2); border-top: 1px solid var(--line); flex-wrap: wrap; }
.podwave-root .mini-link { border: 0; background: none; padding: 2px 4px; color: var(--muted); font-size: 12.5px; }
.podwave-root .mini-link:hover { color: var(--accent); }
.podwave-root .mini-link.is-primary { color: var(--accent); font-weight: 600; }
.podwave-root .mini-link.is-busy { cursor: default; opacity: 0.66; }

/* \u5B57\u5E55\u641C\u7D22\u7ED3\u679C & \u5C0F\u5B87\u5B99 & \u5B9E\u65F6\u8BB0\u5F55 */

.podwave-root .search-hits { border: 1px solid var(--line); border-radius: 8px; margin: 0 0 18px; overflow: hidden; background: var(--surface); }
.podwave-root .search-hits .list-head { display: flex; justify-content: space-between; padding: 8px 14px; border-bottom: 1px solid var(--line); font-size: 12px; color: var(--dim); }
.podwave-root .hit-row { display: grid; grid-template-columns: 58px minmax(0, 1fr) auto; gap: 10px; align-items: center; width: 100%; padding: 9px 14px; background: none; border: 0; border-bottom: 1px solid var(--line-soft); color: inherit; text-align: left; }
.podwave-root .hit-row:last-child { border-bottom: 0; }
.podwave-root .hit-row:hover { background: var(--surface-2); }
.podwave-root .hit-time { font-family: var(--font-mono); font-variant-numeric: tabular-nums; color: var(--dim); font-size: 12px; }
.podwave-root .hit-text { font-size: 13.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.podwave-root .hit-title { font-size: 12px; color: var(--dim); max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.podwave-root .xyz-panel { padding: 4px 0 72px; max-width: 1040px; }
.podwave-root .xyz-hint { color: var(--muted); font-size: 13px; margin: 10px 0; }
.podwave-root .xyz-error { color: var(--danger); font-size: 13px; margin-top: 12px; }
.podwave-root .xyz-notice { color: var(--muted); font-size: 13px; line-height: 1.7; background: var(--surface-2); border: 1px solid var(--line); border-radius: 8px; padding: 12px 14px; }
.podwave-root .xyz-login { max-width: 560px; background: var(--surface); border: 1px solid var(--line); border-radius: 10px; padding: 22px 24px; margin-top: 8px; }
.podwave-root .xyz-login h2 { font-size: 18px; margin: 0 0 10px; }
.podwave-root .xyz-fields { display: flex; gap: 10px; align-items: flex-end; margin-top: 14px; }
.podwave-root .xyz-fields label, .podwave-root .xyz-advanced label { flex: 1; display: flex; flex-direction: column; gap: 6px; font-size: 12.5px; color: var(--muted); }
.podwave-root .xyz-fields input, .podwave-root .xyz-advanced input { background: var(--bg); border: 1px solid var(--line-strong); border-radius: 6px; color: var(--text); padding: 9px 11px; font-size: 13.5px; outline: none; }
.podwave-root .xyz-fields input:focus, .podwave-root .xyz-advanced input:focus { border-color: var(--accent); }
.podwave-root .xyz-link { background: none; border: 0; color: var(--accent); font-size: 12.5px; padding: 12px 0 0; }
.podwave-root .xyz-advanced { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
.podwave-root .xyz-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin: 4px 0 14px; }
.podwave-root .xyz-podcast-title { font-size: 19px; font-weight: 700; }
.podwave-root .xyz-subs { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; margin-top: 12px; }
.podwave-root .xyz-sub-card { display: flex; gap: 12px; align-items: center; text-align: left; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 11px; color: var(--text); box-shadow: var(--bevel); }
.podwave-root .xyz-sub-card:hover { background: var(--surface-2); border-color: var(--line-strong); }
.podwave-root .xyz-cover { width: 54px; height: 54px; border-radius: 6px; object-fit: cover; background: var(--surface-2); border: 1px solid var(--line); flex: none; }
.podwave-root .xyz-cover-empty { background: var(--surface-2); }
.podwave-root .xyz-sub-text { min-width: 0; }
.podwave-root .xyz-sub-title { font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.podwave-root .xyz-sub-meta { font-size: 12px; color: var(--dim); margin-top: 3px; }
.podwave-root .xyz-eps { display: flex; flex-direction: column; gap: 8px; }
.podwave-root .xyz-ep { display: flex; align-items: center; gap: 14px; justify-content: space-between; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 12px 14px; }
.podwave-root .xyz-ep.is-current { border-color: var(--accent); background: var(--accent-soft); }
.podwave-root .xyz-ep-main { min-width: 0; }
.podwave-root .xyz-ep-title { font-size: 14px; font-weight: 600; }
.podwave-root .xyz-ep-meta { font-size: 12px; color: var(--dim); margin-top: 4px; }
.podwave-root .xyz-more { align-self: center; margin-top: 8px; }
.podwave-root .xyz-steps { margin: 14px 0 6px; padding-left: 20px; color: var(--muted); font-size: 13px; line-height: 1.9; }
.podwave-root .xyz-steps code { background: var(--surface-2); border: 1px solid var(--line); border-radius: 4px; padding: 1px 5px; font-family: var(--font-mono); font-size: 12px; }
.podwave-root .xyz-actions { margin-top: 12px; }
.podwave-root .xyz-public { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--line); display: flex; flex-direction: column; gap: 10px; }
.podwave-root .xyz-public h3 { margin: 0; font-size: 14px; font-weight: 700; }
.podwave-root .xyz-head-actions { display: flex; gap: 8px; align-items: center; }

.podwave-root .live-history-panel { padding-top: 4px; }
.podwave-root .live-history-list { display: flex; flex-direction: column; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
.podwave-root .live-history-card { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 14px 16px; border-bottom: 1px solid var(--line-soft); cursor: pointer; }
.podwave-root .live-history-card:last-child { border-bottom: 0; }
.podwave-root .live-history-card:hover { background: var(--surface-2); }
.podwave-root .live-history-card-main { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 4px; }
.podwave-root .live-history-card-title { font-size: 14.5px; font-weight: 600; color: var(--text); }
.podwave-root .live-history-card-meta { font-family: var(--font-mono); font-size: 12px; color: var(--dim); font-variant-numeric: tabular-nums; }
.podwave-root .live-history-card-preview { font-size: 13px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.podwave-root .live-history-card-ops { display: flex; gap: 10px; flex: none; align-items: center; }
.podwave-root .live-history-detail { display: flex; flex-direction: column; gap: 10px; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 18px 20px; }
.podwave-root .live-history-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-left: auto; }
.podwave-root .live-history-title { margin: 4px 0 0; font-size: 18px; font-weight: 700; color: var(--text); }
.podwave-root .live-history-sub { margin: 0 0 6px; font-size: 12.5px; color: var(--dim); }
.podwave-root .live-history-lines { display: flex; flex-direction: column; border-top: 1px solid var(--line); }
.podwave-root .live-history-line { display: flex; gap: 12px; padding: 10px 6px; border-bottom: 1px solid var(--line-soft); }

/* \u5B9E\u65F6\u5B57\u5E55\u5185\u5D4C\u964D\u7EA7\u6D6E\u5C42 + \u5B57\u53F7\u6ED1\u5757 */

.podwave-root .sub-size { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--muted); white-space: nowrap; }
.podwave-root .sub-size input[type="range"] { width: 92px; height: 4px; margin: 0; accent-color: var(--accent); cursor: pointer; }
.podwave-root .sub-size.compact input[type="range"] { width: 64px; }
.podwave-root .sub-size-value { min-width: 18px; text-align: right; font-family: var(--font-mono); font-variant-numeric: tabular-nums; color: var(--text); }
.podwave-root .sub-size.compact .sub-size-label { display: none; }

.podwave-root .live-caption {
  position: fixed;
  left: 50%;
  bottom: 102px;
  transform: translateX(-50%);
  z-index: 70;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(680px, calc(100vw - 40px));
  max-height: min(46vh, 460px);
  padding: 11px 14px;
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  box-shadow: var(--shadow-modal);
}
.podwave-root .live-caption-head { display: flex; align-items: center; gap: 8px; cursor: grab; user-select: none; }
.podwave-root .live-caption-head:active { cursor: grabbing; }
.podwave-root .live-caption-dot { flex: 0 0 auto; width: 7px; height: 7px; border-radius: 50%; background: var(--dim); }
.podwave-root .live-caption-dot[data-live="on"] { background: var(--accent); box-shadow: 0 0 0 4px var(--accent-soft); }
.podwave-root .live-caption-title { font-size: 13px; font-weight: 700; }
.podwave-root .live-caption-meta { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dim); font-family: var(--font-mono); font-size: 12px; font-variant-numeric: tabular-nums; }
.podwave-root .live-caption-close { flex: 0 0 auto; margin-left: auto; }
.podwave-root .live-caption-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 2px 2px 4px; }
.podwave-root .live-line { display: flex; flex-direction: column; gap: 2px; }
.podwave-root .live-line-text { margin: 0; color: var(--text); line-height: 1.5; }
.podwave-root .live-line-tr { margin: 0; color: var(--muted); line-height: 1.45; }
.podwave-root .live-caption-empty { margin: 0; padding: 10px 2px; color: var(--dim); font-size: 13px; }
.podwave-root .live-caption-error { margin: 0; color: var(--danger); font-size: 12.5px; }
.podwave-root .live-caption-foot { display: flex; align-items: center; gap: 8px; padding-top: 8px; border-top: 1px solid var(--line); }
.podwave-root .live-caption-ask { flex: 1 1 auto; min-width: 0; color: var(--text); font-size: 13px; }

.podwave-root .live-mode-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 6px;
  background: var(--surface-2);
  border: 1px solid var(--line);
  margin-right: auto;
}
.podwave-root .live-mode-switch button {
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--muted);
  font-size: 12px;
  padding: 3px 9px;
}
.podwave-root .live-mode-switch button:hover { color: var(--text); }
.podwave-root .live-mode-switch button.is-on { background: var(--surface); color: var(--accent); font-weight: 600; }

.podwave-root .live-meter { height: 3px; border-radius: 999px; background: var(--line); overflow: hidden; }
.podwave-root .live-meter span { display: block; height: 100%; border-radius: 999px; background: var(--dim); transition: width 0.18s linear; }
.podwave-root .live-meter.is-live span { background: var(--accent); }
.podwave-root .live-caption-note { margin: 0; font-size: 12.5px; line-height: 1.55; color: var(--muted); }

.podwave-root .caption-resize {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 18px;
  height: 18px;
  cursor: nwse-resize;
  touch-action: none;
  opacity: 0.65;
  background:
    linear-gradient(135deg, transparent 46%, var(--muted) 46%, var(--muted) 54%, transparent 54%) no-repeat,
    linear-gradient(135deg, transparent 68%, var(--muted) 68%, var(--muted) 74%, transparent 74%) no-repeat;
}
.podwave-root .caption-resize:hover { opacity: 1; }

.podwave-root .drop-hint {
  position: absolute;
  inset: 10px;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  justify-content: center;
  border: 2px dashed var(--accent);
  border-radius: 10px;
  background: var(--surface);
  opacity: 0.94;
  color: var(--accent);
  font-size: 16px;
  font-weight: 600;
  pointer-events: none;
  text-align: center;
}
.podwave-root .drop-hint span:last-child { font-size: 13px; color: var(--muted); font-weight: 400; }

/* ---------- \u8BBE\u7F6E\u9875\uFF08Studio Deck \u5361\u7247\u4F53\u7CFB + \u5916\u89C2\u4E09\u6001\u9884\u89C8\uFF09 ---------- */

.podwave-root .podwave-settings { height: auto; overflow: visible; padding: 0; color: var(--text); font-size: 14px; max-width: 820px; }
.podwave-root .podwave-settings .settings-head { margin-bottom: 16px; }
.podwave-root .podwave-settings .settings-head h1 { margin: 0 0 4px; font-size: 18px; font-weight: 700; color: var(--text); }
.podwave-root .podwave-settings .settings-head p { margin: 0; font-size: 13px; color: var(--dim); }

.podwave-root .podwave-settings .settings-stale {
  margin: 0 0 14px;
  padding: 11px 14px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: var(--accent-soft);
  color: var(--text);
  font-size: 13px;
  line-height: 1.6;
}
.podwave-root .podwave-settings .settings-message {
  margin: 0 0 12px;
  padding: 8px 12px;
  border-radius: 6px;
  background: var(--ok-soft);
  color: var(--ok);
  font-size: 13px;
  font-weight: 500;
}

.podwave-root .podwave-settings .settings-card {
  margin-top: 14px;
  padding: 18px 20px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--bevel);
}
.podwave-root .podwave-settings .settings-card:first-of-type { margin-top: 0; }
.podwave-root .podwave-settings .settings-card h2 { margin: 0 0 4px; font-size: 15.5px; font-weight: 700; color: var(--text); }
.podwave-root .podwave-settings .settings-hint { margin: 0 0 14px; font-size: 13px; color: var(--dim); }

/* \u5916\u89C2\u6A21\u5F0F\u9884\u89C8\u5361\u7247 */
.podwave-root .podwave-settings .theme-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.podwave-root .podwave-settings .theme-card {
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--bg);
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.14s, background 0.14s;
}

.podwave-root .podwave-settings .theme-card:hover { border-color: var(--line-strong); }
.podwave-root .podwave-settings .theme-card.is-active {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
}

.podwave-root .podwave-settings .theme-swatch {
  height: 54px;
  border-radius: 5px;
  border: 1px solid var(--line);
  overflow: hidden;
  display: grid;
  grid-template-columns: 32% 68%;
}
.podwave-root .podwave-settings .theme-swatch.sw-sys { grid-template-columns: 1fr 1fr; }
.podwave-root .podwave-settings .sw-light-l { background: #EAE8E2; border-right: 1px solid #D5D2C9; }
.podwave-root .podwave-settings .sw-light-r { background: #FCFBF9; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
.podwave-root .podwave-settings .sw-dark-l { background: #17191D; border-right: 1px solid #2C3039; }
.podwave-root .podwave-settings .sw-dark-r { background: #1C1E23; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
.podwave-root .podwave-settings .sw-bar { height: 7px; border-radius: 2px; }
.podwave-root .podwave-settings .sw-bar.is-a { background: #D64526; width: 46%; }
.podwave-root .podwave-settings .sw-bar.is-b { background: #C9C5B9; width: 82%; }
.podwave-root .podwave-settings .sw-bar.is-c { background: #DEDBD2; width: 60%; }
.podwave-root .podwave-settings .sw-bar.is-a-dark { background: #F05E3D; width: 46%; }
.podwave-root .podwave-settings .sw-bar.is-b-dark { background: #404654; width: 82%; }
.podwave-root .podwave-settings .sw-bar.is-c-dark { background: #2C3039; width: 60%; }
.podwave-root .podwave-settings .theme-card-txt strong { display: block; font-size: 14px; font-weight: 600; color: var(--text); }
.podwave-root .podwave-settings .theme-card-txt span { display: block; font-size: 12px; color: var(--dim); margin-top: 2px; }

.podwave-root .podwave-settings .card-head {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
}
.podwave-root .podwave-settings .card-head h2 { margin: 0; }
.podwave-root .podwave-settings .card-head:hover h2 { color: var(--accent); }
.podwave-root .podwave-settings .card-badge { margin-left: auto; color: var(--dim); font-size: 12px; }
.podwave-root .podwave-settings .card-caret { color: var(--dim); font-size: 12px; line-height: 1; transition: transform 0.15s ease; }
.podwave-root .podwave-settings .collapsible.is-open .card-caret { transform: rotate(180deg); }

.podwave-root .podwave-settings .setup-warning { color: var(--accent); font-size: 13px; }
.podwave-root .podwave-settings .settings-empty { margin: 4px 0 0; font-size: 13px; color: var(--dim); }
.podwave-root .podwave-settings .history-list { list-style: none; margin: 4px 0 0; padding: 0; }
.podwave-root .podwave-settings .history-row { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 9px 0; border-top: 1px solid var(--line-soft); }
.podwave-root .podwave-settings .history-row:first-child { border-top: 0; padding-top: 2px; }
.podwave-root .podwave-settings .history-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.podwave-root .podwave-settings .history-title { font-size: 13.5px; color: var(--text); }
.podwave-root .podwave-settings .history-meta { font-size: 12px; color: var(--dim); }
.podwave-root .podwave-settings .history-date { font-family: var(--font-mono); font-size: 12px; white-space: nowrap; color: var(--dim); }

.podwave-root .podwave-settings .model-path { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px; padding: 10px 12px; margin: 0 0 12px; border-radius: 6px; background: var(--bg); border: 1px solid var(--line); }
.podwave-root .podwave-settings .model-path-text { font-family: var(--font-mono); font-size: 12.5px; line-height: 1.5; word-break: break-all; }
.podwave-root .podwave-settings .model-path-size { font-size: 12px; white-space: nowrap; color: var(--dim); }
.podwave-root .podwave-settings .model-list { list-style: none; margin: 12px 0 0; padding: 0; }
.podwave-root .podwave-settings .model-row { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 9px 0; border-top: 1px solid var(--line-soft); }
.podwave-root .podwave-settings .model-row:first-child { border-top: 0; }
.podwave-root .podwave-settings .model-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.podwave-root .podwave-settings .model-name { font-size: 13px; font-family: var(--font-mono); }
.podwave-root .podwave-settings .model-meta { font-size: 12px; color: var(--dim); }
.podwave-root .podwave-settings .model-remove { flex: 0 0 auto; }

.podwave-root .podwave-settings .settings-fields { display: flex; flex-direction: column; gap: 10px; }
.podwave-root .podwave-settings .field-row { display: flex; align-items: center; gap: 12px; min-width: 0; }
.podwave-root .podwave-settings .field-row > span:first-child { flex: 0 0 118px; font-size: 13px; color: var(--muted); }
.podwave-root .podwave-settings .field-row select,
.podwave-root .podwave-settings .field-row input[type="text"],
.podwave-root .podwave-settings .field-row input[type="password"],
.podwave-root .podwave-settings .field-row input[type="number"],
.podwave-root .podwave-settings .field-row input:not([type]) {
  min-width: 0;
  flex: 1 1 auto;
  max-width: 340px;
  height: 34px;
  padding: 0 10px;
  color: var(--text);
  background: var(--bg);
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  font-size: 13.5px;
  outline: none;
}
.podwave-root .podwave-settings .field-row input[type="range"] {
  flex: 1 1 auto;
  max-width: 320px;
  accent-color: var(--accent);
}
.podwave-root .podwave-settings .field-row select:focus,
.podwave-root .podwave-settings .field-row input:focus { border-color: var(--accent); }
.podwave-root .podwave-settings .field-row select option { color: var(--text); background: var(--surface); }

.podwave-root .podwave-settings .settings-status { flex: none; font-family: var(--font-mono); font-size: 12px; color: var(--dim); font-variant-numeric: tabular-nums; }
.podwave-root .podwave-settings .settings-status.is-warn { color: var(--danger); }
.podwave-root .podwave-settings .settings-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.podwave-root .podwave-settings .settings-btn {
  height: 32px;
  padding: 0 14px;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  color: var(--text);
  background: var(--surface-2);
  font-size: 13px;
  font-weight: 500;
}
.podwave-root .podwave-settings .settings-btn:hover:not(:disabled) { border-color: var(--accent); }
.podwave-root .podwave-settings .settings-btn:disabled { opacity: 0.45; cursor: default; }
.podwave-root .podwave-settings .settings-btn.ghost { background: var(--bg); }
.podwave-root .podwave-settings .settings-btn.is-mini { height: 28px; padding: 0 10px; font-size: 12px; flex: none; }
.podwave-root .podwave-settings .check-row { display: flex; align-items: center; gap: 9px; font-size: 13.5px; color: var(--text); cursor: pointer; }
.podwave-root .podwave-settings .check-row input { width: 15px; height: 15px; accent-color: var(--accent); }

.podwave-root .podwave-settings .preset-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
@media (max-width: 680px) {
  .podwave-root .podwave-settings .preset-grid,
  .podwave-root .podwave-settings .theme-cards { grid-template-columns: 1fr; }
}

.podwave-root .podwave-settings .preset-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 13px 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--bg);
  color: var(--text);
  text-align: left;
  transition: border-color 0.14s, background 0.14s;
}
.podwave-root .podwave-settings .preset-card:hover:not(:disabled) { border-color: var(--line-strong); background: var(--surface-2); }
.podwave-root .podwave-settings .preset-card.is-active { border-color: var(--accent); background: var(--accent-soft); }
.podwave-root .podwave-settings .preset-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.podwave-root .podwave-settings .preset-title { font-size: 14px; font-weight: 600; }
.podwave-root .podwave-settings .preset-tag { padding: 1px 7px; border-radius: 4px; font-size: 12px; color: var(--muted); background: var(--surface-2); border: 1px solid var(--line); }
.podwave-root .podwave-settings .preset-tag.is-active { color: var(--accent-ink); background: var(--accent); border-color: var(--accent); font-weight: 600; }
.podwave-root .podwave-settings .preset-desc { margin: 0; font-size: 12.5px; line-height: 1.5; color: var(--muted); }
.podwave-root .podwave-settings .preset-summary { display: flex; flex-wrap: wrap; gap: 8px; font-size: 12.5px; color: var(--dim); }

.podwave-root .podwave-settings .advanced-body { display: flex; flex-direction: column; gap: 18px; margin-top: 16px; }
.podwave-root .podwave-settings .adv-group { padding-top: 14px; border-top: 1px solid var(--line-soft); }
.podwave-root .podwave-settings .adv-group:first-child { padding-top: 0; border-top: 0; }
.podwave-root .podwave-settings .adv-group h3 { margin: 0 0 10px; font-size: 13.5px; font-weight: 700; color: var(--text); }

.podwave-root .setup-platform { margin: 2px 0 12px; font-size: 12.5px; color: var(--muted); }
.podwave-root .setup-components { list-style: none; margin: 0 0 14px; padding: 0; display: flex; flex-direction: column; gap: 7px; }
.podwave-root .setup-component { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--muted); }
.podwave-root .setup-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--danger); flex: none; }
.podwave-root .setup-component.ready .setup-dot { background: var(--ok); }
.podwave-root .setup-component-label { color: var(--text); min-width: 148px; }
.podwave-root .setup-component-detail { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.podwave-root .setup-component-size { flex: none; font-family: var(--font-mono); font-size: 12px; }
.podwave-root .setup-job { margin-top: 14px; }
.podwave-root .setup-job-line { display: flex; justify-content: space-between; font-size: 12.5px; color: var(--muted); margin-bottom: 6px; }
.podwave-root .setup-progress { height: 4px; background: var(--line); border-radius: 2px; overflow: hidden; }
.podwave-root .setup-progress span { display: block; height: 100%; background: var(--accent); transition: width 0.3s; }

/* ---------- \u5BB9\u5668\u67E5\u8BE2 & \u54CD\u5E94\u5F0F ---------- */

@container (max-width: 1120px) {
  .podwave-root .volume { width: 56px; }
}

@container (max-width: 980px) {
  .podwave-root .volume { display: none; }
  .podwave-root .player { padding: 0 14px 8px; }
  .podwave-root .player-body { gap: 10px; }
  .podwave-root .continue-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .podwave-root .shell { grid-template-columns: 210px minmax(0, 1fr); }
  .podwave-root .main { padding: 18px 18px 38px; }
  .podwave-root .suggest-grid { grid-template-columns: 1fr; }
}

@container (max-width: 900px) {
  .podwave-root .episode-view { flex-direction: column; align-items: stretch; gap: 18px; }
  .podwave-root .episode-left { flex: none; width: 100%; max-width: 360px; }
  .podwave-root .episode-split { display: none; }
  .podwave-root .episode-right { flex: none; width: 100%; }
  .podwave-root .transcript-panel.inline { width: 100%; height: 420px; min-height: 0; }
}

@container (max-width: 820px) {
  .podwave-root .shell { grid-template-columns: minmax(0, 1fr); }
  .podwave-root .sidebar { display: none; }
  .podwave-root .main { min-width: 0; }
  .podwave-root .player-right .sleep-wrap { display: none; }
  .podwave-root .tools .search input { width: 130px; }
  .podwave-root .list-head, .podwave-root .row { grid-template-columns: 28px minmax(0, 1fr) 76px 22px; }
  .podwave-root .row-progress, .podwave-root .list-head .col-progress { display: none; }
}

@container (max-width: 680px) {
  .podwave-root .player-right .time { display: none; }
  .podwave-root .skip-btn { display: none; }
  .podwave-root .podwave-settings .preset-grid,
  .podwave-root .podwave-settings .theme-cards { grid-template-columns: 1fr; }
}

@container (max-width: 540px) {
  .podwave-root .player-right .rate-wrap { display: none; }
}

@media (max-width: 980px) {
  .podwave-root .continue-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .podwave-root .shell { grid-template-columns: 210px minmax(0, 1fr); }
  .podwave-root .main { padding: 18px 18px 38px; }
  .podwave-root .suggest-grid { grid-template-columns: 1fr; }
}

@media (max-width: 760px) {
  .podwave-root .shell { grid-template-columns: 1fr; }
  .podwave-root .sidebar { display: none; }
  .podwave-root .tools .search input { width: 120px; }
  .podwave-root .list-head, .podwave-root .row { grid-template-columns: 28px minmax(0, 1fr) 76px 22px; }
  .podwave-root .row-progress, .podwave-root .list-head .col-progress { display: none; }
  .podwave-root .player-right .sleep-wrap,
  .podwave-root .player-right .volume { display: none; }
}
`;var t=nt(require("react"),1);var E=nt(require("react"),1);function ae({name:r,size:i=18}){let s={width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"};switch(r){case"play":return E.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},E.default.createElement("path",{d:"M8 5.5c0-.8.9-1.3 1.6-.9l9 5.9c.6.4.6 1.4 0 1.8l-9 5.9c-.7.4-1.6-.1-1.6-.9V5.5Z"}));case"pause":return E.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},E.default.createElement("rect",{x:"7",y:"5",width:"3.4",height:"14",rx:"1"}),E.default.createElement("rect",{x:"13.6",y:"5",width:"3.4",height:"14",rx:"1"}));case"prev":return E.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},E.default.createElement("path",{d:"M7 5.5a1 1 0 0 1 2 0v13a1 1 0 0 1-2 0v-13Z"}),E.default.createElement("path",{d:"M18.4 6c.6-.4 1.6.1 1.6.9v10.2c0 .8-1 1.3-1.6.9l-7.6-5.1a1.1 1.1 0 0 1 0-1.8L18.4 6Z"}));case"next":return E.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},E.default.createElement("path",{d:"M17 5.5a1 1 0 0 0-2 0v13a1 1 0 0 0 2 0v-13Z"}),E.default.createElement("path",{d:"M5.6 6c-.6-.4-1.6.1-1.6.9v10.2c0 .8 1 1.3 1.6.9l7.6-5.1a1.1 1.1 0 0 0 0-1.8L5.6 6Z"}));case"plus":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M12 5v14M5 12h14"}));case"search":return E.default.createElement("svg",{...s},E.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"6"}),E.default.createElement("path",{d:"m15 15 4 4"}));case"folder":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}));case"volume":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),E.default.createElement("path",{d:"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"}));case"mute":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),E.default.createElement("path",{d:"m16 9.5 5 5M21 9.5l-5 5"}));case"tasks":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h12M8 18h12"}));case"check":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"m5 12.5 4.5 4.5L19 7"}));case"wave":return E.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},E.default.createElement("rect",{x:"4",y:"10",width:"2",height:"4",rx:"1"}),E.default.createElement("rect",{x:"8",y:"7",width:"2",height:"10",rx:"1"}),E.default.createElement("rect",{x:"12",y:"4",width:"2",height:"16",rx:"1"}),E.default.createElement("rect",{x:"16",y:"8",width:"2",height:"8",rx:"1"}),E.default.createElement("rect",{x:"20",y:"11",width:"2",height:"2",rx:"1"}));case"chevron-left":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"m14.5 6-6 6 6 6"}));case"chevron-right":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"m9.5 6 6 6-6 6"}));case"close":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));case"sun":return E.default.createElement("svg",{...s},E.default.createElement("circle",{cx:"12",cy:"12",r:"4"}),E.default.createElement("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"}));case"moon":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"}));case"monitor":return E.default.createElement("svg",{...s},E.default.createElement("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),E.default.createElement("path",{d:"M8 20h8M12 16v4"}));case"folder-plus":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}),E.default.createElement("path",{d:"M12 10.5v4.5M9.75 12.75h4.5"}));case"refresh":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M20 11a8 8 0 0 0-14.5-4.5M4 4v3.5h3.5"}),E.default.createElement("path",{d:"M4 13a8 8 0 0 0 14.5 4.5M20 20v-3.5h-3.5"}));case"trash":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M4 7h16M9.5 4h5M10 11v6M14 11v6"}),E.default.createElement("path",{d:"M6.5 7l.8 11.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7"}));case"edit":return E.default.createElement("svg",{...s},E.default.createElement("path",{d:"M12 20h9"}),E.default.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"}));default:return null}}var ua=nt(require("react"),1);function Je(r){if(!Number.isFinite(r)||r<0)return"0:00";let i=Math.floor(r),s=Math.floor(i/3600),p=Math.floor(i%3600/60),u=i%60;return s>0?`${s}:${String(p).padStart(2,"0")}:${String(u).padStart(2,"0")}`:`${p}:${String(u).padStart(2,"0")}`}function Nn(r){if(!r)return"\u2014";let i=Math.floor(r/3600),s=Math.round(r%3600/60);return i>0?`${i} \u5C0F\u65F6 ${s} \u5206`:`${Math.max(1,s)} \u5206\u949F`}function Yo(r){if(!r)return"";let i=new Date(r),s=Date.now()-r;return s<60*1e3?"\u521A\u521A":s<3600*1e3?`${Math.floor(s/6e4)} \u5206\u949F\u524D`:s<1440*60*1e3?`${Math.floor(s/36e5)} \u5C0F\u65F6\u524D`:s<10080*60*1e3?`${Math.floor(s/864e5)} \u5929\u524D`:`${i.getMonth()+1} \u6708 ${i.getDate()} \u65E5`}function ar(r){let s=String(r||"").trim().match(/[A-Za-z\u3400-\u9fff]/);return s?s[0].toUpperCase():"\u266B"}function Zo(r){let i=String(r).split("/").filter(Boolean);return i.length<=2?`/${i.join("/")}`:`${i.slice(-2).join("/")}`}var ws="/podwave/api";function Go({item:r,size:i=44,className:s=""}){let p={width:i,height:i};if(r&&r.hasCover){let u=r.coverAt?`?v=${r.coverAt}`:"";return ua.default.createElement("img",{className:`cover ${s}`,style:p,src:`${ws}/episodes/${r.id}/cover${u}`,alt:"",loading:"lazy",draggable:!1})}return ua.default.createElement("div",{className:`cover cover-fallback ${s}`,style:p,"aria-hidden":!0},ar(r&&r.title))}var N=nt(require("react"),1);var rr="/podwave/api";async function bs(r){let i=await fetch(r),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return s}async function xs(r,i){let s=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i??{})}),p=await s.json().catch(()=>({}));if(!s.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return p}var ys=r=>["~/Downloads","~/Desktop","~/Documents"].includes(String(r||"").replace(/\/+$/,""));function va({folders:r=[],folderNames:i={},items:s=[],onSubmit:p,onPick:u,onRemoveFolder:v,onRescan:w,onDropFiles:$,onClose:x}){let S=(0,N.useRef)(null),M=(0,N.useRef)(null),O=(0,N.useRef)(x);O.current=x;let[L,T]=(0,N.useState)(""),[y,I]=(0,N.useState)(!1),[B,G]=(0,N.useState)(!1),[ue,J]=(0,N.useState)(!1),[ie,Ee]=(0,N.useState)(""),[Le,Pe]=(0,N.useState)(!1),[He,be]=(0,N.useState)(""),[le,fe]=(0,N.useState)([]),[he,Oe]=(0,N.useState)([]),[ee,de]=(0,N.useState)(!0),[z,F]=(0,N.useState)(null),[K,xe]=(0,N.useState)(!1),Se=(0,N.useMemo)(()=>{let h=new Map;for(let Y of s)Y?.root&&h.set(Y.root,(h.get(Y.root)||0)+1);return h},[s]),Ne=(0,N.useCallback)(async()=>{de(!0);try{let h=await bs(`${rr}/folders/suggestions`);fe(Array.isArray(h?.suggestions)?h.suggestions:[]),Oe(Array.isArray(h?.folders)?h.folders:[])}catch{fe([])}finally{de(!1)}},[]);(0,N.useEffect)(()=>{Ne()},[Ne,r.length,i]),(0,N.useEffect)(()=>{let h=S.current;if(!h)return;h.open||h.showModal?.();let Y=()=>{h.returnValue="",O.current?.()};h.addEventListener("close",Y);let we=null;if(!("closedBy"in HTMLDialogElement.prototype)){let me=$e=>{let P=h.getBoundingClientRect();return $e.clientX<P.left||$e.clientX>P.right||$e.clientY<P.top||$e.clientY>P.bottom},Me=!1,V=$e=>{Me=me($e)},Ge=$e=>{Me&&me($e)&&h.close()};h.addEventListener("pointerdown",V),h.addEventListener("pointerup",Ge),we=()=>{h.removeEventListener("pointerdown",V),h.removeEventListener("pointerup",Ge)}}return()=>{h.removeEventListener("close",Y),we?.(),h.open&&h.close()}},[]),(0,N.useEffect)(()=>{let h=L.trim();if(!h){F(null),xe(!1);return}let Y=!1;xe(!0);let we=window.setTimeout(async()=>{try{let me=await xs(`${rr}/folders/preview`,{path:h});Y||F(me)}catch(me){Y||F({ok:!1,error:me.message})}finally{Y||xe(!1)}},250);return()=>{Y=!0,window.clearTimeout(we)}},[L]);let je=()=>{let h=S.current;h?.open?h.close():x?.()},Xe=async()=>{if(!B){G(!0),be("");try{let h=await u();if(h?.canceled)return;if(h?.error)throw new Error(h.error);h?.path&&(await p(h.path),await Ne())}catch(h){be(h.message)}finally{G(!1)}}},ve=async h=>{if(!ie){be(""),Ee(h.path);try{if(h.alreadyAdded)await v?.(h.path,{skipConfirm:!0});else{if(h.overlap)throw new Error(`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${h.overlap}`);await p(h.path)}await Ne()}catch(Y){be(Y.message)}finally{Ee("")}}},pt=async h=>{h.preventDefault();let Y=L.trim();if(!(!Y||y)){I(!0),be("");try{await p(Y),T(""),F(null),await Ne()}catch(we){be(we.message)}finally{I(!1)}}},U=async()=>{if(!(!w||ue)){J(!0);try{await w(),await Ne()}catch(h){be(h.message)}finally{J(!1)}}},te=async h=>{if(h.preventDefault(),h.stopPropagation(),Pe(!1),!!$)try{await $(h.dataTransfer),await Ne()}catch(Y){be(Y.message)}},et=he.length?he:r.map(h=>({path:h,displayPath:h,name:i[h]||Zo(h),count:Se.get(h)||0}));return N.default.createElement("dialog",{ref:S,className:"folder-dialog",closedby:"any","aria-labelledby":"pw-folder-dialog-title"},N.default.createElement("div",{className:"dlg-head"},N.default.createElement("div",{className:"dlg-head-title"},N.default.createElement("span",{className:"dlg-head-dot","aria-hidden":"true"}),N.default.createElement("h1",{id:"pw-folder-dialog-title"},"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u64AD\u5BA2\u6587\u4EF6\u5939")),N.default.createElement("button",{type:"button",className:"dlg-close",onClick:je,"aria-label":"\u5173\u95ED\u5F39\u7A97",title:"\u5173\u95ED (Esc)"},N.default.createElement(ae,{name:"close",size:16}))),N.default.createElement("div",{className:"dlg-body"},N.default.createElement("div",{className:`drop-zone ${Le?"is-over":""}`,onDragOver:h=>{[...h.dataTransfer?.types||[]].includes("Files")&&(h.preventDefault(),h.stopPropagation(),Le||Pe(!0))},onDragLeave:h=>{h.currentTarget.contains(h.relatedTarget)||Pe(!1)},onDrop:te},N.default.createElement("div",{className:"drop-left"},N.default.createElement("div",{className:"drop-icon","aria-hidden":"true"},N.default.createElement(ae,{name:"folder-plus",size:22})),N.default.createElement("div",null,N.default.createElement("strong",null,Le?"\u677E\u5F00\u4EE5\u6DFB\u52A0\u76EE\u5F55\u6216\u97F3\u9891":"\u4ECE\u7CFB\u7EDF\u9009\u62E9\u5668\u6D4F\u89C8\u6587\u4EF6\u5939"),N.default.createElement("span",null,"\u6216\u76F4\u63A5\u628A\u672C\u5730\u6587\u4EF6\u5939 / \u97F3\u9891\u62D6\u5230\u8FD9\u91CC\uFF0C\u81EA\u52A8\u76D1\u6D4B\u65B0\u589E\u5355\u96C6"))),N.default.createElement("button",{type:"button",className:"btn primary",onClick:Xe,disabled:B,autoFocus:!0},B?"\u6253\u5F00\u4E2D\u2026":"\u9009\u62E9\u6587\u4EF6\u5939")),N.default.createElement("div",null,N.default.createElement("div",{className:"dlg-sec-head"},N.default.createElement("span",{className:"dlg-sec-label"},"\u672C\u673A\u5E38\u7528\u76EE\u5F55\uFF08\u70B9\u51FB\u4E00\u952E\u6302\u8F7D / \u53D6\u6D88\uFF09"),ee?N.default.createElement("span",{className:"dlg-sec-meta"},"\u63A2\u6D4B\u4E2D\u2026"):null),le.length?N.default.createElement("div",{className:"suggest-grid"},le.map(h=>{let we=ie===h.path?"\u5904\u7406\u4E2D\u2026":h.alreadyAdded?`\u5DF2\u6302\u8F7D${h.audioCount?` \xB7 ${h.audioCount}${h.truncated?"+":""}`:""}`:h.overlap?"\u8DEF\u5F84\u91CD\u53E0":h.audioCount>0?`\u53D1\u73B0 ${h.audioCount}${h.truncated?"+":""} \u97F3\u9891`:"\u70B9\u51FB\u6302\u8F7D";return N.default.createElement("button",{key:h.path,type:"button",className:`suggest-item ${h.alreadyAdded?"is-added":""} ${h.overlap?"is-overlap":""}`,disabled:!!ie||!!h.overlap,onClick:()=>ve(h),title:h.overlap?`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${h.overlap}`:h.path},N.default.createElement("span",{className:"suggest-info"},N.default.createElement("span",{className:"suggest-name"},h.label),N.default.createElement("span",{className:"suggest-path"},h.displayPath)),N.default.createElement("span",{className:"suggest-badge"},we))})):ee?null:N.default.createElement("p",{className:"dlg-muted"},"\u672A\u63A2\u6D4B\u5230\u5E38\u89C1\u672C\u5730\u76EE\u5F55\uFF0C\u8BF7\u4F7F\u7528\u4E0A\u65B9\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u6216\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u8DEF\u5F84\u3002")),et.length>0?N.default.createElement("div",null,N.default.createElement("div",{className:"dlg-sec-head"},N.default.createElement("span",{className:"dlg-sec-label"},"\u5DF2\u6302\u8F7D\u76EE\u5F55\uFF08",et.length,"\uFF09"),w?N.default.createElement("button",{type:"button",className:"dlg-rescan-btn",onClick:U,disabled:ue},N.default.createElement(ae,{name:"refresh",size:13}),N.default.createElement("span",null,ue?"\u626B\u63CF\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF\u5168\u90E8")):null),N.default.createElement("ul",{className:"mounted-list"},et.map(h=>N.default.createElement("li",{key:h.path,className:"mounted-row",title:h.path},N.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),N.default.createElement("span",{className:"mounted-info"},N.default.createElement("span",{className:"mounted-name"},h.name),N.default.createElement("span",{className:"mounted-path"},h.displayPath)),N.default.createElement("span",{className:"mounted-count"},h.count," \u96C6"),N.default.createElement("button",{type:"button",className:"mounted-del",onClick:async()=>{await v?.(h.path),await Ne()},title:"\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8BE5\u6587\u4EF6\u5939\uFF08\u4E0D\u5220\u9664\u672C\u5730\u6587\u4EF6\uFF09"},"\u79FB\u9664"))))):null,N.default.createElement("form",{onSubmit:pt},N.default.createElement("div",{className:"dlg-sec-head"},N.default.createElement("span",{className:"dlg-sec-label"},"\u624B\u52A8\u8DEF\u5F84\u6302\u8F7D\u4E0E\u5B9E\u65F6\u68C0\u6D4B")),N.default.createElement("div",{className:"path-row"},N.default.createElement("input",{ref:M,value:L,onChange:h=>{T(h.target.value),be("")},placeholder:"\u8F93\u5165\u6216\u7C98\u8D34\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4F8B\u5982 ~/Music/Podcasts",spellCheck:!1,"aria-label":"\u6587\u4EF6\u5939\u8DEF\u5F84"}),N.default.createElement("button",{type:"submit",className:"btn primary",disabled:y||!L.trim()||z&&z.ok===!1},y?"\u6302\u8F7D\u4E2D\u2026":"\u6302\u8F7D\u76EE\u5F55")),K&&L.trim()?N.default.createElement("div",{className:"preview-strip is-pending"},"\u6B63\u5728\u68C0\u67E5\u76EE\u5F55\u8DEF\u5F84\u4E0E\u97F3\u9891\u6570\u91CF\u2026"):z&&L.trim()?z.ok?N.default.createElement("div",{className:"preview-strip is-ok"},N.default.createElement("span",null,z.alreadyAdded?`\u8BE5\u76EE\u5F55\u5DF2\u5728\u5A92\u4F53\u5E93\u4E2D\uFF1A${z.displayPath}\uFF08\u7EA6 ${z.audioCount}${z.truncated?"+":""} \u4E2A\u97F3\u9891\uFF09`:`\u76EE\u5F55\u6709\u6548\uFF1A\u68C0\u6D4B\u5230 ${z.audioCount}${z.truncated?"+":""} \u4E2A\u97F3\u9891\u6587\u4EF6\uFF0C\u53EF\u76F4\u63A5\u6302\u8F7D`),N.default.createElement("span",{className:"preview-code"},"READY")):N.default.createElement("div",{className:"preview-strip is-err"},N.default.createElement("span",null,z.error||"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u76EE\u5F55"),N.default.createElement("span",{className:"preview-code"},"ERR")):null,z?.ok&&ys(z.displayPath)?N.default.createElement("p",{className:"dlg-muted",style:{marginTop:6}},"\u63D0\u793A\uFF1A\u6302\u8F7D\u300C\u4E0B\u8F7D / \u684C\u9762 / \u6587\u7A3F\u300D\u6839\u76EE\u5F55\u4F1A\u5728\u65E5\u5E38\u4FDD\u5B58\u6587\u4EF6\u65F6\u89E6\u53D1\u626B\u63CF\uFF0C\u66F4\u63A8\u8350\u4E13\u95E8\u5EFA\u4E00\u4E2A\u64AD\u5BA2\u5B50\u6587\u4EF6\u5939\u3002"):null),He?N.default.createElement("div",{className:"dialog-error"},He):null),N.default.createElement("div",{className:"dlg-foot"},N.default.createElement("span",null,"Podwave \u4EC5\u8BFB\u53D6\u97F3\u9891\u5143\u6570\u636E\uFF0C\u7EDD\u4E0D\u79FB\u52A8\u3001\u6539\u540D\u6216\u4E0A\u4F20\u539F\u59CB\u6587\u4EF6"),N.default.createElement("button",{type:"button",className:"btn ghost",onClick:je},"\u5B8C\u6210")))}var k=nt(require("react"),1);var Ke=nt(require("react"),1);function lo({trigger:r,title:i,align:s="end",placement:p="down",className:u="",buttonClassName:v="",disabled:w=!1,children:$}){let[x,S]=(0,Ke.useState)(!1),M=(0,Ke.useRef)(null);(0,Ke.useEffect)(()=>{if(!x)return;let L=y=>{M.current?.contains(y.target)||S(!1)},T=y=>{y.key==="Escape"&&S(!1)};return document.addEventListener("pointerdown",L),document.addEventListener("keydown",T),()=>{document.removeEventListener("pointerdown",L),document.removeEventListener("keydown",T)}},[x]),(0,Ke.useEffect)(()=>{w&&x&&S(!1)},[w,x]);let O=["pop-panel",s==="start"?"is-start":"",p==="up"?"is-up":""].filter(Boolean).join(" ");return Ke.default.createElement("span",{className:`pop-wrap ${u}`,ref:M},Ke.default.createElement("button",{type:"button",className:v||"pop-btn",onClick:()=>S(L=>!L),title:i,disabled:w,"aria-haspopup":"menu","aria-expanded":x},r),x?Ke.default.createElement("span",{className:O,role:"menu"},$({close:()=>S(!1)})):null)}function dt({children:r,hint:i,checked:s=!1,danger:p=!1,disabled:u=!1,onSelect:v}){let w=["pop-item",s?"is-on":"",p?"is-danger":""].filter(Boolean).join(" ");return Ke.default.createElement("button",{type:"button",className:w,role:s?"menuitemcheckbox":"menuitem","aria-checked":s||void 0,disabled:u,onClick:v},Ke.default.createElement("span",null,r),i?Ke.default.createElement("span",{className:"pop-hint"},i):null)}function ma({children:r,hint:i,href:s,onSelect:p}){return Ke.default.createElement("a",{className:"pop-item",role:"menuitem",href:s,download:!0,onClick:p},Ke.default.createElement("span",null,r),i?Ke.default.createElement("span",{className:"pop-hint"},i):null)}var $n=nt(require("react"),1);function ga({value:r,onChange:i,compact:s=!1}){let p=Number.isFinite(Number(r))?Number(r):15;return $n.default.createElement("label",{className:`sub-size ${s?"compact":""}`,title:"\u8C03\u6574\u5B57\u5E55\u5B57\u53F7\uFF08\u9762\u677F\u548C\u60AC\u6D6E\u5B57\u5E55\u5171\u7528\uFF09"},$n.default.createElement("span",{className:"sub-size-label"},"\u5B57\u53F7"),$n.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:p,"aria-label":"\u5B57\u5E55\u5B57\u53F7",onChange:u=>i(Number(u.target.value))}),$n.default.createElement("span",{className:"sub-size-value"},p))}function sr(r,i=[]){if(r==null||r==="")return null;if(typeof r=="number"&&Number.isFinite(r)){let v=Math.max(0,Math.floor(r)),w=Array.isArray(i)?i[v]||i.find(x=>x&&x.id===v):null,$=w&&typeof w=="object"&&w.label?w.label:`\u8BF4\u8BDD\u4EBA ${v+1}`;return{index:v,label:$}}let s=String(r).trim();if(!s)return null;if(Array.isArray(i)){let v=i.findIndex(w=>w&&typeof w=="object"&&(String(w.id)===s||String(w.raw)===s));if(v>=0){let w=i[v];return{index:Number.isFinite(Number(w.id))?Number(w.id):v,label:w.label||`\u8BF4\u8BDD\u4EBA ${v+1}`}}}let p=/^S0*(\d+)$/i.exec(s);if(p){let v=Math.max(1,Number(p[1]));return{index:v-1,label:`\u8BF4\u8BDD\u4EBA ${v}`}}if(/^\d+$/.test(s)){let v=Number(s);return{index:v,label:`\u8BF4\u8BDD\u4EBA ${v+1}`}}let u=Array.isArray(i)?i.indexOf(s):-1;return{index:u>=0?u:Math.abs(s.charCodeAt(0))%5,label:s}}function ir(r){let i=String(r||"");return i?i.replace(/<\s*br\s*\/?>/gi,`
`).replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi,`
`).replace(/<\s*li[^>]*>/gi,"\u2022 ").replace(/<[^>]+>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&quot;/gi,'"').replace(/&#39;|&#x27;/gi,"'").replace(/\n{3,}/g,`

`).trim():""}var lr="/podwave/api",ks=k.default.memo(function({line:i,index:s,isActive:p,isEditing:u,isLast:v,draft:w,target:$,speakers:x,editRef:S,onSeek:M,onDraftChange:O,onSaveLine:L,onCancelEdit:T,onSplitLine:y,onMergeLine:I,onEditLine:B,onRetranslateLine:G}){let ue=sr(i.speaker,x);return k.default.createElement("div",{"data-seg":s,className:`seg-row ${p?"active":""} ${u?"is-editing":""}`,role:"button",tabIndex:0,title:`\u8DF3\u8F6C\u5230 ${Je(i.start)}`,onClick:()=>M(i.start),onKeyDown:J=>{(J.key==="Enter"||J.key===" ")&&(J.preventDefault(),M(i.start))}},k.default.createElement("span",{className:"seg-time"},Je(i.start)),u?k.default.createElement("span",{className:"seg-edit",onClick:J=>J.stopPropagation()},k.default.createElement("textarea",{ref:S,value:w,rows:Math.min(4,Math.max(2,Math.ceil((w.length||1)/40))),onChange:J=>O(J.target.value),onKeyDown:J=>{J.key==="Enter"&&(J.metaKey||J.ctrlKey)&&L(i.id),J.key==="Escape"&&T()}}),k.default.createElement("span",{className:"seg-edit-actions"},k.default.createElement("button",{className:"seg-tool",onClick:()=>L(i.id)},"\u4FDD\u5B58"),k.default.createElement("button",{className:"seg-tool",onClick:()=>y(i.id,S.current?.selectionStart??Math.floor(w.length/2))},"\u62C6\u5206"),$&&G?k.default.createElement("button",{className:"seg-tool",title:"\u53EA\u91CD\u7FFB\u8FD9\u4E00\u884C\u7684\u8BD1\u6587",onClick:()=>G(i)},"\u91CD\u7FFB"):null,k.default.createElement("button",{className:"seg-tool",onClick:T},"\u53D6\u6D88"))):k.default.createElement(k.default.Fragment,null,ue?k.default.createElement("span",{className:`seg-speaker spk-${ue.index%5}`},ue.label):null,k.default.createElement("span",{className:"seg-text"},i.text,i.translations?.[$]?k.default.createElement("span",{className:"seg-trans"},i.translations[$]):null),k.default.createElement("span",{className:"seg-tools"},k.default.createElement("button",{className:"seg-tool",title:"\u7F16\u8F91\u8FD9\u4E00\u884C",onClick:J=>{J.stopPropagation(),B(i)}},"\u270E"),v?null:k.default.createElement("button",{className:"seg-tool",title:"\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76",onClick:J=>{J.stopPropagation(),I(i.id)}},"\u21E3"))))});function Yn({transcript:r,status:i,progress:s,stage:p,chunks:u,queued:v,elapsed:w,error:$,position:x,onSeek:S,onClose:M,onStart:O,onCancel:L,target:T,job:y,onChangeTarget:I,onTranslate:B,onRetranslate:G=null,onRetranslateLine:ue=null,onOpenSettings:J,inline:ie=!1,editingId:Ee=null,draft:Le="",onDraftChange:Pe,onEditLine:He,onSaveLine:be,onCancelEdit:le,onSplitLine:fe,onMergeLine:he,onValidate:Oe,onResegment:ee,issues:de=[],fontSize:z=15,onFontSize:F=null,width:K=null,height:xe=null,onResize:Se=null}){let Ne=(0,k.useRef)(null),je=(0,k.useRef)(null),Xe=(0,k.useRef)(null),ve=(0,k.useRef)(null),[pt,U]=(0,k.useState)(!1),te=r?.lines?.findIndex(P=>x>=P.start&&x<P.end)??-1;(0,k.useEffect)(()=>{if(te<0||!Ne.current)return;Ne.current.querySelector(`[data-seg="${te}"]`)?.scrollIntoView({block:"nearest"})},[te]);let et=P=>{let q=ve.current;if(!q)return null;let pe=P.clientX-q.startX,Te=P.clientY-q.startY,g=Math.max(320,window.innerWidth-60),W=Math.max(220,window.innerHeight-(ie?160:140));return ie?{width:null,height:Math.round(Math.min(W,Math.max(240,q.height+Te)))}:{width:Math.round(Math.min(g,Math.max(320,q.width-pe))),height:Math.round(Math.min(W,Math.max(200,q.height-Te)))}},h=P=>{if(P.button!==void 0&&P.button!==0)return;let q=Xe.current;if(!q||!Se)return;P.preventDefault();let pe=q.getBoundingClientRect();ve.current={startX:P.clientX,startY:P.clientY,width:pe.width,height:pe.height},P.currentTarget.setPointerCapture?.(P.pointerId)},Y=P=>{if(!ve.current)return;let q=et(P);q&&Se(q.width,q.height,!1)},we=P=>{if(!ve.current)return;let q=et(P);ve.current=null,P.currentTarget.releasePointerCapture?.(P.pointerId),q&&Se(q.width,q.height,!0)},me=i==="queued"||i==="running",Me=y?.status==="running"||y?.status==="queued",V=y?.missing??0,Ge=Me?`\u7FFB\u8BD1\u4E2D${y?.progress?.total?` ${y.progress.done||0}/${y.progress.total}`:""}`:y?.status==="partial"?"\u7EED\u7FFB":y?.status==="error"?"\u91CD\u8BD5\u7FFB\u8BD1":"\u7FFB\u8BD1",$e=async()=>{let q=(r?.lines||[]).map(pe=>{let Te=Je(pe.start),g=T?pe.translations?.[T]:"";return g?`${Te} ${pe.text}
${" ".repeat(Te.length+1)}${g}`:`${Te} ${pe.text}`}).join(`
`);try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(q);else{let pe=document.createElement("textarea");pe.value=q,pe.style.position="fixed",pe.style.opacity="0",document.body.appendChild(pe),pe.select(),document.execCommand("copy"),document.body.removeChild(pe)}U(!0),setTimeout(()=>U(!1),1600)}catch{U(!1)}};return k.default.createElement("section",{ref:Xe,className:`transcript-panel ${ie?"inline":""} ${xe?"is-sized":""}`,style:{"--sub-size":`${z}px`,width:!ie&&K?`${K}px`:void 0,height:xe?`${xe}px`:void 0,maxHeight:xe?"none":void 0}},k.default.createElement("header",{className:"transcript-head"},k.default.createElement("h3",null,"\u5B57\u5E55"),r?k.default.createElement("span",{className:"transcript-meta"},r.language||"\u672A\u77E5\u8BED\u8A00"," \xB7 ",r.lines.length," \u884C",r.speakers?.length?` \xB7 ${r.speakers.length} \u4F4D\u8BF4\u8BDD\u4EBA`:""):null,k.default.createElement("div",{className:"transcript-actions"},k.default.createElement("select",{className:"tr-select",value:T,onChange:P=>I(P.target.value),title:"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F"},k.default.createElement("option",{value:""},"\u4EC5\u539F\u6587"),k.default.createElement("option",{value:"zh"},"\u4E2D\u6587\u53CC\u8BED"),k.default.createElement("option",{value:"en"},"English")),F?k.default.createElement(lo,{className:"tr-fs",trigger:"Aa",title:`\u5B57\u5E55\u5B57\u53F7 ${z}px`,align:"end"},()=>k.default.createElement("span",{className:"pop-fs"},k.default.createElement(ga,{value:z,onChange:F}))):null,r&&T&&B?Me?k.default.createElement("span",{className:"mini-link tr-translate is-busy",title:"\u6B63\u5728\u7FFB\u8BD1\u5B57\u5E55"},Ge):V>0?k.default.createElement("button",{className:"mini-link tr-translate is-primary",onClick:B,title:`\u8FD8\u6709 ${V} \u884C\u6CA1\u6709\u8BD1\u6587\uFF0C\u70B9\u8FD9\u91CC\u7FFB\u8BD1`},Ge):null:null,k.default.createElement(lo,{className:"tr-more",trigger:"\u22EF",title:"\u66F4\u591A"},({close:P})=>k.default.createElement(k.default.Fragment,null,r?k.default.createElement(dt,{hint:"\u67E5\u7A7A\u884C\u4E0E\u65F6\u95F4\u8F74",onSelect:()=>{P(),Oe()}},"\u6821\u9A8C\u5B57\u5E55"):null,r&&ee?k.default.createElement(dt,{hint:"\u788E\u7247\u884C\u62FC\u56DE\u6574\u53E5",onSelect:()=>{P(),ee()}},"\u6574\u7406\u65AD\u53E5"):null,r&&T&&G?k.default.createElement(dt,{hint:"\u6574\u7BC7\u8986\u76D6\u91CD\u7FFB\uFF0C\u4F1A\u95EE\u4E00\u53E5",onSelect:()=>{P(),G()}},"\u91CD\u65B0\u7FFB\u8BD1"):null,J?k.default.createElement(dt,{hint:"\u5728 DSH \u8BBE\u7F6E\u4E2D\u8C03\u6574",onSelect:()=>{P(),J()}},"\u8BBE\u7F6E"):null)),r?k.default.createElement(lo,{className:"tr-export",trigger:"\u5BFC\u51FA",title:"\u5BFC\u51FA\u5B57\u5E55"},({close:P})=>k.default.createElement(k.default.Fragment,null,k.default.createElement(ma,{hint:T?"\u542B\u65F6\u95F4\u8F74\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u8F74\uFF0C\u526A\u8F91\u8F6F\u4EF6\u7528",href:`${lr}/episodes/${r.id}/transcript/export?format=srt&target=${T||"none"}`,onSelect:P},"\u5B57\u5E55\u6587\u4EF6 .srt"),k.default.createElement(ma,{hint:T?"\u542B\u65F6\u95F4\u6233\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u6233\u7684\u6587\u7A3F",href:`${lr}/episodes/${r.id}/transcript/export?format=md&target=${T||"none"}`,onSelect:P},"\u6587\u7A3F .md"),k.default.createElement(dt,{hint:"\u7EAF\u6587\u672C\uFF0C\u8FDE\u8BD1\u6587\u4E00\u8D77",onSelect:$e},pt?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"))):null,M?k.default.createElement("button",{className:"transcript-close",onClick:M,title:"\u6536\u8D77\u5B57\u5E55\u9762\u677F"},"\xD7"):null)),k.default.createElement("div",{className:"transcript-body",ref:Ne},r&&me?k.default.createElement("div",{className:"tr-strip"},k.default.createElement("span",null,i==="queued"?"\u6392\u961F\u4E2D\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":p==="diarizing"?"\u6B63\u5728\u5206\u79BB\u8BF4\u8BDD\u4EBA\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",s?.percent!=null?` ${s.percent}%`:"",p==="translating"&&s?.total?` \xB7 ${s.done||0}/${s.total} \u884C`:u?.total?` \xB7 \u7B2C ${Math.min((u.done||0)+1,u.total)}/${u.total} \u5757`:"",` \xB7 \u5DF2\u51FA ${r.lines.length} \u884C`),L?k.default.createElement("button",{className:"seg-tool",onClick:L},"\u53D6\u6D88"):null):null,r&&de?.length?k.default.createElement("div",{className:"tr-issues"},de.slice(0,5).map(P=>k.default.createElement("div",{key:P},"\xB7 ",P)),de.length>5?k.default.createElement("div",null,"\u2026\u5171 ",de.length," \u6761"):null):null,y?.status==="running"||y?.status==="queued"?k.default.createElement("div",{className:"tr-running"},"\u7FFB\u8BD1\u4E2D\u2026",y.progress?.total?` ${y.progress.done||0}/${y.progress.total}`:""):null,y?.status==="error"?k.default.createElement("div",{className:"tr-running err"},y.error,"\u5F85\u7FFB ",y.missing??0," \u884C\uFF0C\u70B9\u5DE5\u5177\u680F\u7684\u300C\u91CD\u8BD5\u7FFB\u8BD1\u300D\u518D\u8BD5\u4E00\u6B21"):null,y?.status==="partial"?k.default.createElement("div",{className:"tr-running"},"\u5DF2\u7FFB ",y.translated??0,"/",y.total??0," \u884C\uFF0C\u8FD8\u7F3A ",y.missing??0," \u884C \u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7EED\u7FFB\u300D\u63A5\u7740\u7FFB"):null,y?.status==="none"&&T&&r&&(y.missing??0)>0?k.default.createElement("div",{className:"tr-running"},"\u8FD8\u6CA1\u6709\u8BD1\u6587\uFF08\u5171 ",y.missing," \u884C\u5F85\u7FFB\uFF09\u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7FFB\u8BD1\u300D\u5F00\u59CB"):null,r?r.lines.map((P,q)=>k.default.createElement(ks,{key:P.id,line:P,index:q,isActive:q===te,isEditing:Ee===P.id,isLast:q===r.lines.length-1,draft:Ee===P.id?Le:"",target:T,speakers:r.speakers,editRef:je,onSeek:S,onDraftChange:Pe,onSaveLine:be,onCancelEdit:le,onSplitLine:fe,onMergeLine:he,onEditLine:He,onRetranslateLine:ue})):me?k.default.createElement("div",{className:"transcript-status"},i==="queued"?"\u6392\u961F\u4E2D\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":p==="merging"?"\u6B63\u5728\u5408\u5E76\u5B57\u5E55\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",s?.percent!=null?` ${s.percent}%`:"",u?.total?` \xB7 \u7B2C ${Math.min(u.done+1,u.total)}/${u.total} \u5757`:""," \xB7 \u5DF2\u7528 "+Math.round((w||0)/1e3)+" \u79D2",s?.percent!=null?k.default.createElement("span",{className:"tx-progress"},k.default.createElement("span",{style:{width:`${s.percent}%`}})):null,k.default.createElement("br",null),k.default.createElement("span",{className:"tx-hint"},"\u957F\u64AD\u5BA2\u4F1A\u81EA\u52A8\u5207\u5757\u8F6C\u5199\uFF1B\u5173\u6389\u9762\u677F\u4E5F\u4F1A\u7EE7\u7EED\u8DD1\uFF0C\u53EF\u5728\u300C\u4EFB\u52A1\u300D\u91CC\u770B\u8FDB\u5EA6\u3002"),k.default.createElement("br",null),L?k.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:L},"\u53D6\u6D88\u8F6C\u5199"):null):$?k.default.createElement("div",{className:"transcript-status"},k.default.createElement("span",{className:"err"},$),k.default.createElement("br",null),k.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:O},"\u91CD\u8BD5")):k.default.createElement("div",{className:"transcript-status"},"\u8FD8\u6CA1\u6709\u8F6C\u5199\u8FD9\u4E00\u96C6\u3002",k.default.createElement("br",null),k.default.createElement("button",{className:"btn primary",style:{marginTop:10},onClick:O},"\u5F00\u59CB\u8F6C\u5199"))),Se?k.default.createElement(k.default.Fragment,null,ie?null:k.default.createElement(k.default.Fragment,null,k.default.createElement("span",{className:"transcript-grip is-left",onPointerDown:h,onPointerMove:Y,onPointerUp:we,onPointerCancel:we,title:"\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6"}),k.default.createElement("span",{className:"transcript-grip is-top",onPointerDown:h,onPointerMove:Y,onPointerUp:we,onPointerCancel:we,title:"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6"})),k.default.createElement("span",{className:`transcript-resize ${ie?"is-inline":""}`,onPointerDown:h,onPointerMove:Y,onPointerUp:we,onPointerCancel:we,onDoubleClick:()=>Se(null,null,!0),title:ie?"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09":"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"})):null)}var j=nt(require("react"),1);var Ns=[["original","\u4EC5\u539F\u6587"],["bilingual","\u539F\u6587 + \u8BD1\u6587"],["translation","\u4EC5\u8BD1\u6587"]];function fa({lines:r=[],draft:i="",displayMode:s="bilingual",onDisplayMode:p,status:u="listening",error:v="",device:w="",count:$=0,elapsed:x=0,fontSize:S=15,level:M=0,hint:O="",onStop:L,onSave:T,onClose:y}){let I=(0,j.useRef)(null),B=(0,j.useRef)(null),G=(0,j.useRef)(null),ue=(0,j.useRef)(null),[J,ie]=(0,j.useState)(null),[Ee,Le]=(0,j.useState)(null),Pe=r.slice(-6);(0,j.useEffect)(()=>{let z=I.current;z&&(z.scrollTop=z.scrollHeight)},[r.length,i,s]);let He=(z,F)=>{let K=B.current,xe=K?.offsetWidth||520,Se=K?.offsetHeight||160;return{x:Math.min(Math.max(8,z),Math.max(8,window.innerWidth-xe-8)),y:Math.min(Math.max(8,F),Math.max(8,window.innerHeight-Se-8))}},be=z=>{if(z.button!==void 0&&z.button!==0||z.target instanceof Element&&z.target.closest('button, input, select, a, [role="button"]'))return;let F=B.current;if(!F)return;let K=F.getBoundingClientRect();G.current={dx:z.clientX-K.left,dy:z.clientY-K.top},z.currentTarget.setPointerCapture?.(z.pointerId)},le=z=>{let F=G.current;F&&ie(He(z.clientX-F.dx,z.clientY-F.dy))},fe=z=>{G.current&&(G.current=null,z.currentTarget.releasePointerCapture?.(z.pointerId))},he=z=>{if(z.button!==void 0&&z.button!==0)return;z.stopPropagation();let F=B.current;if(!F)return;let K=F.getBoundingClientRect();ue.current={startX:z.clientX,startY:z.clientY,width:K.width,height:K.height},z.currentTarget.setPointerCapture?.(z.pointerId)},Oe=z=>{let F=ue.current;if(!F)return;z.stopPropagation();let K=Math.round(Math.min(window.innerWidth-24,Math.max(360,F.width+(z.clientX-F.startX)))),xe=Math.round(Math.min(window.innerHeight-24,Math.max(140,F.height+(z.clientY-F.startY))));Le({width:K,height:xe})},ee=z=>{ue.current&&(z.stopPropagation(),ue.current=null,z.currentTarget.releasePointerCapture?.(z.pointerId))},de=u==="asking";return j.default.createElement("div",{ref:B,className:"live-caption",style:{...J?{left:J.x,top:J.y,bottom:"auto",transform:"none"}:{},...Ee?{width:`${Ee.width}px`,height:`${Ee.height}px`,maxHeight:"none"}:{}}},j.default.createElement("div",{className:"live-caption-head",onPointerDown:be,onPointerMove:le,onPointerUp:fe,title:"\u62D6\u52A8\u6807\u9898\u680F\u53EF\u4EE5\u632A\u4F4D\u7F6E"},j.default.createElement("span",{className:"live-caption-dot","data-live":u==="listening"?"on":"off","aria-hidden":"true"}),j.default.createElement("span",{className:"live-caption-title"},"\u5B9E\u65F6\u5B57\u5E55"),j.default.createElement("span",{className:"live-caption-meta"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u8BBE\u5907\u2026":null,u==="listening"?`${w||"\u7CFB\u7EDF\u58F0\u97F3"} \xB7 ${$} \u53E5 \xB7 ${Je(x)}`:null,u==="saving"?"\u6B63\u5728\u4FDD\u5B58\u2026":null,de?`\u5DF2\u505C\u6B62 \xB7 \u5171 ${$} \u53E5`:null),j.default.createElement("button",{type:"button",className:"icon-btn live-caption-close",title:de?"\u5173\u6389":"\u505C\u6B62\u5E76\u5173\u95ED",onPointerDown:z=>z.stopPropagation(),onClick:de?y:L},j.default.createElement(ae,{name:"close",size:14}))),j.default.createElement("div",{className:`live-meter ${M>.004?"is-live":""}`,title:"\u8F93\u5165\u7535\u5E73\uFF08\u8BF4\u8BDD\u65F6\u4F1A\u8DF3\uFF09"},j.default.createElement("span",{style:{width:`${Math.min(100,Math.max(2,M*400))}%`}})),j.default.createElement("div",{className:"live-caption-body",ref:I},Pe.length||i?j.default.createElement(j.default.Fragment,null,Pe.map(z=>{let F=z.translations?.zh||z.translations?.en||"",K=s!=="translation"||!F,xe=s!=="original"&&!!F,Se=s==="translation"&&F?F:z.text;return j.default.createElement("div",{key:z.id,className:"live-line"},j.default.createElement("p",{className:"live-line-text",style:{fontSize:S}},Se),K&&xe?j.default.createElement("p",{className:"live-line-tr",style:{fontSize:Math.round(S*.84)}},F):null)}),i?j.default.createElement("div",{className:"live-line is-draft"},j.default.createElement("p",{className:"live-line-text",style:{fontSize:S,opacity:.72}},i," \u2026")):null):j.default.createElement("p",{className:"live-caption-empty"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u97F3\u9891\u8BBE\u5907\u2026":"\u7B49\u7740\u542C\u2026",u==="listening"?" \u64AD\u653E\u4EFB\u4F55\u58F0\u97F3\uFF0C\u5B57\u5E55\u4F1A\u4E00\u53E5\u4E00\u53E5\u51FA\u73B0\u3002":"")),O&&!v?j.default.createElement("p",{className:"live-caption-note"},O):null,v?j.default.createElement("p",{className:"live-caption-error"},v):null,j.default.createElement("div",{className:"live-caption-foot"},de?j.default.createElement(j.default.Fragment,null,j.default.createElement("span",{className:"live-caption-ask"},"\u4FDD\u5B58\u8FD9\u6B21\u5B57\u5E55\uFF1F"),j.default.createElement("button",{className:"btn ghost",onClick:()=>T(!1)},"\u4E0D\u7528"),j.default.createElement("button",{className:"btn primary",onClick:()=>T(!0)},"\u4FDD\u5B58")):j.default.createElement(j.default.Fragment,null,j.default.createElement("span",{className:"live-mode-switch",role:"group","aria-label":"\u663E\u793A\u5185\u5BB9"},Ns.map(([z,F])=>j.default.createElement("button",{key:z,type:"button",className:s===z?"is-on":"",onClick:()=>p?.(z)},F))),j.default.createElement("button",{className:"btn ghost",onClick:L,disabled:u==="saving"},"\u505C\u6B62"))),j.default.createElement("span",{className:"caption-resize",onPointerDown:he,onPointerMove:Oe,onPointerUp:ee,onPointerCancel:ee,onDoubleClick:()=>Le(null),title:"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}))}var at=nt(require("react"),1);var Co={open:!1,options:null,resolve:null},ha=new Set;function dr(){for(let r of ha)r(Co)}function wt(r){Co.resolve&&Co.resolve(!1);let i=typeof r=="string"?{message:r}:r||{};return new Promise(s=>{Co={open:!0,options:i,resolve:s},dr()})}function pr(r){return ha.add(r),r(Co),()=>ha.delete(r)}function zn(r){let i=Co.resolve;Co={open:!1,options:null,resolve:null},dr(),i&&i(!!r)}function wa(){let[r,i]=(0,at.useState)({open:!1,options:null});if((0,at.useEffect)(()=>pr(i),[]),(0,at.useEffect)(()=>{if(!r.open)return;let $=x=>{x.key==="Escape"&&zn(!1),x.key==="Enter"&&zn(!0)};return document.addEventListener("keydown",$),()=>document.removeEventListener("keydown",$)},[r.open]),!r.open)return null;let s=r.options||{},p=s.title||"",u=String(s.message||""),v=s.confirmLabel||"\u786E\u5B9A",w=s.cancelLabel||"\u53D6\u6D88";return at.default.createElement("div",{className:"confirm-overlay",role:"dialog","aria-modal":"true","aria-label":p||"\u786E\u8BA4"},at.default.createElement("div",{className:"confirm-card"},p?at.default.createElement("h3",{className:"confirm-title"},p):null,at.default.createElement("p",{className:"confirm-message"},u),at.default.createElement("div",{className:"confirm-actions"},at.default.createElement("button",{type:"button",className:"confirm-btn",onClick:()=>zn(!1)},w),at.default.createElement("button",{type:"button",className:`confirm-btn is-primary ${s.danger?"is-danger":""}`,onClick:()=>zn(!0)},v))))}function xa(r){if(!r||!r.length)return 0;let i=0;for(let s=0;s<r.length;s+=1)i+=r[s]*r[s];return Math.sqrt(i/r.length)}function ba(r){return Math.round((Number(r)||0)*1e3)/1e3}var $s=/blackhole|loopback|vb-?audio|vb-?cable|stereo ?mix|立体声混音|soundflower|virtual|existential|parrot|oray/i,zs=/microphone|麦克风|mic\b/i;function cr(r){let i=String(r?.label||""),s=String(r?.deviceId||""),p=0;return $s.test(i)&&(p+=100),zs.test(i)&&(p-=10),i||(p-=5),(s==="default"||s==="communications")&&(p-=30),p}function ya(r){let i=(r||[]).filter(s=>s&&s.kind==="audioinput"&&s.deviceId);return i.length?[...i].sort((s,p)=>cr(p)-cr(s))[0]:null}var Zn=class{constructor({sampleRate:i=16e3,silenceMs:s=450,maxMs:p=6e3,minMs:u=400,prerollMs:v=300}={}){this.sampleRate=i,this.silenceMs=s,this.maxMs=p,this.minMs=u,this.prerollMs=v,this.total=0,this.noise=null,this.inSpeech=!1,this.preroll=[],this.segment=[],this.segmentStart=0,this.silence=0,this.lastVoiced=0,this.firstVoiced=0}get threshold(){let i=this.noise===null?.005:this.noise;return Math.max(.005,Math.min(.05,i*2.5))}get seconds(){return this.total/this.sampleRate}push(i){let s=[];if(!i||!i.length)return s;let p=this.total;this.total+=i.length;let u=xa(i);this.noise===null&&(this.noise=u);let v=u>=this.threshold;if(!this.inSpeech)return v?(this.segment=this.preroll.slice(),this.segmentStart=this.segment.length?this.segment[0].at:p,this.preroll=[],this.segment.push({at:p,data:i}),this.inSpeech=!0,this.silence=0,this.firstVoiced=p,this.lastVoiced=this.total,s):(this.noise=this.noise*.9+u*.1,this.preroll.push({at:p,data:i}),this.trimPreroll(),s);this.segment.push({at:p,data:i}),v?(this.silence=0,this.lastVoiced=this.total):this.silence+=i.length;let w=(this.total-this.segmentStart)/this.sampleRate*1e3;if(this.silence/this.sampleRate*1e3>=this.silenceMs){let x=this.cut("silence");return x&&s.push(x),s}if(w>=this.maxMs){let x=this.cut("max");x&&s.push(x)}return s}flush(){if(!this.inSpeech)return[];let i=this.cut("flush");return i?[i]:[]}peekSamples(i=6){if(!this.inSpeech||!this.segment.length||(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3<350)return null;let p=this.segment.reduce((M,O)=>M+O.data.length,0),u=Math.round(i*this.sampleRate),v=Math.min(p,u),w=p-v,$=new Float32Array(v),x=0,S=0;for(let M of this.segment){let O=M.data.length;if(x+O<=w){x+=O;continue}let L=Math.max(0,w-x),T=L>0?M.data.subarray(L):M.data;$.set(T,S),S+=T.length,x+=O}return $}cut(i){let s=this.segmentStart/this.sampleRate,p=(this.lastVoiced-this.segmentStart)/this.sampleRate,u=this.segment.reduce((S,M)=>S+M.data.length,0),v=new Float32Array(u),w=0;for(let S of this.segment)v.set(S.data,w),w+=S.data.length;let $=Math.max(s+.2,s+Math.min(p+.12,u/this.sampleRate)),x=(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3;return this.inSpeech=!1,this.segment=[],this.silence=0,i==="silence"&&x<this.minMs?null:{samples:v,start:ba(s),end:ba($),seconds:ba($-s),reason:i}}trimPreroll(){let i=Math.round(this.prerollMs/1e3*this.sampleRate),s=0;for(let p=this.preroll.length-1;p>=0;p-=1)if(s+=this.preroll[p].data.length,s>i){this.preroll=this.preroll.slice(p);return}}};function ur(r,i=16e3){let s=r instanceof Float32Array?r:Float32Array.from(r||[]),p=new ArrayBuffer(44+s.length*2),u=new DataView(p),v=($,x)=>{for(let S=0;S<x.length;S+=1)u.setUint8($+S,x.charCodeAt(S))};v(0,"RIFF"),u.setUint32(4,36+s.length*2,!0),v(8,"WAVE"),v(12,"fmt "),u.setUint32(16,16,!0),u.setUint16(20,1,!0),u.setUint16(22,1,!0),u.setUint32(24,i,!0),u.setUint32(28,i*2,!0),u.setUint16(32,2,!0),u.setUint16(34,16,!0),v(36,"data"),u.setUint32(40,s.length*2,!0);let w=44;for(let $=0;$<s.length;$+=1){let x=Math.max(-1,Math.min(1,s[$]));u.setInt16(w,x<0?x*32768:x*32767,!0),w+=2}return new Uint8Array(p)}var Cs=`
class PodwaveTap extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0]
    const channel = input && input[0]
    if (channel && channel.length) this.port.postMessage(channel.slice(0))
    return true
  }
}
registerProcessor('podwave-tap', PodwaveTap)
`;async function mr(){if(!navigator.mediaDevices?.enumerateDevices)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u8BFB\u4E0D\u5230\u97F3\u9891\u8BBE\u5907\u5217\u8868\uFF08\u9700\u8981\u5B89\u5168\u4E0A\u4E0B\u6587\uFF09");return(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="audioinput")}async function gr({deviceId:r="",onSegment:i,onLevel:s,segmenterOptions:p={}}={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u62FF\u4E0D\u5230\u97F3\u9891\u8F93\u5165\u63A5\u53E3");let u;try{u=await navigator.mediaDevices.getUserMedia({audio:{...r?{deviceId:{exact:r}}:{},channelCount:1,echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1})}catch(T){if(T?.name==="OverconstrainedError"&&r)u=await navigator.mediaDevices.getUserMedia({audio:!0,video:!1});else throw new Error(Ss(T))}let v;try{v=new AudioContext({sampleRate:16e3})}catch{v=new AudioContext}let w=v.sampleRate||16e3,$=new Zn({...p,sampleRate:w}),x=T=>{i?.({wav:ur(T.samples,w),start:T.start,end:T.end,seconds:T.seconds,reason:T.reason})},S=T=>{if(T){s?.(xa(T));for(let y of $.push(T))x(y)}},M=v.createMediaStreamSource(u),O;try{let T=URL.createObjectURL(new Blob([Cs],{type:"application/javascript"}));await v.audioWorklet.addModule(T),URL.revokeObjectURL(T),O=new AudioWorkletNode(v,"podwave-tap",{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:"explicit"}),O.port.onmessage=y=>S(y.data)}catch{O=v.createScriptProcessor(2048,1,1),O.onaudioprocess=T=>S(new Float32Array(T.inputBuffer.getChannelData(0)))}let L=v.createGain();return L.gain.value=0,M.connect(O),O.connect(L),L.connect(v.destination),await v.resume().catch(()=>{}),{label:u.getAudioTracks()[0]?.label||"",sampleRate:w,async stop(){try{for(let T of $.flush())x(T)}catch{}try{O.port&&(O.port.onmessage=null),O.onaudioprocess=null}catch{}for(let T of[M,O,L])try{T.disconnect()}catch{}for(let T of u.getTracks())T.stop();await v.close().catch(()=>{})}}}function Ss(r){let i=String(r?.name||"");return i==="NotAllowedError"||i==="SecurityError"?"\u6CA1\u6709\u97F3\u9891\u6743\u9650\u3002\u5728\u7CFB\u7EDF\u91CC\u5141\u8BB8 DSH \u4F7F\u7528\u9EA6\u514B\u98CE/\u97F3\u9891\u8F93\u5165\u4E4B\u540E\u518D\u8BD5":i==="NotFoundError"||i==="DevicesNotFoundError"?"\u627E\u4E0D\u5230\u8FD9\u4E2A\u97F3\u9891\u8BBE\u5907\u3002\u5148\u88C5\u865A\u62DF\u58F0\u5361\uFF08macOS \u7528 BlackHole\uFF09\uFF0C\u518D\u56DE\u6765\u9009\u5B83":i==="NotReadableError"?"\u8FD9\u4E2A\u8BBE\u5907\u88AB\u522B\u7684\u7A0B\u5E8F\u5360\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A\u8F93\u5165\u8BBE\u5907\u8BD5\u8BD5":r?.message||"\u6253\u4E0D\u5F00\u97F3\u9891\u8BBE\u5907"}var m=nt(require("react"),1),We="/podwave/api";async function bt(r){let i=await fetch(r),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return s}async function Qo(r,i){let s=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i||{})}),p=await s.json().catch(()=>({}));if(!s.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return p}function fr(r){let i=Math.max(0,Math.round(Number(r)||0)),s=Math.floor(i/3600),p=Math.floor(i%3600/60);return s?`${s} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function hr(r){if(!r)return"";let i=new Date(r);return Number.isNaN(i.getTime())?"":`${i.getFullYear()}/${i.getMonth()+1}/${i.getDate()}`}function ka({onPlay:r,currentId:i}){let[s,p]=(0,m.useState)(null),[u,v]=(0,m.useState)(""),[w,$]=(0,m.useState)(""),[x,S]=(0,m.useState)(""),[M,O]=(0,m.useState)(""),[L,T]=(0,m.useState)(0),[y,I]=(0,m.useState)(!1),[B,G]=(0,m.useState)(""),[ue,J]=(0,m.useState)(""),[ie,Ee]=(0,m.useState)([]),[Le,Pe]=(0,m.useState)(!1),[He,be]=(0,m.useState)(null),[le,fe]=(0,m.useState)([]),[he,Oe]=(0,m.useState)(null),[ee,de]=(0,m.useState)(!1),[z,F]=(0,m.useState)(""),[K,xe]=(0,m.useState)(null),[Se,Ne]=(0,m.useState)(!1),[je,Xe]=(0,m.useState)(null),[ve,pt]=(0,m.useState)(!1),U=(0,m.useCallback)(async(g=!1)=>{Pe(!0);try{let W=await bt(`${We}/xyz/subscriptions${g?"?refresh=1":""}`);Ee(W.items||[])}catch(W){te(W)}finally{Pe(!1)}},[]);function te(g){let W=String(g?.message||"");if(W.includes("\u767B\u5F55\u5DF2\u8FC7\u671F")||W.includes("\u767B\u5F55\u5DF2\u5931\u6548")){p(It=>({...It||{},loggedIn:!1})),Ee([]),be(null),fe([]),G(""),v("\u5C0F\u5B87\u5B99\u767B\u5F55\u5DF2\u8FC7\u671F\u3002\u6253\u5F00\u5C0F\u5B87\u5B99 App \u786E\u8BA4\u5DF2\u767B\u5F55\uFF0C\u518D\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u91CD\u65B0\u8FDE\u63A5\u3002");return}v(et(W))}function et(g){return g?g.includes("\u8BF7\u5347\u7EA7")?"\u5C0F\u5B87\u5B99\u7684\u77ED\u4FE1\u63A5\u53E3\u8981\u6C42\u65B0\u7248\u5BA2\u6237\u7AEF\u9A8C\u8BC1\uFF0C\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8BFB\u53D6 App \u7684\u767B\u5F55\u6001\u3002":g:"\u767B\u5F55\u5931\u8D25"}async function h(){try{await Qo(`${We}/xyz/open-web`,{})}catch(g){te(g)}}(0,m.useEffect)(()=>{bt(`${We}/xyz/status`).then(g=>{p(g),g.loggedIn&&U()}).catch(g=>te(g)),bt(`${We}/xyz/local-app`).then(g=>Xe(g)).catch(()=>Xe({available:!1}))},[U]),(0,m.useEffect)(()=>{if(!L)return;let g=setInterval(()=>T(W=>Math.max(0,W-1)),1e3);return()=>clearInterval(g)},[L]);async function Y(){if(v(""),!/^1\d{10}$/.test(x.trim())){v("\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7");return}$("send");try{let g=await Qo(`${We}/xyz/auth/send-code`,{phone:x.trim(),areaCode:"+86"});T(60),g.devCode&&v(`\u5F00\u53D1\u6A21\u5F0F\u9A8C\u8BC1\u7801\uFF1A${g.devCode}`)}catch(g){te(g)}finally{$("")}}async function we(){if(v(""),!x.trim()||!M.trim()){v("\u8BF7\u586B\u5199\u624B\u673A\u53F7\u548C\u9A8C\u8BC1\u7801");return}$("login");try{await Qo(`${We}/xyz/auth/login`,{phone:x.trim(),code:M.trim(),areaCode:"+86"});let g=await bt(`${We}/xyz/status`);p(g),await U()}catch(g){te(g)}finally{$("")}}async function me(){if(v(""),!B.trim()){v("\u8BF7\u7C98\u8D34 refresh token \u6216 access token");return}$("token");try{await Qo(`${We}/xyz/auth/token`,{refreshToken:B.trim(),deviceId:ue.trim()});let g=await bt(`${We}/xyz/status`);p(g),G(""),await U()}catch(g){te(g)}finally{$("")}}async function Me(){v("");try{if(!navigator.clipboard?.readText)throw new Error("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34");let g=await navigator.clipboard.readText();if(!g.trim())throw new Error("\u526A\u8D34\u677F\u662F\u7A7A\u7684");G(g.trim())}catch(g){v(g?.message||"\u8BFB\u53D6\u526A\u8D34\u677F\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34")}}async function V(){v(""),$("app");try{await Qo(`${We}/xyz/auth/from-app`,{});let g=await bt(`${We}/xyz/status`);p(g),await U(!0)}catch(g){te(g)}finally{bt(`${We}/xyz/local-app`).then(g=>Xe(g)).catch(()=>{}),$("")}}async function Ge(){$("logout");try{await Qo(`${We}/xyz/auth/logout`,{}),p({loggedIn:!1}),Ee([]),be(null),fe([])}catch(g){te(g)}finally{$("")}}async function $e(g){be(g),fe([]),Oe(null),de(!0),v("");try{let W=await bt(`${We}/xyz/podcast/${encodeURIComponent(g.pid)}/episodes?limit=30`);fe(W.items||[]),Oe(W.loadMoreKey||null)}catch(W){te(W)}finally{de(!1)}}async function P(){if(!(!He||!he||ee)){de(!0);try{let g=new URLSearchParams({limit:"30",loadMoreKey:he}),W=await bt(`${We}/xyz/podcast/${encodeURIComponent(He.pid)}/episodes?${g}`);fe(It=>[...It,...W.items||[]]),Oe(W.loadMoreKey||null)}catch(g){te(g)}finally{de(!1)}}}async function q(g){$(`play:${g.eid}`),v("");try{await r(g)}catch(W){te(W)}finally{$("")}}async function pe(){if(v(""),!z.trim()){v("\u8BF7\u7C98\u8D34\u64AD\u5BA2\u94FE\u63A5\u6216 24 \u4F4D pid");return}Ne(!0);try{let g=z.trim();if(/\/episode\//i.test(g)){let W=await bt(`${We}/xyz/public/episode?url=${encodeURIComponent(g)}`);xe({pid:W.podcast.pid,title:W.podcast.title,author:W.podcast.author,episodes:[W.episode]})}else{let W=await bt(`${We}/xyz/public/podcast?url=${encodeURIComponent(g)}`);xe(W.podcast)}}catch(g){te(g)}finally{Ne(!1)}}async function Te(g){$(`pplay:${g.eid}`),v("");try{await r({...g,public:!0})}catch(W){te(W)}finally{$("")}}return s?s.loggedIn?He?m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-head"},m.default.createElement("button",{className:"btn ghost",onClick:()=>{be(null),fe([])}},"\u2190 \u8FD4\u56DE\u8BA2\u9605"),m.default.createElement("div",{className:"xyz-podcast-title"},He.title)),ee&&le.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u5355\u96C6\u2026"):null,m.default.createElement("div",{className:"xyz-eps"},le.map(g=>m.default.createElement("div",{key:g.eid,className:`xyz-ep ${i===`xyz${g.eid}`?"is-current":""}`},m.default.createElement("div",{className:"xyz-ep-main"},m.default.createElement("div",{className:"xyz-ep-title"},g.title),m.default.createElement("div",{className:"xyz-ep-meta"},hr(g.pubDate)," \xB7 ",fr(g.duration),g.hasTranscript?m.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,g.hasTranslation?m.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),m.default.createElement("button",{className:"btn primary",disabled:w===`play:${g.eid}`,onClick:()=>q(g)},w===`play:${g.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E"))),!ee&&le.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u8FD9\u4E2A\u64AD\u5BA2\u6682\u65F6\u6CA1\u6709\u53EF\u64AD\u653E\u7684\u5355\u96C6\u3002"):null,he?m.default.createElement("button",{className:"btn ghost xyz-more",disabled:ee,onClick:P},ee?"\u52A0\u8F7D\u4E2D\u2026":"\u52A0\u8F7D\u66F4\u591A"):null),u?m.default.createElement("p",{className:"xyz-error"},u):null):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-head"},m.default.createElement("div",null,m.default.createElement("div",{className:"xyz-podcast-title"},"\u5C0F\u5B87\u5B99"),m.default.createElement("div",{className:"xyz-hint"},s.profile?.nickname?`\u5DF2\u767B\u5F55\uFF1A${s.profile.nickname}`:"\u5DF2\u767B\u5F55",(s.profile?.avatar,""))),m.default.createElement("div",{className:"xyz-head-actions"},m.default.createElement("button",{className:"btn ghost",disabled:Le,onClick:()=>U(!0)},Le?"\u5237\u65B0\u4E2D\u2026":"\u5237\u65B0\u8BA2\u9605"),m.default.createElement("button",{className:"btn ghost",disabled:w==="logout",onClick:Ge},"\u9000\u51FA\u767B\u5F55"))),Le?m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u8BA2\u9605\u2026"):null,m.default.createElement("div",{className:"xyz-subs"},ie.map(g=>m.default.createElement("button",{key:g.pid,className:"xyz-sub-card",onClick:()=>$e(g)},g.cover?m.default.createElement("img",{className:"xyz-cover",src:g.cover,alt:"",loading:"lazy"}):m.default.createElement("div",{className:"xyz-cover xyz-cover-empty"}),m.default.createElement("div",{className:"xyz-sub-text"},m.default.createElement("div",{className:"xyz-sub-title"},g.title),m.default.createElement("div",{className:"xyz-sub-meta"},g.author||""))))),!Le&&ie.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u8FD8\u6CA1\u6709\u8BA2\u9605\u64AD\u5BA2\uFF0C\u5148\u53BB\u5C0F\u5B87\u5B99 App \u8BA2\u9605\u51E0\u4E2A\u5427\u3002"):null,u?m.default.createElement("p",{className:"xyz-error"},u):null):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-login"},m.default.createElement("h2",null,"\u8FDE\u63A5\u5C0F\u5B87\u5B99"),m.default.createElement("p",{className:"xyz-notice"},"\u5C0F\u5B87\u5B99\u6CA1\u6709\u5F00\u653E API\u3002\u63D2\u4EF6\u8BFB\u53D6\u4F60\u8D26\u53F7\u7684\u767B\u5F55\u6001\u6765\u540C\u6B65\u8BA2\u9605\u5E76\u5728\u7EBF\u64AD\u653E\uFF0Ctoken \u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002 \u7B2C\u4E09\u65B9\u63A5\u53E3\u6709\u6781\u5C0F\u6982\u7387\u89E6\u53D1\u98CE\u63A7\uFF0C\u8BF7\u81EA\u884C\u5224\u65AD\u662F\u5426\u4F7F\u7528\u3002"),m.default.createElement("div",{className:"xyz-actions"},m.default.createElement("button",{className:"btn primary",disabled:w==="app",onClick:V},w==="app"?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u53D6\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6001")),m.default.createElement("p",{className:"xyz-hint"},je===null?"\u6B63\u5728\u68C0\u67E5\u672C\u673A\u5C0F\u5B87\u5B99 App\u2026":je.available?`\u5DF2\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6570\u636E${je.deviceId?`\uFF08\u8BBE\u5907 ${je.deviceId.slice(0,8)}\u2026\uFF09`:""}\uFF0C\u70B9\u4E0A\u9762\u6309\u94AE\u5373\u53EF\u8FDE\u63A5\uFF0C\u4E0D\u7528\u518D\u5F00\u7F51\u9875\u6216\u6309 F12\u3002`:`${je.reason||"\u6CA1\u6709\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99\u767B\u5F55\u6001"}\u3002\u5728\u5C0F\u5B87\u5B99 App \u91CC\u767B\u5F55\u540E\u56DE\u5230\u8FD9\u91CC\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002`),m.default.createElement("button",{className:"xyz-link",onClick:()=>pt(g=>!g)},ve?"\u6536\u8D77\u624B\u52A8\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5\uFF08\u7F51\u9875\u7248\u590D\u5236 token / \u9A8C\u8BC1\u7801\u767B\u5F55\uFF09"),ve?m.default.createElement(m.default.Fragment,null,m.default.createElement("ol",{className:"xyz-steps"},m.default.createElement("li",null,"\u70B9\u4E0B\u9762\u6309\u94AE\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875\u7248\uFF0C\u767B\u5F55\u3002"),m.default.createElement("li",null,"\u6309 F12 \u6253\u5F00\u5F00\u53D1\u8005\u5DE5\u5177\uFF0C\u5207\u5230 Network \u9762\u677F\uFF0C\u5237\u65B0\u9875\u9762\u3002"),m.default.createElement("li",null,"\u70B9\u4EFB\u610F\u4E00\u4E2A web-api.xiaoyuzhoufm.com \u7684\u8BF7\u6C42\uFF0C\u5728 Request Headers \u91CC\u590D\u5236 ",m.default.createElement("code",null,"x-jike-refresh-token"),"\uFF08\u62FF\u4E0D\u5230\u5C31\u590D\u5236 ",m.default.createElement("code",null,"x-jike-access-token"),"\uFF0C\u4E5F\u80FD\u4E34\u65F6\u7528\uFF09\u3002"),m.default.createElement("li",null,"\u7C98\u8D34\u5230\u4E0B\u9762\uFF0C\u70B9\u300C\u8FDE\u63A5\u300D\u3002")),m.default.createElement("div",{className:"xyz-actions"},m.default.createElement("button",{className:"btn ghost",onClick:h},"\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875")),m.default.createElement("div",{className:"xyz-advanced"},m.default.createElement("label",null,m.default.createElement("span",null,"refresh token \u6216 access token"),m.default.createElement("input",{value:B,onChange:g=>G(g.target.value),placeholder:"x-jike-refresh-token / x-jike-access-token"}),m.default.createElement("button",{className:"xyz-link",type:"button",onClick:Me},"\u4ECE\u526A\u8D34\u677F\u7C98\u8D34")),m.default.createElement("label",null,m.default.createElement("span",null,"device id\uFF08\u53EF\u9009\uFF0C\u6362\u8BBE\u5907\u65F6\u586B\uFF09"),m.default.createElement("input",{value:ue,onChange:g=>J(g.target.value),placeholder:"x-jike-device-id"})),m.default.createElement("button",{className:"btn primary",disabled:w==="token",onClick:me},w==="token"?"\u9A8C\u8BC1\u4E2D\u2026":"\u8FDE\u63A5")),m.default.createElement("button",{className:"xyz-link",onClick:()=>I(g=>!g)},y?"\u6536\u8D77":"\u624B\u673A\u9A8C\u8BC1\u7801\u767B\u5F55\uFF08\u5C0F\u5B87\u5B99\u53EF\u80FD\u5DF2\u9650\u5236\uFF0C\u6210\u529F\u7387\u4F4E\uFF09"),y?m.default.createElement(m.default.Fragment,null,m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u624B\u673A\u53F7"),m.default.createElement("input",{value:x,onChange:g=>S(g.target.value),placeholder:"11 \u4F4D\u624B\u673A\u53F7",inputMode:"numeric"})),m.default.createElement("button",{className:"btn ghost",disabled:w==="send"||L>0,onClick:Y},L>0?`${L}s \u540E\u91CD\u53D1`:w==="send"?"\u53D1\u9001\u4E2D\u2026":"\u53D1\u9001\u9A8C\u8BC1\u7801")),m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u9A8C\u8BC1\u7801"),m.default.createElement("input",{value:M,onChange:g=>O(g.target.value),placeholder:"\u77ED\u4FE1\u9A8C\u8BC1\u7801",inputMode:"numeric"})),m.default.createElement("button",{className:"btn primary",disabled:w==="login",onClick:we},w==="login"?"\u767B\u5F55\u4E2D\u2026":"\u767B\u5F55"))):null):null,m.default.createElement("div",{className:"xyz-public"},m.default.createElement("h3",null,"\u4E0D\u767B\u5F55\u4E5F\u80FD\u542C\uFF1A\u516C\u5F00\u64AD\u5BA2"),m.default.createElement("p",{className:"xyz-hint"},"\u7C98\u8D34\u5C0F\u5B87\u5B99\u64AD\u5BA2\u94FE\u63A5\uFF08/podcast/\u2026\uFF09\u6216\u5355\u96C6\u94FE\u63A5\uFF08/episode/\u2026\uFF09\uFF0C\u53EF\u76F4\u63A5\u5728\u7EBF\u64AD\u653E\u5E76\u4E0B\u8F7D\u8F6C\u5199\u516C\u5F00\u5355\u96C6\u3002"),m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u64AD\u5BA2\u94FE\u63A5 / pid"),m.default.createElement("input",{value:z,onChange:g=>F(g.target.value),placeholder:"https://www.xiaoyuzhoufm.com/podcast/\u2026"})),m.default.createElement("button",{className:"btn ghost",disabled:Se,onClick:pe},Se?"\u52A0\u8F7D\u4E2D\u2026":"\u6D4F\u89C8")),K?m.default.createElement("div",{className:"xyz-eps"},m.default.createElement("div",{className:"xyz-ep-title"},K.title,m.default.createElement("span",{className:"xyz-hint"}," \xB7 ",K.author)),K.episodes.map(g=>m.default.createElement("div",{key:g.eid,className:`xyz-ep ${i===`xyz${g.eid}`?"is-current":""}`},m.default.createElement("div",{className:"xyz-ep-main"},m.default.createElement("div",{className:"xyz-ep-title"},g.title),m.default.createElement("div",{className:"xyz-ep-meta"},hr(g.pubDate)," \xB7 ",fr(g.duration),g.hasTranscript?m.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,g.hasTranslation?m.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),m.default.createElement("button",{className:"btn primary",disabled:w===`pplay:${g.eid}`,onClick:()=>Te(g)},w===`pplay:${g.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E")))):null),u?m.default.createElement("p",{className:"xyz-error"},u):null)):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u8BFB\u53D6\u5C0F\u5B87\u5B99\u767B\u5F55\u72B6\u6001\u2026"))}var _=nt(require("react"),1);var Cn="/podwave/api";async function Ms(r){let i=await fetch(r),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return s}function Na({items:r=[],onRefresh:i,onFlash:s}){let[p,u]=(0,_.useState)(""),[v,w]=(0,_.useState)(null),[$,x]=(0,_.useState)(!1),[S,M]=(0,_.useState)(!1),O=(0,_.useCallback)(async y=>{u(y),x(!0);try{let I=await Ms(`${Cn}/live/history/${encodeURIComponent(y)}`);w(I.item||null)}catch(I){s?.(I.message||"\u8BFB\u53D6\u5931\u8D25"),w(null)}finally{x(!1)}},[s]);(0,_.useEffect)(()=>{p&&!r.some(y=>y.id===p)&&(u(""),w(null))},[r,p]);let L=async y=>{if(await wt({title:"\u5220\u9664\u8BB0\u5F55",message:"\u5220\u9664\u8FD9\u6761\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55\uFF1F\u4F1A\u540C\u65F6\u5220\u9664\u5BF9\u5E94\u7684 JSON / SRT / MD \u6587\u4EF6\u3002",confirmLabel:"\u5220\u9664"}))try{if(!(await fetch(`${Cn}/live/history/${encodeURIComponent(y)}`,{method:"DELETE"})).ok)throw new Error("\u5220\u9664\u5931\u8D25");p===y&&(u(""),w(null)),await i?.(),s?.("\u5DF2\u5220\u9664\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55")}catch(I){s?.(I.message||"\u5220\u9664\u5931\u8D25")}},T=async()=>{if(!v?.lines?.length)return;let y=v.target||"zh",I=v.lines.map(B=>{let G=Je(B.start),ue=B.translations?.[y]||B.translations?.zh||B.translations?.en||"";return ue?`${G} ${B.text}
${" ".repeat(G.length+1)}${ue}`:`${G} ${B.text}`}).join(`
`);try{await navigator.clipboard.writeText(I),M(!0),setTimeout(()=>M(!1),1600)}catch{s?.("\u590D\u5236\u5931\u8D25")}};if(v){let y=v.target||"zh";return _.default.createElement("section",{className:"live-history-detail"},_.default.createElement("div",{className:"detail-top"},_.default.createElement("button",{className:"back-link",onClick:()=>{u(""),w(null)}},"\u2190 \u8FD4\u56DE\u5B9E\u65F6\u8BB0\u5F55"),_.default.createElement("div",{className:"live-history-actions"},_.default.createElement("a",{className:"btn ghost",href:`${Cn}/live/history/${encodeURIComponent(v.id)}/export?format=srt`},"\u5BFC\u51FA .srt"),_.default.createElement("a",{className:"btn ghost",href:`${Cn}/live/history/${encodeURIComponent(v.id)}/export?format=md`},"\u5BFC\u51FA .md"),_.default.createElement("button",{className:"btn ghost",onClick:T},S?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"),_.default.createElement("button",{className:"btn ghost danger",onClick:()=>L(v.id)},"\u5220\u9664"))),_.default.createElement("h2",{className:"live-history-title"},v.title),_.default.createElement("p",{className:"live-history-sub"},"\u5171 ",v.lines?.length||0," \u53E5 \xB7 ",Yo(v.createdAt)),_.default.createElement("div",{className:"live-history-lines"},(v.lines||[]).map(I=>{let B=I.translations?.[y]||I.translations?.zh||I.translations?.en||"";return _.default.createElement("div",{key:I.id,className:"live-history-line"},_.default.createElement("span",{className:"seg-time"},Je(I.start)),_.default.createElement("span",{className:"seg-text"},I.text,B?_.default.createElement("span",{className:"seg-trans"},B):null))})))}return _.default.createElement("section",{className:"live-history-panel"},$?_.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u8BB0\u5F55\u2026"):null,!$&&r.length===0?_.default.createElement("div",{className:"empty"},_.default.createElement("p",null,"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55"),_.default.createElement("p",{className:"empty-hint"},"\u70B9\u53F3\u4E0A\u89D2\u300C\u5B9E\u65F6\u5B57\u5E55\u300D\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF1B\u5F00\u542F\u300C\u505C\u6B62\u65F6\u81EA\u52A8\u4FDD\u5B58\u300D\u540E\uFF0C\u6BCF\u6B21\u7ED3\u675F\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\uFF0C\u65B9\u4FBF\u56DE\u770B\u548C\u5BFC\u51FA\u3002")):null,!$&&r.length>0?_.default.createElement("div",{className:"live-history-list"},r.map(y=>_.default.createElement("div",{key:y.id,className:"live-history-card",role:"button",tabIndex:0,onClick:()=>O(y.id),onKeyDown:I=>{(I.key==="Enter"||I.key===" ")&&(I.preventDefault(),O(y.id))}},_.default.createElement("div",{className:"live-history-card-main"},_.default.createElement("div",{className:"live-history-card-title"},y.title),_.default.createElement("div",{className:"live-history-card-meta"},Yo(y.createdAt)," \xB7 ",y.lines," \u53E5",y.durationSec?` \xB7 ${Nn(y.durationSec)}`:""),y.preview?_.default.createElement("div",{className:"live-history-card-preview"},y.preview):null),_.default.createElement("div",{className:"live-history-card-ops",onClick:I=>I.stopPropagation()},_.default.createElement("a",{className:"mini-link",href:`${Cn}/live/history/${encodeURIComponent(y.id)}/export?format=md`},"\u5BFC\u51FA MD"),_.default.createElement("button",{className:"mini-link",onClick:()=>L(y.id)},"\u5220\u9664"))))):null)}var So=require("react"),Qn="podwave:themeMode",Gn=new Set(["system","light","dark"]);function xr(r){return Gn.has(r)?r:"system"}function wr(){try{let r=window.localStorage?.getItem(Qn);return r?xr(r):"system"}catch{return"system"}}function $a(r){try{if(!window.localStorage)return;r==="system"?window.localStorage.removeItem(Qn):window.localStorage.setItem(Qn,r)}catch{}}function Ts(r){let i=String(r||"").match(/rgba?\(([^)]+)\)/);if(!i)return null;let s=i[1].split(",").map(u=>Number.parseFloat(u));if(s.length<3||s.length>3&&s[3]===0)return null;let p=u=>{let v=u/255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*p(s[0])+.7152*p(s[1])+.0722*p(s[2])}function Ds(){if(typeof document>"u")return null;for(let r of[document.body,document.documentElement]){if(!r)continue;let i=getComputedStyle(r).backgroundColor,s=Ts(i);if(s!==null)return s}return null}function br(){if(typeof document>"u")return"dark";let r=Ds();if(r!==null)return r>.5?"light":"dark";let i=[document.documentElement.className,document.documentElement.dataset.theme,document.body?.className].filter(Boolean).join(" ").toLowerCase();return/\blight\b/.test(i)?"light":/\bdark\b/.test(i)?"dark":window.matchMedia?.("(prefers-color-scheme: light)")?.matches?"light":"dark"}function Es(r,{persistRemote:i=!0}={}){let s=xr(r);return $a(s),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:theme-mode",{detail:{mode:s}})),i&&typeof fetch=="function"&&fetch("/podwave/api/ui-settings",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({themeMode:s})}).then(p=>p.ok?p.json():null).then(p=>{p&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:p}))}).catch(()=>{}),s}function Sn(){let[r,i]=(0,So.useState)(br),[s,p]=(0,So.useState)(wr);(0,So.useEffect)(()=>{let w=()=>i(br());w();let $=new MutationObserver(w);$.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.body&&$.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]});let x=window.matchMedia?.("(prefers-color-scheme: light)"),S=window.matchMedia?.("(prefers-color-scheme: dark)");x?.addEventListener?.("change",w),S?.addEventListener?.("change",w);let M=y=>{let I=y?.detail?.mode;Gn.has(I)&&p(I)},O=y=>{let I=y?.detail?.themeMode;Gn.has(I)&&($a(I),p(I))},L=y=>{y.key===Qn&&p(wr())};window.addEventListener("podwave:theme-mode",M),window.addEventListener("podwave:ui-settings",O),window.addEventListener("storage",L);let T=!1;return fetch("/podwave/api/ui-settings").then(y=>y.ok?y.json():null).then(y=>{T||!y||Gn.has(y.themeMode)&&($a(y.themeMode),p(y.themeMode))}).catch(()=>{}),()=>{T=!0,$.disconnect(),x?.removeEventListener?.("change",w),S?.removeEventListener?.("change",w),window.removeEventListener("podwave:theme-mode",M),window.removeEventListener("podwave:ui-settings",O),window.removeEventListener("storage",L)}},[]);let u=(0,So.useCallback)(w=>{let $=Es(w);p($)},[]);return{theme:s==="system"?r:s,mode:s,systemTheme:r,setMode:u}}function yr(){return Sn().theme}function Mn(r){return String(r||"").replace(/\\/g,"/").replace(/^\/+|\/+$/g,"")}function kr(r,i){let s=Mn(i),p=s?`${s}/`:"",u=new Map;for(let v of r){let w=Mn(v?.rel);if(!w||p&&!w.startsWith(p))continue;let x=w.slice(p.length).split("/")[0];if(!x)continue;let S=p?`${p}${x}`:x,M=u.get(S)||{rel:S,name:x,count:0};M.count+=1,u.set(S,M)}return[...u.values()].sort((v,w)=>v.name.localeCompare(w.name,"zh-Hans-CN"))}function Nr(r,i){let s=[{rel:"",label:r}],p=Mn(i);if(!p)return s;let u="";for(let v of p.split("/").filter(Boolean))u=u?`${u}/${v}`:v,s.push({rel:u,label:v});return s}function $r(r,i){let s=Mn(i);if(!s)return[...r];let p=`${s}/`;return r.filter(u=>{let v=Mn(u?.rel);return v===s||v.startsWith(p)})}function zr(r){if(r.type==="download")return r.status==="done"?"\u5DF2\u4E0B\u8F7D":r.status==="error"||r.status==="interrupted"?r.error||"\u4E0B\u8F7D\u5931\u8D25":`\u4E0B\u8F7D\u4E2D${r.progress?` ${r.progress}%`:""}`;let i=r.progress?.percent,s=r.chunks?.total?` \xB7 ${r.chunks.done}/${r.chunks.total} \u5757`:"";return r.status==="done"?`\u5B8C\u6210${r.lineCount?` \xB7 ${r.lineCount} \u884C`:""}${r.language?` \xB7 ${r.language}`:""}`:r.status==="error"||r.status==="interrupted"?r.error||"\u5931\u8D25":r.status==="cancelled"?r.error||"\u5DF2\u53D6\u6D88":r.status==="queued"?"\u6392\u961F\u4E2D":`${r.stage==="translating"?"\u81EA\u52A8\u7FFB\u8BD1\u4E2D":r.stage==="diarizing"?"\u8BC6\u522B\u8BF4\u8BDD\u4EBA":r.stage==="merging"?"\u5408\u5E76\u5B57\u5E55":r.stage==="preparing"?"\u51C6\u5907\u97F3\u9891":r.stage==="cancelling"?"\u6B63\u5728\u53D6\u6D88":"\u8F6C\u5199\u4E2D"}${i!=null?` ${i}%`:""}${s}`}var D="/podwave/api",Ls=[.5,.75,1,1.25,1.5,1.75,2],Ps=t.default.memo(function({visible:i,progress:s,currentId:p,playing:u,batchMode:v,selected:w,onOpenEpisode:$,onToggleSelected:x,onToggleFavorite:S}){return t.default.createElement("div",{className:"episode-list"},i.map((M,O)=>{let L=s[M.id],T=L&&M.duration?L.position/M.duration:0,y=T>=.97,I=Math.min(100,Math.max(0,T*100)),B=p===M.id;return t.default.createElement("button",{key:M.id,className:`row ${B?"is-current":""} ${y?"is-finished":""} ${v&&w.includes(M.id)?"is-selected":""}`,onClick:()=>v?x(M.id):$(M,!0)},t.default.createElement("span",{className:"col-index row-index"},v?w.includes(M.id)?t.default.createElement("span",{className:"row-check"},t.default.createElement(ae,{name:"check",size:14})):null:B&&u?t.default.createElement("span",{className:"playing-bars"},t.default.createElement("i",null),t.default.createElement("i",null),t.default.createElement("i",null)):O+1),t.default.createElement("span",{className:"row-main"},t.default.createElement(Go,{item:M,size:40}),t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},M.title),t.default.createElement("span",{className:"row-meta"},t.default.createElement("span",{className:"row-meta-text"},M.artist,M.album?` \xB7 ${M.album}`:""," \xB7 ",Yo(M.mtime)),M.hasTranscript?t.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,M.hasTranslation?t.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null))),t.default.createElement("span",{className:"col-duration row-duration"},Nn(M.duration)),t.default.createElement("span",{className:`row-star ${M.favorite?"is-on":""}`,role:"button",title:M.favorite?"\u53D6\u6D88\u6536\u85CF":"\u6536\u85CF",onClick:G=>{G.stopPropagation(),S(M)}},"\u2605"),t.default.createElement("span",{className:"col-progress row-progress"},y?t.default.createElement("span",{className:"finished-mark"},t.default.createElement(ae,{name:"check",size:14})," \u5DF2\u64AD\u5B8C"):I>0?t.default.createElement("span",{className:"mini-track"},t.default.createElement("span",{style:{width:`${I}%`}})):null))}))});async function ze(r){let i=await fetch(r);if(!i.ok){let s=await i.json().catch(()=>({}));throw new Error(s.error||i.statusText)}return i.json()}async function se(r,i,s){let p=await fetch(r,{method:i,headers:s?{"Content-Type":"application/json"}:void 0,body:s?JSON.stringify(s):void 0});if(!p.ok){let u=await p.json().catch(()=>({}));throw new Error(u.error||p.statusText)}return p.json()}async function Is(r,i=1200){let s=await createImageBitmap(r),p=Math.min(1,i/Math.max(s.width,s.height)),u=Math.max(1,Math.round(s.width*p)),v=Math.max(1,Math.round(s.height*p)),w=document.createElement("canvas");w.width=u,w.height=v;let $=w.getContext("2d");$.fillStyle="#16161a",$.fillRect(0,0,u,v),$.drawImage(s,0,0,u,v),typeof s.close=="function"&&s.close();let x=await new Promise(S=>w.toBlob(S,"image/jpeg",.9));if(!x)throw new Error("\u8FD9\u5F20\u56FE\u8BFB\u4E0D\u51FA\u6765\uFF0C\u6362\u4E00\u5F20\u8BD5\u8BD5");return x}function za(){let{mode:r,setMode:i}=Sn(),[s,p]=(0,t.useState)([]),[u,v]=(0,t.useState)([]),[w,$]=(0,t.useState)({}),[x,S]=(0,t.useState)(""),[M,O]=(0,t.useState)(""),L=(0,t.useRef)(!1),[T,y]=(0,t.useState)(!1),I=(0,t.useRef)(null),[B,G]=(0,t.useState)({}),[ue,J]=(0,t.useState)({running:!1}),[ie,Ee]=(0,t.useState)({rate:1,volume:.9,lastEpisodeId:null}),[Le,Pe]=(0,t.useState)(!1),[He,be]=(0,t.useState)(!1),[le,fe]=(0,t.useState)(0),[he,Oe]=(0,t.useState)(0),[ee,de]=(0,t.useState)(0),[z,F]=(0,t.useState)(!1),[K,xe]=(0,t.useState)(""),[Se,Ne]=(0,t.useState)([]),[je,Xe]=(0,t.useState)("recent"),[ve,pt]=(0,t.useState)("all"),[U,te]=(0,t.useState)(""),[et,h]=(0,t.useState)(""),[Y,we]=(0,t.useState)("all"),[me,Me]=(0,t.useState)(null),[V,Ge]=(0,t.useState)(null),[$e,P]=(0,t.useState)(!1),[q,pe]=(0,t.useState)(0),[Te,g]=(0,t.useState)(0),[W,It]=(0,t.useState)(!0),[Dn,Wt]=(0,t.useState)(!1),[Ro,At]=(0,t.useState)(""),[en,Mo]=(0,t.useState)(""),[oe,Ye]=(0,t.useState)(null),[Be,qt]=(0,t.useState)("none"),[To,Do]=(0,t.useState)(null),[ct,Rn]=(0,t.useState)(null),Eo=(0,t.useRef)(new Set),[Ot,Jt]=(0,t.useState)(15),[Ue,po]=(0,t.useState)({width:null,height:null}),[Lo,Xt]=(0,t.useState)(null),co=(0,t.useRef)(null),[tn,uo]=(0,t.useState)(!1),[Po,vo]=(0,t.useState)(0),[mo,ut]=(0,t.useState)(""),[xt,Ve]=(0,t.useState)(!1),[yt,on]=(0,t.useState)(!0),[En,kt]=(0,t.useState)(null),[De,go]=(0,t.useState)("zh"),[nn,ea]=(0,t.useState)(!0),[Nt,$t]=(0,t.useState)({status:"none"}),[an,Ln]=(0,t.useState)([]),[ta,fo]=(0,t.useState)(""),[rn,sn]=(0,t.useState)(!1),[ln,re]=(0,t.useState)(!1),[rt,dn]=(0,t.useState)(null),[Io,Yt]=(0,t.useState)(!1),[Zt,Ao]=(0,t.useState)([]),[Oo,Gt]=(0,t.useState)(!1),[tt,zt]=(0,t.useState)([]),[vt,mt]=(0,t.useState)(null),[ho,Bo]=(0,t.useState)(""),[pn,Qt]=(0,t.useState)([]),[Q,st]=(0,t.useState)("idle"),[cn,Bt]=(0,t.useState)([]),[ne,Ft]=(0,t.useState)(""),[ye,Rt]=(0,t.useState)(""),[wo,bo]=(0,t.useState)(0),[oa,eo]=(0,t.useState)(0),[to,un]=(0,t.useState)(0),[oo,no]=(0,t.useState)(""),[jt,Ut]=(0,t.useState)(!1),[it,Ct]=(0,t.useState)(!1),[Sa,Pn]=(0,t.useState)(null),[vn,na]=(0,t.useState)(!0),[aa,ao]=(0,t.useState)(!1),[Ma,Fo]=(0,t.useState)(.78),[Ta,mn]=(0,t.useState)(18),[Da,In]=(0,t.useState)(780),[An,St]=(0,t.useState)("bilingual"),Ie=(0,t.useRef)(null),Mt=(0,t.useRef)(""),gn=(0,t.useRef)(null),R=(0,t.useRef)(null),fn=(0,t.useRef)(null),Qe=(0,t.useRef)(0),Tt=(0,t.useRef)(ie),gt=(0,t.useRef)(0),On=(0,t.useRef)(0),hn=(0,t.useRef)(0),Bn=(0,t.useRef)(0),jo=(0,t.useRef)(!1),Uo=(0,t.useRef)(!1),Ht=(0,t.useRef)(null),Dt=(0,t.useRef)([]),Ho=(0,t.useRef)(!1),qe=(0,t.useRef)(""),a=(0,t.useRef)([]),d=(0,t.useRef)(0),b=(0,t.useRef)(0),Z=(0,t.useRef)(0),ft=(0,t.useRef)(!0),Vt=(0,t.useRef)(0),Vo=(0,t.useRef)(De),wn=(0,t.useRef)(nn);(0,t.useEffect)(()=>{be(!1),me&&on(!0)},[me]),(0,t.useEffect)(()=>{Tt.current=ie},[ie]),(0,t.useEffect)(()=>{R.current=V},[V]),(0,t.useEffect)(()=>{fn.current=oe},[oe]),(0,t.useEffect)(()=>{Qe.current=Te},[Te]),(0,t.useEffect)(()=>{Vo.current=De},[De]),(0,t.useEffect)(()=>{wn.current=nn},[nn]);let Et=(0,t.useCallback)(async()=>{try{let e=await ze(`${D}/live/history`);Ln(Array.isArray(e?.items)?e.items:[])}catch{}},[]);(0,t.useEffect)(()=>{Et()},[Et]),(0,t.useEffect)(()=>{let e=!1;return ze(`${D}/transcribe/settings`).then(n=>{e||Rn(n||null)}).catch(()=>{}),()=>{e=!0}},[]),(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let n=await ze(`${D}/ui-settings`);!e&&n&&(sn(!!n.sidebarCollapsed),Number.isFinite(Number(n.subtitleSize))&&Jt(Number(n.subtitleSize)),po({width:Number.isFinite(Number(n.transcriptW))&&n.transcriptW!==null?Number(n.transcriptW):null,height:Number.isFinite(Number(n.transcriptH))&&n.transcriptH!==null?Number(n.transcriptH):null}),Number.isFinite(Number(n.episodeLeftW))&&n.episodeLeftW!==null&&Xt(Number(n.episodeLeftW)),typeof n.autoShowTranslation=="boolean"&&ea(n.autoShowTranslation),(n.translateTarget===""||n.translateTarget==="zh"||n.translateTarget==="en")&&go(n.translateTarget))}catch{}})(),()=>{e=!0}},[]);let ke=(0,t.useCallback)(e=>{fetch(`${D}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})},[]),bn=(0,t.useCallback)(e=>{let n=Math.max(12,Math.min(42,Math.round(Number(e)||15)));Jt(n),ke({subtitleSize:n})},[ke]),_o=(0,t.useCallback)((e,n,l)=>{let c={width:e??null,height:n??null};po(c),l&&ke({transcriptW:c.width,transcriptH:c.height})},[ke]),xo=(0,t.useRef)(null),Ko=(0,t.useRef)(null),Ea=e=>{let n=xo.current;return n?Math.round(Math.min(460,Math.max(140,n.width+(e.clientX-n.startX)))):null},Mr=e=>{if(e.button!==void 0&&e.button!==0)return;let n=Ko.current;n&&(e.preventDefault(),xo.current={startX:e.clientX,width:n.getBoundingClientRect().width},e.currentTarget.setPointerCapture?.(e.pointerId))},Tr=e=>{let n=Ea(e);n!=null&&Xt(n)},La=e=>{if(!xo.current)return;let n=Ea(e);xo.current=null,e.currentTarget.releasePointerCapture?.(e.pointerId),n!=null&&(Xt(n),ke({episodeLeftW:n}))},Dr=()=>{Xt(null),ke({episodeLeftW:null})},Er=()=>co.current?.click(),Lr=async e=>{if(!(!e||!me)){uo(!0);try{let n=await Is(e),l=await fetch(`${D}/episodes/${encodeURIComponent(me)}/cover`,{method:"POST",headers:{"content-type":"image/jpeg"},body:n});if(!l.ok){let c=await l.json().catch(()=>({}));throw new Error(c.error||"\u6362\u5C01\u9762\u5931\u8D25")}await _e(),C("\u5C01\u9762\u5DF2\u66F4\u65B0")}catch(n){C(String(n.message||n))}finally{uo(!1)}}},Pr=async()=>{if(me){uo(!0);try{let e=await fetch(`${D}/episodes/${encodeURIComponent(me)}/cover`,{method:"DELETE"});if(!e.ok){let n=await e.json().catch(()=>({}));throw new Error(n.error||"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762\u5931\u8D25")}await _e(),C("\u5DF2\u6062\u590D\u9ED8\u8BA4\u5C01\u9762")}catch(e){C(String(e.message||e))}finally{uo(!1)}}},Pa=(0,t.useCallback)(()=>{sn(e=>{let n=!e;return fetch(`${D}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({sidebarCollapsed:n})}).catch(()=>{}),n})},[]),C=(0,t.useCallback)(e=>{Mo(e),window.clearTimeout(Bn.current),Bn.current=window.setTimeout(()=>Mo(""),2600)},[]);(0,t.useEffect)(()=>{if(Q!=="listening"&&Q!=="asking")return;eo(Date.now());let e=window.setInterval(()=>eo(Date.now()),1e3);return()=>window.clearInterval(e)},[Q]),(0,t.useEffect)(()=>{if(Q!=="listening")return;let e=window.setInterval(()=>un(d.current),200);return()=>window.clearInterval(e)},[Q]),(0,t.useEffect)(()=>{if(Q!=="listening"||it)return;let e=window.setInterval(()=>{let n=Date.now()-(b.current||0);n>6e3&&a.current.length===0?no("\u6CA1\u6536\u5230\u58F0\u97F3\u3002\u7CFB\u7EDF\u8F93\u51FA\u8981\u9009\u300C\u591A\u8F93\u51FA\u8BBE\u5907\u300D\uFF08\u626C\u58F0\u5668 + BlackHole 2ch\uFF09\uFF0C\u53EA\u9009\u626C\u58F0\u5668\u7684\u8BDD\u63D2\u4EF6\u542C\u4E0D\u5230"):n<1500&&no("")},1200);return()=>window.clearInterval(e)},[Q,it]);let _t=(0,t.useCallback)(e=>{fetch(`${D}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"update",payload:e})}).catch(()=>{})},[]),Ia=(0,t.useCallback)(async()=>{if(!Ho.current){Ho.current=!0;try{for(;Dt.current.length;){let e=Dt.current.shift(),n=qe.current;if(!n)break;try{let l=await fetch(`${D}/live/segment?session=${encodeURIComponent(n)}&start=${e.start}&end=${e.end}`,{method:"POST",headers:{"content-type":"audio/wav"},body:e.wav}),c=await l.json().catch(()=>({}));if(!l.ok)throw new Error(c.error||l.statusText);if(c.lines?.length){a.current=[...a.current,...c.lines],Bt(a.current);let f=a.current,A=f[f.length-1],X=f[f.length-2];_t({text:A?.text||"",translation:A?.translations?.zh||A?.translations?.en||"",previous:X?.text||"",previousTranslation:X?.translations?.zh||X?.translations?.en||"",status:"listening",hint:""})}Ft(c.lastError||"")}catch(l){Ft(l.message||String(l))}}}finally{Ho.current=!1}}},[_t]),Ks=(0,t.useCallback)(e=>{Number.isFinite(Number(e.opacity))&&Fo(Number(e.opacity)),Number.isFinite(Number(e.fontSize))&&mn(Number(e.fontSize)),Number.isFinite(Number(e.width))&&In(Number(e.width)),_t(e),window.clearTimeout(Vt.current),Vt.current=window.setTimeout(()=>{se(`${D}/live/settings`,"PUT",e).catch(()=>{})},600)},[_t]),yo=(0,t.useCallback)(async e=>{st("saving");let n=qe.current;qe.current="",fetch(`${D}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{});try{(await se(`${D}/live/stop`,"POST",{session:n,save:!!e})).saved?(Et(),C("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u5728\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u67E5\u770B")):C("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u7ED3\u675F")}catch(l){C(`\u7ED3\u675F\u5B9E\u65F6\u5B57\u5E55\u5931\u8D25\uFF1A${l.message||l}`)}finally{fetch(`${D}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{}),Ut(!1),Ct(!1),ao(!1),Z.current=0,Dt.current=[],a.current=[],st("idle"),Bt([]),fo(""),Ft(""),Rt(""),bo(0)}},[C,Et]),Aa=(0,t.useCallback)(async()=>{if(it){try{await se(`${D}/live/tap`,"POST",{action:"stop",keep:!0})}catch{}try{let l=await ze(`${D}/live/lines?since=${Z.current}`);Array.isArray(l?.lines)&&l.lines.length&&(a.current=[...a.current,...l.lines],Bt(a.current),Z.current=a.current[a.current.length-1]?.id||Z.current)}catch{}a.current.length?await yo(vn):await yo(!1);return}let e=Ht.current;Ht.current=null,e&&await e.stop().catch(()=>{});let n=Date.now()+5e3;for(;(Dt.current.length||Ho.current)&&Date.now()<n;)await new Promise(l=>setTimeout(l,150));a.current.length&&!jt?st("asking"):await yo(a.current.length?vn:!1)},[yo,jt,vn,it]);(0,t.useEffect)(()=>{if(!it&&!jt||Q!=="listening")return;let e=!1,n=window.setInterval(async()=>{try{let l=await ze(`${D}/live/lines?since=${Z.current}`);if(e)return;if(it){let c=!1,f=[...a.current];if(Array.isArray(l?.lines)&&l.lines.length){for(let A of l.lines)f.some(X=>X.id===A.id)||f.push(A);c=!0}if(Array.isArray(l?.recent)&&l.recent.length)for(let A of l.recent){let X=f.findIndex(ge=>ge.id===A.id);X>=0&&A.translations&&JSON.stringify(f[X].translations)!==JSON.stringify(A.translations)&&(f[X]={...f[X],translations:A.translations},c=!0)}c&&(a.current=f,Bt(f),Z.current=f[f.length-1]?.id||Z.current),fo(typeof l?.draft=="string"?l.draft:""),["original","bilingual","translation"].includes(l?.displayMode)&&St(l.displayMode),Number.isFinite(Number(l?.level))&&(d.current=Number(l.level),Number(l.level)>.004&&(b.current=Date.now())),typeof l?.hint=="string"&&l.hint!==oo&&no(l.hint),l?.lastError&&Ft(String(l.lastError))}if(l?.alive===!1){let c=Ht.current;Ht.current=null,c&&c.stop().catch(()=>{}),qe.current="",Dt.current=[],Z.current=0,a.current=[],Bt([]),fo(""),Ut(!1),Ct(!1),ao(!1),st("idle"),Rt(""),bo(0),no(""),Et()}}catch{}},500);return()=>{e=!0,window.clearInterval(n)}},[it,jt,Q,oo,Et]);let Ir=(0,t.useCallback)(e=>{["original","bilingual","translation"].includes(e)&&(St(e),_t({displayMode:e}),se(`${D}/live/settings`,"PUT",{displayMode:e}).catch(()=>{}))},[_t]),Oa=(0,t.useCallback)(async(e={})=>{try{let n=Number.isFinite(Number(e.opacity))?Number(e.opacity):.78,l=Number.isFinite(Number(e.fontSize))?Number(e.fontSize):18,c=Number.isFinite(Number(e.width))?Number(e.width):780,f=Number.isFinite(Number(e.height))&&Number(e.height)>=88?Number(e.height):0,A=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";Fo(n),mn(l),In(c),St(A);let X=await se(`${D}/live/window`,"POST",{action:"open"});if(X?.ok)return Ut(!0),_t({text:"",status:"listening",hint:"\u542C\u7740\u5462\uFF0C\u64AD\u653E\u58F0\u97F3\u5C31\u4F1A\u51FA\u5B57\u5E55",opacity:n,fontSize:l,width:c,height:f,displayMode:A,saveOnStop:ft.current}),!0;Ut(!1),X?.error&&C(`\u72EC\u7ACB\u5B57\u5E55\u7A97\u6CA1\u6253\u5F00\uFF0C\u5B57\u5E55\u663E\u793A\u5728\u5361\u7247\u91CC\uFF1A${X.error}`)}catch{Ut(!1)}return!1},[C,_t]),Ar=(0,t.useCallback)(async()=>{if(!(Q==="starting"||Q==="listening")){Ft(""),Bt([]),a.current=[],st("starting");try{let e=await ze(`${D}/live`);na(e.saveOnStop!==!1),ft.current=e.saveOnStop!==!1;let n=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";if(St(n),!e.ready)throw new Error("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u7EBF\u4E0A\u8BED\u97F3\u8BC6\u522B\u901A\u9053\u3002\u8BF7\u5148\u5728 DSH \u767B\u5F55 DeepSeek \u8D26\u53F7\uFF0C\u6216\u5728\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u68C0\u67E5\u8F6C\u5199\u901A\u9053");let l=e.deviceId||"",c=e.deviceLabel||"";if(!l){let ge=await mr().catch(()=>[]),Re=ya(ge);Re&&(l=Re.deviceId,c=Re.label||"")}if(e.tap?.supported!==!1&&e.source!=="browser"){ao(!0);try{let ge=await se(`${D}/live/tap`,"POST",{target:e.target||"zh",displayMode:n,chunkMs:200});if(ge?.ok){Pn(ge),Ct(!0),qe.current=ge.session?.id||"",Rt("\u7CFB\u7EDF\u97F3\u9891"),bo(Date.now()),st("listening"),b.current=Date.now(),await Oa(e)||ao(!1);return}ao(!1),C(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${ge?.error||"\u672A\u77E5\u539F\u56E0"}`)}catch(ge){ao(!1),C(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${ge.message||ge}`)}}Ct(!1);let A=await se(`${D}/live/start`,"POST",{target:e.target||"zh",displayMode:n});if(!A?.session?.id)throw new Error("\u5BBF\u4E3B\u6CA1\u7ED9\u51FA\u4F1A\u8BDD id");qe.current=A.session.id;let X=await gr({deviceId:l,onLevel:ge=>{d.current=ge,ge>.004&&(b.current=Date.now())},onSegment:ge=>{Dt.current.length>8&&Dt.current.shift(),Dt.current.push(ge),Ia()}});Ht.current=X,Rt(X.label||c||"\u7CFB\u7EDF\u58F0\u97F3"),bo(Date.now()),st("listening"),b.current=Date.now(),await Oa(e),l&&(l!==e.deviceId||(X.label||c)!==e.deviceLabel)&&se(`${D}/live/settings`,"PUT",{deviceId:l,deviceLabel:X.label||c}).catch(()=>{})}catch(e){qe.current&&se(`${D}/live/stop`,"POST",{session:qe.current,save:!1}).catch(()=>{}),qe.current="",Ht.current=null,st("idle");let n=e.message||String(e);Ft(n),C(`\u5B9E\u65F6\u5B57\u5E55\u6CA1\u8D77\u6765\uFF1A${n}`)}}},[C,Q,Ia,_t,Ot]),_e=(0,t.useCallback)(async()=>{let e=await ze(`${D}/episodes`);return p(e.items||[]),v(e.folders||[]),$(e.folderNames||{}),G(e.progress||{}),J(e.scan||{running:!1}),e},[]);(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let n=await ze(`${D}/health`).catch(()=>({}));n.mediaBase&&(Mt.current=n.mediaBase);let l=await ze(`${D}/state`);if(e)return;Ee(l.settings),v(l.folders||[]),$(l.folderNames||{});let c=await ze(`${D}/live/lines?since=0`).catch(()=>null);!e&&(c?.alive||c?.windowOpen||c?.running)&&(Ct(!!c?.running),Ut(!!c?.windowOpen),bo(Date.now()),st("listening"));let f=await _e();if(e)return;let A=l.settings?.lastEpisodeId,X=A?(f.items||[]).find(ge=>ge.id===A):null;if(X){Ge(X),g(X.duration||0);let ge=f.progress?.[X.id]?.position||0;gt.current=ge>5?ge:0,pe(gt.current);let Re=Ie.current;Re&&(Re.src=Mt.current?`${Mt.current}/episodes/${X.id}/audio`:`${D}/episodes/${X.id}/audio`,Re.load(),Re.playbackRate=l.settings?.rate||1,Re.volume=l.settings?.volume??.9)}It(!1),jo.current=!0}catch(n){e||(At(n.message),It(!1))}})(),()=>{e=!0}},[_e]),(0,t.useEffect)(()=>{if(!ue.running)return;let e=setInterval(()=>{_e().catch(()=>{})},1500);return()=>clearInterval(e)},[ue.running,_e]),(0,t.useEffect)(()=>{let e=!1;if(Ye(null),Do(null),ut(""),vo(0),!V?.id)return qt("none"),()=>{e=!0};let n=V.id;return(async()=>{try{let l=await ze(`${D}/episodes/${n}/transcript`);if(e)return;if(qt(l.status),dn(l.status==="queued"||l.status==="running"?l:null),l.status==="done"&&l.transcript){if(Ye(l.transcript),wn.current&&!Vo.current){let c=Object.keys(l.transcript.providers||{}).filter(f=>f&&f!=="_provider")[0]||(l.transcript.lines?.some(f=>f.translations?.zh)?"zh":l.transcript.lines?.some(f=>f.translations?.en)?"en":"");c&&go(c)}}else l.status==="queued"||l.status==="running"?(vo(l.elapsedMs||0),l.transcript&&Ye(l.transcript)):l.status==="error"&&ut(l.error||"\u8F6C\u5199\u5931\u8D25");Do(n)}catch(l){e||(ut(l.message),Do(n))}})(),()=>{e=!0}},[V?.id]),(0,t.useEffect)(()=>{ze(`${D}/translate/settings`).then(kt).catch(()=>{})},[]),(0,t.useEffect)(()=>{let e=!1,n=V?.id;return!n||!De?($t({status:"none"}),()=>{e=!0}):((async()=>{try{let l=await ze(`${D}/episodes/${n}/translate?target=${De}`);e||$t(l)}catch{e||$t({status:"none"})}})(),()=>{e=!0})},[V?.id,De]),(0,t.useEffect)(()=>{if(Be!=="queued"&&Be!=="running")return;let e=!1,n=setInterval(async()=>{let l=R.current?.id;if(l)try{let c=await ze(`${D}/episodes/${l}/transcript`);if(e)return;qt(c.status),dn(c.status==="queued"||c.status==="running"?c:null),vo(c.elapsedMs||0),(c.status==="queued"||c.status==="running")&&c.transcript?Ye(c.transcript):c.status==="done"&&c.transcript?(Ye(c.transcript),Ve(!0),_e().catch(()=>{}),C("\u8F6C\u5199\u5B8C\u6210")):c.status==="error"&&ut(c.error||"\u8F6C\u5199\u5931\u8D25")}catch{}},2e3);return()=>{e=!0,clearInterval(n)}},[Be,C]),(0,t.useEffect)(()=>{if(Nt.status!=="running"&&Nt.status!=="queued")return;let e=!1,n=async c=>{let f=await ze(`${D}/episodes/${c}/translate?target=${De}`);if(!e){$t(f),f.status==="done"&&(_e().catch(()=>{}),C("\u7FFB\u8BD1\u5B8C\u6210"));try{let A=await ze(`${D}/episodes/${c}/transcript`);!e&&A.transcript&&Ye(A.transcript)}catch{}}},l=setInterval(()=>{let c=R.current?.id;c&&n(c).catch(()=>{})},2e3);return()=>{e=!0,clearInterval(l)}},[Nt.status,De,C]);let xn=(0,t.useMemo)(()=>Zt.filter(e=>e.status==="queued"||e.status==="running"),[Zt]),Ba=xn.length>0,Fa=(0,t.useCallback)(async()=>{let e=await ze(`${D}/jobs`);return Ao(e.items||[]),e.items||[]},[]);(0,t.useEffect)(()=>{let e=!1,n=async()=>{try{let c=await ze(`${D}/jobs`);e||Ao(c.items||[])}catch{}};n();let l=setInterval(n,Io||Ba?2500:2e4);return()=>{e=!0,clearInterval(l)}},[Io,Ba]),(0,t.useEffect)(()=>{let e=new Set(Zt.filter(l=>l.type==="transcribe"&&l.status==="done").map(l=>`${l.key}:${l.finishedAt||""}`));if(I.current===null){I.current=e;return}let n=!1;for(let l of e)if(!I.current.has(l)){n=!0;break}I.current=e,n&&_e().catch(()=>{})},[Zt,_e]);let ko=(0,t.useCallback)((e,n,l,c=!1)=>{if(!e)return;let f=Date.now();!c&&f-hn.current<4e3||(hn.current=f,se(`${D}/progress/${e}`,"PUT",{position:n,duration:l}).catch(()=>{}),G(A=>({...A,[e]:{position:n,duration:l,updatedAt:f}})))},[]),ro=(0,t.useCallback)(e=>{Ee(n=>({...n,...e})),se(`${D}/settings`,"PATCH",e).catch(()=>{})},[]);(0,t.useEffect)(()=>{if(!$e||!V||To!==V.id||ct?.realtime===!1||ct?.provider==="local"||Be==="done"||Be==="queued"||Be==="running"||oe&&!oe.partial)return;let e=V.id;Eo.current.has(e)||(Eo.current.add(e),se(`${D}/episodes/${e}/transcribe`,"POST",{realtime:!0}).then(n=>{n?.status==="queued"&&qt("queued")}).catch(()=>{}))},[$e,V,To,oe,Be,ct]);let yn=(0,t.useCallback)(async()=>{let e=R.current;if(!e)return;ut(""),Ve(!0);let n=fn.current,l=!!n&&!n.partial;if(l){let c=Array.isArray(n.lines)?n.lines.length:0,f=(ct?.provider||"api")==="api",A=[`\u91CD\u65B0\u8F6C\u5199\u8FD9\u4E00\u96C6\uFF1F\u73B0\u6709\u5B57\u5E55\uFF08${c} \u884C\uFF09\u4F1A\u88AB\u8986\u76D6\u3002`,"",f?"\u8D70\u4E91\u7AEF\u8F6C\u5199\uFF0C\u4F1A\u91CD\u65B0\u8BA1\u8D39\u4E00\u6B21\u3002":"\u8D70\u672C\u5730\u6A21\u578B\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u82B1\u94B1\uFF0C\u4F46\u4F1A\u5360 CPU/GPU\u3002"].join(`
`);if(!await wt({title:"\u91CD\u65B0\u8F6C\u5199",message:A,confirmLabel:"\u91CD\u65B0\u8F6C\u5199"}))return}try{let c=await se(`${D}/episodes/${e.id}/transcribe`,"POST",l?{force:!0}:{});qt(c.status||"queued"),l&&C("\u91CD\u65B0\u8F6C\u5199\u5DF2\u5F00\u59CB")}catch(c){ut(c.message)}},[C,ct]),Or=(0,t.useCallback)(()=>{if(me){on(e=>!e);return}if(xt){Ve(!1);return}if(oe||Be==="queued"||Be==="running"){Ve(!0);return}yn()},[me,xt,oe,Be,yn]),ra=(0,t.useCallback)(async()=>{if(R.current)try{await se(`${D}/episodes/${R.current.id}/transcribe/cancel`,"POST",{}),C("\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026")}catch(e){ut(e.message)}},[C]),sa=(0,t.useCallback)(async(e,n)=>{try{if(n==="cancel"){let c=await se(`${D}/episodes/${e.episodeId}/transcribe/cancel`,"POST",{});c?.status==="none"?C("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):C(c?.status==="cancelling"?"\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026":"\u5DF2\u53D6\u6D88\u8F6C\u5199")}else n==="retry"?await se(`${D}/episodes/${e.episodeId}/transcribe`,"POST",{resume:!0}):n==="clear"&&await se(`${D}/jobs`,"DELETE",{key:e.key})}catch(c){C(`\u64CD\u4F5C\u5931\u8D25\uFF1A${c.message}`)}let l=await ze(`${D}/jobs`).catch(()=>({items:[]}));Ao(l.items||[])},[C]),No=(0,t.useCallback)(async(e,{force:n=!1,openJobs:l=!1}={})=>{let c=[...new Set(e)];if(!c.length)return null;try{let f=await se(`${D}/transcribe/batch`,"POST",n?{ids:c,force:!0}:{ids:c});if(await Fa().catch(()=>{}),f.queued>0&&l&&Yt(!0),f.queued===0&&f.errors?.length){let A=f.errors[0]?.error||"\u8F6C\u5199\u542F\u52A8\u5931\u8D25";At(A),C(A)}else C(`\u5DF2\u6392\u961F ${f.queued} \u96C6${f.skipped?`\uFF0C\u8DF3\u8FC7 ${f.skipped} \u96C6`:""}${f.errors?.length?`\uFF0C\u5931\u8D25 ${f.errors.length} \u96C6`:""}`);return zt([]),Gt(!1),f}catch(f){return C(f.message),null}},[C,Fa]),Br=(0,t.useCallback)(e=>{zt(n=>n.includes(e)?n.filter(l=>l!==e):[...n,e])},[]),so=(0,t.useCallback)(async(e,n,l)=>{try{let c=await se(`${D}${e}`,n,l||{});return c?.transcript&&Ye(c.transcript),c}catch(c){return C(c.message),null}},[C]),ja=(0,t.useCallback)(e=>{mt(e.id),Bo(e.text),Qt([])},[]),Ua=(0,t.useCallback)(async e=>{if(!oe)return;await so(`/episodes/${oe.id}/transcript/lines/${e??vt}`,"PUT",{text:ho})&&(mt(null),C("\u8FD9\u4E00\u884C\u5DF2\u4FDD\u5B58"))},[oe,vt,ho,so,C]),Ha=(0,t.useCallback)(async(e,n)=>{if(!oe)return;await so(`/episodes/${oe.id}/transcript/lines/${e??vt}/split`,"POST",{offset:n})&&(mt(null),C("\u5DF2\u62C6\u6210\u4E24\u884C"))},[oe,vt,so,C]),Va=(0,t.useCallback)(async e=>{if(!oe)return;await so(`/episodes/${oe.id}/transcript/lines/${e}/merge`,"POST",{})&&C("\u5DF2\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76")},[oe,so,C]),_a=(0,t.useCallback)(async()=>{if(!oe)return;let e=await so(`/episodes/${oe.id}/transcript/resegment`,"POST",{});e&&(e.cleared?($t({status:"none",missing:e.after}),C(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C\uFF0C\u65E7\u8BD1\u6587\u5DF2\u5907\u4EFD\uFF0C\u9700\u8981\u91CD\u65B0\u7FFB\u8BD1`)):C(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C`))},[oe,so,C]),Ka=(0,t.useCallback)(async()=>{if(oe)try{let e=await ze(`${D}/episodes/${oe.id}/transcript/validate`);Qt(e.issues||[]),C(e.ok?"\u5B57\u5E55\u6821\u9A8C\u901A\u8FC7":`\u53D1\u73B0 ${(e.issues||[]).length} \u4E2A\u95EE\u9898`)}catch(e){C(e.message)}},[oe,C]),Fn=(0,t.useCallback)(async()=>{let e=R.current?.id;if(!e)return;let n=await ze(`${D}/episodes/${e}/transcript`);n.transcript&&Ye(n.transcript)},[]),jn=(0,t.useCallback)(async(e=!1)=>{let n=R.current?.id,l=De;if(!(!n||!l)&&!(!e&&(Nt.status==="running"||Nt.status==="queued"))){$t({status:"running"});try{let c=await se(`${D}/episodes/${n}/translate`,"POST",{target:l,force:e});$t(c),c.skipped?C(c.reason||"\u8FD9\u4E00\u96C6\u4E0D\u9700\u8981\u7FFB\u8BD1"):c.status==="done"&&(await Fn(),C(e?"\u91CD\u65B0\u7FFB\u8BD1\u5B8C\u6210":"\u7FFB\u8BD1\u5B8C\u6210"))}catch(c){$t(f=>({...f,status:"error",error:c.message}))}}},[De,Nt.status,Fn,C]),Wa=(0,t.useCallback)(()=>jn(!1),[jn]),qa=(0,t.useCallback)(async()=>{await wt({title:"\u91CD\u65B0\u7FFB\u8BD1\u6574\u7BC7",message:`\u73B0\u6709\u7684 ${De==="en"?"English":"\u4E2D\u6587"} \u8BD1\u6587\u4F1A\u88AB\u5168\u90E8\u8986\u76D6\u91CD\u7FFB\u4E00\u904D\uFF0C\u6309\u6574\u7BC7\u8BA1\u8D39\u3002
\u53EA\u60F3\u6539\u67D0\u4E00\u884C\u7684\u8BDD\uFF0C\u70B9\u90A3\u4E00\u884C\u7684 \u270E\uFF0C\u91CC\u9762\u6709\u300C\u91CD\u7FFB\u300D\u3002`,confirmLabel:"\u8986\u76D6\u91CD\u7FFB"})&&jn(!0)},[jn,De]),Ja=(0,t.useCallback)(async e=>{let n=R.current?.id;if(!(!n||!De||!e?.id))try{await se(`${D}/episodes/${n}/translate/line`,"POST",{lineId:e.id,target:De}),await Fn(),C("\u8FD9\u4E00\u884C\u5DF2\u91CD\u7FFB")}catch(l){C(l.message||"\u91CD\u7FFB\u5931\u8D25")}},[De,Fn,C]),Xa=(0,t.useCallback)(e=>{let n=e||"";go(n),ke({translateTarget:n})},[ke]),Fr=async()=>{if(ce?.eid)try{await fetch(`${D}/xyz/open-web`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:`https://www.xiaoyuzhoufm.com/episode/${ce.eid}`})})}catch{C("\u65E0\u6CD5\u6253\u5F00\u6D4F\u89C8\u5668")}},jr=(0,t.useCallback)(e=>{let n=!e.favorite;p(l=>l.map(c=>c.id===e.id?{...c,favorite:n}:c)),se(`${D}/episodes/${e.id}/favorite`,"PUT",{favorite:n}).catch(l=>C(l.message))},[C]),Ya=async e=>{if(e.length&&await wt({title:"\u79FB\u9664\u5355\u96C6",message:`\u4ECE\u64AD\u653E\u5668\u79FB\u9664 ${e.length} \u96C6\uFF1F\u53EA\u5220\u7D22\u5F15\uFF0C\u4E0D\u4F1A\u52A8\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})){for(let n of e)try{await fetch(`${D}/episodes/${n}`,{method:"DELETE"})}catch{}p(n=>n.filter(l=>!e.includes(l.id))),zt([]),e.includes(me)&&Me(null),C(`\u5DF2\u79FB\u9664 ${e.length} \u96C6\uFF0C\u6E90\u6587\u4EF6\u672A\u52A8`)}},lt=(0,t.useMemo)(()=>{let e=[...s];return je==="title"?e.sort((n,l)=>n.title.localeCompare(l.title,"zh-Hans-CN")):je==="duration"?e.sort((n,l)=>(l.duration||0)-(n.duration||0)):e.sort((n,l)=>l.mtime-n.mtime),e},[s,je]),io=U?et:"",Un=(0,t.useMemo)(()=>U?s.filter(e=>e.root===U):[],[s,U]),Wo=(0,t.useMemo)(()=>U?kr(Un,io):[],[Un,U,io]),Lt=(0,t.useMemo)(()=>{let e=K.trim().toLowerCase();return lt.filter(n=>{if(U&&n.root!==U||U&&(n.rel||"")!==io||e&&!`${n.title} ${n.artist} ${n.album}`.toLowerCase().includes(e))return!1;let c=B[n.id]?.position||0,f=n.duration||0,A=f?c/f:0;return ve==="inprogress"?c>5&&A<.97:ve==="finished"?A>=.97:Y==="unheard"?c<=5:Y==="transcribed"?!!n.hasTranscript:Y==="favorites"?!!n.favorite:!0})},[lt,K,ve,Y,B,U,io]),$o=(0,t.useMemo)(()=>Lt.filter(e=>!e.hasTranscript||e.partialTranscript),[Lt]),ia=(0,t.useMemo)(()=>s.filter(e=>{let n=B[e.id];return!n||!n.position||n.position<5?!1:e.duration?n.position/e.duration<.97:!0}).sort((e,n)=>(B[n.id]?.updatedAt||0)-(B[e.id]?.updatedAt||0)),[s,B]),Za=(0,t.useMemo)(()=>ia.slice(0,4),[ia]),Ur=(0,t.useMemo)(()=>s.reduce((e,n)=>e+(n.duration||0),0),[s]),Hr=Math.round(Ur/3600*10)/10,Hn=(0,t.useCallback)(e=>e&&w[e]||Zo(e),[w]),qo=(0,t.useMemo)(()=>U?Nr(Hn(U),io):[],[U,Hn,io]),Vn=U?qo.length>1?qo[qo.length-1].label:Hn(U):ve==="inprogress"?"\u7EE7\u7EED\u6536\u542C":ve==="finished"?"\u5DF2\u64AD\u5B8C":ve==="xyz"?"\u5C0F\u5B87\u5B99":ve==="live"?"\u5B9E\u65F6\u8BB0\u5F55":"\u5168\u90E8\u5355\u96C6",_n=(0,t.useMemo)(()=>new Set(xn.filter(e=>e.type==="transcribe").map(e=>e.episodeId)),[xn]),Ze=(0,t.useMemo)(()=>U?$r(Un,io):[],[U,Un,io]),Jo=(0,t.useMemo)(()=>Ze.filter(e=>_n.has(e.id)),[Ze,_n]),ot=(0,t.useMemo)(()=>Ze.filter(e=>(!e.hasTranscript||e.partialTranscript)&&!_n.has(e.id)),[Ze,_n]),ce=me?s.find(e=>e.id===me)||(V?.id===me?V:null):null,Vr=W?"\u6B63\u5728\u8BFB\u53D6\u5A92\u4F53\u5E93\u2026":ve==="live"?`${an.length} \u6761\u5DF2\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55`:ue.running?"\u6B63\u5728\u626B\u63CF\u6587\u4EF6\u5939\u2026":U?`${Lt.length} \u96C6${Wo.length?` \xB7 ${Wo.length} \u4E2A\u5B50\u6587\u4EF6\u5939`:""} \xB7 \u53EA\u770B\u8FD9\u4E00\u5C42`:`${Lt.length} \u96C6 \xB7 \u5171 ${Hr} \u5C0F\u65F6 \xB7 ${u.length} \u4E2A\u6587\u4EF6\u5939`,Ws=(0,t.useMemo)(()=>V?lt.findIndex(e=>e.id===V.id):-1,[lt,V]),Xo=(0,t.useCallback)(()=>{let e=Ie.current;if(e){if(!R.current){let n=Lt[0]||lt[0];n&&zo(n,!0);return}e.paused?e.play().catch(()=>{}):e.pause()}},[Lt,lt]),zo=(0,t.useCallback)((e,n=!0)=>{let l=Ie.current;if(!l||!e)return;if(R.current&&R.current.id===e.id){n&&Xo();return}R.current&&!l.ended&&l.currentTime>1&&ko(R.current.id,l.currentTime,l.duration||Qe.current,!0),R.current=e,Ge(e),Me(A=>A&&e.id),g(e.duration||0);let c=B[e.id]?.position||0,f=c>5&&(!e.duration||c<e.duration-10)?c:0;gt.current=f,pe(f),e.source==="xyz"?l.src=Mt.current?`${Mt.current}/xyz/${e.id.slice(3)}/audio`:`${D}/episodes/${e.id}/audio`:l.src=Mt.current?`${Mt.current}/episodes/${e.id}/audio`:`${D}/episodes/${e.id}/audio`,l.load(),l.playbackRate=Tt.current.rate||1,l.volume=Tt.current.volume??.9,n&&l.play().catch(()=>{}),ro({lastEpisodeId:e.id})},[B,ko,ro,Xo]),_r=(0,t.useCallback)(async e=>{let n=e.public?`${D}/xyz/public/play`:`${D}/xyz/episodes/${encodeURIComponent(e.eid)}/play`,l=e.public?{pid:e.pid,eid:e.eid}:{},c=await fetch(n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(l)}),f=await c.json().catch(()=>({}));if(!c.ok)throw new Error(f.error||"\u6253\u5F00\u5355\u96C6\u5931\u8D25");await _e(),zo(f.item,!0)},[_e,zo]);(0,t.useEffect)(()=>{let e=K.trim();if(e.length<2){Ne([]);return}let n=window.setTimeout(()=>{ze(`${D}/search?q=${encodeURIComponent(e)}`).then(l=>Ne(Array.isArray(l.items)?l.items:[])).catch(()=>Ne([]))},250);return()=>window.clearTimeout(n)},[K]);let Kn=(0,t.useCallback)((e,n=!0)=>{e&&(zo(e,n),Me(e.id))},[zo]),ht=(0,t.useCallback)(e=>{let n=Ie.current;if(!n||!R.current)return;let l=Number(e);if(!Number.isFinite(l))return;let c=Number(Qe.current)||0,f=Number.isFinite(n.duration)&&n.duration>0?n.duration:c,A=Math.max(0,f>0?Math.min(l,f):l);try{n.currentTime=A}catch{gt.current=A;return}pe(A),ko(R.current.id,A,f||c,!0)},[ko]),Kr=(0,t.useCallback)(e=>{let n=s.find(l=>l.id===e.episodeId);if(n){if(R.current?.id===e.episodeId){ht(e.start),Me(n.id);return}gt.current=e.start,Kn(n,!1)}},[s,Kn,ht]),Ga=(0,t.useCallback)(e=>{let n=gn.current;if(!n)return null;let l=n.getBoundingClientRect();return l.width?Math.min(1,Math.max(0,(e.clientX-l.left)/l.width)):null},[]),Wn=(0,t.useCallback)(e=>{let n=Ga(e),l=Number.isFinite(Qe.current)&&Qe.current>0?Qe.current:Number.isFinite(Ie.current?.duration)?Ie.current.duration:0;n==null||!l||ht(n*l)},[Ga,ht]),Wr=(0,t.useCallback)(e=>{e.preventDefault(),Uo.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}Wn(e)},[Wn]),qr=(0,t.useCallback)(e=>{Uo.current&&Wn(e)},[Wn]),Qa=(0,t.useCallback)(e=>{Uo.current=!1;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},[]),Jr=(0,t.useCallback)(e=>{let n=Ie.current;if(!n)return;let l=e.shiftKey?30:5;e.key==="ArrowLeft"&&(e.preventDefault(),ht((n.currentTime||0)-l)),e.key==="ArrowRight"&&(e.preventDefault(),ht((n.currentTime||0)+l)),e.key==="Home"&&(e.preventDefault(),ht(0)),e.key==="End"&&(e.preventDefault(),ht(Number.isFinite(n.duration)?n.duration:0))},[ht]),kn=(0,t.useCallback)(e=>{let n=Ie.current;if(!n||!R.current)return;let l=Math.max(0,Math.min((n.currentTime||0)+e,(n.duration||Qe.current||0)-1));n.currentTime=l,pe(l)},[]),la=(0,t.useCallback)(e=>{if(!lt.length)return;let l=((R.current?lt.findIndex(c=>c.id===R.current.id):-1)+e+lt.length)%lt.length;zo(lt[l],!0)},[lt,zo]),Xr=(0,t.useCallback)(e=>{let n=Ie.current;n&&(n.playbackRate=e),ro({rate:e}),Pe(!1)},[ro]);(0,t.useEffect)(()=>{if(!Le)return;let e=n=>{n.type==="keydown"&&n.key!=="Escape"||n.type==="pointerdown"&&n.target.closest?.(".rate-wrap")||Pe(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Le]),(0,t.useEffect)(()=>{if(!he)return;let e=()=>{let l=Math.max(0,Math.round((he-Date.now())/1e3));if(de(l),l<=0){let c=Ie.current;c&&!c.paused&&c.pause(),Oe(0),fe(0),C("\u7761\u7720\u5B9A\u65F6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C")}};e();let n=window.setInterval(e,1e3);return()=>window.clearInterval(n)},[he,C]),(0,t.useEffect)(()=>{if(!z)return;let e=n=>{n.type==="keydown"&&n.key!=="Escape"||n.type==="pointerdown"&&n.target.closest?.(".sleep-wrap")||F(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[z]);let da=(0,t.useCallback)(e=>{if(F(!1),e==="off"){Oe(0),fe(0),de(0);return}if(e==="end"){Oe(0),fe(-1),de(0),C("\u672C\u96C6\u64AD\u5B8C\u81EA\u52A8\u6682\u505C");return}fe(e),Oe(Date.now()+e*6e4),C(`\u5C06\u5728 ${e} \u5206\u949F\u540E\u6682\u505C`)},[C]),qn=(0,t.useCallback)(e=>{let n=Math.max(0,Math.min(1,e)),l=Ie.current;l&&(l.volume=n),ro({volume:n})},[ro]),Yr=(0,t.useCallback)(()=>{let e=Ie.current,n=Tt.current.volume>0?0:.9;e&&(e.volume=n),ro({volume:n})},[ro]),Zr=()=>{let e=Ie.current;if(!e||!R.current)return;let n=performance.now();n-(On.current||0)<400||(On.current=n,pe(e.currentTime),ko(R.current.id,e.currentTime,e.duration||Qe.current))},Gr=()=>{let e=Ie.current,n=R.current;if(!e||!n)return;let l=Number.isFinite(e.duration)?e.duration:n.duration||0;g(l);let c=gt.current;gt.current=0,c>0&&c<l-1&&(e.currentTime=c,pe(c))},Qr=()=>{let e=Ie.current;if(R.current&&ko(R.current.id,e?.duration||Qe.current||0,e?.duration||Qe.current||0,!0),le===-1){fe(0),Oe(0),de(0),C("\u672C\u96C6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C");return}la(1)},Rr=(0,t.useMemo)(()=>{let e=new Map;for(let n of s)n?.root&&e.set(n.root,(e.get(n.root)||0)+1);return e},[s]),es=async()=>{await se(`${D}/scan`,"POST",{}),await _e(),C("\u6B63\u5728\u91CD\u65B0\u626B\u63CF\u5A92\u4F53\u5E93")},ts=async e=>{await se(`${D}/folders`,"POST",{path:e}),await _e(),C("\u5DF2\u6DFB\u52A0\u6587\u4EF6\u5939\uFF0C\u6B63\u5728\u626B\u63CF")},os=async()=>{let e=await fetch(`${D}/pick-folder`,{method:"POST",headers:{"content-type":"application/json"},body:"{}"}),n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.error||"\u6253\u5F00\u7CFB\u7EDF\u9009\u62E9\u5668\u5931\u8D25");return n},ns=e=>{[...e.dataTransfer?.types||[]].includes("Files")&&(e.preventDefault(),ln||re(!0))},as=e=>{e.currentTarget.contains(e.relatedTarget)||re(!1)},Ra=async e=>{let n=[...e?.files||[]],l=n.map(Ae=>Ae.path).filter(Ae=>typeof Ae=="string"&&Ae),c=String(e?.getData("text/uri-list")||"").split(/\r?\n/).map(Ae=>Ae.trim()).filter(Ae=>Ae.startsWith("file://")).map(Ae=>decodeURIComponent(Ae.replace(/^file:\/\//,""))),f=[...new Set([...l,...c])];if(f.length){try{let Ae=await se(`${D}/import/paths`,"POST",{paths:f});await _e(),C(Ae.added?`\u5DF2\u6DFB\u52A0 ${Ae.added} \u4E2A\u6587\u4EF6\u5939`:"\u8FD9\u4E9B\u6587\u4EF6\u5939\u5DF2\u7ECF\u5728\u5A92\u4F53\u5E93\u91CC\u4E86")}catch(Ae){At(Ae.message)}return}let A=n.filter(Ae=>Ae.size>0);if(!A.length){C("\u62D6\u8FDB\u6765\u7684\u662F\u6587\u4EF6\u5939\uFF0C\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D");return}let X=`drop-${Date.now()}`,ge="",Re=0;for(let Ae of A)try{let or=await fetch(`${D}/import/upload?name=${encodeURIComponent(Ae.name)}&batch=${X}`,{method:"POST",body:Ae}),ds=await or.json();or.ok&&(ge=ds.folder||ge,Re+=1)}catch{}if(ge)try{await se(`${D}/folders`,"POST",{path:ge})}catch{}await _e(),C(Re?`\u5DF2\u5BFC\u5165 ${Re} \u4E2A\u97F3\u9891`:"\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},rs=async e=>{e.preventDefault(),re(!1),await Ra(e.dataTransfer)},ss=(0,t.useCallback)(e=>{L.current=!1,S(e),O(w[e]||Zo(e))},[w]),pa=(0,t.useCallback)(()=>{L.current=!0,S(""),O("")},[]),ca=(0,t.useCallback)(async(e,n)=>{if(L.current)return;L.current=!0,S(""),O("");let l=String(n||"").trim().slice(0,80),c=w[e]||"",f=Zo(e);if(!c&&l===f||c&&l===c||!c&&!l)return;let A=l===f?"":l;try{let X=await se(`${D}/folders`,"PATCH",{path:e,name:A});$(X.folderNames||{}),C(A?`\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${A}\u300D`:"\u5DF2\u6062\u590D\u9ED8\u8BA4\u6587\u4EF6\u5939\u540D\u79F0")}catch(X){At(X.message)}},[w,C]),er=async(e,n={})=>{if(!(!n?.skipConfirm&&!await wt({title:"\u79FB\u9664\u6587\u4EF6\u5939",message:`\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8FD9\u4E2A\u6587\u4EF6\u5939\uFF1F
${e}

\u4E0D\u4F1A\u5220\u9664\u4F60\u7684\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})))try{let l=await se(`${D}/folders`,"DELETE",{path:e});te(c=>c===e?"":c),x===e&&pa(),l?.folderNames&&$(l.folderNames),await _e(),C("\u5DF2\u79FB\u9664\u6587\u4EF6\u5939")}catch(l){At(l.message)}},is=(0,t.useCallback)(async()=>{if(!U||T)return;if(!Ze.length){C("\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891");return}let n=(ct?.provider||"api")==="api"?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B\uFF0C\u6309\u97F3\u9891\u65F6\u957F\u8BA1\u8D39\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002";if(ot.length>0){let c=Ze.length-ot.length,f=[`\u5C06\u300C${Vn}\u300D\u4E0B\u8FD8\u6CA1\u542C\u5199\u7684 ${ot.length} \u96C6\u52A0\u5165\u8F6C\u5199\u961F\u5217\uFF1F`];if(c>0&&f.push(`\u5DF2\u6709\u5B57\u5E55\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${c} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),f.push("",n),!await wt({title:"\u5168\u90E8\u542C\u5199",message:f.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199\uFF08${ot.length} \u96C6\uFF09`}))return;y(!0);try{await No(ot.map(X=>X.id),{openJobs:!0})}finally{y(!1)}return}if(Jo.length>0){Yt(!0),C(`\u8FD9\u4E2A\u6587\u4EF6\u5939\u6709 ${Jo.length} \u96C6\u6B63\u5728\u542C\u5199\u961F\u5217\u4E2D`);return}if(await wt({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199",message:[`\u300C${Vn}\u300D\u4E0B\u7684 ${Ze.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5417\uFF1F`,"",n].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C\uFF08${Ze.length} \u96C6\uFF09`})){y(!0);try{await No(Ze.map(c=>c.id),{force:!0,openJobs:!0})}finally{y(!1)}}},[U,T,Ze,ot,Jo,Vn,ct,No,C]);(0,t.useEffect)(()=>{let e=n=>{let l=n.target?.tagName;l==="INPUT"||l==="TEXTAREA"||l==="SELECT"||n.metaKey||n.ctrlKey||n.altKey||(n.code==="Space"?(n.preventDefault(),Xo()):n.key==="ArrowRight"?(n.preventDefault(),kn(15)):n.key==="ArrowLeft"?(n.preventDefault(),kn(-15)):n.key==="ArrowUp"?(n.preventDefault(),qn(Tt.current.volume+.05)):n.key==="ArrowDown"?(n.preventDefault(),qn(Tt.current.volume-.05)):n.key==="/"&&(n.preventDefault(),document.querySelector(".search input")?.focus()))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[Xo,kn,qn]);let ls=e=>{let n=B[e.id];return!n||!e.duration?!1:n.position/e.duration>=.97},tr=e=>{let n=B[e.id];return!n||!e.duration?0:Math.min(100,Math.max(0,n.position/e.duration*100))};return t.default.createElement("div",{className:`shell ${rn?"nav-collapsed":""}`,onDragOver:ns,onDragLeave:as,onDrop:rs},ln?t.default.createElement("div",{className:"drop-hint"},t.default.createElement("span",null,"\u677E\u5F00\u4EE5\u6DFB\u52A0\u97F3\u9891"),t.default.createElement("span",null,"\u6587\u4EF6\u5939\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D")):null,rn?t.default.createElement("div",{className:"nav-rail"},t.default.createElement("button",{className:"nav-reopen",title:"\u5C55\u5F00\u4FA7\u8FB9\u680F",onClick:Pa},t.default.createElement(ae,{name:"chevron-right",size:16}))):null,t.default.createElement("aside",{className:"sidebar"},t.default.createElement("div",{className:"brand"},t.default.createElement("span",{className:"brand-mark"},t.default.createElement(ae,{name:"wave",size:16})),t.default.createElement("span",{className:"brand-name"},"Podwave"),t.default.createElement("span",{className:"brand-version"},"0.14"),t.default.createElement("button",{className:"icon-btn brand-collapse",title:"\u6536\u8D77\u4FA7\u8FB9\u680F",onClick:Pa},t.default.createElement(ae,{name:"chevron-left",size:16}))),t.default.createElement("nav",{className:"nav"},[["all","\u5168\u90E8\u5355\u96C6",s.length],["inprogress","\u7EE7\u7EED\u6536\u542C",ia.length],["finished","\u5DF2\u64AD\u5B8C",s.filter(ls).length],["xyz","\u5C0F\u5B87\u5B99",""],["live","\u5B9E\u65F6\u8BB0\u5F55",an.length]].map(([e,n,l])=>t.default.createElement("button",{key:e,className:`nav-item ${ve===e&&!U?"active":""}`,onClick:()=>{Me(null),te(""),h(""),pt(e),e==="live"&&Et()}},t.default.createElement("span",{className:"nav-label"},t.default.createElement("span",{className:"nav-led","aria-hidden":"true"}),t.default.createElement("span",null,n)),t.default.createElement("span",{className:"nav-count"},l||"")))),t.default.createElement("div",{className:"side-section"},t.default.createElement("div",{className:"side-head"},t.default.createElement("span",null,"\u97F3\u9891\u76EE\u5F55"),t.default.createElement("button",{className:"rack-add-btn",title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u6587\u4EF6\u5939",onClick:()=>Wt(!0)},t.default.createElement(ae,{name:"plus",size:13}),t.default.createElement("span",null,"\u6DFB\u52A0"))),u.length===0?t.default.createElement("div",{className:"side-empty-card"},t.default.createElement("p",{className:"side-empty"},"\u8FD8\u6CA1\u6709\u6DFB\u52A0\u64AD\u5BA2\u76EE\u5F55"),t.default.createElement("button",{type:"button",className:"btn primary side-empty-cta",onClick:()=>Wt(!0)},t.default.createElement(ae,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u9009\u62E9\u6587\u4EF6\u5939"))):t.default.createElement("ul",{className:"folder-list"},u.map(e=>{let n=Rr.get(e)||0,l=x===e,c=Hn(e);return t.default.createElement("li",{key:e,title:e,className:`${U===e?"is-active":""} ${l?"is-editing":""}`,role:"button",tabIndex:0,onClick:()=>{l||(Me(null),pt("all"),we("all"),xe(""),h(""),te(f=>f===e?"":e))},onKeyDown:f=>{l||f.key!=="Enter"&&f.key!==" "||(f.preventDefault(),Me(null),pt("all"),we("all"),xe(""),h(""),te(A=>A===e?"":e))}},t.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),t.default.createElement("span",{className:"slot-info"},l?t.default.createElement("input",{className:"folder-rename-input",type:"text",value:M,autoFocus:!0,maxLength:80,"aria-label":"\u91CD\u547D\u540D\u6587\u4EF6\u5939",onFocus:f=>f.target.select(),onClick:f=>f.stopPropagation(),onChange:f=>O(f.target.value),onKeyDown:f=>{f.stopPropagation(),!(f.nativeEvent?.isComposing||f.keyCode===229)&&(f.key==="Enter"?(f.preventDefault(),ca(e,f.currentTarget.value)):f.key==="Escape"&&(f.preventDefault(),pa()))},onBlur:f=>ca(e,f.currentTarget.value)}):t.default.createElement("span",{className:"folder-name"},c),t.default.createElement("span",{className:"slot-path"},n," \u96C6")),l?t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u6587\u4EF6\u5939\u540D\u79F0",onMouseDown:f=>f.preventDefault(),onClick:f=>{f.stopPropagation(),ca(e,M)}},t.default.createElement(ae,{name:"check",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D",onMouseDown:f=>f.preventDefault(),onClick:f=>{f.stopPropagation(),pa()}},"\xD7")):t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D","aria-label":`\u91CD\u547D\u540D ${c}`,onClick:f=>{f.stopPropagation(),ss(e)}},t.default.createElement(ae,{name:"edit",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u79FB\u9664","aria-label":`\u79FB\u9664 ${c}`,onClick:f=>{f.stopPropagation(),er(e)}},"\xD7")))}))),t.default.createElement("div",{className:"side-foot"},t.default.createElement("div",{className:"theme-switch",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},[["light","\u6D45\u8272"],["dark","\u6DF1\u8272"],["system","\u7CFB\u7EDF"]].map(([e,n])=>t.default.createElement("button",{key:e,type:"button",className:`theme-seg ${r===e?"is-on":""}`,"aria-pressed":r===e,onClick:()=>i(e)},n))),t.default.createElement("strong",null,"\u672C\u5730\u53EA\u8BFB\u64AD\u653E"),t.default.createElement("span",null,"\u97F3\u9891\u4EC5\u4ECE\u786C\u76D8\u8BFB\u53D6\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"))),t.default.createElement("main",{className:"main"},t.default.createElement("header",{className:"topbar"},t.default.createElement("div",null,t.default.createElement("h1",null,Vn),t.default.createElement("p",{className:"subline"},Vr)),t.default.createElement("div",{className:"tools"},t.default.createElement("button",{className:"tool-btn",onClick:()=>Wt(!0),title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u672C\u5730\u64AD\u5BA2\u6587\u4EF6\u5939"},t.default.createElement(ae,{name:"folder-plus",size:15}),t.default.createElement("span",null,"\u7BA1\u7406\u6587\u4EF6\u5939")),t.default.createElement("button",{className:`tool-btn ${Q!=="idle"?"is-on is-live":""}`,onClick:()=>{Q==="idle"?Ar():Q==="listening"?Aa():Q==="asking"&&yo(!1)},disabled:Q==="starting"||Q==="saving",title:Q==="idle"?"\u5B9E\u65F6\u5B57\u5E55\uFF1A\u542C\u7CFB\u7EDF\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF08YouTube\u3001\u76F4\u64AD\u3001\u4F1A\u8BAE\u90FD\u80FD\u7528\uFF09":"\u505C\u6B62\u5E76\u5173\u95ED\u5B9E\u65F6\u5B57\u5E55"},t.default.createElement("span",{className:"live-dot","aria-hidden":"true"}),t.default.createElement("span",null,Q==="starting"?"\u6253\u5F00\u5B57\u5E55\u7A97\u2026":Q==="saving"?"\u6B63\u5728\u505C\u6B62\u2026":Q!=="idle"?"\u505C\u6B62\u5B57\u5E55":"\u5B9E\u65F6\u5B57\u5E55")),t.default.createElement("button",{className:`tool-btn ${Io?"is-on":""}`,onClick:()=>Yt(e=>!e),title:"\u8F6C\u5199\u4EFB\u52A1"},t.default.createElement(ae,{name:"tasks",size:16}),t.default.createElement("span",null,"\u4EFB\u52A1",xn.length?` ${xn.length}`:"")),t.default.createElement("button",{className:`tool-btn ${Oo?"is-on":""}`,onClick:()=>{Gt(e=>!e),zt([])},title:"\u6279\u91CF\u9009\u62E9"},t.default.createElement(ae,{name:"check",size:16}),t.default.createElement("span",null,"\u9009\u62E9")),t.default.createElement("label",{className:"search"},t.default.createElement(ae,{name:"search",size:16}),t.default.createElement("input",{value:K,onChange:e=>xe(e.target.value),placeholder:"\u641C\u7D22\u5355\u96C6\u6216\u8282\u76EE"})),t.default.createElement("select",{className:"sort",value:je,onChange:e=>Xe(e.target.value)},t.default.createElement("option",{value:"recent"},"\u6700\u8FD1\u6DFB\u52A0"),t.default.createElement("option",{value:"title"},"\u6807\u9898"),t.default.createElement("option",{value:"duration"},"\u65F6\u957F")))),Oo?t.default.createElement("div",{className:"batch-bar"},t.default.createElement("span",null,"\u5DF2\u9009 ",tt.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",onClick:()=>zt(Lt.map(e=>e.id))},"\u5168\u9009\u5F53\u524D"),t.default.createElement(lo,{className:"batch-transcribe",buttonClassName:"btn primary",title:"\u6279\u91CF\u8F6C\u5199",placement:"down",disabled:!$o.length&&!tt.length,trigger:"\u8F6C\u5199"},({close:e})=>t.default.createElement(t.default.Fragment,null,t.default.createElement(dt,{hint:`${$o.length} \u96C6`,disabled:!$o.length,onSelect:()=>{e(),No($o.map(n=>n.id))}},"\u8F6C\u5199\u672A\u8F6C\u5199\u7684"),t.default.createElement(dt,{hint:`${tt.length} \u96C6`,disabled:!tt.length,onSelect:()=>{e(),No(tt)}},"\u8F6C\u5199\u9009\u4E2D\u7684"))),t.default.createElement("button",{className:"btn ghost danger",disabled:!tt.length,onClick:()=>Ya(tt)},"\u79FB\u9664\u9009\u4E2D"),t.default.createElement("button",{className:"btn ghost",onClick:()=>{zt([]),Gt(!1)}},"\u53D6\u6D88")):null,Ro?t.default.createElement("div",{className:"banner error",onClick:()=>At("")},Ro," ",t.default.createElement("span",{className:"banner-dismiss"},"\u77E5\u9053\u4E86")):null,ce?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"detail-top"},t.default.createElement("button",{className:"back-link",onClick:()=>Me(null)},"\u2190 \u5168\u90E8\u5355\u96C6"),t.default.createElement("span",{className:"detail-count"},ce.artist,ce.album?` \xB7 ${ce.album}`:"")),t.default.createElement("div",{className:"episode-view",style:Lo?{"--episode-left-w":`${Lo}px`}:void 0},t.default.createElement("div",{className:"episode-left",ref:Ko},t.default.createElement("div",{className:"episode-cover"},t.default.createElement("button",{className:"cover-swap",onClick:Er,disabled:tn,title:"\u70B9\u51FB\u66F4\u6362\u5C01\u9762","aria-label":"\u66F4\u6362\u5C01\u9762"},t.default.createElement(Go,{item:ce,size:288}),t.default.createElement("span",{className:"cover-swap-hint"},tn?"\u4E0A\u4F20\u4E2D\u2026":"\u6362\u5C01\u9762")),t.default.createElement("input",{ref:co,type:"file",accept:"image/*",hidden:!0,onChange:e=>{let n=e.target.files?.[0];e.target.value="",Lr(n)}})),t.default.createElement("h2",{className:"episode-title"},ce.title),t.default.createElement("p",{className:"episode-sub"},ce.artist,ce.album?` \xB7 ${ce.album}`:""),t.default.createElement("p",{className:"episode-path",title:ce.file},ce.location||ce.file),t.default.createElement("p",{className:"episode-stats"},Nn(ce.duration)," \xB7 ",Yo(ce.mtime)," \xB7 \u5DF2\u542C ",Math.round(tr(ce)),"%"),ce.shownotes?t.default.createElement("div",{className:`episode-notes ${He?"is-open":""}`},t.default.createElement("button",{className:"notes-head",onClick:()=>be(e=>!e)},"\u5355\u96C6\u4ECB\u7ECD ",He?"\u6536\u8D77":"\u5C55\u5F00"),t.default.createElement("p",{className:"notes-body"},ir(ce.shownotes))):null,t.default.createElement("div",{className:"episode-actions"},t.default.createElement("button",{className:"btn primary",onClick:Xo},$e&&V?.id===ce.id?"\u6682\u505C":"\u64AD\u653E"),Be==="queued"||Be==="running"?t.default.createElement("button",{className:"btn ghost",onClick:ra},"\u53D6\u6D88\u8F6C\u5199"):t.default.createElement("button",{className:"btn ghost",onClick:yn},ce.source==="xyz"?oe?"\u91CD\u65B0\u4E0B\u8F7D\u5E76\u8F6C\u5199":"\u4E0B\u8F7D\u5E76\u8F6C\u5199":oe?"\u91CD\u65B0\u8F6C\u5199":"\u8F6C\u5199\u5B57\u5E55"),t.default.createElement(lo,{className:"detail-more",buttonClassName:"btn ghost",title:"\u66F4\u591A\u64CD\u4F5C",placement:"down",trigger:"\u66F4\u591A"},({close:e})=>t.default.createElement(t.default.Fragment,null,ce.source==="xyz"?t.default.createElement(dt,{onSelect:()=>{e(),Fr()}},"\u5728\u6D4F\u89C8\u5668\u6253\u5F00"):null,ce.hasCover?t.default.createElement(dt,{hint:"\u6362\u56DE\u97F3\u9891\u81EA\u5E26\u7684\u56FE",onSelect:()=>{e(),Pr()}},"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762"):null,t.default.createElement(dt,{danger:!0,onSelect:()=>{e(),Ya([ce.id])}},"\u4ECE\u64AD\u653E\u5668\u79FB\u9664"))))),yt?t.default.createElement("div",{className:"episode-right"},t.default.createElement("span",{className:"episode-split",onPointerDown:Mr,onPointerMove:Tr,onPointerUp:La,onPointerCancel:La,onDoubleClick:Dr,title:"\u5DE6\u53F3\u62D6\u52A8\u8C03\u6574\u5C01\u9762\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}),t.default.createElement(Yn,{inline:!0,transcript:oe,status:Be,progress:rt?.progress,stage:rt?.stage,chunks:rt?.chunks,queued:rt?.queued,elapsed:Po,editingId:vt,draft:ho,onDraftChange:Bo,onEditLine:ja,onSaveLine:Ua,onCancelEdit:()=>mt(null),onSplitLine:Ha,onMergeLine:Va,onValidate:Ka,onResegment:_a,issues:pn,onCancel:ra,error:mo,position:q,fontSize:Ot,onFontSize:bn,width:Ue.width,height:Ue.height,onResize:_o,onSeek:ht,onClose:()=>on(!1),onStart:yn,target:De,job:Nt,onChangeTarget:Xa,onTranslate:Wa,onRetranslate:qa,onRetranslateLine:Ja,onOpenSettings:()=>C("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")})):null)):ve==="xyz"?t.default.createElement(ka,{onPlay:_r,currentId:V?.id}):ve==="live"?t.default.createElement(Na,{items:an,onRefresh:Et,onFlash:C}):t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"filter-chips"},[["all","\u5168\u90E8"],["unheard","\u672A\u542C"],["transcribed","\u6709\u5B57\u5E55"],["favorites","\u6536\u85CF"]].map(([e,n])=>t.default.createElement("button",{key:e,className:`chip ${Y===e?"is-on":""}`,onClick:()=>we(e)},n))),ve==="all"&&!K&&Za.length>0?t.default.createElement("section",{className:"continue"},t.default.createElement("h2",null,"\u63A5\u7740\u542C"),t.default.createElement("div",{className:"continue-row"},Za.map(e=>{let n=tr(e);return t.default.createElement("button",{key:e.id,className:`continue-card ${V?.id===e.id?"is-current":""}`,onClick:()=>Kn(e,!0)},t.default.createElement(Go,{item:e,size:64}),t.default.createElement("div",{className:"continue-text"},t.default.createElement("div",{className:"continue-title"},e.title),t.default.createElement("div",{className:"continue-meta"},e.artist),t.default.createElement("div",{className:"mini-track"},t.default.createElement("div",{style:{width:`${n}%`}}))))}))):null,K.trim().length>=2&&Se.length>0?t.default.createElement("section",{className:"search-hits"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",null,"\u5B57\u5E55\u5339\u914D"),t.default.createElement("span",{className:"col-duration"},Se.length)),Se.map(e=>t.default.createElement("button",{key:`${e.episodeId}-${e.lineId}`,className:"hit-row",onClick:()=>Kr(e)},t.default.createElement("span",{className:"hit-time"},Je(e.start)),t.default.createElement("span",{className:"hit-text"},e.text),t.default.createElement("span",{className:"hit-title"},e.title)))):null,U?t.default.createElement("div",{className:"folder-bar"},t.default.createElement("nav",{className:"crumbs","aria-label":"\u76EE\u5F55"},qo.map((e,n)=>t.default.createElement("span",{key:e.rel||"root",className:"crumb-item"},n>0?t.default.createElement("span",{className:"crumb-sep"},"/"):t.default.createElement(ae,{name:"folder",size:14}),t.default.createElement("button",{className:`crumb ${n===qo.length-1?"is-current":""}`,onClick:()=>h(e.rel),disabled:n===qo.length-1},e.label)))),t.default.createElement("div",{className:"folder-bar-actions"},Ze.length>0?Jo.length>0?t.default.createElement("button",{type:"button",className:"folder-bar-status is-running",onClick:()=>Yt(!0),title:"\u70B9\u51FB\u67E5\u770B\u8F6C\u5199\u4EFB\u52A1\u961F\u5217"},"\u961F\u5217\u4E2D ",Jo.length," \u96C6"):ot.length>0?t.default.createElement("span",{className:"folder-bar-status"},"\u672A\u542C\u5199 ",ot.length," / ",Ze.length," \u96C6"):t.default.createElement("span",{className:"folder-bar-status"},"\u5DF2\u5168\u90E8\u542C\u5199\uFF08",Ze.length," \u96C6\uFF09"):null,t.default.createElement("button",{type:"button",className:`btn ${ot.length>0?"primary":""} folder-transcribe-btn`,onClick:is,disabled:T||Ze.length===0,title:Ze.length===0?"\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u97F3\u9891":ot.length>0?`\u6279\u91CF\u542C\u5199\u5F53\u524D\u6587\u4EF6\u5939\u4E0B\u672A\u8F6C\u5199\u7684 ${ot.length} \u96C6\uFF08\u542B\u5B50\u6587\u4EF6\u5939\uFF09`:Jo.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4EFB\u52A1":"\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199"},t.default.createElement(ae,{name:"wave",size:14}),t.default.createElement("span",null,T?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199"),ot.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},ot.length):null))):null,t.default.createElement("section",{className:"list-section"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",{className:"col-index"},"#"),t.default.createElement("span",null,"\u5355\u96C6"),t.default.createElement("span",{className:"col-duration"},"\u65F6\u957F"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress"},"\u8FDB\u5EA6")),!W&&U&&Wo.length>0&&!K?t.default.createElement("div",{className:"folder-rows"},Wo.map(e=>t.default.createElement("button",{key:e.rel,className:"row folder-row",onClick:()=>h(e.rel),title:e.name},t.default.createElement("span",{className:"col-index row-index"},t.default.createElement(ae,{name:"folder",size:16})),t.default.createElement("span",{className:"row-main"},t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},e.name),t.default.createElement("span",{className:"row-meta"},e.count," \u4E2A\u97F3\u9891 \xB7 \u70B9\u8FDB\u53BB\u53EA\u770B\u8FD9\u4E2A\u6587\u4EF6\u5939"))),t.default.createElement("span",{className:"col-duration row-duration"},"\u203A"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress","aria-hidden":"true"})))):null,W?t.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u2026"):Lt.length===0&&!(U&&Wo.length>0&&!K)?t.default.createElement("div",{className:"empty"},t.default.createElement("p",null,s.length===0?"\u5A92\u4F53\u5E93\u8FD8\u662F\u7A7A\u7684":"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u96C6"),t.default.createElement("p",{className:"empty-hint"},s.length===0?"\u6DFB\u52A0\u4E00\u4E2A\u5B58\u653E\u64AD\u5BA2\u97F3\u9891\u7684\u6587\u4EF6\u5939\uFF0CPodwave \u4F1A\u81EA\u52A8\u5217\u51FA\u6240\u6709\u5355\u96C6\u3002":U?`\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u76F4\u63A5\u653E\u5728\u8FD9\u91CC\u7684\u97F3\u9891${Wo.length?"\uFF0C\u70B9\u4E0A\u9762\u7684\u5B50\u6587\u4EF6\u5939\u8FDB\u53BB\u770B\u770B":"\u3002"}`:"\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u5207\u56DE\u5168\u90E8\u5355\u96C6\u3002"),s.length===0?t.default.createElement("button",{className:"btn primary",onClick:()=>Wt(!0)},"\u6DFB\u52A0\u6587\u4EF6\u5939"):null,s.length>0&&U?t.default.createElement("button",{className:"btn",onClick:()=>te("")},"\u6E05\u9664\u6587\u4EF6\u5939\u7B5B\u9009"):null):t.default.createElement(Ps,{visible:Lt,progress:B,currentId:V?.id,playing:$e,batchMode:Oo,selected:tt,onOpenEpisode:Kn,onToggleSelected:Br,onToggleFavorite:jr})))),xt&&V&&!ce?t.default.createElement(Yn,{transcript:oe,status:Be,progress:rt?.progress,stage:rt?.stage,chunks:rt?.chunks,queued:rt?.queued,elapsed:Po,editingId:vt,draft:ho,onDraftChange:Bo,onEditLine:ja,onSaveLine:Ua,onCancelEdit:()=>mt(null),onSplitLine:Ha,onMergeLine:Va,onValidate:Ka,onResegment:_a,issues:pn,onCancel:ra,error:mo,position:q,fontSize:Ot,onFontSize:bn,width:Ue.width,height:Ue.height,onResize:_o,onSeek:ht,onClose:()=>Ve(!1),onStart:yn,target:De,job:Nt,onChangeTarget:Xa,onTranslate:Wa,onRetranslate:qa,onRetranslateLine:Ja,onOpenSettings:()=>C("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")}):null,Io?t.default.createElement("section",{className:"jobs-panel"},t.default.createElement("header",{className:"jobs-head"},t.default.createElement("h3",null,"\u8F6C\u5199\u4EFB\u52A1"),t.default.createElement("button",{className:"mini-link",onClick:()=>Yt(!1)},"\u5173\u95ED")),t.default.createElement("div",{className:"jobs-body"},Zt.length===0?t.default.createElement("p",{className:"jobs-empty"},"\u8FD8\u6CA1\u6709\u4EFB\u52A1\u3002\u70B9\u300C\u8F6C\u5199\u5B57\u5E55\u300D\uFF0C\u6216\u5728\u4E0B\u9762\u6279\u91CF\u8F6C\u5199\u672A\u8F6C\u5199\u7684\u5355\u96C6\u3002"):Zt.map(e=>t.default.createElement("div",{key:e.key,className:`job-row job-${e.status}`},t.default.createElement("div",{className:"job-main"},t.default.createElement("span",{className:"job-title"},e.episodeTitle||e.episodeId),t.default.createElement("span",{className:"job-meta"},zr(e)),e.status==="running"&&e.progress?.percent!=null?t.default.createElement("span",{className:"job-bar"},t.default.createElement("span",{style:{width:`${e.progress.percent}%`}})):null),t.default.createElement("div",{className:"job-actions"},["queued","running","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>sa(e,"cancel")},"\u53D6\u6D88"):null,e.status==="error"||e.status==="interrupted"||e.status==="cancelled"?t.default.createElement("button",{className:"mini-link",onClick:()=>sa(e,"retry")},"\u91CD\u8BD5"):null,["done","error","cancelled","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>sa(e,"clear")},"\u6E05\u9664"):null)))),t.default.createElement("footer",{className:"jobs-foot"},t.default.createElement("button",{className:"btn primary",disabled:!$o.length,onClick:()=>No($o.map(e=>e.id))},"\u8F6C\u5199\u5F53\u524D\u89C6\u56FE\u672A\u8F6C\u5199\u7684 ",$o.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",disabled:!tt.length,onClick:()=>No(tt)},"\u8F6C\u5199\u5DF2\u9009 ",tt.length," \u96C6"))):null,t.default.createElement("footer",{className:"player"},t.default.createElement("div",{className:"seek-wrap",ref:gn,role:"slider",tabIndex:0,"aria-label":"\u64AD\u653E\u8FDB\u5EA6","aria-valuemin":0,"aria-valuemax":Math.round(Te||0),"aria-valuenow":Math.round(q||0),"aria-valuetext":`${Je(q)} / ${Je(Te)}`,onPointerDown:Wr,onPointerMove:qr,onPointerUp:Qa,onPointerCancel:Qa,onKeyDown:Jr},t.default.createElement("div",{className:"seek-ticks","aria-hidden":"true"}),t.default.createElement("div",{className:"seek-track"},t.default.createElement("div",{className:"seek-fill",style:{width:`${Te?Math.min(100,Math.max(0,q/Te*100)):0}%`}})),t.default.createElement("div",{className:"seek-thumb",style:{left:`${Te?Math.min(100,Math.max(0,q/Te*100)):0}%`}})),t.default.createElement("div",{className:"player-body"},t.default.createElement("div",{className:"now"},V?t.default.createElement("button",{className:"now-open",onClick:()=>Me(V.id),"aria-label":"\u6253\u5F00\u5F53\u524D\u5355\u96C6\u8BE6\u60C5",title:"\u6253\u5F00\u8BE6\u60C5"},t.default.createElement(Go,{item:V,size:48}),t.default.createElement("div",{className:"now-text"},t.default.createElement("div",{className:"now-title",title:V.title},V.title),t.default.createElement("div",{className:"now-artist"},V.artist))):t.default.createElement("div",{className:"now-empty"},"\u9009\u62E9\u4E00\u96C6\u5F00\u59CB\u64AD\u653E")),t.default.createElement("div",{className:"transport"},t.default.createElement("button",{className:"icon-btn",title:"\u4E0A\u4E00\u96C6",onClick:()=>la(-1)},t.default.createElement(ae,{name:"prev"})),t.default.createElement("button",{className:"skip-btn",title:"\u540E\u9000 15 \u79D2",onClick:()=>kn(-15)},"\u221215"),t.default.createElement("button",{className:"play-btn",onClick:Xo,disabled:!V&&Lt.length===0,title:"\u64AD\u653E/\u6682\u505C (\u7A7A\u683C)"},t.default.createElement(ae,{name:$e?"pause":"play",size:20})),t.default.createElement("button",{className:"skip-btn",title:"\u524D\u8FDB 15 \u79D2",onClick:()=>kn(15)},"+15"),t.default.createElement("button",{className:"icon-btn",title:"\u4E0B\u4E00\u96C6",onClick:()=>la(1)},t.default.createElement(ae,{name:"next"}))),t.default.createElement("div",{className:"player-right"},t.default.createElement("button",{className:`subs-btn ${(ce?yt:xt)?"active":""}`,disabled:!V,onClick:Or,title:(ce?yt:xt)?"\u6536\u8D77\u5B57\u5E55\u9762\u677F":"\u5C55\u5F00\u5B57\u5E55\u9762\u677F"},t.default.createElement(ae,{name:"wave",size:15}),t.default.createElement("span",null,oe?"\u5B57\u5E55":Be==="queued"||Be==="running"?"\u8F6C\u5199\u4E2D":"\u8F6C\u5199")),t.default.createElement("span",{className:"time"},Je(q)," / ",Je(Te)),t.default.createElement("span",{className:"rate-wrap"},t.default.createElement("button",{className:"rate-btn",onClick:()=>{F(!1),Pe(e=>!e)},title:"\u64AD\u653E\u901F\u5EA6","aria-haspopup":"menu","aria-expanded":Le},ie.rate,"\xD7"),Le?t.default.createElement("span",{className:"rate-menu",role:"menu"},Ls.map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":e===ie.rate,className:e===ie.rate?"is-on":"",onClick:()=>Xr(e)},e,"\xD7"))):null),t.default.createElement("span",{className:"sleep-wrap"},t.default.createElement("button",{className:`rate-btn sleep-btn ${he?"active":""}`,onClick:()=>{Pe(!1),F(e=>!e)},title:"\u7761\u7720\u5B9A\u65F6","aria-haspopup":"menu","aria-expanded":z},t.default.createElement(ae,{name:"moon",size:14}),he?t.default.createElement("span",{className:"sleep-left"},Je(ee)):null),z?t.default.createElement("span",{className:"sleep-menu",role:"menu"},t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":!he&&le!==-1,className:!he&&le!==-1?"is-on":"",onClick:()=>da("off")},"\u5173\u95ED"),[15,30,45,60].map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":le===e,className:le===e?"is-on":"",onClick:()=>da(e)},e," \u5206\u949F")),t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":le===-1,className:le===-1?"is-on":"",onClick:()=>da("end")},"\u672C\u96C6\u7ED3\u675F")):null),t.default.createElement("button",{className:"icon-btn",onClick:Yr,title:"\u9759\u97F3"},t.default.createElement(ae,{name:ie.volume>0?"volume":"mute"})),t.default.createElement("input",{className:"volume",type:"range",min:0,max:1,step:.05,value:ie.volume,onChange:e=>qn(Number(e.target.value)),"aria-label":"\u97F3\u91CF"})))),Dn?t.default.createElement(va,{folders:u,folderNames:w,items:s,onClose:()=>Wt(!1),onSubmit:ts,onPick:os,onRemoveFolder:er,onRescan:es,onDropFiles:Ra}):null,en?t.default.createElement("div",{className:"toast"},en):null,Q!=="idle"&&!jt&&!aa?t.default.createElement(fa,{lines:cn,draft:ta,displayMode:An,onDisplayMode:Ir,status:Q,error:ne,device:ye,count:cn.length,elapsed:wo?Math.max(0,Math.round((oa-wo)/1e3)):0,fontSize:Ot,level:to,hint:oo,onStop:Aa,onSave:yo,onClose:()=>yo(!1)}):null,t.default.createElement(wa,null),t.default.createElement("audio",{ref:Ie,preload:"metadata",onPlay:()=>P(!0),onPause:()=>{P(!1);let e=Ie.current;R.current&&e&&e.currentTime>0&&!e.ended&&ko(R.current.id,e.currentTime,e.duration||Qe.current,!0)},onTimeUpdate:Zr,onLoadedMetadata:Gr,onEnded:Qr,onError:()=>{P(!1),C("\u8FD9\u4E2A\u6587\u4EF6\u65E0\u6CD5\u64AD\u653E")}}))}var o=nt(require("react"),1);var Tn="0.14.0";var H="/podwave/api";async function Ce(r){let i=await fetch(r),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return s}async function Fe(r,i,s){let p=await fetch(r,{method:i,headers:{"content-type":"application/json"},body:JSON.stringify(s??{})}),u=await p.json().catch(()=>({}));if(!p.ok)throw new Error(u.error||`\u8BF7\u6C42\u5931\u8D25 ${p.status}`);return u}function As(r){let i=Math.max(0,Math.round(Number(r)||0)),s=Math.floor(i/3600),p=Math.floor(i%3600/60);return s>0?`${s} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function Kt(r){let i=Number(r)||0;return i?i<1024**2?`${Math.round(i/1024)} KB`:i<1024**3?`${(i/1024**2).toFixed(1)} MB`:`${(i/1024**3).toFixed(1)} GB`:"0 B"}function Os(r){if(!r)return"";let i=new Date(r),s=p=>String(p).padStart(2,"0");return`${i.getFullYear()}-${s(i.getMonth()+1)}-${s(i.getDate())} ${s(i.getHours())}:${s(i.getMinutes())}`}function Bs(r){let i=r?.projectDir;return i?r?.projectKind==="workspace"?`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 models/\uFF08${i}\uFF09`:`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u63D2\u4EF6\u76EE\u5F55\uFF08${i}\uFF09`:"\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u6570\u636E\u76EE\u5F55\u91CC"}function Fs(r){return r?.projectKind==="workspace"?"\u7528\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u7528\u9879\u76EE\u6587\u4EF6\u5939"}function js(r){return r?.custom?"\u81EA\u5B9A\u4E49\u4F4D\u7F6E":r?.projectDir&&r.dir===r.projectDir?r.projectKind==="workspace"?"\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u9879\u76EE\u6587\u4EF6\u5939":r?.legacyDir&&r.dir===r.legacyDir?"\u539F\u6709\u7684 ~/.podwave/models":"\u9ED8\u8BA4\u4F4D\u7F6E"}var Cr=[{id:"cloud",title:"\u7701\u5FC3\u4E91\u7AEF",tag:"\u63A8\u8350",desc:"\u514D\u4E0B\u8F7D\u5927\u6A21\u578B\uFF0C\u76F4\u63A5\u590D\u7528 DSH \u5DF2\u63A5\u8D26\u53F7\u4E0E\u6A21\u578B\uFF0C\u5F00\u7BB1\u5373\u7528\u3002"},{id:"offline",title:"\u5B8C\u5168\u79BB\u7EBF\u514D\u8D39",tag:"\u96F6\u8D39\u7528",desc:"\u97F3\u9891\u4E0E\u5B57\u5E55\u4E0D\u51FA\u672C\u673A\uFF0C\u4F7F\u7528\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u4E0E\u672C\u5730\u7FFB\u8BD1\u6A21\u578B\u3002"},{id:"hybrid",title:"\u7701\u94B1\u6DF7\u5408",tag:"\u5747\u8861",desc:"\u672C\u5730\u514D\u8D39\u8F6C\u5199 + DSH \u5F53\u524D\u6A21\u578B\u9AD8\u8D28\u91CF\u7FFB\u8BD1\u3002"}];function Ca(){let{theme:r,mode:i,systemTheme:s,setMode:p}=Sn(),[u,v]=(0,o.useState)("api"),[w,$]=(0,o.useState)("auto"),[x,S]=(0,o.useState)("dsh"),[M,O]=(0,o.useState)(""),[L,T]=(0,o.useState)({defaultSelection:null,providers:[]}),[y,I]=(0,o.useState)(!1),[B,G]=(0,o.useState)("zh"),[ue,J]=(0,o.useState)(!0),[ie,Ee]=(0,o.useState)(!0),[Le,Pe]=(0,o.useState)(!0),[He,be]=(0,o.useState)(""),[le,fe]=(0,o.useState)(null),[he,Oe]=(0,o.useState)("https://api.deepseek.com"),[ee,de]=(0,o.useState)("deepseek-chat"),[z,F]=(0,o.useState)(""),[K,xe]=(0,o.useState)([]),[Se,Ne]=(0,o.useState)(!1),[je,Xe]=(0,o.useState)(""),[ve,pt]=(0,o.useState)(!1),[U,te]=(0,o.useState)(""),[et,h]=(0,o.useState)([]),[Y,we]=(0,o.useState)(!0),[me,Me]=(0,o.useState)("bilingual"),[V,Ge]=(0,o.useState)("auto"),[$e,P]=(0,o.useState)(!0),[q,pe]=(0,o.useState)(!1),[Te,g]=(0,o.useState)(.78),[W,It]=(0,o.useState)(18),[Dn,Wt]=(0,o.useState)(15),[Ro,At]=(0,o.useState)(780),[en,Mo]=(0,o.useState)(""),oe=(0,o.useRef)(0),[Ye,Be]=(0,o.useState)(!1),[qt,To]=(0,o.useState)(""),[Do,ct]=(0,o.useState)(15),[Rn,Eo]=(0,o.useState)(!0),[Ot,Jt]=(0,o.useState)([]),[Ue,po]=(0,o.useState)(null),[Lo,Xt]=(0,o.useState)(""),[co,tn]=(0,o.useState)(!1),[uo,Po]=(0,o.useState)({asrModel:"",translateModel:""}),[vo,mo]=(0,o.useState)(""),[ut,xt]=(0,o.useState)(""),[Ve,yt]=(0,o.useState)(null),[on,En]=(0,o.useState)({showSidebarPanel:!0}),[kt,De]=(0,o.useState)({mode:"copy",orphans:0,orphanBytes:0}),[go,nn]=(0,o.useState)([]),[ea,Nt]=(0,o.useState)(""),[$t,an]=(0,o.useState)(0),[Ln,ta]=(0,o.useState)(0),[fo,rn]=(0,o.useState)({files:0,bytes:0}),[sn,ln]=(0,o.useState)(!1),[re,rt]=(0,o.useState)(null),[dn,Io]=(0,o.useState)(null),[Yt,Zt]=(0,o.useState)(null),[Ao,Oo]=(0,o.useState)(!1),[Gt,tt]=(0,o.useState)("auto"),[zt,vt]=(0,o.useState)(!1),[mt,ho]=(0,o.useState)(null),[Bo,pn]=(0,o.useState)(!1),[Qt,Q]=(0,o.useState)(""),[st,cn]=(0,o.useState)(""),[Bt,ne]=(0,o.useState)(""),Ft=(0,o.useRef)(0),ye=(0,o.useCallback)(a=>{cn(a),window.clearTimeout(Ft.current),Ft.current=window.setTimeout(()=>cn(""),2400)},[]),Rt=(0,o.useCallback)(async()=>{try{let d=(await navigator.mediaDevices.enumerateDevices()).filter(b=>b.kind==="audioinput");return h(d),d}catch{return[]}},[]),wo=(0,o.useCallback)(async()=>{try{let[a,d,b,Z,ft,Vt,Vo,wn,Et,ke,bn,_o]=await Promise.all([Ce(`${H}/history`),Ce(`${H}/live/history`).catch(()=>({items:[]})),Ce(`${H}/models`),Ce(`${H}/translate/settings`),Ce(`${H}/ui-settings`),Ce(`${H}/transcribe/settings`),Ce(`${H}/import/settings`),Ce(`${H}/setup`),Ce(`${H}/update`),Ce(`${H}/live`),Ce(`${H}/xyz/cache`).catch(()=>({files:0,bytes:0})),Ce(`${H}/dsh/models`).catch(()=>({defaultSelection:null,providers:[]}))]);T({defaultSelection:_o?.defaultSelection||null,providers:Array.isArray(_o?.providers)?_o.providers:[]}),rn({files:Number(bn?.files)||0,bytes:Number(bn?.bytes)||0}),rt(wn),ho(Et),wn?.job?.status==="running"&&vt(!0),De({mode:Vo.mode||"copy",orphans:Vo.orphans||0,orphanBytes:Vo.orphanBytes||0}),En({showSidebarPanel:ft?.showSidebarPanel!==!1}),Ee(ft?.autoShowTranslation!==!1),Be(ft?.advancedOpen===!0),To((Vt.hotwords||[]).join(" ")),ct(Vt.chunkMinutes||15),Eo(Vt.diarize!==!1),v(Vt.provider||"api"),$(Vt.asrChannel||"auto"),Pe(Vt.realtime!==!1),te(ke?.deviceId||""),we(ke?.saveOnStop!==!1),Me(["original","bilingual","translation"].includes(ke?.displayMode)?ke.displayMode:"bilingual"),Ge(ke?.source||"auto"),P(ke?.tap?.supported!==!1),pe(!!ke?.draft?.available),Number.isFinite(Number(ke?.opacity))&&g(Number(ke.opacity)),Number.isFinite(Number(ke?.fontSize))&&It(Number(ke.fontSize)),Number.isFinite(Number(ke?.translationFontSize))&&Wt(Number(ke.translationFontSize)),Number.isFinite(Number(ke?.width))&&At(Number(ke.width)),Rt(),nn(a.items||[]),Nt(a.dir||""),an(Number(a.bytes)||0),ta(Array.isArray(d?.items)?d.items.length:0),Jt(b.models||[]),po(b.storage||null),Xt(b.storage?.dir||""),Po(b.config||{asrModel:"",translateModel:""}),yt(b.transcribe||null),mo(b.config?.asrModel||""),xt(b.config?.translateModel||""),fe(Z),S(Z.provider||"dsh"),O(Z.dshRoute||""),G(Z.target==="en"?"en":"zh"),J(Z.autoAfterTranscribe!==!1),Oe(Z.apiBase||"https://api.deepseek.com"),de(Z.apiModel||"deepseek-chat"),F(""),ne(""),Z.provider==="api"&&Fe(`${H}/translate/models`,"POST",{base:Z.apiBase,key:void 0}).then(xo=>{let Ko=Array.isArray(xo?.models)?xo.models:[];xe(Ko),Xe(Ko.length?`\u5DF2\u53D1\u73B0 ${Ko.length} \u4E2A\u6A21\u578B`:"")}).catch(()=>{})}catch(a){ne(a.message)}},[Rt]);(0,o.useEffect)(()=>{wo()},[wo]),(0,o.useEffect)(()=>{let a=!1;return Ce(`${H}/setup/plan?source=${Gt}&mode=${u==="local"||x==="local"?"local":"basic"}`).then(b=>{a||Io(b)}).catch(()=>{}),()=>{a=!0}},[Gt,u,x,re?.job?.status]),(0,o.useEffect)(()=>{if(!zt&&re?.job?.status!=="running")return;let a=window.setInterval(async()=>{try{let d=await Ce(`${H}/setup`);rt(d),d.job?.status!=="running"&&(vt(!1),wo())}catch{}},2500);return()=>window.clearInterval(a)},[zt,re?.job?.status,wo]);let bo=u==="api"&&x==="dsh"?"cloud":u==="local"&&x==="local"?"offline":u==="local"&&x==="dsh"?"hybrid":"custom",oa=async a=>{if(!He){be(a),ne("");try{let d=await Fe(`${H}/preset`,"POST",{preset:a});d.transcribe&&(v(d.transcribe.provider||"api"),d.transcribe.runtime&&yt(d.transcribe.runtime)),d.translate&&(fe(d.translate),S(d.translate.provider||"dsh"),J(d.translate.autoAfterTranscribe!==!1)),d.models&&(Po(d.models.config||{asrModel:"",translateModel:""}),mo(d.models.config?.asrModel||""),xt(d.models.config?.translateModel||""),Jt(d.models.models||[]),po(d.models.storage||null));let b=Cr.find(Z=>Z.id===a)?.title||a;ye(`\u5DF2\u5207\u6362\u5230\u300C${b}\u300D`)}catch(d){ne(d.message)}finally{be("")}}},eo=async(a,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ne("");try{let b=await Fe(`${H}/transcribe/settings`,"PUT",a);b.provider&&v(b.provider),b.asrChannel&&$(b.asrChannel),typeof b.realtime=="boolean"&&Pe(b.realtime),typeof b.diarize=="boolean"&&Eo(b.diarize),Number.isFinite(Number(b.chunkMinutes))&&ct(Number(b.chunkMinutes)),Array.isArray(b.hotwords)&&To(b.hotwords.join(" ")),b.runtime&&yt(b.runtime),d&&ye(d)}catch(b){ne(b.message)}},to=async(a,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ne("");try{let b=await Fe(`${H}/translate/settings`,"PUT",a);return fe(b),S(b.provider||"dsh"),typeof b.dshRoute=="string"&&O(b.dshRoute),G(b.target==="en"?"en":"zh"),J(b.autoAfterTranscribe!==!1),b.apiBase&&Oe(b.apiBase),b.apiModel&&de(b.apiModel),d&&ye(d),b}catch(b){return ne(b.message),null}},un=async(a,d="")=>{try{let b=await Fe(`${H}/ui-settings`,"PUT",a);typeof b?.showSidebarPanel=="boolean"&&En({showSidebarPanel:b.showSidebarPanel}),typeof b?.autoShowTranslation=="boolean"&&Ee(b.autoShowTranslation),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:b})),d&&ye(d)}catch(b){ne(b.message)}},oo=async(a,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ne("");try{let b=await Fe(`${H}/live/settings`,"PUT",a);typeof b.saveOnStop=="boolean"&&we(b.saveOnStop),["original","bilingual","translation"].includes(b.displayMode)&&Me(b.displayMode),b.source&&Ge(b.source),typeof b.deviceId=="string"&&te(b.deviceId),d&&ye(d)}catch(b){ne(b.message)}},no=async()=>{let a=z.trim();if(!a)return;Q("key");let d=await to({apiKey:a},"API Key \u5DF2\u4FDD\u5B58");Q(""),d&&(F(""),Ce(`${H}/transcribe/settings`).then(b=>{b?.runtime&&yt(b.runtime)}).catch(()=>{}))},jt=async(a=he,d=ee)=>{let b=String(a||"").trim(),Z=String(d||"").trim(),ft={};b&&(ft.apiBase=b),Z&&Z!=="__saved"&&(ft.apiModel=Z),Object.keys(ft).length&&await to(ft,"\u7F51\u5173\u8BBE\u7F6E\u5DF2\u4FDD\u5B58")},Ut=async()=>{let a=qt.split(/[\s,，、]+/).map(d=>d.trim()).filter(Boolean).slice(0,500);await eo({hotwords:a},"\u70ED\u8BCD\u5DF2\u4FDD\u5B58")},it=async a=>{ne("");try{let d=await Fe(`${H}/models`,"PUT",a);Po(d.config),mo(d.config?.asrModel||""),xt(d.config?.translateModel||""),Jt(d.models||[]),yt(d.transcribe||null),d.translate&&fe(d.translate),ye("\u6A21\u578B\u5DF2\u5207\u6362")}catch(d){ne(d.message)}},Ct=a=>{Number.isFinite(Number(a.opacity))&&g(Number(a.opacity)),Number.isFinite(Number(a.fontSize))&&It(Number(a.fontSize)),Number.isFinite(Number(a.translationFontSize))&&Wt(Number(a.translationFontSize)),Number.isFinite(Number(a.width))&&At(Number(a.width)),window.clearTimeout(oe.current),oe.current=window.setTimeout(()=>{Fe(`${H}/live/settings`,"PUT",a).catch(d=>ne(d.message))},300)},Sa=async()=>{Mo("\u6B63\u5728\u8BF7\u6C42\u97F3\u9891\u8BBE\u5907\u6743\u9650\u2026");try{let d=await navigator.mediaDevices.getUserMedia({audio:!0});for(let b of d.getTracks())b.stop()}catch(d){Mo(`\u65E0\u6CD5\u8BFB\u53D6\u97F3\u9891\u8BBE\u5907\uFF1A${d.message||d}`);return}let a=await Rt();Mo(a.length?`\u627E\u5230 ${a.length} \u4E2A\u97F3\u9891\u8F93\u5165\u8BBE\u5907`:"\u672A\u53D1\u73B0\u97F3\u9891\u8F93\u5165\u8BBE\u5907")},Pn=async(a="basic")=>{ne(""),vt(!0);try{await Fe(`${H}/setup/install`,"POST",{source:Gt,mode:a});let d=await Ce(`${H}/setup`);rt(d),ye(a==="local"?"\u5F00\u59CB\u4E0B\u8F7D\u79BB\u7EBF\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u2026":"\u5F00\u59CB\u5B89\u88C5\u57FA\u7840\u7EC4\u4EF6\u2026")}catch(d){vt(!1),ne(d.message)}},vn=async()=>{try{await Fe(`${H}/setup/cancel`,"POST",{}),ye("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u5B89\u88C5")}catch(a){ne(a.message)}},na=async()=>{Oo(!0);try{let a=await Ce(`${H}/setup/verify`);Zt(a),ye(a.ok?"\u73AF\u5883\u68C0\u67E5\u5168\u90E8\u901A\u8FC7":"\u90E8\u5206\u68C0\u67E5\u9879\u672A\u901A\u8FC7")}catch(a){ye(a.message||"\u68C0\u67E5\u5931\u8D25")}finally{Oo(!1)}},aa=async()=>{try{let a=await Ce(`${H}/setup/diagnose`),d=JSON.stringify(a,null,2);try{await navigator.clipboard.writeText(d)}catch{let b=document.createElement("textarea");b.value=d,b.style.position="fixed",b.style.opacity="0",document.body.appendChild(b),b.select(),document.execCommand("copy"),b.remove()}ye("\u8BCA\u65AD\u4FE1\u606F\u5DF2\u590D\u5236")}catch(a){ye(a.message||"\u590D\u5236\u5931\u8D25")}},ao=async()=>{I(!0);try{let[a,d,b]=await Promise.all([Ce(`${H}/dsh/models?force=1`),Ce(`${H}/transcribe/settings`).catch(()=>null),Ce(`${H}/translate/settings`).catch(()=>null)]);T({defaultSelection:a?.defaultSelection||null,providers:Array.isArray(a?.providers)?a.providers:[]}),d?.runtime&&yt(d.runtime),d?.asrChannel&&$(d.asrChannel),b&&fe(b),ye("\u5DF2\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868")}catch(a){ne(a.message||"\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{I(!1)}},Ma=async()=>{Ne(!0),Xe("");try{let a=await Fe(`${H}/translate/models`,"POST",{base:he,key:z.trim()||void 0}),d=Array.isArray(a?.models)?a.models:[];xe(d),Xe(d.length?`\u5DF2\u53D1\u73B0 ${d.length} \u4E2A\u6A21\u578B`:"\u8BE5\u5730\u5740\u672A\u8FD4\u56DE\u6A21\u578B\u5217\u8868\uFF0C\u53EF\u624B\u52A8\u8F93\u5165")}catch(a){Xe(a.message||"\u83B7\u53D6\u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{Ne(!1)}},Fo=async(a,d=!0)=>{tn(!0),ne("");try{let b=await Fe(`${H}/models/dir`,"POST",{dir:a,move:d});po(b.storage||null),Jt(b.models||[]),Xt(b.storage?.dir||"");let Z=(b.moved||[]).length;ye(Z?`\u5DF2\u8FC1\u79FB ${Z} \u4E2A\u6A21\u578B`:"\u6A21\u578B\u76EE\u5F55\u5DF2\u66F4\u65B0")}catch(b){ne(b.message)}finally{tn(!1)}},Ta=async a=>{Q(`model:${a}`),ne("");try{let d=await Fe(`${H}/models/remove`,"POST",{name:a});po(d||null),Jt(d.models||[]),ye(`\u5DF2\u5220\u9664 ${a}`)}catch(d){ne(d.message)}finally{Q("")}},mn=async a=>{ne("");try{let d=await Fe(`${H}/import/settings`,"PUT",{mode:a});De(b=>({...b,mode:d.mode})),ye("\u5BFC\u5165\u65B9\u5F0F\u5DF2\u4FDD\u5B58")}catch(d){ne(d.message)}},Da=async()=>{if(kt.orphans&&await wt({title:"\u6E05\u7406\u5BFC\u5165\u526F\u672C",message:`\u6E05\u7406 ${kt.orphans} \u4E2A\u672A\u5F15\u7528\u7684\u5BFC\u5165\u526F\u672C\uFF1F\u4E0D\u4F1A\u5F71\u54CD\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u6E05\u7406"})){Q("imports");try{let a=await Fe(`${H}/imports/orphans`,"DELETE",{});De(d=>({...d,orphans:0,orphanBytes:0})),ye(`\u5DF2\u6E05\u7406 ${a.removed||0} \u4E2A\u526F\u672C`)}catch(a){ne(a.message)}finally{Q("")}}},In=async()=>{pn(!0);try{ho(await Ce(`${H}/update?force=1`))}catch{ye("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}finally{pn(!1)}},An=()=>{let a=!Ye;Be(a),Fe(`${H}/ui-settings`,"PUT",{advancedOpen:a}).catch(()=>{})},St=Ot.length?Ot:[{name:uo.asrModel||"moss-transcribe-diarize",kind:"asr",ready:!!Ve?.modelReady},{name:uo.translateModel||"hy-mt3-1.8b-4bit",kind:"translate",ready:!!le?.localReady}],Ie=a=>a.kind||(/asr|sensevoice|sherpa|moss/i.test(a.name)?"asr":/^hy-mt/i.test(a.name)?"translate":""),Mt=St.filter(a=>Ie(a)==="asr"&&a.ready!==!1),gn=St.filter(a=>Ie(a)==="translate"&&a.ready!==!1),R=(a,d)=>{if(!d||a.some(Z=>Z.name===d))return a;let b=St.find(Z=>Z.name===d);return[{name:d,ready:b?b.ready!==!1:!1,kind:b?.kind||"",missing:!0},...a]},fn=R(Mt.length?Mt:St,vo),Qe=R(gn.length?gn:St,ut),Tt=!!(Ve?.installed&&Ve?.modelReady),gt=!!le?.localReady,On=u==="local"&&!Tt||x==="local"&&!gt,hn=!!(le?.hasApiKey||Ve?.api?.hasKey),Bn=Array.isArray(Ve?.asrChannels)?Ve.asrChannels:[],jo=Ve?.activeAsrChannel||null,Uo=!!(Ve?.api?.hasKey||jo),Ht=le?.dshDefaultLabel||(L.defaultSelection?`${L.defaultSelection.provider} / ${L.defaultSelection.model}`:""),Dt=!M||L.providers.some(a=>a.models?.some(d=>d.value===M)),Ho=!!(Tn&&re?.version&&re.version!==Tn),qe=!!(zt||re?.job?.status==="running");return o.default.createElement("div",{className:"podwave-root podwave-settings-host","data-pw-theme":r,style:{height:"auto",overflow:"visible"}},o.default.createElement("style",null,Xn),o.default.createElement("div",{className:"podwave-settings"},o.default.createElement("header",{className:"settings-head"},o.default.createElement("h1",null,"\u64AD\u5BA2"),o.default.createElement("p",null,"\u6240\u6709\u4FEE\u6539\u81EA\u52A8\u4FDD\u5B58\uFF0C\u7ACB\u5373\u751F\u6548\u3002")),Ho?o.default.createElement("div",{className:"settings-stale"},"\u63D2\u4EF6\u5DF2\u66F4\u65B0\u5230 v",Tn,"\uFF0C\u5F53\u524D\u8FD0\u884C\u7684\u540E\u53F0\u4ECD\u662F v",re.version,"\u3002",o.default.createElement("strong",null,"\u91CD\u542F DSH")," \u540E\u6240\u6709\u65B0\u4F18\u5316\u5C06\u5B8C\u5168\u751F\u6548\u3002"):null,Bt?o.default.createElement("div",{className:"banner error",onClick:()=>ne("")},Bt):null,st?o.default.createElement("div",{className:"settings-message"},st):null,o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5916\u89C2\u6A21\u5F0F"),o.default.createElement("p",{className:"settings-hint"},"\u5207\u6362\u6D45\u8272\u3001\u6DF1\u8272\u6216\u81EA\u52A8\u8DDF\u968F\u7CFB\u7EDF\u5916\u89C2\uFF0C\u4E3B\u754C\u9762\u4E0E\u8BBE\u7F6E\u9875\u5B9E\u65F6\u540C\u6B65\u3002"),o.default.createElement("div",{className:"theme-cards",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},o.default.createElement("button",{type:"button",className:`theme-card ${i==="light"?"is-active":""}`,"aria-pressed":i==="light",onClick:()=>{p("light"),ye("\u5DF2\u5207\u6362\u5230\u6D45\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-l"}),o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"}),o.default.createElement("div",{className:"sw-bar is-c"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6D45\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u62C9\u4E1D\u6696\u7070\u9762\u677F\uFF0C\u65E5\u95F4\u9AD8\u6E05\u6670"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="dark"?"is-active":""}`,"aria-pressed":i==="dark",onClick:()=>{p("dark"),ye("\u5DF2\u5207\u6362\u5230\u6DF1\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-dark-l"}),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}),o.default.createElement("div",{className:"sw-bar is-c-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6DF1\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u9633\u6781\u77F3\u58A8\u6697\u9762\uFF0C\u591C\u95F4\u4F4E\u7729\u5149"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="system"?"is-active":""}`,"aria-pressed":i==="system",onClick:()=>{p("system"),ye("\u5DF2\u5207\u6362\u4E3A\u8DDF\u968F\u7CFB\u7EDF")}},o.default.createElement("div",{className:"theme-swatch sw-sys","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"})),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u8DDF\u968F\u7CFB\u7EDF"),o.default.createElement("span",null,"\u5F53\u524D\u7CFB\u7EDF\u4E3A",s==="dark"?"\u6DF1\u8272":"\u6D45\u8272"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u4F7F\u7528\u65B9\u5F0F\uFF08\u4E00\u952E\u914D\u7F6E\uFF09"),o.default.createElement("p",{className:"settings-hint"},"\u9009\u4E00\u79CD\u6700\u987A\u624B\u7684\u65B9\u5F0F\uFF0C\u8F6C\u5199\u548C\u7FFB\u8BD1\u4F1A\u81EA\u52A8\u914D\u5408\u597D\u3002"),o.default.createElement("div",{className:"preset-grid"},Cr.map(a=>{let d=bo===a.id;return o.default.createElement("button",{key:a.id,type:"button",className:`preset-card ${d?"is-active":""}`,disabled:!!He,onClick:()=>oa(a.id)},o.default.createElement("div",{className:"preset-head"},o.default.createElement("span",{className:"preset-title"},a.title),o.default.createElement("span",{className:`preset-tag ${d?"is-active":""}`},d?"\u5F53\u524D":a.tag)),o.default.createElement("p",{className:"preset-desc"},a.desc))})),o.default.createElement("div",{className:"preset-summary"},o.default.createElement("span",null,"\u8F6C\u5199\uFF1A",u==="local"?Tt?`\u672C\u5730 ${Ve?.modelName||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u6A21\u578B\u672A\u5C31\u7EEA":Uo?`${jo?.label||"DSH \u4E91\u7AEF\u8BC6\u522B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672A\u68C0\u6D4B\u5230 DSH \u8BED\u97F3\u901A\u9053"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u7FFB\u8BD1\uFF1A",x==="dsh"?le?.dshReady?`DSH\uFF08${le.dshLabel}\uFF09`:"DSH \u6A21\u578B\uFF08\u5F85\u9009\u62E9\uFF09":x==="local"?gt?`\u672C\u5730 ${le?.localModel||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u7FFB\u8BD1\u672A\u5C31\u7EEA":`\u81EA\u5B9A\u4E49 API\uFF08${ee}\uFF09`)),On?o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{className:"settings-btn",disabled:qe,onClick:()=>Pn("local")},qe?"\u6B63\u5728\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B\u2026":"\u4E00\u952E\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B"),qe?o.default.createElement("button",{className:"settings-btn ghost",onClick:vn},"\u53D6\u6D88"):o.default.createElement("span",{className:"settings-status"},dn?.totalBytes?`\u7EA6\u9700\u4E0B\u8F7D ${Kt(dn.totalBytes)}`:"\u5B89\u88C5 Python \u8FD0\u884C\u73AF\u5883\u4E0E\u63A8\u8350\u672C\u5730\u6A21\u578B")):null,re?.job&&(qe||re.job.error)?o.default.createElement("div",{className:"setup-job"},o.default.createElement("div",{className:"setup-job-line"},o.default.createElement("span",null,re.job.stage||re.job.status),o.default.createElement("span",null,re.job.progress||0,"% \xB7 ",Kt(re.job.bytes)," / ",Kt(re.job.expected))),o.default.createElement("div",{className:"setup-progress"},o.default.createElement("span",{style:{width:`${re.job.progress||0}%`}})),re.job.error?o.default.createElement("p",{className:"settings-empty"},"\u5931\u8D25\uFF1A",re.job.error):null):null,o.default.createElement("div",{className:"settings-fields",style:{marginTop:14}},o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u8F6C\u5199\u6A21\u578B"),u==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:vo,onChange:a=>it({asrModel:a.target.value})},fn.map(a=>o.default.createElement("option",{key:a.name,value:a.name},a.name,a.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},Tt?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:w,onChange:a=>{let d=a.target.value;$(d),eo({asrChannel:d},"\u8F6C\u5199\u901A\u9053\u5DF2\u5207\u6362")}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u590D\u7528 DSH \u5DF2\u63A5\u901A\u9053",jo?`\uFF08${jo.label}\uFF09`:"\uFF08\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u901A\u9053\uFF09"),Bn.map(a=>o.default.createElement("option",{key:a.id,value:a.id},a.label))),o.default.createElement("span",{className:"settings-status"},Uo?"\u5DF2\u5C31\u7EEA":"\u9700\u5728 DSH \u767B\u5F55\u6216\u914D Key"))),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u6A21\u578B"),x==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:ut,onChange:a=>it({translateModel:a.target.value})},Qe.map(a=>o.default.createElement("option",{key:a.name,value:a.name},a.name,a.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},gt?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):x==="api"?o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"settings-status",style:{flex:1}},"\u81EA\u5B9A\u4E49\u7F51\u5173\uFF08",ee,"\uFF09"),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>{Ye||An()}},"\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:M,onChange:a=>{let d=a.target.value;O(d),to({provider:"dsh",dshRoute:d},d?"\u5DF2\u56FA\u5B9A DSH \u7FFB\u8BD1\u6A21\u578B":"\u5DF2\u8BBE\u4E3A\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B")}},o.default.createElement("option",{value:""},"\u8DDF\u968F DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B",Ht?`\uFF08${Ht}\uFF09`:""),!Dt&&M?o.default.createElement("option",{value:M},M,"\uFF08\u5DF2\u4FDD\u5B58\uFF09"):null,L.providers.map(a=>o.default.createElement("optgroup",{key:a.id,label:a.name},a.models.map(d=>o.default.createElement("option",{key:d.value,value:d.value},d.name!==d.id?`${d.name} (${d.id})`:d.id))))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",disabled:y,onClick:ao},y?"\u540C\u6B65\u4E2D\u2026":"\u5237\u65B0\u6A21\u578B"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B57\u5E55\u4E0E\u7FFB\u8BD1"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u76EE\u6807\u8BED\u8A00"),o.default.createElement("select",{value:B,onChange:a=>{let d=a.target.value==="en"?"en":"zh";G(d),to({target:d},"\u76EE\u6807\u8BED\u8A00\u5DF2\u66F4\u65B0"),un({translateTarget:d})}},o.default.createElement("option",{value:"zh"},"\u4E2D\u6587\uFF08\u5916\u8BED\u81EA\u52A8\u8BD1\u6210\u4E2D\u6587\uFF09"),o.default.createElement("option",{value:"en"},"English\uFF08\u4E2D\u6587\u81EA\u52A8\u8BD1\u6210\u82F1\u6587\uFF09"))),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ue,onChange:a=>{let d=a.target.checked;J(d),to({autoAfterTranscribe:d})}}),o.default.createElement("span",null,"\u5916\u8BED\u64AD\u5BA2\u8F6C\u5199\u5B8C\u81EA\u52A8\u7FFB\u8BD1\uFF08\u4E2D\u6587\u64AD\u5BA2\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4E0D\u7528\u518D\u624B\u52A8\u70B9\u7FFB\u8BD1\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ie,onChange:a=>{let d=a.target.checked;Ee(d),un({autoShowTranslation:d},"\u5DF2\u81EA\u52A8\u4FDD\u5B58")}}),o.default.createElement("span",null,"\u6253\u5F00\u5DF2\u6709\u8BD1\u6587\u7684\u5355\u96C6\u65F6\u9ED8\u8BA4\u5C55\u793A\u53CC\u8BED\u5B57\u5E55")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Le,onChange:a=>{let d=a.target.checked;Pe(d),eo({realtime:d})}}),o.default.createElement("span",null,"\u8FB9\u64AD\u8FB9\u51FA\u5B57\u5E55\uFF08\u4E91\u7AEF\u8F6C\u5199\u6A21\u5F0F\u4E0B\uFF0C\u64AD\u653E\u65F6\u6309\u8FDB\u5EA6\u6EDA\u52A8\u8BC6\u522B\uFF09")))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B9E\u65F6\u5B57\u5E55\uFF08\u542C\u7535\u8111\u58F0\u97F3\uFF09"),o.default.createElement("p",{className:"settings-hint"},$e?"macOS 14.2+ \u76F4\u63A5\u76D1\u542C\u7CFB\u7EDF\u58F0\u97F3\uFF0C\u65E0\u9700\u865A\u62DF\u58F0\u5361\u3002\u5B57\u5E55\u6846\u53EF\u76F4\u63A5\u62D6\u8FB9\u7F18\u6216\u53F3\u4E0B\u89D2\u6539\u5927\u5C0F\uFF08\u53CC\u51FB\u53F3\u4E0B\u89D2\u6062\u590D\u81EA\u52A8\u9AD8\u5EA6\uFF09\uFF0C\u60AC\u505C\u70B9 \u2699 \u53EF\u968F\u65F6\u5207\u663E\u793A\u5185\u5BB9\u3002":"\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891\u3001\u76F4\u64AD\u6216\u4F1A\u8BAE\uFF0C\u9700\u8981\u914D\u5408\u865A\u62DF\u58F0\u5361\uFF08\u53EF\u5728\u4E0B\u65B9\u9AD8\u7EA7\u8BBE\u7F6E\u4E2D\u9009\u8BBE\u5907\uFF09\u3002"),o.default.createElement("div",{className:"preset-summary",style:{marginBottom:12,alignItems:"center"}},o.default.createElement("span",null,"\u91C7\u96C6\uFF1A",$e?"\u7CFB\u7EDF\u97F3\u9891\u76F4\u91C7\uFF08\u5DF2\u652F\u6301\uFF09":"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u77AC\u65F6\u6EDA\u5B57\u8349\u7A3F\uFF1A",q?"\u5DF2\u542F\u7528\uFF08\u672C\u5730 SenseVoice\uFF09":"\u672A\u5B89\u88C5 SenseVoice\uFF0C\u4F7F\u7528\u4E91\u7AEF\u76F4\u51FA"),$e?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>Fe(`${H}/live/open-privacy`,"POST",{}).catch(()=>{}),title:"\u524D\u5F80 macOS \u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u5F55\u5C4F\u4E0E\u7CFB\u7EDF\u5F55\u97F3"},"\u6253\u5F00\u7CFB\u7EDF\u5F55\u97F3\u6743\u9650\u8BBE\u7F6E"):null),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u663E\u793A\u5185\u5BB9"),o.default.createElement("select",{value:me,onChange:a=>{let d=a.target.value;Me(d),oo({displayMode:d},"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F\u5DF2\u66F4\u65B0")}},o.default.createElement("option",{value:"bilingual"},"\u539F\u6587 + \u8BD1\u6587\uFF08\u53CC\u8BED\uFF09"),o.default.createElement("option",{value:"original"},"\u4EC5\u663E\u793A\u539F\u6587\uFF08\u66F4\u5FEB\uFF0C\u4E0D\u8C03\u7528\u7FFB\u8BD1\uFF09"),o.default.createElement("option",{value:"translation"},"\u4EC5\u663E\u793A\u8BD1\u6587\uFF08\u65E0\u8BD1\u6587\u65F6\u5E73\u6ED1\u663E\u793A\u539F\u6587\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E95\u677F\u4E0D\u900F\u660E\u5EA6"),o.default.createElement("input",{type:"range",min:"15",max:"100",step:"1",value:Math.round(Te*100),onChange:a=>Ct({opacity:Number(a.target.value)/100})}),o.default.createElement("span",{className:"settings-status"},Math.round(Te*100),"%")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u539F\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:W,onChange:a=>Ct({fontSize:Number(a.target.value)})}),o.default.createElement("span",{className:"settings-status"},W,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u8BD1\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"10",max:"42",step:"1",value:Dn,onChange:a=>Ct({translationFontSize:Number(a.target.value)})}),o.default.createElement("span",{className:"settings-status"},Dn,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7A97\u53E3\u5BBD\u5EA6"),o.default.createElement("input",{type:"range",min:"380",max:"1200",step:"10",value:Ro,onChange:a=>Ct({width:Number(a.target.value)})}),o.default.createElement("span",{className:"settings-status"},Ro,"px")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Y,onChange:a=>{let d=a.target.checked;we(d),oo({saveOnStop:d})}}),o.default.createElement("span",null,"\u505C\u6B62\u5B9E\u65F6\u5B57\u5E55\u65F6\u81EA\u52A8\u4FDD\u5B58\u8BB0\u5F55\uFF08\u53EF\u5728\u64AD\u5BA2\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u56DE\u770B\u4E0E\u5BFC\u51FA\uFF09")))),o.default.createElement("section",{className:`settings-card collapsible ${Ye?"is-open":""}`},o.default.createElement("button",{type:"button",className:"card-head",onClick:An,"aria-expanded":Ye,title:Ye?"\u6536\u8D77\u9AD8\u7EA7\u8BBE\u7F6E":"\u5C55\u5F00\u9AD8\u7EA7\u8BBE\u7F6E"},o.default.createElement("h2",null,"\u9AD8\u7EA7\u8BBE\u7F6E"),o.default.createElement("span",{className:"card-badge"},"\u6A21\u578B \xB7 \u7F51\u5173 \xB7 \u70ED\u8BCD \xB7 \u8BBE\u5907 \xB7 \u8BCA\u65AD"),o.default.createElement("span",{className:"card-caret","aria-hidden":"true"},"\u25BE")),Ye?o.default.createElement("div",{className:"advanced-body"},o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u7FFB\u8BD1\u5F15\u64CE\u4E0E\u81EA\u5B9A\u4E49\u7F51\u5173"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u5F15\u64CE"),o.default.createElement("select",{value:x,onChange:a=>to({provider:a.target.value})},o.default.createElement("option",{value:"dsh"},"DSH \u5F53\u524D\u6A21\u578B"),o.default.createElement("option",{value:"local"},"\u672C\u5730\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("option",{value:"api"},"\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9 API"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"API \u5730\u5740"),o.default.createElement("input",{value:he,onChange:a=>Oe(a.target.value),onBlur:()=>jt(he,ee),placeholder:"https://api.deepseek.com",spellCheck:!1})),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u5BF9\u8BDD\u6A21\u578B"),ve||!K.length?o.default.createElement("input",{value:ee,onChange:a=>de(a.target.value),onBlur:()=>jt(he,ee),placeholder:"deepseek-chat",spellCheck:!1}):o.default.createElement("select",{value:(K.includes(ee),ee),onChange:a=>{let d=a.target.value;de(d),jt(he,d)}},!K.includes(ee)&&ee?o.default.createElement("option",{value:ee},ee,"\uFF08\u5F53\u524D\u5DF2\u4FDD\u5B58\uFF09"):null,K.map(a=>o.default.createElement("option",{key:a,value:a},a))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:Ma,disabled:Se},Se?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u5217\u8868"),K.length?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>pt(a=>!a)},ve?"\u9009\u5217\u8868":"\u624B\u586B"):null),je?o.default.createElement("p",{className:"settings-status"},je):null,o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u81EA\u5B9A\u4E49 API Key"),o.default.createElement("input",{type:"password",value:z,onChange:a=>F(a.target.value),onBlur:no,onKeyDown:a=>{a.key==="Enter"&&(a.preventDefault(),no())},placeholder:hn?`\u5DF2\u4FDD\u5B58 ${le?.apiKeyMasked||"sk-****"}\uFF08\u53EF\u9009\uFF0C\u4EC5\u81EA\u5B9A\u4E49\u7F51\u5173\u7528\uFF09`:"sk-...\uFF08\u53EF\u9009\uFF0C\u4EC5\u4E0D\u4F7F\u7528 DSH \u901A\u9053\u65F6\u586B\u5199\uFF09",spellCheck:!1}),z.trim()?o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:Qt==="key",onClick:no},Qt==="key"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"):o.default.createElement("span",{className:"settings-status"},hn?"\u5DF2\u914D\u7F6E":"\u672A\u586B\u5199")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u8F6C\u5199\u7EC6\u8282"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E13\u6709\u70ED\u8BCD"),o.default.createElement("input",{value:qt,onChange:a=>To(a.target.value),onBlur:Ut,onKeyDown:a=>{a.key==="Enter"&&(a.preventDefault(),Ut())},placeholder:"\u7A7A\u683C\u5206\u9694\uFF0C\u4F8B\u5982\uFF1ADeepSeek \u64AD\u5BA2 \u7845\u8C37"})),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u5206\u5757\uFF08\u5206\uFF09"),o.default.createElement("input",{type:"number",min:"1",max:"60",value:Do,onChange:a=>ct(a.target.value),onBlur:()=>eo({chunkMinutes:Math.min(60,Math.max(1,Number(Do)||15))})}),o.default.createElement("span",{className:"settings-status"},"\u4EC5\u672C\u5730\u6A21\u578B\u751F\u6548")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Rn,onChange:a=>{let d=a.target.checked;Eo(d),eo({diarize:d})}}),o.default.createElement("span",null,"\u81EA\u52A8\u8BC6\u522B\u8BF4\u8BDD\u4EBA\uFF08MOSS \u81EA\u5E26\uFF1B\u5176\u5B83\u5F15\u64CE\u9700\u672C\u5730\u58F0\u7EB9\u6A21\u578B\uFF09")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u672C\u5730\u6A21\u578B\u4E0E\u5B58\u50A8\u4F4D\u7F6E"),Ve?.modelProblem?o.default.createElement("p",{className:"settings-stale"},Ve.modelProblem):null,o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u8F6C\u5199\u6A21\u578B"),o.default.createElement("select",{value:vo,onChange:a=>{let d=a.target.value;mo(d),it({asrModel:d})}},fn.map(a=>o.default.createElement("option",{key:a.name,value:a.name},a.name,a.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":a.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09")))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u7FFB\u8BD1\u6A21\u578B"),o.default.createElement("select",{value:ut,onChange:a=>{let d=a.target.value;xt(d),it({translateModel:d})}},Qe.map(a=>o.default.createElement("option",{key:a.name,value:a.name},a.name,a.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":a.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09"))))),Ue?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"model-path",style:{marginTop:10}},o.default.createElement("code",{className:"model-path-text",title:Ue.dir},Ue.dir),o.default.createElement("span",{className:"model-path-size"},js(Ue)," \xB7 \u5171 ",Kt(Ue.totalBytes))),o.default.createElement("p",{className:"settings-hint"},Bs(Ue)),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u66F4\u6539\u5B58\u653E\u4F4D\u7F6E"),o.default.createElement("input",{value:Lo,onChange:a=>Xt(a.target.value),placeholder:"~/Models/podwave",spellCheck:!1}),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:co||Lo.trim()===Ue.dir,onClick:()=>Fo(Lo,!0)},co?"\u8FC1\u79FB\u4E2D\u2026":"\u8FC1\u79FB"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>Fe(`${H}/models/open`,"POST",{}).catch(()=>{})},"\u6253\u5F00\u6A21\u578B\u6587\u4EF6\u5939"),Ue.projectDir&&Ue.dir!==Ue.projectDir?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:co,onClick:()=>Fo(Ue.projectDir,!0)},Fs(Ue)):null,Ue.custom?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:co,onClick:()=>Fo("",!0)},"\u6062\u590D\u9ED8\u8BA4\u4F4D\u7F6E"):null),Ot.length?o.default.createElement("ul",{className:"model-list"},Ot.map(a=>o.default.createElement("li",{key:a.name,className:"model-row"},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},a.name),o.default.createElement("span",{className:"model-meta"},a.kindLabel," \xB7 ",Kt(a.bytes),a.inUse?" \xB7 \u4F7F\u7528\u4E2D":"",a.ready?"":" \xB7 \u672A\u5C31\u7EEA")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:a.inUse||Qt===`model:${a.name}`,onClick:()=>Ta(a.name)},Qt===`model:${a.name}`?"\u5220\u9664\u4E2D\u2026":"\u5220\u9664")))):null):null,o.default.createElement("div",{className:"model-row",style:{marginTop:12,borderTop:"1px solid var(--line-soft)",paddingTop:12}},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},"\u5C0F\u5B87\u5B99\u79BB\u7EBF\u97F3\u9891\u7F13\u5B58"),o.default.createElement("span",{className:"model-meta"},"\u5171 ",fo.files," \u4E2A\u97F3\u9891 \xB7 ",Kt(fo.bytes),"\uFF08\u6E05\u7406\u540E\u4E0D\u5F71\u54CD\u5DF2\u751F\u6210\u7684\u5B57\u5E55\u4E0E\u8BD1\u6587\uFF09")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:!fo.bytes||sn,onClick:async()=>{ln(!0),ne("");try{let a=await fetch(`${H}/xyz/cache`,{method:"DELETE"}),d=await a.json().catch(()=>({}));if(!a.ok)throw new Error(d.error||"\u6E05\u7406\u5931\u8D25");rn({files:Number(d.files)||0,bytes:Number(d.bytes)||0}),ye(`\u5DF2\u6E05\u7406 ${d.removedFiles||0} \u4E2A\u7F13\u5B58\u97F3\u9891\uFF0C\u91CA\u653E ${Kt(d.freedBytes||0)}`)}catch(a){ne(a.message)}finally{ln(!1)}}},sn?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u97F3\u9891\u7F13\u5B58"))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5B9E\u65F6\u5B57\u5E55\u97F3\u9891\u6E90"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u91C7\u96C6\u65B9\u5F0F"),o.default.createElement("select",{value:V,onChange:a=>{let d=a.target.value;Ge(d),oo({source:d})}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\uFF08\u4F18\u5148\u7CFB\u7EDF\u97F3\u9891\uFF09"),o.default.createElement("option",{value:"tap"},"\u4EC5\u7CFB\u7EDF\u97F3\u9891\uFF08macOS 14.2+\uFF09"),o.default.createElement("option",{value:"browser"},"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE\uFF08BlackHole / VB-Cable\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u865A\u62DF\u58F0\u5361\u8BBE\u5907"),o.default.createElement("select",{value:U,onChange:a=>{let d=a.target.value,b=et.find(Z=>Z.deviceId===d)?.label||"";te(d),oo({deviceId:d,deviceLabel:b})}},o.default.createElement("option",{value:""},"\u81EA\u52A8\u9009\u62E9\uFF08\u4F18\u5148\u865A\u62DF\u58F0\u5361\uFF09"),et.map((a,d)=>o.default.createElement("option",{key:a.deviceId||d,value:a.deviceId},a.label||`\u97F3\u9891\u8F93\u5165 ${d+1}`))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:Sa},"\u68C0\u6D4B\u8BBE\u5907")),en?o.default.createElement("p",{className:"settings-status"},en):null)),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u73AF\u5883\u68C0\u67E5\u4E0E\u4F9D\u8D56\u5B89\u88C5"),re?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"setup-platform"},re.platform?.osLabel," \xB7 ",re.platform?.arch," \xB7 ",re.platform?.memoryGB,"GB \u5185\u5B58 \xB7 ",re.platform?.gpu," \xB7 \u63A8\u8350\uFF1A",re.engine?.label),o.default.createElement("ul",{className:"setup-components"},(re.components||[]).map(a=>o.default.createElement("li",{key:a.id,className:a.ready?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},a.label),o.default.createElement("span",{className:"setup-component-detail"},a.detail),!a.ready&&a.bytes?o.default.createElement("span",{className:"setup-component-size"},Kt(a.bytes)):null))),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E0B\u8F7D\u7EBF\u8DEF"),o.default.createElement("select",{value:Gt,onChange:a=>tt(a.target.value)},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u6D4B\u901F"),o.default.createElement("option",{value:"intl"},"\u56FD\u9645\uFF08Hugging Face / GitHub\uFF09"),o.default.createElement("option",{value:"cn"},"\u56FD\u5185\u955C\u50CF\uFF08hf-mirror / ModelScope\uFF09")))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn",disabled:qe,onClick:()=>Pn("local")},qe?"\u5B89\u88C5\u4E2D\u2026":"\u5B89\u88C5/\u8865\u9F50\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:Ao,onClick:na},Ao?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u5B89\u88C5"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:aa},"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F")),Yt?o.default.createElement("ul",{className:"setup-components",style:{marginTop:10}},Yt.checks.map(a=>o.default.createElement("li",{key:a.id,className:a.ok?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},a.label),o.default.createElement("span",{className:"setup-component-detail"},a.detail)))):null):o.default.createElement("p",{className:"settings-empty"},"\u6B63\u5728\u626B\u63CF\u672C\u673A\u73AF\u5883\u2026")),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5BFC\u5165\u7B56\u7565\u4E0E\u5B57\u5E55\u8BB0\u5F55"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:kt.mode==="copy",onChange:()=>mn("copy")}),o.default.createElement("span",null,"\u62D6\u5165\u97F3\u9891\u65F6\u590D\u5236\u5230 ~/.podwave/imports/\uFF08\u5220\u6E90\u6587\u4EF6\u4E5F\u4E0D\u5F71\u54CD\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:kt.mode==="reference",onChange:()=>mn("reference")}),o.default.createElement("span",null,"\u539F\u5730\u5F15\u7528\uFF08\u4E0D\u590D\u5236\u6587\u4EF6\uFF09"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:Da,disabled:Qt==="imports"||!kt.orphans},kt.orphans?`\u6E05\u7406 ${kt.orphans} \u4E2A\u5BFC\u5165\u526F\u672C\uFF08${(kt.orphanBytes/1048576).toFixed(1)} MB\uFF09`:"\u65E0\u672A\u5F15\u7528\u526F\u672C"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>Fe(`${H}/history/open`,"POST",{}).catch(()=>{}),disabled:!ea},"\u6253\u5F00\u5B57\u5E55\u6587\u4EF6\u5939\uFF08",go.length," \u96C6 \xB7 ",Kt($t),"\uFF09"),Ln>0?o.default.createElement("span",{className:"settings-status"},"\u542B ",Ln," \u6761\u5B9E\u65F6\u5B57\u5E55"):null),go.length>0?o.default.createElement("ul",{className:"history-list",style:{marginTop:10}},go.slice(0,8).map(a=>o.default.createElement("li",{key:a.id,className:"history-row"},o.default.createElement("div",{className:"history-main"},o.default.createElement("span",{className:"history-title"},a.title),o.default.createElement("span",{className:"history-meta"},a.duration?`${As(a.duration)} \xB7 `:"",a.lines," \u884C",a.translations?.length?` \xB7 \u5DF2\u8BD1 ${a.translations.join("/")}`:"")),o.default.createElement("span",{className:"history-date"},Os(a.completedAt))))):null),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u754C\u9762\u4E0E\u7248\u672C"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:on.showSidebarPanel,onChange:a=>{let d=a.target.checked;En({showSidebarPanel:d}),un({showSidebarPanel:d},"\u754C\u9762\u8BBE\u7F6E\u5DF2\u66F4\u65B0")}}),o.default.createElement("span",null,"\u5728 DSH \u4FA7\u8FB9\u680F\u663E\u793A\u300C\u64AD\u5BA2\u300D\u5165\u53E3"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:In,disabled:Bo},Bo?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u66F4\u65B0"),o.default.createElement("span",{className:"settings-status"},"\u5F53\u524D v",mt?.current||Tn,mt?.updateAvailable&&mt?.latest?` \xB7 \u65B0\u7248\u672C v${mt.latest} \u53EF\u7528`:mt?.latest?" \xB7 \u5DF2\u662F\u6700\u65B0":"")))):null)))}function Sr({size:r=16}){return Pt.default.createElement("svg",{width:r,height:r,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true"},Pt.default.createElement("rect",{x:"1.5",y:"6",width:"1.8",height:"4",rx:"0.9",fill:"currentColor",opacity:"0.5"}),Pt.default.createElement("rect",{x:"4.4",y:"3.6",width:"1.8",height:"8.8",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Pt.default.createElement("rect",{x:"7.3",y:"1.6",width:"1.8",height:"12.8",rx:"0.9",fill:"currentColor"}),Pt.default.createElement("rect",{x:"10.2",y:"4.4",width:"1.8",height:"7.2",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Pt.default.createElement("rect",{x:"13.1",y:"6.6",width:"1.8",height:"2.8",rx:"0.9",fill:"currentColor",opacity:"0.5"}))}function Us(){let r=yr();return Pt.default.createElement("div",{className:"podwave-root","data-pw-theme":r},Pt.default.createElement("style",null,Xn),Pt.default.createElement(za,null))}function Hs(r){r.slots.inject("main",()=>r.slots.register({name:"main",key:"podwave"},Us)),r.slots.inject("settings.section",()=>r.slots.register({name:"settings.section",id:"podwave",order:40,label:()=>"\u64AD\u5BA2"},Ca));let i=null,s=!0,p=!1,u=!1,v="podwave-hide-nav",w=x=>{if(typeof document>"u")return;let S=document.getElementById(v);x&&!S?(S=document.createElement("style"),S.id=v,S.textContent='button[aria-label="\u64AD\u5BA2"]{display:none!important}',document.head.appendChild(S)):!x&&S&&S.remove()};r.slots.inject("sidebar.panellist",()=>{if(p=!0,!(!s||i))return i=r.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},Sr),u=!0,()=>{i=null,u=!1}});let $=x=>{if(w(!x),s=x,x&&p&&!i)i=r.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},Sr),u=!0;else if(!x&&i){let S=i;i=null;try{typeof S?.dispose=="function"?S.dispose():typeof S=="function"?S():typeof S?.dispose>"u"&&typeof S?.unregister=="function"&&S.unregister()}catch{}}};fetch("/podwave/api/ui-settings").then(x=>x.ok?x.json():null).then(x=>$(x?.showSidebarPanel!==!1)).catch(()=>$(!0)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("podwave:ui-settings",x=>{$(x?.detail?.showSidebarPanel!==!1)})}var Vs=["slots"];

return module.exports}})
