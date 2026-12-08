window.__ModuleLoader__.load({id:"dsh-podwave",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Zs=Object.create;var vr=Object.defineProperty;var Qs=Object.getOwnPropertyDescriptor;var Rs=Object.getOwnPropertyNames;var ei=Object.getPrototypeOf,ti=Object.prototype.hasOwnProperty;var oi=(r,i)=>{for(var n in i)vr(r,n,{get:i[n],enumerable:!0})},Bn=(r,i,n,p)=>{if(i&&typeof i=="object"||typeof i=="function")for(let u of Rs(i))!ti.call(r,u)&&u!==n&&vr(r,u,{get:()=>i[u],enumerable:!(p=Qs(i,u))||p.enumerable});return r};var ut=(r,i,n)=>(n=r!=null?Zs(ei(r)):{},Bn(i||!r||!r.__esModule?vr(n,"default",{value:r,enumerable:!0}):n,r)),ai=r=>Bn(vr({},"__esModule",{value:!0}),r);var Di={};oi(Di,{apply:()=>Mi,inject:()=>Ti});module.exports=ai(Di);var Ut=ut(require("react"),1);var mr=`/* Podwave \xB7 Direction 1: \u58F0\u97F3\u5DE5\u4F5C\u53F0\uFF08Studio Deck\uFF09\u5168\u91CF\u8BBE\u8BA1\u7CFB\u7EDF */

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
  --tag-coral: #F05E3D;
  --tag-coral-soft: rgba(240, 94, 61, 0.16);
  --tag-amber: #E5A93B;
  --tag-amber-soft: rgba(229, 169, 59, 0.16);
  --tag-emerald: #4DC484;
  --tag-emerald-soft: rgba(77, 196, 132, 0.16);
  --tag-teal: #57BDD4;
  --tag-teal-soft: rgba(87, 189, 212, 0.16);
  --tag-blue: #5B8FF9;
  --tag-blue-soft: rgba(91, 143, 249, 0.16);
  --tag-purple: #A77BF3;
  --tag-purple-soft: rgba(167, 123, 243, 0.16);
  --tag-pink: #E6689E;
  --tag-pink-soft: rgba(230, 104, 158, 0.16);
  --tag-slate: #94A3B8;
  --tag-slate-soft: rgba(148, 163, 184, 0.16);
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
  --tag-coral: #D64526;
  --tag-coral-soft: rgba(214, 69, 38, 0.12);
  --tag-amber: #B7791F;
  --tag-amber-soft: rgba(183, 121, 31, 0.12);
  --tag-emerald: #1D7F4E;
  --tag-emerald-soft: rgba(29, 127, 78, 0.12);
  --tag-teal: #15748A;
  --tag-teal-soft: rgba(21, 116, 138, 0.12);
  --tag-blue: #2563EB;
  --tag-blue-soft: rgba(37, 99, 235, 0.12);
  --tag-purple: #7C3AED;
  --tag-purple-soft: rgba(124, 58, 237, 0.12);
  --tag-pink: #C0266A;
  --tag-pink-soft: rgba(192, 38, 106, 0.12);
  --tag-slate: #475569;
  --tag-slate-soft: rgba(71, 85, 105, 0.12);
}

.podwave-root [data-tag-color="coral"] { --tag-color: var(--tag-coral); --tag-soft: var(--tag-coral-soft); }
.podwave-root [data-tag-color="amber"] { --tag-color: var(--tag-amber); --tag-soft: var(--tag-amber-soft); }
.podwave-root [data-tag-color="emerald"] { --tag-color: var(--tag-emerald); --tag-soft: var(--tag-emerald-soft); }
.podwave-root [data-tag-color="teal"] { --tag-color: var(--tag-teal); --tag-soft: var(--tag-teal-soft); }
.podwave-root [data-tag-color="blue"] { --tag-color: var(--tag-blue); --tag-soft: var(--tag-blue-soft); }
.podwave-root [data-tag-color="purple"] { --tag-color: var(--tag-purple); --tag-soft: var(--tag-purple-soft); }
.podwave-root [data-tag-color="pink"] { --tag-color: var(--tag-pink); --tag-soft: var(--tag-pink-soft); }
.podwave-root [data-tag-color="slate"] { --tag-color: var(--tag-slate); --tag-soft: var(--tag-slate-soft); }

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

.podwave-root .side-head-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.podwave-root .rack-tag-btn,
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

.podwave-root .rack-tag-btn:hover,
.podwave-root .rack-tag-btn.is-on,
.podwave-root .rack-add-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.podwave-root .tag-editor-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid var(--line-strong);
  background: var(--surface);
  box-shadow: var(--bevel);
}

.podwave-root .tag-editor-input,
.podwave-root .tag-rename-input {
  width: 100%;
  min-width: 0;
  height: 26px;
  padding: 0 7px;
  border: 1px solid var(--line-strong);
  border-radius: 5px;
  background: var(--bg);
  color: var(--text);
  font-size: 12.5px;
  outline: 0;
}

.podwave-root .tag-editor-input:focus,
.podwave-root .tag-rename-input {
  border-color: var(--accent);
}

.podwave-root .tag-rename-input {
  flex: 1;
  height: 22px;
  font-size: 12px;
  font-weight: 600;
}

.podwave-root .tag-color-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.podwave-root .tag-swatch {
  width: 16px;
  height: 16px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 999px;
  background: var(--tag-color);
  transition: transform 0.1s, box-shadow 0.1s;
}

.podwave-root .tag-swatch:hover {
  transform: scale(1.12);
}

.podwave-root .tag-swatch.is-selected {
  box-shadow: 0 0 0 2px var(--surface), 0 0 0 3.5px var(--tag-color);
}

.podwave-root .tag-editor-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.podwave-root .tag-create-btn {
  height: 26px;
  padding: 0 10px;
  font-size: 12px;
}

.podwave-root .folder-groups {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-right: 2px;
}

.podwave-root .folder-groups .folder-list {
  overflow-y: visible;
}

.podwave-root .tag-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 6px;
  border-radius: 7px;
  border: 1px solid var(--line);
  background: var(--deck);
  transition: border-color 0.12s, background 0.12s;
}

.podwave-root .tag-group.is-drop-target {
  border-color: var(--tag-color);
  background: var(--tag-soft);
}

.podwave-root .tag-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 4px;
  border-radius: 5px;
  cursor: pointer;
  user-select: none;
}

.podwave-root .tag-head:hover {
  background: var(--surface);
}

.podwave-root .tag-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dim);
  transform: rotate(90deg);
  transition: transform 0.12s;
  flex-shrink: 0;
}

.podwave-root .tag-group.is-collapsed .tag-chevron {
  transform: rotate(0deg);
}

.podwave-root .tag-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--tag-color);
  flex-shrink: 0;
}

.podwave-root .tag-title {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .tag-count {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--surface-2);
  flex-shrink: 0;
}

.podwave-root .tag-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.podwave-root .tag-color-btn {
  width: 13px;
  height: 13px;
  margin: 0 3px;
  padding: 0;
  border: 1.5px solid var(--surface);
  border-radius: 999px;
  background: var(--tag-color);
  box-shadow: 0 0 0 1px var(--line-strong);
  opacity: 0;
  transition: opacity 0.12s, transform 0.12s;
}

.podwave-root .tag-head:hover .tag-color-btn,
.podwave-root .tag-head:focus-within .tag-color-btn,
.podwave-root .tag-head:hover .folder-rename,
.podwave-root .tag-head:focus-within .folder-rename,
.podwave-root .tag-head:hover .folder-remove,
.podwave-root .tag-head:focus-within .folder-remove {
  opacity: 1;
}

.podwave-root .tag-color-btn:hover {
  transform: scale(1.15);
}

.podwave-root .tag-color-popover {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  padding: 6px 8px;
  border-radius: 5px;
  border: 1px solid var(--line);
  background: var(--surface);
}

.podwave-root .tag-empty-drop,
.podwave-root .ungrouped-drop-zone {
  padding: 8px 10px;
  border-radius: 5px;
  border: 1px dashed var(--line-strong);
  color: var(--dim);
  font-size: 11.5px;
  text-align: center;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}

.podwave-root .tag-empty-drop.is-drop-target {
  border-color: var(--tag-color);
  background: var(--tag-soft);
  color: var(--text);
}

.podwave-root .ungrouped-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.podwave-root .ungrouped-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3px 6px;
  border-radius: 5px;
  border: 1px solid transparent;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dim);
}

.podwave-root .ungrouped-head.is-drop-target,
.podwave-root .ungrouped-drop-zone.is-drop-target {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--text);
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
  position: relative;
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
  transition: border-color 0.12s, background 0.12s, opacity 0.12s;
}

.podwave-root .folder-list li.is-dragging {
  opacity: 0.45;
  cursor: grabbing;
}

.podwave-root .folder-list li.is-drop-before::before,
.podwave-root .folder-list li.is-drop-after::after {
  content: "";
  position: absolute;
  left: 6px;
  right: 6px;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
  pointer-events: none;
  z-index: 2;
}

.podwave-root .folder-list li.is-drop-before::before {
  top: -4px;
}

.podwave-root .folder-list li.is-drop-after::after {
  bottom: -4px;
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

.podwave-root .folder-list li[data-tag-color] .slot-dot {
  background: var(--tag-color);
  border-radius: 999px;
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
`;var t=ut(require("react"),1);var I=ut(require("react"),1);function Y({name:r,size:i=18}){let n={width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"};switch(r){case"play":return I.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},I.default.createElement("path",{d:"M8 5.5c0-.8.9-1.3 1.6-.9l9 5.9c.6.4.6 1.4 0 1.8l-9 5.9c-.7.4-1.6-.1-1.6-.9V5.5Z"}));case"pause":return I.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},I.default.createElement("rect",{x:"7",y:"5",width:"3.4",height:"14",rx:"1"}),I.default.createElement("rect",{x:"13.6",y:"5",width:"3.4",height:"14",rx:"1"}));case"prev":return I.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},I.default.createElement("path",{d:"M7 5.5a1 1 0 0 1 2 0v13a1 1 0 0 1-2 0v-13Z"}),I.default.createElement("path",{d:"M18.4 6c.6-.4 1.6.1 1.6.9v10.2c0 .8-1 1.3-1.6.9l-7.6-5.1a1.1 1.1 0 0 1 0-1.8L18.4 6Z"}));case"next":return I.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},I.default.createElement("path",{d:"M17 5.5a1 1 0 0 0-2 0v13a1 1 0 0 0 2 0v-13Z"}),I.default.createElement("path",{d:"M5.6 6c-.6-.4-1.6.1-1.6.9v10.2c0 .8 1 1.3 1.6.9l7.6-5.1a1.1 1.1 0 0 0 0-1.8L5.6 6Z"}));case"plus":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M12 5v14M5 12h14"}));case"search":return I.default.createElement("svg",{...n},I.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"6"}),I.default.createElement("path",{d:"m15 15 4 4"}));case"folder":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}));case"volume":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),I.default.createElement("path",{d:"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"}));case"mute":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),I.default.createElement("path",{d:"m16 9.5 5 5M21 9.5l-5 5"}));case"tasks":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h12M8 18h12"}));case"check":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"m5 12.5 4.5 4.5L19 7"}));case"wave":return I.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},I.default.createElement("rect",{x:"4",y:"10",width:"2",height:"4",rx:"1"}),I.default.createElement("rect",{x:"8",y:"7",width:"2",height:"10",rx:"1"}),I.default.createElement("rect",{x:"12",y:"4",width:"2",height:"16",rx:"1"}),I.default.createElement("rect",{x:"16",y:"8",width:"2",height:"8",rx:"1"}),I.default.createElement("rect",{x:"20",y:"11",width:"2",height:"2",rx:"1"}));case"chevron-left":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"m14.5 6-6 6 6 6"}));case"chevron-right":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"m9.5 6 6 6-6 6"}));case"close":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));case"sun":return I.default.createElement("svg",{...n},I.default.createElement("circle",{cx:"12",cy:"12",r:"4"}),I.default.createElement("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"}));case"moon":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"}));case"monitor":return I.default.createElement("svg",{...n},I.default.createElement("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),I.default.createElement("path",{d:"M8 20h8M12 16v4"}));case"folder-plus":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}),I.default.createElement("path",{d:"M12 10.5v4.5M9.75 12.75h4.5"}));case"refresh":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M20 11a8 8 0 0 0-14.5-4.5M4 4v3.5h3.5"}),I.default.createElement("path",{d:"M4 13a8 8 0 0 0 14.5 4.5M20 20v-3.5h-3.5"}));case"trash":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M4 7h16M9.5 4h5M10 11v6M14 11v6"}),I.default.createElement("path",{d:"M6.5 7l.8 11.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7"}));case"edit":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M12 20h9"}),I.default.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"}));case"tag":return I.default.createElement("svg",{...n},I.default.createElement("path",{d:"M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"}),I.default.createElement("circle",{cx:"7.5",cy:"7.5",r:"1.2",fill:"currentColor",stroke:"none"}));default:return null}}var Or=ut(require("react"),1);function Qe(r){if(!Number.isFinite(r)||r<0)return"0:00";let i=Math.floor(r),n=Math.floor(i/3600),p=Math.floor(i%3600/60),u=i%60;return n>0?`${n}:${String(p).padStart(2,"0")}:${String(u).padStart(2,"0")}`:`${p}:${String(u).padStart(2,"0")}`}function Da(r){if(!r)return"\u2014";let i=Math.floor(r/3600),n=Math.round(r%3600/60);return i>0?`${i} \u5C0F\u65F6 ${n} \u5206`:`${Math.max(1,n)} \u5206\u949F`}function ua(r){if(!r)return"";let i=new Date(r),n=Date.now()-r;return n<60*1e3?"\u521A\u521A":n<3600*1e3?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:n<1440*60*1e3?`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`:n<10080*60*1e3?`${Math.floor(n/864e5)} \u5929\u524D`:`${i.getMonth()+1} \u6708 ${i.getDate()} \u65E5`}function Fn(r){let n=String(r||"").trim().match(/[A-Za-z\u3400-\u9fff]/);return n?n[0].toUpperCase():"\u266B"}function ga(r){let i=String(r).split("/").filter(Boolean);return i.length<=2?`/${i.join("/")}`:`${i.slice(-2).join("/")}`}var ni="/podwave/api";function va({item:r,size:i=44,className:n=""}){let p={width:i,height:i};if(r&&r.hasCover){let u=r.coverAt?`?v=${r.coverAt}`:"";return Or.default.createElement("img",{className:`cover ${n}`,style:p,src:`${ni}/episodes/${r.id}/cover${u}`,alt:"",loading:"lazy",draggable:!1})}return Or.default.createElement("div",{className:`cover cover-fallback ${n}`,style:p,"aria-hidden":!0},Fn(r&&r.title))}var z=ut(require("react"),1);var jn="/podwave/api";async function si(r){let i=await fetch(r),n=await i.json().catch(()=>({}));if(!i.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return n}async function ii(r,i){let n=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i??{})}),p=await n.json().catch(()=>({}));if(!n.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${n.status}\uFF09`);return p}var li=r=>["~/Downloads","~/Desktop","~/Documents"].includes(String(r||"").replace(/\/+$/,""));function Br({folders:r=[],folderNames:i={},items:n=[],onSubmit:p,onPick:u,onRemoveFolder:g,onRescan:m,onDropFiles:N,onClose:b}){let D=(0,z.useRef)(null),L=(0,z.useRef)(null),B=(0,z.useRef)(b);B.current=b;let[P,T]=(0,z.useState)(""),[k,A]=(0,z.useState)(!1),[W,K]=(0,z.useState)(!1),[ie,H]=(0,z.useState)(!1),[Te,Ce]=(0,z.useState)(""),[Be,De]=(0,z.useState)(!1),[Fe,pe]=(0,z.useState)(""),[ve,ye]=(0,z.useState)([]),[Se,Ve]=(0,z.useState)([]),[R,le]=(0,z.useState)(!0),[M,j]=(0,z.useState)(null),[J,we]=(0,z.useState)(!1),Ee=(0,z.useMemo)(()=>{let w=new Map;for(let Q of n)Q?.root&&w.set(Q.root,(w.get(Q.root)||0)+1);return w},[n]),oe=(0,z.useCallback)(async()=>{le(!0);try{let w=await si(`${jn}/folders/suggestions`);ye(Array.isArray(w?.suggestions)?w.suggestions:[]),Ve(Array.isArray(w?.folders)?w.folders:[])}catch{ye([])}finally{le(!1)}},[]);(0,z.useEffect)(()=>{oe()},[oe,r.length,i]),(0,z.useEffect)(()=>{let w=D.current;if(!w)return;w.open||w.showModal?.();let Q=()=>{w.returnValue="",B.current?.()};w.addEventListener("close",Q);let ue=null;if(!("closedBy"in HTMLDialogElement.prototype)){let Ye=xe=>{let O=w.getBoundingClientRect();return xe.clientX<O.left||xe.clientX>O.right||xe.clientY<O.top||xe.clientY>O.bottom},at=!1,_e=xe=>{at=Ye(xe)},Ke=xe=>{at&&Ye(xe)&&w.close()};w.addEventListener("pointerdown",_e),w.addEventListener("pointerup",Ke),ue=()=>{w.removeEventListener("pointerdown",_e),w.removeEventListener("pointerup",Ke)}}return()=>{w.removeEventListener("close",Q),ue?.(),w.open&&w.close()}},[]),(0,z.useEffect)(()=>{let w=P.trim();if(!w){j(null),we(!1);return}let Q=!1;we(!0);let ue=window.setTimeout(async()=>{try{let Ye=await ii(`${jn}/folders/preview`,{path:w});Q||j(Ye)}catch(Ye){Q||j({ok:!1,error:Ye.message})}finally{Q||we(!1)}},250);return()=>{Q=!0,window.clearTimeout(ue)}},[P]);let ne=()=>{let w=D.current;w?.open?w.close():b?.()},Xe=async()=>{if(!W){K(!0),pe("");try{let w=await u();if(w?.canceled)return;if(w?.error)throw new Error(w.error);w?.path&&(await p(w.path),await oe())}catch(w){pe(w.message)}finally{K(!1)}}},me=async w=>{if(!Te){pe(""),Ce(w.path);try{if(w.alreadyAdded)await g?.(w.path,{skipConfirm:!0});else{if(w.overlap)throw new Error(`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${w.overlap}`);await p(w.path)}await oe()}catch(Q){pe(Q.message)}finally{Ce("")}}},Tt=async w=>{w.preventDefault();let Q=P.trim();if(!(!Q||k)){A(!0),pe("");try{await p(Q),T(""),j(null),await oe()}catch(ue){pe(ue.message)}finally{A(!1)}}},je=async()=>{if(!(!m||ie)){H(!0);try{await m(),await oe()}catch(w){pe(w.message)}finally{H(!1)}}},ce=async w=>{if(w.preventDefault(),w.stopPropagation(),De(!1),!!N)try{await N(w.dataTransfer),await oe()}catch(Q){pe(Q.message)}},Le=Se.length?Se:r.map(w=>({path:w,displayPath:w,name:i[w]||ga(w),count:Ee.get(w)||0}));return z.default.createElement("dialog",{ref:D,className:"folder-dialog",closedby:"any","aria-labelledby":"pw-folder-dialog-title"},z.default.createElement("div",{className:"dlg-head"},z.default.createElement("div",{className:"dlg-head-title"},z.default.createElement("span",{className:"dlg-head-dot","aria-hidden":"true"}),z.default.createElement("h1",{id:"pw-folder-dialog-title"},"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u64AD\u5BA2\u6587\u4EF6\u5939")),z.default.createElement("button",{type:"button",className:"dlg-close",onClick:ne,"aria-label":"\u5173\u95ED\u5F39\u7A97",title:"\u5173\u95ED (Esc)"},z.default.createElement(Y,{name:"close",size:16}))),z.default.createElement("div",{className:"dlg-body"},z.default.createElement("div",{className:`drop-zone ${Be?"is-over":""}`,onDragOver:w=>{[...w.dataTransfer?.types||[]].includes("Files")&&(w.preventDefault(),w.stopPropagation(),Be||De(!0))},onDragLeave:w=>{w.currentTarget.contains(w.relatedTarget)||De(!1)},onDrop:ce},z.default.createElement("div",{className:"drop-left"},z.default.createElement("div",{className:"drop-icon","aria-hidden":"true"},z.default.createElement(Y,{name:"folder-plus",size:22})),z.default.createElement("div",null,z.default.createElement("strong",null,Be?"\u677E\u5F00\u4EE5\u6DFB\u52A0\u76EE\u5F55\u6216\u97F3\u9891":"\u4ECE\u7CFB\u7EDF\u9009\u62E9\u5668\u6D4F\u89C8\u6587\u4EF6\u5939"),z.default.createElement("span",null,"\u6216\u76F4\u63A5\u628A\u672C\u5730\u6587\u4EF6\u5939 / \u97F3\u9891\u62D6\u5230\u8FD9\u91CC\uFF0C\u81EA\u52A8\u76D1\u6D4B\u65B0\u589E\u5355\u96C6"))),z.default.createElement("button",{type:"button",className:"btn primary",onClick:Xe,disabled:W,autoFocus:!0},W?"\u6253\u5F00\u4E2D\u2026":"\u9009\u62E9\u6587\u4EF6\u5939")),z.default.createElement("div",null,z.default.createElement("div",{className:"dlg-sec-head"},z.default.createElement("span",{className:"dlg-sec-label"},"\u672C\u673A\u5E38\u7528\u76EE\u5F55\uFF08\u70B9\u51FB\u4E00\u952E\u6302\u8F7D / \u53D6\u6D88\uFF09"),R?z.default.createElement("span",{className:"dlg-sec-meta"},"\u63A2\u6D4B\u4E2D\u2026"):null),ve.length?z.default.createElement("div",{className:"suggest-grid"},ve.map(w=>{let ue=Te===w.path?"\u5904\u7406\u4E2D\u2026":w.alreadyAdded?`\u5DF2\u6302\u8F7D${w.audioCount?` \xB7 ${w.audioCount}${w.truncated?"+":""}`:""}`:w.overlap?"\u8DEF\u5F84\u91CD\u53E0":w.audioCount>0?`\u53D1\u73B0 ${w.audioCount}${w.truncated?"+":""} \u97F3\u9891`:"\u70B9\u51FB\u6302\u8F7D";return z.default.createElement("button",{key:w.path,type:"button",className:`suggest-item ${w.alreadyAdded?"is-added":""} ${w.overlap?"is-overlap":""}`,disabled:!!Te||!!w.overlap,onClick:()=>me(w),title:w.overlap?`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${w.overlap}`:w.path},z.default.createElement("span",{className:"suggest-info"},z.default.createElement("span",{className:"suggest-name"},w.label),z.default.createElement("span",{className:"suggest-path"},w.displayPath)),z.default.createElement("span",{className:"suggest-badge"},ue))})):R?null:z.default.createElement("p",{className:"dlg-muted"},"\u672A\u63A2\u6D4B\u5230\u5E38\u89C1\u672C\u5730\u76EE\u5F55\uFF0C\u8BF7\u4F7F\u7528\u4E0A\u65B9\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u6216\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u8DEF\u5F84\u3002")),Le.length>0?z.default.createElement("div",null,z.default.createElement("div",{className:"dlg-sec-head"},z.default.createElement("span",{className:"dlg-sec-label"},"\u5DF2\u6302\u8F7D\u76EE\u5F55\uFF08",Le.length,"\uFF09"),m?z.default.createElement("button",{type:"button",className:"dlg-rescan-btn",onClick:je,disabled:ie},z.default.createElement(Y,{name:"refresh",size:13}),z.default.createElement("span",null,ie?"\u626B\u63CF\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF\u5168\u90E8")):null),z.default.createElement("ul",{className:"mounted-list"},Le.map(w=>z.default.createElement("li",{key:w.path,className:"mounted-row",title:w.path},z.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),z.default.createElement("span",{className:"mounted-info"},z.default.createElement("span",{className:"mounted-name"},w.name),z.default.createElement("span",{className:"mounted-path"},w.displayPath)),z.default.createElement("span",{className:"mounted-count"},w.count," \u96C6"),z.default.createElement("button",{type:"button",className:"mounted-del",onClick:async()=>{await g?.(w.path),await oe()},title:"\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8BE5\u6587\u4EF6\u5939\uFF08\u4E0D\u5220\u9664\u672C\u5730\u6587\u4EF6\uFF09"},"\u79FB\u9664"))))):null,z.default.createElement("form",{onSubmit:Tt},z.default.createElement("div",{className:"dlg-sec-head"},z.default.createElement("span",{className:"dlg-sec-label"},"\u624B\u52A8\u8DEF\u5F84\u6302\u8F7D\u4E0E\u5B9E\u65F6\u68C0\u6D4B")),z.default.createElement("div",{className:"path-row"},z.default.createElement("input",{ref:L,value:P,onChange:w=>{T(w.target.value),pe("")},placeholder:"\u8F93\u5165\u6216\u7C98\u8D34\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4F8B\u5982 ~/Music/Podcasts",spellCheck:!1,"aria-label":"\u6587\u4EF6\u5939\u8DEF\u5F84"}),z.default.createElement("button",{type:"submit",className:"btn primary",disabled:k||!P.trim()||M&&M.ok===!1},k?"\u6302\u8F7D\u4E2D\u2026":"\u6302\u8F7D\u76EE\u5F55")),J&&P.trim()?z.default.createElement("div",{className:"preview-strip is-pending"},"\u6B63\u5728\u68C0\u67E5\u76EE\u5F55\u8DEF\u5F84\u4E0E\u97F3\u9891\u6570\u91CF\u2026"):M&&P.trim()?M.ok?z.default.createElement("div",{className:"preview-strip is-ok"},z.default.createElement("span",null,M.alreadyAdded?`\u8BE5\u76EE\u5F55\u5DF2\u5728\u5A92\u4F53\u5E93\u4E2D\uFF1A${M.displayPath}\uFF08\u7EA6 ${M.audioCount}${M.truncated?"+":""} \u4E2A\u97F3\u9891\uFF09`:`\u76EE\u5F55\u6709\u6548\uFF1A\u68C0\u6D4B\u5230 ${M.audioCount}${M.truncated?"+":""} \u4E2A\u97F3\u9891\u6587\u4EF6\uFF0C\u53EF\u76F4\u63A5\u6302\u8F7D`),z.default.createElement("span",{className:"preview-code"},"READY")):z.default.createElement("div",{className:"preview-strip is-err"},z.default.createElement("span",null,M.error||"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u76EE\u5F55"),z.default.createElement("span",{className:"preview-code"},"ERR")):null,M?.ok&&li(M.displayPath)?z.default.createElement("p",{className:"dlg-muted",style:{marginTop:6}},"\u63D0\u793A\uFF1A\u6302\u8F7D\u300C\u4E0B\u8F7D / \u684C\u9762 / \u6587\u7A3F\u300D\u6839\u76EE\u5F55\u4F1A\u5728\u65E5\u5E38\u4FDD\u5B58\u6587\u4EF6\u65F6\u89E6\u53D1\u626B\u63CF\uFF0C\u66F4\u63A8\u8350\u4E13\u95E8\u5EFA\u4E00\u4E2A\u64AD\u5BA2\u5B50\u6587\u4EF6\u5939\u3002"):null),Fe?z.default.createElement("div",{className:"dialog-error"},Fe):null),z.default.createElement("div",{className:"dlg-foot"},z.default.createElement("span",null,"Podwave \u4EC5\u8BFB\u53D6\u97F3\u9891\u5143\u6570\u636E\uFF0C\u7EDD\u4E0D\u79FB\u52A8\u3001\u6539\u540D\u6216\u4E0A\u4F20\u539F\u59CB\u6587\u4EF6"),z.default.createElement("button",{type:"button",className:"btn ghost",onClick:ne},"\u5B8C\u6210")))}var $=ut(require("react"),1);var qe=ut(require("react"),1);function fo({trigger:r,title:i,align:n="end",placement:p="down",className:u="",buttonClassName:g="",disabled:m=!1,children:N}){let[b,D]=(0,qe.useState)(!1),L=(0,qe.useRef)(null);(0,qe.useEffect)(()=>{if(!b)return;let P=k=>{L.current?.contains(k.target)||D(!1)},T=k=>{k.key==="Escape"&&D(!1)};return document.addEventListener("pointerdown",P),document.addEventListener("keydown",T),()=>{document.removeEventListener("pointerdown",P),document.removeEventListener("keydown",T)}},[b]),(0,qe.useEffect)(()=>{m&&b&&D(!1)},[m,b]);let B=["pop-panel",n==="start"?"is-start":"",p==="up"?"is-up":""].filter(Boolean).join(" ");return qe.default.createElement("span",{className:`pop-wrap ${u}`,ref:L},qe.default.createElement("button",{type:"button",className:g||"pop-btn",onClick:()=>D(P=>!P),title:i,disabled:m,"aria-haspopup":"menu","aria-expanded":b},r),b?qe.default.createElement("span",{className:B,role:"menu"},N({close:()=>D(!1)})):null)}function ht({children:r,hint:i,checked:n=!1,danger:p=!1,disabled:u=!1,onSelect:g}){let m=["pop-item",n?"is-on":"",p?"is-danger":""].filter(Boolean).join(" ");return qe.default.createElement("button",{type:"button",className:m,role:n?"menuitemcheckbox":"menuitem","aria-checked":n||void 0,disabled:u,onClick:g},qe.default.createElement("span",null,r),i?qe.default.createElement("span",{className:"pop-hint"},i):null)}function Fr({children:r,hint:i,href:n,onSelect:p}){return qe.default.createElement("a",{className:"pop-item",role:"menuitem",href:n,download:!0,onClick:p},qe.default.createElement("span",null,r),i?qe.default.createElement("span",{className:"pop-hint"},i):null)}var Ea=ut(require("react"),1);function jr({value:r,onChange:i,compact:n=!1}){let p=Number.isFinite(Number(r))?Number(r):15;return Ea.default.createElement("label",{className:`sub-size ${n?"compact":""}`,title:"\u8C03\u6574\u5B57\u5E55\u5B57\u53F7\uFF08\u9762\u677F\u548C\u60AC\u6D6E\u5B57\u5E55\u5171\u7528\uFF09"},Ea.default.createElement("span",{className:"sub-size-label"},"\u5B57\u53F7"),Ea.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:p,"aria-label":"\u5B57\u5E55\u5B57\u53F7",onChange:u=>i(Number(u.target.value))}),Ea.default.createElement("span",{className:"sub-size-value"},p))}function Un(r,i=[]){if(r==null||r==="")return null;if(typeof r=="number"&&Number.isFinite(r)){let g=Math.max(0,Math.floor(r)),m=Array.isArray(i)?i[g]||i.find(b=>b&&b.id===g):null,N=m&&typeof m=="object"&&m.label?m.label:`\u8BF4\u8BDD\u4EBA ${g+1}`;return{index:g,label:N}}let n=String(r).trim();if(!n)return null;if(Array.isArray(i)){let g=i.findIndex(m=>m&&typeof m=="object"&&(String(m.id)===n||String(m.raw)===n));if(g>=0){let m=i[g];return{index:Number.isFinite(Number(m.id))?Number(m.id):g,label:m.label||`\u8BF4\u8BDD\u4EBA ${g+1}`}}}let p=/^S0*(\d+)$/i.exec(n);if(p){let g=Math.max(1,Number(p[1]));return{index:g-1,label:`\u8BF4\u8BDD\u4EBA ${g}`}}if(/^\d+$/.test(n)){let g=Number(n);return{index:g,label:`\u8BF4\u8BDD\u4EBA ${g+1}`}}let u=Array.isArray(i)?i.indexOf(n):-1;return{index:u>=0?u:Math.abs(n.charCodeAt(0))%5,label:n}}function Hn(r){let i=String(r||"");return i?i.replace(/<\s*br\s*\/?>/gi,`
`).replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi,`
`).replace(/<\s*li[^>]*>/gi,"\u2022 ").replace(/<[^>]+>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&quot;/gi,'"').replace(/&#39;|&#x27;/gi,"'").replace(/\n{3,}/g,`

`).trim():""}var Vn="/podwave/api",di=$.default.memo(function({line:i,index:n,isActive:p,isEditing:u,isLast:g,draft:m,target:N,speakers:b,editRef:D,onSeek:L,onDraftChange:B,onSaveLine:P,onCancelEdit:T,onSplitLine:k,onMergeLine:A,onEditLine:W,onRetranslateLine:K}){let ie=Un(i.speaker,b);return $.default.createElement("div",{"data-seg":n,className:`seg-row ${p?"active":""} ${u?"is-editing":""}`,role:"button",tabIndex:0,title:`\u8DF3\u8F6C\u5230 ${Qe(i.start)}`,onClick:()=>L(i.start),onKeyDown:H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),L(i.start))}},$.default.createElement("span",{className:"seg-time"},Qe(i.start)),u?$.default.createElement("span",{className:"seg-edit",onClick:H=>H.stopPropagation()},$.default.createElement("textarea",{ref:D,value:m,rows:Math.min(4,Math.max(2,Math.ceil((m.length||1)/40))),onChange:H=>B(H.target.value),onKeyDown:H=>{H.key==="Enter"&&(H.metaKey||H.ctrlKey)&&P(i.id),H.key==="Escape"&&T()}}),$.default.createElement("span",{className:"seg-edit-actions"},$.default.createElement("button",{className:"seg-tool",onClick:()=>P(i.id)},"\u4FDD\u5B58"),$.default.createElement("button",{className:"seg-tool",onClick:()=>k(i.id,D.current?.selectionStart??Math.floor(m.length/2))},"\u62C6\u5206"),N&&K?$.default.createElement("button",{className:"seg-tool",title:"\u53EA\u91CD\u7FFB\u8FD9\u4E00\u884C\u7684\u8BD1\u6587",onClick:()=>K(i)},"\u91CD\u7FFB"):null,$.default.createElement("button",{className:"seg-tool",onClick:T},"\u53D6\u6D88"))):$.default.createElement($.default.Fragment,null,ie?$.default.createElement("span",{className:`seg-speaker spk-${ie.index%5}`},ie.label):null,$.default.createElement("span",{className:"seg-text"},i.text,i.translations?.[N]?$.default.createElement("span",{className:"seg-trans"},i.translations[N]):null),$.default.createElement("span",{className:"seg-tools"},$.default.createElement("button",{className:"seg-tool",title:"\u7F16\u8F91\u8FD9\u4E00\u884C",onClick:H=>{H.stopPropagation(),W(i)}},"\u270E"),g?null:$.default.createElement("button",{className:"seg-tool",title:"\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76",onClick:H=>{H.stopPropagation(),A(i.id)}},"\u21E3"))))});function fr({transcript:r,status:i,progress:n,stage:p,chunks:u,queued:g,elapsed:m,error:N,position:b,onSeek:D,onClose:L,onStart:B,onCancel:P,target:T,job:k,onChangeTarget:A,onTranslate:W,onRetranslate:K=null,onRetranslateLine:ie=null,onOpenSettings:H,inline:Te=!1,editingId:Ce=null,draft:Be="",onDraftChange:De,onEditLine:Fe,onSaveLine:pe,onCancelEdit:ve,onSplitLine:ye,onMergeLine:Se,onValidate:Ve,onResegment:R,issues:le=[],fontSize:M=15,onFontSize:j=null,width:J=null,height:we=null,onResize:Ee=null}){let oe=(0,$.useRef)(null),ne=(0,$.useRef)(null),Xe=(0,$.useRef)(null),me=(0,$.useRef)(null),[Tt,je]=(0,$.useState)(!1),ce=r?.lines?.findIndex(O=>b>=O.start&&b<O.end)??-1;(0,$.useEffect)(()=>{if(ce<0||!oe.current)return;oe.current.querySelector(`[data-seg="${ce}"]`)?.scrollIntoView({block:"nearest"})},[ce]);let Le=O=>{let ae=me.current;if(!ae)return null;let fe=O.clientX-ae.startX,Ge=O.clientY-ae.startY,f=Math.max(320,window.innerWidth-60),F=Math.max(220,window.innerHeight-(Te?160:140));return Te?{width:null,height:Math.round(Math.min(F,Math.max(240,ae.height+Ge)))}:{width:Math.round(Math.min(f,Math.max(320,ae.width-fe))),height:Math.round(Math.min(F,Math.max(200,ae.height-Ge)))}},w=O=>{if(O.button!==void 0&&O.button!==0)return;let ae=Xe.current;if(!ae||!Ee)return;O.preventDefault();let fe=ae.getBoundingClientRect();me.current={startX:O.clientX,startY:O.clientY,width:fe.width,height:fe.height},O.currentTarget.setPointerCapture?.(O.pointerId)},Q=O=>{if(!me.current)return;let ae=Le(O);ae&&Ee(ae.width,ae.height,!1)},ue=O=>{if(!me.current)return;let ae=Le(O);me.current=null,O.currentTarget.releasePointerCapture?.(O.pointerId),ae&&Ee(ae.width,ae.height,!0)},Ye=i==="queued"||i==="running",at=k?.status==="running"||k?.status==="queued",_e=k?.missing??0,Ke=at?`\u7FFB\u8BD1\u4E2D${k?.progress?.total?` ${k.progress.done||0}/${k.progress.total}`:""}`:k?.status==="partial"?"\u7EED\u7FFB":k?.status==="error"?"\u91CD\u8BD5\u7FFB\u8BD1":"\u7FFB\u8BD1",xe=async()=>{let ae=(r?.lines||[]).map(fe=>{let Ge=Qe(fe.start),f=T?fe.translations?.[T]:"";return f?`${Ge} ${fe.text}
${" ".repeat(Ge.length+1)}${f}`:`${Ge} ${fe.text}`}).join(`
`);try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(ae);else{let fe=document.createElement("textarea");fe.value=ae,fe.style.position="fixed",fe.style.opacity="0",document.body.appendChild(fe),fe.select(),document.execCommand("copy"),document.body.removeChild(fe)}je(!0),setTimeout(()=>je(!1),1600)}catch{je(!1)}};return $.default.createElement("section",{ref:Xe,className:`transcript-panel ${Te?"inline":""} ${we?"is-sized":""}`,style:{"--sub-size":`${M}px`,width:!Te&&J?`${J}px`:void 0,height:we?`${we}px`:void 0,maxHeight:we?"none":void 0}},$.default.createElement("header",{className:"transcript-head"},$.default.createElement("h3",null,"\u5B57\u5E55"),r?$.default.createElement("span",{className:"transcript-meta"},r.language||"\u672A\u77E5\u8BED\u8A00"," \xB7 ",r.lines.length," \u884C",r.speakers?.length?` \xB7 ${r.speakers.length} \u4F4D\u8BF4\u8BDD\u4EBA`:""):null,$.default.createElement("div",{className:"transcript-actions"},$.default.createElement("select",{className:"tr-select",value:T,onChange:O=>A(O.target.value),title:"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F"},$.default.createElement("option",{value:""},"\u4EC5\u539F\u6587"),$.default.createElement("option",{value:"zh"},"\u4E2D\u6587\u53CC\u8BED"),$.default.createElement("option",{value:"en"},"English")),j?$.default.createElement(fo,{className:"tr-fs",trigger:"Aa",title:`\u5B57\u5E55\u5B57\u53F7 ${M}px`,align:"end"},()=>$.default.createElement("span",{className:"pop-fs"},$.default.createElement(jr,{value:M,onChange:j}))):null,r&&T&&W?at?$.default.createElement("span",{className:"mini-link tr-translate is-busy",title:"\u6B63\u5728\u7FFB\u8BD1\u5B57\u5E55"},Ke):_e>0?$.default.createElement("button",{className:"mini-link tr-translate is-primary",onClick:W,title:`\u8FD8\u6709 ${_e} \u884C\u6CA1\u6709\u8BD1\u6587\uFF0C\u70B9\u8FD9\u91CC\u7FFB\u8BD1`},Ke):null:null,$.default.createElement(fo,{className:"tr-more",trigger:"\u22EF",title:"\u66F4\u591A"},({close:O})=>$.default.createElement($.default.Fragment,null,r?$.default.createElement(ht,{hint:"\u67E5\u7A7A\u884C\u4E0E\u65F6\u95F4\u8F74",onSelect:()=>{O(),Ve()}},"\u6821\u9A8C\u5B57\u5E55"):null,r&&R?$.default.createElement(ht,{hint:"\u788E\u7247\u884C\u62FC\u56DE\u6574\u53E5",onSelect:()=>{O(),R()}},"\u6574\u7406\u65AD\u53E5"):null,r&&T&&K?$.default.createElement(ht,{hint:"\u6574\u7BC7\u8986\u76D6\u91CD\u7FFB\uFF0C\u4F1A\u95EE\u4E00\u53E5",onSelect:()=>{O(),K()}},"\u91CD\u65B0\u7FFB\u8BD1"):null,H?$.default.createElement(ht,{hint:"\u5728 DSH \u8BBE\u7F6E\u4E2D\u8C03\u6574",onSelect:()=>{O(),H()}},"\u8BBE\u7F6E"):null)),r?$.default.createElement(fo,{className:"tr-export",trigger:"\u5BFC\u51FA",title:"\u5BFC\u51FA\u5B57\u5E55"},({close:O})=>$.default.createElement($.default.Fragment,null,$.default.createElement(Fr,{hint:T?"\u542B\u65F6\u95F4\u8F74\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u8F74\uFF0C\u526A\u8F91\u8F6F\u4EF6\u7528",href:`${Vn}/episodes/${r.id}/transcript/export?format=srt&target=${T||"none"}`,onSelect:O},"\u5B57\u5E55\u6587\u4EF6 .srt"),$.default.createElement(Fr,{hint:T?"\u542B\u65F6\u95F4\u6233\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u6233\u7684\u6587\u7A3F",href:`${Vn}/episodes/${r.id}/transcript/export?format=md&target=${T||"none"}`,onSelect:O},"\u6587\u7A3F .md"),$.default.createElement(ht,{hint:"\u7EAF\u6587\u672C\uFF0C\u8FDE\u8BD1\u6587\u4E00\u8D77",onSelect:xe},Tt?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"))):null,L?$.default.createElement("button",{className:"transcript-close",onClick:L,title:"\u6536\u8D77\u5B57\u5E55\u9762\u677F"},"\xD7"):null)),$.default.createElement("div",{className:"transcript-body",ref:oe},r&&Ye?$.default.createElement("div",{className:"tr-strip"},$.default.createElement("span",null,i==="queued"?"\u6392\u961F\u4E2D\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":p==="diarizing"?"\u6B63\u5728\u5206\u79BB\u8BF4\u8BDD\u4EBA\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",n?.percent!=null?` ${n.percent}%`:"",p==="translating"&&n?.total?` \xB7 ${n.done||0}/${n.total} \u884C`:u?.total?` \xB7 \u7B2C ${Math.min((u.done||0)+1,u.total)}/${u.total} \u5757`:"",` \xB7 \u5DF2\u51FA ${r.lines.length} \u884C`),P?$.default.createElement("button",{className:"seg-tool",onClick:P},"\u53D6\u6D88"):null):null,r&&le?.length?$.default.createElement("div",{className:"tr-issues"},le.slice(0,5).map(O=>$.default.createElement("div",{key:O},"\xB7 ",O)),le.length>5?$.default.createElement("div",null,"\u2026\u5171 ",le.length," \u6761"):null):null,k?.status==="running"||k?.status==="queued"?$.default.createElement("div",{className:"tr-running"},"\u7FFB\u8BD1\u4E2D\u2026",k.progress?.total?` ${k.progress.done||0}/${k.progress.total}`:""):null,k?.status==="error"?$.default.createElement("div",{className:"tr-running err"},k.error,"\u5F85\u7FFB ",k.missing??0," \u884C\uFF0C\u70B9\u5DE5\u5177\u680F\u7684\u300C\u91CD\u8BD5\u7FFB\u8BD1\u300D\u518D\u8BD5\u4E00\u6B21"):null,k?.status==="partial"?$.default.createElement("div",{className:"tr-running"},"\u5DF2\u7FFB ",k.translated??0,"/",k.total??0," \u884C\uFF0C\u8FD8\u7F3A ",k.missing??0," \u884C \u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7EED\u7FFB\u300D\u63A5\u7740\u7FFB"):null,k?.status==="none"&&T&&r&&(k.missing??0)>0?$.default.createElement("div",{className:"tr-running"},"\u8FD8\u6CA1\u6709\u8BD1\u6587\uFF08\u5171 ",k.missing," \u884C\u5F85\u7FFB\uFF09\u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7FFB\u8BD1\u300D\u5F00\u59CB"):null,r?r.lines.map((O,ae)=>$.default.createElement(di,{key:O.id,line:O,index:ae,isActive:ae===ce,isEditing:Ce===O.id,isLast:ae===r.lines.length-1,draft:Ce===O.id?Be:"",target:T,speakers:r.speakers,editRef:ne,onSeek:D,onDraftChange:De,onSaveLine:pe,onCancelEdit:ve,onSplitLine:ye,onMergeLine:Se,onEditLine:Fe,onRetranslateLine:ie})):Ye?$.default.createElement("div",{className:"transcript-status"},i==="queued"?"\u6392\u961F\u4E2D\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":p==="merging"?"\u6B63\u5728\u5408\u5E76\u5B57\u5E55\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",n?.percent!=null?` ${n.percent}%`:"",u?.total?` \xB7 \u7B2C ${Math.min(u.done+1,u.total)}/${u.total} \u5757`:""," \xB7 \u5DF2\u7528 "+Math.round((m||0)/1e3)+" \u79D2",n?.percent!=null?$.default.createElement("span",{className:"tx-progress"},$.default.createElement("span",{style:{width:`${n.percent}%`}})):null,$.default.createElement("br",null),$.default.createElement("span",{className:"tx-hint"},"\u957F\u64AD\u5BA2\u4F1A\u81EA\u52A8\u5207\u5757\u8F6C\u5199\uFF1B\u5173\u6389\u9762\u677F\u4E5F\u4F1A\u7EE7\u7EED\u8DD1\uFF0C\u53EF\u5728\u300C\u4EFB\u52A1\u300D\u91CC\u770B\u8FDB\u5EA6\u3002"),$.default.createElement("br",null),P?$.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:P},"\u53D6\u6D88\u8F6C\u5199"):null):N?$.default.createElement("div",{className:"transcript-status"},$.default.createElement("span",{className:"err"},N),$.default.createElement("br",null),$.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:B},"\u91CD\u8BD5")):$.default.createElement("div",{className:"transcript-status"},"\u8FD8\u6CA1\u6709\u8F6C\u5199\u8FD9\u4E00\u96C6\u3002",$.default.createElement("br",null),$.default.createElement("button",{className:"btn primary",style:{marginTop:10},onClick:B},"\u5F00\u59CB\u8F6C\u5199"))),Ee?$.default.createElement($.default.Fragment,null,Te?null:$.default.createElement($.default.Fragment,null,$.default.createElement("span",{className:"transcript-grip is-left",onPointerDown:w,onPointerMove:Q,onPointerUp:ue,onPointerCancel:ue,title:"\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6"}),$.default.createElement("span",{className:"transcript-grip is-top",onPointerDown:w,onPointerMove:Q,onPointerUp:ue,onPointerCancel:ue,title:"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6"})),$.default.createElement("span",{className:`transcript-resize ${Te?"is-inline":""}`,onPointerDown:w,onPointerMove:Q,onPointerUp:ue,onPointerCancel:ue,onDoubleClick:()=>Ee(null,null,!0),title:Te?"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09":"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"})):null)}var U=ut(require("react"),1);var pi=[["original","\u4EC5\u539F\u6587"],["bilingual","\u539F\u6587 + \u8BD1\u6587"],["translation","\u4EC5\u8BD1\u6587"]];function Ur({lines:r=[],draft:i="",displayMode:n="bilingual",onDisplayMode:p,status:u="listening",error:g="",device:m="",count:N=0,elapsed:b=0,fontSize:D=15,level:L=0,hint:B="",onStop:P,onSave:T,onClose:k}){let A=(0,U.useRef)(null),W=(0,U.useRef)(null),K=(0,U.useRef)(null),ie=(0,U.useRef)(null),[H,Te]=(0,U.useState)(null),[Ce,Be]=(0,U.useState)(null),De=r.slice(-6);(0,U.useEffect)(()=>{let M=A.current;M&&(M.scrollTop=M.scrollHeight)},[r.length,i,n]);let Fe=(M,j)=>{let J=W.current,we=J?.offsetWidth||520,Ee=J?.offsetHeight||160;return{x:Math.min(Math.max(8,M),Math.max(8,window.innerWidth-we-8)),y:Math.min(Math.max(8,j),Math.max(8,window.innerHeight-Ee-8))}},pe=M=>{if(M.button!==void 0&&M.button!==0||M.target instanceof Element&&M.target.closest('button, input, select, a, [role="button"]'))return;let j=W.current;if(!j)return;let J=j.getBoundingClientRect();K.current={dx:M.clientX-J.left,dy:M.clientY-J.top},M.currentTarget.setPointerCapture?.(M.pointerId)},ve=M=>{let j=K.current;j&&Te(Fe(M.clientX-j.dx,M.clientY-j.dy))},ye=M=>{K.current&&(K.current=null,M.currentTarget.releasePointerCapture?.(M.pointerId))},Se=M=>{if(M.button!==void 0&&M.button!==0)return;M.stopPropagation();let j=W.current;if(!j)return;let J=j.getBoundingClientRect();ie.current={startX:M.clientX,startY:M.clientY,width:J.width,height:J.height},M.currentTarget.setPointerCapture?.(M.pointerId)},Ve=M=>{let j=ie.current;if(!j)return;M.stopPropagation();let J=Math.round(Math.min(window.innerWidth-24,Math.max(360,j.width+(M.clientX-j.startX)))),we=Math.round(Math.min(window.innerHeight-24,Math.max(140,j.height+(M.clientY-j.startY))));Be({width:J,height:we})},R=M=>{ie.current&&(M.stopPropagation(),ie.current=null,M.currentTarget.releasePointerCapture?.(M.pointerId))},le=u==="asking";return U.default.createElement("div",{ref:W,className:"live-caption",style:{...H?{left:H.x,top:H.y,bottom:"auto",transform:"none"}:{},...Ce?{width:`${Ce.width}px`,height:`${Ce.height}px`,maxHeight:"none"}:{}}},U.default.createElement("div",{className:"live-caption-head",onPointerDown:pe,onPointerMove:ve,onPointerUp:ye,title:"\u62D6\u52A8\u6807\u9898\u680F\u53EF\u4EE5\u632A\u4F4D\u7F6E"},U.default.createElement("span",{className:"live-caption-dot","data-live":u==="listening"?"on":"off","aria-hidden":"true"}),U.default.createElement("span",{className:"live-caption-title"},"\u5B9E\u65F6\u5B57\u5E55"),U.default.createElement("span",{className:"live-caption-meta"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u8BBE\u5907\u2026":null,u==="listening"?`${m||"\u7CFB\u7EDF\u58F0\u97F3"} \xB7 ${N} \u53E5 \xB7 ${Qe(b)}`:null,u==="saving"?"\u6B63\u5728\u4FDD\u5B58\u2026":null,le?`\u5DF2\u505C\u6B62 \xB7 \u5171 ${N} \u53E5`:null),U.default.createElement("button",{type:"button",className:"icon-btn live-caption-close",title:le?"\u5173\u6389":"\u505C\u6B62\u5E76\u5173\u95ED",onPointerDown:M=>M.stopPropagation(),onClick:le?k:P},U.default.createElement(Y,{name:"close",size:14}))),U.default.createElement("div",{className:`live-meter ${L>.004?"is-live":""}`,title:"\u8F93\u5165\u7535\u5E73\uFF08\u8BF4\u8BDD\u65F6\u4F1A\u8DF3\uFF09"},U.default.createElement("span",{style:{width:`${Math.min(100,Math.max(2,L*400))}%`}})),U.default.createElement("div",{className:"live-caption-body",ref:A},De.length||i?U.default.createElement(U.default.Fragment,null,De.map(M=>{let j=M.translations?.zh||M.translations?.en||"",J=n!=="translation"||!j,we=n!=="original"&&!!j,Ee=n==="translation"&&j?j:M.text;return U.default.createElement("div",{key:M.id,className:"live-line"},U.default.createElement("p",{className:"live-line-text",style:{fontSize:D}},Ee),J&&we?U.default.createElement("p",{className:"live-line-tr",style:{fontSize:Math.round(D*.84)}},j):null)}),i?U.default.createElement("div",{className:"live-line is-draft"},U.default.createElement("p",{className:"live-line-text",style:{fontSize:D,opacity:.72}},i," \u2026")):null):U.default.createElement("p",{className:"live-caption-empty"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u97F3\u9891\u8BBE\u5907\u2026":"\u7B49\u7740\u542C\u2026",u==="listening"?" \u64AD\u653E\u4EFB\u4F55\u58F0\u97F3\uFF0C\u5B57\u5E55\u4F1A\u4E00\u53E5\u4E00\u53E5\u51FA\u73B0\u3002":"")),B&&!g?U.default.createElement("p",{className:"live-caption-note"},B):null,g?U.default.createElement("p",{className:"live-caption-error"},g):null,U.default.createElement("div",{className:"live-caption-foot"},le?U.default.createElement(U.default.Fragment,null,U.default.createElement("span",{className:"live-caption-ask"},"\u4FDD\u5B58\u8FD9\u6B21\u5B57\u5E55\uFF1F"),U.default.createElement("button",{className:"btn ghost",onClick:()=>T(!1)},"\u4E0D\u7528"),U.default.createElement("button",{className:"btn primary",onClick:()=>T(!0)},"\u4FDD\u5B58")):U.default.createElement(U.default.Fragment,null,U.default.createElement("span",{className:"live-mode-switch",role:"group","aria-label":"\u663E\u793A\u5185\u5BB9"},pi.map(([M,j])=>U.default.createElement("button",{key:M,type:"button",className:n===M?"is-on":"",onClick:()=>p?.(M)},j))),U.default.createElement("button",{className:"btn ghost",onClick:P,disabled:u==="saving"},"\u505C\u6B62"))),U.default.createElement("span",{className:"caption-resize",onPointerDown:Se,onPointerMove:Ve,onPointerUp:R,onPointerCancel:R,onDoubleClick:()=>Be(null),title:"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}))}var gt=ut(require("react"),1);var Fo={open:!1,options:null,resolve:null},Hr=new Set;function _n(){for(let r of Hr)r(Fo)}function bt(r){Fo.resolve&&Fo.resolve(!1);let i=typeof r=="string"?{message:r}:r||{};return new Promise(n=>{Fo={open:!0,options:i,resolve:n},_n()})}function Kn(r){return Hr.add(r),r(Fo),()=>Hr.delete(r)}function La(r){let i=Fo.resolve;Fo={open:!1,options:null,resolve:null},_n(),i&&i(!!r)}function Vr(){let[r,i]=(0,gt.useState)({open:!1,options:null});if((0,gt.useEffect)(()=>Kn(i),[]),(0,gt.useEffect)(()=>{if(!r.open)return;let N=b=>{b.key==="Escape"&&La(!1),b.key==="Enter"&&La(!0)};return document.addEventListener("keydown",N),()=>document.removeEventListener("keydown",N)},[r.open]),!r.open)return null;let n=r.options||{},p=n.title||"",u=String(n.message||""),g=n.confirmLabel||"\u786E\u5B9A",m=n.cancelLabel||"\u53D6\u6D88";return gt.default.createElement("div",{className:"confirm-overlay",role:"dialog","aria-modal":"true","aria-label":p||"\u786E\u8BA4"},gt.default.createElement("div",{className:"confirm-card"},p?gt.default.createElement("h3",{className:"confirm-title"},p):null,gt.default.createElement("p",{className:"confirm-message"},u),gt.default.createElement("div",{className:"confirm-actions"},gt.default.createElement("button",{type:"button",className:"confirm-btn",onClick:()=>La(!1)},m),gt.default.createElement("button",{type:"button",className:`confirm-btn is-primary ${n.danger?"is-danger":""}`,onClick:()=>La(!0)},g))))}function Kr(r){if(!r||!r.length)return 0;let i=0;for(let n=0;n<r.length;n+=1)i+=r[n]*r[n];return Math.sqrt(i/r.length)}function _r(r){return Math.round((Number(r)||0)*1e3)/1e3}var ci=/blackhole|loopback|vb-?audio|vb-?cable|stereo ?mix|立体声混音|soundflower|virtual|existential|parrot|oray/i,ui=/microphone|麦克风|mic\b/i;function Wn(r){let i=String(r?.label||""),n=String(r?.deviceId||""),p=0;return ci.test(i)&&(p+=100),ui.test(i)&&(p-=10),i||(p-=5),(n==="default"||n==="communications")&&(p-=30),p}function Wr(r){let i=(r||[]).filter(n=>n&&n.kind==="audioinput"&&n.deviceId);return i.length?[...i].sort((n,p)=>Wn(p)-Wn(n))[0]:null}var hr=class{constructor({sampleRate:i=16e3,silenceMs:n=450,maxMs:p=6e3,minMs:u=400,prerollMs:g=300}={}){this.sampleRate=i,this.silenceMs=n,this.maxMs=p,this.minMs=u,this.prerollMs=g,this.total=0,this.noise=null,this.inSpeech=!1,this.preroll=[],this.segment=[],this.segmentStart=0,this.silence=0,this.lastVoiced=0,this.firstVoiced=0}get threshold(){let i=this.noise===null?.005:this.noise;return Math.max(.005,Math.min(.05,i*2.5))}get seconds(){return this.total/this.sampleRate}push(i){let n=[];if(!i||!i.length)return n;let p=this.total;this.total+=i.length;let u=Kr(i);this.noise===null&&(this.noise=u);let g=u>=this.threshold;if(!this.inSpeech)return g?(this.segment=this.preroll.slice(),this.segmentStart=this.segment.length?this.segment[0].at:p,this.preroll=[],this.segment.push({at:p,data:i}),this.inSpeech=!0,this.silence=0,this.firstVoiced=p,this.lastVoiced=this.total,n):(this.noise=this.noise*.9+u*.1,this.preroll.push({at:p,data:i}),this.trimPreroll(),n);this.segment.push({at:p,data:i}),g?(this.silence=0,this.lastVoiced=this.total):this.silence+=i.length;let m=(this.total-this.segmentStart)/this.sampleRate*1e3;if(this.silence/this.sampleRate*1e3>=this.silenceMs){let b=this.cut("silence");return b&&n.push(b),n}if(m>=this.maxMs){let b=this.cut("max");b&&n.push(b)}return n}flush(){if(!this.inSpeech)return[];let i=this.cut("flush");return i?[i]:[]}peekSamples(i=6){if(!this.inSpeech||!this.segment.length||(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3<350)return null;let p=this.segment.reduce((L,B)=>L+B.data.length,0),u=Math.round(i*this.sampleRate),g=Math.min(p,u),m=p-g,N=new Float32Array(g),b=0,D=0;for(let L of this.segment){let B=L.data.length;if(b+B<=m){b+=B;continue}let P=Math.max(0,m-b),T=P>0?L.data.subarray(P):L.data;N.set(T,D),D+=T.length,b+=B}return N}cut(i){let n=this.segmentStart/this.sampleRate,p=(this.lastVoiced-this.segmentStart)/this.sampleRate,u=this.segment.reduce((D,L)=>D+L.data.length,0),g=new Float32Array(u),m=0;for(let D of this.segment)g.set(D.data,m),m+=D.data.length;let N=Math.max(n+.2,n+Math.min(p+.12,u/this.sampleRate)),b=(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3;return this.inSpeech=!1,this.segment=[],this.silence=0,i==="silence"&&b<this.minMs?null:{samples:g,start:_r(n),end:_r(N),seconds:_r(N-n),reason:i}}trimPreroll(){let i=Math.round(this.prerollMs/1e3*this.sampleRate),n=0;for(let p=this.preroll.length-1;p>=0;p-=1)if(n+=this.preroll[p].data.length,n>i){this.preroll=this.preroll.slice(p);return}}};function qn(r,i=16e3){let n=r instanceof Float32Array?r:Float32Array.from(r||[]),p=new ArrayBuffer(44+n.length*2),u=new DataView(p),g=(N,b)=>{for(let D=0;D<b.length;D+=1)u.setUint8(N+D,b.charCodeAt(D))};g(0,"RIFF"),u.setUint32(4,36+n.length*2,!0),g(8,"WAVE"),g(12,"fmt "),u.setUint32(16,16,!0),u.setUint16(20,1,!0),u.setUint16(22,1,!0),u.setUint32(24,i,!0),u.setUint32(28,i*2,!0),u.setUint16(32,2,!0),u.setUint16(34,16,!0),g(36,"data"),u.setUint32(40,n.length*2,!0);let m=44;for(let N=0;N<n.length;N+=1){let b=Math.max(-1,Math.min(1,n[N]));u.setInt16(m,b<0?b*32768:b*32767,!0),m+=2}return new Uint8Array(p)}var gi=`
class PodwaveTap extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0]
    const channel = input && input[0]
    if (channel && channel.length) this.port.postMessage(channel.slice(0))
    return true
  }
}
registerProcessor('podwave-tap', PodwaveTap)
`;async function Xn(){if(!navigator.mediaDevices?.enumerateDevices)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u8BFB\u4E0D\u5230\u97F3\u9891\u8BBE\u5907\u5217\u8868\uFF08\u9700\u8981\u5B89\u5168\u4E0A\u4E0B\u6587\uFF09");return(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="audioinput")}async function Yn({deviceId:r="",onSegment:i,onLevel:n,segmenterOptions:p={}}={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u62FF\u4E0D\u5230\u97F3\u9891\u8F93\u5165\u63A5\u53E3");let u;try{u=await navigator.mediaDevices.getUserMedia({audio:{...r?{deviceId:{exact:r}}:{},channelCount:1,echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1})}catch(T){if(T?.name==="OverconstrainedError"&&r)u=await navigator.mediaDevices.getUserMedia({audio:!0,video:!1});else throw new Error(vi(T))}let g;try{g=new AudioContext({sampleRate:16e3})}catch{g=new AudioContext}let m=g.sampleRate||16e3,N=new hr({...p,sampleRate:m}),b=T=>{i?.({wav:qn(T.samples,m),start:T.start,end:T.end,seconds:T.seconds,reason:T.reason})},D=T=>{if(T){n?.(Kr(T));for(let k of N.push(T))b(k)}},L=g.createMediaStreamSource(u),B;try{let T=URL.createObjectURL(new Blob([gi],{type:"application/javascript"}));await g.audioWorklet.addModule(T),URL.revokeObjectURL(T),B=new AudioWorkletNode(g,"podwave-tap",{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:"explicit"}),B.port.onmessage=k=>D(k.data)}catch{B=g.createScriptProcessor(2048,1,1),B.onaudioprocess=T=>D(new Float32Array(T.inputBuffer.getChannelData(0)))}let P=g.createGain();return P.gain.value=0,L.connect(B),B.connect(P),P.connect(g.destination),await g.resume().catch(()=>{}),{label:u.getAudioTracks()[0]?.label||"",sampleRate:m,async stop(){try{for(let T of N.flush())b(T)}catch{}try{B.port&&(B.port.onmessage=null),B.onaudioprocess=null}catch{}for(let T of[L,B,P])try{T.disconnect()}catch{}for(let T of u.getTracks())T.stop();await g.close().catch(()=>{})}}}function vi(r){let i=String(r?.name||"");return i==="NotAllowedError"||i==="SecurityError"?"\u6CA1\u6709\u97F3\u9891\u6743\u9650\u3002\u5728\u7CFB\u7EDF\u91CC\u5141\u8BB8 DSH \u4F7F\u7528\u9EA6\u514B\u98CE/\u97F3\u9891\u8F93\u5165\u4E4B\u540E\u518D\u8BD5":i==="NotFoundError"||i==="DevicesNotFoundError"?"\u627E\u4E0D\u5230\u8FD9\u4E2A\u97F3\u9891\u8BBE\u5907\u3002\u5148\u88C5\u865A\u62DF\u58F0\u5361\uFF08macOS \u7528 BlackHole\uFF09\uFF0C\u518D\u56DE\u6765\u9009\u5B83":i==="NotReadableError"?"\u8FD9\u4E2A\u8BBE\u5907\u88AB\u522B\u7684\u7A0B\u5E8F\u5360\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A\u8F93\u5165\u8BBE\u5907\u8BD5\u8BD5":r?.message||"\u6253\u4E0D\u5F00\u97F3\u9891\u8BBE\u5907"}var v=ut(require("react"),1),Je="/podwave/api";async function Mt(r){let i=await fetch(r),n=await i.json().catch(()=>({}));if(!i.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return n}async function ma(r,i){let n=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i||{})}),p=await n.json().catch(()=>({}));if(!n.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${n.status}\uFF09`);return p}function Gn(r){let i=Math.max(0,Math.round(Number(r)||0)),n=Math.floor(i/3600),p=Math.floor(i%3600/60);return n?`${n} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function Zn(r){if(!r)return"";let i=new Date(r);return Number.isNaN(i.getTime())?"":`${i.getFullYear()}/${i.getMonth()+1}/${i.getDate()}`}function qr({onPlay:r,currentId:i}){let[n,p]=(0,v.useState)(null),[u,g]=(0,v.useState)(""),[m,N]=(0,v.useState)(""),[b,D]=(0,v.useState)(""),[L,B]=(0,v.useState)(""),[P,T]=(0,v.useState)(0),[k,A]=(0,v.useState)(!1),[W,K]=(0,v.useState)(""),[ie,H]=(0,v.useState)(""),[Te,Ce]=(0,v.useState)([]),[Be,De]=(0,v.useState)(!1),[Fe,pe]=(0,v.useState)(null),[ve,ye]=(0,v.useState)([]),[Se,Ve]=(0,v.useState)(null),[R,le]=(0,v.useState)(!1),[M,j]=(0,v.useState)(""),[J,we]=(0,v.useState)(null),[Ee,oe]=(0,v.useState)(!1),[ne,Xe]=(0,v.useState)(null),[me,Tt]=(0,v.useState)(!1),je=(0,v.useCallback)(async(f=!1)=>{De(!0);try{let F=await Mt(`${Je}/xyz/subscriptions${f?"?refresh=1":""}`);Ce(F.items||[])}catch(F){ce(F)}finally{De(!1)}},[]);function ce(f){let F=String(f?.message||"");if(F.includes("\u767B\u5F55\u5DF2\u8FC7\u671F")||F.includes("\u767B\u5F55\u5DF2\u5931\u6548")){p(Dt=>({...Dt||{},loggedIn:!1})),Ce([]),pe(null),ye([]),K(""),g("\u5C0F\u5B87\u5B99\u767B\u5F55\u5DF2\u8FC7\u671F\u3002\u6253\u5F00\u5C0F\u5B87\u5B99 App \u786E\u8BA4\u5DF2\u767B\u5F55\uFF0C\u518D\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u91CD\u65B0\u8FDE\u63A5\u3002");return}g(Le(F))}function Le(f){return f?f.includes("\u8BF7\u5347\u7EA7")?"\u5C0F\u5B87\u5B99\u7684\u77ED\u4FE1\u63A5\u53E3\u8981\u6C42\u65B0\u7248\u5BA2\u6237\u7AEF\u9A8C\u8BC1\uFF0C\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8BFB\u53D6 App \u7684\u767B\u5F55\u6001\u3002":f:"\u767B\u5F55\u5931\u8D25"}async function w(){try{await ma(`${Je}/xyz/open-web`,{})}catch(f){ce(f)}}(0,v.useEffect)(()=>{Mt(`${Je}/xyz/status`).then(f=>{p(f),f.loggedIn&&je()}).catch(f=>ce(f)),Mt(`${Je}/xyz/local-app`).then(f=>Xe(f)).catch(()=>Xe({available:!1}))},[je]),(0,v.useEffect)(()=>{if(!P)return;let f=setInterval(()=>T(F=>Math.max(0,F-1)),1e3);return()=>clearInterval(f)},[P]);async function Q(){if(g(""),!/^1\d{10}$/.test(b.trim())){g("\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7");return}N("send");try{let f=await ma(`${Je}/xyz/auth/send-code`,{phone:b.trim(),areaCode:"+86"});T(60),f.devCode&&g(`\u5F00\u53D1\u6A21\u5F0F\u9A8C\u8BC1\u7801\uFF1A${f.devCode}`)}catch(f){ce(f)}finally{N("")}}async function ue(){if(g(""),!b.trim()||!L.trim()){g("\u8BF7\u586B\u5199\u624B\u673A\u53F7\u548C\u9A8C\u8BC1\u7801");return}N("login");try{await ma(`${Je}/xyz/auth/login`,{phone:b.trim(),code:L.trim(),areaCode:"+86"});let f=await Mt(`${Je}/xyz/status`);p(f),await je()}catch(f){ce(f)}finally{N("")}}async function Ye(){if(g(""),!W.trim()){g("\u8BF7\u7C98\u8D34 refresh token \u6216 access token");return}N("token");try{await ma(`${Je}/xyz/auth/token`,{refreshToken:W.trim(),deviceId:ie.trim()});let f=await Mt(`${Je}/xyz/status`);p(f),K(""),await je()}catch(f){ce(f)}finally{N("")}}async function at(){g("");try{if(!navigator.clipboard?.readText)throw new Error("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34");let f=await navigator.clipboard.readText();if(!f.trim())throw new Error("\u526A\u8D34\u677F\u662F\u7A7A\u7684");K(f.trim())}catch(f){g(f?.message||"\u8BFB\u53D6\u526A\u8D34\u677F\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34")}}async function _e(){g(""),N("app");try{await ma(`${Je}/xyz/auth/from-app`,{});let f=await Mt(`${Je}/xyz/status`);p(f),await je(!0)}catch(f){ce(f)}finally{Mt(`${Je}/xyz/local-app`).then(f=>Xe(f)).catch(()=>{}),N("")}}async function Ke(){N("logout");try{await ma(`${Je}/xyz/auth/logout`,{}),p({loggedIn:!1}),Ce([]),pe(null),ye([])}catch(f){ce(f)}finally{N("")}}async function xe(f){pe(f),ye([]),Ve(null),le(!0),g("");try{let F=await Mt(`${Je}/xyz/podcast/${encodeURIComponent(f.pid)}/episodes?limit=30`);ye(F.items||[]),Ve(F.loadMoreKey||null)}catch(F){ce(F)}finally{le(!1)}}async function O(){if(!(!Fe||!Se||R)){le(!0);try{let f=new URLSearchParams({limit:"30",loadMoreKey:Se}),F=await Mt(`${Je}/xyz/podcast/${encodeURIComponent(Fe.pid)}/episodes?${f}`);ye(Dt=>[...Dt,...F.items||[]]),Ve(F.loadMoreKey||null)}catch(f){ce(f)}finally{le(!1)}}}async function ae(f){N(`play:${f.eid}`),g("");try{await r(f)}catch(F){ce(F)}finally{N("")}}async function fe(){if(g(""),!M.trim()){g("\u8BF7\u7C98\u8D34\u64AD\u5BA2\u94FE\u63A5\u6216 24 \u4F4D pid");return}oe(!0);try{let f=M.trim();if(/\/episode\//i.test(f)){let F=await Mt(`${Je}/xyz/public/episode?url=${encodeURIComponent(f)}`);we({pid:F.podcast.pid,title:F.podcast.title,author:F.podcast.author,episodes:[F.episode]})}else{let F=await Mt(`${Je}/xyz/public/podcast?url=${encodeURIComponent(f)}`);we(F.podcast)}}catch(f){ce(f)}finally{oe(!1)}}async function Ge(f){N(`pplay:${f.eid}`),g("");try{await r({...f,public:!0})}catch(F){ce(F)}finally{N("")}}return n?n.loggedIn?Fe?v.default.createElement("div",{className:"xyz-panel"},v.default.createElement("div",{className:"xyz-head"},v.default.createElement("button",{className:"btn ghost",onClick:()=>{pe(null),ye([])}},"\u2190 \u8FD4\u56DE\u8BA2\u9605"),v.default.createElement("div",{className:"xyz-podcast-title"},Fe.title)),R&&ve.length===0?v.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u5355\u96C6\u2026"):null,v.default.createElement("div",{className:"xyz-eps"},ve.map(f=>v.default.createElement("div",{key:f.eid,className:`xyz-ep ${i===`xyz${f.eid}`?"is-current":""}`},v.default.createElement("div",{className:"xyz-ep-main"},v.default.createElement("div",{className:"xyz-ep-title"},f.title),v.default.createElement("div",{className:"xyz-ep-meta"},Zn(f.pubDate)," \xB7 ",Gn(f.duration),f.hasTranscript?v.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,f.hasTranslation?v.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),v.default.createElement("button",{className:"btn primary",disabled:m===`play:${f.eid}`,onClick:()=>ae(f)},m===`play:${f.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E"))),!R&&ve.length===0?v.default.createElement("p",{className:"xyz-hint"},"\u8FD9\u4E2A\u64AD\u5BA2\u6682\u65F6\u6CA1\u6709\u53EF\u64AD\u653E\u7684\u5355\u96C6\u3002"):null,Se?v.default.createElement("button",{className:"btn ghost xyz-more",disabled:R,onClick:O},R?"\u52A0\u8F7D\u4E2D\u2026":"\u52A0\u8F7D\u66F4\u591A"):null),u?v.default.createElement("p",{className:"xyz-error"},u):null):v.default.createElement("div",{className:"xyz-panel"},v.default.createElement("div",{className:"xyz-head"},v.default.createElement("div",null,v.default.createElement("div",{className:"xyz-podcast-title"},"\u5C0F\u5B87\u5B99"),v.default.createElement("div",{className:"xyz-hint"},n.profile?.nickname?`\u5DF2\u767B\u5F55\uFF1A${n.profile.nickname}`:"\u5DF2\u767B\u5F55",(n.profile?.avatar,""))),v.default.createElement("div",{className:"xyz-head-actions"},v.default.createElement("button",{className:"btn ghost",disabled:Be,onClick:()=>je(!0)},Be?"\u5237\u65B0\u4E2D\u2026":"\u5237\u65B0\u8BA2\u9605"),v.default.createElement("button",{className:"btn ghost",disabled:m==="logout",onClick:Ke},"\u9000\u51FA\u767B\u5F55"))),Be?v.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u8BA2\u9605\u2026"):null,v.default.createElement("div",{className:"xyz-subs"},Te.map(f=>v.default.createElement("button",{key:f.pid,className:"xyz-sub-card",onClick:()=>xe(f)},f.cover?v.default.createElement("img",{className:"xyz-cover",src:f.cover,alt:"",loading:"lazy"}):v.default.createElement("div",{className:"xyz-cover xyz-cover-empty"}),v.default.createElement("div",{className:"xyz-sub-text"},v.default.createElement("div",{className:"xyz-sub-title"},f.title),v.default.createElement("div",{className:"xyz-sub-meta"},f.author||""))))),!Be&&Te.length===0?v.default.createElement("p",{className:"xyz-hint"},"\u8FD8\u6CA1\u6709\u8BA2\u9605\u64AD\u5BA2\uFF0C\u5148\u53BB\u5C0F\u5B87\u5B99 App \u8BA2\u9605\u51E0\u4E2A\u5427\u3002"):null,u?v.default.createElement("p",{className:"xyz-error"},u):null):v.default.createElement("div",{className:"xyz-panel"},v.default.createElement("div",{className:"xyz-login"},v.default.createElement("h2",null,"\u8FDE\u63A5\u5C0F\u5B87\u5B99"),v.default.createElement("p",{className:"xyz-notice"},"\u5C0F\u5B87\u5B99\u6CA1\u6709\u5F00\u653E API\u3002\u63D2\u4EF6\u8BFB\u53D6\u4F60\u8D26\u53F7\u7684\u767B\u5F55\u6001\u6765\u540C\u6B65\u8BA2\u9605\u5E76\u5728\u7EBF\u64AD\u653E\uFF0Ctoken \u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002 \u7B2C\u4E09\u65B9\u63A5\u53E3\u6709\u6781\u5C0F\u6982\u7387\u89E6\u53D1\u98CE\u63A7\uFF0C\u8BF7\u81EA\u884C\u5224\u65AD\u662F\u5426\u4F7F\u7528\u3002"),v.default.createElement("div",{className:"xyz-actions"},v.default.createElement("button",{className:"btn primary",disabled:m==="app",onClick:_e},m==="app"?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u53D6\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6001")),v.default.createElement("p",{className:"xyz-hint"},ne===null?"\u6B63\u5728\u68C0\u67E5\u672C\u673A\u5C0F\u5B87\u5B99 App\u2026":ne.available?`\u5DF2\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6570\u636E${ne.deviceId?`\uFF08\u8BBE\u5907 ${ne.deviceId.slice(0,8)}\u2026\uFF09`:""}\uFF0C\u70B9\u4E0A\u9762\u6309\u94AE\u5373\u53EF\u8FDE\u63A5\uFF0C\u4E0D\u7528\u518D\u5F00\u7F51\u9875\u6216\u6309 F12\u3002`:`${ne.reason||"\u6CA1\u6709\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99\u767B\u5F55\u6001"}\u3002\u5728\u5C0F\u5B87\u5B99 App \u91CC\u767B\u5F55\u540E\u56DE\u5230\u8FD9\u91CC\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002`),v.default.createElement("button",{className:"xyz-link",onClick:()=>Tt(f=>!f)},me?"\u6536\u8D77\u624B\u52A8\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5\uFF08\u7F51\u9875\u7248\u590D\u5236 token / \u9A8C\u8BC1\u7801\u767B\u5F55\uFF09"),me?v.default.createElement(v.default.Fragment,null,v.default.createElement("ol",{className:"xyz-steps"},v.default.createElement("li",null,"\u70B9\u4E0B\u9762\u6309\u94AE\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875\u7248\uFF0C\u767B\u5F55\u3002"),v.default.createElement("li",null,"\u6309 F12 \u6253\u5F00\u5F00\u53D1\u8005\u5DE5\u5177\uFF0C\u5207\u5230 Network \u9762\u677F\uFF0C\u5237\u65B0\u9875\u9762\u3002"),v.default.createElement("li",null,"\u70B9\u4EFB\u610F\u4E00\u4E2A web-api.xiaoyuzhoufm.com \u7684\u8BF7\u6C42\uFF0C\u5728 Request Headers \u91CC\u590D\u5236 ",v.default.createElement("code",null,"x-jike-refresh-token"),"\uFF08\u62FF\u4E0D\u5230\u5C31\u590D\u5236 ",v.default.createElement("code",null,"x-jike-access-token"),"\uFF0C\u4E5F\u80FD\u4E34\u65F6\u7528\uFF09\u3002"),v.default.createElement("li",null,"\u7C98\u8D34\u5230\u4E0B\u9762\uFF0C\u70B9\u300C\u8FDE\u63A5\u300D\u3002")),v.default.createElement("div",{className:"xyz-actions"},v.default.createElement("button",{className:"btn ghost",onClick:w},"\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875")),v.default.createElement("div",{className:"xyz-advanced"},v.default.createElement("label",null,v.default.createElement("span",null,"refresh token \u6216 access token"),v.default.createElement("input",{value:W,onChange:f=>K(f.target.value),placeholder:"x-jike-refresh-token / x-jike-access-token"}),v.default.createElement("button",{className:"xyz-link",type:"button",onClick:at},"\u4ECE\u526A\u8D34\u677F\u7C98\u8D34")),v.default.createElement("label",null,v.default.createElement("span",null,"device id\uFF08\u53EF\u9009\uFF0C\u6362\u8BBE\u5907\u65F6\u586B\uFF09"),v.default.createElement("input",{value:ie,onChange:f=>H(f.target.value),placeholder:"x-jike-device-id"})),v.default.createElement("button",{className:"btn primary",disabled:m==="token",onClick:Ye},m==="token"?"\u9A8C\u8BC1\u4E2D\u2026":"\u8FDE\u63A5")),v.default.createElement("button",{className:"xyz-link",onClick:()=>A(f=>!f)},k?"\u6536\u8D77":"\u624B\u673A\u9A8C\u8BC1\u7801\u767B\u5F55\uFF08\u5C0F\u5B87\u5B99\u53EF\u80FD\u5DF2\u9650\u5236\uFF0C\u6210\u529F\u7387\u4F4E\uFF09"),k?v.default.createElement(v.default.Fragment,null,v.default.createElement("div",{className:"xyz-fields"},v.default.createElement("label",null,v.default.createElement("span",null,"\u624B\u673A\u53F7"),v.default.createElement("input",{value:b,onChange:f=>D(f.target.value),placeholder:"11 \u4F4D\u624B\u673A\u53F7",inputMode:"numeric"})),v.default.createElement("button",{className:"btn ghost",disabled:m==="send"||P>0,onClick:Q},P>0?`${P}s \u540E\u91CD\u53D1`:m==="send"?"\u53D1\u9001\u4E2D\u2026":"\u53D1\u9001\u9A8C\u8BC1\u7801")),v.default.createElement("div",{className:"xyz-fields"},v.default.createElement("label",null,v.default.createElement("span",null,"\u9A8C\u8BC1\u7801"),v.default.createElement("input",{value:L,onChange:f=>B(f.target.value),placeholder:"\u77ED\u4FE1\u9A8C\u8BC1\u7801",inputMode:"numeric"})),v.default.createElement("button",{className:"btn primary",disabled:m==="login",onClick:ue},m==="login"?"\u767B\u5F55\u4E2D\u2026":"\u767B\u5F55"))):null):null,v.default.createElement("div",{className:"xyz-public"},v.default.createElement("h3",null,"\u4E0D\u767B\u5F55\u4E5F\u80FD\u542C\uFF1A\u516C\u5F00\u64AD\u5BA2"),v.default.createElement("p",{className:"xyz-hint"},"\u7C98\u8D34\u5C0F\u5B87\u5B99\u64AD\u5BA2\u94FE\u63A5\uFF08/podcast/\u2026\uFF09\u6216\u5355\u96C6\u94FE\u63A5\uFF08/episode/\u2026\uFF09\uFF0C\u53EF\u76F4\u63A5\u5728\u7EBF\u64AD\u653E\u5E76\u4E0B\u8F7D\u8F6C\u5199\u516C\u5F00\u5355\u96C6\u3002"),v.default.createElement("div",{className:"xyz-fields"},v.default.createElement("label",null,v.default.createElement("span",null,"\u64AD\u5BA2\u94FE\u63A5 / pid"),v.default.createElement("input",{value:M,onChange:f=>j(f.target.value),placeholder:"https://www.xiaoyuzhoufm.com/podcast/\u2026"})),v.default.createElement("button",{className:"btn ghost",disabled:Ee,onClick:fe},Ee?"\u52A0\u8F7D\u4E2D\u2026":"\u6D4F\u89C8")),J?v.default.createElement("div",{className:"xyz-eps"},v.default.createElement("div",{className:"xyz-ep-title"},J.title,v.default.createElement("span",{className:"xyz-hint"}," \xB7 ",J.author)),J.episodes.map(f=>v.default.createElement("div",{key:f.eid,className:`xyz-ep ${i===`xyz${f.eid}`?"is-current":""}`},v.default.createElement("div",{className:"xyz-ep-main"},v.default.createElement("div",{className:"xyz-ep-title"},f.title),v.default.createElement("div",{className:"xyz-ep-meta"},Zn(f.pubDate)," \xB7 ",Gn(f.duration),f.hasTranscript?v.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,f.hasTranslation?v.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),v.default.createElement("button",{className:"btn primary",disabled:m===`pplay:${f.eid}`,onClick:()=>Ge(f)},m===`pplay:${f.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E")))):null),u?v.default.createElement("p",{className:"xyz-error"},u):null)):v.default.createElement("div",{className:"xyz-panel"},v.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u8BFB\u53D6\u5C0F\u5B87\u5B99\u767B\u5F55\u72B6\u6001\u2026"))}var _=ut(require("react"),1);var Pa="/podwave/api";async function mi(r){let i=await fetch(r),n=await i.json().catch(()=>({}));if(!i.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return n}function Jr({items:r=[],onRefresh:i,onFlash:n}){let[p,u]=(0,_.useState)(""),[g,m]=(0,_.useState)(null),[N,b]=(0,_.useState)(!1),[D,L]=(0,_.useState)(!1),B=(0,_.useCallback)(async k=>{u(k),b(!0);try{let A=await mi(`${Pa}/live/history/${encodeURIComponent(k)}`);m(A.item||null)}catch(A){n?.(A.message||"\u8BFB\u53D6\u5931\u8D25"),m(null)}finally{b(!1)}},[n]);(0,_.useEffect)(()=>{p&&!r.some(k=>k.id===p)&&(u(""),m(null))},[r,p]);let P=async k=>{if(await bt({title:"\u5220\u9664\u8BB0\u5F55",message:"\u5220\u9664\u8FD9\u6761\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55\uFF1F\u4F1A\u540C\u65F6\u5220\u9664\u5BF9\u5E94\u7684 JSON / SRT / MD \u6587\u4EF6\u3002",confirmLabel:"\u5220\u9664"}))try{if(!(await fetch(`${Pa}/live/history/${encodeURIComponent(k)}`,{method:"DELETE"})).ok)throw new Error("\u5220\u9664\u5931\u8D25");p===k&&(u(""),m(null)),await i?.(),n?.("\u5DF2\u5220\u9664\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55")}catch(A){n?.(A.message||"\u5220\u9664\u5931\u8D25")}},T=async()=>{if(!g?.lines?.length)return;let k=g.target||"zh",A=g.lines.map(W=>{let K=Qe(W.start),ie=W.translations?.[k]||W.translations?.zh||W.translations?.en||"";return ie?`${K} ${W.text}
${" ".repeat(K.length+1)}${ie}`:`${K} ${W.text}`}).join(`
`);try{await navigator.clipboard.writeText(A),L(!0),setTimeout(()=>L(!1),1600)}catch{n?.("\u590D\u5236\u5931\u8D25")}};if(g){let k=g.target||"zh";return _.default.createElement("section",{className:"live-history-detail"},_.default.createElement("div",{className:"detail-top"},_.default.createElement("button",{className:"back-link",onClick:()=>{u(""),m(null)}},"\u2190 \u8FD4\u56DE\u5B9E\u65F6\u8BB0\u5F55"),_.default.createElement("div",{className:"live-history-actions"},_.default.createElement("a",{className:"btn ghost",href:`${Pa}/live/history/${encodeURIComponent(g.id)}/export?format=srt`},"\u5BFC\u51FA .srt"),_.default.createElement("a",{className:"btn ghost",href:`${Pa}/live/history/${encodeURIComponent(g.id)}/export?format=md`},"\u5BFC\u51FA .md"),_.default.createElement("button",{className:"btn ghost",onClick:T},D?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"),_.default.createElement("button",{className:"btn ghost danger",onClick:()=>P(g.id)},"\u5220\u9664"))),_.default.createElement("h2",{className:"live-history-title"},g.title),_.default.createElement("p",{className:"live-history-sub"},"\u5171 ",g.lines?.length||0," \u53E5 \xB7 ",ua(g.createdAt)),_.default.createElement("div",{className:"live-history-lines"},(g.lines||[]).map(A=>{let W=A.translations?.[k]||A.translations?.zh||A.translations?.en||"";return _.default.createElement("div",{key:A.id,className:"live-history-line"},_.default.createElement("span",{className:"seg-time"},Qe(A.start)),_.default.createElement("span",{className:"seg-text"},A.text,W?_.default.createElement("span",{className:"seg-trans"},W):null))})))}return _.default.createElement("section",{className:"live-history-panel"},N?_.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u8BB0\u5F55\u2026"):null,!N&&r.length===0?_.default.createElement("div",{className:"empty"},_.default.createElement("p",null,"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55"),_.default.createElement("p",{className:"empty-hint"},"\u70B9\u53F3\u4E0A\u89D2\u300C\u5B9E\u65F6\u5B57\u5E55\u300D\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF1B\u5F00\u542F\u300C\u505C\u6B62\u65F6\u81EA\u52A8\u4FDD\u5B58\u300D\u540E\uFF0C\u6BCF\u6B21\u7ED3\u675F\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\uFF0C\u65B9\u4FBF\u56DE\u770B\u548C\u5BFC\u51FA\u3002")):null,!N&&r.length>0?_.default.createElement("div",{className:"live-history-list"},r.map(k=>_.default.createElement("div",{key:k.id,className:"live-history-card",role:"button",tabIndex:0,onClick:()=>B(k.id),onKeyDown:A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),B(k.id))}},_.default.createElement("div",{className:"live-history-card-main"},_.default.createElement("div",{className:"live-history-card-title"},k.title),_.default.createElement("div",{className:"live-history-card-meta"},ua(k.createdAt)," \xB7 ",k.lines," \u53E5",k.durationSec?` \xB7 ${Da(k.durationSec)}`:""),k.preview?_.default.createElement("div",{className:"live-history-card-preview"},k.preview):null),_.default.createElement("div",{className:"live-history-card-ops",onClick:A=>A.stopPropagation()},_.default.createElement("a",{className:"mini-link",href:`${Pa}/live/history/${encodeURIComponent(k.id)}/export?format=md`},"\u5BFC\u51FA MD"),_.default.createElement("button",{className:"mini-link",onClick:()=>P(k.id)},"\u5220\u9664"))))):null)}var jo=require("react"),wr="podwave:themeMode",br=new Set(["system","light","dark"]);function es(r){return br.has(r)?r:"system"}function Qn(){try{let r=window.localStorage?.getItem(wr);return r?es(r):"system"}catch{return"system"}}function Xr(r){try{if(!window.localStorage)return;r==="system"?window.localStorage.removeItem(wr):window.localStorage.setItem(wr,r)}catch{}}function fi(r){let i=String(r||"").match(/rgba?\(([^)]+)\)/);if(!i)return null;let n=i[1].split(",").map(u=>Number.parseFloat(u));if(n.length<3||n.length>3&&n[3]===0)return null;let p=u=>{let g=u/255;return g<=.03928?g/12.92:((g+.055)/1.055)**2.4};return .2126*p(n[0])+.7152*p(n[1])+.0722*p(n[2])}function hi(){if(typeof document>"u")return null;for(let r of[document.body,document.documentElement]){if(!r)continue;let i=getComputedStyle(r).backgroundColor,n=fi(i);if(n!==null)return n}return null}function Rn(){if(typeof document>"u")return"dark";let r=hi();if(r!==null)return r>.5?"light":"dark";let i=[document.documentElement.className,document.documentElement.dataset.theme,document.body?.className].filter(Boolean).join(" ").toLowerCase();return/\blight\b/.test(i)?"light":/\bdark\b/.test(i)?"dark":window.matchMedia?.("(prefers-color-scheme: light)")?.matches?"light":"dark"}function bi(r,{persistRemote:i=!0}={}){let n=es(r);return Xr(n),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:theme-mode",{detail:{mode:n}})),i&&typeof fetch=="function"&&fetch("/podwave/api/ui-settings",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({themeMode:n})}).then(p=>p.ok?p.json():null).then(p=>{p&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:p}))}).catch(()=>{}),n}function Ia(){let[r,i]=(0,jo.useState)(Rn),[n,p]=(0,jo.useState)(Qn);(0,jo.useEffect)(()=>{let m=()=>i(Rn());m();let N=new MutationObserver(m);N.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.body&&N.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]});let b=window.matchMedia?.("(prefers-color-scheme: light)"),D=window.matchMedia?.("(prefers-color-scheme: dark)");b?.addEventListener?.("change",m),D?.addEventListener?.("change",m);let L=k=>{let A=k?.detail?.mode;br.has(A)&&p(A)},B=k=>{let A=k?.detail?.themeMode;br.has(A)&&(Xr(A),p(A))},P=k=>{k.key===wr&&p(Qn())};window.addEventListener("podwave:theme-mode",L),window.addEventListener("podwave:ui-settings",B),window.addEventListener("storage",P);let T=!1;return fetch("/podwave/api/ui-settings").then(k=>k.ok?k.json():null).then(k=>{T||!k||br.has(k.themeMode)&&(Xr(k.themeMode),p(k.themeMode))}).catch(()=>{}),()=>{T=!0,N.disconnect(),b?.removeEventListener?.("change",m),D?.removeEventListener?.("change",m),window.removeEventListener("podwave:theme-mode",L),window.removeEventListener("podwave:ui-settings",B),window.removeEventListener("storage",P)}},[]);let u=(0,jo.useCallback)(m=>{let N=bi(m);p(N)},[]);return{theme:n==="system"?r:n,mode:n,systemTheme:r,setMode:u}}function ts(){return Ia().theme}function Aa(r){return String(r||"").replace(/\\/g,"/").replace(/^\/+|\/+$/g,"")}function os(r,i){let n=Aa(i),p=n?`${n}/`:"",u=new Map;for(let g of r){let m=Aa(g?.rel);if(!m||p&&!m.startsWith(p))continue;let b=m.slice(p.length).split("/")[0];if(!b)continue;let D=p?`${p}${b}`:b,L=u.get(D)||{rel:D,name:b,count:0};L.count+=1,u.set(D,L)}return[...u.values()].sort((g,m)=>g.name.localeCompare(m.name,"zh-Hans-CN"))}function as(r,i){let n=[{rel:"",label:r}],p=Aa(i);if(!p)return n;let u="";for(let g of p.split("/").filter(Boolean))u=u?`${u}/${g}`:g,n.push({rel:u,label:g});return n}function rs(r,i){let n=Aa(i);if(!n)return[...r];let p=`${n}/`;return r.filter(u=>{let g=Aa(u?.rel);return g===n||g.startsWith(p)})}var fa=[{id:"coral",label:"\u6731\u7EA2"},{id:"amber",label:"\u7425\u73C0"},{id:"emerald",label:"\u7FE0\u7EFF"},{id:"teal",label:"\u9752\u84DD"},{id:"blue",label:"\u94B4\u84DD"},{id:"purple",label:"\u7D2B\u7F57\u5170"},{id:"pink",label:"\u73AB\u7C89"},{id:"slate",label:"\u77F3\u677F\u7070"}];function ns(r=[],i=[],n={}){let p=new Set(i.map(m=>m.id)),u=new Map(i.map(m=>[m.id,[]])),g=[];for(let m of r){let N=n?.[m];N&&p.has(N)?u.get(N).push(m):g.push(m)}return{groups:i.map(m=>({tag:m,folders:u.get(m.id)||[]})),ungrouped:g}}function ss(r=[],i={},{folder:n,targetFolder:p="",position:u="after",targetTagId:g}={}){let m=i?.[n]||"";if(!n||!r.includes(n))return{folders:[...r],folderTagMap:{...i},tagId:m,changed:!1};let N=[...r],b=m;if(p){if(p===n||!r.includes(p))return{folders:[...r],folderTagMap:{...i},tagId:m,changed:!1};b=i?.[p]||"";let P=r.filter(A=>A!==n),T=P.indexOf(p),k=u==="before"?T:T+1;P.splice(k,0,n),N=P}else if(g!==void 0){if(b=String(g||""),b===m)return{folders:[...r],folderTagMap:{...i},tagId:m,changed:!1};let P=r.filter(A=>A!==n),T=-1;for(let A=0;A<P.length;A+=1)(i?.[P[A]]||"")===b&&(T=A);let k=T>=0?T+1:P.length;P.splice(k,0,n),N=P}else return{folders:[...r],folderTagMap:{...i},tagId:m,changed:!1};let D={...i};b?D[n]=b:delete D[n];let B=N.length!==r.length||N.some((P,T)=>P!==r[T])||b!==m;return{folders:N,folderTagMap:D,tagId:b,changed:B}}function is(r){if(r.type==="download")return r.status==="done"?"\u5DF2\u4E0B\u8F7D":r.status==="error"||r.status==="interrupted"?r.error||"\u4E0B\u8F7D\u5931\u8D25":`\u4E0B\u8F7D\u4E2D${r.progress?` ${r.progress}%`:""}`;let i=r.progress?.percent,n=r.chunks?.total?` \xB7 ${r.chunks.done}/${r.chunks.total} \u5757`:"";return r.status==="done"?`\u5B8C\u6210${r.lineCount?` \xB7 ${r.lineCount} \u884C`:""}${r.language?` \xB7 ${r.language}`:""}`:r.status==="error"||r.status==="interrupted"?r.error||"\u5931\u8D25":r.status==="cancelled"?r.error||"\u5DF2\u53D6\u6D88":r.status==="queued"?"\u6392\u961F\u4E2D":`${r.stage==="translating"?"\u81EA\u52A8\u7FFB\u8BD1\u4E2D":r.stage==="diarizing"?"\u8BC6\u522B\u8BF4\u8BDD\u4EBA":r.stage==="merging"?"\u5408\u5E76\u5B57\u5E55":r.stage==="preparing"?"\u51C6\u5907\u97F3\u9891":r.stage==="cancelling"?"\u6B63\u5728\u53D6\u6D88":"\u8F6C\u5199\u4E2D"}${i!=null?` ${i}%`:""}${n}`}var E="/podwave/api",Uo="application/x-podwave-folder",wi=[.5,.75,1,1.25,1.5,1.75,2],xi=t.default.memo(function({visible:i,progress:n,currentId:p,playing:u,batchMode:g,selected:m,onOpenEpisode:N,onToggleSelected:b,onToggleFavorite:D}){return t.default.createElement("div",{className:"episode-list"},i.map((L,B)=>{let P=n[L.id],T=P&&L.duration?P.position/L.duration:0,k=T>=.97,A=Math.min(100,Math.max(0,T*100)),W=p===L.id;return t.default.createElement("button",{key:L.id,className:`row ${W?"is-current":""} ${k?"is-finished":""} ${g&&m.includes(L.id)?"is-selected":""}`,onClick:()=>g?b(L.id):N(L,!0)},t.default.createElement("span",{className:"col-index row-index"},g?m.includes(L.id)?t.default.createElement("span",{className:"row-check"},t.default.createElement(Y,{name:"check",size:14})):null:W&&u?t.default.createElement("span",{className:"playing-bars"},t.default.createElement("i",null),t.default.createElement("i",null),t.default.createElement("i",null)):B+1),t.default.createElement("span",{className:"row-main"},t.default.createElement(va,{item:L,size:40}),t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},L.title),t.default.createElement("span",{className:"row-meta"},t.default.createElement("span",{className:"row-meta-text"},L.artist,L.album?` \xB7 ${L.album}`:""," \xB7 ",ua(L.mtime)),L.hasTranscript?t.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,L.hasTranslation?t.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null))),t.default.createElement("span",{className:"col-duration row-duration"},Da(L.duration)),t.default.createElement("span",{className:`row-star ${L.favorite?"is-on":""}`,role:"button",title:L.favorite?"\u53D6\u6D88\u6536\u85CF":"\u6536\u85CF",onClick:K=>{K.stopPropagation(),D(L)}},"\u2605"),t.default.createElement("span",{className:"col-progress row-progress"},k?t.default.createElement("span",{className:"finished-mark"},t.default.createElement(Y,{name:"check",size:14})," \u5DF2\u64AD\u5B8C"):A>0?t.default.createElement("span",{className:"mini-track"},t.default.createElement("span",{style:{width:`${A}%`}})):null))}))});async function $e(r){let i=await fetch(r);if(!i.ok){let n=await i.json().catch(()=>({}));throw new Error(n.error||i.statusText)}return i.json()}async function Z(r,i,n){let p=await fetch(r,{method:i,headers:n?{"Content-Type":"application/json"}:void 0,body:n?JSON.stringify(n):void 0});if(!p.ok){let u=await p.json().catch(()=>({}));throw new Error(u.error||p.statusText)}return p.json()}async function yi(r,i=1200){let n=await createImageBitmap(r),p=Math.min(1,i/Math.max(n.width,n.height)),u=Math.max(1,Math.round(n.width*p)),g=Math.max(1,Math.round(n.height*p)),m=document.createElement("canvas");m.width=u,m.height=g;let N=m.getContext("2d");N.fillStyle="#16161a",N.fillRect(0,0,u,g),N.drawImage(n,0,0,u,g),typeof n.close=="function"&&n.close();let b=await new Promise(D=>m.toBlob(D,"image/jpeg",.9));if(!b)throw new Error("\u8FD9\u5F20\u56FE\u8BFB\u4E0D\u51FA\u6765\uFF0C\u6362\u4E00\u5F20\u8BD5\u8BD5");return b}function Yr(){let{mode:r,setMode:i}=Ia(),[n,p]=(0,t.useState)([]),[u,g]=(0,t.useState)([]),[m,N]=(0,t.useState)({}),[b,D]=(0,t.useState)(""),[L,B]=(0,t.useState)(""),P=(0,t.useRef)(!1),[T,k]=(0,t.useState)(!1),A=(0,t.useRef)(null),[W,K]=(0,t.useState)([]),[ie,H]=(0,t.useState)({}),[Te,Ce]=(0,t.useState)({}),[Be,De]=(0,t.useState)(!1),[Fe,pe]=(0,t.useState)(""),[ve,ye]=(0,t.useState)("coral"),[Se,Ve]=(0,t.useState)(""),[R,le]=(0,t.useState)(""),M=(0,t.useRef)(!1),[j,J]=(0,t.useState)(""),[we,Ee]=(0,t.useState)(""),oe=(0,t.useRef)(""),[ne,Xe]=(0,t.useState)(null),[me,Tt]=(0,t.useState)({}),[je,ce]=(0,t.useState)({running:!1}),[Le,w]=(0,t.useState)({rate:1,volume:.9,lastEpisodeId:null}),[Q,ue]=(0,t.useState)(!1),[Ye,at]=(0,t.useState)(!1),[_e,Ke]=(0,t.useState)(0),[xe,O]=(0,t.useState)(0),[ae,fe]=(0,t.useState)(0),[Ge,f]=(0,t.useState)(!1),[F,Dt]=(0,t.useState)(""),[Ho,Vo]=(0,t.useState)([]),[ho,Ba]=(0,t.useState)("recent"),[Re,bo]=(0,t.useState)("all"),[re,vt]=(0,t.useState)(""),[Fa,Rt]=(0,t.useState)(""),[Ht,_o]=(0,t.useState)("all"),[Ze,wt]=(0,t.useState)(null),[G,wo]=(0,t.useState)(null),[xt,We]=(0,t.useState)(!1),[mt,Et]=(0,t.useState)(0),[lt,eo]=(0,t.useState)(0),[Ko,ha]=(0,t.useState)(!0),[ba,Vt]=(0,t.useState)(!1),[xo,et]=(0,t.useState)(""),[yo,rt]=(0,t.useState)(""),[X,Lt]=(0,t.useState)(null),[Pe,nt]=(0,t.useState)("none"),[Wo,ko]=(0,t.useState)(null),[_t,xr]=(0,t.useState)(null),ja=(0,t.useRef)(new Set),[qo,Ua]=(0,t.useState)(15),[No,Ha]=(0,t.useState)({width:null,height:null}),[Jo,$o]=(0,t.useState)(null),wa=(0,t.useRef)(null),[xa,se]=(0,t.useState)(!1),[Xo,Yo]=(0,t.useState)(0),[Va,Pt]=(0,t.useState)(""),[zo,to]=(0,t.useState)(!1),[Go,oo]=(0,t.useState)(!0),[Zr,ya]=(0,t.useState)(null),[ke,Kt]=(0,t.useState)("zh"),[Zo,_a]=(0,t.useState)(!0),[yt,st]=(0,t.useState)({status:"none"}),[It,Ka]=(0,t.useState)([]),[Wa,Qo]=(0,t.useState)(""),[ee,ka]=(0,t.useState)(!1),[he,Co]=(0,t.useState)(!1),[dt,qa]=(0,t.useState)(null),[Ro,kt]=(0,t.useState)(!1),[pt,So]=(0,t.useState)([]),[ao,Mo]=(0,t.useState)(!1),[tt,Wt]=(0,t.useState)([]),[Nt,At]=(0,t.useState)(null),[ea,ta]=(0,t.useState)(""),[Ja,Xa]=(0,t.useState)([]),[ge,$t]=(0,t.useState)("idle"),[Ya,Ot]=(0,t.useState)([]),[yr,qt]=(0,t.useState)(""),[kr,oa]=(0,t.useState)(""),[Na,zt]=(0,t.useState)(0),[Ga,$a]=(0,t.useState)(0),[Za,Qa]=(0,t.useState)(0),[aa,To]=(0,t.useState)(""),[Jt,Bt]=(0,t.useState)(!1),[Xt,ro]=(0,t.useState)(!1),[Qr,ra]=(0,t.useState)(null),[na,Ra]=(0,t.useState)(!0),[Nr,no]=(0,t.useState)(!1),[Do,s]=(0,t.useState)(.78),[d,x]=(0,t.useState)(18),[be,Ct]=(0,t.useState)(780),[so,io]=(0,t.useState)("bilingual"),Ie=(0,t.useRef)(null),Yt=(0,t.useRef)(""),Ue=(0,t.useRef)(null),te=(0,t.useRef)(null),sa=(0,t.useRef)(null),it=(0,t.useRef)(0),Ft=(0,t.useRef)(Le),Eo=(0,t.useRef)(0),Rr=(0,t.useRef)(0),en=(0,t.useRef)(0),tn=(0,t.useRef)(0),ps=(0,t.useRef)(!1),$r=(0,t.useRef)(!1),ia=(0,t.useRef)(null),lo=(0,t.useRef)([]),er=(0,t.useRef)(!1),Gt=(0,t.useRef)(""),He=(0,t.useRef)([]),zr=(0,t.useRef)(0),za=(0,t.useRef)(0),po=(0,t.useRef)(0),on=(0,t.useRef)(!0),an=(0,t.useRef)(0),rn=(0,t.useRef)(ke),nn=(0,t.useRef)(Zo);(0,t.useEffect)(()=>{at(!1),Ze&&oo(!0)},[Ze]),(0,t.useEffect)(()=>{Ft.current=Le},[Le]),(0,t.useEffect)(()=>{te.current=G},[G]),(0,t.useEffect)(()=>{sa.current=X},[X]),(0,t.useEffect)(()=>{it.current=lt},[lt]),(0,t.useEffect)(()=>{rn.current=ke},[ke]),(0,t.useEffect)(()=>{nn.current=Zo},[Zo]);let co=(0,t.useCallback)(async()=>{try{let e=await $e(`${E}/live/history`);Ka(Array.isArray(e?.items)?e.items:[])}catch{}},[]);(0,t.useEffect)(()=>{co()},[co]),(0,t.useEffect)(()=>{let e=!1;return $e(`${E}/transcribe/settings`).then(a=>{e||xr(a||null)}).catch(()=>{}),()=>{e=!0}},[]),(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let a=await $e(`${E}/ui-settings`);!e&&a&&(ka(!!a.sidebarCollapsed),Number.isFinite(Number(a.subtitleSize))&&Ua(Number(a.subtitleSize)),Ha({width:Number.isFinite(Number(a.transcriptW))&&a.transcriptW!==null?Number(a.transcriptW):null,height:Number.isFinite(Number(a.transcriptH))&&a.transcriptH!==null?Number(a.transcriptH):null}),Number.isFinite(Number(a.episodeLeftW))&&a.episodeLeftW!==null&&$o(Number(a.episodeLeftW)),typeof a.autoShowTranslation=="boolean"&&_a(a.autoShowTranslation),(a.translateTarget===""||a.translateTarget==="zh"||a.translateTarget==="en")&&Kt(a.translateTarget))}catch{}})(),()=>{e=!0}},[]);let uo=(0,t.useCallback)(e=>{fetch(`${E}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})},[]),sn=(0,t.useCallback)(e=>{let a=Math.max(12,Math.min(42,Math.round(Number(e)||15)));Ua(a),uo({subtitleSize:a})},[uo]),ln=(0,t.useCallback)((e,a,l)=>{let c={width:e??null,height:a??null};Ha(c),l&&uo({transcriptW:c.width,transcriptH:c.height})},[uo]),tr=(0,t.useRef)(null),dn=(0,t.useRef)(null),pn=e=>{let a=tr.current;return a?Math.round(Math.min(460,Math.max(140,a.width+(e.clientX-a.startX)))):null},cs=e=>{if(e.button!==void 0&&e.button!==0)return;let a=dn.current;a&&(e.preventDefault(),tr.current={startX:e.clientX,width:a.getBoundingClientRect().width},e.currentTarget.setPointerCapture?.(e.pointerId))},us=e=>{let a=pn(e);a!=null&&$o(a)},cn=e=>{if(!tr.current)return;let a=pn(e);tr.current=null,e.currentTarget.releasePointerCapture?.(e.pointerId),a!=null&&($o(a),uo({episodeLeftW:a}))},gs=()=>{$o(null),uo({episodeLeftW:null})},vs=()=>wa.current?.click(),ms=async e=>{if(!(!e||!Ze)){se(!0);try{let a=await yi(e),l=await fetch(`${E}/episodes/${encodeURIComponent(Ze)}/cover`,{method:"POST",headers:{"content-type":"image/jpeg"},body:a});if(!l.ok){let c=await l.json().catch(()=>({}));throw new Error(c.error||"\u6362\u5C01\u9762\u5931\u8D25")}await Me(),S("\u5C01\u9762\u5DF2\u66F4\u65B0")}catch(a){S(String(a.message||a))}finally{se(!1)}}},fs=async()=>{if(Ze){se(!0);try{let e=await fetch(`${E}/episodes/${encodeURIComponent(Ze)}/cover`,{method:"DELETE"});if(!e.ok){let a=await e.json().catch(()=>({}));throw new Error(a.error||"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762\u5931\u8D25")}await Me(),S("\u5DF2\u6062\u590D\u9ED8\u8BA4\u5C01\u9762")}catch(e){S(String(e.message||e))}finally{se(!1)}}},un=(0,t.useCallback)(()=>{ka(e=>{let a=!e;return fetch(`${E}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({sidebarCollapsed:a})}).catch(()=>{}),a})},[]),S=(0,t.useCallback)(e=>{rt(e),window.clearTimeout(tn.current),tn.current=window.setTimeout(()=>rt(""),2600)},[]);(0,t.useEffect)(()=>{if(ge!=="listening"&&ge!=="asking")return;$a(Date.now());let e=window.setInterval(()=>$a(Date.now()),1e3);return()=>window.clearInterval(e)},[ge]),(0,t.useEffect)(()=>{if(ge!=="listening")return;let e=window.setInterval(()=>Qa(zr.current),200);return()=>window.clearInterval(e)},[ge]),(0,t.useEffect)(()=>{if(ge!=="listening"||Xt)return;let e=window.setInterval(()=>{let a=Date.now()-(za.current||0);a>6e3&&He.current.length===0?To("\u6CA1\u6536\u5230\u58F0\u97F3\u3002\u7CFB\u7EDF\u8F93\u51FA\u8981\u9009\u300C\u591A\u8F93\u51FA\u8BBE\u5907\u300D\uFF08\u626C\u58F0\u5668 + BlackHole 2ch\uFF09\uFF0C\u53EA\u9009\u626C\u58F0\u5668\u7684\u8BDD\u63D2\u4EF6\u542C\u4E0D\u5230"):a<1500&&To("")},1200);return()=>window.clearInterval(e)},[ge,Xt]);let Zt=(0,t.useCallback)(e=>{fetch(`${E}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"update",payload:e})}).catch(()=>{})},[]),gn=(0,t.useCallback)(async()=>{if(!er.current){er.current=!0;try{for(;lo.current.length;){let e=lo.current.shift(),a=Gt.current;if(!a)break;try{let l=await fetch(`${E}/live/segment?session=${encodeURIComponent(a)}&start=${e.start}&end=${e.end}`,{method:"POST",headers:{"content-type":"audio/wav"},body:e.wav}),c=await l.json().catch(()=>({}));if(!l.ok)throw new Error(c.error||l.statusText);if(c.lines?.length){He.current=[...He.current,...c.lines],Ot(He.current);let C=He.current,h=C[C.length-1],y=C[C.length-2];Zt({text:h?.text||"",translation:h?.translations?.zh||h?.translations?.en||"",previous:y?.text||"",previousTranslation:y?.translations?.zh||y?.translations?.en||"",status:"listening",hint:""})}qt(c.lastError||"")}catch(l){qt(l.message||String(l))}}}finally{er.current=!1}}},[Zt]),Ei=(0,t.useCallback)(e=>{Number.isFinite(Number(e.opacity))&&s(Number(e.opacity)),Number.isFinite(Number(e.fontSize))&&x(Number(e.fontSize)),Number.isFinite(Number(e.width))&&Ct(Number(e.width)),Zt(e),window.clearTimeout(an.current),an.current=window.setTimeout(()=>{Z(`${E}/live/settings`,"PUT",e).catch(()=>{})},600)},[Zt]),Lo=(0,t.useCallback)(async e=>{$t("saving");let a=Gt.current;Gt.current="",fetch(`${E}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{});try{(await Z(`${E}/live/stop`,"POST",{session:a,save:!!e})).saved?(co(),S("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u5728\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u67E5\u770B")):S("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u7ED3\u675F")}catch(l){S(`\u7ED3\u675F\u5B9E\u65F6\u5B57\u5E55\u5931\u8D25\uFF1A${l.message||l}`)}finally{fetch(`${E}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{}),Bt(!1),ro(!1),no(!1),po.current=0,lo.current=[],He.current=[],$t("idle"),Ot([]),Qo(""),qt(""),oa(""),zt(0)}},[S,co]),vn=(0,t.useCallback)(async()=>{if(Xt){try{await Z(`${E}/live/tap`,"POST",{action:"stop",keep:!0})}catch{}try{let l=await $e(`${E}/live/lines?since=${po.current}`);Array.isArray(l?.lines)&&l.lines.length&&(He.current=[...He.current,...l.lines],Ot(He.current),po.current=He.current[He.current.length-1]?.id||po.current)}catch{}He.current.length?await Lo(na):await Lo(!1);return}let e=ia.current;ia.current=null,e&&await e.stop().catch(()=>{});let a=Date.now()+5e3;for(;(lo.current.length||er.current)&&Date.now()<a;)await new Promise(l=>setTimeout(l,150));He.current.length&&!Jt?$t("asking"):await Lo(He.current.length?na:!1)},[Lo,Jt,na,Xt]);(0,t.useEffect)(()=>{if(!Xt&&!Jt||ge!=="listening")return;let e=!1,a=window.setInterval(async()=>{try{let l=await $e(`${E}/live/lines?since=${po.current}`);if(e)return;if(Xt){let c=!1,C=[...He.current];if(Array.isArray(l?.lines)&&l.lines.length){for(let h of l.lines)C.some(y=>y.id===h.id)||C.push(h);c=!0}if(Array.isArray(l?.recent)&&l.recent.length)for(let h of l.recent){let y=C.findIndex(q=>q.id===h.id);y>=0&&h.translations&&JSON.stringify(C[y].translations)!==JSON.stringify(h.translations)&&(C[y]={...C[y],translations:h.translations},c=!0)}c&&(He.current=C,Ot(C),po.current=C[C.length-1]?.id||po.current),Qo(typeof l?.draft=="string"?l.draft:""),["original","bilingual","translation"].includes(l?.displayMode)&&io(l.displayMode),Number.isFinite(Number(l?.level))&&(zr.current=Number(l.level),Number(l.level)>.004&&(za.current=Date.now())),typeof l?.hint=="string"&&l.hint!==aa&&To(l.hint),l?.lastError&&qt(String(l.lastError))}if(l?.alive===!1){let c=ia.current;ia.current=null,c&&c.stop().catch(()=>{}),Gt.current="",lo.current=[],po.current=0,He.current=[],Ot([]),Qo(""),Bt(!1),ro(!1),no(!1),$t("idle"),oa(""),zt(0),To(""),co()}}catch{}},500);return()=>{e=!0,window.clearInterval(a)}},[Xt,Jt,ge,aa,co]);let hs=(0,t.useCallback)(e=>{["original","bilingual","translation"].includes(e)&&(io(e),Zt({displayMode:e}),Z(`${E}/live/settings`,"PUT",{displayMode:e}).catch(()=>{}))},[Zt]),mn=(0,t.useCallback)(async(e={})=>{try{let a=Number.isFinite(Number(e.opacity))?Number(e.opacity):.78,l=Number.isFinite(Number(e.fontSize))?Number(e.fontSize):18,c=Number.isFinite(Number(e.width))?Number(e.width):780,C=Number.isFinite(Number(e.height))&&Number(e.height)>=88?Number(e.height):0,h=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";s(a),x(l),Ct(c),io(h);let y=await Z(`${E}/live/window`,"POST",{action:"open"});if(y?.ok)return Bt(!0),Zt({text:"",status:"listening",hint:"\u542C\u7740\u5462\uFF0C\u64AD\u653E\u58F0\u97F3\u5C31\u4F1A\u51FA\u5B57\u5E55",opacity:a,fontSize:l,width:c,height:C,displayMode:h,saveOnStop:on.current}),!0;Bt(!1),y?.error&&S(`\u72EC\u7ACB\u5B57\u5E55\u7A97\u6CA1\u6253\u5F00\uFF0C\u5B57\u5E55\u663E\u793A\u5728\u5361\u7247\u91CC\uFF1A${y.error}`)}catch{Bt(!1)}return!1},[S,Zt]),bs=(0,t.useCallback)(async()=>{if(!(ge==="starting"||ge==="listening")){qt(""),Ot([]),He.current=[],$t("starting");try{let e=await $e(`${E}/live`);Ra(e.saveOnStop!==!1),on.current=e.saveOnStop!==!1;let a=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";if(io(a),!e.ready)throw new Error("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u7EBF\u4E0A\u8BED\u97F3\u8BC6\u522B\u901A\u9053\u3002\u8BF7\u5148\u5728 DSH \u767B\u5F55 DeepSeek \u8D26\u53F7\uFF0C\u6216\u5728\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u68C0\u67E5\u8F6C\u5199\u901A\u9053");let l=e.deviceId||"",c=e.deviceLabel||"";if(!l){let q=await Xn().catch(()=>[]),Ae=Wr(q);Ae&&(l=Ae.deviceId,c=Ae.label||"")}if(e.tap?.supported!==!1&&e.source!=="browser"){no(!0);try{let q=await Z(`${E}/live/tap`,"POST",{target:e.target||"zh",displayMode:a,chunkMs:200});if(q?.ok){ra(q),ro(!0),Gt.current=q.session?.id||"",oa("\u7CFB\u7EDF\u97F3\u9891"),zt(Date.now()),$t("listening"),za.current=Date.now(),await mn(e)||no(!1);return}no(!1),S(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${q?.error||"\u672A\u77E5\u539F\u56E0"}`)}catch(q){no(!1),S(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${q.message||q}`)}}ro(!1);let h=await Z(`${E}/live/start`,"POST",{target:e.target||"zh",displayMode:a});if(!h?.session?.id)throw new Error("\u5BBF\u4E3B\u6CA1\u7ED9\u51FA\u4F1A\u8BDD id");Gt.current=h.session.id;let y=await Yn({deviceId:l,onLevel:q=>{zr.current=q,q>.004&&(za.current=Date.now())},onSegment:q=>{lo.current.length>8&&lo.current.shift(),lo.current.push(q),gn()}});ia.current=y,oa(y.label||c||"\u7CFB\u7EDF\u58F0\u97F3"),zt(Date.now()),$t("listening"),za.current=Date.now(),await mn(e),l&&(l!==e.deviceId||(y.label||c)!==e.deviceLabel)&&Z(`${E}/live/settings`,"PUT",{deviceId:l,deviceLabel:y.label||c}).catch(()=>{})}catch(e){Gt.current&&Z(`${E}/live/stop`,"POST",{session:Gt.current,save:!1}).catch(()=>{}),Gt.current="",ia.current=null,$t("idle");let a=e.message||String(e);qt(a),S(`\u5B9E\u65F6\u5B57\u5E55\u6CA1\u8D77\u6765\uFF1A${a}`)}}},[S,ge,gn,Zt,qo]),Me=(0,t.useCallback)(async()=>{let e=await $e(`${E}/episodes`);return p(e.items||[]),g(e.folders||[]),N(e.folderNames||{}),K(e.folderTags||[]),H(e.folderTagMap||{}),Tt(e.progress||{}),ce(e.scan||{running:!1}),e},[]);(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let a=await $e(`${E}/health`).catch(()=>({}));a.mediaBase&&(Yt.current=a.mediaBase);let l=await $e(`${E}/state`);if(e)return;w(l.settings),g(l.folders||[]),N(l.folderNames||{}),K(l.folderTags||[]),H(l.folderTagMap||{});let c=await $e(`${E}/live/lines?since=0`).catch(()=>null);!e&&(c?.alive||c?.windowOpen||c?.running)&&(ro(!!c?.running),Bt(!!c?.windowOpen),zt(Date.now()),$t("listening"));let C=await Me();if(e)return;let h=l.settings?.lastEpisodeId,y=h?(C.items||[]).find(q=>q.id===h):null;if(y){wo(y),eo(y.duration||0);let q=C.progress?.[y.id]?.position||0;Eo.current=q>5?q:0,Et(Eo.current);let Ae=Ie.current;Ae&&(Ae.src=Yt.current?`${Yt.current}/episodes/${y.id}/audio`:`${E}/episodes/${y.id}/audio`,Ae.load(),Ae.playbackRate=l.settings?.rate||1,Ae.volume=l.settings?.volume??.9)}ha(!1),ps.current=!0}catch(a){e||(et(a.message),ha(!1))}})(),()=>{e=!0}},[Me]),(0,t.useEffect)(()=>{if(!je.running)return;let e=setInterval(()=>{Me().catch(()=>{})},1500);return()=>clearInterval(e)},[je.running,Me]),(0,t.useEffect)(()=>{let e=!1;if(Lt(null),ko(null),Pt(""),Yo(0),!G?.id)return nt("none"),()=>{e=!0};let a=G.id;return(async()=>{try{let l=await $e(`${E}/episodes/${a}/transcript`);if(e)return;if(nt(l.status),qa(l.status==="queued"||l.status==="running"?l:null),l.status==="done"&&l.transcript){if(Lt(l.transcript),nn.current&&!rn.current){let c=Object.keys(l.transcript.providers||{}).filter(C=>C&&C!=="_provider")[0]||(l.transcript.lines?.some(C=>C.translations?.zh)?"zh":l.transcript.lines?.some(C=>C.translations?.en)?"en":"");c&&Kt(c)}}else l.status==="queued"||l.status==="running"?(Yo(l.elapsedMs||0),l.transcript&&Lt(l.transcript)):l.status==="error"&&Pt(l.error||"\u8F6C\u5199\u5931\u8D25");ko(a)}catch(l){e||(Pt(l.message),ko(a))}})(),()=>{e=!0}},[G?.id]),(0,t.useEffect)(()=>{$e(`${E}/translate/settings`).then(ya).catch(()=>{})},[]),(0,t.useEffect)(()=>{let e=!1,a=G?.id;return!a||!ke?(st({status:"none"}),()=>{e=!0}):((async()=>{try{let l=await $e(`${E}/episodes/${a}/translate?target=${ke}`);e||st(l)}catch{e||st({status:"none"})}})(),()=>{e=!0})},[G?.id,ke]),(0,t.useEffect)(()=>{if(Pe!=="queued"&&Pe!=="running")return;let e=!1,a=setInterval(async()=>{let l=te.current?.id;if(l)try{let c=await $e(`${E}/episodes/${l}/transcript`);if(e)return;nt(c.status),qa(c.status==="queued"||c.status==="running"?c:null),Yo(c.elapsedMs||0),(c.status==="queued"||c.status==="running")&&c.transcript?Lt(c.transcript):c.status==="done"&&c.transcript?(Lt(c.transcript),to(!0),Me().catch(()=>{}),S("\u8F6C\u5199\u5B8C\u6210")):c.status==="error"&&Pt(c.error||"\u8F6C\u5199\u5931\u8D25")}catch{}},2e3);return()=>{e=!0,clearInterval(a)}},[Pe,S]),(0,t.useEffect)(()=>{if(yt.status!=="running"&&yt.status!=="queued")return;let e=!1,a=async c=>{let C=await $e(`${E}/episodes/${c}/translate?target=${ke}`);if(!e){st(C),C.status==="done"&&(Me().catch(()=>{}),S("\u7FFB\u8BD1\u5B8C\u6210"));try{let h=await $e(`${E}/episodes/${c}/transcript`);!e&&h.transcript&&Lt(h.transcript)}catch{}}},l=setInterval(()=>{let c=te.current?.id;c&&a(c).catch(()=>{})},2e3);return()=>{e=!0,clearInterval(l)}},[yt.status,ke,S]);let Ca=(0,t.useMemo)(()=>pt.filter(e=>e.status==="queued"||e.status==="running"),[pt]),fn=Ca.length>0,hn=(0,t.useCallback)(async()=>{let e=await $e(`${E}/jobs`);return So(e.items||[]),e.items||[]},[]);(0,t.useEffect)(()=>{let e=!1,a=async()=>{try{let c=await $e(`${E}/jobs`);e||So(c.items||[])}catch{}};a();let l=setInterval(a,Ro||fn?2500:2e4);return()=>{e=!0,clearInterval(l)}},[Ro,fn]),(0,t.useEffect)(()=>{let e=new Set(pt.filter(l=>l.type==="transcribe"&&l.status==="done").map(l=>`${l.key}:${l.finishedAt||""}`));if(A.current===null){A.current=e;return}let a=!1;for(let l of e)if(!A.current.has(l)){a=!0;break}A.current=e,a&&Me().catch(()=>{})},[pt,Me]);let Po=(0,t.useCallback)((e,a,l,c=!1)=>{if(!e)return;let C=Date.now();!c&&C-en.current<4e3||(en.current=C,Z(`${E}/progress/${e}`,"PUT",{position:a,duration:l}).catch(()=>{}),Tt(h=>({...h,[e]:{position:a,duration:l,updatedAt:C}})))},[]),go=(0,t.useCallback)(e=>{w(a=>({...a,...e})),Z(`${E}/settings`,"PATCH",e).catch(()=>{})},[]);(0,t.useEffect)(()=>{if(!xt||!G||Wo!==G.id||_t?.realtime===!1||_t?.provider==="local"||Pe==="done"||Pe==="queued"||Pe==="running"||X&&!X.partial)return;let e=G.id;ja.current.has(e)||(ja.current.add(e),Z(`${E}/episodes/${e}/transcribe`,"POST",{realtime:!0}).then(a=>{a?.status==="queued"&&nt("queued")}).catch(()=>{}))},[xt,G,Wo,X,Pe,_t]);let Sa=(0,t.useCallback)(async()=>{let e=te.current;if(!e)return;Pt(""),to(!0);let a=sa.current,l=!!a&&!a.partial;if(l){let c=Array.isArray(a.lines)?a.lines.length:0,C=(_t?.provider||"api")==="api",h=[`\u91CD\u65B0\u8F6C\u5199\u8FD9\u4E00\u96C6\uFF1F\u73B0\u6709\u5B57\u5E55\uFF08${c} \u884C\uFF09\u4F1A\u88AB\u8986\u76D6\u3002`,"",C?"\u8D70\u4E91\u7AEF\u8F6C\u5199\uFF0C\u4F1A\u91CD\u65B0\u8BA1\u8D39\u4E00\u6B21\u3002":"\u8D70\u672C\u5730\u6A21\u578B\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u82B1\u94B1\uFF0C\u4F46\u4F1A\u5360 CPU/GPU\u3002"].join(`
`);if(!await bt({title:"\u91CD\u65B0\u8F6C\u5199",message:h,confirmLabel:"\u91CD\u65B0\u8F6C\u5199"}))return}try{let c=await Z(`${E}/episodes/${e.id}/transcribe`,"POST",l?{force:!0}:{});nt(c.status||"queued"),l&&S("\u91CD\u65B0\u8F6C\u5199\u5DF2\u5F00\u59CB")}catch(c){Pt(c.message)}},[S,_t]),ws=(0,t.useCallback)(()=>{if(Ze){oo(e=>!e);return}if(zo){to(!1);return}if(X||Pe==="queued"||Pe==="running"){to(!0);return}Sa()},[Ze,zo,X,Pe,Sa]),Cr=(0,t.useCallback)(async()=>{if(te.current)try{await Z(`${E}/episodes/${te.current.id}/transcribe/cancel`,"POST",{}),S("\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026")}catch(e){Pt(e.message)}},[S]),Sr=(0,t.useCallback)(async(e,a)=>{try{if(a==="cancel"){let c=await Z(`${E}/episodes/${e.episodeId}/transcribe/cancel`,"POST",{});c?.status==="none"?S("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):S(c?.status==="cancelling"?"\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026":"\u5DF2\u53D6\u6D88\u8F6C\u5199")}else a==="retry"?await Z(`${E}/episodes/${e.episodeId}/transcribe`,"POST",{resume:!0}):a==="clear"&&await Z(`${E}/jobs`,"DELETE",{key:e.key})}catch(c){S(`\u64CD\u4F5C\u5931\u8D25\uFF1A${c.message}`)}let l=await $e(`${E}/jobs`).catch(()=>({items:[]}));So(l.items||[])},[S]),Io=(0,t.useCallback)(async(e,{force:a=!1,openJobs:l=!1}={})=>{let c=[...new Set(e)];if(!c.length)return null;try{let C=await Z(`${E}/transcribe/batch`,"POST",a?{ids:c,force:!0}:{ids:c});if(await hn().catch(()=>{}),C.queued>0&&l&&kt(!0),C.queued===0&&C.errors?.length){let h=C.errors[0]?.error||"\u8F6C\u5199\u542F\u52A8\u5931\u8D25";et(h),S(h)}else S(`\u5DF2\u6392\u961F ${C.queued} \u96C6${C.skipped?`\uFF0C\u8DF3\u8FC7 ${C.skipped} \u96C6`:""}${C.errors?.length?`\uFF0C\u5931\u8D25 ${C.errors.length} \u96C6`:""}`);return Wt([]),Mo(!1),C}catch(C){return S(C.message),null}},[S,hn]),xs=(0,t.useCallback)(e=>{Wt(a=>a.includes(e)?a.filter(l=>l!==e):[...a,e])},[]),vo=(0,t.useCallback)(async(e,a,l)=>{try{let c=await Z(`${E}${e}`,a,l||{});return c?.transcript&&Lt(c.transcript),c}catch(c){return S(c.message),null}},[S]),bn=(0,t.useCallback)(e=>{At(e.id),ta(e.text),Xa([])},[]),wn=(0,t.useCallback)(async e=>{if(!X)return;await vo(`/episodes/${X.id}/transcript/lines/${e??Nt}`,"PUT",{text:ea})&&(At(null),S("\u8FD9\u4E00\u884C\u5DF2\u4FDD\u5B58"))},[X,Nt,ea,vo,S]),xn=(0,t.useCallback)(async(e,a)=>{if(!X)return;await vo(`/episodes/${X.id}/transcript/lines/${e??Nt}/split`,"POST",{offset:a})&&(At(null),S("\u5DF2\u62C6\u6210\u4E24\u884C"))},[X,Nt,vo,S]),yn=(0,t.useCallback)(async e=>{if(!X)return;await vo(`/episodes/${X.id}/transcript/lines/${e}/merge`,"POST",{})&&S("\u5DF2\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76")},[X,vo,S]),kn=(0,t.useCallback)(async()=>{if(!X)return;let e=await vo(`/episodes/${X.id}/transcript/resegment`,"POST",{});e&&(e.cleared?(st({status:"none",missing:e.after}),S(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C\uFF0C\u65E7\u8BD1\u6587\u5DF2\u5907\u4EFD\uFF0C\u9700\u8981\u91CD\u65B0\u7FFB\u8BD1`)):S(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C`))},[X,vo,S]),Nn=(0,t.useCallback)(async()=>{if(X)try{let e=await $e(`${E}/episodes/${X.id}/transcript/validate`);Xa(e.issues||[]),S(e.ok?"\u5B57\u5E55\u6821\u9A8C\u901A\u8FC7":`\u53D1\u73B0 ${(e.issues||[]).length} \u4E2A\u95EE\u9898`)}catch(e){S(e.message)}},[X,S]),or=(0,t.useCallback)(async()=>{let e=te.current?.id;if(!e)return;let a=await $e(`${E}/episodes/${e}/transcript`);a.transcript&&Lt(a.transcript)},[]),ar=(0,t.useCallback)(async(e=!1)=>{let a=te.current?.id,l=ke;if(!(!a||!l)&&!(!e&&(yt.status==="running"||yt.status==="queued"))){st({status:"running"});try{let c=await Z(`${E}/episodes/${a}/translate`,"POST",{target:l,force:e});st(c),c.skipped?S(c.reason||"\u8FD9\u4E00\u96C6\u4E0D\u9700\u8981\u7FFB\u8BD1"):c.status==="done"&&(await or(),S(e?"\u91CD\u65B0\u7FFB\u8BD1\u5B8C\u6210":"\u7FFB\u8BD1\u5B8C\u6210"))}catch(c){st(C=>({...C,status:"error",error:c.message}))}}},[ke,yt.status,or,S]),$n=(0,t.useCallback)(()=>ar(!1),[ar]),zn=(0,t.useCallback)(async()=>{await bt({title:"\u91CD\u65B0\u7FFB\u8BD1\u6574\u7BC7",message:`\u73B0\u6709\u7684 ${ke==="en"?"English":"\u4E2D\u6587"} \u8BD1\u6587\u4F1A\u88AB\u5168\u90E8\u8986\u76D6\u91CD\u7FFB\u4E00\u904D\uFF0C\u6309\u6574\u7BC7\u8BA1\u8D39\u3002
\u53EA\u60F3\u6539\u67D0\u4E00\u884C\u7684\u8BDD\uFF0C\u70B9\u90A3\u4E00\u884C\u7684 \u270E\uFF0C\u91CC\u9762\u6709\u300C\u91CD\u7FFB\u300D\u3002`,confirmLabel:"\u8986\u76D6\u91CD\u7FFB"})&&ar(!0)},[ar,ke]),Cn=(0,t.useCallback)(async e=>{let a=te.current?.id;if(!(!a||!ke||!e?.id))try{await Z(`${E}/episodes/${a}/translate/line`,"POST",{lineId:e.id,target:ke}),await or(),S("\u8FD9\u4E00\u884C\u5DF2\u91CD\u7FFB")}catch(l){S(l.message||"\u91CD\u7FFB\u5931\u8D25")}},[ke,or,S]),Sn=(0,t.useCallback)(e=>{let a=e||"";Kt(a),uo({translateTarget:a})},[uo]),ys=async()=>{if(de?.eid)try{await fetch(`${E}/xyz/open-web`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:`https://www.xiaoyuzhoufm.com/episode/${de.eid}`})})}catch{S("\u65E0\u6CD5\u6253\u5F00\u6D4F\u89C8\u5668")}},ks=(0,t.useCallback)(e=>{let a=!e.favorite;p(l=>l.map(c=>c.id===e.id?{...c,favorite:a}:c)),Z(`${E}/episodes/${e.id}/favorite`,"PUT",{favorite:a}).catch(l=>S(l.message))},[S]),Mn=async e=>{if(e.length&&await bt({title:"\u79FB\u9664\u5355\u96C6",message:`\u4ECE\u64AD\u653E\u5668\u79FB\u9664 ${e.length} \u96C6\uFF1F\u53EA\u5220\u7D22\u5F15\uFF0C\u4E0D\u4F1A\u52A8\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})){for(let a of e)try{await fetch(`${E}/episodes/${a}`,{method:"DELETE"})}catch{}p(a=>a.filter(l=>!e.includes(l.id))),Wt([]),e.includes(Ze)&&wt(null),S(`\u5DF2\u79FB\u9664 ${e.length} \u96C6\uFF0C\u6E90\u6587\u4EF6\u672A\u52A8`)}},ft=(0,t.useMemo)(()=>{let e=[...n];return ho==="title"?e.sort((a,l)=>a.title.localeCompare(l.title,"zh-Hans-CN")):ho==="duration"?e.sort((a,l)=>(l.duration||0)-(a.duration||0)):e.sort((a,l)=>l.mtime-a.mtime),e},[n,ho]),mo=re?Fa:"",rr=(0,t.useMemo)(()=>re?n.filter(e=>e.root===re):[],[n,re]),la=(0,t.useMemo)(()=>re?os(rr,mo):[],[rr,re,mo]),jt=(0,t.useMemo)(()=>{let e=F.trim().toLowerCase();return ft.filter(a=>{if(re&&a.root!==re||re&&(a.rel||"")!==mo||e&&!`${a.title} ${a.artist} ${a.album}`.toLowerCase().includes(e))return!1;let c=me[a.id]?.position||0,C=a.duration||0,h=C?c/C:0;return Re==="inprogress"?c>5&&h<.97:Re==="finished"?h>=.97:Ht==="unheard"?c<=5:Ht==="transcribed"?!!a.hasTranscript:Ht==="favorites"?!!a.favorite:!0})},[ft,F,Re,Ht,me,re,mo]),Ao=(0,t.useMemo)(()=>jt.filter(e=>!e.hasTranscript||e.partialTranscript),[jt]),Mr=(0,t.useMemo)(()=>n.filter(e=>{let a=me[e.id];return!a||!a.position||a.position<5?!1:e.duration?a.position/e.duration<.97:!0}).sort((e,a)=>(me[a.id]?.updatedAt||0)-(me[e.id]?.updatedAt||0)),[n,me]),Tn=(0,t.useMemo)(()=>Mr.slice(0,4),[Mr]),Ns=(0,t.useMemo)(()=>n.reduce((e,a)=>e+(a.duration||0),0),[n]),$s=Math.round(Ns/3600*10)/10,nr=(0,t.useCallback)(e=>e&&m[e]||ga(e),[m]),da=(0,t.useMemo)(()=>re?as(nr(re),mo):[],[re,nr,mo]),sr=re?da.length>1?da[da.length-1].label:nr(re):Re==="inprogress"?"\u7EE7\u7EED\u6536\u542C":Re==="finished"?"\u5DF2\u64AD\u5B8C":Re==="xyz"?"\u5C0F\u5B87\u5B99":Re==="live"?"\u5B9E\u65F6\u8BB0\u5F55":"\u5168\u90E8\u5355\u96C6",ir=(0,t.useMemo)(()=>new Set(Ca.filter(e=>e.type==="transcribe").map(e=>e.episodeId)),[Ca]),ot=(0,t.useMemo)(()=>re?rs(rr,mo):[],[re,rr,mo]),pa=(0,t.useMemo)(()=>ot.filter(e=>ir.has(e.id)),[ot,ir]),ct=(0,t.useMemo)(()=>ot.filter(e=>(!e.hasTranscript||e.partialTranscript)&&!ir.has(e.id)),[ot,ir]),de=Ze?n.find(e=>e.id===Ze)||(G?.id===Ze?G:null):null,zs=Ko?"\u6B63\u5728\u8BFB\u53D6\u5A92\u4F53\u5E93\u2026":Re==="live"?`${It.length} \u6761\u5DF2\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55`:je.running?"\u6B63\u5728\u626B\u63CF\u6587\u4EF6\u5939\u2026":re?`${jt.length} \u96C6${la.length?` \xB7 ${la.length} \u4E2A\u5B50\u6587\u4EF6\u5939`:""} \xB7 \u53EA\u770B\u8FD9\u4E00\u5C42`:`${jt.length} \u96C6 \xB7 \u5171 ${$s} \u5C0F\u65F6 \xB7 ${u.length} \u4E2A\u6587\u4EF6\u5939`,Li=(0,t.useMemo)(()=>G?ft.findIndex(e=>e.id===G.id):-1,[ft,G]),ca=(0,t.useCallback)(()=>{let e=Ie.current;if(e){if(!te.current){let a=jt[0]||ft[0];a&&Oo(a,!0);return}e.paused?e.play().catch(()=>{}):e.pause()}},[jt,ft]),Oo=(0,t.useCallback)((e,a=!0)=>{let l=Ie.current;if(!l||!e)return;if(te.current&&te.current.id===e.id){a&&ca();return}te.current&&!l.ended&&l.currentTime>1&&Po(te.current.id,l.currentTime,l.duration||it.current,!0),te.current=e,wo(e),wt(h=>h&&e.id),eo(e.duration||0);let c=me[e.id]?.position||0,C=c>5&&(!e.duration||c<e.duration-10)?c:0;Eo.current=C,Et(C),e.source==="xyz"?l.src=Yt.current?`${Yt.current}/xyz/${e.id.slice(3)}/audio`:`${E}/episodes/${e.id}/audio`:l.src=Yt.current?`${Yt.current}/episodes/${e.id}/audio`:`${E}/episodes/${e.id}/audio`,l.load(),l.playbackRate=Ft.current.rate||1,l.volume=Ft.current.volume??.9,a&&l.play().catch(()=>{}),go({lastEpisodeId:e.id})},[me,Po,go,ca]),Cs=(0,t.useCallback)(async e=>{let a=e.public?`${E}/xyz/public/play`:`${E}/xyz/episodes/${encodeURIComponent(e.eid)}/play`,l=e.public?{pid:e.pid,eid:e.eid}:{},c=await fetch(a,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(l)}),C=await c.json().catch(()=>({}));if(!c.ok)throw new Error(C.error||"\u6253\u5F00\u5355\u96C6\u5931\u8D25");await Me(),Oo(C.item,!0)},[Me,Oo]);(0,t.useEffect)(()=>{let e=F.trim();if(e.length<2){Vo([]);return}let a=window.setTimeout(()=>{$e(`${E}/search?q=${encodeURIComponent(e)}`).then(l=>Vo(Array.isArray(l.items)?l.items:[])).catch(()=>Vo([]))},250);return()=>window.clearTimeout(a)},[F]);let lr=(0,t.useCallback)((e,a=!0)=>{e&&(Oo(e,a),wt(e.id))},[Oo]),St=(0,t.useCallback)(e=>{let a=Ie.current;if(!a||!te.current)return;let l=Number(e);if(!Number.isFinite(l))return;let c=Number(it.current)||0,C=Number.isFinite(a.duration)&&a.duration>0?a.duration:c,h=Math.max(0,C>0?Math.min(l,C):l);try{a.currentTime=h}catch{Eo.current=h;return}Et(h),Po(te.current.id,h,C||c,!0)},[Po]),Ss=(0,t.useCallback)(e=>{let a=n.find(l=>l.id===e.episodeId);if(a){if(te.current?.id===e.episodeId){St(e.start),wt(a.id);return}Eo.current=e.start,lr(a,!1)}},[n,lr,St]),Dn=(0,t.useCallback)(e=>{let a=Ue.current;if(!a)return null;let l=a.getBoundingClientRect();return l.width?Math.min(1,Math.max(0,(e.clientX-l.left)/l.width)):null},[]),dr=(0,t.useCallback)(e=>{let a=Dn(e),l=Number.isFinite(it.current)&&it.current>0?it.current:Number.isFinite(Ie.current?.duration)?Ie.current.duration:0;a==null||!l||St(a*l)},[Dn,St]),Ms=(0,t.useCallback)(e=>{e.preventDefault(),$r.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}dr(e)},[dr]),Ts=(0,t.useCallback)(e=>{$r.current&&dr(e)},[dr]),En=(0,t.useCallback)(e=>{$r.current=!1;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},[]),Ds=(0,t.useCallback)(e=>{let a=Ie.current;if(!a)return;let l=e.shiftKey?30:5;e.key==="ArrowLeft"&&(e.preventDefault(),St((a.currentTime||0)-l)),e.key==="ArrowRight"&&(e.preventDefault(),St((a.currentTime||0)+l)),e.key==="Home"&&(e.preventDefault(),St(0)),e.key==="End"&&(e.preventDefault(),St(Number.isFinite(a.duration)?a.duration:0))},[St]),Ma=(0,t.useCallback)(e=>{let a=Ie.current;if(!a||!te.current)return;let l=Math.max(0,Math.min((a.currentTime||0)+e,(a.duration||it.current||0)-1));a.currentTime=l,Et(l)},[]),Tr=(0,t.useCallback)(e=>{if(!ft.length)return;let l=((te.current?ft.findIndex(c=>c.id===te.current.id):-1)+e+ft.length)%ft.length;Oo(ft[l],!0)},[ft,Oo]),Es=(0,t.useCallback)(e=>{let a=Ie.current;a&&(a.playbackRate=e),go({rate:e}),ue(!1)},[go]);(0,t.useEffect)(()=>{if(!Q)return;let e=a=>{a.type==="keydown"&&a.key!=="Escape"||a.type==="pointerdown"&&a.target.closest?.(".rate-wrap")||ue(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Q]),(0,t.useEffect)(()=>{if(!xe)return;let e=()=>{let l=Math.max(0,Math.round((xe-Date.now())/1e3));if(fe(l),l<=0){let c=Ie.current;c&&!c.paused&&c.pause(),O(0),Ke(0),S("\u7761\u7720\u5B9A\u65F6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C")}};e();let a=window.setInterval(e,1e3);return()=>window.clearInterval(a)},[xe,S]),(0,t.useEffect)(()=>{if(!Ge)return;let e=a=>{a.type==="keydown"&&a.key!=="Escape"||a.type==="pointerdown"&&a.target.closest?.(".sleep-wrap")||f(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Ge]);let Dr=(0,t.useCallback)(e=>{if(f(!1),e==="off"){O(0),Ke(0),fe(0);return}if(e==="end"){O(0),Ke(-1),fe(0),S("\u672C\u96C6\u64AD\u5B8C\u81EA\u52A8\u6682\u505C");return}Ke(e),O(Date.now()+e*6e4),S(`\u5C06\u5728 ${e} \u5206\u949F\u540E\u6682\u505C`)},[S]),pr=(0,t.useCallback)(e=>{let a=Math.max(0,Math.min(1,e)),l=Ie.current;l&&(l.volume=a),go({volume:a})},[go]),Ls=(0,t.useCallback)(()=>{let e=Ie.current,a=Ft.current.volume>0?0:.9;e&&(e.volume=a),go({volume:a})},[go]),Ps=()=>{let e=Ie.current;if(!e||!te.current)return;let a=performance.now();a-(Rr.current||0)<400||(Rr.current=a,Et(e.currentTime),Po(te.current.id,e.currentTime,e.duration||it.current))},Is=()=>{let e=Ie.current,a=te.current;if(!e||!a)return;let l=Number.isFinite(e.duration)?e.duration:a.duration||0;eo(l);let c=Eo.current;Eo.current=0,c>0&&c<l-1&&(e.currentTime=c,Et(c))},As=()=>{let e=Ie.current;if(te.current&&Po(te.current.id,e?.duration||it.current||0,e?.duration||it.current||0,!0),_e===-1){Ke(0),O(0),fe(0),S("\u672C\u96C6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C");return}Tr(1)},Os=(0,t.useMemo)(()=>{let e=new Map;for(let a of n)a?.root&&e.set(a.root,(e.get(a.root)||0)+1);return e},[n]),Bs=async()=>{await Z(`${E}/scan`,"POST",{}),await Me(),S("\u6B63\u5728\u91CD\u65B0\u626B\u63CF\u5A92\u4F53\u5E93")},Fs=async e=>{await Z(`${E}/folders`,"POST",{path:e}),await Me(),S("\u5DF2\u6DFB\u52A0\u6587\u4EF6\u5939\uFF0C\u6B63\u5728\u626B\u63CF")},js=async()=>{let e=await fetch(`${E}/pick-folder`,{method:"POST",headers:{"content-type":"application/json"},body:"{}"}),a=await e.json().catch(()=>({}));if(!e.ok)throw new Error(a.error||"\u6253\u5F00\u7CFB\u7EDF\u9009\u62E9\u5668\u5931\u8D25");return a},Us=e=>{if(oe.current)return;let a=[...e.dataTransfer?.types||[]];a.includes(Uo)||!a.includes("Files")||(e.preventDefault(),he||Co(!0))},Hs=e=>{e.currentTarget.contains(e.relatedTarget)||Co(!1)},Ln=async e=>{let a=[...e?.files||[]],l=a.map(Ne=>Ne.path).filter(Ne=>typeof Ne=="string"&&Ne),c=String(e?.getData("text/uri-list")||"").split(/\r?\n/).map(Ne=>Ne.trim()).filter(Ne=>Ne.startsWith("file://")).map(Ne=>decodeURIComponent(Ne.replace(/^file:\/\//,""))),C=[...new Set([...l,...c])];if(C.length){try{let Ne=await Z(`${E}/import/paths`,"POST",{paths:C});await Me(),S(Ne.added?`\u5DF2\u6DFB\u52A0 ${Ne.added} \u4E2A\u6587\u4EF6\u5939`:"\u8FD9\u4E9B\u6587\u4EF6\u5939\u5DF2\u7ECF\u5728\u5A92\u4F53\u5E93\u91CC\u4E86")}catch(Ne){et(Ne.message)}return}let h=a.filter(Ne=>Ne.size>0);if(!h.length){S("\u62D6\u8FDB\u6765\u7684\u662F\u6587\u4EF6\u5939\uFF0C\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D");return}let y=`drop-${Date.now()}`,q="",Ae=0;for(let Ne of h)try{let On=await fetch(`${E}/import/upload?name=${encodeURIComponent(Ne.name)}&batch=${y}`,{method:"POST",body:Ne}),Gs=await On.json();On.ok&&(q=Gs.folder||q,Ae+=1)}catch{}if(q)try{await Z(`${E}/folders`,"POST",{path:q})}catch{}await Me(),S(Ae?`\u5DF2\u5BFC\u5165 ${Ae} \u4E2A\u97F3\u9891`:"\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},Vs=async e=>{if(e.preventDefault(),Co(!1),oe.current)return;let a=[...e.dataTransfer?.types||[]];a.includes(Uo)||!a.includes("Files")||await Ln(e.dataTransfer)},_s=(0,t.useCallback)(e=>{P.current=!1,D(e),B(m[e]||ga(e))},[m]),Er=(0,t.useCallback)(()=>{P.current=!0,D(""),B("")},[]),Lr=(0,t.useCallback)(async(e,a)=>{if(P.current)return;P.current=!0,D(""),B("");let l=String(a||"").trim().slice(0,80),c=m[e]||"",C=ga(e);if(!c&&l===C||c&&l===c||!c&&!l)return;let h=l===C?"":l;try{let y=await Z(`${E}/folders`,"PATCH",{path:e,name:h});N(y.folderNames||{}),S(h?`\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${h}\u300D`:"\u5DF2\u6062\u590D\u9ED8\u8BA4\u6587\u4EF6\u5939\u540D\u79F0")}catch(y){et(y.message)}},[m,S]),Pn=async(e,a={})=>{if(!(!a?.skipConfirm&&!await bt({title:"\u79FB\u9664\u6587\u4EF6\u5939",message:`\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8FD9\u4E2A\u6587\u4EF6\u5939\uFF1F
${e}

\u4E0D\u4F1A\u5220\u9664\u4F60\u7684\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})))try{let l=await Z(`${E}/folders`,"DELETE",{path:e});vt(c=>c===e?"":c),b===e&&Er(),l?.folderNames&&N(l.folderNames),l?.folderTags&&K(l.folderTags),l?.folderTagMap&&H(l.folderTagMap),await Me(),S("\u5DF2\u79FB\u9664\u6587\u4EF6\u5939")}catch(l){et(l.message)}},Ta=(0,t.useMemo)(()=>ns(u,W,ie),[u,W,ie]),Ks=(0,t.useCallback)(async e=>{e?.preventDefault?.();let a=Fe.trim().slice(0,40);if(!a){S("\u8BF7\u8F93\u5165\u6807\u7B7E\u540D\u79F0");return}try{let l=await Z(`${E}/folder-tags`,"POST",{name:a,color:ve});K(l.folderTags||[]),H(l.folderTagMap||{}),pe(""),De(!1);let c=fa.findIndex(C=>C.id===ve);ye(fa[(c+1)%fa.length].id),S(`\u5DF2\u521B\u5EFA\u6807\u7B7E\u300C${a}\u300D`)}catch(l){et(l.message)}},[Fe,ve,S]),Ws=(0,t.useCallback)(e=>{M.current=!1,Ve(e.id),le(e.name),J("")},[]),cr=(0,t.useCallback)(()=>{M.current=!0,Ve(""),le("")},[]),Pr=(0,t.useCallback)(async(e,a)=>{if(M.current)return;M.current=!0,Ve(""),le("");let l=String(a||"").trim().slice(0,40);if(!(!l||l===e.name))try{let c=await Z(`${E}/folder-tags/${encodeURIComponent(e.id)}`,"PATCH",{name:l});K(c.folderTags||[]),H(c.folderTagMap||{}),S(`\u6807\u7B7E\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${l}\u300D`)}catch(c){et(c.message)}},[S]),qs=(0,t.useCallback)(async(e,a)=>{J(""),K(l=>l.map(c=>c.id===e?{...c,color:a}:c));try{let l=await Z(`${E}/folder-tags/${encodeURIComponent(e)}`,"PATCH",{color:a});K(l.folderTags||[])}catch(l){await Me().catch(()=>{}),et(l.message)}},[Me]),Js=(0,t.useCallback)(async(e,a)=>{if(!(a>0&&!await bt({title:"\u5220\u9664\u6807\u7B7E",message:`\u5220\u9664\u6807\u7B7E\u300C${e.name}\u300D\uFF1F
\u91CC\u9762\u7684 ${a} \u4E2A\u6587\u4EF6\u5939\u4F1A\u56DE\u5230\u300C\u672A\u5206\u7C7B\u300D\uFF0C\u4E0D\u4F1A\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u3002`,confirmLabel:"\u5220\u9664\u6807\u7B7E",danger:!0})))try{let l=await Z(`${E}/folder-tags/${encodeURIComponent(e.id)}`,"DELETE");K(l.folderTags||[]),H(l.folderTagMap||{}),j===e.id&&J(""),Se===e.id&&cr(),S(`\u5DF2\u5220\u9664\u6807\u7B7E\u300C${e.name}\u300D`)}catch(l){et(l.message)}},[j,Se,cr,S]),Bo=(0,t.useCallback)(e=>{Xe(a=>a===e||a&&e&&a.type===e.type&&a.folder===e.folder&&a.position===e.position&&a.tagId===e.tagId?a:e)},[]),Ir=(0,t.useCallback)(()=>{oe.current="",Ee(""),Xe(null)},[]),In=(0,t.useCallback)(async e=>{let a=ss(u,ie,e);if(a.changed){g(a.folders),H(a.folderTagMap),a.tagId&&Ce(l=>l[a.tagId]?{...l,[a.tagId]:!1}:l);try{let l=await Z(`${E}/folders/order`,"PUT",{folders:a.folders,move:{path:e.folder,tagId:a.tagId}});Array.isArray(l.folders)&&g(l.folders),l.folderTagMap&&H(l.folderTagMap),Array.isArray(l.folderTags)&&K(l.folderTags)}catch(l){await Me().catch(()=>{}),et(l.message)}}},[u,ie,Me]),ur=(e,a)=>{oe.current&&(e.preventDefault(),e.stopPropagation(),e.dataTransfer.dropEffect="move",Bo(a))},gr=(e,a)=>{if(!oe.current&&![...e.dataTransfer?.types||[]].includes(Uo))return;e.preventDefault(),e.stopPropagation();let l=oe.current||e.dataTransfer.getData(Uo);Ir(),l&&In({folder:l,targetTagId:a})},Ar=(e,a="")=>{let l=Os.get(e)||0,c=b===e,C=nr(e),h=ne?.type==="folder"&&ne.folder===e;return t.default.createElement("li",{key:e,title:e,"data-tag-color":a||void 0,draggable:!c,className:[re===e?"is-active":"",c?"is-editing":"",we===e?"is-dragging":"",h?`is-drop-${ne.position}`:""].filter(Boolean).join(" "),role:"button",tabIndex:0,onDragStart:y=>{if(c){y.preventDefault();return}oe.current=e,Ee(e),y.dataTransfer.effectAllowed="move",y.dataTransfer.setData(Uo,e),y.dataTransfer.setData("text/plain",e)},onDragOver:y=>{if(!oe.current||oe.current===e)return;y.preventDefault(),y.stopPropagation(),y.dataTransfer.dropEffect="move";let q=y.currentTarget.getBoundingClientRect(),Ae=y.clientY<q.top+q.height/2?"before":"after";Bo({type:"folder",folder:e,position:Ae})},onDragLeave:y=>{y.currentTarget.contains(y.relatedTarget)||ne?.type==="folder"&&ne.folder===e&&Bo(null)},onDrop:y=>{if(!oe.current&&![...y.dataTransfer?.types||[]].includes(Uo))return;y.preventDefault(),y.stopPropagation();let q=oe.current||y.dataTransfer.getData(Uo),Ae=y.currentTarget.getBoundingClientRect(),Ne=y.clientY<Ae.top+Ae.height/2?"before":"after";Ir(),q&&q!==e&&In({folder:q,targetFolder:e,position:Ne})},onDragEnd:Ir,onClick:()=>{c||(wt(null),bo("all"),_o("all"),Dt(""),Rt(""),vt(y=>y===e?"":e))},onKeyDown:y=>{c||y.key!=="Enter"&&y.key!==" "||(y.preventDefault(),wt(null),bo("all"),_o("all"),Dt(""),Rt(""),vt(q=>q===e?"":e))}},t.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),t.default.createElement("span",{className:"slot-info"},c?t.default.createElement("input",{className:"folder-rename-input",type:"text",value:L,autoFocus:!0,maxLength:80,"aria-label":"\u91CD\u547D\u540D\u6587\u4EF6\u5939",onFocus:y=>y.target.select(),onClick:y=>y.stopPropagation(),onChange:y=>B(y.target.value),onKeyDown:y=>{y.stopPropagation(),!(y.nativeEvent?.isComposing||y.keyCode===229)&&(y.key==="Enter"?(y.preventDefault(),Lr(e,y.currentTarget.value)):y.key==="Escape"&&(y.preventDefault(),Er()))},onBlur:y=>Lr(e,y.currentTarget.value)}):t.default.createElement("span",{className:"folder-name"},C),t.default.createElement("span",{className:"slot-path"},l," \u96C6")),c?t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u6587\u4EF6\u5939\u540D\u79F0",onMouseDown:y=>y.preventDefault(),onClick:y=>{y.stopPropagation(),Lr(e,L)}},t.default.createElement(Y,{name:"check",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D",onMouseDown:y=>y.preventDefault(),onClick:y=>{y.stopPropagation(),Er()}},"\xD7")):t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D","aria-label":`\u91CD\u547D\u540D ${C}`,onClick:y=>{y.stopPropagation(),_s(e)}},t.default.createElement(Y,{name:"edit",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u79FB\u9664","aria-label":`\u79FB\u9664 ${C}`,onClick:y=>{y.stopPropagation(),Pn(e)}},"\xD7")))},Xs=(0,t.useCallback)(async()=>{if(!re||T)return;if(!ot.length){S("\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891");return}let a=(_t?.provider||"api")==="api"?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B\uFF0C\u6309\u97F3\u9891\u65F6\u957F\u8BA1\u8D39\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002";if(ct.length>0){let c=ot.length-ct.length,C=[`\u5C06\u300C${sr}\u300D\u4E0B\u8FD8\u6CA1\u542C\u5199\u7684 ${ct.length} \u96C6\u52A0\u5165\u8F6C\u5199\u961F\u5217\uFF1F`];if(c>0&&C.push(`\u5DF2\u6709\u5B57\u5E55\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${c} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),C.push("",a),!await bt({title:"\u5168\u90E8\u542C\u5199",message:C.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199\uFF08${ct.length} \u96C6\uFF09`}))return;k(!0);try{await Io(ct.map(y=>y.id),{openJobs:!0})}finally{k(!1)}return}if(pa.length>0){kt(!0),S(`\u8FD9\u4E2A\u6587\u4EF6\u5939\u6709 ${pa.length} \u96C6\u6B63\u5728\u542C\u5199\u961F\u5217\u4E2D`);return}if(await bt({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199",message:[`\u300C${sr}\u300D\u4E0B\u7684 ${ot.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5417\uFF1F`,"",a].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C\uFF08${ot.length} \u96C6\uFF09`})){k(!0);try{await Io(ot.map(c=>c.id),{force:!0,openJobs:!0})}finally{k(!1)}}},[re,T,ot,ct,pa,sr,_t,Io,S]);(0,t.useEffect)(()=>{let e=a=>{let l=a.target?.tagName;l==="INPUT"||l==="TEXTAREA"||l==="SELECT"||a.metaKey||a.ctrlKey||a.altKey||(a.code==="Space"?(a.preventDefault(),ca()):a.key==="ArrowRight"?(a.preventDefault(),Ma(15)):a.key==="ArrowLeft"?(a.preventDefault(),Ma(-15)):a.key==="ArrowUp"?(a.preventDefault(),pr(Ft.current.volume+.05)):a.key==="ArrowDown"?(a.preventDefault(),pr(Ft.current.volume-.05)):a.key==="/"&&(a.preventDefault(),document.querySelector(".search input")?.focus()))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[ca,Ma,pr]);let Ys=e=>{let a=me[e.id];return!a||!e.duration?!1:a.position/e.duration>=.97},An=e=>{let a=me[e.id];return!a||!e.duration?0:Math.min(100,Math.max(0,a.position/e.duration*100))};return t.default.createElement("div",{className:`shell ${ee?"nav-collapsed":""}`,onDragOver:Us,onDragLeave:Hs,onDrop:Vs},he?t.default.createElement("div",{className:"drop-hint"},t.default.createElement("span",null,"\u677E\u5F00\u4EE5\u6DFB\u52A0\u97F3\u9891"),t.default.createElement("span",null,"\u6587\u4EF6\u5939\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D")):null,ee?t.default.createElement("div",{className:"nav-rail"},t.default.createElement("button",{className:"nav-reopen",title:"\u5C55\u5F00\u4FA7\u8FB9\u680F",onClick:un},t.default.createElement(Y,{name:"chevron-right",size:16}))):null,t.default.createElement("aside",{className:"sidebar"},t.default.createElement("div",{className:"brand"},t.default.createElement("span",{className:"brand-mark"},t.default.createElement(Y,{name:"wave",size:16})),t.default.createElement("span",{className:"brand-name"},"Podwave"),t.default.createElement("span",{className:"brand-version"},"0.15"),t.default.createElement("button",{className:"icon-btn brand-collapse",title:"\u6536\u8D77\u4FA7\u8FB9\u680F",onClick:un},t.default.createElement(Y,{name:"chevron-left",size:16}))),t.default.createElement("nav",{className:"nav"},[["all","\u5168\u90E8\u5355\u96C6",n.length],["inprogress","\u7EE7\u7EED\u6536\u542C",Mr.length],["finished","\u5DF2\u64AD\u5B8C",n.filter(Ys).length],["xyz","\u5C0F\u5B87\u5B99",""],["live","\u5B9E\u65F6\u8BB0\u5F55",It.length]].map(([e,a,l])=>t.default.createElement("button",{key:e,className:`nav-item ${Re===e&&!re?"active":""}`,onClick:()=>{wt(null),vt(""),Rt(""),bo(e),e==="live"&&co()}},t.default.createElement("span",{className:"nav-label"},t.default.createElement("span",{className:"nav-led","aria-hidden":"true"}),t.default.createElement("span",null,a)),t.default.createElement("span",{className:"nav-count"},l||"")))),t.default.createElement("div",{className:"side-section"},t.default.createElement("div",{className:"side-head"},t.default.createElement("span",null,"\u97F3\u9891\u76EE\u5F55"),t.default.createElement("div",{className:"side-head-actions"},t.default.createElement("button",{type:"button",className:`rack-tag-btn ${Be?"is-on":""}`,title:"\u65B0\u5EFA\u5206\u7C7B\u6807\u7B7E",onClick:()=>{De(e=>!e),J("")}},t.default.createElement(Y,{name:"tag",size:12}),t.default.createElement("span",null,"\u6807\u7B7E")),t.default.createElement("button",{className:"rack-add-btn",title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u6587\u4EF6\u5939",onClick:()=>Vt(!0)},t.default.createElement(Y,{name:"plus",size:13}),t.default.createElement("span",null,"\u6DFB\u52A0")))),Be?t.default.createElement("form",{className:"tag-editor-card",onSubmit:Ks},t.default.createElement("input",{className:"tag-editor-input",type:"text",value:Fe,autoFocus:!0,maxLength:40,placeholder:"\u6807\u7B7E\u540D\u79F0\uFF0C\u5982 \u82F1\u8BED / \u79D1\u6280","aria-label":"\u65B0\u6807\u7B7E\u540D\u79F0",onChange:e=>pe(e.target.value),onKeyDown:e=>{e.nativeEvent?.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),De(!1),pe(""))}}),t.default.createElement("div",{className:"tag-color-row",role:"radiogroup","aria-label":"\u6807\u7B7E\u989C\u8272"},fa.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.id,className:`tag-swatch ${ve===e.id?"is-selected":""}`,title:e.label,"aria-label":e.label,"aria-checked":ve===e.id,role:"radio",onClick:()=>ye(e.id)}))),t.default.createElement("div",{className:"tag-editor-actions"},t.default.createElement("button",{type:"button",className:"mini-link",onClick:()=>{De(!1),pe("")}},"\u53D6\u6D88"),t.default.createElement("button",{type:"submit",className:"btn primary tag-create-btn"},"\u521B\u5EFA"))):null,u.length===0&&W.length===0?t.default.createElement("div",{className:"side-empty-card"},t.default.createElement("p",{className:"side-empty"},"\u8FD8\u6CA1\u6709\u6DFB\u52A0\u64AD\u5BA2\u76EE\u5F55"),t.default.createElement("button",{type:"button",className:"btn primary side-empty-cta",onClick:()=>Vt(!0)},t.default.createElement(Y,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u9009\u62E9\u6587\u4EF6\u5939"))):t.default.createElement("div",{className:"folder-groups"},Ta.groups.map(({tag:e,folders:a})=>{let l=!!Te[e.id],c=Se===e.id,C=ne?.type==="tag"&&ne.tagId===e.id;return t.default.createElement("section",{key:e.id,"data-tag-color":e.color,className:`tag-group ${l?"is-collapsed":""} ${C?"is-drop-target":""}`},t.default.createElement("div",{className:"tag-head",role:"button",tabIndex:0,onClick:()=>{c||Ce(h=>({...h,[e.id]:!h[e.id]}))},onKeyDown:h=>{c||h.key!=="Enter"&&h.key!==" "||(h.preventDefault(),Ce(y=>({...y,[e.id]:!y[e.id]})))},onDragOver:h=>ur(h,{type:"tag",tagId:e.id}),onDragLeave:h=>{h.currentTarget.contains(h.relatedTarget)||ne?.type==="tag"&&ne.tagId===e.id&&Bo(null)},onDrop:h=>gr(h,e.id)},t.default.createElement("span",{className:"tag-chevron","aria-hidden":"true"},t.default.createElement(Y,{name:"chevron-right",size:12})),t.default.createElement("span",{className:"tag-dot","aria-hidden":"true"}),c?t.default.createElement("input",{className:"tag-rename-input",type:"text",value:R,autoFocus:!0,maxLength:40,"aria-label":"\u91CD\u547D\u540D\u6807\u7B7E",onFocus:h=>h.target.select(),onClick:h=>h.stopPropagation(),onChange:h=>le(h.target.value),onKeyDown:h=>{h.stopPropagation(),!(h.nativeEvent?.isComposing||h.keyCode===229)&&(h.key==="Enter"?(h.preventDefault(),Pr(e,h.currentTarget.value)):h.key==="Escape"&&(h.preventDefault(),cr()))},onBlur:h=>Pr(e,h.currentTarget.value)}):t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"tag-title"},e.name),t.default.createElement("span",{className:"tag-count"},a.length)),c?t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u6807\u7B7E\u540D\u79F0",onMouseDown:h=>h.preventDefault(),onClick:h=>{h.stopPropagation(),Pr(e,R)}},t.default.createElement(Y,{name:"check",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D\u6807\u7B7E",onMouseDown:h=>h.preventDefault(),onClick:h=>{h.stopPropagation(),cr()}},"\xD7")):t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"tag-color-btn",title:"\u66F4\u6362\u989C\u8272","aria-label":`\u66F4\u6362\u300C${e.name}\u300D\u6807\u7B7E\u989C\u8272`,onClick:h=>{h.stopPropagation(),J(y=>y===e.id?"":e.id)}}),t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D\u6807\u7B7E","aria-label":`\u91CD\u547D\u540D\u6807\u7B7E ${e.name}`,onClick:h=>{h.stopPropagation(),Ws(e)}},t.default.createElement(Y,{name:"edit",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u5220\u9664\u6807\u7B7E","aria-label":`\u5220\u9664\u6807\u7B7E ${e.name}`,onClick:h=>{h.stopPropagation(),Js(e,a.length)}},"\xD7"))),j===e.id?t.default.createElement("div",{className:"tag-color-popover",role:"radiogroup","aria-label":`\u9009\u62E9\u300C${e.name}\u300D\u989C\u8272`},fa.map(h=>t.default.createElement("button",{key:h.id,type:"button","data-tag-color":h.id,className:`tag-swatch ${e.color===h.id?"is-selected":""}`,title:h.label,"aria-label":h.label,"aria-checked":e.color===h.id,role:"radio",onClick:y=>{y.stopPropagation(),qs(e.id,h.id)}}))):null,l?null:a.length>0?t.default.createElement("ul",{className:"folder-list"},a.map(h=>Ar(h,e.color))):t.default.createElement("div",{className:`tag-empty-drop ${C?"is-drop-target":""}`,onDragOver:h=>ur(h,{type:"tag",tagId:e.id}),onDragLeave:h=>{h.currentTarget.contains(h.relatedTarget)||ne?.type==="tag"&&ne.tagId===e.id&&Bo(null)},onDrop:h=>gr(h,e.id)},"\u62D6\u52A8\u6587\u4EF6\u5939\u5230\u8FD9\u91CC\u5206\u7C7B"))}),W.length===0?t.default.createElement("ul",{className:"folder-list"},Ta.ungrouped.map(e=>Ar(e,""))):Ta.ungrouped.length>0?t.default.createElement("section",{className:"ungrouped-section"},t.default.createElement("div",{className:`ungrouped-head ${ne?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>ur(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||ne?.type==="ungrouped"&&Bo(null)},onDrop:e=>gr(e,"")},t.default.createElement("span",null,"\u672A\u5206\u7C7B"),t.default.createElement("span",{className:"tag-count"},Ta.ungrouped.length)),t.default.createElement("ul",{className:"folder-list"},Ta.ungrouped.map(e=>Ar(e,"")))):we&&ie[we]?t.default.createElement("div",{className:`ungrouped-drop-zone ${ne?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>ur(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||ne?.type==="ungrouped"&&Bo(null)},onDrop:e=>gr(e,"")},"\u62D6\u5230\u8FD9\u91CC\u79FB\u51FA\u6807\u7B7E\uFF08\u672A\u5206\u7C7B\uFF09"):null)),t.default.createElement("div",{className:"side-foot"},t.default.createElement("div",{className:"theme-switch",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},[["light","\u6D45\u8272"],["dark","\u6DF1\u8272"],["system","\u7CFB\u7EDF"]].map(([e,a])=>t.default.createElement("button",{key:e,type:"button",className:`theme-seg ${r===e?"is-on":""}`,"aria-pressed":r===e,onClick:()=>i(e)},a))),t.default.createElement("strong",null,"\u672C\u5730\u53EA\u8BFB\u64AD\u653E"),t.default.createElement("span",null,"\u97F3\u9891\u4EC5\u4ECE\u786C\u76D8\u8BFB\u53D6\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"))),t.default.createElement("main",{className:"main"},t.default.createElement("header",{className:"topbar"},t.default.createElement("div",null,t.default.createElement("h1",null,sr),t.default.createElement("p",{className:"subline"},zs)),t.default.createElement("div",{className:"tools"},t.default.createElement("button",{className:"tool-btn",onClick:()=>Vt(!0),title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u672C\u5730\u64AD\u5BA2\u6587\u4EF6\u5939"},t.default.createElement(Y,{name:"folder-plus",size:15}),t.default.createElement("span",null,"\u7BA1\u7406\u6587\u4EF6\u5939")),t.default.createElement("button",{className:`tool-btn ${ge!=="idle"?"is-on is-live":""}`,onClick:()=>{ge==="idle"?bs():ge==="listening"?vn():ge==="asking"&&Lo(!1)},disabled:ge==="starting"||ge==="saving",title:ge==="idle"?"\u5B9E\u65F6\u5B57\u5E55\uFF1A\u542C\u7CFB\u7EDF\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF08YouTube\u3001\u76F4\u64AD\u3001\u4F1A\u8BAE\u90FD\u80FD\u7528\uFF09":"\u505C\u6B62\u5E76\u5173\u95ED\u5B9E\u65F6\u5B57\u5E55"},t.default.createElement("span",{className:"live-dot","aria-hidden":"true"}),t.default.createElement("span",null,ge==="starting"?"\u6253\u5F00\u5B57\u5E55\u7A97\u2026":ge==="saving"?"\u6B63\u5728\u505C\u6B62\u2026":ge!=="idle"?"\u505C\u6B62\u5B57\u5E55":"\u5B9E\u65F6\u5B57\u5E55")),t.default.createElement("button",{className:`tool-btn ${Ro?"is-on":""}`,onClick:()=>kt(e=>!e),title:"\u8F6C\u5199\u4EFB\u52A1"},t.default.createElement(Y,{name:"tasks",size:16}),t.default.createElement("span",null,"\u4EFB\u52A1",Ca.length?` ${Ca.length}`:"")),t.default.createElement("button",{className:`tool-btn ${ao?"is-on":""}`,onClick:()=>{Mo(e=>!e),Wt([])},title:"\u6279\u91CF\u9009\u62E9"},t.default.createElement(Y,{name:"check",size:16}),t.default.createElement("span",null,"\u9009\u62E9")),t.default.createElement("label",{className:"search"},t.default.createElement(Y,{name:"search",size:16}),t.default.createElement("input",{value:F,onChange:e=>Dt(e.target.value),placeholder:"\u641C\u7D22\u5355\u96C6\u6216\u8282\u76EE"})),t.default.createElement("select",{className:"sort",value:ho,onChange:e=>Ba(e.target.value)},t.default.createElement("option",{value:"recent"},"\u6700\u8FD1\u6DFB\u52A0"),t.default.createElement("option",{value:"title"},"\u6807\u9898"),t.default.createElement("option",{value:"duration"},"\u65F6\u957F")))),ao?t.default.createElement("div",{className:"batch-bar"},t.default.createElement("span",null,"\u5DF2\u9009 ",tt.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",onClick:()=>Wt(jt.map(e=>e.id))},"\u5168\u9009\u5F53\u524D"),t.default.createElement(fo,{className:"batch-transcribe",buttonClassName:"btn primary",title:"\u6279\u91CF\u8F6C\u5199",placement:"down",disabled:!Ao.length&&!tt.length,trigger:"\u8F6C\u5199"},({close:e})=>t.default.createElement(t.default.Fragment,null,t.default.createElement(ht,{hint:`${Ao.length} \u96C6`,disabled:!Ao.length,onSelect:()=>{e(),Io(Ao.map(a=>a.id))}},"\u8F6C\u5199\u672A\u8F6C\u5199\u7684"),t.default.createElement(ht,{hint:`${tt.length} \u96C6`,disabled:!tt.length,onSelect:()=>{e(),Io(tt)}},"\u8F6C\u5199\u9009\u4E2D\u7684"))),t.default.createElement("button",{className:"btn ghost danger",disabled:!tt.length,onClick:()=>Mn(tt)},"\u79FB\u9664\u9009\u4E2D"),t.default.createElement("button",{className:"btn ghost",onClick:()=>{Wt([]),Mo(!1)}},"\u53D6\u6D88")):null,xo?t.default.createElement("div",{className:"banner error",onClick:()=>et("")},xo," ",t.default.createElement("span",{className:"banner-dismiss"},"\u77E5\u9053\u4E86")):null,de?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"detail-top"},t.default.createElement("button",{className:"back-link",onClick:()=>wt(null)},"\u2190 \u5168\u90E8\u5355\u96C6"),t.default.createElement("span",{className:"detail-count"},de.artist,de.album?` \xB7 ${de.album}`:"")),t.default.createElement("div",{className:"episode-view",style:Jo?{"--episode-left-w":`${Jo}px`}:void 0},t.default.createElement("div",{className:"episode-left",ref:dn},t.default.createElement("div",{className:"episode-cover"},t.default.createElement("button",{className:"cover-swap",onClick:vs,disabled:xa,title:"\u70B9\u51FB\u66F4\u6362\u5C01\u9762","aria-label":"\u66F4\u6362\u5C01\u9762"},t.default.createElement(va,{item:de,size:288}),t.default.createElement("span",{className:"cover-swap-hint"},xa?"\u4E0A\u4F20\u4E2D\u2026":"\u6362\u5C01\u9762")),t.default.createElement("input",{ref:wa,type:"file",accept:"image/*",hidden:!0,onChange:e=>{let a=e.target.files?.[0];e.target.value="",ms(a)}})),t.default.createElement("h2",{className:"episode-title"},de.title),t.default.createElement("p",{className:"episode-sub"},de.artist,de.album?` \xB7 ${de.album}`:""),t.default.createElement("p",{className:"episode-path",title:de.file},de.location||de.file),t.default.createElement("p",{className:"episode-stats"},Da(de.duration)," \xB7 ",ua(de.mtime)," \xB7 \u5DF2\u542C ",Math.round(An(de)),"%"),de.shownotes?t.default.createElement("div",{className:`episode-notes ${Ye?"is-open":""}`},t.default.createElement("button",{className:"notes-head",onClick:()=>at(e=>!e)},"\u5355\u96C6\u4ECB\u7ECD ",Ye?"\u6536\u8D77":"\u5C55\u5F00"),t.default.createElement("p",{className:"notes-body"},Hn(de.shownotes))):null,t.default.createElement("div",{className:"episode-actions"},t.default.createElement("button",{className:"btn primary",onClick:ca},xt&&G?.id===de.id?"\u6682\u505C":"\u64AD\u653E"),Pe==="queued"||Pe==="running"?t.default.createElement("button",{className:"btn ghost",onClick:Cr},"\u53D6\u6D88\u8F6C\u5199"):t.default.createElement("button",{className:"btn ghost",onClick:Sa},de.source==="xyz"?X?"\u91CD\u65B0\u4E0B\u8F7D\u5E76\u8F6C\u5199":"\u4E0B\u8F7D\u5E76\u8F6C\u5199":X?"\u91CD\u65B0\u8F6C\u5199":"\u8F6C\u5199\u5B57\u5E55"),t.default.createElement(fo,{className:"detail-more",buttonClassName:"btn ghost",title:"\u66F4\u591A\u64CD\u4F5C",placement:"down",trigger:"\u66F4\u591A"},({close:e})=>t.default.createElement(t.default.Fragment,null,de.source==="xyz"?t.default.createElement(ht,{onSelect:()=>{e(),ys()}},"\u5728\u6D4F\u89C8\u5668\u6253\u5F00"):null,de.hasCover?t.default.createElement(ht,{hint:"\u6362\u56DE\u97F3\u9891\u81EA\u5E26\u7684\u56FE",onSelect:()=>{e(),fs()}},"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762"):null,t.default.createElement(ht,{danger:!0,onSelect:()=>{e(),Mn([de.id])}},"\u4ECE\u64AD\u653E\u5668\u79FB\u9664"))))),Go?t.default.createElement("div",{className:"episode-right"},t.default.createElement("span",{className:"episode-split",onPointerDown:cs,onPointerMove:us,onPointerUp:cn,onPointerCancel:cn,onDoubleClick:gs,title:"\u5DE6\u53F3\u62D6\u52A8\u8C03\u6574\u5C01\u9762\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}),t.default.createElement(fr,{inline:!0,transcript:X,status:Pe,progress:dt?.progress,stage:dt?.stage,chunks:dt?.chunks,queued:dt?.queued,elapsed:Xo,editingId:Nt,draft:ea,onDraftChange:ta,onEditLine:bn,onSaveLine:wn,onCancelEdit:()=>At(null),onSplitLine:xn,onMergeLine:yn,onValidate:Nn,onResegment:kn,issues:Ja,onCancel:Cr,error:Va,position:mt,fontSize:qo,onFontSize:sn,width:No.width,height:No.height,onResize:ln,onSeek:St,onClose:()=>oo(!1),onStart:Sa,target:ke,job:yt,onChangeTarget:Sn,onTranslate:$n,onRetranslate:zn,onRetranslateLine:Cn,onOpenSettings:()=>S("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")})):null)):Re==="xyz"?t.default.createElement(qr,{onPlay:Cs,currentId:G?.id}):Re==="live"?t.default.createElement(Jr,{items:It,onRefresh:co,onFlash:S}):t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"filter-chips"},[["all","\u5168\u90E8"],["unheard","\u672A\u542C"],["transcribed","\u6709\u5B57\u5E55"],["favorites","\u6536\u85CF"]].map(([e,a])=>t.default.createElement("button",{key:e,className:`chip ${Ht===e?"is-on":""}`,onClick:()=>_o(e)},a))),Re==="all"&&!F&&Tn.length>0?t.default.createElement("section",{className:"continue"},t.default.createElement("h2",null,"\u63A5\u7740\u542C"),t.default.createElement("div",{className:"continue-row"},Tn.map(e=>{let a=An(e);return t.default.createElement("button",{key:e.id,className:`continue-card ${G?.id===e.id?"is-current":""}`,onClick:()=>lr(e,!0)},t.default.createElement(va,{item:e,size:64}),t.default.createElement("div",{className:"continue-text"},t.default.createElement("div",{className:"continue-title"},e.title),t.default.createElement("div",{className:"continue-meta"},e.artist),t.default.createElement("div",{className:"mini-track"},t.default.createElement("div",{style:{width:`${a}%`}}))))}))):null,F.trim().length>=2&&Ho.length>0?t.default.createElement("section",{className:"search-hits"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",null,"\u5B57\u5E55\u5339\u914D"),t.default.createElement("span",{className:"col-duration"},Ho.length)),Ho.map(e=>t.default.createElement("button",{key:`${e.episodeId}-${e.lineId}`,className:"hit-row",onClick:()=>Ss(e)},t.default.createElement("span",{className:"hit-time"},Qe(e.start)),t.default.createElement("span",{className:"hit-text"},e.text),t.default.createElement("span",{className:"hit-title"},e.title)))):null,re?t.default.createElement("div",{className:"folder-bar"},t.default.createElement("nav",{className:"crumbs","aria-label":"\u76EE\u5F55"},da.map((e,a)=>t.default.createElement("span",{key:e.rel||"root",className:"crumb-item"},a>0?t.default.createElement("span",{className:"crumb-sep"},"/"):t.default.createElement(Y,{name:"folder",size:14}),t.default.createElement("button",{className:`crumb ${a===da.length-1?"is-current":""}`,onClick:()=>Rt(e.rel),disabled:a===da.length-1},e.label)))),t.default.createElement("div",{className:"folder-bar-actions"},ot.length>0?pa.length>0?t.default.createElement("button",{type:"button",className:"folder-bar-status is-running",onClick:()=>kt(!0),title:"\u70B9\u51FB\u67E5\u770B\u8F6C\u5199\u4EFB\u52A1\u961F\u5217"},"\u961F\u5217\u4E2D ",pa.length," \u96C6"):ct.length>0?t.default.createElement("span",{className:"folder-bar-status"},"\u672A\u542C\u5199 ",ct.length," / ",ot.length," \u96C6"):t.default.createElement("span",{className:"folder-bar-status"},"\u5DF2\u5168\u90E8\u542C\u5199\uFF08",ot.length," \u96C6\uFF09"):null,t.default.createElement("button",{type:"button",className:`btn ${ct.length>0?"primary":""} folder-transcribe-btn`,onClick:Xs,disabled:T||ot.length===0,title:ot.length===0?"\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u97F3\u9891":ct.length>0?`\u6279\u91CF\u542C\u5199\u5F53\u524D\u6587\u4EF6\u5939\u4E0B\u672A\u8F6C\u5199\u7684 ${ct.length} \u96C6\uFF08\u542B\u5B50\u6587\u4EF6\u5939\uFF09`:pa.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4EFB\u52A1":"\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199"},t.default.createElement(Y,{name:"wave",size:14}),t.default.createElement("span",null,T?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199"),ct.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},ct.length):null))):null,t.default.createElement("section",{className:"list-section"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",{className:"col-index"},"#"),t.default.createElement("span",null,"\u5355\u96C6"),t.default.createElement("span",{className:"col-duration"},"\u65F6\u957F"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress"},"\u8FDB\u5EA6")),!Ko&&re&&la.length>0&&!F?t.default.createElement("div",{className:"folder-rows"},la.map(e=>t.default.createElement("button",{key:e.rel,className:"row folder-row",onClick:()=>Rt(e.rel),title:e.name},t.default.createElement("span",{className:"col-index row-index"},t.default.createElement(Y,{name:"folder",size:16})),t.default.createElement("span",{className:"row-main"},t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},e.name),t.default.createElement("span",{className:"row-meta"},e.count," \u4E2A\u97F3\u9891 \xB7 \u70B9\u8FDB\u53BB\u53EA\u770B\u8FD9\u4E2A\u6587\u4EF6\u5939"))),t.default.createElement("span",{className:"col-duration row-duration"},"\u203A"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress","aria-hidden":"true"})))):null,Ko?t.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u2026"):jt.length===0&&!(re&&la.length>0&&!F)?t.default.createElement("div",{className:"empty"},t.default.createElement("p",null,n.length===0?"\u5A92\u4F53\u5E93\u8FD8\u662F\u7A7A\u7684":"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u96C6"),t.default.createElement("p",{className:"empty-hint"},n.length===0?"\u6DFB\u52A0\u4E00\u4E2A\u5B58\u653E\u64AD\u5BA2\u97F3\u9891\u7684\u6587\u4EF6\u5939\uFF0CPodwave \u4F1A\u81EA\u52A8\u5217\u51FA\u6240\u6709\u5355\u96C6\u3002":re?`\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u76F4\u63A5\u653E\u5728\u8FD9\u91CC\u7684\u97F3\u9891${la.length?"\uFF0C\u70B9\u4E0A\u9762\u7684\u5B50\u6587\u4EF6\u5939\u8FDB\u53BB\u770B\u770B":"\u3002"}`:"\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u5207\u56DE\u5168\u90E8\u5355\u96C6\u3002"),n.length===0?t.default.createElement("button",{className:"btn primary",onClick:()=>Vt(!0)},"\u6DFB\u52A0\u6587\u4EF6\u5939"):null,n.length>0&&re?t.default.createElement("button",{className:"btn",onClick:()=>vt("")},"\u6E05\u9664\u6587\u4EF6\u5939\u7B5B\u9009"):null):t.default.createElement(xi,{visible:jt,progress:me,currentId:G?.id,playing:xt,batchMode:ao,selected:tt,onOpenEpisode:lr,onToggleSelected:xs,onToggleFavorite:ks})))),zo&&G&&!de?t.default.createElement(fr,{transcript:X,status:Pe,progress:dt?.progress,stage:dt?.stage,chunks:dt?.chunks,queued:dt?.queued,elapsed:Xo,editingId:Nt,draft:ea,onDraftChange:ta,onEditLine:bn,onSaveLine:wn,onCancelEdit:()=>At(null),onSplitLine:xn,onMergeLine:yn,onValidate:Nn,onResegment:kn,issues:Ja,onCancel:Cr,error:Va,position:mt,fontSize:qo,onFontSize:sn,width:No.width,height:No.height,onResize:ln,onSeek:St,onClose:()=>to(!1),onStart:Sa,target:ke,job:yt,onChangeTarget:Sn,onTranslate:$n,onRetranslate:zn,onRetranslateLine:Cn,onOpenSettings:()=>S("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")}):null,Ro?t.default.createElement("section",{className:"jobs-panel"},t.default.createElement("header",{className:"jobs-head"},t.default.createElement("h3",null,"\u8F6C\u5199\u4EFB\u52A1"),t.default.createElement("button",{className:"mini-link",onClick:()=>kt(!1)},"\u5173\u95ED")),t.default.createElement("div",{className:"jobs-body"},pt.length===0?t.default.createElement("p",{className:"jobs-empty"},"\u8FD8\u6CA1\u6709\u4EFB\u52A1\u3002\u70B9\u300C\u8F6C\u5199\u5B57\u5E55\u300D\uFF0C\u6216\u5728\u4E0B\u9762\u6279\u91CF\u8F6C\u5199\u672A\u8F6C\u5199\u7684\u5355\u96C6\u3002"):pt.map(e=>t.default.createElement("div",{key:e.key,className:`job-row job-${e.status}`},t.default.createElement("div",{className:"job-main"},t.default.createElement("span",{className:"job-title"},e.episodeTitle||e.episodeId),t.default.createElement("span",{className:"job-meta"},is(e)),e.status==="running"&&e.progress?.percent!=null?t.default.createElement("span",{className:"job-bar"},t.default.createElement("span",{style:{width:`${e.progress.percent}%`}})):null),t.default.createElement("div",{className:"job-actions"},["queued","running","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Sr(e,"cancel")},"\u53D6\u6D88"):null,e.status==="error"||e.status==="interrupted"||e.status==="cancelled"?t.default.createElement("button",{className:"mini-link",onClick:()=>Sr(e,"retry")},"\u91CD\u8BD5"):null,["done","error","cancelled","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Sr(e,"clear")},"\u6E05\u9664"):null)))),t.default.createElement("footer",{className:"jobs-foot"},t.default.createElement("button",{className:"btn primary",disabled:!Ao.length,onClick:()=>Io(Ao.map(e=>e.id))},"\u8F6C\u5199\u5F53\u524D\u89C6\u56FE\u672A\u8F6C\u5199\u7684 ",Ao.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",disabled:!tt.length,onClick:()=>Io(tt)},"\u8F6C\u5199\u5DF2\u9009 ",tt.length," \u96C6"))):null,t.default.createElement("footer",{className:"player"},t.default.createElement("div",{className:"seek-wrap",ref:Ue,role:"slider",tabIndex:0,"aria-label":"\u64AD\u653E\u8FDB\u5EA6","aria-valuemin":0,"aria-valuemax":Math.round(lt||0),"aria-valuenow":Math.round(mt||0),"aria-valuetext":`${Qe(mt)} / ${Qe(lt)}`,onPointerDown:Ms,onPointerMove:Ts,onPointerUp:En,onPointerCancel:En,onKeyDown:Ds},t.default.createElement("div",{className:"seek-ticks","aria-hidden":"true"}),t.default.createElement("div",{className:"seek-track"},t.default.createElement("div",{className:"seek-fill",style:{width:`${lt?Math.min(100,Math.max(0,mt/lt*100)):0}%`}})),t.default.createElement("div",{className:"seek-thumb",style:{left:`${lt?Math.min(100,Math.max(0,mt/lt*100)):0}%`}})),t.default.createElement("div",{className:"player-body"},t.default.createElement("div",{className:"now"},G?t.default.createElement("button",{className:"now-open",onClick:()=>wt(G.id),"aria-label":"\u6253\u5F00\u5F53\u524D\u5355\u96C6\u8BE6\u60C5",title:"\u6253\u5F00\u8BE6\u60C5"},t.default.createElement(va,{item:G,size:48}),t.default.createElement("div",{className:"now-text"},t.default.createElement("div",{className:"now-title",title:G.title},G.title),t.default.createElement("div",{className:"now-artist"},G.artist))):t.default.createElement("div",{className:"now-empty"},"\u9009\u62E9\u4E00\u96C6\u5F00\u59CB\u64AD\u653E")),t.default.createElement("div",{className:"transport"},t.default.createElement("button",{className:"icon-btn",title:"\u4E0A\u4E00\u96C6",onClick:()=>Tr(-1)},t.default.createElement(Y,{name:"prev"})),t.default.createElement("button",{className:"skip-btn",title:"\u540E\u9000 15 \u79D2",onClick:()=>Ma(-15)},"\u221215"),t.default.createElement("button",{className:"play-btn",onClick:ca,disabled:!G&&jt.length===0,title:"\u64AD\u653E/\u6682\u505C (\u7A7A\u683C)"},t.default.createElement(Y,{name:xt?"pause":"play",size:20})),t.default.createElement("button",{className:"skip-btn",title:"\u524D\u8FDB 15 \u79D2",onClick:()=>Ma(15)},"+15"),t.default.createElement("button",{className:"icon-btn",title:"\u4E0B\u4E00\u96C6",onClick:()=>Tr(1)},t.default.createElement(Y,{name:"next"}))),t.default.createElement("div",{className:"player-right"},t.default.createElement("button",{className:`subs-btn ${(de?Go:zo)?"active":""}`,disabled:!G,onClick:ws,title:(de?Go:zo)?"\u6536\u8D77\u5B57\u5E55\u9762\u677F":"\u5C55\u5F00\u5B57\u5E55\u9762\u677F"},t.default.createElement(Y,{name:"wave",size:15}),t.default.createElement("span",null,X?"\u5B57\u5E55":Pe==="queued"||Pe==="running"?"\u8F6C\u5199\u4E2D":"\u8F6C\u5199")),t.default.createElement("span",{className:"time"},Qe(mt)," / ",Qe(lt)),t.default.createElement("span",{className:"rate-wrap"},t.default.createElement("button",{className:"rate-btn",onClick:()=>{f(!1),ue(e=>!e)},title:"\u64AD\u653E\u901F\u5EA6","aria-haspopup":"menu","aria-expanded":Q},Le.rate,"\xD7"),Q?t.default.createElement("span",{className:"rate-menu",role:"menu"},wi.map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":e===Le.rate,className:e===Le.rate?"is-on":"",onClick:()=>Es(e)},e,"\xD7"))):null),t.default.createElement("span",{className:"sleep-wrap"},t.default.createElement("button",{className:`rate-btn sleep-btn ${xe?"active":""}`,onClick:()=>{ue(!1),f(e=>!e)},title:"\u7761\u7720\u5B9A\u65F6","aria-haspopup":"menu","aria-expanded":Ge},t.default.createElement(Y,{name:"moon",size:14}),xe?t.default.createElement("span",{className:"sleep-left"},Qe(ae)):null),Ge?t.default.createElement("span",{className:"sleep-menu",role:"menu"},t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":!xe&&_e!==-1,className:!xe&&_e!==-1?"is-on":"",onClick:()=>Dr("off")},"\u5173\u95ED"),[15,30,45,60].map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":_e===e,className:_e===e?"is-on":"",onClick:()=>Dr(e)},e," \u5206\u949F")),t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":_e===-1,className:_e===-1?"is-on":"",onClick:()=>Dr("end")},"\u672C\u96C6\u7ED3\u675F")):null),t.default.createElement("button",{className:"icon-btn",onClick:Ls,title:"\u9759\u97F3"},t.default.createElement(Y,{name:Le.volume>0?"volume":"mute"})),t.default.createElement("input",{className:"volume",type:"range",min:0,max:1,step:.05,value:Le.volume,onChange:e=>pr(Number(e.target.value)),"aria-label":"\u97F3\u91CF"})))),ba?t.default.createElement(Br,{folders:u,folderNames:m,items:n,onClose:()=>Vt(!1),onSubmit:Fs,onPick:js,onRemoveFolder:Pn,onRescan:Bs,onDropFiles:Ln}):null,yo?t.default.createElement("div",{className:"toast"},yo):null,ge!=="idle"&&!Jt&&!Nr?t.default.createElement(Ur,{lines:Ya,draft:Wa,displayMode:so,onDisplayMode:hs,status:ge,error:yr,device:kr,count:Ya.length,elapsed:Na?Math.max(0,Math.round((Ga-Na)/1e3)):0,fontSize:qo,level:Za,hint:aa,onStop:vn,onSave:Lo,onClose:()=>Lo(!1)}):null,t.default.createElement(Vr,null),t.default.createElement("audio",{ref:Ie,preload:"metadata",onPlay:()=>We(!0),onPause:()=>{We(!1);let e=Ie.current;te.current&&e&&e.currentTime>0&&!e.ended&&Po(te.current.id,e.currentTime,e.duration||it.current,!0)},onTimeUpdate:Ps,onLoadedMetadata:Is,onEnded:As,onError:()=>{We(!1),S("\u8FD9\u4E2A\u6587\u4EF6\u65E0\u6CD5\u64AD\u653E")}}))}var o=ut(require("react"),1);var Oa="0.15.0";var V="/podwave/api";async function ze(r){let i=await fetch(r),n=await i.json().catch(()=>({}));if(!i.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return n}async function Oe(r,i,n){let p=await fetch(r,{method:i,headers:{"content-type":"application/json"},body:JSON.stringify(n??{})}),u=await p.json().catch(()=>({}));if(!p.ok)throw new Error(u.error||`\u8BF7\u6C42\u5931\u8D25 ${p.status}`);return u}function ki(r){let i=Math.max(0,Math.round(Number(r)||0)),n=Math.floor(i/3600),p=Math.floor(i%3600/60);return n>0?`${n} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function Qt(r){let i=Number(r)||0;return i?i<1024**2?`${Math.round(i/1024)} KB`:i<1024**3?`${(i/1024**2).toFixed(1)} MB`:`${(i/1024**3).toFixed(1)} GB`:"0 B"}function Ni(r){if(!r)return"";let i=new Date(r),n=p=>String(p).padStart(2,"0");return`${i.getFullYear()}-${n(i.getMonth()+1)}-${n(i.getDate())} ${n(i.getHours())}:${n(i.getMinutes())}`}function $i(r){let i=r?.projectDir;return i?r?.projectKind==="workspace"?`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 models/\uFF08${i}\uFF09`:`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u63D2\u4EF6\u76EE\u5F55\uFF08${i}\uFF09`:"\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u6570\u636E\u76EE\u5F55\u91CC"}function zi(r){return r?.projectKind==="workspace"?"\u7528\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u7528\u9879\u76EE\u6587\u4EF6\u5939"}function Ci(r){return r?.custom?"\u81EA\u5B9A\u4E49\u4F4D\u7F6E":r?.projectDir&&r.dir===r.projectDir?r.projectKind==="workspace"?"\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u9879\u76EE\u6587\u4EF6\u5939":r?.legacyDir&&r.dir===r.legacyDir?"\u539F\u6709\u7684 ~/.podwave/models":"\u9ED8\u8BA4\u4F4D\u7F6E"}var ls=[{id:"cloud",title:"\u7701\u5FC3\u4E91\u7AEF",tag:"\u63A8\u8350",desc:"\u514D\u4E0B\u8F7D\u5927\u6A21\u578B\uFF0C\u76F4\u63A5\u590D\u7528 DSH \u5DF2\u63A5\u8D26\u53F7\u4E0E\u6A21\u578B\uFF0C\u5F00\u7BB1\u5373\u7528\u3002"},{id:"offline",title:"\u5B8C\u5168\u79BB\u7EBF\u514D\u8D39",tag:"\u96F6\u8D39\u7528",desc:"\u97F3\u9891\u4E0E\u5B57\u5E55\u4E0D\u51FA\u672C\u673A\uFF0C\u4F7F\u7528\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u4E0E\u672C\u5730\u7FFB\u8BD1\u6A21\u578B\u3002"},{id:"hybrid",title:"\u7701\u94B1\u6DF7\u5408",tag:"\u5747\u8861",desc:"\u672C\u5730\u514D\u8D39\u8F6C\u5199 + DSH \u5F53\u524D\u6A21\u578B\u9AD8\u8D28\u91CF\u7FFB\u8BD1\u3002"}];function Gr(){let{theme:r,mode:i,systemTheme:n,setMode:p}=Ia(),[u,g]=(0,o.useState)("api"),[m,N]=(0,o.useState)("auto"),[b,D]=(0,o.useState)("dsh"),[L,B]=(0,o.useState)(""),[P,T]=(0,o.useState)({defaultSelection:null,providers:[]}),[k,A]=(0,o.useState)(!1),[W,K]=(0,o.useState)("zh"),[ie,H]=(0,o.useState)(!0),[Te,Ce]=(0,o.useState)(!0),[Be,De]=(0,o.useState)(!0),[Fe,pe]=(0,o.useState)(""),[ve,ye]=(0,o.useState)(null),[Se,Ve]=(0,o.useState)("https://api.deepseek.com"),[R,le]=(0,o.useState)("deepseek-chat"),[M,j]=(0,o.useState)(""),[J,we]=(0,o.useState)([]),[Ee,oe]=(0,o.useState)(!1),[ne,Xe]=(0,o.useState)(""),[me,Tt]=(0,o.useState)(!1),[je,ce]=(0,o.useState)(""),[Le,w]=(0,o.useState)([]),[Q,ue]=(0,o.useState)(!0),[Ye,at]=(0,o.useState)("bilingual"),[_e,Ke]=(0,o.useState)("auto"),[xe,O]=(0,o.useState)(!0),[ae,fe]=(0,o.useState)(!1),[Ge,f]=(0,o.useState)(.78),[F,Dt]=(0,o.useState)(18),[Ho,Vo]=(0,o.useState)(15),[ho,Ba]=(0,o.useState)(780),[Re,bo]=(0,o.useState)(""),re=(0,o.useRef)(0),[vt,Fa]=(0,o.useState)(!1),[Rt,Ht]=(0,o.useState)(""),[_o,Ze]=(0,o.useState)(15),[wt,G]=(0,o.useState)(!0),[wo,xt]=(0,o.useState)([]),[We,mt]=(0,o.useState)(null),[Et,lt]=(0,o.useState)(""),[eo,Ko]=(0,o.useState)(!1),[ha,ba]=(0,o.useState)({asrModel:"",translateModel:""}),[Vt,xo]=(0,o.useState)(""),[et,yo]=(0,o.useState)(""),[rt,X]=(0,o.useState)(null),[Lt,Pe]=(0,o.useState)({showSidebarPanel:!0}),[nt,Wo]=(0,o.useState)({mode:"copy",orphans:0,orphanBytes:0}),[ko,_t]=(0,o.useState)([]),[xr,ja]=(0,o.useState)(""),[qo,Ua]=(0,o.useState)(0),[No,Ha]=(0,o.useState)(0),[Jo,$o]=(0,o.useState)({files:0,bytes:0}),[wa,xa]=(0,o.useState)(!1),[se,Xo]=(0,o.useState)(null),[Yo,Va]=(0,o.useState)(null),[Pt,zo]=(0,o.useState)(null),[to,Go]=(0,o.useState)(!1),[oo,Zr]=(0,o.useState)("auto"),[ya,ke]=(0,o.useState)(!1),[Kt,Zo]=(0,o.useState)(null),[_a,yt]=(0,o.useState)(!1),[st,It]=(0,o.useState)(""),[Ka,Wa]=(0,o.useState)(""),[Qo,ee]=(0,o.useState)(""),ka=(0,o.useRef)(0),he=(0,o.useCallback)(s=>{Wa(s),window.clearTimeout(ka.current),ka.current=window.setTimeout(()=>Wa(""),2400)},[]),Co=(0,o.useCallback)(async()=>{try{let d=(await navigator.mediaDevices.enumerateDevices()).filter(x=>x.kind==="audioinput");return w(d),d}catch{return[]}},[]),dt=(0,o.useCallback)(async()=>{try{let[s,d,x,be,Ct,so,io,Ie,Yt,Ue,te,sa]=await Promise.all([ze(`${V}/history`),ze(`${V}/live/history`).catch(()=>({items:[]})),ze(`${V}/models`),ze(`${V}/translate/settings`),ze(`${V}/ui-settings`),ze(`${V}/transcribe/settings`),ze(`${V}/import/settings`),ze(`${V}/setup`),ze(`${V}/update`),ze(`${V}/live`),ze(`${V}/xyz/cache`).catch(()=>({files:0,bytes:0})),ze(`${V}/dsh/models`).catch(()=>({defaultSelection:null,providers:[]}))]);T({defaultSelection:sa?.defaultSelection||null,providers:Array.isArray(sa?.providers)?sa.providers:[]}),$o({files:Number(te?.files)||0,bytes:Number(te?.bytes)||0}),Xo(Ie),Zo(Yt),Ie?.job?.status==="running"&&ke(!0),Wo({mode:io.mode||"copy",orphans:io.orphans||0,orphanBytes:io.orphanBytes||0}),Pe({showSidebarPanel:Ct?.showSidebarPanel!==!1}),Ce(Ct?.autoShowTranslation!==!1),Fa(Ct?.advancedOpen===!0),Ht((so.hotwords||[]).join(" ")),Ze(so.chunkMinutes||15),G(so.diarize!==!1),g(so.provider||"api"),N(so.asrChannel||"auto"),De(so.realtime!==!1),ce(Ue?.deviceId||""),ue(Ue?.saveOnStop!==!1),at(["original","bilingual","translation"].includes(Ue?.displayMode)?Ue.displayMode:"bilingual"),Ke(Ue?.source||"auto"),O(Ue?.tap?.supported!==!1),fe(!!Ue?.draft?.available),Number.isFinite(Number(Ue?.opacity))&&f(Number(Ue.opacity)),Number.isFinite(Number(Ue?.fontSize))&&Dt(Number(Ue.fontSize)),Number.isFinite(Number(Ue?.translationFontSize))&&Vo(Number(Ue.translationFontSize)),Number.isFinite(Number(Ue?.width))&&Ba(Number(Ue.width)),Co(),_t(s.items||[]),ja(s.dir||""),Ua(Number(s.bytes)||0),Ha(Array.isArray(d?.items)?d.items.length:0),xt(x.models||[]),mt(x.storage||null),lt(x.storage?.dir||""),ba(x.config||{asrModel:"",translateModel:""}),X(x.transcribe||null),xo(x.config?.asrModel||""),yo(x.config?.translateModel||""),ye(be),D(be.provider||"dsh"),B(be.dshRoute||""),K(be.target==="en"?"en":"zh"),H(be.autoAfterTranscribe!==!1),Ve(be.apiBase||"https://api.deepseek.com"),le(be.apiModel||"deepseek-chat"),j(""),ee(""),be.provider==="api"&&Oe(`${V}/translate/models`,"POST",{base:be.apiBase,key:void 0}).then(it=>{let Ft=Array.isArray(it?.models)?it.models:[];we(Ft),Xe(Ft.length?`\u5DF2\u53D1\u73B0 ${Ft.length} \u4E2A\u6A21\u578B`:"")}).catch(()=>{})}catch(s){ee(s.message)}},[Co]);(0,o.useEffect)(()=>{dt()},[dt]),(0,o.useEffect)(()=>{let s=!1;return ze(`${V}/setup/plan?source=${oo}&mode=${u==="local"||b==="local"?"local":"basic"}`).then(x=>{s||Va(x)}).catch(()=>{}),()=>{s=!0}},[oo,u,b,se?.job?.status]),(0,o.useEffect)(()=>{if(!ya&&se?.job?.status!=="running")return;let s=window.setInterval(async()=>{try{let d=await ze(`${V}/setup`);Xo(d),d.job?.status!=="running"&&(ke(!1),dt())}catch{}},2500);return()=>window.clearInterval(s)},[ya,se?.job?.status,dt]);let qa=u==="api"&&b==="dsh"?"cloud":u==="local"&&b==="local"?"offline":u==="local"&&b==="dsh"?"hybrid":"custom",Ro=async s=>{if(!Fe){pe(s),ee("");try{let d=await Oe(`${V}/preset`,"POST",{preset:s});d.transcribe&&(g(d.transcribe.provider||"api"),d.transcribe.runtime&&X(d.transcribe.runtime)),d.translate&&(ye(d.translate),D(d.translate.provider||"dsh"),H(d.translate.autoAfterTranscribe!==!1)),d.models&&(ba(d.models.config||{asrModel:"",translateModel:""}),xo(d.models.config?.asrModel||""),yo(d.models.config?.translateModel||""),xt(d.models.models||[]),mt(d.models.storage||null));let x=ls.find(be=>be.id===s)?.title||s;he(`\u5DF2\u5207\u6362\u5230\u300C${x}\u300D`)}catch(d){ee(d.message)}finally{pe("")}}},kt=async(s,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ee("");try{let x=await Oe(`${V}/transcribe/settings`,"PUT",s);x.provider&&g(x.provider),x.asrChannel&&N(x.asrChannel),typeof x.realtime=="boolean"&&De(x.realtime),typeof x.diarize=="boolean"&&G(x.diarize),Number.isFinite(Number(x.chunkMinutes))&&Ze(Number(x.chunkMinutes)),Array.isArray(x.hotwords)&&Ht(x.hotwords.join(" ")),x.runtime&&X(x.runtime),d&&he(d)}catch(x){ee(x.message)}},pt=async(s,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ee("");try{let x=await Oe(`${V}/translate/settings`,"PUT",s);return ye(x),D(x.provider||"dsh"),typeof x.dshRoute=="string"&&B(x.dshRoute),K(x.target==="en"?"en":"zh"),H(x.autoAfterTranscribe!==!1),x.apiBase&&Ve(x.apiBase),x.apiModel&&le(x.apiModel),d&&he(d),x}catch(x){return ee(x.message),null}},So=async(s,d="")=>{try{let x=await Oe(`${V}/ui-settings`,"PUT",s);typeof x?.showSidebarPanel=="boolean"&&Pe({showSidebarPanel:x.showSidebarPanel}),typeof x?.autoShowTranslation=="boolean"&&Ce(x.autoShowTranslation),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:x})),d&&he(d)}catch(x){ee(x.message)}},ao=async(s,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ee("");try{let x=await Oe(`${V}/live/settings`,"PUT",s);typeof x.saveOnStop=="boolean"&&ue(x.saveOnStop),["original","bilingual","translation"].includes(x.displayMode)&&at(x.displayMode),x.source&&Ke(x.source),typeof x.deviceId=="string"&&ce(x.deviceId),d&&he(d)}catch(x){ee(x.message)}},Mo=async()=>{let s=M.trim();if(!s)return;It("key");let d=await pt({apiKey:s},"API Key \u5DF2\u4FDD\u5B58");It(""),d&&(j(""),ze(`${V}/transcribe/settings`).then(x=>{x?.runtime&&X(x.runtime)}).catch(()=>{}))},tt=async(s=Se,d=R)=>{let x=String(s||"").trim(),be=String(d||"").trim(),Ct={};x&&(Ct.apiBase=x),be&&be!=="__saved"&&(Ct.apiModel=be),Object.keys(Ct).length&&await pt(Ct,"\u7F51\u5173\u8BBE\u7F6E\u5DF2\u4FDD\u5B58")},Wt=async()=>{let s=Rt.split(/[\s,，、]+/).map(d=>d.trim()).filter(Boolean).slice(0,500);await kt({hotwords:s},"\u70ED\u8BCD\u5DF2\u4FDD\u5B58")},Nt=async s=>{ee("");try{let d=await Oe(`${V}/models`,"PUT",s);ba(d.config),xo(d.config?.asrModel||""),yo(d.config?.translateModel||""),xt(d.models||[]),X(d.transcribe||null),d.translate&&ye(d.translate),he("\u6A21\u578B\u5DF2\u5207\u6362")}catch(d){ee(d.message)}},At=s=>{Number.isFinite(Number(s.opacity))&&f(Number(s.opacity)),Number.isFinite(Number(s.fontSize))&&Dt(Number(s.fontSize)),Number.isFinite(Number(s.translationFontSize))&&Vo(Number(s.translationFontSize)),Number.isFinite(Number(s.width))&&Ba(Number(s.width)),window.clearTimeout(re.current),re.current=window.setTimeout(()=>{Oe(`${V}/live/settings`,"PUT",s).catch(d=>ee(d.message))},300)},ea=async()=>{bo("\u6B63\u5728\u8BF7\u6C42\u97F3\u9891\u8BBE\u5907\u6743\u9650\u2026");try{let d=await navigator.mediaDevices.getUserMedia({audio:!0});for(let x of d.getTracks())x.stop()}catch(d){bo(`\u65E0\u6CD5\u8BFB\u53D6\u97F3\u9891\u8BBE\u5907\uFF1A${d.message||d}`);return}let s=await Co();bo(s.length?`\u627E\u5230 ${s.length} \u4E2A\u97F3\u9891\u8F93\u5165\u8BBE\u5907`:"\u672A\u53D1\u73B0\u97F3\u9891\u8F93\u5165\u8BBE\u5907")},ta=async(s="basic")=>{ee(""),ke(!0);try{await Oe(`${V}/setup/install`,"POST",{source:oo,mode:s});let d=await ze(`${V}/setup`);Xo(d),he(s==="local"?"\u5F00\u59CB\u4E0B\u8F7D\u79BB\u7EBF\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u2026":"\u5F00\u59CB\u5B89\u88C5\u57FA\u7840\u7EC4\u4EF6\u2026")}catch(d){ke(!1),ee(d.message)}},Ja=async()=>{try{await Oe(`${V}/setup/cancel`,"POST",{}),he("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u5B89\u88C5")}catch(s){ee(s.message)}},Xa=async()=>{Go(!0);try{let s=await ze(`${V}/setup/verify`);zo(s),he(s.ok?"\u73AF\u5883\u68C0\u67E5\u5168\u90E8\u901A\u8FC7":"\u90E8\u5206\u68C0\u67E5\u9879\u672A\u901A\u8FC7")}catch(s){he(s.message||"\u68C0\u67E5\u5931\u8D25")}finally{Go(!1)}},ge=async()=>{try{let s=await ze(`${V}/setup/diagnose`),d=JSON.stringify(s,null,2);try{await navigator.clipboard.writeText(d)}catch{let x=document.createElement("textarea");x.value=d,x.style.position="fixed",x.style.opacity="0",document.body.appendChild(x),x.select(),document.execCommand("copy"),x.remove()}he("\u8BCA\u65AD\u4FE1\u606F\u5DF2\u590D\u5236")}catch(s){he(s.message||"\u590D\u5236\u5931\u8D25")}},$t=async()=>{A(!0);try{let[s,d,x]=await Promise.all([ze(`${V}/dsh/models?force=1`),ze(`${V}/transcribe/settings`).catch(()=>null),ze(`${V}/translate/settings`).catch(()=>null)]);T({defaultSelection:s?.defaultSelection||null,providers:Array.isArray(s?.providers)?s.providers:[]}),d?.runtime&&X(d.runtime),d?.asrChannel&&N(d.asrChannel),x&&ye(x),he("\u5DF2\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868")}catch(s){ee(s.message||"\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{A(!1)}},Ya=async()=>{oe(!0),Xe("");try{let s=await Oe(`${V}/translate/models`,"POST",{base:Se,key:M.trim()||void 0}),d=Array.isArray(s?.models)?s.models:[];we(d),Xe(d.length?`\u5DF2\u53D1\u73B0 ${d.length} \u4E2A\u6A21\u578B`:"\u8BE5\u5730\u5740\u672A\u8FD4\u56DE\u6A21\u578B\u5217\u8868\uFF0C\u53EF\u624B\u52A8\u8F93\u5165")}catch(s){Xe(s.message||"\u83B7\u53D6\u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{oe(!1)}},Ot=async(s,d=!0)=>{Ko(!0),ee("");try{let x=await Oe(`${V}/models/dir`,"POST",{dir:s,move:d});mt(x.storage||null),xt(x.models||[]),lt(x.storage?.dir||"");let be=(x.moved||[]).length;he(be?`\u5DF2\u8FC1\u79FB ${be} \u4E2A\u6A21\u578B`:"\u6A21\u578B\u76EE\u5F55\u5DF2\u66F4\u65B0")}catch(x){ee(x.message)}finally{Ko(!1)}},yr=async s=>{It(`model:${s}`),ee("");try{let d=await Oe(`${V}/models/remove`,"POST",{name:s});mt(d||null),xt(d.models||[]),he(`\u5DF2\u5220\u9664 ${s}`)}catch(d){ee(d.message)}finally{It("")}},qt=async s=>{ee("");try{let d=await Oe(`${V}/import/settings`,"PUT",{mode:s});Wo(x=>({...x,mode:d.mode})),he("\u5BFC\u5165\u65B9\u5F0F\u5DF2\u4FDD\u5B58")}catch(d){ee(d.message)}},kr=async()=>{if(nt.orphans&&await bt({title:"\u6E05\u7406\u5BFC\u5165\u526F\u672C",message:`\u6E05\u7406 ${nt.orphans} \u4E2A\u672A\u5F15\u7528\u7684\u5BFC\u5165\u526F\u672C\uFF1F\u4E0D\u4F1A\u5F71\u54CD\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u6E05\u7406"})){It("imports");try{let s=await Oe(`${V}/imports/orphans`,"DELETE",{});Wo(d=>({...d,orphans:0,orphanBytes:0})),he(`\u5DF2\u6E05\u7406 ${s.removed||0} \u4E2A\u526F\u672C`)}catch(s){ee(s.message)}finally{It("")}}},oa=async()=>{yt(!0);try{Zo(await ze(`${V}/update?force=1`))}catch{he("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}finally{yt(!1)}},Na=()=>{let s=!vt;Fa(s),Oe(`${V}/ui-settings`,"PUT",{advancedOpen:s}).catch(()=>{})},zt=wo.length?wo:[{name:ha.asrModel||"moss-transcribe-diarize",kind:"asr",ready:!!rt?.modelReady},{name:ha.translateModel||"hy-mt3-1.8b-4bit",kind:"translate",ready:!!ve?.localReady}],Ga=s=>s.kind||(/asr|sensevoice|sherpa|moss/i.test(s.name)?"asr":/^hy-mt/i.test(s.name)?"translate":""),$a=zt.filter(s=>Ga(s)==="asr"&&s.ready!==!1),Za=zt.filter(s=>Ga(s)==="translate"&&s.ready!==!1),Qa=(s,d)=>{if(!d||s.some(be=>be.name===d))return s;let x=zt.find(be=>be.name===d);return[{name:d,ready:x?x.ready!==!1:!1,kind:x?.kind||"",missing:!0},...s]},aa=Qa($a.length?$a:zt,Vt),To=Qa(Za.length?Za:zt,et),Jt=!!(rt?.installed&&rt?.modelReady),Bt=!!ve?.localReady,Xt=u==="local"&&!Jt||b==="local"&&!Bt,ro=!!(ve?.hasApiKey||rt?.api?.hasKey),Qr=Array.isArray(rt?.asrChannels)?rt.asrChannels:[],ra=rt?.activeAsrChannel||null,na=!!(rt?.api?.hasKey||ra),Ra=ve?.dshDefaultLabel||(P.defaultSelection?`${P.defaultSelection.provider} / ${P.defaultSelection.model}`:""),Nr=!L||P.providers.some(s=>s.models?.some(d=>d.value===L)),no=!!(Oa&&se?.version&&se.version!==Oa),Do=!!(ya||se?.job?.status==="running");return o.default.createElement("div",{className:"podwave-root podwave-settings-host","data-pw-theme":r,style:{height:"auto",overflow:"visible"}},o.default.createElement("style",null,mr),o.default.createElement("div",{className:"podwave-settings"},o.default.createElement("header",{className:"settings-head"},o.default.createElement("h1",null,"\u64AD\u5BA2"),o.default.createElement("p",null,"\u6240\u6709\u4FEE\u6539\u81EA\u52A8\u4FDD\u5B58\uFF0C\u7ACB\u5373\u751F\u6548\u3002")),no?o.default.createElement("div",{className:"settings-stale"},"\u63D2\u4EF6\u5DF2\u66F4\u65B0\u5230 v",Oa,"\uFF0C\u5F53\u524D\u8FD0\u884C\u7684\u540E\u53F0\u4ECD\u662F v",se.version,"\u3002",o.default.createElement("strong",null,"\u91CD\u542F DSH")," \u540E\u6240\u6709\u65B0\u4F18\u5316\u5C06\u5B8C\u5168\u751F\u6548\u3002"):null,Qo?o.default.createElement("div",{className:"banner error",onClick:()=>ee("")},Qo):null,Ka?o.default.createElement("div",{className:"settings-message"},Ka):null,o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5916\u89C2\u6A21\u5F0F"),o.default.createElement("p",{className:"settings-hint"},"\u5207\u6362\u6D45\u8272\u3001\u6DF1\u8272\u6216\u81EA\u52A8\u8DDF\u968F\u7CFB\u7EDF\u5916\u89C2\uFF0C\u4E3B\u754C\u9762\u4E0E\u8BBE\u7F6E\u9875\u5B9E\u65F6\u540C\u6B65\u3002"),o.default.createElement("div",{className:"theme-cards",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},o.default.createElement("button",{type:"button",className:`theme-card ${i==="light"?"is-active":""}`,"aria-pressed":i==="light",onClick:()=>{p("light"),he("\u5DF2\u5207\u6362\u5230\u6D45\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-l"}),o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"}),o.default.createElement("div",{className:"sw-bar is-c"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6D45\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u62C9\u4E1D\u6696\u7070\u9762\u677F\uFF0C\u65E5\u95F4\u9AD8\u6E05\u6670"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="dark"?"is-active":""}`,"aria-pressed":i==="dark",onClick:()=>{p("dark"),he("\u5DF2\u5207\u6362\u5230\u6DF1\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-dark-l"}),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}),o.default.createElement("div",{className:"sw-bar is-c-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6DF1\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u9633\u6781\u77F3\u58A8\u6697\u9762\uFF0C\u591C\u95F4\u4F4E\u7729\u5149"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="system"?"is-active":""}`,"aria-pressed":i==="system",onClick:()=>{p("system"),he("\u5DF2\u5207\u6362\u4E3A\u8DDF\u968F\u7CFB\u7EDF")}},o.default.createElement("div",{className:"theme-swatch sw-sys","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"})),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u8DDF\u968F\u7CFB\u7EDF"),o.default.createElement("span",null,"\u5F53\u524D\u7CFB\u7EDF\u4E3A",n==="dark"?"\u6DF1\u8272":"\u6D45\u8272"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u4F7F\u7528\u65B9\u5F0F\uFF08\u4E00\u952E\u914D\u7F6E\uFF09"),o.default.createElement("p",{className:"settings-hint"},"\u9009\u4E00\u79CD\u6700\u987A\u624B\u7684\u65B9\u5F0F\uFF0C\u8F6C\u5199\u548C\u7FFB\u8BD1\u4F1A\u81EA\u52A8\u914D\u5408\u597D\u3002"),o.default.createElement("div",{className:"preset-grid"},ls.map(s=>{let d=qa===s.id;return o.default.createElement("button",{key:s.id,type:"button",className:`preset-card ${d?"is-active":""}`,disabled:!!Fe,onClick:()=>Ro(s.id)},o.default.createElement("div",{className:"preset-head"},o.default.createElement("span",{className:"preset-title"},s.title),o.default.createElement("span",{className:`preset-tag ${d?"is-active":""}`},d?"\u5F53\u524D":s.tag)),o.default.createElement("p",{className:"preset-desc"},s.desc))})),o.default.createElement("div",{className:"preset-summary"},o.default.createElement("span",null,"\u8F6C\u5199\uFF1A",u==="local"?Jt?`\u672C\u5730 ${rt?.modelName||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u6A21\u578B\u672A\u5C31\u7EEA":na?`${ra?.label||"DSH \u4E91\u7AEF\u8BC6\u522B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672A\u68C0\u6D4B\u5230 DSH \u8BED\u97F3\u901A\u9053"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u7FFB\u8BD1\uFF1A",b==="dsh"?ve?.dshReady?`DSH\uFF08${ve.dshLabel}\uFF09`:"DSH \u6A21\u578B\uFF08\u5F85\u9009\u62E9\uFF09":b==="local"?Bt?`\u672C\u5730 ${ve?.localModel||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u7FFB\u8BD1\u672A\u5C31\u7EEA":`\u81EA\u5B9A\u4E49 API\uFF08${R}\uFF09`)),Xt?o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{className:"settings-btn",disabled:Do,onClick:()=>ta("local")},Do?"\u6B63\u5728\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B\u2026":"\u4E00\u952E\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B"),Do?o.default.createElement("button",{className:"settings-btn ghost",onClick:Ja},"\u53D6\u6D88"):o.default.createElement("span",{className:"settings-status"},Yo?.totalBytes?`\u7EA6\u9700\u4E0B\u8F7D ${Qt(Yo.totalBytes)}`:"\u5B89\u88C5 Python \u8FD0\u884C\u73AF\u5883\u4E0E\u63A8\u8350\u672C\u5730\u6A21\u578B")):null,se?.job&&(Do||se.job.error)?o.default.createElement("div",{className:"setup-job"},o.default.createElement("div",{className:"setup-job-line"},o.default.createElement("span",null,se.job.stage||se.job.status),o.default.createElement("span",null,se.job.progress||0,"% \xB7 ",Qt(se.job.bytes)," / ",Qt(se.job.expected))),o.default.createElement("div",{className:"setup-progress"},o.default.createElement("span",{style:{width:`${se.job.progress||0}%`}})),se.job.error?o.default.createElement("p",{className:"settings-empty"},"\u5931\u8D25\uFF1A",se.job.error):null):null,o.default.createElement("div",{className:"settings-fields",style:{marginTop:14}},o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u8F6C\u5199\u6A21\u578B"),u==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:Vt,onChange:s=>Nt({asrModel:s.target.value})},aa.map(s=>o.default.createElement("option",{key:s.name,value:s.name},s.name,s.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},Jt?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:m,onChange:s=>{let d=s.target.value;N(d),kt({asrChannel:d},"\u8F6C\u5199\u901A\u9053\u5DF2\u5207\u6362")}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u590D\u7528 DSH \u5DF2\u63A5\u901A\u9053",ra?`\uFF08${ra.label}\uFF09`:"\uFF08\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u901A\u9053\uFF09"),Qr.map(s=>o.default.createElement("option",{key:s.id,value:s.id},s.label))),o.default.createElement("span",{className:"settings-status"},na?"\u5DF2\u5C31\u7EEA":"\u9700\u5728 DSH \u767B\u5F55\u6216\u914D Key"))),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u6A21\u578B"),b==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:et,onChange:s=>Nt({translateModel:s.target.value})},To.map(s=>o.default.createElement("option",{key:s.name,value:s.name},s.name,s.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},Bt?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):b==="api"?o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"settings-status",style:{flex:1}},"\u81EA\u5B9A\u4E49\u7F51\u5173\uFF08",R,"\uFF09"),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>{vt||Na()}},"\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:L,onChange:s=>{let d=s.target.value;B(d),pt({provider:"dsh",dshRoute:d},d?"\u5DF2\u56FA\u5B9A DSH \u7FFB\u8BD1\u6A21\u578B":"\u5DF2\u8BBE\u4E3A\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B")}},o.default.createElement("option",{value:""},"\u8DDF\u968F DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B",Ra?`\uFF08${Ra}\uFF09`:""),!Nr&&L?o.default.createElement("option",{value:L},L,"\uFF08\u5DF2\u4FDD\u5B58\uFF09"):null,P.providers.map(s=>o.default.createElement("optgroup",{key:s.id,label:s.name},s.models.map(d=>o.default.createElement("option",{key:d.value,value:d.value},d.name!==d.id?`${d.name} (${d.id})`:d.id))))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",disabled:k,onClick:$t},k?"\u540C\u6B65\u4E2D\u2026":"\u5237\u65B0\u6A21\u578B"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B57\u5E55\u4E0E\u7FFB\u8BD1"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u76EE\u6807\u8BED\u8A00"),o.default.createElement("select",{value:W,onChange:s=>{let d=s.target.value==="en"?"en":"zh";K(d),pt({target:d},"\u76EE\u6807\u8BED\u8A00\u5DF2\u66F4\u65B0"),So({translateTarget:d})}},o.default.createElement("option",{value:"zh"},"\u4E2D\u6587\uFF08\u5916\u8BED\u81EA\u52A8\u8BD1\u6210\u4E2D\u6587\uFF09"),o.default.createElement("option",{value:"en"},"English\uFF08\u4E2D\u6587\u81EA\u52A8\u8BD1\u6210\u82F1\u6587\uFF09"))),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ie,onChange:s=>{let d=s.target.checked;H(d),pt({autoAfterTranscribe:d})}}),o.default.createElement("span",null,"\u5916\u8BED\u64AD\u5BA2\u8F6C\u5199\u5B8C\u81EA\u52A8\u7FFB\u8BD1\uFF08\u4E2D\u6587\u64AD\u5BA2\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4E0D\u7528\u518D\u624B\u52A8\u70B9\u7FFB\u8BD1\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Te,onChange:s=>{let d=s.target.checked;Ce(d),So({autoShowTranslation:d},"\u5DF2\u81EA\u52A8\u4FDD\u5B58")}}),o.default.createElement("span",null,"\u6253\u5F00\u5DF2\u6709\u8BD1\u6587\u7684\u5355\u96C6\u65F6\u9ED8\u8BA4\u5C55\u793A\u53CC\u8BED\u5B57\u5E55")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Be,onChange:s=>{let d=s.target.checked;De(d),kt({realtime:d})}}),o.default.createElement("span",null,"\u8FB9\u64AD\u8FB9\u51FA\u5B57\u5E55\uFF08\u4E91\u7AEF\u8F6C\u5199\u6A21\u5F0F\u4E0B\uFF0C\u64AD\u653E\u65F6\u6309\u8FDB\u5EA6\u6EDA\u52A8\u8BC6\u522B\uFF09")))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B9E\u65F6\u5B57\u5E55\uFF08\u542C\u7535\u8111\u58F0\u97F3\uFF09"),o.default.createElement("p",{className:"settings-hint"},xe?"macOS 14.2+ \u76F4\u63A5\u76D1\u542C\u7CFB\u7EDF\u58F0\u97F3\uFF0C\u65E0\u9700\u865A\u62DF\u58F0\u5361\u3002\u5B57\u5E55\u6846\u53EF\u76F4\u63A5\u62D6\u8FB9\u7F18\u6216\u53F3\u4E0B\u89D2\u6539\u5927\u5C0F\uFF08\u53CC\u51FB\u53F3\u4E0B\u89D2\u6062\u590D\u81EA\u52A8\u9AD8\u5EA6\uFF09\uFF0C\u60AC\u505C\u70B9 \u2699 \u53EF\u968F\u65F6\u5207\u663E\u793A\u5185\u5BB9\u3002":"\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891\u3001\u76F4\u64AD\u6216\u4F1A\u8BAE\uFF0C\u9700\u8981\u914D\u5408\u865A\u62DF\u58F0\u5361\uFF08\u53EF\u5728\u4E0B\u65B9\u9AD8\u7EA7\u8BBE\u7F6E\u4E2D\u9009\u8BBE\u5907\uFF09\u3002"),o.default.createElement("div",{className:"preset-summary",style:{marginBottom:12,alignItems:"center"}},o.default.createElement("span",null,"\u91C7\u96C6\uFF1A",xe?"\u7CFB\u7EDF\u97F3\u9891\u76F4\u91C7\uFF08\u5DF2\u652F\u6301\uFF09":"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u77AC\u65F6\u6EDA\u5B57\u8349\u7A3F\uFF1A",ae?"\u5DF2\u542F\u7528\uFF08\u672C\u5730 SenseVoice\uFF09":"\u672A\u5B89\u88C5 SenseVoice\uFF0C\u4F7F\u7528\u4E91\u7AEF\u76F4\u51FA"),xe?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>Oe(`${V}/live/open-privacy`,"POST",{}).catch(()=>{}),title:"\u524D\u5F80 macOS \u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u5F55\u5C4F\u4E0E\u7CFB\u7EDF\u5F55\u97F3"},"\u6253\u5F00\u7CFB\u7EDF\u5F55\u97F3\u6743\u9650\u8BBE\u7F6E"):null),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u663E\u793A\u5185\u5BB9"),o.default.createElement("select",{value:Ye,onChange:s=>{let d=s.target.value;at(d),ao({displayMode:d},"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F\u5DF2\u66F4\u65B0")}},o.default.createElement("option",{value:"bilingual"},"\u539F\u6587 + \u8BD1\u6587\uFF08\u53CC\u8BED\uFF09"),o.default.createElement("option",{value:"original"},"\u4EC5\u663E\u793A\u539F\u6587\uFF08\u66F4\u5FEB\uFF0C\u4E0D\u8C03\u7528\u7FFB\u8BD1\uFF09"),o.default.createElement("option",{value:"translation"},"\u4EC5\u663E\u793A\u8BD1\u6587\uFF08\u65E0\u8BD1\u6587\u65F6\u5E73\u6ED1\u663E\u793A\u539F\u6587\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E95\u677F\u4E0D\u900F\u660E\u5EA6"),o.default.createElement("input",{type:"range",min:"15",max:"100",step:"1",value:Math.round(Ge*100),onChange:s=>At({opacity:Number(s.target.value)/100})}),o.default.createElement("span",{className:"settings-status"},Math.round(Ge*100),"%")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u539F\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:F,onChange:s=>At({fontSize:Number(s.target.value)})}),o.default.createElement("span",{className:"settings-status"},F,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u8BD1\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"10",max:"42",step:"1",value:Ho,onChange:s=>At({translationFontSize:Number(s.target.value)})}),o.default.createElement("span",{className:"settings-status"},Ho,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7A97\u53E3\u5BBD\u5EA6"),o.default.createElement("input",{type:"range",min:"380",max:"1200",step:"10",value:ho,onChange:s=>At({width:Number(s.target.value)})}),o.default.createElement("span",{className:"settings-status"},ho,"px")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Q,onChange:s=>{let d=s.target.checked;ue(d),ao({saveOnStop:d})}}),o.default.createElement("span",null,"\u505C\u6B62\u5B9E\u65F6\u5B57\u5E55\u65F6\u81EA\u52A8\u4FDD\u5B58\u8BB0\u5F55\uFF08\u53EF\u5728\u64AD\u5BA2\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u56DE\u770B\u4E0E\u5BFC\u51FA\uFF09")))),o.default.createElement("section",{className:`settings-card collapsible ${vt?"is-open":""}`},o.default.createElement("button",{type:"button",className:"card-head",onClick:Na,"aria-expanded":vt,title:vt?"\u6536\u8D77\u9AD8\u7EA7\u8BBE\u7F6E":"\u5C55\u5F00\u9AD8\u7EA7\u8BBE\u7F6E"},o.default.createElement("h2",null,"\u9AD8\u7EA7\u8BBE\u7F6E"),o.default.createElement("span",{className:"card-badge"},"\u6A21\u578B \xB7 \u7F51\u5173 \xB7 \u70ED\u8BCD \xB7 \u8BBE\u5907 \xB7 \u8BCA\u65AD"),o.default.createElement("span",{className:"card-caret","aria-hidden":"true"},"\u25BE")),vt?o.default.createElement("div",{className:"advanced-body"},o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u7FFB\u8BD1\u5F15\u64CE\u4E0E\u81EA\u5B9A\u4E49\u7F51\u5173"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u5F15\u64CE"),o.default.createElement("select",{value:b,onChange:s=>pt({provider:s.target.value})},o.default.createElement("option",{value:"dsh"},"DSH \u5F53\u524D\u6A21\u578B"),o.default.createElement("option",{value:"local"},"\u672C\u5730\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("option",{value:"api"},"\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9 API"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"API \u5730\u5740"),o.default.createElement("input",{value:Se,onChange:s=>Ve(s.target.value),onBlur:()=>tt(Se,R),placeholder:"https://api.deepseek.com",spellCheck:!1})),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u5BF9\u8BDD\u6A21\u578B"),me||!J.length?o.default.createElement("input",{value:R,onChange:s=>le(s.target.value),onBlur:()=>tt(Se,R),placeholder:"deepseek-chat",spellCheck:!1}):o.default.createElement("select",{value:(J.includes(R),R),onChange:s=>{let d=s.target.value;le(d),tt(Se,d)}},!J.includes(R)&&R?o.default.createElement("option",{value:R},R,"\uFF08\u5F53\u524D\u5DF2\u4FDD\u5B58\uFF09"):null,J.map(s=>o.default.createElement("option",{key:s,value:s},s))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:Ya,disabled:Ee},Ee?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u5217\u8868"),J.length?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>Tt(s=>!s)},me?"\u9009\u5217\u8868":"\u624B\u586B"):null),ne?o.default.createElement("p",{className:"settings-status"},ne):null,o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u81EA\u5B9A\u4E49 API Key"),o.default.createElement("input",{type:"password",value:M,onChange:s=>j(s.target.value),onBlur:Mo,onKeyDown:s=>{s.key==="Enter"&&(s.preventDefault(),Mo())},placeholder:ro?`\u5DF2\u4FDD\u5B58 ${ve?.apiKeyMasked||"sk-****"}\uFF08\u53EF\u9009\uFF0C\u4EC5\u81EA\u5B9A\u4E49\u7F51\u5173\u7528\uFF09`:"sk-...\uFF08\u53EF\u9009\uFF0C\u4EC5\u4E0D\u4F7F\u7528 DSH \u901A\u9053\u65F6\u586B\u5199\uFF09",spellCheck:!1}),M.trim()?o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:st==="key",onClick:Mo},st==="key"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"):o.default.createElement("span",{className:"settings-status"},ro?"\u5DF2\u914D\u7F6E":"\u672A\u586B\u5199")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u8F6C\u5199\u7EC6\u8282"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E13\u6709\u70ED\u8BCD"),o.default.createElement("input",{value:Rt,onChange:s=>Ht(s.target.value),onBlur:Wt,onKeyDown:s=>{s.key==="Enter"&&(s.preventDefault(),Wt())},placeholder:"\u7A7A\u683C\u5206\u9694\uFF0C\u4F8B\u5982\uFF1ADeepSeek \u64AD\u5BA2 \u7845\u8C37"})),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u5206\u5757\uFF08\u5206\uFF09"),o.default.createElement("input",{type:"number",min:"1",max:"60",value:_o,onChange:s=>Ze(s.target.value),onBlur:()=>kt({chunkMinutes:Math.min(60,Math.max(1,Number(_o)||15))})}),o.default.createElement("span",{className:"settings-status"},"\u4EC5\u672C\u5730\u6A21\u578B\u751F\u6548")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:wt,onChange:s=>{let d=s.target.checked;G(d),kt({diarize:d})}}),o.default.createElement("span",null,"\u81EA\u52A8\u8BC6\u522B\u8BF4\u8BDD\u4EBA\uFF08MOSS \u81EA\u5E26\uFF1B\u5176\u5B83\u5F15\u64CE\u9700\u672C\u5730\u58F0\u7EB9\u6A21\u578B\uFF09")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u672C\u5730\u6A21\u578B\u4E0E\u5B58\u50A8\u4F4D\u7F6E"),rt?.modelProblem?o.default.createElement("p",{className:"settings-stale"},rt.modelProblem):null,o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u8F6C\u5199\u6A21\u578B"),o.default.createElement("select",{value:Vt,onChange:s=>{let d=s.target.value;xo(d),Nt({asrModel:d})}},aa.map(s=>o.default.createElement("option",{key:s.name,value:s.name},s.name,s.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":s.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09")))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u7FFB\u8BD1\u6A21\u578B"),o.default.createElement("select",{value:et,onChange:s=>{let d=s.target.value;yo(d),Nt({translateModel:d})}},To.map(s=>o.default.createElement("option",{key:s.name,value:s.name},s.name,s.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":s.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09"))))),We?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"model-path",style:{marginTop:10}},o.default.createElement("code",{className:"model-path-text",title:We.dir},We.dir),o.default.createElement("span",{className:"model-path-size"},Ci(We)," \xB7 \u5171 ",Qt(We.totalBytes))),o.default.createElement("p",{className:"settings-hint"},$i(We)),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u66F4\u6539\u5B58\u653E\u4F4D\u7F6E"),o.default.createElement("input",{value:Et,onChange:s=>lt(s.target.value),placeholder:"~/Models/podwave",spellCheck:!1}),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:eo||Et.trim()===We.dir,onClick:()=>Ot(Et,!0)},eo?"\u8FC1\u79FB\u4E2D\u2026":"\u8FC1\u79FB"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>Oe(`${V}/models/open`,"POST",{}).catch(()=>{})},"\u6253\u5F00\u6A21\u578B\u6587\u4EF6\u5939"),We.projectDir&&We.dir!==We.projectDir?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:eo,onClick:()=>Ot(We.projectDir,!0)},zi(We)):null,We.custom?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:eo,onClick:()=>Ot("",!0)},"\u6062\u590D\u9ED8\u8BA4\u4F4D\u7F6E"):null),wo.length?o.default.createElement("ul",{className:"model-list"},wo.map(s=>o.default.createElement("li",{key:s.name,className:"model-row"},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},s.name),o.default.createElement("span",{className:"model-meta"},s.kindLabel," \xB7 ",Qt(s.bytes),s.inUse?" \xB7 \u4F7F\u7528\u4E2D":"",s.ready?"":" \xB7 \u672A\u5C31\u7EEA")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:s.inUse||st===`model:${s.name}`,onClick:()=>yr(s.name)},st===`model:${s.name}`?"\u5220\u9664\u4E2D\u2026":"\u5220\u9664")))):null):null,o.default.createElement("div",{className:"model-row",style:{marginTop:12,borderTop:"1px solid var(--line-soft)",paddingTop:12}},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},"\u5C0F\u5B87\u5B99\u79BB\u7EBF\u97F3\u9891\u7F13\u5B58"),o.default.createElement("span",{className:"model-meta"},"\u5171 ",Jo.files," \u4E2A\u97F3\u9891 \xB7 ",Qt(Jo.bytes),"\uFF08\u6E05\u7406\u540E\u4E0D\u5F71\u54CD\u5DF2\u751F\u6210\u7684\u5B57\u5E55\u4E0E\u8BD1\u6587\uFF09")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:!Jo.bytes||wa,onClick:async()=>{xa(!0),ee("");try{let s=await fetch(`${V}/xyz/cache`,{method:"DELETE"}),d=await s.json().catch(()=>({}));if(!s.ok)throw new Error(d.error||"\u6E05\u7406\u5931\u8D25");$o({files:Number(d.files)||0,bytes:Number(d.bytes)||0}),he(`\u5DF2\u6E05\u7406 ${d.removedFiles||0} \u4E2A\u7F13\u5B58\u97F3\u9891\uFF0C\u91CA\u653E ${Qt(d.freedBytes||0)}`)}catch(s){ee(s.message)}finally{xa(!1)}}},wa?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u97F3\u9891\u7F13\u5B58"))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5B9E\u65F6\u5B57\u5E55\u97F3\u9891\u6E90"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u91C7\u96C6\u65B9\u5F0F"),o.default.createElement("select",{value:_e,onChange:s=>{let d=s.target.value;Ke(d),ao({source:d})}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\uFF08\u4F18\u5148\u7CFB\u7EDF\u97F3\u9891\uFF09"),o.default.createElement("option",{value:"tap"},"\u4EC5\u7CFB\u7EDF\u97F3\u9891\uFF08macOS 14.2+\uFF09"),o.default.createElement("option",{value:"browser"},"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE\uFF08BlackHole / VB-Cable\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u865A\u62DF\u58F0\u5361\u8BBE\u5907"),o.default.createElement("select",{value:je,onChange:s=>{let d=s.target.value,x=Le.find(be=>be.deviceId===d)?.label||"";ce(d),ao({deviceId:d,deviceLabel:x})}},o.default.createElement("option",{value:""},"\u81EA\u52A8\u9009\u62E9\uFF08\u4F18\u5148\u865A\u62DF\u58F0\u5361\uFF09"),Le.map((s,d)=>o.default.createElement("option",{key:s.deviceId||d,value:s.deviceId},s.label||`\u97F3\u9891\u8F93\u5165 ${d+1}`))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:ea},"\u68C0\u6D4B\u8BBE\u5907")),Re?o.default.createElement("p",{className:"settings-status"},Re):null)),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u73AF\u5883\u68C0\u67E5\u4E0E\u4F9D\u8D56\u5B89\u88C5"),se?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"setup-platform"},se.platform?.osLabel," \xB7 ",se.platform?.arch," \xB7 ",se.platform?.memoryGB,"GB \u5185\u5B58 \xB7 ",se.platform?.gpu," \xB7 \u63A8\u8350\uFF1A",se.engine?.label),o.default.createElement("ul",{className:"setup-components"},(se.components||[]).map(s=>o.default.createElement("li",{key:s.id,className:s.ready?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},s.label),o.default.createElement("span",{className:"setup-component-detail"},s.detail),!s.ready&&s.bytes?o.default.createElement("span",{className:"setup-component-size"},Qt(s.bytes)):null))),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E0B\u8F7D\u7EBF\u8DEF"),o.default.createElement("select",{value:oo,onChange:s=>Zr(s.target.value)},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u6D4B\u901F"),o.default.createElement("option",{value:"intl"},"\u56FD\u9645\uFF08Hugging Face / GitHub\uFF09"),o.default.createElement("option",{value:"cn"},"\u56FD\u5185\u955C\u50CF\uFF08hf-mirror / ModelScope\uFF09")))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn",disabled:Do,onClick:()=>ta("local")},Do?"\u5B89\u88C5\u4E2D\u2026":"\u5B89\u88C5/\u8865\u9F50\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:to,onClick:Xa},to?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u5B89\u88C5"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:ge},"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F")),Pt?o.default.createElement("ul",{className:"setup-components",style:{marginTop:10}},Pt.checks.map(s=>o.default.createElement("li",{key:s.id,className:s.ok?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},s.label),o.default.createElement("span",{className:"setup-component-detail"},s.detail)))):null):o.default.createElement("p",{className:"settings-empty"},"\u6B63\u5728\u626B\u63CF\u672C\u673A\u73AF\u5883\u2026")),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5BFC\u5165\u7B56\u7565\u4E0E\u5B57\u5E55\u8BB0\u5F55"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:nt.mode==="copy",onChange:()=>qt("copy")}),o.default.createElement("span",null,"\u62D6\u5165\u97F3\u9891\u65F6\u590D\u5236\u5230 ~/.podwave/imports/\uFF08\u5220\u6E90\u6587\u4EF6\u4E5F\u4E0D\u5F71\u54CD\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:nt.mode==="reference",onChange:()=>qt("reference")}),o.default.createElement("span",null,"\u539F\u5730\u5F15\u7528\uFF08\u4E0D\u590D\u5236\u6587\u4EF6\uFF09"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:kr,disabled:st==="imports"||!nt.orphans},nt.orphans?`\u6E05\u7406 ${nt.orphans} \u4E2A\u5BFC\u5165\u526F\u672C\uFF08${(nt.orphanBytes/1048576).toFixed(1)} MB\uFF09`:"\u65E0\u672A\u5F15\u7528\u526F\u672C"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>Oe(`${V}/history/open`,"POST",{}).catch(()=>{}),disabled:!xr},"\u6253\u5F00\u5B57\u5E55\u6587\u4EF6\u5939\uFF08",ko.length," \u96C6 \xB7 ",Qt(qo),"\uFF09"),No>0?o.default.createElement("span",{className:"settings-status"},"\u542B ",No," \u6761\u5B9E\u65F6\u5B57\u5E55"):null),ko.length>0?o.default.createElement("ul",{className:"history-list",style:{marginTop:10}},ko.slice(0,8).map(s=>o.default.createElement("li",{key:s.id,className:"history-row"},o.default.createElement("div",{className:"history-main"},o.default.createElement("span",{className:"history-title"},s.title),o.default.createElement("span",{className:"history-meta"},s.duration?`${ki(s.duration)} \xB7 `:"",s.lines," \u884C",s.translations?.length?` \xB7 \u5DF2\u8BD1 ${s.translations.join("/")}`:"")),o.default.createElement("span",{className:"history-date"},Ni(s.completedAt))))):null),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u754C\u9762\u4E0E\u7248\u672C"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Lt.showSidebarPanel,onChange:s=>{let d=s.target.checked;Pe({showSidebarPanel:d}),So({showSidebarPanel:d},"\u754C\u9762\u8BBE\u7F6E\u5DF2\u66F4\u65B0")}}),o.default.createElement("span",null,"\u5728 DSH \u4FA7\u8FB9\u680F\u663E\u793A\u300C\u64AD\u5BA2\u300D\u5165\u53E3"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:oa,disabled:_a},_a?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u66F4\u65B0"),o.default.createElement("span",{className:"settings-status"},"\u5F53\u524D v",Kt?.current||Oa,Kt?.updateAvailable&&Kt?.latest?` \xB7 \u65B0\u7248\u672C v${Kt.latest} \u53EF\u7528`:Kt?.latest?" \xB7 \u5DF2\u662F\u6700\u65B0":"")))):null)))}function ds({size:r=16}){return Ut.default.createElement("svg",{width:r,height:r,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true"},Ut.default.createElement("rect",{x:"1.5",y:"6",width:"1.8",height:"4",rx:"0.9",fill:"currentColor",opacity:"0.5"}),Ut.default.createElement("rect",{x:"4.4",y:"3.6",width:"1.8",height:"8.8",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Ut.default.createElement("rect",{x:"7.3",y:"1.6",width:"1.8",height:"12.8",rx:"0.9",fill:"currentColor"}),Ut.default.createElement("rect",{x:"10.2",y:"4.4",width:"1.8",height:"7.2",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Ut.default.createElement("rect",{x:"13.1",y:"6.6",width:"1.8",height:"2.8",rx:"0.9",fill:"currentColor",opacity:"0.5"}))}function Si(){let r=ts();return Ut.default.createElement("div",{className:"podwave-root","data-pw-theme":r},Ut.default.createElement("style",null,mr),Ut.default.createElement(Yr,null))}function Mi(r){r.slots.inject("main",()=>r.slots.register({name:"main",key:"podwave"},Si)),r.slots.inject("settings.section",()=>r.slots.register({name:"settings.section",id:"podwave",order:40,label:()=>"\u64AD\u5BA2"},Gr));let i=null,n=!0,p=!1,u=!1,g="podwave-hide-nav",m=b=>{if(typeof document>"u")return;let D=document.getElementById(g);b&&!D?(D=document.createElement("style"),D.id=g,D.textContent='button[aria-label="\u64AD\u5BA2"]{display:none!important}',document.head.appendChild(D)):!b&&D&&D.remove()};r.slots.inject("sidebar.panellist",()=>{if(p=!0,!(!n||i))return i=r.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},ds),u=!0,()=>{i=null,u=!1}});let N=b=>{if(m(!b),n=b,b&&p&&!i)i=r.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},ds),u=!0;else if(!b&&i){let D=i;i=null;try{typeof D?.dispose=="function"?D.dispose():typeof D=="function"?D():typeof D?.dispose>"u"&&typeof D?.unregister=="function"&&D.unregister()}catch{}}};fetch("/podwave/api/ui-settings").then(b=>b.ok?b.json():null).then(b=>N(b?.showSidebarPanel!==!1)).catch(()=>N(!0)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("podwave:ui-settings",b=>{N(b?.detail?.showSidebarPanel!==!1)})}var Ti=["slots"];

return module.exports}})
