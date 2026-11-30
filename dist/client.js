window.__ModuleLoader__.load({id:"dsh-podwave",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Ir=Object.create;var Bn=Object.defineProperty;var Ar=Object.getOwnPropertyDescriptor;var Or=Object.getOwnPropertyNames;var Br=Object.getPrototypeOf,jr=Object.prototype.hasOwnProperty;var Fr=(r,i)=>{for(var s in i)Bn(r,s,{get:i[s],enumerable:!0})},Ba=(r,i,s,p)=>{if(i&&typeof i=="object"||typeof i=="function")for(let c of Or(i))!jr.call(r,c)&&c!==s&&Bn(r,c,{get:()=>i[c],enumerable:!(p=Ar(i,c))||p.enumerable});return r};var st=(r,i,s)=>(s=r!=null?Ir(Br(r)):{},Ba(i||!r||!r.__esModule?Bn(s,"default",{value:r,enumerable:!0}):s,r)),Ur=r=>Ba(Bn({},"__esModule",{value:!0}),r);var vs={};Fr(vs,{apply:()=>cs,inject:()=>us});module.exports=Ur(vs);var Ct=st(require("react"),1);var jn=`/* Podwave \xB7 Direction 1: \u58F0\u97F3\u5DE5\u4F5C\u53F0\uFF08Studio Deck\uFF09\u5168\u91CF\u8BBE\u8BA1\u7CFB\u7EDF */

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

.podwave-root .folder-remove {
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

.podwave-root .folder-list li:hover .folder-remove,
.podwave-root .folder-list li:focus-within .folder-remove { opacity: 1; }
.podwave-root .folder-remove:hover { color: var(--danger); background: var(--danger-soft); }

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
`;var t=st(require("react"),1);var D=st(require("react"),1);function pe({name:r,size:i=18}){let s={width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"};switch(r){case"play":return D.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},D.default.createElement("path",{d:"M8 5.5c0-.8.9-1.3 1.6-.9l9 5.9c.6.4.6 1.4 0 1.8l-9 5.9c-.7.4-1.6-.1-1.6-.9V5.5Z"}));case"pause":return D.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},D.default.createElement("rect",{x:"7",y:"5",width:"3.4",height:"14",rx:"1"}),D.default.createElement("rect",{x:"13.6",y:"5",width:"3.4",height:"14",rx:"1"}));case"prev":return D.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},D.default.createElement("path",{d:"M7 5.5a1 1 0 0 1 2 0v13a1 1 0 0 1-2 0v-13Z"}),D.default.createElement("path",{d:"M18.4 6c.6-.4 1.6.1 1.6.9v10.2c0 .8-1 1.3-1.6.9l-7.6-5.1a1.1 1.1 0 0 1 0-1.8L18.4 6Z"}));case"next":return D.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},D.default.createElement("path",{d:"M17 5.5a1 1 0 0 0-2 0v13a1 1 0 0 0 2 0v-13Z"}),D.default.createElement("path",{d:"M5.6 6c-.6-.4-1.6.1-1.6.9v10.2c0 .8 1 1.3 1.6.9l7.6-5.1a1.1 1.1 0 0 0 0-1.8L5.6 6Z"}));case"plus":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M12 5v14M5 12h14"}));case"search":return D.default.createElement("svg",{...s},D.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"6"}),D.default.createElement("path",{d:"m15 15 4 4"}));case"folder":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}));case"volume":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),D.default.createElement("path",{d:"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"}));case"mute":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),D.default.createElement("path",{d:"m16 9.5 5 5M21 9.5l-5 5"}));case"tasks":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h12M8 18h12"}));case"check":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"m5 12.5 4.5 4.5L19 7"}));case"wave":return D.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},D.default.createElement("rect",{x:"4",y:"10",width:"2",height:"4",rx:"1"}),D.default.createElement("rect",{x:"8",y:"7",width:"2",height:"10",rx:"1"}),D.default.createElement("rect",{x:"12",y:"4",width:"2",height:"16",rx:"1"}),D.default.createElement("rect",{x:"16",y:"8",width:"2",height:"8",rx:"1"}),D.default.createElement("rect",{x:"20",y:"11",width:"2",height:"2",rx:"1"}));case"chevron-left":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"m14.5 6-6 6 6 6"}));case"chevron-right":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"m9.5 6 6 6-6 6"}));case"close":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));case"sun":return D.default.createElement("svg",{...s},D.default.createElement("circle",{cx:"12",cy:"12",r:"4"}),D.default.createElement("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"}));case"moon":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"}));case"monitor":return D.default.createElement("svg",{...s},D.default.createElement("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),D.default.createElement("path",{d:"M8 20h8M12 16v4"}));case"folder-plus":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}),D.default.createElement("path",{d:"M12 10.5v4.5M9.75 12.75h4.5"}));case"refresh":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M20 11a8 8 0 0 0-14.5-4.5M4 4v3.5h3.5"}),D.default.createElement("path",{d:"M4 13a8 8 0 0 0 14.5 4.5M20 20v-3.5h-3.5"}));case"trash":return D.default.createElement("svg",{...s},D.default.createElement("path",{d:"M4 7h16M9.5 4h5M10 11v6M14 11v6"}),D.default.createElement("path",{d:"M6.5 7l.8 11.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7"}));default:return null}}var Qn=st(require("react"),1);function _e(r){if(!Number.isFinite(r)||r<0)return"0:00";let i=Math.floor(r),s=Math.floor(i/3600),p=Math.floor(i%3600/60),c=i%60;return s>0?`${s}:${String(p).padStart(2,"0")}:${String(c).padStart(2,"0")}`:`${p}:${String(c).padStart(2,"0")}`}function cn(r){if(!r)return"\u2014";let i=Math.floor(r/3600),s=Math.round(r%3600/60);return i>0?`${i} \u5C0F\u65F6 ${s} \u5206`:`${Math.max(1,s)} \u5206\u949F`}function Po(r){if(!r)return"";let i=new Date(r),s=Date.now()-r;return s<60*1e3?"\u521A\u521A":s<3600*1e3?`${Math.floor(s/6e4)} \u5206\u949F\u524D`:s<1440*60*1e3?`${Math.floor(s/36e5)} \u5C0F\u65F6\u524D`:s<10080*60*1e3?`${Math.floor(s/864e5)} \u5929\u524D`:`${i.getMonth()+1} \u6708 ${i.getDate()} \u65E5`}function ja(r){let s=String(r||"").trim().match(/[A-Za-z\u3400-\u9fff]/);return s?s[0].toUpperCase():"\u266B"}function Lo(r){let i=String(r).split("/").filter(Boolean);return i.length<=2?`/${i.join("/")}`:`${i.slice(-2).join("/")}`}var Vr="/podwave/api";function Io({item:r,size:i=44,className:s=""}){let p={width:i,height:i};if(r&&r.hasCover){let c=r.coverAt?`?v=${r.coverAt}`:"";return Qn.default.createElement("img",{className:`cover ${s}`,style:p,src:`${Vr}/episodes/${r.id}/cover${c}`,alt:"",loading:"lazy",draggable:!1})}return Qn.default.createElement("div",{className:`cover cover-fallback ${s}`,style:p,"aria-hidden":!0},ja(r&&r.title))}var N=st(require("react"),1);var Fa="/podwave/api";async function _r(r){let i=await fetch(r),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return s}async function Kr(r,i){let s=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i??{})}),p=await s.json().catch(()=>({}));if(!s.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return p}var Wr=r=>["~/Downloads","~/Desktop","~/Documents"].includes(String(r||"").replace(/\/+$/,""));function Rn({folders:r=[],items:i=[],onSubmit:s,onPick:p,onRemoveFolder:c,onRescan:m,onDropFiles:h,onClose:$}){let b=(0,N.useRef)(null),M=(0,N.useRef)(null),z=(0,N.useRef)($);z.current=$;let[L,P]=(0,N.useState)(""),[C,x]=(0,N.useState)(!1),[A,K]=(0,N.useState)(!1),[X,ae]=(0,N.useState)(!1),[_,Le]=(0,N.useState)(""),[fe,Te]=(0,N.useState)(!1),[Ie,R]=(0,N.useState)(""),[Be,he]=(0,N.useState)([]),[we,ze]=(0,N.useState)([]),[He,H]=(0,N.useState)(!0),[J,y]=(0,N.useState)(null),[F,Z]=(0,N.useState)(!1),ge=(0,N.useMemo)(()=>{let f=new Map;for(let Y of i)Y?.root&&f.set(Y.root,(f.get(Y.root)||0)+1);return f},[i]),oe=(0,N.useCallback)(async()=>{H(!0);try{let f=await _r(`${Fa}/folders/suggestions`);he(Array.isArray(f?.suggestions)?f.suggestions:[]),ze(Array.isArray(f?.folders)?f.folders:[])}catch{he([])}finally{H(!1)}},[]);(0,N.useEffect)(()=>{oe()},[oe,r.length]),(0,N.useEffect)(()=>{let f=b.current;if(!f)return;f.open||f.showModal?.();let Y=()=>{f.returnValue="",z.current?.()};f.addEventListener("close",Y);let ue=null;if(!("closedBy"in HTMLDialogElement.prototype)){let xe=ye=>{let Ke=f.getBoundingClientRect();return ye.clientX<Ke.left||ye.clientX>Ke.right||ye.clientY<Ke.top||ye.clientY>Ke.bottom},Qe=!1,Je=ye=>{Qe=xe(ye)},lt=ye=>{Qe&&xe(ye)&&f.close()};f.addEventListener("pointerdown",Je),f.addEventListener("pointerup",lt),ue=()=>{f.removeEventListener("pointerdown",Je),f.removeEventListener("pointerup",lt)}}return()=>{f.removeEventListener("close",Y),ue?.(),f.open&&f.close()}},[]),(0,N.useEffect)(()=>{let f=L.trim();if(!f){y(null),Z(!1);return}let Y=!1;Z(!0);let ue=window.setTimeout(async()=>{try{let xe=await Kr(`${Fa}/folders/preview`,{path:f});Y||y(xe)}catch(xe){Y||y({ok:!1,error:xe.message})}finally{Y||Z(!1)}},250);return()=>{Y=!0,window.clearTimeout(ue)}},[L]);let Ve=()=>{let f=b.current;f?.open?f.close():$?.()},me=async()=>{if(!A){K(!0),R("");try{let f=await p();if(f?.canceled)return;if(f?.error)throw new Error(f.error);f?.path&&(await s(f.path),await oe())}catch(f){R(f.message)}finally{K(!1)}}},be=async f=>{if(!_){R(""),Le(f.path);try{if(f.alreadyAdded)await c?.(f.path,{skipConfirm:!0});else{if(f.overlap)throw new Error(`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${f.overlap}`);await s(f.path)}await oe()}catch(Y){R(Y.message)}finally{Le("")}}},B=async f=>{f.preventDefault();let Y=L.trim();if(!(!Y||C)){x(!0),R("");try{await s(Y),P(""),y(null),await oe()}catch(ue){R(ue.message)}finally{x(!1)}}},gt=async()=>{if(!(!m||X)){ae(!0);try{await m(),await oe()}catch(f){R(f.message)}finally{ae(!1)}}},De=async f=>{if(f.preventDefault(),f.stopPropagation(),Te(!1),!!h)try{await h(f.dataTransfer),await oe()}catch(Y){R(Y.message)}},ne=we.length?we:r.map(f=>({path:f,displayPath:f,name:Lo(f),count:ge.get(f)||0}));return N.default.createElement("dialog",{ref:b,className:"folder-dialog",closedby:"any","aria-labelledby":"pw-folder-dialog-title"},N.default.createElement("div",{className:"dlg-head"},N.default.createElement("div",{className:"dlg-head-title"},N.default.createElement("span",{className:"dlg-head-dot","aria-hidden":"true"}),N.default.createElement("h1",{id:"pw-folder-dialog-title"},"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u64AD\u5BA2\u6587\u4EF6\u5939")),N.default.createElement("button",{type:"button",className:"dlg-close",onClick:Ve,"aria-label":"\u5173\u95ED\u5F39\u7A97",title:"\u5173\u95ED (Esc)"},N.default.createElement(pe,{name:"close",size:16}))),N.default.createElement("div",{className:"dlg-body"},N.default.createElement("div",{className:`drop-zone ${fe?"is-over":""}`,onDragOver:f=>{[...f.dataTransfer?.types||[]].includes("Files")&&(f.preventDefault(),f.stopPropagation(),fe||Te(!0))},onDragLeave:f=>{f.currentTarget.contains(f.relatedTarget)||Te(!1)},onDrop:De},N.default.createElement("div",{className:"drop-left"},N.default.createElement("div",{className:"drop-icon","aria-hidden":"true"},N.default.createElement(pe,{name:"folder-plus",size:22})),N.default.createElement("div",null,N.default.createElement("strong",null,fe?"\u677E\u5F00\u4EE5\u6DFB\u52A0\u76EE\u5F55\u6216\u97F3\u9891":"\u4ECE\u7CFB\u7EDF\u9009\u62E9\u5668\u6D4F\u89C8\u6587\u4EF6\u5939"),N.default.createElement("span",null,"\u6216\u76F4\u63A5\u628A\u672C\u5730\u6587\u4EF6\u5939 / \u97F3\u9891\u62D6\u5230\u8FD9\u91CC\uFF0C\u81EA\u52A8\u76D1\u6D4B\u65B0\u589E\u5355\u96C6"))),N.default.createElement("button",{type:"button",className:"btn primary",onClick:me,disabled:A,autoFocus:!0},A?"\u6253\u5F00\u4E2D\u2026":"\u9009\u62E9\u6587\u4EF6\u5939")),N.default.createElement("div",null,N.default.createElement("div",{className:"dlg-sec-head"},N.default.createElement("span",{className:"dlg-sec-label"},"\u672C\u673A\u5E38\u7528\u76EE\u5F55\uFF08\u70B9\u51FB\u4E00\u952E\u6302\u8F7D / \u53D6\u6D88\uFF09"),He?N.default.createElement("span",{className:"dlg-sec-meta"},"\u63A2\u6D4B\u4E2D\u2026"):null),Be.length?N.default.createElement("div",{className:"suggest-grid"},Be.map(f=>{let ue=_===f.path?"\u5904\u7406\u4E2D\u2026":f.alreadyAdded?`\u5DF2\u6302\u8F7D${f.audioCount?` \xB7 ${f.audioCount}${f.truncated?"+":""}`:""}`:f.overlap?"\u8DEF\u5F84\u91CD\u53E0":f.audioCount>0?`\u53D1\u73B0 ${f.audioCount}${f.truncated?"+":""} \u97F3\u9891`:"\u70B9\u51FB\u6302\u8F7D";return N.default.createElement("button",{key:f.path,type:"button",className:`suggest-item ${f.alreadyAdded?"is-added":""} ${f.overlap?"is-overlap":""}`,disabled:!!_||!!f.overlap,onClick:()=>be(f),title:f.overlap?`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${f.overlap}`:f.path},N.default.createElement("span",{className:"suggest-info"},N.default.createElement("span",{className:"suggest-name"},f.label),N.default.createElement("span",{className:"suggest-path"},f.displayPath)),N.default.createElement("span",{className:"suggest-badge"},ue))})):He?null:N.default.createElement("p",{className:"dlg-muted"},"\u672A\u63A2\u6D4B\u5230\u5E38\u89C1\u672C\u5730\u76EE\u5F55\uFF0C\u8BF7\u4F7F\u7528\u4E0A\u65B9\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u6216\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u8DEF\u5F84\u3002")),ne.length>0?N.default.createElement("div",null,N.default.createElement("div",{className:"dlg-sec-head"},N.default.createElement("span",{className:"dlg-sec-label"},"\u5DF2\u6302\u8F7D\u76EE\u5F55\uFF08",ne.length,"\uFF09"),m?N.default.createElement("button",{type:"button",className:"dlg-rescan-btn",onClick:gt,disabled:X},N.default.createElement(pe,{name:"refresh",size:13}),N.default.createElement("span",null,X?"\u626B\u63CF\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF\u5168\u90E8")):null),N.default.createElement("ul",{className:"mounted-list"},ne.map(f=>N.default.createElement("li",{key:f.path,className:"mounted-row",title:f.path},N.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),N.default.createElement("span",{className:"mounted-info"},N.default.createElement("span",{className:"mounted-name"},f.name),N.default.createElement("span",{className:"mounted-path"},f.displayPath)),N.default.createElement("span",{className:"mounted-count"},f.count," \u96C6"),N.default.createElement("button",{type:"button",className:"mounted-del",onClick:async()=>{await c?.(f.path),await oe()},title:"\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8BE5\u6587\u4EF6\u5939\uFF08\u4E0D\u5220\u9664\u672C\u5730\u6587\u4EF6\uFF09"},"\u79FB\u9664"))))):null,N.default.createElement("form",{onSubmit:B},N.default.createElement("div",{className:"dlg-sec-head"},N.default.createElement("span",{className:"dlg-sec-label"},"\u624B\u52A8\u8DEF\u5F84\u6302\u8F7D\u4E0E\u5B9E\u65F6\u68C0\u6D4B")),N.default.createElement("div",{className:"path-row"},N.default.createElement("input",{ref:M,value:L,onChange:f=>{P(f.target.value),R("")},placeholder:"\u8F93\u5165\u6216\u7C98\u8D34\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4F8B\u5982 ~/Music/Podcasts",spellCheck:!1,"aria-label":"\u6587\u4EF6\u5939\u8DEF\u5F84"}),N.default.createElement("button",{type:"submit",className:"btn primary",disabled:C||!L.trim()||J&&J.ok===!1},C?"\u6302\u8F7D\u4E2D\u2026":"\u6302\u8F7D\u76EE\u5F55")),F&&L.trim()?N.default.createElement("div",{className:"preview-strip is-pending"},"\u6B63\u5728\u68C0\u67E5\u76EE\u5F55\u8DEF\u5F84\u4E0E\u97F3\u9891\u6570\u91CF\u2026"):J&&L.trim()?J.ok?N.default.createElement("div",{className:"preview-strip is-ok"},N.default.createElement("span",null,J.alreadyAdded?`\u8BE5\u76EE\u5F55\u5DF2\u5728\u5A92\u4F53\u5E93\u4E2D\uFF1A${J.displayPath}\uFF08\u7EA6 ${J.audioCount}${J.truncated?"+":""} \u4E2A\u97F3\u9891\uFF09`:`\u76EE\u5F55\u6709\u6548\uFF1A\u68C0\u6D4B\u5230 ${J.audioCount}${J.truncated?"+":""} \u4E2A\u97F3\u9891\u6587\u4EF6\uFF0C\u53EF\u76F4\u63A5\u6302\u8F7D`),N.default.createElement("span",{className:"preview-code"},"READY")):N.default.createElement("div",{className:"preview-strip is-err"},N.default.createElement("span",null,J.error||"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u76EE\u5F55"),N.default.createElement("span",{className:"preview-code"},"ERR")):null,J?.ok&&Wr(J.displayPath)?N.default.createElement("p",{className:"dlg-muted",style:{marginTop:6}},"\u63D0\u793A\uFF1A\u6302\u8F7D\u300C\u4E0B\u8F7D / \u684C\u9762 / \u6587\u7A3F\u300D\u6839\u76EE\u5F55\u4F1A\u5728\u65E5\u5E38\u4FDD\u5B58\u6587\u4EF6\u65F6\u89E6\u53D1\u626B\u63CF\uFF0C\u66F4\u63A8\u8350\u4E13\u95E8\u5EFA\u4E00\u4E2A\u64AD\u5BA2\u5B50\u6587\u4EF6\u5939\u3002"):null),Ie?N.default.createElement("div",{className:"dialog-error"},Ie):null),N.default.createElement("div",{className:"dlg-foot"},N.default.createElement("span",null,"Podwave \u4EC5\u8BFB\u53D6\u97F3\u9891\u5143\u6570\u636E\uFF0C\u7EDD\u4E0D\u79FB\u52A8\u3001\u6539\u540D\u6216\u4E0A\u4F20\u539F\u59CB\u6587\u4EF6"),N.default.createElement("button",{type:"button",className:"btn ghost",onClick:Ve},"\u5B8C\u6210")))}var k=st(require("react"),1);var Fe=st(require("react"),1);function Yt({trigger:r,title:i,align:s="end",placement:p="down",className:c="",buttonClassName:m="",disabled:h=!1,children:$}){let[b,M]=(0,Fe.useState)(!1),z=(0,Fe.useRef)(null);(0,Fe.useEffect)(()=>{if(!b)return;let P=x=>{z.current?.contains(x.target)||M(!1)},C=x=>{x.key==="Escape"&&M(!1)};return document.addEventListener("pointerdown",P),document.addEventListener("keydown",C),()=>{document.removeEventListener("pointerdown",P),document.removeEventListener("keydown",C)}},[b]),(0,Fe.useEffect)(()=>{h&&b&&M(!1)},[h,b]);let L=["pop-panel",s==="start"?"is-start":"",p==="up"?"is-up":""].filter(Boolean).join(" ");return Fe.default.createElement("span",{className:`pop-wrap ${c}`,ref:z},Fe.default.createElement("button",{type:"button",className:m||"pop-btn",onClick:()=>M(P=>!P),title:i,disabled:h,"aria-haspopup":"menu","aria-expanded":b},r),b?Fe.default.createElement("span",{className:L,role:"menu"},$({close:()=>M(!1)})):null)}function it({children:r,hint:i,checked:s=!1,danger:p=!1,disabled:c=!1,onSelect:m}){let h=["pop-item",s?"is-on":"",p?"is-danger":""].filter(Boolean).join(" ");return Fe.default.createElement("button",{type:"button",className:h,role:s?"menuitemcheckbox":"menuitem","aria-checked":s||void 0,disabled:c,onClick:m},Fe.default.createElement("span",null,r),i?Fe.default.createElement("span",{className:"pop-hint"},i):null)}function ea({children:r,hint:i,href:s,onSelect:p}){return Fe.default.createElement("a",{className:"pop-item",role:"menuitem",href:s,download:!0,onClick:p},Fe.default.createElement("span",null,r),i?Fe.default.createElement("span",{className:"pop-hint"},i):null)}var un=st(require("react"),1);function ta({value:r,onChange:i,compact:s=!1}){let p=Number.isFinite(Number(r))?Number(r):15;return un.default.createElement("label",{className:`sub-size ${s?"compact":""}`,title:"\u8C03\u6574\u5B57\u5E55\u5B57\u53F7\uFF08\u9762\u677F\u548C\u60AC\u6D6E\u5B57\u5E55\u5171\u7528\uFF09"},un.default.createElement("span",{className:"sub-size-label"},"\u5B57\u53F7"),un.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:p,"aria-label":"\u5B57\u5E55\u5B57\u53F7",onChange:c=>i(Number(c.target.value))}),un.default.createElement("span",{className:"sub-size-value"},p))}function Ua(r,i=[]){if(r==null||r==="")return null;if(typeof r=="number"&&Number.isFinite(r)){let m=Math.max(0,Math.floor(r)),h=Array.isArray(i)?i[m]||i.find(b=>b&&b.id===m):null,$=h&&typeof h=="object"&&h.label?h.label:`\u8BF4\u8BDD\u4EBA ${m+1}`;return{index:m,label:$}}let s=String(r).trim();if(!s)return null;if(Array.isArray(i)){let m=i.findIndex(h=>h&&typeof h=="object"&&(String(h.id)===s||String(h.raw)===s));if(m>=0){let h=i[m];return{index:Number.isFinite(Number(h.id))?Number(h.id):m,label:h.label||`\u8BF4\u8BDD\u4EBA ${m+1}`}}}let p=/^S0*(\d+)$/i.exec(s);if(p){let m=Math.max(1,Number(p[1]));return{index:m-1,label:`\u8BF4\u8BDD\u4EBA ${m}`}}if(/^\d+$/.test(s)){let m=Number(s);return{index:m,label:`\u8BF4\u8BDD\u4EBA ${m+1}`}}let c=Array.isArray(i)?i.indexOf(s):-1;return{index:c>=0?c:Math.abs(s.charCodeAt(0))%5,label:s}}function Ha(r){let i=String(r||"");return i?i.replace(/<\s*br\s*\/?>/gi,`
`).replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi,`
`).replace(/<\s*li[^>]*>/gi,"\u2022 ").replace(/<[^>]+>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&quot;/gi,'"').replace(/&#39;|&#x27;/gi,"'").replace(/\n{3,}/g,`

`).trim():""}var Va="/podwave/api",qr=k.default.memo(function({line:i,index:s,isActive:p,isEditing:c,isLast:m,draft:h,target:$,speakers:b,editRef:M,onSeek:z,onDraftChange:L,onSaveLine:P,onCancelEdit:C,onSplitLine:x,onMergeLine:A,onEditLine:K,onRetranslateLine:X}){let ae=Ua(i.speaker,b);return k.default.createElement("div",{"data-seg":s,className:`seg-row ${p?"active":""} ${c?"is-editing":""}`,role:"button",tabIndex:0,title:`\u8DF3\u8F6C\u5230 ${_e(i.start)}`,onClick:()=>z(i.start),onKeyDown:_=>{(_.key==="Enter"||_.key===" ")&&(_.preventDefault(),z(i.start))}},k.default.createElement("span",{className:"seg-time"},_e(i.start)),c?k.default.createElement("span",{className:"seg-edit",onClick:_=>_.stopPropagation()},k.default.createElement("textarea",{ref:M,value:h,rows:Math.min(4,Math.max(2,Math.ceil((h.length||1)/40))),onChange:_=>L(_.target.value),onKeyDown:_=>{_.key==="Enter"&&(_.metaKey||_.ctrlKey)&&P(i.id),_.key==="Escape"&&C()}}),k.default.createElement("span",{className:"seg-edit-actions"},k.default.createElement("button",{className:"seg-tool",onClick:()=>P(i.id)},"\u4FDD\u5B58"),k.default.createElement("button",{className:"seg-tool",onClick:()=>x(i.id,M.current?.selectionStart??Math.floor(h.length/2))},"\u62C6\u5206"),$&&X?k.default.createElement("button",{className:"seg-tool",title:"\u53EA\u91CD\u7FFB\u8FD9\u4E00\u884C\u7684\u8BD1\u6587",onClick:()=>X(i)},"\u91CD\u7FFB"):null,k.default.createElement("button",{className:"seg-tool",onClick:C},"\u53D6\u6D88"))):k.default.createElement(k.default.Fragment,null,ae?k.default.createElement("span",{className:`seg-speaker spk-${ae.index%5}`},ae.label):null,k.default.createElement("span",{className:"seg-text"},i.text,i.translations?.[$]?k.default.createElement("span",{className:"seg-trans"},i.translations[$]):null),k.default.createElement("span",{className:"seg-tools"},k.default.createElement("button",{className:"seg-tool",title:"\u7F16\u8F91\u8FD9\u4E00\u884C",onClick:_=>{_.stopPropagation(),K(i)}},"\u270E"),m?null:k.default.createElement("button",{className:"seg-tool",title:"\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76",onClick:_=>{_.stopPropagation(),A(i.id)}},"\u21E3"))))});function Fn({transcript:r,status:i,progress:s,stage:p,chunks:c,queued:m,elapsed:h,error:$,position:b,onSeek:M,onClose:z,onStart:L,onCancel:P,target:C,job:x,onChangeTarget:A,onTranslate:K,onRetranslate:X=null,onRetranslateLine:ae=null,onOpenSettings:_,inline:Le=!1,editingId:fe=null,draft:Te="",onDraftChange:Ie,onEditLine:R,onSaveLine:Be,onCancelEdit:he,onSplitLine:we,onMergeLine:ze,onValidate:He,onResegment:H,issues:J=[],fontSize:y=15,onFontSize:F=null,width:Z=null,height:ge=null,onResize:oe=null}){let Ve=(0,k.useRef)(null),me=(0,k.useRef)(null),be=(0,k.useRef)(null),B=(0,k.useRef)(null),[gt,De]=(0,k.useState)(!1),ne=r?.lines?.findIndex(O=>b>=O.start&&b<O.end)??-1;(0,k.useEffect)(()=>{if(ne<0||!Ve.current)return;Ve.current.querySelector(`[data-seg="${ne}"]`)?.scrollIntoView({block:"nearest"})},[ne]);let f=O=>{let ee=B.current;if(!ee)return null;let ke=O.clientX-ee.startX,W=O.clientY-ee.startY,u=Math.max(320,window.innerWidth-60),I=Math.max(220,window.innerHeight-(Le?160:140));return Le?{width:null,height:Math.round(Math.min(I,Math.max(240,ee.height+W)))}:{width:Math.round(Math.min(u,Math.max(320,ee.width-ke))),height:Math.round(Math.min(I,Math.max(200,ee.height-W)))}},Y=O=>{if(O.button!==void 0&&O.button!==0)return;let ee=be.current;if(!ee||!oe)return;O.preventDefault();let ke=ee.getBoundingClientRect();B.current={startX:O.clientX,startY:O.clientY,width:ke.width,height:ke.height},O.currentTarget.setPointerCapture?.(O.pointerId)},ue=O=>{if(!B.current)return;let ee=f(O);ee&&oe(ee.width,ee.height,!1)},xe=O=>{if(!B.current)return;let ee=f(O);B.current=null,O.currentTarget.releasePointerCapture?.(O.pointerId),ee&&oe(ee.width,ee.height,!0)},Qe=i==="queued"||i==="running",Je=x?.status==="running"||x?.status==="queued",lt=x?.missing??0,ye=Je?`\u7FFB\u8BD1\u4E2D${x?.progress?.total?` ${x.progress.done||0}/${x.progress.total}`:""}`:x?.status==="partial"?"\u7EED\u7FFB":x?.status==="error"?"\u91CD\u8BD5\u7FFB\u8BD1":"\u7FFB\u8BD1",Ke=async()=>{let ee=(r?.lines||[]).map(ke=>{let W=_e(ke.start),u=C?ke.translations?.[C]:"";return u?`${W} ${ke.text}
${" ".repeat(W.length+1)}${u}`:`${W} ${ke.text}`}).join(`
`);try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(ee);else{let ke=document.createElement("textarea");ke.value=ee,ke.style.position="fixed",ke.style.opacity="0",document.body.appendChild(ke),ke.select(),document.execCommand("copy"),document.body.removeChild(ke)}De(!0),setTimeout(()=>De(!1),1600)}catch{De(!1)}};return k.default.createElement("section",{ref:be,className:`transcript-panel ${Le?"inline":""} ${ge?"is-sized":""}`,style:{"--sub-size":`${y}px`,width:!Le&&Z?`${Z}px`:void 0,height:ge?`${ge}px`:void 0,maxHeight:ge?"none":void 0}},k.default.createElement("header",{className:"transcript-head"},k.default.createElement("h3",null,"\u5B57\u5E55"),r?k.default.createElement("span",{className:"transcript-meta"},r.language||"\u672A\u77E5\u8BED\u8A00"," \xB7 ",r.lines.length," \u884C",r.speakers?.length?` \xB7 ${r.speakers.length} \u4F4D\u8BF4\u8BDD\u4EBA`:""):null,k.default.createElement("div",{className:"transcript-actions"},k.default.createElement("select",{className:"tr-select",value:C,onChange:O=>A(O.target.value),title:"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F"},k.default.createElement("option",{value:""},"\u4EC5\u539F\u6587"),k.default.createElement("option",{value:"zh"},"\u4E2D\u6587\u53CC\u8BED"),k.default.createElement("option",{value:"en"},"English")),F?k.default.createElement(Yt,{className:"tr-fs",trigger:"Aa",title:`\u5B57\u5E55\u5B57\u53F7 ${y}px`,align:"end"},()=>k.default.createElement("span",{className:"pop-fs"},k.default.createElement(ta,{value:y,onChange:F}))):null,r&&C&&K?Je?k.default.createElement("span",{className:"mini-link tr-translate is-busy",title:"\u6B63\u5728\u7FFB\u8BD1\u5B57\u5E55"},ye):lt>0?k.default.createElement("button",{className:"mini-link tr-translate is-primary",onClick:K,title:`\u8FD8\u6709 ${lt} \u884C\u6CA1\u6709\u8BD1\u6587\uFF0C\u70B9\u8FD9\u91CC\u7FFB\u8BD1`},ye):null:null,k.default.createElement(Yt,{className:"tr-more",trigger:"\u22EF",title:"\u66F4\u591A"},({close:O})=>k.default.createElement(k.default.Fragment,null,r?k.default.createElement(it,{hint:"\u67E5\u7A7A\u884C\u4E0E\u65F6\u95F4\u8F74",onSelect:()=>{O(),He()}},"\u6821\u9A8C\u5B57\u5E55"):null,r&&H?k.default.createElement(it,{hint:"\u788E\u7247\u884C\u62FC\u56DE\u6574\u53E5",onSelect:()=>{O(),H()}},"\u6574\u7406\u65AD\u53E5"):null,r&&C&&X?k.default.createElement(it,{hint:"\u6574\u7BC7\u8986\u76D6\u91CD\u7FFB\uFF0C\u4F1A\u95EE\u4E00\u53E5",onSelect:()=>{O(),X()}},"\u91CD\u65B0\u7FFB\u8BD1"):null,_?k.default.createElement(it,{hint:"\u5728 DSH \u8BBE\u7F6E\u4E2D\u8C03\u6574",onSelect:()=>{O(),_()}},"\u8BBE\u7F6E"):null)),r?k.default.createElement(Yt,{className:"tr-export",trigger:"\u5BFC\u51FA",title:"\u5BFC\u51FA\u5B57\u5E55"},({close:O})=>k.default.createElement(k.default.Fragment,null,k.default.createElement(ea,{hint:C?"\u542B\u65F6\u95F4\u8F74\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u8F74\uFF0C\u526A\u8F91\u8F6F\u4EF6\u7528",href:`${Va}/episodes/${r.id}/transcript/export?format=srt&target=${C||"none"}`,onSelect:O},"\u5B57\u5E55\u6587\u4EF6 .srt"),k.default.createElement(ea,{hint:C?"\u542B\u65F6\u95F4\u6233\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u6233\u7684\u6587\u7A3F",href:`${Va}/episodes/${r.id}/transcript/export?format=md&target=${C||"none"}`,onSelect:O},"\u6587\u7A3F .md"),k.default.createElement(it,{hint:"\u7EAF\u6587\u672C\uFF0C\u8FDE\u8BD1\u6587\u4E00\u8D77",onSelect:Ke},gt?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"))):null,z?k.default.createElement("button",{className:"transcript-close",onClick:z,title:"\u6536\u8D77\u5B57\u5E55\u9762\u677F"},"\xD7"):null)),k.default.createElement("div",{className:"transcript-body",ref:Ve},r&&Qe?k.default.createElement("div",{className:"tr-strip"},k.default.createElement("span",null,i==="queued"?"\u6392\u961F\u4E2D\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":p==="diarizing"?"\u6B63\u5728\u5206\u79BB\u8BF4\u8BDD\u4EBA\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",s?.percent!=null?` ${s.percent}%`:"",p==="translating"&&s?.total?` \xB7 ${s.done||0}/${s.total} \u884C`:c?.total?` \xB7 \u7B2C ${Math.min((c.done||0)+1,c.total)}/${c.total} \u5757`:"",` \xB7 \u5DF2\u51FA ${r.lines.length} \u884C`),P?k.default.createElement("button",{className:"seg-tool",onClick:P},"\u53D6\u6D88"):null):null,r&&J?.length?k.default.createElement("div",{className:"tr-issues"},J.slice(0,5).map(O=>k.default.createElement("div",{key:O},"\xB7 ",O)),J.length>5?k.default.createElement("div",null,"\u2026\u5171 ",J.length," \u6761"):null):null,x?.status==="running"||x?.status==="queued"?k.default.createElement("div",{className:"tr-running"},"\u7FFB\u8BD1\u4E2D\u2026",x.progress?.total?` ${x.progress.done||0}/${x.progress.total}`:""):null,x?.status==="error"?k.default.createElement("div",{className:"tr-running err"},x.error,"\u5F85\u7FFB ",x.missing??0," \u884C\uFF0C\u70B9\u5DE5\u5177\u680F\u7684\u300C\u91CD\u8BD5\u7FFB\u8BD1\u300D\u518D\u8BD5\u4E00\u6B21"):null,x?.status==="partial"?k.default.createElement("div",{className:"tr-running"},"\u5DF2\u7FFB ",x.translated??0,"/",x.total??0," \u884C\uFF0C\u8FD8\u7F3A ",x.missing??0," \u884C \u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7EED\u7FFB\u300D\u63A5\u7740\u7FFB"):null,x?.status==="none"&&C&&r&&(x.missing??0)>0?k.default.createElement("div",{className:"tr-running"},"\u8FD8\u6CA1\u6709\u8BD1\u6587\uFF08\u5171 ",x.missing," \u884C\u5F85\u7FFB\uFF09\u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7FFB\u8BD1\u300D\u5F00\u59CB"):null,r?r.lines.map((O,ee)=>k.default.createElement(qr,{key:O.id,line:O,index:ee,isActive:ee===ne,isEditing:fe===O.id,isLast:ee===r.lines.length-1,draft:fe===O.id?Te:"",target:C,speakers:r.speakers,editRef:me,onSeek:M,onDraftChange:Ie,onSaveLine:Be,onCancelEdit:he,onSplitLine:we,onMergeLine:ze,onEditLine:R,onRetranslateLine:ae})):Qe?k.default.createElement("div",{className:"transcript-status"},i==="queued"?"\u6392\u961F\u4E2D\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":p==="merging"?"\u6B63\u5728\u5408\u5E76\u5B57\u5E55\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",s?.percent!=null?` ${s.percent}%`:"",c?.total?` \xB7 \u7B2C ${Math.min(c.done+1,c.total)}/${c.total} \u5757`:""," \xB7 \u5DF2\u7528 "+Math.round((h||0)/1e3)+" \u79D2",s?.percent!=null?k.default.createElement("span",{className:"tx-progress"},k.default.createElement("span",{style:{width:`${s.percent}%`}})):null,k.default.createElement("br",null),k.default.createElement("span",{className:"tx-hint"},"\u957F\u64AD\u5BA2\u4F1A\u81EA\u52A8\u5207\u5757\u8F6C\u5199\uFF1B\u5173\u6389\u9762\u677F\u4E5F\u4F1A\u7EE7\u7EED\u8DD1\uFF0C\u53EF\u5728\u300C\u4EFB\u52A1\u300D\u91CC\u770B\u8FDB\u5EA6\u3002"),k.default.createElement("br",null),P?k.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:P},"\u53D6\u6D88\u8F6C\u5199"):null):$?k.default.createElement("div",{className:"transcript-status"},k.default.createElement("span",{className:"err"},$),k.default.createElement("br",null),k.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:L},"\u91CD\u8BD5")):k.default.createElement("div",{className:"transcript-status"},"\u8FD8\u6CA1\u6709\u8F6C\u5199\u8FD9\u4E00\u96C6\u3002",k.default.createElement("br",null),k.default.createElement("button",{className:"btn primary",style:{marginTop:10},onClick:L},"\u5F00\u59CB\u8F6C\u5199"))),oe?k.default.createElement(k.default.Fragment,null,Le?null:k.default.createElement(k.default.Fragment,null,k.default.createElement("span",{className:"transcript-grip is-left",onPointerDown:Y,onPointerMove:ue,onPointerUp:xe,onPointerCancel:xe,title:"\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6"}),k.default.createElement("span",{className:"transcript-grip is-top",onPointerDown:Y,onPointerMove:ue,onPointerUp:xe,onPointerCancel:xe,title:"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6"})),k.default.createElement("span",{className:`transcript-resize ${Le?"is-inline":""}`,onPointerDown:Y,onPointerMove:ue,onPointerUp:xe,onPointerCancel:xe,onDoubleClick:()=>oe(null,null,!0),title:Le?"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09":"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"})):null)}var j=st(require("react"),1);var Jr=[["original","\u4EC5\u539F\u6587"],["bilingual","\u539F\u6587 + \u8BD1\u6587"],["translation","\u4EC5\u8BD1\u6587"]];function oa({lines:r=[],draft:i="",displayMode:s="bilingual",onDisplayMode:p,status:c="listening",error:m="",device:h="",count:$=0,elapsed:b=0,fontSize:M=15,level:z=0,hint:L="",onStop:P,onSave:C,onClose:x}){let A=(0,j.useRef)(null),K=(0,j.useRef)(null),X=(0,j.useRef)(null),ae=(0,j.useRef)(null),[_,Le]=(0,j.useState)(null),[fe,Te]=(0,j.useState)(null),Ie=r.slice(-6);(0,j.useEffect)(()=>{let y=A.current;y&&(y.scrollTop=y.scrollHeight)},[r.length,i,s]);let R=(y,F)=>{let Z=K.current,ge=Z?.offsetWidth||520,oe=Z?.offsetHeight||160;return{x:Math.min(Math.max(8,y),Math.max(8,window.innerWidth-ge-8)),y:Math.min(Math.max(8,F),Math.max(8,window.innerHeight-oe-8))}},Be=y=>{if(y.button!==void 0&&y.button!==0||y.target instanceof Element&&y.target.closest('button, input, select, a, [role="button"]'))return;let F=K.current;if(!F)return;let Z=F.getBoundingClientRect();X.current={dx:y.clientX-Z.left,dy:y.clientY-Z.top},y.currentTarget.setPointerCapture?.(y.pointerId)},he=y=>{let F=X.current;F&&Le(R(y.clientX-F.dx,y.clientY-F.dy))},we=y=>{X.current&&(X.current=null,y.currentTarget.releasePointerCapture?.(y.pointerId))},ze=y=>{if(y.button!==void 0&&y.button!==0)return;y.stopPropagation();let F=K.current;if(!F)return;let Z=F.getBoundingClientRect();ae.current={startX:y.clientX,startY:y.clientY,width:Z.width,height:Z.height},y.currentTarget.setPointerCapture?.(y.pointerId)},He=y=>{let F=ae.current;if(!F)return;y.stopPropagation();let Z=Math.round(Math.min(window.innerWidth-24,Math.max(360,F.width+(y.clientX-F.startX)))),ge=Math.round(Math.min(window.innerHeight-24,Math.max(140,F.height+(y.clientY-F.startY))));Te({width:Z,height:ge})},H=y=>{ae.current&&(y.stopPropagation(),ae.current=null,y.currentTarget.releasePointerCapture?.(y.pointerId))},J=c==="asking";return j.default.createElement("div",{ref:K,className:"live-caption",style:{..._?{left:_.x,top:_.y,bottom:"auto",transform:"none"}:{},...fe?{width:`${fe.width}px`,height:`${fe.height}px`,maxHeight:"none"}:{}}},j.default.createElement("div",{className:"live-caption-head",onPointerDown:Be,onPointerMove:he,onPointerUp:we,title:"\u62D6\u52A8\u6807\u9898\u680F\u53EF\u4EE5\u632A\u4F4D\u7F6E"},j.default.createElement("span",{className:"live-caption-dot","data-live":c==="listening"?"on":"off","aria-hidden":"true"}),j.default.createElement("span",{className:"live-caption-title"},"\u5B9E\u65F6\u5B57\u5E55"),j.default.createElement("span",{className:"live-caption-meta"},c==="starting"?"\u6B63\u5728\u6253\u5F00\u8BBE\u5907\u2026":null,c==="listening"?`${h||"\u7CFB\u7EDF\u58F0\u97F3"} \xB7 ${$} \u53E5 \xB7 ${_e(b)}`:null,c==="saving"?"\u6B63\u5728\u4FDD\u5B58\u2026":null,J?`\u5DF2\u505C\u6B62 \xB7 \u5171 ${$} \u53E5`:null),j.default.createElement("button",{type:"button",className:"icon-btn live-caption-close",title:J?"\u5173\u6389":"\u505C\u6B62\u5E76\u5173\u95ED",onPointerDown:y=>y.stopPropagation(),onClick:J?x:P},j.default.createElement(pe,{name:"close",size:14}))),j.default.createElement("div",{className:`live-meter ${z>.004?"is-live":""}`,title:"\u8F93\u5165\u7535\u5E73\uFF08\u8BF4\u8BDD\u65F6\u4F1A\u8DF3\uFF09"},j.default.createElement("span",{style:{width:`${Math.min(100,Math.max(2,z*400))}%`}})),j.default.createElement("div",{className:"live-caption-body",ref:A},Ie.length||i?j.default.createElement(j.default.Fragment,null,Ie.map(y=>{let F=y.translations?.zh||y.translations?.en||"",Z=s!=="translation"||!F,ge=s!=="original"&&!!F,oe=s==="translation"&&F?F:y.text;return j.default.createElement("div",{key:y.id,className:"live-line"},j.default.createElement("p",{className:"live-line-text",style:{fontSize:M}},oe),Z&&ge?j.default.createElement("p",{className:"live-line-tr",style:{fontSize:Math.round(M*.84)}},F):null)}),i?j.default.createElement("div",{className:"live-line is-draft"},j.default.createElement("p",{className:"live-line-text",style:{fontSize:M,opacity:.72}},i," \u2026")):null):j.default.createElement("p",{className:"live-caption-empty"},c==="starting"?"\u6B63\u5728\u6253\u5F00\u97F3\u9891\u8BBE\u5907\u2026":"\u7B49\u7740\u542C\u2026",c==="listening"?" \u64AD\u653E\u4EFB\u4F55\u58F0\u97F3\uFF0C\u5B57\u5E55\u4F1A\u4E00\u53E5\u4E00\u53E5\u51FA\u73B0\u3002":"")),L&&!m?j.default.createElement("p",{className:"live-caption-note"},L):null,m?j.default.createElement("p",{className:"live-caption-error"},m):null,j.default.createElement("div",{className:"live-caption-foot"},J?j.default.createElement(j.default.Fragment,null,j.default.createElement("span",{className:"live-caption-ask"},"\u4FDD\u5B58\u8FD9\u6B21\u5B57\u5E55\uFF1F"),j.default.createElement("button",{className:"btn ghost",onClick:()=>C(!1)},"\u4E0D\u7528"),j.default.createElement("button",{className:"btn primary",onClick:()=>C(!0)},"\u4FDD\u5B58")):j.default.createElement(j.default.Fragment,null,j.default.createElement("span",{className:"live-mode-switch",role:"group","aria-label":"\u663E\u793A\u5185\u5BB9"},Jr.map(([y,F])=>j.default.createElement("button",{key:y,type:"button",className:s===y?"is-on":"",onClick:()=>p?.(y)},F))),j.default.createElement("button",{className:"btn ghost",onClick:P,disabled:c==="saving"},"\u505C\u6B62"))),j.default.createElement("span",{className:"caption-resize",onPointerDown:ze,onPointerMove:He,onPointerUp:H,onPointerCancel:H,onDoubleClick:()=>Te(null),title:"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}))}function aa(r){if(!r||!r.length)return 0;let i=0;for(let s=0;s<r.length;s+=1)i+=r[s]*r[s];return Math.sqrt(i/r.length)}function na(r){return Math.round((Number(r)||0)*1e3)/1e3}var Xr=/blackhole|loopback|vb-?audio|vb-?cable|stereo ?mix|立体声混音|soundflower|virtual|existential|parrot|oray/i,Yr=/microphone|麦克风|mic\b/i;function _a(r){let i=String(r?.label||""),s=String(r?.deviceId||""),p=0;return Xr.test(i)&&(p+=100),Yr.test(i)&&(p-=10),i||(p-=5),(s==="default"||s==="communications")&&(p-=30),p}function ra(r){let i=(r||[]).filter(s=>s&&s.kind==="audioinput"&&s.deviceId);return i.length?[...i].sort((s,p)=>_a(p)-_a(s))[0]:null}var Un=class{constructor({sampleRate:i=16e3,silenceMs:s=450,maxMs:p=6e3,minMs:c=400,prerollMs:m=300}={}){this.sampleRate=i,this.silenceMs=s,this.maxMs=p,this.minMs=c,this.prerollMs=m,this.total=0,this.noise=null,this.inSpeech=!1,this.preroll=[],this.segment=[],this.segmentStart=0,this.silence=0,this.lastVoiced=0,this.firstVoiced=0}get threshold(){let i=this.noise===null?.005:this.noise;return Math.max(.005,Math.min(.05,i*2.5))}get seconds(){return this.total/this.sampleRate}push(i){let s=[];if(!i||!i.length)return s;let p=this.total;this.total+=i.length;let c=aa(i);this.noise===null&&(this.noise=c);let m=c>=this.threshold;if(!this.inSpeech)return m?(this.segment=this.preroll.slice(),this.segmentStart=this.segment.length?this.segment[0].at:p,this.preroll=[],this.segment.push({at:p,data:i}),this.inSpeech=!0,this.silence=0,this.firstVoiced=p,this.lastVoiced=this.total,s):(this.noise=this.noise*.9+c*.1,this.preroll.push({at:p,data:i}),this.trimPreroll(),s);this.segment.push({at:p,data:i}),m?(this.silence=0,this.lastVoiced=this.total):this.silence+=i.length;let h=(this.total-this.segmentStart)/this.sampleRate*1e3;if(this.silence/this.sampleRate*1e3>=this.silenceMs){let b=this.cut("silence");return b&&s.push(b),s}if(h>=this.maxMs){let b=this.cut("max");b&&s.push(b)}return s}flush(){if(!this.inSpeech)return[];let i=this.cut("flush");return i?[i]:[]}peekSamples(i=6){if(!this.inSpeech||!this.segment.length||(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3<350)return null;let p=this.segment.reduce((z,L)=>z+L.data.length,0),c=Math.round(i*this.sampleRate),m=Math.min(p,c),h=p-m,$=new Float32Array(m),b=0,M=0;for(let z of this.segment){let L=z.data.length;if(b+L<=h){b+=L;continue}let P=Math.max(0,h-b),C=P>0?z.data.subarray(P):z.data;$.set(C,M),M+=C.length,b+=L}return $}cut(i){let s=this.segmentStart/this.sampleRate,p=(this.lastVoiced-this.segmentStart)/this.sampleRate,c=this.segment.reduce((M,z)=>M+z.data.length,0),m=new Float32Array(c),h=0;for(let M of this.segment)m.set(M.data,h),h+=M.data.length;let $=Math.max(s+.2,s+Math.min(p+.12,c/this.sampleRate)),b=(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3;return this.inSpeech=!1,this.segment=[],this.silence=0,i==="silence"&&b<this.minMs?null:{samples:m,start:na(s),end:na($),seconds:na($-s),reason:i}}trimPreroll(){let i=Math.round(this.prerollMs/1e3*this.sampleRate),s=0;for(let p=this.preroll.length-1;p>=0;p-=1)if(s+=this.preroll[p].data.length,s>i){this.preroll=this.preroll.slice(p);return}}};function Ka(r,i=16e3){let s=r instanceof Float32Array?r:Float32Array.from(r||[]),p=new ArrayBuffer(44+s.length*2),c=new DataView(p),m=($,b)=>{for(let M=0;M<b.length;M+=1)c.setUint8($+M,b.charCodeAt(M))};m(0,"RIFF"),c.setUint32(4,36+s.length*2,!0),m(8,"WAVE"),m(12,"fmt "),c.setUint32(16,16,!0),c.setUint16(20,1,!0),c.setUint16(22,1,!0),c.setUint32(24,i,!0),c.setUint32(28,i*2,!0),c.setUint16(32,2,!0),c.setUint16(34,16,!0),m(36,"data"),c.setUint32(40,s.length*2,!0);let h=44;for(let $=0;$<s.length;$+=1){let b=Math.max(-1,Math.min(1,s[$]));c.setInt16(h,b<0?b*32768:b*32767,!0),h+=2}return new Uint8Array(p)}var Zr=`
class PodwaveTap extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0]
    const channel = input && input[0]
    if (channel && channel.length) this.port.postMessage(channel.slice(0))
    return true
  }
}
registerProcessor('podwave-tap', PodwaveTap)
`;async function qa(){if(!navigator.mediaDevices?.enumerateDevices)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u8BFB\u4E0D\u5230\u97F3\u9891\u8BBE\u5907\u5217\u8868\uFF08\u9700\u8981\u5B89\u5168\u4E0A\u4E0B\u6587\uFF09");return(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="audioinput")}async function Ja({deviceId:r="",onSegment:i,onLevel:s,segmenterOptions:p={}}={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u62FF\u4E0D\u5230\u97F3\u9891\u8F93\u5165\u63A5\u53E3");let c;try{c=await navigator.mediaDevices.getUserMedia({audio:{...r?{deviceId:{exact:r}}:{},channelCount:1,echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1})}catch(C){if(C?.name==="OverconstrainedError"&&r)c=await navigator.mediaDevices.getUserMedia({audio:!0,video:!1});else throw new Error(Gr(C))}let m;try{m=new AudioContext({sampleRate:16e3})}catch{m=new AudioContext}let h=m.sampleRate||16e3,$=new Un({...p,sampleRate:h}),b=C=>{i?.({wav:Ka(C.samples,h),start:C.start,end:C.end,seconds:C.seconds,reason:C.reason})},M=C=>{if(C){s?.(aa(C));for(let x of $.push(C))b(x)}},z=m.createMediaStreamSource(c),L;try{let C=URL.createObjectURL(new Blob([Zr],{type:"application/javascript"}));await m.audioWorklet.addModule(C),URL.revokeObjectURL(C),L=new AudioWorkletNode(m,"podwave-tap",{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:"explicit"}),L.port.onmessage=x=>M(x.data)}catch{L=m.createScriptProcessor(2048,1,1),L.onaudioprocess=C=>M(new Float32Array(C.inputBuffer.getChannelData(0)))}let P=m.createGain();return P.gain.value=0,z.connect(L),L.connect(P),P.connect(m.destination),await m.resume().catch(()=>{}),{label:c.getAudioTracks()[0]?.label||"",sampleRate:h,async stop(){try{for(let C of $.flush())b(C)}catch{}try{L.port&&(L.port.onmessage=null),L.onaudioprocess=null}catch{}for(let C of[z,L,P])try{C.disconnect()}catch{}for(let C of c.getTracks())C.stop();await m.close().catch(()=>{})}}}function Gr(r){let i=String(r?.name||"");return i==="NotAllowedError"||i==="SecurityError"?"\u6CA1\u6709\u97F3\u9891\u6743\u9650\u3002\u5728\u7CFB\u7EDF\u91CC\u5141\u8BB8 DSH \u4F7F\u7528\u9EA6\u514B\u98CE/\u97F3\u9891\u8F93\u5165\u4E4B\u540E\u518D\u8BD5":i==="NotFoundError"||i==="DevicesNotFoundError"?"\u627E\u4E0D\u5230\u8FD9\u4E2A\u97F3\u9891\u8BBE\u5907\u3002\u5148\u88C5\u865A\u62DF\u58F0\u5361\uFF08macOS \u7528 BlackHole\uFF09\uFF0C\u518D\u56DE\u6765\u9009\u5B83":i==="NotReadableError"?"\u8FD9\u4E2A\u8BBE\u5907\u88AB\u522B\u7684\u7A0B\u5E8F\u5360\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A\u8F93\u5165\u8BBE\u5907\u8BD5\u8BD5":r?.message||"\u6253\u4E0D\u5F00\u97F3\u9891\u8BBE\u5907"}var v=st(require("react"),1),Ue="/podwave/api";async function mt(r){let i=await fetch(r),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return s}async function Ao(r,i){let s=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i||{})}),p=await s.json().catch(()=>({}));if(!s.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return p}function Xa(r){let i=Math.max(0,Math.round(Number(r)||0)),s=Math.floor(i/3600),p=Math.floor(i%3600/60);return s?`${s} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function Ya(r){if(!r)return"";let i=new Date(r);return Number.isNaN(i.getTime())?"":`${i.getFullYear()}/${i.getMonth()+1}/${i.getDate()}`}function sa({onPlay:r,currentId:i}){let[s,p]=(0,v.useState)(null),[c,m]=(0,v.useState)(""),[h,$]=(0,v.useState)(""),[b,M]=(0,v.useState)(""),[z,L]=(0,v.useState)(""),[P,C]=(0,v.useState)(0),[x,A]=(0,v.useState)(!1),[K,X]=(0,v.useState)(""),[ae,_]=(0,v.useState)(""),[Le,fe]=(0,v.useState)([]),[Te,Ie]=(0,v.useState)(!1),[R,Be]=(0,v.useState)(null),[he,we]=(0,v.useState)([]),[ze,He]=(0,v.useState)(null),[H,J]=(0,v.useState)(!1),[y,F]=(0,v.useState)(""),[Z,ge]=(0,v.useState)(null),[oe,Ve]=(0,v.useState)(!1),[me,be]=(0,v.useState)(null),[B,gt]=(0,v.useState)(!1),De=(0,v.useCallback)(async(u=!1)=>{Ie(!0);try{let I=await mt(`${Ue}/xyz/subscriptions${u?"?refresh=1":""}`);fe(I.items||[])}catch(I){ne(I)}finally{Ie(!1)}},[]);function ne(u){let I=String(u?.message||"");if(I.includes("\u767B\u5F55\u5DF2\u8FC7\u671F")||I.includes("\u767B\u5F55\u5DF2\u5931\u6548")){p(tt=>({...tt||{},loggedIn:!1})),fe([]),Be(null),we([]),X(""),m("\u5C0F\u5B87\u5B99\u767B\u5F55\u5DF2\u8FC7\u671F\u3002\u6253\u5F00\u5C0F\u5B87\u5B99 App \u786E\u8BA4\u5DF2\u767B\u5F55\uFF0C\u518D\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u91CD\u65B0\u8FDE\u63A5\u3002");return}m(f(I))}function f(u){return u?u.includes("\u8BF7\u5347\u7EA7")?"\u5C0F\u5B87\u5B99\u7684\u77ED\u4FE1\u63A5\u53E3\u8981\u6C42\u65B0\u7248\u5BA2\u6237\u7AEF\u9A8C\u8BC1\uFF0C\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8BFB\u53D6 App \u7684\u767B\u5F55\u6001\u3002":u:"\u767B\u5F55\u5931\u8D25"}async function Y(){try{await Ao(`${Ue}/xyz/open-web`,{})}catch(u){ne(u)}}(0,v.useEffect)(()=>{mt(`${Ue}/xyz/status`).then(u=>{p(u),u.loggedIn&&De()}).catch(u=>ne(u)),mt(`${Ue}/xyz/local-app`).then(u=>be(u)).catch(()=>be({available:!1}))},[De]),(0,v.useEffect)(()=>{if(!P)return;let u=setInterval(()=>C(I=>Math.max(0,I-1)),1e3);return()=>clearInterval(u)},[P]);async function ue(){if(m(""),!/^1\d{10}$/.test(b.trim())){m("\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7");return}$("send");try{let u=await Ao(`${Ue}/xyz/auth/send-code`,{phone:b.trim(),areaCode:"+86"});C(60),u.devCode&&m(`\u5F00\u53D1\u6A21\u5F0F\u9A8C\u8BC1\u7801\uFF1A${u.devCode}`)}catch(u){ne(u)}finally{$("")}}async function xe(){if(m(""),!b.trim()||!z.trim()){m("\u8BF7\u586B\u5199\u624B\u673A\u53F7\u548C\u9A8C\u8BC1\u7801");return}$("login");try{await Ao(`${Ue}/xyz/auth/login`,{phone:b.trim(),code:z.trim(),areaCode:"+86"});let u=await mt(`${Ue}/xyz/status`);p(u),await De()}catch(u){ne(u)}finally{$("")}}async function Qe(){if(m(""),!K.trim()){m("\u8BF7\u7C98\u8D34 refresh token \u6216 access token");return}$("token");try{await Ao(`${Ue}/xyz/auth/token`,{refreshToken:K.trim(),deviceId:ae.trim()});let u=await mt(`${Ue}/xyz/status`);p(u),X(""),await De()}catch(u){ne(u)}finally{$("")}}async function Je(){m("");try{if(!navigator.clipboard?.readText)throw new Error("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34");let u=await navigator.clipboard.readText();if(!u.trim())throw new Error("\u526A\u8D34\u677F\u662F\u7A7A\u7684");X(u.trim())}catch(u){m(u?.message||"\u8BFB\u53D6\u526A\u8D34\u677F\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34")}}async function lt(){m(""),$("app");try{await Ao(`${Ue}/xyz/auth/from-app`,{});let u=await mt(`${Ue}/xyz/status`);p(u),await De(!0)}catch(u){ne(u)}finally{mt(`${Ue}/xyz/local-app`).then(u=>be(u)).catch(()=>{}),$("")}}async function ye(){$("logout");try{await Ao(`${Ue}/xyz/auth/logout`,{}),p({loggedIn:!1}),fe([]),Be(null),we([])}catch(u){ne(u)}finally{$("")}}async function Ke(u){Be(u),we([]),He(null),J(!0),m("");try{let I=await mt(`${Ue}/xyz/podcast/${encodeURIComponent(u.pid)}/episodes?limit=30`);we(I.items||[]),He(I.loadMoreKey||null)}catch(I){ne(I)}finally{J(!1)}}async function O(){if(!(!R||!ze||H)){J(!0);try{let u=new URLSearchParams({limit:"30",loadMoreKey:ze}),I=await mt(`${Ue}/xyz/podcast/${encodeURIComponent(R.pid)}/episodes?${u}`);we(tt=>[...tt,...I.items||[]]),He(I.loadMoreKey||null)}catch(u){ne(u)}finally{J(!1)}}}async function ee(u){$(`play:${u.eid}`),m("");try{await r(u)}catch(I){ne(I)}finally{$("")}}async function ke(){if(m(""),!y.trim()){m("\u8BF7\u7C98\u8D34\u64AD\u5BA2\u94FE\u63A5\u6216 24 \u4F4D pid");return}Ve(!0);try{let u=y.trim();if(/\/episode\//i.test(u)){let I=await mt(`${Ue}/xyz/public/episode?url=${encodeURIComponent(u)}`);ge({pid:I.podcast.pid,title:I.podcast.title,author:I.podcast.author,episodes:[I.episode]})}else{let I=await mt(`${Ue}/xyz/public/podcast?url=${encodeURIComponent(u)}`);ge(I.podcast)}}catch(u){ne(u)}finally{Ve(!1)}}async function W(u){$(`pplay:${u.eid}`),m("");try{await r({...u,public:!0})}catch(I){ne(I)}finally{$("")}}return s?s.loggedIn?R?v.default.createElement("div",{className:"xyz-panel"},v.default.createElement("div",{className:"xyz-head"},v.default.createElement("button",{className:"btn ghost",onClick:()=>{Be(null),we([])}},"\u2190 \u8FD4\u56DE\u8BA2\u9605"),v.default.createElement("div",{className:"xyz-podcast-title"},R.title)),H&&he.length===0?v.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u5355\u96C6\u2026"):null,v.default.createElement("div",{className:"xyz-eps"},he.map(u=>v.default.createElement("div",{key:u.eid,className:`xyz-ep ${i===`xyz${u.eid}`?"is-current":""}`},v.default.createElement("div",{className:"xyz-ep-main"},v.default.createElement("div",{className:"xyz-ep-title"},u.title),v.default.createElement("div",{className:"xyz-ep-meta"},Ya(u.pubDate)," \xB7 ",Xa(u.duration),u.hasTranscript?v.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,u.hasTranslation?v.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),v.default.createElement("button",{className:"btn primary",disabled:h===`play:${u.eid}`,onClick:()=>ee(u)},h===`play:${u.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E"))),!H&&he.length===0?v.default.createElement("p",{className:"xyz-hint"},"\u8FD9\u4E2A\u64AD\u5BA2\u6682\u65F6\u6CA1\u6709\u53EF\u64AD\u653E\u7684\u5355\u96C6\u3002"):null,ze?v.default.createElement("button",{className:"btn ghost xyz-more",disabled:H,onClick:O},H?"\u52A0\u8F7D\u4E2D\u2026":"\u52A0\u8F7D\u66F4\u591A"):null),c?v.default.createElement("p",{className:"xyz-error"},c):null):v.default.createElement("div",{className:"xyz-panel"},v.default.createElement("div",{className:"xyz-head"},v.default.createElement("div",null,v.default.createElement("div",{className:"xyz-podcast-title"},"\u5C0F\u5B87\u5B99"),v.default.createElement("div",{className:"xyz-hint"},s.profile?.nickname?`\u5DF2\u767B\u5F55\uFF1A${s.profile.nickname}`:"\u5DF2\u767B\u5F55",(s.profile?.avatar,""))),v.default.createElement("div",{className:"xyz-head-actions"},v.default.createElement("button",{className:"btn ghost",disabled:Te,onClick:()=>De(!0)},Te?"\u5237\u65B0\u4E2D\u2026":"\u5237\u65B0\u8BA2\u9605"),v.default.createElement("button",{className:"btn ghost",disabled:h==="logout",onClick:ye},"\u9000\u51FA\u767B\u5F55"))),Te?v.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u8BA2\u9605\u2026"):null,v.default.createElement("div",{className:"xyz-subs"},Le.map(u=>v.default.createElement("button",{key:u.pid,className:"xyz-sub-card",onClick:()=>Ke(u)},u.cover?v.default.createElement("img",{className:"xyz-cover",src:u.cover,alt:"",loading:"lazy"}):v.default.createElement("div",{className:"xyz-cover xyz-cover-empty"}),v.default.createElement("div",{className:"xyz-sub-text"},v.default.createElement("div",{className:"xyz-sub-title"},u.title),v.default.createElement("div",{className:"xyz-sub-meta"},u.author||""))))),!Te&&Le.length===0?v.default.createElement("p",{className:"xyz-hint"},"\u8FD8\u6CA1\u6709\u8BA2\u9605\u64AD\u5BA2\uFF0C\u5148\u53BB\u5C0F\u5B87\u5B99 App \u8BA2\u9605\u51E0\u4E2A\u5427\u3002"):null,c?v.default.createElement("p",{className:"xyz-error"},c):null):v.default.createElement("div",{className:"xyz-panel"},v.default.createElement("div",{className:"xyz-login"},v.default.createElement("h2",null,"\u8FDE\u63A5\u5C0F\u5B87\u5B99"),v.default.createElement("p",{className:"xyz-notice"},"\u5C0F\u5B87\u5B99\u6CA1\u6709\u5F00\u653E API\u3002\u63D2\u4EF6\u8BFB\u53D6\u4F60\u8D26\u53F7\u7684\u767B\u5F55\u6001\u6765\u540C\u6B65\u8BA2\u9605\u5E76\u5728\u7EBF\u64AD\u653E\uFF0Ctoken \u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002 \u7B2C\u4E09\u65B9\u63A5\u53E3\u6709\u6781\u5C0F\u6982\u7387\u89E6\u53D1\u98CE\u63A7\uFF0C\u8BF7\u81EA\u884C\u5224\u65AD\u662F\u5426\u4F7F\u7528\u3002"),v.default.createElement("div",{className:"xyz-actions"},v.default.createElement("button",{className:"btn primary",disabled:h==="app",onClick:lt},h==="app"?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u53D6\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6001")),v.default.createElement("p",{className:"xyz-hint"},me===null?"\u6B63\u5728\u68C0\u67E5\u672C\u673A\u5C0F\u5B87\u5B99 App\u2026":me.available?`\u5DF2\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6570\u636E${me.deviceId?`\uFF08\u8BBE\u5907 ${me.deviceId.slice(0,8)}\u2026\uFF09`:""}\uFF0C\u70B9\u4E0A\u9762\u6309\u94AE\u5373\u53EF\u8FDE\u63A5\uFF0C\u4E0D\u7528\u518D\u5F00\u7F51\u9875\u6216\u6309 F12\u3002`:`${me.reason||"\u6CA1\u6709\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99\u767B\u5F55\u6001"}\u3002\u5728\u5C0F\u5B87\u5B99 App \u91CC\u767B\u5F55\u540E\u56DE\u5230\u8FD9\u91CC\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002`),v.default.createElement("button",{className:"xyz-link",onClick:()=>gt(u=>!u)},B?"\u6536\u8D77\u624B\u52A8\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5\uFF08\u7F51\u9875\u7248\u590D\u5236 token / \u9A8C\u8BC1\u7801\u767B\u5F55\uFF09"),B?v.default.createElement(v.default.Fragment,null,v.default.createElement("ol",{className:"xyz-steps"},v.default.createElement("li",null,"\u70B9\u4E0B\u9762\u6309\u94AE\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875\u7248\uFF0C\u767B\u5F55\u3002"),v.default.createElement("li",null,"\u6309 F12 \u6253\u5F00\u5F00\u53D1\u8005\u5DE5\u5177\uFF0C\u5207\u5230 Network \u9762\u677F\uFF0C\u5237\u65B0\u9875\u9762\u3002"),v.default.createElement("li",null,"\u70B9\u4EFB\u610F\u4E00\u4E2A web-api.xiaoyuzhoufm.com \u7684\u8BF7\u6C42\uFF0C\u5728 Request Headers \u91CC\u590D\u5236 ",v.default.createElement("code",null,"x-jike-refresh-token"),"\uFF08\u62FF\u4E0D\u5230\u5C31\u590D\u5236 ",v.default.createElement("code",null,"x-jike-access-token"),"\uFF0C\u4E5F\u80FD\u4E34\u65F6\u7528\uFF09\u3002"),v.default.createElement("li",null,"\u7C98\u8D34\u5230\u4E0B\u9762\uFF0C\u70B9\u300C\u8FDE\u63A5\u300D\u3002")),v.default.createElement("div",{className:"xyz-actions"},v.default.createElement("button",{className:"btn ghost",onClick:Y},"\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875")),v.default.createElement("div",{className:"xyz-advanced"},v.default.createElement("label",null,v.default.createElement("span",null,"refresh token \u6216 access token"),v.default.createElement("input",{value:K,onChange:u=>X(u.target.value),placeholder:"x-jike-refresh-token / x-jike-access-token"}),v.default.createElement("button",{className:"xyz-link",type:"button",onClick:Je},"\u4ECE\u526A\u8D34\u677F\u7C98\u8D34")),v.default.createElement("label",null,v.default.createElement("span",null,"device id\uFF08\u53EF\u9009\uFF0C\u6362\u8BBE\u5907\u65F6\u586B\uFF09"),v.default.createElement("input",{value:ae,onChange:u=>_(u.target.value),placeholder:"x-jike-device-id"})),v.default.createElement("button",{className:"btn primary",disabled:h==="token",onClick:Qe},h==="token"?"\u9A8C\u8BC1\u4E2D\u2026":"\u8FDE\u63A5")),v.default.createElement("button",{className:"xyz-link",onClick:()=>A(u=>!u)},x?"\u6536\u8D77":"\u624B\u673A\u9A8C\u8BC1\u7801\u767B\u5F55\uFF08\u5C0F\u5B87\u5B99\u53EF\u80FD\u5DF2\u9650\u5236\uFF0C\u6210\u529F\u7387\u4F4E\uFF09"),x?v.default.createElement(v.default.Fragment,null,v.default.createElement("div",{className:"xyz-fields"},v.default.createElement("label",null,v.default.createElement("span",null,"\u624B\u673A\u53F7"),v.default.createElement("input",{value:b,onChange:u=>M(u.target.value),placeholder:"11 \u4F4D\u624B\u673A\u53F7",inputMode:"numeric"})),v.default.createElement("button",{className:"btn ghost",disabled:h==="send"||P>0,onClick:ue},P>0?`${P}s \u540E\u91CD\u53D1`:h==="send"?"\u53D1\u9001\u4E2D\u2026":"\u53D1\u9001\u9A8C\u8BC1\u7801")),v.default.createElement("div",{className:"xyz-fields"},v.default.createElement("label",null,v.default.createElement("span",null,"\u9A8C\u8BC1\u7801"),v.default.createElement("input",{value:z,onChange:u=>L(u.target.value),placeholder:"\u77ED\u4FE1\u9A8C\u8BC1\u7801",inputMode:"numeric"})),v.default.createElement("button",{className:"btn primary",disabled:h==="login",onClick:xe},h==="login"?"\u767B\u5F55\u4E2D\u2026":"\u767B\u5F55"))):null):null,v.default.createElement("div",{className:"xyz-public"},v.default.createElement("h3",null,"\u4E0D\u767B\u5F55\u4E5F\u80FD\u542C\uFF1A\u516C\u5F00\u64AD\u5BA2"),v.default.createElement("p",{className:"xyz-hint"},"\u7C98\u8D34\u5C0F\u5B87\u5B99\u64AD\u5BA2\u94FE\u63A5\uFF08/podcast/\u2026\uFF09\u6216\u5355\u96C6\u94FE\u63A5\uFF08/episode/\u2026\uFF09\uFF0C\u53EF\u76F4\u63A5\u5728\u7EBF\u64AD\u653E\u5E76\u4E0B\u8F7D\u8F6C\u5199\u516C\u5F00\u5355\u96C6\u3002"),v.default.createElement("div",{className:"xyz-fields"},v.default.createElement("label",null,v.default.createElement("span",null,"\u64AD\u5BA2\u94FE\u63A5 / pid"),v.default.createElement("input",{value:y,onChange:u=>F(u.target.value),placeholder:"https://www.xiaoyuzhoufm.com/podcast/\u2026"})),v.default.createElement("button",{className:"btn ghost",disabled:oe,onClick:ke},oe?"\u52A0\u8F7D\u4E2D\u2026":"\u6D4F\u89C8")),Z?v.default.createElement("div",{className:"xyz-eps"},v.default.createElement("div",{className:"xyz-ep-title"},Z.title,v.default.createElement("span",{className:"xyz-hint"}," \xB7 ",Z.author)),Z.episodes.map(u=>v.default.createElement("div",{key:u.eid,className:`xyz-ep ${i===`xyz${u.eid}`?"is-current":""}`},v.default.createElement("div",{className:"xyz-ep-main"},v.default.createElement("div",{className:"xyz-ep-title"},u.title),v.default.createElement("div",{className:"xyz-ep-meta"},Ya(u.pubDate)," \xB7 ",Xa(u.duration),u.hasTranscript?v.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,u.hasTranslation?v.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),v.default.createElement("button",{className:"btn primary",disabled:h===`pplay:${u.eid}`,onClick:()=>W(u)},h===`pplay:${u.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E")))):null),c?v.default.createElement("p",{className:"xyz-error"},c):null)):v.default.createElement("div",{className:"xyz-panel"},v.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u8BFB\u53D6\u5C0F\u5B87\u5B99\u767B\u5F55\u72B6\u6001\u2026"))}var q=st(require("react"),1);var vn="/podwave/api";async function Qr(r){let i=await fetch(r),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return s}function ia({items:r=[],onRefresh:i,onFlash:s}){let[p,c]=(0,q.useState)(""),[m,h]=(0,q.useState)(null),[$,b]=(0,q.useState)(!1),[M,z]=(0,q.useState)(!1),L=(0,q.useCallback)(async x=>{c(x),b(!0);try{let A=await Qr(`${vn}/live/history/${encodeURIComponent(x)}`);h(A.item||null)}catch(A){s?.(A.message||"\u8BFB\u53D6\u5931\u8D25"),h(null)}finally{b(!1)}},[s]);(0,q.useEffect)(()=>{p&&!r.some(x=>x.id===p)&&(c(""),h(null))},[r,p]);let P=async x=>{if(window.confirm("\u5220\u9664\u8FD9\u6761\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55\uFF1F\u4F1A\u540C\u65F6\u5220\u9664\u5BF9\u5E94\u7684 JSON / SRT / MD \u6587\u4EF6\u3002"))try{if(!(await fetch(`${vn}/live/history/${encodeURIComponent(x)}`,{method:"DELETE"})).ok)throw new Error("\u5220\u9664\u5931\u8D25");p===x&&(c(""),h(null)),await i?.(),s?.("\u5DF2\u5220\u9664\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55")}catch(A){s?.(A.message||"\u5220\u9664\u5931\u8D25")}},C=async()=>{if(!m?.lines?.length)return;let x=m.target||"zh",A=m.lines.map(K=>{let X=_e(K.start),ae=K.translations?.[x]||K.translations?.zh||K.translations?.en||"";return ae?`${X} ${K.text}
${" ".repeat(X.length+1)}${ae}`:`${X} ${K.text}`}).join(`
`);try{await navigator.clipboard.writeText(A),z(!0),setTimeout(()=>z(!1),1600)}catch{s?.("\u590D\u5236\u5931\u8D25")}};if(m){let x=m.target||"zh";return q.default.createElement("section",{className:"live-history-detail"},q.default.createElement("div",{className:"detail-top"},q.default.createElement("button",{className:"back-link",onClick:()=>{c(""),h(null)}},"\u2190 \u8FD4\u56DE\u5B9E\u65F6\u8BB0\u5F55"),q.default.createElement("div",{className:"live-history-actions"},q.default.createElement("a",{className:"btn ghost",href:`${vn}/live/history/${encodeURIComponent(m.id)}/export?format=srt`},"\u5BFC\u51FA .srt"),q.default.createElement("a",{className:"btn ghost",href:`${vn}/live/history/${encodeURIComponent(m.id)}/export?format=md`},"\u5BFC\u51FA .md"),q.default.createElement("button",{className:"btn ghost",onClick:C},M?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"),q.default.createElement("button",{className:"btn ghost danger",onClick:()=>P(m.id)},"\u5220\u9664"))),q.default.createElement("h2",{className:"live-history-title"},m.title),q.default.createElement("p",{className:"live-history-sub"},"\u5171 ",m.lines?.length||0," \u53E5 \xB7 ",Po(m.createdAt)),q.default.createElement("div",{className:"live-history-lines"},(m.lines||[]).map(A=>{let K=A.translations?.[x]||A.translations?.zh||A.translations?.en||"";return q.default.createElement("div",{key:A.id,className:"live-history-line"},q.default.createElement("span",{className:"seg-time"},_e(A.start)),q.default.createElement("span",{className:"seg-text"},A.text,K?q.default.createElement("span",{className:"seg-trans"},K):null))})))}return q.default.createElement("section",{className:"live-history-panel"},$?q.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u8BB0\u5F55\u2026"):null,!$&&r.length===0?q.default.createElement("div",{className:"empty"},q.default.createElement("p",null,"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55"),q.default.createElement("p",{className:"empty-hint"},"\u70B9\u53F3\u4E0A\u89D2\u300C\u5B9E\u65F6\u5B57\u5E55\u300D\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF1B\u5F00\u542F\u300C\u505C\u6B62\u65F6\u81EA\u52A8\u4FDD\u5B58\u300D\u540E\uFF0C\u6BCF\u6B21\u7ED3\u675F\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\uFF0C\u65B9\u4FBF\u56DE\u770B\u548C\u5BFC\u51FA\u3002")):null,!$&&r.length>0?q.default.createElement("div",{className:"live-history-list"},r.map(x=>q.default.createElement("div",{key:x.id,className:"live-history-card",role:"button",tabIndex:0,onClick:()=>L(x.id),onKeyDown:A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),L(x.id))}},q.default.createElement("div",{className:"live-history-card-main"},q.default.createElement("div",{className:"live-history-card-title"},x.title),q.default.createElement("div",{className:"live-history-card-meta"},Po(x.createdAt)," \xB7 ",x.lines," \u53E5",x.durationSec?` \xB7 ${cn(x.durationSec)}`:""),x.preview?q.default.createElement("div",{className:"live-history-card-preview"},x.preview):null),q.default.createElement("div",{className:"live-history-card-ops",onClick:A=>A.stopPropagation()},q.default.createElement("a",{className:"mini-link",href:`${vn}/live/history/${encodeURIComponent(x.id)}/export?format=md`},"\u5BFC\u51FA MD"),q.default.createElement("button",{className:"mini-link",onClick:()=>P(x.id)},"\u5220\u9664"))))):null)}var po=require("react"),Vn="podwave:themeMode",Hn=new Set(["system","light","dark"]);function Qa(r){return Hn.has(r)?r:"system"}function Za(){try{let r=window.localStorage?.getItem(Vn);return r?Qa(r):"system"}catch{return"system"}}function la(r){try{if(!window.localStorage)return;r==="system"?window.localStorage.removeItem(Vn):window.localStorage.setItem(Vn,r)}catch{}}function Rr(r){let i=String(r||"").match(/rgba?\(([^)]+)\)/);if(!i)return null;let s=i[1].split(",").map(c=>Number.parseFloat(c));if(s.length<3||s.length>3&&s[3]===0)return null;let p=c=>{let m=c/255;return m<=.03928?m/12.92:((m+.055)/1.055)**2.4};return .2126*p(s[0])+.7152*p(s[1])+.0722*p(s[2])}function es(){if(typeof document>"u")return null;for(let r of[document.body,document.documentElement]){if(!r)continue;let i=getComputedStyle(r).backgroundColor,s=Rr(i);if(s!==null)return s}return null}function Ga(){if(typeof document>"u")return"dark";let r=es();if(r!==null)return r>.5?"light":"dark";let i=[document.documentElement.className,document.documentElement.dataset.theme,document.body?.className].filter(Boolean).join(" ").toLowerCase();return/\blight\b/.test(i)?"light":/\bdark\b/.test(i)?"dark":window.matchMedia?.("(prefers-color-scheme: light)")?.matches?"light":"dark"}function ts(r,{persistRemote:i=!0}={}){let s=Qa(r);return la(s),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:theme-mode",{detail:{mode:s}})),i&&typeof fetch=="function"&&fetch("/podwave/api/ui-settings",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({themeMode:s})}).then(p=>p.ok?p.json():null).then(p=>{p&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:p}))}).catch(()=>{}),s}function mn(){let[r,i]=(0,po.useState)(Ga),[s,p]=(0,po.useState)(Za);(0,po.useEffect)(()=>{let h=()=>i(Ga());h();let $=new MutationObserver(h);$.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.body&&$.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]});let b=window.matchMedia?.("(prefers-color-scheme: light)"),M=window.matchMedia?.("(prefers-color-scheme: dark)");b?.addEventListener?.("change",h),M?.addEventListener?.("change",h);let z=x=>{let A=x?.detail?.mode;Hn.has(A)&&p(A)},L=x=>{let A=x?.detail?.themeMode;Hn.has(A)&&(la(A),p(A))},P=x=>{x.key===Vn&&p(Za())};window.addEventListener("podwave:theme-mode",z),window.addEventListener("podwave:ui-settings",L),window.addEventListener("storage",P);let C=!1;return fetch("/podwave/api/ui-settings").then(x=>x.ok?x.json():null).then(x=>{C||!x||Hn.has(x.themeMode)&&(la(x.themeMode),p(x.themeMode))}).catch(()=>{}),()=>{C=!0,$.disconnect(),b?.removeEventListener?.("change",h),M?.removeEventListener?.("change",h),window.removeEventListener("podwave:theme-mode",z),window.removeEventListener("podwave:ui-settings",L),window.removeEventListener("storage",P)}},[]);let c=(0,po.useCallback)(h=>{let $=ts(h);p($)},[]);return{theme:s==="system"?r:s,mode:s,systemTheme:r,setMode:c}}function Ra(){return mn().theme}function da(r){return String(r||"").replace(/\\/g,"/").replace(/^\/+|\/+$/g,"")}function er(r,i){let s=da(i),p=s?`${s}/`:"",c=new Map;for(let m of r){let h=da(m?.rel);if(!h||p&&!h.startsWith(p))continue;let b=h.slice(p.length).split("/")[0];if(!b)continue;let M=p?`${p}${b}`:b,z=c.get(M)||{rel:M,name:b,count:0};z.count+=1,c.set(M,z)}return[...c.values()].sort((m,h)=>m.name.localeCompare(h.name,"zh-Hans-CN"))}function tr(r,i){let s=[{rel:"",label:r}],p=da(i);if(!p)return s;let c="";for(let m of p.split("/").filter(Boolean))c=c?`${c}/${m}`:m,s.push({rel:c,label:m});return s}function or(r){if(r.type==="download")return r.status==="done"?"\u5DF2\u4E0B\u8F7D":r.status==="error"||r.status==="interrupted"?r.error||"\u4E0B\u8F7D\u5931\u8D25":`\u4E0B\u8F7D\u4E2D${r.progress?` ${r.progress}%`:""}`;let i=r.progress?.percent,s=r.chunks?.total?` \xB7 ${r.chunks.done}/${r.chunks.total} \u5757`:"";return r.status==="done"?`\u5B8C\u6210${r.lineCount?` \xB7 ${r.lineCount} \u884C`:""}${r.language?` \xB7 ${r.language}`:""}`:r.status==="error"||r.status==="interrupted"?r.error||"\u5931\u8D25":r.status==="cancelled"?r.error||"\u5DF2\u53D6\u6D88":r.status==="queued"?"\u6392\u961F\u4E2D":`${r.stage==="translating"?"\u81EA\u52A8\u7FFB\u8BD1\u4E2D":r.stage==="diarizing"?"\u8BC6\u522B\u8BF4\u8BDD\u4EBA":r.stage==="merging"?"\u5408\u5E76\u5B57\u5E55":r.stage==="preparing"?"\u51C6\u5907\u97F3\u9891":r.stage==="cancelling"?"\u6B63\u5728\u53D6\u6D88":"\u8F6C\u5199\u4E2D"}${i!=null?` ${i}%`:""}${s}`}var T="/podwave/api",os=[.5,.75,1,1.25,1.5,1.75,2],ns=t.default.memo(function({visible:i,progress:s,currentId:p,playing:c,batchMode:m,selected:h,onOpenEpisode:$,onToggleSelected:b,onToggleFavorite:M}){return t.default.createElement("div",{className:"episode-list"},i.map((z,L)=>{let P=s[z.id],C=P&&z.duration?P.position/z.duration:0,x=C>=.97,A=Math.min(100,Math.max(0,C*100)),K=p===z.id;return t.default.createElement("button",{key:z.id,className:`row ${K?"is-current":""} ${x?"is-finished":""} ${m&&h.includes(z.id)?"is-selected":""}`,onClick:()=>m?b(z.id):$(z,!0)},t.default.createElement("span",{className:"col-index row-index"},m?h.includes(z.id)?t.default.createElement("span",{className:"row-check"},t.default.createElement(pe,{name:"check",size:14})):null:K&&c?t.default.createElement("span",{className:"playing-bars"},t.default.createElement("i",null),t.default.createElement("i",null),t.default.createElement("i",null)):L+1),t.default.createElement("span",{className:"row-main"},t.default.createElement(Io,{item:z,size:40}),t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},z.title),t.default.createElement("span",{className:"row-meta"},t.default.createElement("span",{className:"row-meta-text"},z.artist,z.album?` \xB7 ${z.album}`:""," \xB7 ",Po(z.mtime)),z.hasTranscript?t.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,z.hasTranslation?t.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null))),t.default.createElement("span",{className:"col-duration row-duration"},cn(z.duration)),t.default.createElement("span",{className:`row-star ${z.favorite?"is-on":""}`,role:"button",title:z.favorite?"\u53D6\u6D88\u6536\u85CF":"\u6536\u85CF",onClick:X=>{X.stopPropagation(),M(z)}},"\u2605"),t.default.createElement("span",{className:"col-progress row-progress"},x?t.default.createElement("span",{className:"finished-mark"},t.default.createElement(pe,{name:"check",size:14})," \u5DF2\u64AD\u5B8C"):A>0?t.default.createElement("span",{className:"mini-track"},t.default.createElement("span",{style:{width:`${A}%`}})):null))}))});async function Me(r){let i=await fetch(r);if(!i.ok){let s=await i.json().catch(()=>({}));throw new Error(s.error||i.statusText)}return i.json()}async function ce(r,i,s){let p=await fetch(r,{method:i,headers:s?{"Content-Type":"application/json"}:void 0,body:s?JSON.stringify(s):void 0});if(!p.ok){let c=await p.json().catch(()=>({}));throw new Error(c.error||p.statusText)}return p.json()}async function as(r,i=1200){let s=await createImageBitmap(r),p=Math.min(1,i/Math.max(s.width,s.height)),c=Math.max(1,Math.round(s.width*p)),m=Math.max(1,Math.round(s.height*p)),h=document.createElement("canvas");h.width=c,h.height=m;let $=h.getContext("2d");$.fillStyle="#16161a",$.fillRect(0,0,c,m),$.drawImage(s,0,0,c,m),typeof s.close=="function"&&s.close();let b=await new Promise(M=>h.toBlob(M,"image/jpeg",.9));if(!b)throw new Error("\u8FD9\u5F20\u56FE\u8BFB\u4E0D\u51FA\u6765\uFF0C\u6362\u4E00\u5F20\u8BD5\u8BD5");return b}function pa(){let{mode:r,setMode:i}=mn(),[s,p]=(0,t.useState)([]),[c,m]=(0,t.useState)([]),[h,$]=(0,t.useState)({}),[b,M]=(0,t.useState)({running:!1}),[z,L]=(0,t.useState)({rate:1,volume:.9,lastEpisodeId:null}),[P,C]=(0,t.useState)(!1),[x,A]=(0,t.useState)(!1),[K,X]=(0,t.useState)(0),[ae,_]=(0,t.useState)(0),[Le,fe]=(0,t.useState)(0),[Te,Ie]=(0,t.useState)(!1),[R,Be]=(0,t.useState)(""),[he,we]=(0,t.useState)([]),[ze,He]=(0,t.useState)("recent"),[H,J]=(0,t.useState)("all"),[y,F]=(0,t.useState)(""),[Z,ge]=(0,t.useState)(""),[oe,Ve]=(0,t.useState)("all"),[me,be]=(0,t.useState)(null),[B,gt]=(0,t.useState)(null),[De,ne]=(0,t.useState)(!1),[f,Y]=(0,t.useState)(0),[ue,xe]=(0,t.useState)(0),[Qe,Je]=(0,t.useState)(!0),[lt,ye]=(0,t.useState)(!1),[Ke,O]=(0,t.useState)(""),[ee,ke]=(0,t.useState)(""),[W,u]=(0,t.useState)(null),[I,tt]=(0,t.useState)("none"),[Oo,co]=(0,t.useState)(null),[It,fn]=(0,t.useState)(null),Bo=(0,t.useRef)(new Set),[At,jo]=(0,t.useState)(15),[dt,Fo]=(0,t.useState)({width:null,height:null}),[Uo,Ot]=(0,t.useState)(null),Ho=(0,t.useRef)(null),[uo,vo]=(0,t.useState)(!1),[mo,Bt]=(0,t.useState)(0),[jt,Se]=(0,t.useState)(""),[ft,Mt]=(0,t.useState)(!1),[Zt,Ft]=(0,t.useState)(!0),[_n,hn]=(0,t.useState)(null),[Ce,Gt]=(0,t.useState)("zh"),[Ut,Vo]=(0,t.useState)(!0),[Re,Ee]=(0,t.useState)({status:"none"}),[ht,Kn]=(0,t.useState)([]),[_o,ot]=(0,t.useState)(""),[go,fo]=(0,t.useState)(!1),[wn,Ko]=(0,t.useState)(!1),[wt,bn]=(0,t.useState)(null),[ho,Wo]=(0,t.useState)(!1),[wo,bo]=(0,t.useState)([]),[xo,yo]=(0,t.useState)(!1),[Xe,te]=(0,t.useState)([]),[bt,Ht]=(0,t.useState)(null),[ko,No]=(0,t.useState)(""),[xn,qo]=(0,t.useState)([]),[ie,Ye]=(0,t.useState)("idle"),[yn,xt]=(0,t.useState)([]),[$o,nt]=(0,t.useState)(""),[kn,Qt]=(0,t.useState)(""),[Jo,pt]=(0,t.useState)(0),[Vt,Xo]=(0,t.useState)(0),[Nn,$n]=(0,t.useState)(0),[G,Rt]=(0,t.useState)(""),[re,yt]=(0,t.useState)(!1),[at,eo]=(0,t.useState)(!1),[ua,to]=(0,t.useState)(null),[kt,Yo]=(0,t.useState)(!0),[zo,Nt]=(0,t.useState)(!1),[zn,Zo]=(0,t.useState)(.78),[Go,oo]=(0,t.useState)(18),[va,Qo]=(0,t.useState)(780),[Wn,So]=(0,t.useState)("bilingual"),Ae=(0,t.useRef)(null),Tt=(0,t.useRef)(""),Sn=(0,t.useRef)(null),Q=(0,t.useRef)(null),Cn=(0,t.useRef)(null),Ze=(0,t.useRef)(0),_t=(0,t.useRef)(z),Dt=(0,t.useRef)(0),Ro=(0,t.useRef)(0),Kt=(0,t.useRef)(0),en=(0,t.useRef)(0),Mn=(0,t.useRef)(!1),Co=(0,t.useRef)(!1),Et=(0,t.useRef)(null),ct=(0,t.useRef)([]),no=(0,t.useRef)(!1),et=(0,t.useRef)(""),Ne=(0,t.useRef)([]),tn=(0,t.useRef)(0),Wt=(0,t.useRef)(0),$t=(0,t.useRef)(0),ao=(0,t.useRef)(!0),on=(0,t.useRef)(0),nn=(0,t.useRef)(Ce),Tn=(0,t.useRef)(Ut);(0,t.useEffect)(()=>{A(!1),me&&Ft(!0)},[me]),(0,t.useEffect)(()=>{_t.current=z},[z]),(0,t.useEffect)(()=>{Q.current=B},[B]),(0,t.useEffect)(()=>{Cn.current=W},[W]),(0,t.useEffect)(()=>{Ze.current=ue},[ue]),(0,t.useEffect)(()=>{nn.current=Ce},[Ce]),(0,t.useEffect)(()=>{Tn.current=Ut},[Ut]);let zt=(0,t.useCallback)(async()=>{try{let e=await Me(`${T}/live/history`);Kn(Array.isArray(e?.items)?e.items:[])}catch{}},[]);(0,t.useEffect)(()=>{zt()},[zt]),(0,t.useEffect)(()=>{let e=!1;return Me(`${T}/transcribe/settings`).then(n=>{e||fn(n||null)}).catch(()=>{}),()=>{e=!0}},[]),(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let n=await Me(`${T}/ui-settings`);!e&&n&&(fo(!!n.sidebarCollapsed),Number.isFinite(Number(n.subtitleSize))&&jo(Number(n.subtitleSize)),Fo({width:Number.isFinite(Number(n.transcriptW))&&n.transcriptW!==null?Number(n.transcriptW):null,height:Number.isFinite(Number(n.transcriptH))&&n.transcriptH!==null?Number(n.transcriptH):null}),Number.isFinite(Number(n.episodeLeftW))&&n.episodeLeftW!==null&&Ot(Number(n.episodeLeftW)),typeof n.autoShowTranslation=="boolean"&&Vo(n.autoShowTranslation),(n.translateTarget===""||n.translateTarget==="zh"||n.translateTarget==="en")&&Gt(n.translateTarget))}catch{}})(),()=>{e=!0}},[]);let We=(0,t.useCallback)(e=>{fetch(`${T}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})},[]),a=(0,t.useCallback)(e=>{let n=Math.max(12,Math.min(42,Math.round(Number(e)||15)));jo(n),We({subtitleSize:n})},[We]),d=(0,t.useCallback)((e,n,l)=>{let g={width:e??null,height:n??null};Fo(g),l&&We({transcriptW:g.width,transcriptH:g.height})},[We]),w=(0,t.useRef)(null),le=(0,t.useRef)(null),ut=e=>{let n=w.current;return n?Math.round(Math.min(460,Math.max(140,n.width+(e.clientX-n.startX)))):null},qt=e=>{if(e.button!==void 0&&e.button!==0)return;let n=le.current;n&&(e.preventDefault(),w.current={startX:e.clientX,width:n.getBoundingClientRect().width},e.currentTarget.setPointerCapture?.(e.pointerId))},an=e=>{let n=ut(e);n!=null&&Ot(n)},rn=e=>{if(!w.current)return;let n=ut(e);w.current=null,e.currentTarget.releasePointerCapture?.(e.pointerId),n!=null&&(Ot(n),We({episodeLeftW:n}))},qn=()=>{Ot(null),We({episodeLeftW:null})},je=()=>Ho.current?.click(),Dn=async e=>{if(!(!e||!me)){vo(!0);try{let n=await as(e),l=await fetch(`${T}/episodes/${encodeURIComponent(me)}/cover`,{method:"POST",headers:{"content-type":"image/jpeg"},body:n});if(!l.ok){let g=await l.json().catch(()=>({}));throw new Error(g.error||"\u6362\u5C01\u9762\u5931\u8D25")}await qe(),S("\u5C01\u9762\u5DF2\u66F4\u65B0")}catch(n){S(String(n.message||n))}finally{vo(!1)}}},sn=async()=>{if(me){vo(!0);try{let e=await fetch(`${T}/episodes/${encodeURIComponent(me)}/cover`,{method:"DELETE"});if(!e.ok){let n=await e.json().catch(()=>({}));throw new Error(n.error||"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762\u5931\u8D25")}await qe(),S("\u5DF2\u6062\u590D\u9ED8\u8BA4\u5C01\u9762")}catch(e){S(String(e.message||e))}finally{vo(!1)}}},ln=(0,t.useCallback)(()=>{fo(e=>{let n=!e;return fetch(`${T}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({sidebarCollapsed:n})}).catch(()=>{}),n})},[]),S=(0,t.useCallback)(e=>{ke(e),window.clearTimeout(en.current),en.current=window.setTimeout(()=>ke(""),2600)},[]);(0,t.useEffect)(()=>{if(ie!=="listening"&&ie!=="asking")return;Xo(Date.now());let e=window.setInterval(()=>Xo(Date.now()),1e3);return()=>window.clearInterval(e)},[ie]),(0,t.useEffect)(()=>{if(ie!=="listening")return;let e=window.setInterval(()=>$n(tn.current),200);return()=>window.clearInterval(e)},[ie]),(0,t.useEffect)(()=>{if(ie!=="listening"||at)return;let e=window.setInterval(()=>{let n=Date.now()-(Wt.current||0);n>6e3&&Ne.current.length===0?Rt("\u6CA1\u6536\u5230\u58F0\u97F3\u3002\u7CFB\u7EDF\u8F93\u51FA\u8981\u9009\u300C\u591A\u8F93\u51FA\u8BBE\u5907\u300D\uFF08\u626C\u58F0\u5668 + BlackHole 2ch\uFF09\uFF0C\u53EA\u9009\u626C\u58F0\u5668\u7684\u8BDD\u63D2\u4EF6\u542C\u4E0D\u5230"):n<1500&&Rt("")},1200);return()=>window.clearInterval(e)},[ie,at]);let Pt=(0,t.useCallback)(e=>{fetch(`${T}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"update",payload:e})}).catch(()=>{})},[]),ma=(0,t.useCallback)(async()=>{if(!no.current){no.current=!0;try{for(;ct.current.length;){let e=ct.current.shift(),n=et.current;if(!n)break;try{let l=await fetch(`${T}/live/segment?session=${encodeURIComponent(n)}&start=${e.start}&end=${e.end}`,{method:"POST",headers:{"content-type":"audio/wav"},body:e.wav}),g=await l.json().catch(()=>({}));if(!l.ok)throw new Error(g.error||l.statusText);if(g.lines?.length){Ne.current=[...Ne.current,...g.lines],xt(Ne.current);let E=Ne.current,V=E[E.length-1],se=E[E.length-2];Pt({text:V?.text||"",translation:V?.translations?.zh||V?.translations?.en||"",previous:se?.text||"",previousTranslation:se?.translations?.zh||se?.translations?.en||"",status:"listening",hint:""})}nt(g.lastError||"")}catch(l){nt(l.message||String(l))}}}finally{no.current=!1}}},[Pt]),ms=(0,t.useCallback)(e=>{Number.isFinite(Number(e.opacity))&&Zo(Number(e.opacity)),Number.isFinite(Number(e.fontSize))&&oo(Number(e.fontSize)),Number.isFinite(Number(e.width))&&Qo(Number(e.width)),Pt(e),window.clearTimeout(on.current),on.current=window.setTimeout(()=>{ce(`${T}/live/settings`,"PUT",e).catch(()=>{})},600)},[Pt]),ro=(0,t.useCallback)(async e=>{Ye("saving");let n=et.current;et.current="",fetch(`${T}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{});try{(await ce(`${T}/live/stop`,"POST",{session:n,save:!!e})).saved?(zt(),S("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u5728\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u67E5\u770B")):S("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u7ED3\u675F")}catch(l){S(`\u7ED3\u675F\u5B9E\u65F6\u5B57\u5E55\u5931\u8D25\uFF1A${l.message||l}`)}finally{fetch(`${T}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{}),yt(!1),eo(!1),Nt(!1),$t.current=0,ct.current=[],Ne.current=[],Ye("idle"),xt([]),ot(""),nt(""),Qt(""),pt(0)}},[S,zt]),ga=(0,t.useCallback)(async()=>{if(at){try{await ce(`${T}/live/tap`,"POST",{action:"stop",keep:!0})}catch{}try{let l=await Me(`${T}/live/lines?since=${$t.current}`);Array.isArray(l?.lines)&&l.lines.length&&(Ne.current=[...Ne.current,...l.lines],xt(Ne.current),$t.current=Ne.current[Ne.current.length-1]?.id||$t.current)}catch{}Ne.current.length?await ro(kt):await ro(!1);return}let e=Et.current;Et.current=null,e&&await e.stop().catch(()=>{});let n=Date.now()+5e3;for(;(ct.current.length||no.current)&&Date.now()<n;)await new Promise(l=>setTimeout(l,150));Ne.current.length&&!re?Ye("asking"):await ro(Ne.current.length?kt:!1)},[ro,re,kt,at]);(0,t.useEffect)(()=>{if(!at&&!re||ie!=="listening")return;let e=!1,n=window.setInterval(async()=>{try{let l=await Me(`${T}/live/lines?since=${$t.current}`);if(e)return;if(at){let g=!1,E=[...Ne.current];if(Array.isArray(l?.lines)&&l.lines.length){for(let V of l.lines)E.some(se=>se.id===V.id)||E.push(V);g=!0}if(Array.isArray(l?.recent)&&l.recent.length)for(let V of l.recent){let se=E.findIndex(ve=>ve.id===V.id);se>=0&&V.translations&&JSON.stringify(E[se].translations)!==JSON.stringify(V.translations)&&(E[se]={...E[se],translations:V.translations},g=!0)}g&&(Ne.current=E,xt(E),$t.current=E[E.length-1]?.id||$t.current),ot(typeof l?.draft=="string"?l.draft:""),["original","bilingual","translation"].includes(l?.displayMode)&&So(l.displayMode),Number.isFinite(Number(l?.level))&&(tn.current=Number(l.level),Number(l.level)>.004&&(Wt.current=Date.now())),typeof l?.hint=="string"&&l.hint!==G&&Rt(l.hint),l?.lastError&&nt(String(l.lastError))}if(l?.alive===!1){let g=Et.current;Et.current=null,g&&g.stop().catch(()=>{}),et.current="",ct.current=[],$t.current=0,Ne.current=[],xt([]),ot(""),yt(!1),eo(!1),Nt(!1),Ye("idle"),Qt(""),pt(0),Rt(""),zt()}}catch{}},500);return()=>{e=!0,window.clearInterval(n)}},[at,re,ie,G,zt]);let rr=(0,t.useCallback)(e=>{["original","bilingual","translation"].includes(e)&&(So(e),Pt({displayMode:e}),ce(`${T}/live/settings`,"PUT",{displayMode:e}).catch(()=>{}))},[Pt]),fa=(0,t.useCallback)(async(e={})=>{try{let n=Number.isFinite(Number(e.opacity))?Number(e.opacity):.78,l=Number.isFinite(Number(e.fontSize))?Number(e.fontSize):18,g=Number.isFinite(Number(e.width))?Number(e.width):780,E=Number.isFinite(Number(e.height))&&Number(e.height)>=88?Number(e.height):0,V=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";Zo(n),oo(l),Qo(g),So(V);let se=await ce(`${T}/live/window`,"POST",{action:"open"});if(se?.ok)return yt(!0),Pt({text:"",status:"listening",hint:"\u542C\u7740\u5462\uFF0C\u64AD\u653E\u58F0\u97F3\u5C31\u4F1A\u51FA\u5B57\u5E55",opacity:n,fontSize:l,width:g,height:E,displayMode:V,saveOnStop:ao.current}),!0;yt(!1),se?.error&&S(`\u72EC\u7ACB\u5B57\u5E55\u7A97\u6CA1\u6253\u5F00\uFF0C\u5B57\u5E55\u663E\u793A\u5728\u5361\u7247\u91CC\uFF1A${se.error}`)}catch{yt(!1)}return!1},[S,Pt]),sr=(0,t.useCallback)(async()=>{if(!(ie==="starting"||ie==="listening")){nt(""),xt([]),Ne.current=[],Ye("starting");try{let e=await Me(`${T}/live`);Yo(e.saveOnStop!==!1),ao.current=e.saveOnStop!==!1;let n=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";if(So(n),!e.ready)throw new Error("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u7EBF\u4E0A\u8BED\u97F3\u8BC6\u522B\u901A\u9053\u3002\u8BF7\u5148\u5728 DSH \u767B\u5F55 DeepSeek \u8D26\u53F7\uFF0C\u6216\u5728\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u68C0\u67E5\u8F6C\u5199\u901A\u9053");let l=e.deviceId||"",g=e.deviceLabel||"";if(!l){let ve=await qa().catch(()=>[]),Ge=ra(ve);Ge&&(l=Ge.deviceId,g=Ge.label||"")}if(e.tap?.supported!==!1&&e.source!=="browser"){Nt(!0);try{let ve=await ce(`${T}/live/tap`,"POST",{target:e.target||"zh",displayMode:n,chunkMs:200});if(ve?.ok){to(ve),eo(!0),et.current=ve.session?.id||"",Qt("\u7CFB\u7EDF\u97F3\u9891"),pt(Date.now()),Ye("listening"),Wt.current=Date.now(),await fa(e)||Nt(!1);return}Nt(!1),S(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${ve?.error||"\u672A\u77E5\u539F\u56E0"}`)}catch(ve){Nt(!1),S(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${ve.message||ve}`)}}eo(!1);let V=await ce(`${T}/live/start`,"POST",{target:e.target||"zh",displayMode:n});if(!V?.session?.id)throw new Error("\u5BBF\u4E3B\u6CA1\u7ED9\u51FA\u4F1A\u8BDD id");et.current=V.session.id;let se=await Ja({deviceId:l,onLevel:ve=>{tn.current=ve,ve>.004&&(Wt.current=Date.now())},onSegment:ve=>{ct.current.length>8&&ct.current.shift(),ct.current.push(ve),ma()}});Et.current=se,Qt(se.label||g||"\u7CFB\u7EDF\u58F0\u97F3"),pt(Date.now()),Ye("listening"),Wt.current=Date.now(),await fa(e),l&&(l!==e.deviceId||(se.label||g)!==e.deviceLabel)&&ce(`${T}/live/settings`,"PUT",{deviceId:l,deviceLabel:se.label||g}).catch(()=>{})}catch(e){et.current&&ce(`${T}/live/stop`,"POST",{session:et.current,save:!1}).catch(()=>{}),et.current="",Et.current=null,Ye("idle");let n=e.message||String(e);nt(n),S(`\u5B9E\u65F6\u5B57\u5E55\u6CA1\u8D77\u6765\uFF1A${n}`)}}},[S,ie,ma,Pt,At]),qe=(0,t.useCallback)(async()=>{let e=await Me(`${T}/episodes`);return p(e.items||[]),m(e.folders||[]),$(e.progress||{}),M(e.scan||{running:!1}),e},[]);(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let n=await Me(`${T}/health`).catch(()=>({}));n.mediaBase&&(Tt.current=n.mediaBase);let l=await Me(`${T}/state`);if(e)return;L(l.settings),m(l.folders||[]);let g=await Me(`${T}/live/lines?since=0`).catch(()=>null);!e&&(g?.alive||g?.windowOpen||g?.running)&&(eo(!!g?.running),yt(!!g?.windowOpen),pt(Date.now()),Ye("listening"));let E=await qe();if(e)return;let V=l.settings?.lastEpisodeId,se=V?(E.items||[]).find(ve=>ve.id===V):null;if(se){gt(se),xe(se.duration||0);let ve=E.progress?.[se.id]?.position||0;Dt.current=ve>5?ve:0,Y(Dt.current);let Ge=Ae.current;Ge&&(Ge.src=Tt.current?`${Tt.current}/episodes/${se.id}/audio`:`${T}/episodes/${se.id}/audio`,Ge.load(),Ge.playbackRate=l.settings?.rate||1,Ge.volume=l.settings?.volume??.9)}Je(!1),Mn.current=!0}catch(n){e||(O(n.message),Je(!1))}})(),()=>{e=!0}},[qe]),(0,t.useEffect)(()=>{if(!b.running)return;let e=setInterval(()=>{qe().catch(()=>{})},1500);return()=>clearInterval(e)},[b.running,qe]),(0,t.useEffect)(()=>{let e=!1;if(u(null),co(null),Se(""),Bt(0),!B?.id)return tt("none"),()=>{e=!0};let n=B.id;return(async()=>{try{let l=await Me(`${T}/episodes/${n}/transcript`);if(e)return;if(tt(l.status),bn(l.status==="queued"||l.status==="running"?l:null),l.status==="done"&&l.transcript){if(u(l.transcript),Tn.current&&!nn.current){let g=Object.keys(l.transcript.providers||{}).filter(E=>E&&E!=="_provider")[0]||(l.transcript.lines?.some(E=>E.translations?.zh)?"zh":l.transcript.lines?.some(E=>E.translations?.en)?"en":"");g&&Gt(g)}}else l.status==="queued"||l.status==="running"?(Bt(l.elapsedMs||0),l.transcript&&u(l.transcript)):l.status==="error"&&Se(l.error||"\u8F6C\u5199\u5931\u8D25");co(n)}catch(l){e||(Se(l.message),co(n))}})(),()=>{e=!0}},[B?.id]),(0,t.useEffect)(()=>{Me(`${T}/translate/settings`).then(hn).catch(()=>{})},[]),(0,t.useEffect)(()=>{let e=!1,n=B?.id;return!n||!Ce?(Ee({status:"none"}),()=>{e=!0}):((async()=>{try{let l=await Me(`${T}/episodes/${n}/translate?target=${Ce}`);e||Ee(l)}catch{e||Ee({status:"none"})}})(),()=>{e=!0})},[B?.id,Ce]),(0,t.useEffect)(()=>{if(I!=="queued"&&I!=="running")return;let e=!1,n=setInterval(async()=>{let l=Q.current?.id;if(l)try{let g=await Me(`${T}/episodes/${l}/transcript`);if(e)return;tt(g.status),bn(g.status==="queued"||g.status==="running"?g:null),Bt(g.elapsedMs||0),(g.status==="queued"||g.status==="running")&&g.transcript?u(g.transcript):g.status==="done"&&g.transcript?(u(g.transcript),Mt(!0),qe().catch(()=>{}),S("\u8F6C\u5199\u5B8C\u6210")):g.status==="error"&&Se(g.error||"\u8F6C\u5199\u5931\u8D25")}catch{}},2e3);return()=>{e=!0,clearInterval(n)}},[I,S]),(0,t.useEffect)(()=>{if(Re.status!=="running"&&Re.status!=="queued")return;let e=!1,n=async g=>{let E=await Me(`${T}/episodes/${g}/translate?target=${Ce}`);if(!e){Ee(E),E.status==="done"&&(qe().catch(()=>{}),S("\u7FFB\u8BD1\u5B8C\u6210"));try{let V=await Me(`${T}/episodes/${g}/transcript`);!e&&V.transcript&&u(V.transcript)}catch{}}},l=setInterval(()=>{let g=Q.current?.id;g&&n(g).catch(()=>{})},2e3);return()=>{e=!0,clearInterval(l)}},[Re.status,Ce,S]),(0,t.useEffect)(()=>{let e=!1,n=async()=>{try{let g=await Me(`${T}/jobs`);e||bo(g.items||[])}catch{}};n();let l=setInterval(n,ho?2500:2e4);return()=>{e=!0,clearInterval(l)}},[ho]);let so=(0,t.useCallback)((e,n,l,g=!1)=>{if(!e)return;let E=Date.now();!g&&E-Kt.current<4e3||(Kt.current=E,ce(`${T}/progress/${e}`,"PUT",{position:n,duration:l}).catch(()=>{}),$(V=>({...V,[e]:{position:n,duration:l,updatedAt:E}})))},[]),Jt=(0,t.useCallback)(e=>{L(n=>({...n,...e})),ce(`${T}/settings`,"PATCH",e).catch(()=>{})},[]);(0,t.useEffect)(()=>{if(!De||!B||Oo!==B.id||It?.realtime===!1||It?.provider==="local"||I==="done"||I==="queued"||I==="running"||W&&!W.partial)return;let e=B.id;Bo.current.has(e)||(Bo.current.add(e),ce(`${T}/episodes/${e}/transcribe`,"POST",{realtime:!0}).then(n=>{n?.status==="queued"&&tt("queued")}).catch(()=>{}))},[De,B,Oo,W,I,It]);let dn=(0,t.useCallback)(async()=>{let e=Q.current;if(!e)return;Se(""),Mt(!0);let n=Cn.current,l=!!n&&!n.partial;if(l){let g=Array.isArray(n.lines)?n.lines.length:0,E=(It?.provider||"api")==="api",V=[`\u91CD\u65B0\u8F6C\u5199\u8FD9\u4E00\u96C6\uFF1F\u73B0\u6709\u5B57\u5E55\uFF08${g} \u884C\uFF09\u4F1A\u88AB\u8986\u76D6\u3002`,"",E?"\u8D70\u4E91\u7AEF\u8F6C\u5199\uFF0C\u4F1A\u91CD\u65B0\u8BA1\u8D39\u4E00\u6B21\u3002":"\u8D70\u672C\u5730\u6A21\u578B\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u82B1\u94B1\uFF0C\u4F46\u4F1A\u5360 CPU/GPU\u3002"].join(`
`);if(!window.confirm(V))return}try{let g=await ce(`${T}/episodes/${e.id}/transcribe`,"POST",l?{force:!0}:{});tt(g.status||"queued"),l&&S("\u91CD\u65B0\u8F6C\u5199\u5DF2\u5F00\u59CB")}catch(g){Se(g.message)}},[S,It]),ir=(0,t.useCallback)(()=>{if(me){Ft(e=>!e);return}if(ft){Mt(!1);return}if(W||I==="queued"||I==="running"){Mt(!0);return}dn()},[me,ft,W,I,dn]),Jn=(0,t.useCallback)(async()=>{if(Q.current)try{await ce(`${T}/episodes/${Q.current.id}/transcribe/cancel`,"POST",{}),S("\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026")}catch(e){Se(e.message)}},[S]),Xn=(0,t.useCallback)(async(e,n)=>{try{if(n==="cancel"){let g=await ce(`${T}/episodes/${e.episodeId}/transcribe/cancel`,"POST",{});g?.status==="none"?S("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):S(g?.status==="cancelling"?"\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026":"\u5DF2\u53D6\u6D88\u8F6C\u5199")}else n==="retry"?await ce(`${T}/episodes/${e.episodeId}/transcribe`,"POST",{resume:!0}):n==="clear"&&await ce(`${T}/jobs`,"DELETE",{key:e.key})}catch(g){S(`\u64CD\u4F5C\u5931\u8D25\uFF1A${g.message}`)}let l=await Me(`${T}/jobs`).catch(()=>({items:[]}));bo(l.items||[])},[S]),En=(0,t.useCallback)(async e=>{let n=[...new Set(e)];if(n.length)try{let l=await ce(`${T}/transcribe/batch`,"POST",{ids:n});S(`\u5DF2\u6392\u961F ${l.queued} \u96C6${l.skipped?`\uFF0C\u8DF3\u8FC7 ${l.skipped} \u96C6`:""}${l.errors?.length?`\uFF0C\u5931\u8D25 ${l.errors.length} \u96C6`:""}`),te([]),yo(!1)}catch(l){S(l.message)}},[S]),lr=(0,t.useCallback)(e=>{te(n=>n.includes(e)?n.filter(l=>l!==e):[...n,e])},[]),Xt=(0,t.useCallback)(async(e,n,l)=>{try{let g=await ce(`${T}${e}`,n,l||{});return g?.transcript&&u(g.transcript),g}catch(g){return S(g.message),null}},[S]),ha=(0,t.useCallback)(e=>{Ht(e.id),No(e.text),qo([])},[]),wa=(0,t.useCallback)(async e=>{if(!W)return;await Xt(`/episodes/${W.id}/transcript/lines/${e??bt}`,"PUT",{text:ko})&&(Ht(null),S("\u8FD9\u4E00\u884C\u5DF2\u4FDD\u5B58"))},[W,bt,ko,Xt,S]),ba=(0,t.useCallback)(async(e,n)=>{if(!W)return;await Xt(`/episodes/${W.id}/transcript/lines/${e??bt}/split`,"POST",{offset:n})&&(Ht(null),S("\u5DF2\u62C6\u6210\u4E24\u884C"))},[W,bt,Xt,S]),xa=(0,t.useCallback)(async e=>{if(!W)return;await Xt(`/episodes/${W.id}/transcript/lines/${e}/merge`,"POST",{})&&S("\u5DF2\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76")},[W,Xt,S]),ya=(0,t.useCallback)(async()=>{if(!W)return;let e=await Xt(`/episodes/${W.id}/transcript/resegment`,"POST",{});e&&(e.cleared?(Ee({status:"none",missing:e.after}),S(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C\uFF0C\u65E7\u8BD1\u6587\u5DF2\u5907\u4EFD\uFF0C\u9700\u8981\u91CD\u65B0\u7FFB\u8BD1`)):S(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C`))},[W,Xt,S]),ka=(0,t.useCallback)(async()=>{if(W)try{let e=await Me(`${T}/episodes/${W.id}/transcript/validate`);qo(e.issues||[]),S(e.ok?"\u5B57\u5E55\u6821\u9A8C\u901A\u8FC7":`\u53D1\u73B0 ${(e.issues||[]).length} \u4E2A\u95EE\u9898`)}catch(e){S(e.message)}},[W,S]),Pn=(0,t.useCallback)(async()=>{let e=Q.current?.id;if(!e)return;let n=await Me(`${T}/episodes/${e}/transcript`);n.transcript&&u(n.transcript)},[]),Ln=(0,t.useCallback)(async(e=!1)=>{let n=Q.current?.id,l=Ce;if(!(!n||!l)&&!(Re.status==="running"||Re.status==="queued")){Ee({status:"running"});try{let g=await ce(`${T}/episodes/${n}/translate`,"POST",{target:l,force:e});Ee(g),g.status==="done"&&(await Pn(),S(e?"\u91CD\u65B0\u7FFB\u8BD1\u5B8C\u6210":"\u7FFB\u8BD1\u5B8C\u6210"))}catch(g){Ee(E=>({...E,status:"error",error:g.message}))}}},[Ce,Re.status,Pn,S]),Na=(0,t.useCallback)(()=>Ln(!1),[Ln]),$a=(0,t.useCallback)(()=>{let e=Ce==="en"?"English":"\u4E2D\u6587";window.confirm(`\u91CD\u65B0\u7FFB\u8BD1\u6574\u7BC7\uFF1F

\u73B0\u6709\u7684 ${e} \u8BD1\u6587\u4F1A\u88AB\u5168\u90E8\u8986\u76D6\u91CD\u7FFB\u4E00\u904D\uFF0C\u6309\u6574\u7BC7\u8BA1\u8D39\u3002
\uFF08\u53EA\u60F3\u6539\u67D0\u4E00\u884C\uFF0C\u5C31\u70B9\u90A3\u4E00\u884C\u7684 \u270E\uFF0C\u91CC\u9762\u6709\u300C\u91CD\u7FFB\u300D\u3002\uFF09`)&&Ln(!0)},[Ln,Ce]),za=(0,t.useCallback)(async e=>{let n=Q.current?.id;if(!(!n||!Ce||!e?.id))try{await ce(`${T}/episodes/${n}/translate/line`,"POST",{lineId:e.id,target:Ce}),await Pn(),S("\u8FD9\u4E00\u884C\u5DF2\u91CD\u7FFB")}catch(l){S(l.message||"\u91CD\u7FFB\u5931\u8D25")}},[Ce,Pn,S]),Sa=(0,t.useCallback)(e=>{let n=e||"";Gt(n),We({translateTarget:n})},[We]),dr=async()=>{if(de?.eid)try{await fetch(`${T}/xyz/open-web`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:`https://www.xiaoyuzhoufm.com/episode/${de.eid}`})})}catch{S("\u65E0\u6CD5\u6253\u5F00\u6D4F\u89C8\u5668")}},pr=(0,t.useCallback)(e=>{let n=!e.favorite;p(l=>l.map(g=>g.id===e.id?{...g,favorite:n}:g)),ce(`${T}/episodes/${e.id}/favorite`,"PUT",{favorite:n}).catch(l=>S(l.message))},[S]),Ca=async e=>{if(e.length&&window.confirm(`\u4ECE\u64AD\u653E\u5668\u79FB\u9664 ${e.length} \u96C6\uFF1F\u53EA\u5220\u7D22\u5F15\uFF0C\u4E0D\u4F1A\u52A8\u6E90\u6587\u4EF6\u3002`)){for(let n of e)try{await fetch(`${T}/episodes/${n}`,{method:"DELETE"})}catch{}p(n=>n.filter(l=>!e.includes(l.id))),te([]),e.includes(me)&&be(null),S(`\u5DF2\u79FB\u9664 ${e.length} \u96C6\uFF0C\u6E90\u6587\u4EF6\u672A\u52A8`)}},rt=(0,t.useMemo)(()=>{let e=[...s];return ze==="title"?e.sort((n,l)=>n.title.localeCompare(l.title,"zh-Hans-CN")):ze==="duration"?e.sort((n,l)=>(l.duration||0)-(n.duration||0)):e.sort((n,l)=>l.mtime-n.mtime),e},[s,ze]),Mo=y?Z:"",Ma=(0,t.useMemo)(()=>y?s.filter(e=>e.root===y):[],[s,y]),To=(0,t.useMemo)(()=>y?er(Ma,Mo):[],[Ma,y,Mo]),St=(0,t.useMemo)(()=>{let e=R.trim().toLowerCase();return rt.filter(n=>{if(y&&n.root!==y||y&&(n.rel||"")!==Mo||e&&!`${n.title} ${n.artist} ${n.album}`.toLowerCase().includes(e))return!1;let g=h[n.id]?.position||0,E=n.duration||0,V=E?g/E:0;return H==="inprogress"?g>5&&V<.97:H==="finished"?V>=.97:oe==="unheard"?g<=5:oe==="transcribed"?!!n.hasTranscript:oe==="favorites"?!!n.favorite:!0})},[rt,R,H,oe,h,y,Mo]),Ta=(0,t.useMemo)(()=>wo.filter(e=>e.status==="queued"||e.status==="running"),[wo]),io=(0,t.useMemo)(()=>St.filter(e=>!e.hasTranscript),[St]),Yn=(0,t.useMemo)(()=>s.filter(e=>{let n=h[e.id];return!n||!n.position||n.position<5?!1:e.duration?n.position/e.duration<.97:!0}).sort((e,n)=>(h[n.id]?.updatedAt||0)-(h[e.id]?.updatedAt||0)),[s,h]),Da=(0,t.useMemo)(()=>Yn.slice(0,4),[Yn]),cr=(0,t.useMemo)(()=>s.reduce((e,n)=>e+(n.duration||0),0),[s]),ur=Math.round(cr/3600*10)/10,Do=(0,t.useMemo)(()=>y?tr(Lo(y),Mo):[],[y,Mo]),vr=y?Do.length>1?Do[Do.length-1].label:Lo(y):H==="inprogress"?"\u7EE7\u7EED\u6536\u542C":H==="finished"?"\u5DF2\u64AD\u5B8C":H==="xyz"?"\u5C0F\u5B87\u5B99":H==="live"?"\u5B9E\u65F6\u8BB0\u5F55":"\u5168\u90E8\u5355\u96C6",de=me?s.find(e=>e.id===me)||(B?.id===me?B:null):null,mr=Qe?"\u6B63\u5728\u8BFB\u53D6\u5A92\u4F53\u5E93\u2026":H==="live"?`${ht.length} \u6761\u5DF2\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55`:b.running?"\u6B63\u5728\u626B\u63CF\u6587\u4EF6\u5939\u2026":y?`${St.length} \u96C6${To.length?` \xB7 ${To.length} \u4E2A\u5B50\u6587\u4EF6\u5939`:""} \xB7 \u53EA\u770B\u8FD9\u4E00\u5C42`:`${St.length} \u96C6 \xB7 \u5171 ${ur} \u5C0F\u65F6 \xB7 ${c.length} \u4E2A\u6587\u4EF6\u5939`,gs=(0,t.useMemo)(()=>B?rt.findIndex(e=>e.id===B.id):-1,[rt,B]),Eo=(0,t.useCallback)(()=>{let e=Ae.current;if(e){if(!Q.current){let n=St[0]||rt[0];n&&lo(n,!0);return}e.paused?e.play().catch(()=>{}):e.pause()}},[St,rt]),lo=(0,t.useCallback)((e,n=!0)=>{let l=Ae.current;if(!l||!e)return;if(Q.current&&Q.current.id===e.id){n&&Eo();return}Q.current&&!l.ended&&l.currentTime>1&&so(Q.current.id,l.currentTime,l.duration||Ze.current,!0),Q.current=e,gt(e),be(V=>V&&e.id),xe(e.duration||0);let g=h[e.id]?.position||0,E=g>5&&(!e.duration||g<e.duration-10)?g:0;Dt.current=E,Y(E),e.source==="xyz"?l.src=Tt.current?`${Tt.current}/xyz/${e.id.slice(3)}/audio`:`${T}/episodes/${e.id}/audio`:l.src=Tt.current?`${Tt.current}/episodes/${e.id}/audio`:`${T}/episodes/${e.id}/audio`,l.load(),l.playbackRate=_t.current.rate||1,l.volume=_t.current.volume??.9,n&&l.play().catch(()=>{}),Jt({lastEpisodeId:e.id})},[h,so,Jt,Eo]),gr=(0,t.useCallback)(async e=>{let n=e.public?`${T}/xyz/public/play`:`${T}/xyz/episodes/${encodeURIComponent(e.eid)}/play`,l=e.public?{pid:e.pid,eid:e.eid}:{},g=await fetch(n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(l)}),E=await g.json().catch(()=>({}));if(!g.ok)throw new Error(E.error||"\u6253\u5F00\u5355\u96C6\u5931\u8D25");await qe(),lo(E.item,!0)},[qe,lo]);(0,t.useEffect)(()=>{let e=R.trim();if(e.length<2){we([]);return}let n=window.setTimeout(()=>{Me(`${T}/search?q=${encodeURIComponent(e)}`).then(l=>we(Array.isArray(l.items)?l.items:[])).catch(()=>we([]))},250);return()=>window.clearTimeout(n)},[R]);let In=(0,t.useCallback)((e,n=!0)=>{e&&(lo(e,n),be(e.id))},[lo]),vt=(0,t.useCallback)(e=>{let n=Ae.current;if(!n||!Q.current)return;let l=Number(e);if(!Number.isFinite(l))return;let g=Number(Ze.current)||0,E=Number.isFinite(n.duration)&&n.duration>0?n.duration:g,V=Math.max(0,E>0?Math.min(l,E):l);try{n.currentTime=V}catch{Dt.current=V;return}Y(V),so(Q.current.id,V,E||g,!0)},[so]),fr=(0,t.useCallback)(e=>{let n=s.find(l=>l.id===e.episodeId);if(n){if(Q.current?.id===e.episodeId){vt(e.start),be(n.id);return}Dt.current=e.start,In(n,!1)}},[s,In,vt]),Ea=(0,t.useCallback)(e=>{let n=Sn.current;if(!n)return null;let l=n.getBoundingClientRect();return l.width?Math.min(1,Math.max(0,(e.clientX-l.left)/l.width)):null},[]),An=(0,t.useCallback)(e=>{let n=Ea(e),l=Number.isFinite(Ze.current)&&Ze.current>0?Ze.current:Number.isFinite(Ae.current?.duration)?Ae.current.duration:0;n==null||!l||vt(n*l)},[Ea,vt]),hr=(0,t.useCallback)(e=>{e.preventDefault(),Co.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}An(e)},[An]),wr=(0,t.useCallback)(e=>{Co.current&&An(e)},[An]),Pa=(0,t.useCallback)(e=>{Co.current=!1;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},[]),br=(0,t.useCallback)(e=>{let n=Ae.current;if(!n)return;let l=e.shiftKey?30:5;e.key==="ArrowLeft"&&(e.preventDefault(),vt((n.currentTime||0)-l)),e.key==="ArrowRight"&&(e.preventDefault(),vt((n.currentTime||0)+l)),e.key==="Home"&&(e.preventDefault(),vt(0)),e.key==="End"&&(e.preventDefault(),vt(Number.isFinite(n.duration)?n.duration:0))},[vt]),pn=(0,t.useCallback)(e=>{let n=Ae.current;if(!n||!Q.current)return;let l=Math.max(0,Math.min((n.currentTime||0)+e,(n.duration||Ze.current||0)-1));n.currentTime=l,Y(l)},[]),Zn=(0,t.useCallback)(e=>{if(!rt.length)return;let l=((Q.current?rt.findIndex(g=>g.id===Q.current.id):-1)+e+rt.length)%rt.length;lo(rt[l],!0)},[rt,lo]),xr=(0,t.useCallback)(e=>{let n=Ae.current;n&&(n.playbackRate=e),Jt({rate:e}),C(!1)},[Jt]);(0,t.useEffect)(()=>{if(!P)return;let e=n=>{n.type==="keydown"&&n.key!=="Escape"||n.type==="pointerdown"&&n.target.closest?.(".rate-wrap")||C(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[P]),(0,t.useEffect)(()=>{if(!ae)return;let e=()=>{let l=Math.max(0,Math.round((ae-Date.now())/1e3));if(fe(l),l<=0){let g=Ae.current;g&&!g.paused&&g.pause(),_(0),X(0),S("\u7761\u7720\u5B9A\u65F6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C")}};e();let n=window.setInterval(e,1e3);return()=>window.clearInterval(n)},[ae,S]),(0,t.useEffect)(()=>{if(!Te)return;let e=n=>{n.type==="keydown"&&n.key!=="Escape"||n.type==="pointerdown"&&n.target.closest?.(".sleep-wrap")||Ie(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Te]);let Gn=(0,t.useCallback)(e=>{if(Ie(!1),e==="off"){_(0),X(0),fe(0);return}if(e==="end"){_(0),X(-1),fe(0),S("\u672C\u96C6\u64AD\u5B8C\u81EA\u52A8\u6682\u505C");return}X(e),_(Date.now()+e*6e4),S(`\u5C06\u5728 ${e} \u5206\u949F\u540E\u6682\u505C`)},[S]),On=(0,t.useCallback)(e=>{let n=Math.max(0,Math.min(1,e)),l=Ae.current;l&&(l.volume=n),Jt({volume:n})},[Jt]),yr=(0,t.useCallback)(()=>{let e=Ae.current,n=_t.current.volume>0?0:.9;e&&(e.volume=n),Jt({volume:n})},[Jt]),kr=()=>{let e=Ae.current;if(!e||!Q.current)return;let n=performance.now();n-(Ro.current||0)<400||(Ro.current=n,Y(e.currentTime),so(Q.current.id,e.currentTime,e.duration||Ze.current))},Nr=()=>{let e=Ae.current,n=Q.current;if(!e||!n)return;let l=Number.isFinite(e.duration)?e.duration:n.duration||0;xe(l);let g=Dt.current;Dt.current=0,g>0&&g<l-1&&(e.currentTime=g,Y(g))},$r=()=>{let e=Ae.current;if(Q.current&&so(Q.current.id,e?.duration||Ze.current||0,e?.duration||Ze.current||0,!0),K===-1){X(0),_(0),fe(0),S("\u672C\u96C6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C");return}Zn(1)},zr=(0,t.useMemo)(()=>{let e=new Map;for(let n of s)n?.root&&e.set(n.root,(e.get(n.root)||0)+1);return e},[s]),Sr=async()=>{await ce(`${T}/scan`,"POST",{}),await qe(),S("\u6B63\u5728\u91CD\u65B0\u626B\u63CF\u5A92\u4F53\u5E93")},Cr=async e=>{await ce(`${T}/folders`,"POST",{path:e}),await qe(),S("\u5DF2\u6DFB\u52A0\u6587\u4EF6\u5939\uFF0C\u6B63\u5728\u626B\u63CF")},Mr=async()=>{let e=await fetch(`${T}/pick-folder`,{method:"POST",headers:{"content-type":"application/json"},body:"{}"}),n=await e.json().catch(()=>({}));if(!e.ok)throw new Error(n.error||"\u6253\u5F00\u7CFB\u7EDF\u9009\u62E9\u5668\u5931\u8D25");return n},Tr=e=>{[...e.dataTransfer?.types||[]].includes("Files")&&(e.preventDefault(),wn||Ko(!0))},Dr=e=>{e.currentTarget.contains(e.relatedTarget)||Ko(!1)},La=async e=>{let n=[...e?.files||[]],l=n.map(Pe=>Pe.path).filter(Pe=>typeof Pe=="string"&&Pe),g=String(e?.getData("text/uri-list")||"").split(/\r?\n/).map(Pe=>Pe.trim()).filter(Pe=>Pe.startsWith("file://")).map(Pe=>decodeURIComponent(Pe.replace(/^file:\/\//,""))),E=[...new Set([...l,...g])];if(E.length){try{let Pe=await ce(`${T}/import/paths`,"POST",{paths:E});await qe(),S(Pe.added?`\u5DF2\u6DFB\u52A0 ${Pe.added} \u4E2A\u6587\u4EF6\u5939`:"\u8FD9\u4E9B\u6587\u4EF6\u5939\u5DF2\u7ECF\u5728\u5A92\u4F53\u5E93\u91CC\u4E86")}catch(Pe){O(Pe.message)}return}let V=n.filter(Pe=>Pe.size>0);if(!V.length){S("\u62D6\u8FDB\u6765\u7684\u662F\u6587\u4EF6\u5939\uFF0C\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D");return}let se=`drop-${Date.now()}`,ve="",Ge=0;for(let Pe of V)try{let Oa=await fetch(`${T}/import/upload?name=${encodeURIComponent(Pe.name)}&batch=${se}`,{method:"POST",body:Pe}),Lr=await Oa.json();Oa.ok&&(ve=Lr.folder||ve,Ge+=1)}catch{}if(ve)try{await ce(`${T}/folders`,"POST",{path:ve})}catch{}await qe(),S(Ge?`\u5DF2\u5BFC\u5165 ${Ge} \u4E2A\u97F3\u9891`:"\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},Er=async e=>{e.preventDefault(),Ko(!1),await La(e.dataTransfer)},Ia=async(e,n={})=>{if(!(!n?.skipConfirm&&!window.confirm(`\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8FD9\u4E2A\u6587\u4EF6\u5939\uFF1F
${e}

\u4E0D\u4F1A\u5220\u9664\u4F60\u7684\u6587\u4EF6\u3002`)))try{await ce(`${T}/folders`,"DELETE",{path:e}),F(l=>l===e?"":l),await qe(),S("\u5DF2\u79FB\u9664\u6587\u4EF6\u5939")}catch(l){O(l.message)}};(0,t.useEffect)(()=>{let e=n=>{let l=n.target?.tagName;l==="INPUT"||l==="TEXTAREA"||l==="SELECT"||n.metaKey||n.ctrlKey||n.altKey||(n.code==="Space"?(n.preventDefault(),Eo()):n.key==="ArrowRight"?(n.preventDefault(),pn(15)):n.key==="ArrowLeft"?(n.preventDefault(),pn(-15)):n.key==="ArrowUp"?(n.preventDefault(),On(_t.current.volume+.05)):n.key==="ArrowDown"?(n.preventDefault(),On(_t.current.volume-.05)):n.key==="/"&&(n.preventDefault(),document.querySelector(".search input")?.focus()))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[Eo,pn,On]);let Pr=e=>{let n=h[e.id];return!n||!e.duration?!1:n.position/e.duration>=.97},Aa=e=>{let n=h[e.id];return!n||!e.duration?0:Math.min(100,Math.max(0,n.position/e.duration*100))};return t.default.createElement("div",{className:`shell ${go?"nav-collapsed":""}`,onDragOver:Tr,onDragLeave:Dr,onDrop:Er},wn?t.default.createElement("div",{className:"drop-hint"},t.default.createElement("span",null,"\u677E\u5F00\u4EE5\u6DFB\u52A0\u97F3\u9891"),t.default.createElement("span",null,"\u6587\u4EF6\u5939\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D")):null,go?t.default.createElement("div",{className:"nav-rail"},t.default.createElement("button",{className:"nav-reopen",title:"\u5C55\u5F00\u4FA7\u8FB9\u680F",onClick:ln},t.default.createElement(pe,{name:"chevron-right",size:16}))):null,t.default.createElement("aside",{className:"sidebar"},t.default.createElement("div",{className:"brand"},t.default.createElement("span",{className:"brand-mark"},t.default.createElement(pe,{name:"wave",size:16})),t.default.createElement("span",{className:"brand-name"},"Podwave"),t.default.createElement("span",{className:"brand-version"},"0.13"),t.default.createElement("button",{className:"icon-btn brand-collapse",title:"\u6536\u8D77\u4FA7\u8FB9\u680F",onClick:ln},t.default.createElement(pe,{name:"chevron-left",size:16}))),t.default.createElement("nav",{className:"nav"},[["all","\u5168\u90E8\u5355\u96C6",s.length],["inprogress","\u7EE7\u7EED\u6536\u542C",Yn.length],["finished","\u5DF2\u64AD\u5B8C",s.filter(Pr).length],["xyz","\u5C0F\u5B87\u5B99",""],["live","\u5B9E\u65F6\u8BB0\u5F55",ht.length]].map(([e,n,l])=>t.default.createElement("button",{key:e,className:`nav-item ${H===e&&!y?"active":""}`,onClick:()=>{be(null),F(""),ge(""),J(e),e==="live"&&zt()}},t.default.createElement("span",{className:"nav-label"},t.default.createElement("span",{className:"nav-led","aria-hidden":"true"}),t.default.createElement("span",null,n)),t.default.createElement("span",{className:"nav-count"},l||"")))),t.default.createElement("div",{className:"side-section"},t.default.createElement("div",{className:"side-head"},t.default.createElement("span",null,"\u97F3\u9891\u76EE\u5F55"),t.default.createElement("button",{className:"rack-add-btn",title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u6587\u4EF6\u5939",onClick:()=>ye(!0)},t.default.createElement(pe,{name:"plus",size:13}),t.default.createElement("span",null,"\u6DFB\u52A0"))),c.length===0?t.default.createElement("div",{className:"side-empty-card"},t.default.createElement("p",{className:"side-empty"},"\u8FD8\u6CA1\u6709\u6DFB\u52A0\u64AD\u5BA2\u76EE\u5F55"),t.default.createElement("button",{type:"button",className:"btn primary side-empty-cta",onClick:()=>ye(!0)},t.default.createElement(pe,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u9009\u62E9\u6587\u4EF6\u5939"))):t.default.createElement("ul",{className:"folder-list"},c.map(e=>{let n=zr.get(e)||0;return t.default.createElement("li",{key:e,title:e,className:y===e?"is-active":"",role:"button",tabIndex:0,onClick:()=>{be(null),J("all"),Ve("all"),Be(""),ge(""),F(l=>l===e?"":e)},onKeyDown:l=>{l.key!=="Enter"&&l.key!==" "||(l.preventDefault(),be(null),J("all"),Ve("all"),Be(""),ge(""),F(g=>g===e?"":e))}},t.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),t.default.createElement("span",{className:"slot-info"},t.default.createElement("span",{className:"folder-name"},Lo(e)),t.default.createElement("span",{className:"slot-path"},n," \u96C6")),t.default.createElement("button",{className:"folder-remove",title:"\u79FB\u9664",onClick:l=>{l.stopPropagation(),Ia(e)}},"\xD7"))}))),t.default.createElement("div",{className:"side-foot"},t.default.createElement("div",{className:"theme-switch",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},[["light","\u6D45\u8272"],["dark","\u6DF1\u8272"],["system","\u7CFB\u7EDF"]].map(([e,n])=>t.default.createElement("button",{key:e,type:"button",className:`theme-seg ${r===e?"is-on":""}`,"aria-pressed":r===e,onClick:()=>i(e)},n))),t.default.createElement("strong",null,"\u672C\u5730\u53EA\u8BFB\u64AD\u653E"),t.default.createElement("span",null,"\u97F3\u9891\u4EC5\u4ECE\u786C\u76D8\u8BFB\u53D6\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"))),t.default.createElement("main",{className:"main"},t.default.createElement("header",{className:"topbar"},t.default.createElement("div",null,t.default.createElement("h1",null,vr),t.default.createElement("p",{className:"subline"},mr)),t.default.createElement("div",{className:"tools"},t.default.createElement("button",{className:"tool-btn",onClick:()=>ye(!0),title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u672C\u5730\u64AD\u5BA2\u6587\u4EF6\u5939"},t.default.createElement(pe,{name:"folder-plus",size:15}),t.default.createElement("span",null,"\u7BA1\u7406\u6587\u4EF6\u5939")),t.default.createElement("button",{className:`tool-btn ${ie!=="idle"?"is-on is-live":""}`,onClick:()=>{ie==="idle"?sr():ie==="listening"?ga():ie==="asking"&&ro(!1)},disabled:ie==="starting"||ie==="saving",title:ie==="idle"?"\u5B9E\u65F6\u5B57\u5E55\uFF1A\u542C\u7CFB\u7EDF\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF08YouTube\u3001\u76F4\u64AD\u3001\u4F1A\u8BAE\u90FD\u80FD\u7528\uFF09":"\u505C\u6B62\u5E76\u5173\u95ED\u5B9E\u65F6\u5B57\u5E55"},t.default.createElement("span",{className:"live-dot","aria-hidden":"true"}),t.default.createElement("span",null,ie==="starting"?"\u6253\u5F00\u5B57\u5E55\u7A97\u2026":ie==="saving"?"\u6B63\u5728\u505C\u6B62\u2026":ie!=="idle"?"\u505C\u6B62\u5B57\u5E55":"\u5B9E\u65F6\u5B57\u5E55")),t.default.createElement("button",{className:`tool-btn ${ho?"is-on":""}`,onClick:()=>Wo(e=>!e),title:"\u8F6C\u5199\u4EFB\u52A1"},t.default.createElement(pe,{name:"tasks",size:16}),t.default.createElement("span",null,"\u4EFB\u52A1",Ta.length?` ${Ta.length}`:"")),t.default.createElement("button",{className:`tool-btn ${xo?"is-on":""}`,onClick:()=>{yo(e=>!e),te([])},title:"\u6279\u91CF\u9009\u62E9"},t.default.createElement(pe,{name:"check",size:16}),t.default.createElement("span",null,"\u9009\u62E9")),t.default.createElement("label",{className:"search"},t.default.createElement(pe,{name:"search",size:16}),t.default.createElement("input",{value:R,onChange:e=>Be(e.target.value),placeholder:"\u641C\u7D22\u5355\u96C6\u6216\u8282\u76EE"})),t.default.createElement("select",{className:"sort",value:ze,onChange:e=>He(e.target.value)},t.default.createElement("option",{value:"recent"},"\u6700\u8FD1\u6DFB\u52A0"),t.default.createElement("option",{value:"title"},"\u6807\u9898"),t.default.createElement("option",{value:"duration"},"\u65F6\u957F")))),xo?t.default.createElement("div",{className:"batch-bar"},t.default.createElement("span",null,"\u5DF2\u9009 ",Xe.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",onClick:()=>te(St.map(e=>e.id))},"\u5168\u9009\u5F53\u524D"),t.default.createElement(Yt,{className:"batch-transcribe",buttonClassName:"btn primary",title:"\u6279\u91CF\u8F6C\u5199",placement:"down",disabled:!io.length&&!Xe.length,trigger:"\u8F6C\u5199"},({close:e})=>t.default.createElement(t.default.Fragment,null,t.default.createElement(it,{hint:`${io.length} \u96C6`,disabled:!io.length,onSelect:()=>{e(),En(io.map(n=>n.id))}},"\u8F6C\u5199\u672A\u8F6C\u5199\u7684"),t.default.createElement(it,{hint:`${Xe.length} \u96C6`,disabled:!Xe.length,onSelect:()=>{e(),En(Xe)}},"\u8F6C\u5199\u9009\u4E2D\u7684"))),t.default.createElement("button",{className:"btn ghost danger",disabled:!Xe.length,onClick:()=>Ca(Xe)},"\u79FB\u9664\u9009\u4E2D"),t.default.createElement("button",{className:"btn ghost",onClick:()=>{te([]),yo(!1)}},"\u53D6\u6D88")):null,Ke?t.default.createElement("div",{className:"banner error",onClick:()=>O("")},Ke," ",t.default.createElement("span",{className:"banner-dismiss"},"\u77E5\u9053\u4E86")):null,de?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"detail-top"},t.default.createElement("button",{className:"back-link",onClick:()=>be(null)},"\u2190 \u5168\u90E8\u5355\u96C6"),t.default.createElement("span",{className:"detail-count"},de.artist,de.album?` \xB7 ${de.album}`:"")),t.default.createElement("div",{className:"episode-view",style:Uo?{"--episode-left-w":`${Uo}px`}:void 0},t.default.createElement("div",{className:"episode-left",ref:le},t.default.createElement("div",{className:"episode-cover"},t.default.createElement("button",{className:"cover-swap",onClick:je,disabled:uo,title:"\u70B9\u51FB\u66F4\u6362\u5C01\u9762","aria-label":"\u66F4\u6362\u5C01\u9762"},t.default.createElement(Io,{item:de,size:288}),t.default.createElement("span",{className:"cover-swap-hint"},uo?"\u4E0A\u4F20\u4E2D\u2026":"\u6362\u5C01\u9762")),t.default.createElement("input",{ref:Ho,type:"file",accept:"image/*",hidden:!0,onChange:e=>{let n=e.target.files?.[0];e.target.value="",Dn(n)}})),t.default.createElement("h2",{className:"episode-title"},de.title),t.default.createElement("p",{className:"episode-sub"},de.artist,de.album?` \xB7 ${de.album}`:""),t.default.createElement("p",{className:"episode-path",title:de.file},de.location||de.file),t.default.createElement("p",{className:"episode-stats"},cn(de.duration)," \xB7 ",Po(de.mtime)," \xB7 \u5DF2\u542C ",Math.round(Aa(de)),"%"),de.shownotes?t.default.createElement("div",{className:`episode-notes ${x?"is-open":""}`},t.default.createElement("button",{className:"notes-head",onClick:()=>A(e=>!e)},"\u5355\u96C6\u4ECB\u7ECD ",x?"\u6536\u8D77":"\u5C55\u5F00"),t.default.createElement("p",{className:"notes-body"},Ha(de.shownotes))):null,t.default.createElement("div",{className:"episode-actions"},t.default.createElement("button",{className:"btn primary",onClick:Eo},De&&B?.id===de.id?"\u6682\u505C":"\u64AD\u653E"),I==="queued"||I==="running"?t.default.createElement("button",{className:"btn ghost",onClick:Jn},"\u53D6\u6D88\u8F6C\u5199"):t.default.createElement("button",{className:"btn ghost",onClick:dn},de.source==="xyz"?W?"\u91CD\u65B0\u4E0B\u8F7D\u5E76\u8F6C\u5199":"\u4E0B\u8F7D\u5E76\u8F6C\u5199":W?"\u91CD\u65B0\u8F6C\u5199":"\u8F6C\u5199\u5B57\u5E55"),t.default.createElement(Yt,{className:"detail-more",buttonClassName:"btn ghost",title:"\u66F4\u591A\u64CD\u4F5C",placement:"down",trigger:"\u66F4\u591A"},({close:e})=>t.default.createElement(t.default.Fragment,null,de.source==="xyz"?t.default.createElement(it,{onSelect:()=>{e(),dr()}},"\u5728\u6D4F\u89C8\u5668\u6253\u5F00"):null,de.hasCover?t.default.createElement(it,{hint:"\u6362\u56DE\u97F3\u9891\u81EA\u5E26\u7684\u56FE",onSelect:()=>{e(),sn()}},"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762"):null,t.default.createElement(it,{danger:!0,onSelect:()=>{e(),Ca([de.id])}},"\u4ECE\u64AD\u653E\u5668\u79FB\u9664"))))),Zt?t.default.createElement("div",{className:"episode-right"},t.default.createElement("span",{className:"episode-split",onPointerDown:qt,onPointerMove:an,onPointerUp:rn,onPointerCancel:rn,onDoubleClick:qn,title:"\u5DE6\u53F3\u62D6\u52A8\u8C03\u6574\u5C01\u9762\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}),t.default.createElement(Fn,{inline:!0,transcript:W,status:I,progress:wt?.progress,stage:wt?.stage,chunks:wt?.chunks,queued:wt?.queued,elapsed:mo,editingId:bt,draft:ko,onDraftChange:No,onEditLine:ha,onSaveLine:wa,onCancelEdit:()=>Ht(null),onSplitLine:ba,onMergeLine:xa,onValidate:ka,onResegment:ya,issues:xn,onCancel:Jn,error:jt,position:f,fontSize:At,onFontSize:a,width:dt.width,height:dt.height,onResize:d,onSeek:vt,onClose:()=>Ft(!1),onStart:dn,target:Ce,job:Re,onChangeTarget:Sa,onTranslate:Na,onRetranslate:$a,onRetranslateLine:za,onOpenSettings:()=>S("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")})):null)):H==="xyz"?t.default.createElement(sa,{onPlay:gr,currentId:B?.id}):H==="live"?t.default.createElement(ia,{items:ht,onRefresh:zt,onFlash:S}):t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"filter-chips"},[["all","\u5168\u90E8"],["unheard","\u672A\u542C"],["transcribed","\u6709\u5B57\u5E55"],["favorites","\u6536\u85CF"]].map(([e,n])=>t.default.createElement("button",{key:e,className:`chip ${oe===e?"is-on":""}`,onClick:()=>Ve(e)},n))),H==="all"&&!R&&Da.length>0?t.default.createElement("section",{className:"continue"},t.default.createElement("h2",null,"\u63A5\u7740\u542C"),t.default.createElement("div",{className:"continue-row"},Da.map(e=>{let n=Aa(e);return t.default.createElement("button",{key:e.id,className:`continue-card ${B?.id===e.id?"is-current":""}`,onClick:()=>In(e,!0)},t.default.createElement(Io,{item:e,size:64}),t.default.createElement("div",{className:"continue-text"},t.default.createElement("div",{className:"continue-title"},e.title),t.default.createElement("div",{className:"continue-meta"},e.artist),t.default.createElement("div",{className:"mini-track"},t.default.createElement("div",{style:{width:`${n}%`}}))))}))):null,R.trim().length>=2&&he.length>0?t.default.createElement("section",{className:"search-hits"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",null,"\u5B57\u5E55\u5339\u914D"),t.default.createElement("span",{className:"col-duration"},he.length)),he.map(e=>t.default.createElement("button",{key:`${e.episodeId}-${e.lineId}`,className:"hit-row",onClick:()=>fr(e)},t.default.createElement("span",{className:"hit-time"},_e(e.start)),t.default.createElement("span",{className:"hit-text"},e.text),t.default.createElement("span",{className:"hit-title"},e.title)))):null,y?t.default.createElement("nav",{className:"crumbs","aria-label":"\u76EE\u5F55"},Do.map((e,n)=>t.default.createElement("span",{key:e.rel||"root",className:"crumb-item"},n>0?t.default.createElement("span",{className:"crumb-sep"},"/"):t.default.createElement(pe,{name:"folder",size:14}),t.default.createElement("button",{className:`crumb ${n===Do.length-1?"is-current":""}`,onClick:()=>ge(e.rel),disabled:n===Do.length-1},e.label)))):null,t.default.createElement("section",{className:"list-section"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",{className:"col-index"},"#"),t.default.createElement("span",null,"\u5355\u96C6"),t.default.createElement("span",{className:"col-duration"},"\u65F6\u957F"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress"},"\u8FDB\u5EA6")),!Qe&&y&&To.length>0&&!R?t.default.createElement("div",{className:"folder-rows"},To.map(e=>t.default.createElement("button",{key:e.rel,className:"row folder-row",onClick:()=>ge(e.rel),title:e.name},t.default.createElement("span",{className:"col-index row-index"},t.default.createElement(pe,{name:"folder",size:16})),t.default.createElement("span",{className:"row-main"},t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},e.name),t.default.createElement("span",{className:"row-meta"},e.count," \u4E2A\u97F3\u9891 \xB7 \u70B9\u8FDB\u53BB\u53EA\u770B\u8FD9\u4E2A\u6587\u4EF6\u5939"))),t.default.createElement("span",{className:"col-duration row-duration"},"\u203A"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress","aria-hidden":"true"})))):null,Qe?t.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u2026"):St.length===0&&!(y&&To.length>0&&!R)?t.default.createElement("div",{className:"empty"},t.default.createElement("p",null,s.length===0?"\u5A92\u4F53\u5E93\u8FD8\u662F\u7A7A\u7684":"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u96C6"),t.default.createElement("p",{className:"empty-hint"},s.length===0?"\u6DFB\u52A0\u4E00\u4E2A\u5B58\u653E\u64AD\u5BA2\u97F3\u9891\u7684\u6587\u4EF6\u5939\uFF0CPodwave \u4F1A\u81EA\u52A8\u5217\u51FA\u6240\u6709\u5355\u96C6\u3002":y?`\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u76F4\u63A5\u653E\u5728\u8FD9\u91CC\u7684\u97F3\u9891${To.length?"\uFF0C\u70B9\u4E0A\u9762\u7684\u5B50\u6587\u4EF6\u5939\u8FDB\u53BB\u770B\u770B":"\u3002"}`:"\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u5207\u56DE\u5168\u90E8\u5355\u96C6\u3002"),s.length===0?t.default.createElement("button",{className:"btn primary",onClick:()=>ye(!0)},"\u6DFB\u52A0\u6587\u4EF6\u5939"):null,s.length>0&&y?t.default.createElement("button",{className:"btn",onClick:()=>F("")},"\u6E05\u9664\u6587\u4EF6\u5939\u7B5B\u9009"):null):t.default.createElement(ns,{visible:St,progress:h,currentId:B?.id,playing:De,batchMode:xo,selected:Xe,onOpenEpisode:In,onToggleSelected:lr,onToggleFavorite:pr})))),ft&&B&&!de?t.default.createElement(Fn,{transcript:W,status:I,progress:wt?.progress,stage:wt?.stage,chunks:wt?.chunks,queued:wt?.queued,elapsed:mo,editingId:bt,draft:ko,onDraftChange:No,onEditLine:ha,onSaveLine:wa,onCancelEdit:()=>Ht(null),onSplitLine:ba,onMergeLine:xa,onValidate:ka,onResegment:ya,issues:xn,onCancel:Jn,error:jt,position:f,fontSize:At,onFontSize:a,width:dt.width,height:dt.height,onResize:d,onSeek:vt,onClose:()=>Mt(!1),onStart:dn,target:Ce,job:Re,onChangeTarget:Sa,onTranslate:Na,onRetranslate:$a,onRetranslateLine:za,onOpenSettings:()=>S("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")}):null,ho?t.default.createElement("section",{className:"jobs-panel"},t.default.createElement("header",{className:"jobs-head"},t.default.createElement("h3",null,"\u8F6C\u5199\u4EFB\u52A1"),t.default.createElement("button",{className:"mini-link",onClick:()=>Wo(!1)},"\u5173\u95ED")),t.default.createElement("div",{className:"jobs-body"},wo.length===0?t.default.createElement("p",{className:"jobs-empty"},"\u8FD8\u6CA1\u6709\u4EFB\u52A1\u3002\u70B9\u300C\u8F6C\u5199\u5B57\u5E55\u300D\uFF0C\u6216\u5728\u4E0B\u9762\u6279\u91CF\u8F6C\u5199\u672A\u8F6C\u5199\u7684\u5355\u96C6\u3002"):wo.map(e=>t.default.createElement("div",{key:e.key,className:`job-row job-${e.status}`},t.default.createElement("div",{className:"job-main"},t.default.createElement("span",{className:"job-title"},e.episodeTitle||e.episodeId),t.default.createElement("span",{className:"job-meta"},or(e)),e.status==="running"&&e.progress?.percent!=null?t.default.createElement("span",{className:"job-bar"},t.default.createElement("span",{style:{width:`${e.progress.percent}%`}})):null),t.default.createElement("div",{className:"job-actions"},["queued","running","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Xn(e,"cancel")},"\u53D6\u6D88"):null,e.status==="error"||e.status==="interrupted"||e.status==="cancelled"?t.default.createElement("button",{className:"mini-link",onClick:()=>Xn(e,"retry")},"\u91CD\u8BD5"):null,["done","error","cancelled","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Xn(e,"clear")},"\u6E05\u9664"):null)))),t.default.createElement("footer",{className:"jobs-foot"},t.default.createElement("button",{className:"btn primary",disabled:!io.length,onClick:()=>En(io.map(e=>e.id))},"\u8F6C\u5199\u5F53\u524D\u89C6\u56FE\u672A\u8F6C\u5199\u7684 ",io.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",disabled:!Xe.length,onClick:()=>En(Xe)},"\u8F6C\u5199\u5DF2\u9009 ",Xe.length," \u96C6"))):null,t.default.createElement("footer",{className:"player"},t.default.createElement("div",{className:"seek-wrap",ref:Sn,role:"slider",tabIndex:0,"aria-label":"\u64AD\u653E\u8FDB\u5EA6","aria-valuemin":0,"aria-valuemax":Math.round(ue||0),"aria-valuenow":Math.round(f||0),"aria-valuetext":`${_e(f)} / ${_e(ue)}`,onPointerDown:hr,onPointerMove:wr,onPointerUp:Pa,onPointerCancel:Pa,onKeyDown:br},t.default.createElement("div",{className:"seek-ticks","aria-hidden":"true"}),t.default.createElement("div",{className:"seek-track"},t.default.createElement("div",{className:"seek-fill",style:{width:`${ue?Math.min(100,Math.max(0,f/ue*100)):0}%`}})),t.default.createElement("div",{className:"seek-thumb",style:{left:`${ue?Math.min(100,Math.max(0,f/ue*100)):0}%`}})),t.default.createElement("div",{className:"player-body"},t.default.createElement("div",{className:"now"},B?t.default.createElement("button",{className:"now-open",onClick:()=>be(B.id),"aria-label":"\u6253\u5F00\u5F53\u524D\u5355\u96C6\u8BE6\u60C5",title:"\u6253\u5F00\u8BE6\u60C5"},t.default.createElement(Io,{item:B,size:48}),t.default.createElement("div",{className:"now-text"},t.default.createElement("div",{className:"now-title",title:B.title},B.title),t.default.createElement("div",{className:"now-artist"},B.artist))):t.default.createElement("div",{className:"now-empty"},"\u9009\u62E9\u4E00\u96C6\u5F00\u59CB\u64AD\u653E")),t.default.createElement("div",{className:"transport"},t.default.createElement("button",{className:"icon-btn",title:"\u4E0A\u4E00\u96C6",onClick:()=>Zn(-1)},t.default.createElement(pe,{name:"prev"})),t.default.createElement("button",{className:"skip-btn",title:"\u540E\u9000 15 \u79D2",onClick:()=>pn(-15)},"\u221215"),t.default.createElement("button",{className:"play-btn",onClick:Eo,disabled:!B&&St.length===0,title:"\u64AD\u653E/\u6682\u505C (\u7A7A\u683C)"},t.default.createElement(pe,{name:De?"pause":"play",size:20})),t.default.createElement("button",{className:"skip-btn",title:"\u524D\u8FDB 15 \u79D2",onClick:()=>pn(15)},"+15"),t.default.createElement("button",{className:"icon-btn",title:"\u4E0B\u4E00\u96C6",onClick:()=>Zn(1)},t.default.createElement(pe,{name:"next"}))),t.default.createElement("div",{className:"player-right"},t.default.createElement("button",{className:`subs-btn ${(de?Zt:ft)?"active":""}`,disabled:!B,onClick:ir,title:(de?Zt:ft)?"\u6536\u8D77\u5B57\u5E55\u9762\u677F":"\u5C55\u5F00\u5B57\u5E55\u9762\u677F"},t.default.createElement(pe,{name:"wave",size:15}),t.default.createElement("span",null,W?"\u5B57\u5E55":I==="queued"||I==="running"?"\u8F6C\u5199\u4E2D":"\u8F6C\u5199")),t.default.createElement("span",{className:"time"},_e(f)," / ",_e(ue)),t.default.createElement("span",{className:"rate-wrap"},t.default.createElement("button",{className:"rate-btn",onClick:()=>{Ie(!1),C(e=>!e)},title:"\u64AD\u653E\u901F\u5EA6","aria-haspopup":"menu","aria-expanded":P},z.rate,"\xD7"),P?t.default.createElement("span",{className:"rate-menu",role:"menu"},os.map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":e===z.rate,className:e===z.rate?"is-on":"",onClick:()=>xr(e)},e,"\xD7"))):null),t.default.createElement("span",{className:"sleep-wrap"},t.default.createElement("button",{className:`rate-btn sleep-btn ${ae?"active":""}`,onClick:()=>{C(!1),Ie(e=>!e)},title:"\u7761\u7720\u5B9A\u65F6","aria-haspopup":"menu","aria-expanded":Te},t.default.createElement(pe,{name:"moon",size:14}),ae?t.default.createElement("span",{className:"sleep-left"},_e(Le)):null),Te?t.default.createElement("span",{className:"sleep-menu",role:"menu"},t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":!ae&&K!==-1,className:!ae&&K!==-1?"is-on":"",onClick:()=>Gn("off")},"\u5173\u95ED"),[15,30,45,60].map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":K===e,className:K===e?"is-on":"",onClick:()=>Gn(e)},e," \u5206\u949F")),t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":K===-1,className:K===-1?"is-on":"",onClick:()=>Gn("end")},"\u672C\u96C6\u7ED3\u675F")):null),t.default.createElement("button",{className:"icon-btn",onClick:yr,title:"\u9759\u97F3"},t.default.createElement(pe,{name:z.volume>0?"volume":"mute"})),t.default.createElement("input",{className:"volume",type:"range",min:0,max:1,step:.05,value:z.volume,onChange:e=>On(Number(e.target.value)),"aria-label":"\u97F3\u91CF"})))),lt?t.default.createElement(Rn,{folders:c,items:s,onClose:()=>ye(!1),onSubmit:Cr,onPick:Mr,onRemoveFolder:Ia,onRescan:Sr,onDropFiles:La}):null,ee?t.default.createElement("div",{className:"toast"},ee):null,ie!=="idle"&&!re&&!zo?t.default.createElement(oa,{lines:yn,draft:_o,displayMode:Wn,onDisplayMode:rr,status:ie,error:$o,device:kn,count:yn.length,elapsed:Jo?Math.max(0,Math.round((Vt-Jo)/1e3)):0,fontSize:At,level:Nn,hint:G,onStop:ga,onSave:ro,onClose:()=>ro(!1)}):null,t.default.createElement("audio",{ref:Ae,preload:"metadata",onPlay:()=>ne(!0),onPause:()=>{ne(!1);let e=Ae.current;Q.current&&e&&e.currentTime>0&&!e.ended&&so(Q.current.id,e.currentTime,e.duration||Ze.current,!0)},onTimeUpdate:kr,onLoadedMetadata:Nr,onEnded:$r,onError:()=>{ne(!1),S("\u8FD9\u4E2A\u6587\u4EF6\u65E0\u6CD5\u64AD\u653E")}}))}var o=st(require("react"),1);var gn="0.13.0";var U="/podwave/api";async function $e(r){let i=await fetch(r),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return s}async function Oe(r,i,s){let p=await fetch(r,{method:i,headers:{"content-type":"application/json"},body:JSON.stringify(s??{})}),c=await p.json().catch(()=>({}));if(!p.ok)throw new Error(c.error||`\u8BF7\u6C42\u5931\u8D25 ${p.status}`);return c}function rs(r){let i=Math.max(0,Math.round(Number(r)||0)),s=Math.floor(i/3600),p=Math.floor(i%3600/60);return s>0?`${s} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function Lt(r){let i=Number(r)||0;return i?i<1024**2?`${Math.round(i/1024)} KB`:i<1024**3?`${(i/1024**2).toFixed(1)} MB`:`${(i/1024**3).toFixed(1)} GB`:"0 B"}function ss(r){if(!r)return"";let i=new Date(r),s=p=>String(p).padStart(2,"0");return`${i.getFullYear()}-${s(i.getMonth()+1)}-${s(i.getDate())} ${s(i.getHours())}:${s(i.getMinutes())}`}function is(r){let i=r?.projectDir;return i?r?.projectKind==="workspace"?`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 models/\uFF08${i}\uFF09`:`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u63D2\u4EF6\u76EE\u5F55\uFF08${i}\uFF09`:"\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u6570\u636E\u76EE\u5F55\u91CC"}function ls(r){return r?.projectKind==="workspace"?"\u7528\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u7528\u9879\u76EE\u6587\u4EF6\u5939"}function ds(r){return r?.custom?"\u81EA\u5B9A\u4E49\u4F4D\u7F6E":r?.projectDir&&r.dir===r.projectDir?r.projectKind==="workspace"?"\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u9879\u76EE\u6587\u4EF6\u5939":r?.legacyDir&&r.dir===r.legacyDir?"\u539F\u6709\u7684 ~/.podwave/models":"\u9ED8\u8BA4\u4F4D\u7F6E"}var nr=[{id:"cloud",title:"\u7701\u5FC3\u4E91\u7AEF",tag:"\u63A8\u8350",desc:"\u514D\u4E0B\u8F7D\u5927\u6A21\u578B\uFF0C\u76F4\u63A5\u590D\u7528 DSH \u5DF2\u63A5\u8D26\u53F7\u4E0E\u6A21\u578B\uFF0C\u5F00\u7BB1\u5373\u7528\u3002"},{id:"offline",title:"\u5B8C\u5168\u79BB\u7EBF\u514D\u8D39",tag:"\u96F6\u8D39\u7528",desc:"\u97F3\u9891\u4E0E\u5B57\u5E55\u4E0D\u51FA\u672C\u673A\uFF0C\u4F7F\u7528\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u4E0E\u672C\u5730\u7FFB\u8BD1\u6A21\u578B\u3002"},{id:"hybrid",title:"\u7701\u94B1\u6DF7\u5408",tag:"\u5747\u8861",desc:"\u672C\u5730\u514D\u8D39\u8F6C\u5199 + DSH \u5F53\u524D\u6A21\u578B\u9AD8\u8D28\u91CF\u7FFB\u8BD1\u3002"}];function ca(){let{theme:r,mode:i,systemTheme:s,setMode:p}=mn(),[c,m]=(0,o.useState)("api"),[h,$]=(0,o.useState)("auto"),[b,M]=(0,o.useState)("dsh"),[z,L]=(0,o.useState)(""),[P,C]=(0,o.useState)({defaultSelection:null,providers:[]}),[x,A]=(0,o.useState)(!1),[K,X]=(0,o.useState)("zh"),[ae,_]=(0,o.useState)(!0),[Le,fe]=(0,o.useState)(!0),[Te,Ie]=(0,o.useState)(!0),[R,Be]=(0,o.useState)(""),[he,we]=(0,o.useState)(null),[ze,He]=(0,o.useState)("https://api.deepseek.com"),[H,J]=(0,o.useState)("deepseek-chat"),[y,F]=(0,o.useState)(""),[Z,ge]=(0,o.useState)([]),[oe,Ve]=(0,o.useState)(!1),[me,be]=(0,o.useState)(""),[B,gt]=(0,o.useState)(!1),[De,ne]=(0,o.useState)(""),[f,Y]=(0,o.useState)([]),[ue,xe]=(0,o.useState)(!0),[Qe,Je]=(0,o.useState)("bilingual"),[lt,ye]=(0,o.useState)("auto"),[Ke,O]=(0,o.useState)(!0),[ee,ke]=(0,o.useState)(!1),[W,u]=(0,o.useState)(.78),[I,tt]=(0,o.useState)(18),[Oo,co]=(0,o.useState)(15),[It,fn]=(0,o.useState)(780),[Bo,At]=(0,o.useState)(""),jo=(0,o.useRef)(0),[dt,Fo]=(0,o.useState)(!1),[Uo,Ot]=(0,o.useState)(""),[Ho,uo]=(0,o.useState)(15),[vo,mo]=(0,o.useState)(!0),[Bt,jt]=(0,o.useState)([]),[Se,ft]=(0,o.useState)(null),[Mt,Zt]=(0,o.useState)(""),[Ft,_n]=(0,o.useState)(!1),[hn,Ce]=(0,o.useState)({asrModel:"",translateModel:""}),[Gt,Ut]=(0,o.useState)(""),[Vo,Re]=(0,o.useState)(""),[Ee,ht]=(0,o.useState)(null),[Kn,_o]=(0,o.useState)({showSidebarPanel:!0}),[ot,go]=(0,o.useState)({mode:"copy",orphans:0,orphanBytes:0}),[fo,wn]=(0,o.useState)([]),[Ko,wt]=(0,o.useState)(""),[bn,ho]=(0,o.useState)(0),[Wo,wo]=(0,o.useState)(0),[bo,xo]=(0,o.useState)({files:0,bytes:0}),[yo,Xe]=(0,o.useState)(!1),[te,bt]=(0,o.useState)(null),[Ht,ko]=(0,o.useState)(null),[No,xn]=(0,o.useState)(null),[qo,ie]=(0,o.useState)(!1),[Ye,yn]=(0,o.useState)("auto"),[xt,$o]=(0,o.useState)(!1),[nt,kn]=(0,o.useState)(null),[Qt,Jo]=(0,o.useState)(!1),[pt,Vt]=(0,o.useState)(""),[Xo,Nn]=(0,o.useState)(""),[$n,G]=(0,o.useState)(""),Rt=(0,o.useRef)(0),re=(0,o.useCallback)(a=>{Nn(a),window.clearTimeout(Rt.current),Rt.current=window.setTimeout(()=>Nn(""),2400)},[]),yt=(0,o.useCallback)(async()=>{try{let d=(await navigator.mediaDevices.enumerateDevices()).filter(w=>w.kind==="audioinput");return Y(d),d}catch{return[]}},[]),at=(0,o.useCallback)(async()=>{try{let[a,d,w,le,ut,qt,an,rn,qn,je,Dn,sn]=await Promise.all([$e(`${U}/history`),$e(`${U}/live/history`).catch(()=>({items:[]})),$e(`${U}/models`),$e(`${U}/translate/settings`),$e(`${U}/ui-settings`),$e(`${U}/transcribe/settings`),$e(`${U}/import/settings`),$e(`${U}/setup`),$e(`${U}/update`),$e(`${U}/live`),$e(`${U}/xyz/cache`).catch(()=>({files:0,bytes:0})),$e(`${U}/dsh/models`).catch(()=>({defaultSelection:null,providers:[]}))]);C({defaultSelection:sn?.defaultSelection||null,providers:Array.isArray(sn?.providers)?sn.providers:[]}),xo({files:Number(Dn?.files)||0,bytes:Number(Dn?.bytes)||0}),bt(rn),kn(qn),rn?.job?.status==="running"&&$o(!0),go({mode:an.mode||"copy",orphans:an.orphans||0,orphanBytes:an.orphanBytes||0}),_o({showSidebarPanel:ut?.showSidebarPanel!==!1}),fe(ut?.autoShowTranslation!==!1),Fo(ut?.advancedOpen===!0),Ot((qt.hotwords||[]).join(" ")),uo(qt.chunkMinutes||15),mo(qt.diarize!==!1),m(qt.provider||"api"),$(qt.asrChannel||"auto"),Ie(qt.realtime!==!1),ne(je?.deviceId||""),xe(je?.saveOnStop!==!1),Je(["original","bilingual","translation"].includes(je?.displayMode)?je.displayMode:"bilingual"),ye(je?.source||"auto"),O(je?.tap?.supported!==!1),ke(!!je?.draft?.available),Number.isFinite(Number(je?.opacity))&&u(Number(je.opacity)),Number.isFinite(Number(je?.fontSize))&&tt(Number(je.fontSize)),Number.isFinite(Number(je?.translationFontSize))&&co(Number(je.translationFontSize)),Number.isFinite(Number(je?.width))&&fn(Number(je.width)),yt(),wn(a.items||[]),wt(a.dir||""),ho(Number(a.bytes)||0),wo(Array.isArray(d?.items)?d.items.length:0),jt(w.models||[]),ft(w.storage||null),Zt(w.storage?.dir||""),Ce(w.config||{asrModel:"",translateModel:""}),ht(w.transcribe||null),Ut(w.config?.asrModel||""),Re(w.config?.translateModel||""),we(le),M(le.provider||"dsh"),L(le.dshRoute||""),X(le.target==="en"?"en":"zh"),_(le.autoAfterTranscribe!==!1),He(le.apiBase||"https://api.deepseek.com"),J(le.apiModel||"deepseek-chat"),F(""),G(""),le.provider==="api"&&Oe(`${U}/translate/models`,"POST",{base:le.apiBase,key:void 0}).then(ln=>{let S=Array.isArray(ln?.models)?ln.models:[];ge(S),be(S.length?`\u5DF2\u53D1\u73B0 ${S.length} \u4E2A\u6A21\u578B`:"")}).catch(()=>{})}catch(a){G(a.message)}},[yt]);(0,o.useEffect)(()=>{at()},[at]),(0,o.useEffect)(()=>{let a=!1;return $e(`${U}/setup/plan?source=${Ye}&mode=${c==="local"||b==="local"?"local":"basic"}`).then(w=>{a||ko(w)}).catch(()=>{}),()=>{a=!0}},[Ye,c,b,te?.job?.status]),(0,o.useEffect)(()=>{if(!xt&&te?.job?.status!=="running")return;let a=window.setInterval(async()=>{try{let d=await $e(`${U}/setup`);bt(d),d.job?.status!=="running"&&($o(!1),at())}catch{}},2500);return()=>window.clearInterval(a)},[xt,te?.job?.status,at]);let eo=c==="api"&&b==="dsh"?"cloud":c==="local"&&b==="local"?"offline":c==="local"&&b==="dsh"?"hybrid":"custom",ua=async a=>{if(!R){Be(a),G("");try{let d=await Oe(`${U}/preset`,"POST",{preset:a});d.transcribe&&(m(d.transcribe.provider||"api"),d.transcribe.runtime&&ht(d.transcribe.runtime)),d.translate&&(we(d.translate),M(d.translate.provider||"dsh"),_(d.translate.autoAfterTranscribe!==!1)),d.models&&(Ce(d.models.config||{asrModel:"",translateModel:""}),Ut(d.models.config?.asrModel||""),Re(d.models.config?.translateModel||""),jt(d.models.models||[]),ft(d.models.storage||null));let w=nr.find(le=>le.id===a)?.title||a;re(`\u5DF2\u5207\u6362\u5230\u300C${w}\u300D`)}catch(d){G(d.message)}finally{Be("")}}},to=async(a,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{G("");try{let w=await Oe(`${U}/transcribe/settings`,"PUT",a);w.provider&&m(w.provider),w.asrChannel&&$(w.asrChannel),typeof w.realtime=="boolean"&&Ie(w.realtime),typeof w.diarize=="boolean"&&mo(w.diarize),Number.isFinite(Number(w.chunkMinutes))&&uo(Number(w.chunkMinutes)),Array.isArray(w.hotwords)&&Ot(w.hotwords.join(" ")),w.runtime&&ht(w.runtime),d&&re(d)}catch(w){G(w.message)}},kt=async(a,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{G("");try{let w=await Oe(`${U}/translate/settings`,"PUT",a);return we(w),M(w.provider||"dsh"),typeof w.dshRoute=="string"&&L(w.dshRoute),X(w.target==="en"?"en":"zh"),_(w.autoAfterTranscribe!==!1),w.apiBase&&He(w.apiBase),w.apiModel&&J(w.apiModel),d&&re(d),w}catch(w){return G(w.message),null}},Yo=async(a,d="")=>{try{let w=await Oe(`${U}/ui-settings`,"PUT",a);typeof w?.showSidebarPanel=="boolean"&&_o({showSidebarPanel:w.showSidebarPanel}),typeof w?.autoShowTranslation=="boolean"&&fe(w.autoShowTranslation),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:w})),d&&re(d)}catch(w){G(w.message)}},zo=async(a,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{G("");try{let w=await Oe(`${U}/live/settings`,"PUT",a);typeof w.saveOnStop=="boolean"&&xe(w.saveOnStop),["original","bilingual","translation"].includes(w.displayMode)&&Je(w.displayMode),w.source&&ye(w.source),typeof w.deviceId=="string"&&ne(w.deviceId),d&&re(d)}catch(w){G(w.message)}},Nt=async()=>{let a=y.trim();if(!a)return;Vt("key");let d=await kt({apiKey:a},"API Key \u5DF2\u4FDD\u5B58");Vt(""),d&&(F(""),$e(`${U}/transcribe/settings`).then(w=>{w?.runtime&&ht(w.runtime)}).catch(()=>{}))},zn=async(a=ze,d=H)=>{let w=String(a||"").trim(),le=String(d||"").trim(),ut={};w&&(ut.apiBase=w),le&&le!=="__saved"&&(ut.apiModel=le),Object.keys(ut).length&&await kt(ut,"\u7F51\u5173\u8BBE\u7F6E\u5DF2\u4FDD\u5B58")},Zo=async()=>{let a=Uo.split(/[\s,，、]+/).map(d=>d.trim()).filter(Boolean).slice(0,500);await to({hotwords:a},"\u70ED\u8BCD\u5DF2\u4FDD\u5B58")},Go=async a=>{G("");try{let d=await Oe(`${U}/models`,"PUT",a);Ce(d.config),Ut(d.config?.asrModel||""),Re(d.config?.translateModel||""),jt(d.models||[]),ht(d.transcribe||null),d.translate&&we(d.translate),re("\u6A21\u578B\u5DF2\u5207\u6362")}catch(d){G(d.message)}},oo=a=>{Number.isFinite(Number(a.opacity))&&u(Number(a.opacity)),Number.isFinite(Number(a.fontSize))&&tt(Number(a.fontSize)),Number.isFinite(Number(a.translationFontSize))&&co(Number(a.translationFontSize)),Number.isFinite(Number(a.width))&&fn(Number(a.width)),window.clearTimeout(jo.current),jo.current=window.setTimeout(()=>{Oe(`${U}/live/settings`,"PUT",a).catch(d=>G(d.message))},300)},va=async()=>{At("\u6B63\u5728\u8BF7\u6C42\u97F3\u9891\u8BBE\u5907\u6743\u9650\u2026");try{let d=await navigator.mediaDevices.getUserMedia({audio:!0});for(let w of d.getTracks())w.stop()}catch(d){At(`\u65E0\u6CD5\u8BFB\u53D6\u97F3\u9891\u8BBE\u5907\uFF1A${d.message||d}`);return}let a=await yt();At(a.length?`\u627E\u5230 ${a.length} \u4E2A\u97F3\u9891\u8F93\u5165\u8BBE\u5907`:"\u672A\u53D1\u73B0\u97F3\u9891\u8F93\u5165\u8BBE\u5907")},Qo=async(a="basic")=>{G(""),$o(!0);try{await Oe(`${U}/setup/install`,"POST",{source:Ye,mode:a});let d=await $e(`${U}/setup`);bt(d),re(a==="local"?"\u5F00\u59CB\u4E0B\u8F7D\u79BB\u7EBF\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u2026":"\u5F00\u59CB\u5B89\u88C5\u57FA\u7840\u7EC4\u4EF6\u2026")}catch(d){$o(!1),G(d.message)}},Wn=async()=>{try{await Oe(`${U}/setup/cancel`,"POST",{}),re("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u5B89\u88C5")}catch(a){G(a.message)}},So=async()=>{ie(!0);try{let a=await $e(`${U}/setup/verify`);xn(a),re(a.ok?"\u73AF\u5883\u68C0\u67E5\u5168\u90E8\u901A\u8FC7":"\u90E8\u5206\u68C0\u67E5\u9879\u672A\u901A\u8FC7")}catch(a){re(a.message||"\u68C0\u67E5\u5931\u8D25")}finally{ie(!1)}},Ae=async()=>{try{let a=await $e(`${U}/setup/diagnose`),d=JSON.stringify(a,null,2);try{await navigator.clipboard.writeText(d)}catch{let w=document.createElement("textarea");w.value=d,w.style.position="fixed",w.style.opacity="0",document.body.appendChild(w),w.select(),document.execCommand("copy"),w.remove()}re("\u8BCA\u65AD\u4FE1\u606F\u5DF2\u590D\u5236")}catch(a){re(a.message||"\u590D\u5236\u5931\u8D25")}},Tt=async()=>{A(!0);try{let[a,d,w]=await Promise.all([$e(`${U}/dsh/models?force=1`),$e(`${U}/transcribe/settings`).catch(()=>null),$e(`${U}/translate/settings`).catch(()=>null)]);C({defaultSelection:a?.defaultSelection||null,providers:Array.isArray(a?.providers)?a.providers:[]}),d?.runtime&&ht(d.runtime),d?.asrChannel&&$(d.asrChannel),w&&we(w),re("\u5DF2\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868")}catch(a){G(a.message||"\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{A(!1)}},Sn=async()=>{Ve(!0),be("");try{let a=await Oe(`${U}/translate/models`,"POST",{base:ze,key:y.trim()||void 0}),d=Array.isArray(a?.models)?a.models:[];ge(d),be(d.length?`\u5DF2\u53D1\u73B0 ${d.length} \u4E2A\u6A21\u578B`:"\u8BE5\u5730\u5740\u672A\u8FD4\u56DE\u6A21\u578B\u5217\u8868\uFF0C\u53EF\u624B\u52A8\u8F93\u5165")}catch(a){be(a.message||"\u83B7\u53D6\u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{Ve(!1)}},Q=async(a,d=!0)=>{_n(!0),G("");try{let w=await Oe(`${U}/models/dir`,"POST",{dir:a,move:d});ft(w.storage||null),jt(w.models||[]),Zt(w.storage?.dir||"");let le=(w.moved||[]).length;re(le?`\u5DF2\u8FC1\u79FB ${le} \u4E2A\u6A21\u578B`:"\u6A21\u578B\u76EE\u5F55\u5DF2\u66F4\u65B0")}catch(w){G(w.message)}finally{_n(!1)}},Cn=async a=>{Vt(`model:${a}`),G("");try{let d=await Oe(`${U}/models/remove`,"POST",{name:a});ft(d||null),jt(d.models||[]),re(`\u5DF2\u5220\u9664 ${a}`)}catch(d){G(d.message)}finally{Vt("")}},Ze=async a=>{G("");try{let d=await Oe(`${U}/import/settings`,"PUT",{mode:a});go(w=>({...w,mode:d.mode})),re("\u5BFC\u5165\u65B9\u5F0F\u5DF2\u4FDD\u5B58")}catch(d){G(d.message)}},_t=async()=>{if(ot.orphans&&window.confirm(`\u6E05\u7406 ${ot.orphans} \u4E2A\u672A\u5F15\u7528\u7684\u5BFC\u5165\u526F\u672C\uFF1F\u4E0D\u4F1A\u5F71\u54CD\u6E90\u6587\u4EF6\u3002`)){Vt("imports");try{let a=await Oe(`${U}/imports/orphans`,"DELETE",{});go(d=>({...d,orphans:0,orphanBytes:0})),re(`\u5DF2\u6E05\u7406 ${a.removed||0} \u4E2A\u526F\u672C`)}catch(a){G(a.message)}finally{Vt("")}}},Dt=async()=>{Jo(!0);try{kn(await $e(`${U}/update?force=1`))}catch{re("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}finally{Jo(!1)}},Ro=()=>{let a=!dt;Fo(a),Oe(`${U}/ui-settings`,"PUT",{advancedOpen:a}).catch(()=>{})},Kt=Bt.length?Bt:[{name:hn.asrModel||"moss-transcribe-diarize",kind:"asr",ready:!!Ee?.modelReady},{name:hn.translateModel||"hy-mt3-1.8b-4bit",kind:"translate",ready:!!he?.localReady}],en=a=>a.kind||(/asr|sensevoice|sherpa|moss/i.test(a.name)?"asr":/^hy-mt/i.test(a.name)?"translate":""),Mn=Kt.filter(a=>en(a)==="asr"&&a.ready!==!1),Co=Kt.filter(a=>en(a)==="translate"&&a.ready!==!1),Et=(a,d)=>{if(!d||a.some(le=>le.name===d))return a;let w=Kt.find(le=>le.name===d);return[{name:d,ready:w?w.ready!==!1:!1,kind:w?.kind||"",missing:!0},...a]},ct=Et(Mn.length?Mn:Kt,Gt),no=Et(Co.length?Co:Kt,Vo),et=!!(Ee?.installed&&Ee?.modelReady),Ne=!!he?.localReady,tn=c==="local"&&!et||b==="local"&&!Ne,Wt=!!(he?.hasApiKey||Ee?.api?.hasKey),$t=Array.isArray(Ee?.asrChannels)?Ee.asrChannels:[],ao=Ee?.activeAsrChannel||null,on=!!(Ee?.api?.hasKey||ao),nn=he?.dshDefaultLabel||(P.defaultSelection?`${P.defaultSelection.provider} / ${P.defaultSelection.model}`:""),Tn=!z||P.providers.some(a=>a.models?.some(d=>d.value===z)),zt=!!(gn&&te?.version&&te.version!==gn),We=!!(xt||te?.job?.status==="running");return o.default.createElement("div",{className:"podwave-root podwave-settings-host","data-pw-theme":r,style:{height:"auto",overflow:"visible"}},o.default.createElement("style",null,jn),o.default.createElement("div",{className:"podwave-settings"},o.default.createElement("header",{className:"settings-head"},o.default.createElement("h1",null,"\u64AD\u5BA2"),o.default.createElement("p",null,"\u6240\u6709\u4FEE\u6539\u81EA\u52A8\u4FDD\u5B58\uFF0C\u7ACB\u5373\u751F\u6548\u3002")),zt?o.default.createElement("div",{className:"settings-stale"},"\u63D2\u4EF6\u5DF2\u66F4\u65B0\u5230 v",gn,"\uFF0C\u5F53\u524D\u8FD0\u884C\u7684\u540E\u53F0\u4ECD\u662F v",te.version,"\u3002",o.default.createElement("strong",null,"\u91CD\u542F DSH")," \u540E\u6240\u6709\u65B0\u4F18\u5316\u5C06\u5B8C\u5168\u751F\u6548\u3002"):null,$n?o.default.createElement("div",{className:"banner error",onClick:()=>G("")},$n):null,Xo?o.default.createElement("div",{className:"settings-message"},Xo):null,o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5916\u89C2\u6A21\u5F0F"),o.default.createElement("p",{className:"settings-hint"},"\u5207\u6362\u6D45\u8272\u3001\u6DF1\u8272\u6216\u81EA\u52A8\u8DDF\u968F\u7CFB\u7EDF\u5916\u89C2\uFF0C\u4E3B\u754C\u9762\u4E0E\u8BBE\u7F6E\u9875\u5B9E\u65F6\u540C\u6B65\u3002"),o.default.createElement("div",{className:"theme-cards",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},o.default.createElement("button",{type:"button",className:`theme-card ${i==="light"?"is-active":""}`,"aria-pressed":i==="light",onClick:()=>{p("light"),re("\u5DF2\u5207\u6362\u5230\u6D45\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-l"}),o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"}),o.default.createElement("div",{className:"sw-bar is-c"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6D45\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u62C9\u4E1D\u6696\u7070\u9762\u677F\uFF0C\u65E5\u95F4\u9AD8\u6E05\u6670"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="dark"?"is-active":""}`,"aria-pressed":i==="dark",onClick:()=>{p("dark"),re("\u5DF2\u5207\u6362\u5230\u6DF1\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-dark-l"}),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}),o.default.createElement("div",{className:"sw-bar is-c-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6DF1\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u9633\u6781\u77F3\u58A8\u6697\u9762\uFF0C\u591C\u95F4\u4F4E\u7729\u5149"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="system"?"is-active":""}`,"aria-pressed":i==="system",onClick:()=>{p("system"),re("\u5DF2\u5207\u6362\u4E3A\u8DDF\u968F\u7CFB\u7EDF")}},o.default.createElement("div",{className:"theme-swatch sw-sys","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"})),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u8DDF\u968F\u7CFB\u7EDF"),o.default.createElement("span",null,"\u5F53\u524D\u7CFB\u7EDF\u4E3A",s==="dark"?"\u6DF1\u8272":"\u6D45\u8272"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u4F7F\u7528\u65B9\u5F0F\uFF08\u4E00\u952E\u914D\u7F6E\uFF09"),o.default.createElement("p",{className:"settings-hint"},"\u9009\u4E00\u79CD\u6700\u987A\u624B\u7684\u65B9\u5F0F\uFF0C\u8F6C\u5199\u548C\u7FFB\u8BD1\u4F1A\u81EA\u52A8\u914D\u5408\u597D\u3002"),o.default.createElement("div",{className:"preset-grid"},nr.map(a=>{let d=eo===a.id;return o.default.createElement("button",{key:a.id,type:"button",className:`preset-card ${d?"is-active":""}`,disabled:!!R,onClick:()=>ua(a.id)},o.default.createElement("div",{className:"preset-head"},o.default.createElement("span",{className:"preset-title"},a.title),o.default.createElement("span",{className:`preset-tag ${d?"is-active":""}`},d?"\u5F53\u524D":a.tag)),o.default.createElement("p",{className:"preset-desc"},a.desc))})),o.default.createElement("div",{className:"preset-summary"},o.default.createElement("span",null,"\u8F6C\u5199\uFF1A",c==="local"?et?`\u672C\u5730 ${Ee?.modelName||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u6A21\u578B\u672A\u5C31\u7EEA":on?`${ao?.label||"DSH \u4E91\u7AEF\u8BC6\u522B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672A\u68C0\u6D4B\u5230 DSH \u8BED\u97F3\u901A\u9053"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u7FFB\u8BD1\uFF1A",b==="dsh"?he?.dshReady?`DSH\uFF08${he.dshLabel}\uFF09`:"DSH \u6A21\u578B\uFF08\u5F85\u9009\u62E9\uFF09":b==="local"?Ne?`\u672C\u5730 ${he?.localModel||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u7FFB\u8BD1\u672A\u5C31\u7EEA":`\u81EA\u5B9A\u4E49 API\uFF08${H}\uFF09`)),tn?o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{className:"settings-btn",disabled:We,onClick:()=>Qo("local")},We?"\u6B63\u5728\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B\u2026":"\u4E00\u952E\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B"),We?o.default.createElement("button",{className:"settings-btn ghost",onClick:Wn},"\u53D6\u6D88"):o.default.createElement("span",{className:"settings-status"},Ht?.totalBytes?`\u7EA6\u9700\u4E0B\u8F7D ${Lt(Ht.totalBytes)}`:"\u5B89\u88C5 Python \u8FD0\u884C\u73AF\u5883\u4E0E\u63A8\u8350\u672C\u5730\u6A21\u578B")):null,te?.job&&(We||te.job.error)?o.default.createElement("div",{className:"setup-job"},o.default.createElement("div",{className:"setup-job-line"},o.default.createElement("span",null,te.job.stage||te.job.status),o.default.createElement("span",null,te.job.progress||0,"% \xB7 ",Lt(te.job.bytes)," / ",Lt(te.job.expected))),o.default.createElement("div",{className:"setup-progress"},o.default.createElement("span",{style:{width:`${te.job.progress||0}%`}})),te.job.error?o.default.createElement("p",{className:"settings-empty"},"\u5931\u8D25\uFF1A",te.job.error):null):null,o.default.createElement("div",{className:"settings-fields",style:{marginTop:14}},o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u8F6C\u5199\u6A21\u578B"),c==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:Gt,onChange:a=>Go({asrModel:a.target.value})},ct.map(a=>o.default.createElement("option",{key:a.name,value:a.name},a.name,a.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},et?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:h,onChange:a=>{let d=a.target.value;$(d),to({asrChannel:d},"\u8F6C\u5199\u901A\u9053\u5DF2\u5207\u6362")}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u590D\u7528 DSH \u5DF2\u63A5\u901A\u9053",ao?`\uFF08${ao.label}\uFF09`:"\uFF08\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u901A\u9053\uFF09"),$t.map(a=>o.default.createElement("option",{key:a.id,value:a.id},a.label))),o.default.createElement("span",{className:"settings-status"},on?"\u5DF2\u5C31\u7EEA":"\u9700\u5728 DSH \u767B\u5F55\u6216\u914D Key"))),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u6A21\u578B"),b==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:Vo,onChange:a=>Go({translateModel:a.target.value})},no.map(a=>o.default.createElement("option",{key:a.name,value:a.name},a.name,a.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},Ne?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):b==="api"?o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"settings-status",style:{flex:1}},"\u81EA\u5B9A\u4E49\u7F51\u5173\uFF08",H,"\uFF09"),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>{dt||Ro()}},"\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:z,onChange:a=>{let d=a.target.value;L(d),kt({provider:"dsh",dshRoute:d},d?"\u5DF2\u56FA\u5B9A DSH \u7FFB\u8BD1\u6A21\u578B":"\u5DF2\u8BBE\u4E3A\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B")}},o.default.createElement("option",{value:""},"\u8DDF\u968F DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B",nn?`\uFF08${nn}\uFF09`:""),!Tn&&z?o.default.createElement("option",{value:z},z,"\uFF08\u5DF2\u4FDD\u5B58\uFF09"):null,P.providers.map(a=>o.default.createElement("optgroup",{key:a.id,label:a.name},a.models.map(d=>o.default.createElement("option",{key:d.value,value:d.value},d.name!==d.id?`${d.name} (${d.id})`:d.id))))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",disabled:x,onClick:Tt},x?"\u540C\u6B65\u4E2D\u2026":"\u5237\u65B0\u6A21\u578B"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B57\u5E55\u4E0E\u7FFB\u8BD1"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u76EE\u6807\u8BED\u8A00"),o.default.createElement("select",{value:K,onChange:a=>{let d=a.target.value==="en"?"en":"zh";X(d),kt({target:d},"\u76EE\u6807\u8BED\u8A00\u5DF2\u66F4\u65B0"),Yo({translateTarget:d})}},o.default.createElement("option",{value:"zh"},"\u4E2D\u6587\uFF08\u5916\u8BED\u81EA\u52A8\u8BD1\u6210\u4E2D\u6587\uFF09"),o.default.createElement("option",{value:"en"},"English\uFF08\u4E2D\u6587\u81EA\u52A8\u8BD1\u6210\u82F1\u6587\uFF09"))),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ae,onChange:a=>{let d=a.target.checked;_(d),kt({autoAfterTranscribe:d})}}),o.default.createElement("span",null,"\u5916\u8BED\u64AD\u5BA2\u8F6C\u5199\u5B8C\u81EA\u52A8\u7FFB\u8BD1\uFF08\u4E2D\u6587\u64AD\u5BA2\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4E0D\u7528\u518D\u624B\u52A8\u70B9\u7FFB\u8BD1\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Le,onChange:a=>{let d=a.target.checked;fe(d),Yo({autoShowTranslation:d},"\u5DF2\u81EA\u52A8\u4FDD\u5B58")}}),o.default.createElement("span",null,"\u6253\u5F00\u5DF2\u6709\u8BD1\u6587\u7684\u5355\u96C6\u65F6\u9ED8\u8BA4\u5C55\u793A\u53CC\u8BED\u5B57\u5E55")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Te,onChange:a=>{let d=a.target.checked;Ie(d),to({realtime:d})}}),o.default.createElement("span",null,"\u8FB9\u64AD\u8FB9\u51FA\u5B57\u5E55\uFF08\u4E91\u7AEF\u8F6C\u5199\u6A21\u5F0F\u4E0B\uFF0C\u64AD\u653E\u65F6\u6309\u8FDB\u5EA6\u6EDA\u52A8\u8BC6\u522B\uFF09")))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B9E\u65F6\u5B57\u5E55\uFF08\u542C\u7535\u8111\u58F0\u97F3\uFF09"),o.default.createElement("p",{className:"settings-hint"},Ke?"macOS 14.2+ \u76F4\u63A5\u76D1\u542C\u7CFB\u7EDF\u58F0\u97F3\uFF0C\u65E0\u9700\u865A\u62DF\u58F0\u5361\u3002\u5B57\u5E55\u6846\u53EF\u76F4\u63A5\u62D6\u8FB9\u7F18\u6216\u53F3\u4E0B\u89D2\u6539\u5927\u5C0F\uFF08\u53CC\u51FB\u53F3\u4E0B\u89D2\u6062\u590D\u81EA\u52A8\u9AD8\u5EA6\uFF09\uFF0C\u60AC\u505C\u70B9 \u2699 \u53EF\u968F\u65F6\u5207\u663E\u793A\u5185\u5BB9\u3002":"\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891\u3001\u76F4\u64AD\u6216\u4F1A\u8BAE\uFF0C\u9700\u8981\u914D\u5408\u865A\u62DF\u58F0\u5361\uFF08\u53EF\u5728\u4E0B\u65B9\u9AD8\u7EA7\u8BBE\u7F6E\u4E2D\u9009\u8BBE\u5907\uFF09\u3002"),o.default.createElement("div",{className:"preset-summary",style:{marginBottom:12,alignItems:"center"}},o.default.createElement("span",null,"\u91C7\u96C6\uFF1A",Ke?"\u7CFB\u7EDF\u97F3\u9891\u76F4\u91C7\uFF08\u5DF2\u652F\u6301\uFF09":"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u77AC\u65F6\u6EDA\u5B57\u8349\u7A3F\uFF1A",ee?"\u5DF2\u542F\u7528\uFF08\u672C\u5730 SenseVoice\uFF09":"\u672A\u5B89\u88C5 SenseVoice\uFF0C\u4F7F\u7528\u4E91\u7AEF\u76F4\u51FA"),Ke?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>Oe(`${U}/live/open-privacy`,"POST",{}).catch(()=>{}),title:"\u524D\u5F80 macOS \u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u5F55\u5C4F\u4E0E\u7CFB\u7EDF\u5F55\u97F3"},"\u6253\u5F00\u7CFB\u7EDF\u5F55\u97F3\u6743\u9650\u8BBE\u7F6E"):null),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u663E\u793A\u5185\u5BB9"),o.default.createElement("select",{value:Qe,onChange:a=>{let d=a.target.value;Je(d),zo({displayMode:d},"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F\u5DF2\u66F4\u65B0")}},o.default.createElement("option",{value:"bilingual"},"\u539F\u6587 + \u8BD1\u6587\uFF08\u53CC\u8BED\uFF09"),o.default.createElement("option",{value:"original"},"\u4EC5\u663E\u793A\u539F\u6587\uFF08\u66F4\u5FEB\uFF0C\u4E0D\u8C03\u7528\u7FFB\u8BD1\uFF09"),o.default.createElement("option",{value:"translation"},"\u4EC5\u663E\u793A\u8BD1\u6587\uFF08\u65E0\u8BD1\u6587\u65F6\u5E73\u6ED1\u663E\u793A\u539F\u6587\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E95\u677F\u4E0D\u900F\u660E\u5EA6"),o.default.createElement("input",{type:"range",min:"15",max:"100",step:"1",value:Math.round(W*100),onChange:a=>oo({opacity:Number(a.target.value)/100})}),o.default.createElement("span",{className:"settings-status"},Math.round(W*100),"%")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u539F\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:I,onChange:a=>oo({fontSize:Number(a.target.value)})}),o.default.createElement("span",{className:"settings-status"},I,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u8BD1\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"10",max:"42",step:"1",value:Oo,onChange:a=>oo({translationFontSize:Number(a.target.value)})}),o.default.createElement("span",{className:"settings-status"},Oo,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7A97\u53E3\u5BBD\u5EA6"),o.default.createElement("input",{type:"range",min:"380",max:"1200",step:"10",value:It,onChange:a=>oo({width:Number(a.target.value)})}),o.default.createElement("span",{className:"settings-status"},It,"px")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ue,onChange:a=>{let d=a.target.checked;xe(d),zo({saveOnStop:d})}}),o.default.createElement("span",null,"\u505C\u6B62\u5B9E\u65F6\u5B57\u5E55\u65F6\u81EA\u52A8\u4FDD\u5B58\u8BB0\u5F55\uFF08\u53EF\u5728\u64AD\u5BA2\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u56DE\u770B\u4E0E\u5BFC\u51FA\uFF09")))),o.default.createElement("section",{className:`settings-card collapsible ${dt?"is-open":""}`},o.default.createElement("button",{type:"button",className:"card-head",onClick:Ro,"aria-expanded":dt,title:dt?"\u6536\u8D77\u9AD8\u7EA7\u8BBE\u7F6E":"\u5C55\u5F00\u9AD8\u7EA7\u8BBE\u7F6E"},o.default.createElement("h2",null,"\u9AD8\u7EA7\u8BBE\u7F6E"),o.default.createElement("span",{className:"card-badge"},"\u6A21\u578B \xB7 \u7F51\u5173 \xB7 \u70ED\u8BCD \xB7 \u8BBE\u5907 \xB7 \u8BCA\u65AD"),o.default.createElement("span",{className:"card-caret","aria-hidden":"true"},"\u25BE")),dt?o.default.createElement("div",{className:"advanced-body"},o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u7FFB\u8BD1\u5F15\u64CE\u4E0E\u81EA\u5B9A\u4E49\u7F51\u5173"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u5F15\u64CE"),o.default.createElement("select",{value:b,onChange:a=>kt({provider:a.target.value})},o.default.createElement("option",{value:"dsh"},"DSH \u5F53\u524D\u6A21\u578B"),o.default.createElement("option",{value:"local"},"\u672C\u5730\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("option",{value:"api"},"\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9 API"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"API \u5730\u5740"),o.default.createElement("input",{value:ze,onChange:a=>He(a.target.value),onBlur:()=>zn(ze,H),placeholder:"https://api.deepseek.com",spellCheck:!1})),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u5BF9\u8BDD\u6A21\u578B"),B||!Z.length?o.default.createElement("input",{value:H,onChange:a=>J(a.target.value),onBlur:()=>zn(ze,H),placeholder:"deepseek-chat",spellCheck:!1}):o.default.createElement("select",{value:(Z.includes(H),H),onChange:a=>{let d=a.target.value;J(d),zn(ze,d)}},!Z.includes(H)&&H?o.default.createElement("option",{value:H},H,"\uFF08\u5F53\u524D\u5DF2\u4FDD\u5B58\uFF09"):null,Z.map(a=>o.default.createElement("option",{key:a,value:a},a))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:Sn,disabled:oe},oe?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u5217\u8868"),Z.length?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>gt(a=>!a)},B?"\u9009\u5217\u8868":"\u624B\u586B"):null),me?o.default.createElement("p",{className:"settings-status"},me):null,o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u81EA\u5B9A\u4E49 API Key"),o.default.createElement("input",{type:"password",value:y,onChange:a=>F(a.target.value),onBlur:Nt,onKeyDown:a=>{a.key==="Enter"&&(a.preventDefault(),Nt())},placeholder:Wt?`\u5DF2\u4FDD\u5B58 ${he?.apiKeyMasked||"sk-****"}\uFF08\u53EF\u9009\uFF0C\u4EC5\u81EA\u5B9A\u4E49\u7F51\u5173\u7528\uFF09`:"sk-...\uFF08\u53EF\u9009\uFF0C\u4EC5\u4E0D\u4F7F\u7528 DSH \u901A\u9053\u65F6\u586B\u5199\uFF09",spellCheck:!1}),y.trim()?o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:pt==="key",onClick:Nt},pt==="key"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"):o.default.createElement("span",{className:"settings-status"},Wt?"\u5DF2\u914D\u7F6E":"\u672A\u586B\u5199")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u8F6C\u5199\u7EC6\u8282"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E13\u6709\u70ED\u8BCD"),o.default.createElement("input",{value:Uo,onChange:a=>Ot(a.target.value),onBlur:Zo,onKeyDown:a=>{a.key==="Enter"&&(a.preventDefault(),Zo())},placeholder:"\u7A7A\u683C\u5206\u9694\uFF0C\u4F8B\u5982\uFF1ADeepSeek \u64AD\u5BA2 \u7845\u8C37"})),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u5206\u5757\uFF08\u5206\uFF09"),o.default.createElement("input",{type:"number",min:"1",max:"60",value:Ho,onChange:a=>uo(a.target.value),onBlur:()=>to({chunkMinutes:Math.min(60,Math.max(1,Number(Ho)||15))})}),o.default.createElement("span",{className:"settings-status"},"\u4EC5\u672C\u5730\u6A21\u578B\u751F\u6548")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:vo,onChange:a=>{let d=a.target.checked;mo(d),to({diarize:d})}}),o.default.createElement("span",null,"\u81EA\u52A8\u8BC6\u522B\u8BF4\u8BDD\u4EBA\uFF08MOSS \u81EA\u5E26\uFF1B\u5176\u5B83\u5F15\u64CE\u9700\u672C\u5730\u58F0\u7EB9\u6A21\u578B\uFF09")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u672C\u5730\u6A21\u578B\u4E0E\u5B58\u50A8\u4F4D\u7F6E"),Ee?.modelProblem?o.default.createElement("p",{className:"settings-stale"},Ee.modelProblem):null,o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u8F6C\u5199\u6A21\u578B"),o.default.createElement("select",{value:Gt,onChange:a=>{let d=a.target.value;Ut(d),Go({asrModel:d})}},ct.map(a=>o.default.createElement("option",{key:a.name,value:a.name},a.name,a.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":a.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09")))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u7FFB\u8BD1\u6A21\u578B"),o.default.createElement("select",{value:Vo,onChange:a=>{let d=a.target.value;Re(d),Go({translateModel:d})}},no.map(a=>o.default.createElement("option",{key:a.name,value:a.name},a.name,a.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":a.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09"))))),Se?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"model-path",style:{marginTop:10}},o.default.createElement("code",{className:"model-path-text",title:Se.dir},Se.dir),o.default.createElement("span",{className:"model-path-size"},ds(Se)," \xB7 \u5171 ",Lt(Se.totalBytes))),o.default.createElement("p",{className:"settings-hint"},is(Se)),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u66F4\u6539\u5B58\u653E\u4F4D\u7F6E"),o.default.createElement("input",{value:Mt,onChange:a=>Zt(a.target.value),placeholder:"~/Models/podwave",spellCheck:!1}),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:Ft||Mt.trim()===Se.dir,onClick:()=>Q(Mt,!0)},Ft?"\u8FC1\u79FB\u4E2D\u2026":"\u8FC1\u79FB"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>Oe(`${U}/models/open`,"POST",{}).catch(()=>{})},"\u6253\u5F00\u6A21\u578B\u6587\u4EF6\u5939"),Se.projectDir&&Se.dir!==Se.projectDir?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:Ft,onClick:()=>Q(Se.projectDir,!0)},ls(Se)):null,Se.custom?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:Ft,onClick:()=>Q("",!0)},"\u6062\u590D\u9ED8\u8BA4\u4F4D\u7F6E"):null),Bt.length?o.default.createElement("ul",{className:"model-list"},Bt.map(a=>o.default.createElement("li",{key:a.name,className:"model-row"},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},a.name),o.default.createElement("span",{className:"model-meta"},a.kindLabel," \xB7 ",Lt(a.bytes),a.inUse?" \xB7 \u4F7F\u7528\u4E2D":"",a.ready?"":" \xB7 \u672A\u5C31\u7EEA")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:a.inUse||pt===`model:${a.name}`,onClick:()=>Cn(a.name)},pt===`model:${a.name}`?"\u5220\u9664\u4E2D\u2026":"\u5220\u9664")))):null):null,o.default.createElement("div",{className:"model-row",style:{marginTop:12,borderTop:"1px solid var(--line-soft)",paddingTop:12}},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},"\u5C0F\u5B87\u5B99\u79BB\u7EBF\u97F3\u9891\u7F13\u5B58"),o.default.createElement("span",{className:"model-meta"},"\u5171 ",bo.files," \u4E2A\u97F3\u9891 \xB7 ",Lt(bo.bytes),"\uFF08\u6E05\u7406\u540E\u4E0D\u5F71\u54CD\u5DF2\u751F\u6210\u7684\u5B57\u5E55\u4E0E\u8BD1\u6587\uFF09")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:!bo.bytes||yo,onClick:async()=>{Xe(!0),G("");try{let a=await fetch(`${U}/xyz/cache`,{method:"DELETE"}),d=await a.json().catch(()=>({}));if(!a.ok)throw new Error(d.error||"\u6E05\u7406\u5931\u8D25");xo({files:Number(d.files)||0,bytes:Number(d.bytes)||0}),re(`\u5DF2\u6E05\u7406 ${d.removedFiles||0} \u4E2A\u7F13\u5B58\u97F3\u9891\uFF0C\u91CA\u653E ${Lt(d.freedBytes||0)}`)}catch(a){G(a.message)}finally{Xe(!1)}}},yo?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u97F3\u9891\u7F13\u5B58"))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5B9E\u65F6\u5B57\u5E55\u97F3\u9891\u6E90"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u91C7\u96C6\u65B9\u5F0F"),o.default.createElement("select",{value:lt,onChange:a=>{let d=a.target.value;ye(d),zo({source:d})}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\uFF08\u4F18\u5148\u7CFB\u7EDF\u97F3\u9891\uFF09"),o.default.createElement("option",{value:"tap"},"\u4EC5\u7CFB\u7EDF\u97F3\u9891\uFF08macOS 14.2+\uFF09"),o.default.createElement("option",{value:"browser"},"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE\uFF08BlackHole / VB-Cable\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u865A\u62DF\u58F0\u5361\u8BBE\u5907"),o.default.createElement("select",{value:De,onChange:a=>{let d=a.target.value,w=f.find(le=>le.deviceId===d)?.label||"";ne(d),zo({deviceId:d,deviceLabel:w})}},o.default.createElement("option",{value:""},"\u81EA\u52A8\u9009\u62E9\uFF08\u4F18\u5148\u865A\u62DF\u58F0\u5361\uFF09"),f.map((a,d)=>o.default.createElement("option",{key:a.deviceId||d,value:a.deviceId},a.label||`\u97F3\u9891\u8F93\u5165 ${d+1}`))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:va},"\u68C0\u6D4B\u8BBE\u5907")),Bo?o.default.createElement("p",{className:"settings-status"},Bo):null)),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u73AF\u5883\u68C0\u67E5\u4E0E\u4F9D\u8D56\u5B89\u88C5"),te?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"setup-platform"},te.platform?.osLabel," \xB7 ",te.platform?.arch," \xB7 ",te.platform?.memoryGB,"GB \u5185\u5B58 \xB7 ",te.platform?.gpu," \xB7 \u63A8\u8350\uFF1A",te.engine?.label),o.default.createElement("ul",{className:"setup-components"},(te.components||[]).map(a=>o.default.createElement("li",{key:a.id,className:a.ready?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},a.label),o.default.createElement("span",{className:"setup-component-detail"},a.detail),!a.ready&&a.bytes?o.default.createElement("span",{className:"setup-component-size"},Lt(a.bytes)):null))),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E0B\u8F7D\u7EBF\u8DEF"),o.default.createElement("select",{value:Ye,onChange:a=>yn(a.target.value)},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u6D4B\u901F"),o.default.createElement("option",{value:"intl"},"\u56FD\u9645\uFF08Hugging Face / GitHub\uFF09"),o.default.createElement("option",{value:"cn"},"\u56FD\u5185\u955C\u50CF\uFF08hf-mirror / ModelScope\uFF09")))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn",disabled:We,onClick:()=>Qo("local")},We?"\u5B89\u88C5\u4E2D\u2026":"\u5B89\u88C5/\u8865\u9F50\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:qo,onClick:So},qo?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u5B89\u88C5"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:Ae},"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F")),No?o.default.createElement("ul",{className:"setup-components",style:{marginTop:10}},No.checks.map(a=>o.default.createElement("li",{key:a.id,className:a.ok?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},a.label),o.default.createElement("span",{className:"setup-component-detail"},a.detail)))):null):o.default.createElement("p",{className:"settings-empty"},"\u6B63\u5728\u626B\u63CF\u672C\u673A\u73AF\u5883\u2026")),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5BFC\u5165\u7B56\u7565\u4E0E\u5B57\u5E55\u8BB0\u5F55"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:ot.mode==="copy",onChange:()=>Ze("copy")}),o.default.createElement("span",null,"\u62D6\u5165\u97F3\u9891\u65F6\u590D\u5236\u5230 ~/.podwave/imports/\uFF08\u5220\u6E90\u6587\u4EF6\u4E5F\u4E0D\u5F71\u54CD\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:ot.mode==="reference",onChange:()=>Ze("reference")}),o.default.createElement("span",null,"\u539F\u5730\u5F15\u7528\uFF08\u4E0D\u590D\u5236\u6587\u4EF6\uFF09"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:_t,disabled:pt==="imports"||!ot.orphans},ot.orphans?`\u6E05\u7406 ${ot.orphans} \u4E2A\u5BFC\u5165\u526F\u672C\uFF08${(ot.orphanBytes/1048576).toFixed(1)} MB\uFF09`:"\u65E0\u672A\u5F15\u7528\u526F\u672C"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>Oe(`${U}/history/open`,"POST",{}).catch(()=>{}),disabled:!Ko},"\u6253\u5F00\u5B57\u5E55\u6587\u4EF6\u5939\uFF08",fo.length," \u96C6 \xB7 ",Lt(bn),"\uFF09"),Wo>0?o.default.createElement("span",{className:"settings-status"},"\u542B ",Wo," \u6761\u5B9E\u65F6\u5B57\u5E55"):null),fo.length>0?o.default.createElement("ul",{className:"history-list",style:{marginTop:10}},fo.slice(0,8).map(a=>o.default.createElement("li",{key:a.id,className:"history-row"},o.default.createElement("div",{className:"history-main"},o.default.createElement("span",{className:"history-title"},a.title),o.default.createElement("span",{className:"history-meta"},a.duration?`${rs(a.duration)} \xB7 `:"",a.lines," \u884C",a.translations?.length?` \xB7 \u5DF2\u8BD1 ${a.translations.join("/")}`:"")),o.default.createElement("span",{className:"history-date"},ss(a.completedAt))))):null),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u754C\u9762\u4E0E\u7248\u672C"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Kn.showSidebarPanel,onChange:a=>{let d=a.target.checked;_o({showSidebarPanel:d}),Yo({showSidebarPanel:d},"\u754C\u9762\u8BBE\u7F6E\u5DF2\u66F4\u65B0")}}),o.default.createElement("span",null,"\u5728 DSH \u4FA7\u8FB9\u680F\u663E\u793A\u300C\u64AD\u5BA2\u300D\u5165\u53E3"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:Dt,disabled:Qt},Qt?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u66F4\u65B0"),o.default.createElement("span",{className:"settings-status"},"\u5F53\u524D v",nt?.current||gn,nt?.updateAvailable&&nt?.latest?` \xB7 \u65B0\u7248\u672C v${nt.latest} \u53EF\u7528`:nt?.latest?" \xB7 \u5DF2\u662F\u6700\u65B0":"")))):null)))}function ar({size:r=16}){return Ct.default.createElement("svg",{width:r,height:r,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true"},Ct.default.createElement("rect",{x:"1.5",y:"6",width:"1.8",height:"4",rx:"0.9",fill:"currentColor",opacity:"0.5"}),Ct.default.createElement("rect",{x:"4.4",y:"3.6",width:"1.8",height:"8.8",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Ct.default.createElement("rect",{x:"7.3",y:"1.6",width:"1.8",height:"12.8",rx:"0.9",fill:"currentColor"}),Ct.default.createElement("rect",{x:"10.2",y:"4.4",width:"1.8",height:"7.2",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Ct.default.createElement("rect",{x:"13.1",y:"6.6",width:"1.8",height:"2.8",rx:"0.9",fill:"currentColor",opacity:"0.5"}))}function ps(){let r=Ra();return Ct.default.createElement("div",{className:"podwave-root","data-pw-theme":r},Ct.default.createElement("style",null,jn),Ct.default.createElement(pa,null))}function cs(r){r.slots.inject("main",()=>r.slots.register({name:"main",key:"podwave"},ps)),r.slots.inject("settings.section",()=>r.slots.register({name:"settings.section",id:"podwave",order:40,label:()=>"\u64AD\u5BA2"},ca));let i=null,s=!0,p=!1,c=!1,m="podwave-hide-nav",h=b=>{if(typeof document>"u")return;let M=document.getElementById(m);b&&!M?(M=document.createElement("style"),M.id=m,M.textContent='button[aria-label="\u64AD\u5BA2"]{display:none!important}',document.head.appendChild(M)):!b&&M&&M.remove()};r.slots.inject("sidebar.panellist",()=>{if(p=!0,!(!s||i))return i=r.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},ar),c=!0,()=>{i=null,c=!1}});let $=b=>{if(h(!b),s=b,b&&p&&!i)i=r.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},ar),c=!0;else if(!b&&i){let M=i;i=null;try{typeof M?.dispose=="function"?M.dispose():typeof M=="function"?M():typeof M?.dispose>"u"&&typeof M?.unregister=="function"&&M.unregister()}catch{}}};fetch("/podwave/api/ui-settings").then(b=>b.ok?b.json():null).then(b=>$(b?.showSidebarPanel!==!1)).catch(()=>$(!0)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("podwave:ui-settings",b=>{$(b?.detail?.showSidebarPanel!==!1)})}var us=["slots"];

return module.exports}})
