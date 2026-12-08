window.__ModuleLoader__.load({id:"dsh-podwave",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var gi=Object.create;var zr=Object.defineProperty;var vi=Object.getOwnPropertyDescriptor;var fi=Object.getOwnPropertyNames;var mi=Object.getPrototypeOf,hi=Object.prototype.hasOwnProperty;var bi=(r,s)=>{for(var n in s)zr(r,n,{get:s[n],enumerable:!0})},Yn=(r,s,n,p)=>{if(s&&typeof s=="object"||typeof s=="function")for(let u of fi(s))!hi.call(r,u)&&u!==n&&zr(r,u,{get:()=>s[u],enumerable:!(p=vi(s,u))||p.enumerable});return r};var ut=(r,s,n)=>(n=r!=null?gi(mi(r)):{},Yn(s||!r||!r.__esModule?zr(n,"default",{value:r,enumerable:!0}):n,r)),wi=r=>Yn(zr({},"__esModule",{value:!0}),r);var Wi={};bi(Wi,{apply:()=>Vi,inject:()=>Ki});module.exports=wi(Wi);var Ft=ut(require("react"),1);var Cr=`/* Podwave \xB7 Direction 1: \u58F0\u97F3\u5DE5\u4F5C\u53F0\uFF08Studio Deck\uFF09\u5168\u91CF\u8BBE\u8BA1\u7CFB\u7EDF */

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

.podwave-root .filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin: 0 0 16px;
}

.podwave-root .filter-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0; }

.podwave-root .chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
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

.podwave-root .chip-sep {
  width: 1px;
  height: 16px;
  margin: 0 2px;
  background: var(--line-strong);
}

.podwave-root .chip-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--tag-color);
  flex-shrink: 0;
}

.podwave-root .chip[data-tag-color].is-on {
  background: var(--tag-soft);
  border-color: var(--tag-color);
  color: var(--tag-color);
}

.podwave-root .filter-arrange {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.podwave-root .group-select-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--dim);
}

.podwave-root .group-select {
  height: 30px;
  padding: 0 9px;
  border: 1px solid var(--line-strong);
  border-radius: 5px;
  background: var(--surface);
  color: var(--text);
  font-size: 12.5px;
  cursor: pointer;
}

.podwave-root .episode-groups {
  display: flex;
  flex-direction: column;
}

.podwave-root .episode-group + .episode-group {
  border-top: 1px solid var(--line);
}

.podwave-root .episode-group-head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border: 0;
  border-bottom: 1px solid var(--line-soft);
  background: var(--surface-2);
  color: var(--text);
  text-align: left;
  font-size: 12.5px;
  font-weight: 600;
}

.podwave-root .episode-group.is-collapsed .episode-group-head {
  border-bottom: 0;
}

.podwave-root .episode-group-head:hover {
  background: var(--hover);
}

.podwave-root .episode-group-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dim);
  transform: rotate(90deg);
  transition: transform 0.12s;
}

.podwave-root .episode-group.is-collapsed .episode-group-chevron {
  transform: rotate(0deg);
}

.podwave-root .episode-group-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--tag-color);
  flex-shrink: 0;
}

.podwave-root .episode-group-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .episode-group-count {
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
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
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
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

.podwave-root .folder-transcribe-btn.is-translate {
  border-color: var(--teal);
  background: var(--teal-soft);
  color: var(--teal);
  font-weight: 600;
}

.podwave-root .folder-transcribe-btn.is-translate:hover:not(:disabled) {
  background: color-mix(in srgb, var(--teal) 20%, transparent);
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

.podwave-root .folder-transcribe-btn.is-translate .folder-transcribe-badge {
  background: color-mix(in srgb, var(--teal) 22%, transparent);
  color: var(--teal);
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
`;var t=ut(require("react"),1);var A=ut(require("react"),1);function G({name:r,size:s=18}){let n={width:s,height:s,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"};switch(r){case"play":return A.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M8 5.5c0-.8.9-1.3 1.6-.9l9 5.9c.6.4.6 1.4 0 1.8l-9 5.9c-.7.4-1.6-.1-1.6-.9V5.5Z"}));case"pause":return A.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},A.default.createElement("rect",{x:"7",y:"5",width:"3.4",height:"14",rx:"1"}),A.default.createElement("rect",{x:"13.6",y:"5",width:"3.4",height:"14",rx:"1"}));case"prev":return A.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M7 5.5a1 1 0 0 1 2 0v13a1 1 0 0 1-2 0v-13Z"}),A.default.createElement("path",{d:"M18.4 6c.6-.4 1.6.1 1.6.9v10.2c0 .8-1 1.3-1.6.9l-7.6-5.1a1.1 1.1 0 0 1 0-1.8L18.4 6Z"}));case"next":return A.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M17 5.5a1 1 0 0 0-2 0v13a1 1 0 0 0 2 0v-13Z"}),A.default.createElement("path",{d:"M5.6 6c-.6-.4-1.6.1-1.6.9v10.2c0 .8 1 1.3 1.6.9l7.6-5.1a1.1 1.1 0 0 0 0-1.8L5.6 6Z"}));case"plus":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M12 5v14M5 12h14"}));case"search":return A.default.createElement("svg",{...n},A.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"6"}),A.default.createElement("path",{d:"m15 15 4 4"}));case"folder":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}));case"volume":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),A.default.createElement("path",{d:"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"}));case"mute":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),A.default.createElement("path",{d:"m16 9.5 5 5M21 9.5l-5 5"}));case"tasks":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h12M8 18h12"}));case"check":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"m5 12.5 4.5 4.5L19 7"}));case"wave":return A.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},A.default.createElement("rect",{x:"4",y:"10",width:"2",height:"4",rx:"1"}),A.default.createElement("rect",{x:"8",y:"7",width:"2",height:"10",rx:"1"}),A.default.createElement("rect",{x:"12",y:"4",width:"2",height:"16",rx:"1"}),A.default.createElement("rect",{x:"16",y:"8",width:"2",height:"8",rx:"1"}),A.default.createElement("rect",{x:"20",y:"11",width:"2",height:"2",rx:"1"}));case"chevron-left":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"m14.5 6-6 6 6 6"}));case"chevron-right":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"m9.5 6 6 6-6 6"}));case"close":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));case"sun":return A.default.createElement("svg",{...n},A.default.createElement("circle",{cx:"12",cy:"12",r:"4"}),A.default.createElement("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"}));case"moon":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"}));case"monitor":return A.default.createElement("svg",{...n},A.default.createElement("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),A.default.createElement("path",{d:"M8 20h8M12 16v4"}));case"folder-plus":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}),A.default.createElement("path",{d:"M12 10.5v4.5M9.75 12.75h4.5"}));case"refresh":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M20 11a8 8 0 0 0-14.5-4.5M4 4v3.5h3.5"}),A.default.createElement("path",{d:"M4 13a8 8 0 0 0 14.5 4.5M20 20v-3.5h-3.5"}));case"trash":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M4 7h16M9.5 4h5M10 11v6M14 11v6"}),A.default.createElement("path",{d:"M6.5 7l.8 11.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7"}));case"edit":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M12 20h9"}),A.default.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"}));case"tag":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M20.59 13.41 13.42 20.58a2.12 2.12 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"}),A.default.createElement("circle",{cx:"7.5",cy:"7.5",r:"1.2",fill:"currentColor",stroke:"none"}));case"translate":return A.default.createElement("svg",{...n},A.default.createElement("path",{d:"M5 8h10M10 5v3M7 8c0 4 2.5 7 6 8.5M12.5 8c-.8 3-3 5.8-6.5 7.5"}),A.default.createElement("path",{d:"M14 19l3.2-8 3.2 8M15.1 16.5h4.2"}));default:return null}}var Wr=ut(require("react"),1);function et(r){if(!Number.isFinite(r)||r<0)return"0:00";let s=Math.floor(r),n=Math.floor(s/3600),p=Math.floor(s%3600/60),u=s%60;return n>0?`${n}:${String(p).padStart(2,"0")}:${String(u).padStart(2,"0")}`:`${p}:${String(u).padStart(2,"0")}`}function Ga(r){if(!r)return"\u2014";let s=Math.floor(r/3600),n=Math.round(r%3600/60);return s>0?`${s} \u5C0F\u65F6 ${n} \u5206`:`${Math.max(1,n)} \u5206\u949F`}function $a(r){if(!r)return"";let s=new Date(r),n=Date.now()-r;return n<60*1e3?"\u521A\u521A":n<3600*1e3?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:n<1440*60*1e3?`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`:n<10080*60*1e3?`${Math.floor(n/864e5)} \u5929\u524D`:`${s.getMonth()+1} \u6708 ${s.getDate()} \u65E5`}function Zn(r){let n=String(r||"").trim().match(/[A-Za-z\u3400-\u9fff]/);return n?n[0].toUpperCase():"\u266B"}function Ko(r){let s=String(r).split("/").filter(Boolean);return s.length<=2?`/${s.join("/")}`:`${s.slice(-2).join("/")}`}var yi="/podwave/api";function za({item:r,size:s=44,className:n=""}){let p={width:s,height:s};if(r&&r.hasCover){let u=r.coverAt?`?v=${r.coverAt}`:"";return Wr.default.createElement("img",{className:`cover ${n}`,style:p,src:`${yi}/episodes/${r.id}/cover${u}`,alt:"",loading:"lazy",draggable:!1})}return Wr.default.createElement("div",{className:`cover cover-fallback ${n}`,style:p,"aria-hidden":!0},Zn(r&&r.title))}var M=ut(require("react"),1);var Qn="/podwave/api";async function ki(r){let s=await fetch(r),n=await s.json().catch(()=>({}));if(!s.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return n}async function Ni(r,s){let n=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s??{})}),p=await n.json().catch(()=>({}));if(!n.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${n.status}\uFF09`);return p}var $i=r=>["~/Downloads","~/Desktop","~/Documents"].includes(String(r||"").replace(/\/+$/,""));function qr({folders:r=[],folderNames:s={},items:n=[],onSubmit:p,onPick:u,onRemoveFolder:g,onRescan:v,onDropFiles:y,onClose:h}){let C=(0,M.useRef)(null),$=(0,M.useRef)(null),T=(0,M.useRef)(h);T.current=h;let[P,D]=(0,M.useState)(""),[k,O]=(0,M.useState)(!1),[U,q]=(0,M.useState)(!1),[R,V]=(0,M.useState)(!1),[Pe,Me]=(0,M.useState)(""),[Fe,Le]=(0,M.useState)(!1),[je,ce]=(0,M.useState)(""),[be,ze]=(0,M.useState)([]),[Te,Ve]=(0,M.useState)([]),[te,le]=(0,M.useState)(!0),[L,_]=(0,M.useState)(null),[Y,ke]=(0,M.useState)(!1),Ie=(0,M.useMemo)(()=>{let x=new Map;for(let ee of n)ee?.root&&x.set(ee.root,(x.get(ee.root)||0)+1);return x},[n]),oe=(0,M.useCallback)(async()=>{le(!0);try{let x=await ki(`${Qn}/folders/suggestions`);ze(Array.isArray(x?.suggestions)?x.suggestions:[]),Ve(Array.isArray(x?.folders)?x.folders:[])}catch{ze([])}finally{le(!1)}},[]);(0,M.useEffect)(()=>{oe()},[oe,r.length,s]),(0,M.useEffect)(()=>{let x=C.current;if(!x)return;x.open||x.showModal?.();let ee=()=>{x.returnValue="",T.current?.()};x.addEventListener("close",ee);let ve=null;if(!("closedBy"in HTMLDialogElement.prototype)){let Ye=Ne=>{let B=x.getBoundingClientRect();return Ne.clientX<B.left||Ne.clientX>B.right||Ne.clientY<B.top||Ne.clientY>B.bottom},at=!1,Ke=Ne=>{at=Ye(Ne)},We=Ne=>{at&&Ye(Ne)&&x.close()};x.addEventListener("pointerdown",Ke),x.addEventListener("pointerup",We),ve=()=>{x.removeEventListener("pointerdown",Ke),x.removeEventListener("pointerup",We)}}return()=>{x.removeEventListener("close",ee),ve?.(),x.open&&x.close()}},[]),(0,M.useEffect)(()=>{let x=P.trim();if(!x){_(null),ke(!1);return}let ee=!1;ke(!0);let ve=window.setTimeout(async()=>{try{let Ye=await Ni(`${Qn}/folders/preview`,{path:x});ee||_(Ye)}catch(Ye){ee||_({ok:!1,error:Ye.message})}finally{ee||ke(!1)}},250);return()=>{ee=!0,window.clearTimeout(ve)}},[P]);let re=()=>{let x=C.current;x?.open?x.close():h?.()},Ge=async()=>{if(!U){q(!0),ce("");try{let x=await u();if(x?.canceled)return;if(x?.error)throw new Error(x.error);x?.path&&(await p(x.path),await oe())}catch(x){ce(x.message)}finally{q(!1)}}},ue=async x=>{if(!Pe){ce(""),Me(x.path);try{if(x.alreadyAdded)await g?.(x.path,{skipConfirm:!0});else{if(x.overlap)throw new Error(`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${x.overlap}`);await p(x.path)}await oe()}catch(ee){ce(ee.message)}finally{Me("")}}},Dt=async x=>{x.preventDefault();let ee=P.trim();if(!(!ee||k)){O(!0),ce("");try{await p(ee),D(""),_(null),await oe()}catch(ve){ce(ve.message)}finally{O(!1)}}},Ue=async()=>{if(!(!v||R)){V(!0);try{await v(),await oe()}catch(x){ce(x.message)}finally{V(!1)}}},ge=async x=>{if(x.preventDefault(),x.stopPropagation(),Le(!1),!!y)try{await y(x.dataTransfer),await oe()}catch(ee){ce(ee.message)}},Ae=Te.length?Te:r.map(x=>({path:x,displayPath:x,name:s[x]||Ko(x),count:Ie.get(x)||0}));return M.default.createElement("dialog",{ref:C,className:"folder-dialog",closedby:"any","aria-labelledby":"pw-folder-dialog-title"},M.default.createElement("div",{className:"dlg-head"},M.default.createElement("div",{className:"dlg-head-title"},M.default.createElement("span",{className:"dlg-head-dot","aria-hidden":"true"}),M.default.createElement("h1",{id:"pw-folder-dialog-title"},"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u64AD\u5BA2\u6587\u4EF6\u5939")),M.default.createElement("button",{type:"button",className:"dlg-close",onClick:re,"aria-label":"\u5173\u95ED\u5F39\u7A97",title:"\u5173\u95ED (Esc)"},M.default.createElement(G,{name:"close",size:16}))),M.default.createElement("div",{className:"dlg-body"},M.default.createElement("div",{className:`drop-zone ${Fe?"is-over":""}`,onDragOver:x=>{[...x.dataTransfer?.types||[]].includes("Files")&&(x.preventDefault(),x.stopPropagation(),Fe||Le(!0))},onDragLeave:x=>{x.currentTarget.contains(x.relatedTarget)||Le(!1)},onDrop:ge},M.default.createElement("div",{className:"drop-left"},M.default.createElement("div",{className:"drop-icon","aria-hidden":"true"},M.default.createElement(G,{name:"folder-plus",size:22})),M.default.createElement("div",null,M.default.createElement("strong",null,Fe?"\u677E\u5F00\u4EE5\u6DFB\u52A0\u76EE\u5F55\u6216\u97F3\u9891":"\u4ECE\u7CFB\u7EDF\u9009\u62E9\u5668\u6D4F\u89C8\u6587\u4EF6\u5939"),M.default.createElement("span",null,"\u6216\u76F4\u63A5\u628A\u672C\u5730\u6587\u4EF6\u5939 / \u97F3\u9891\u62D6\u5230\u8FD9\u91CC\uFF0C\u81EA\u52A8\u76D1\u6D4B\u65B0\u589E\u5355\u96C6"))),M.default.createElement("button",{type:"button",className:"btn primary",onClick:Ge,disabled:U,autoFocus:!0},U?"\u6253\u5F00\u4E2D\u2026":"\u9009\u62E9\u6587\u4EF6\u5939")),M.default.createElement("div",null,M.default.createElement("div",{className:"dlg-sec-head"},M.default.createElement("span",{className:"dlg-sec-label"},"\u672C\u673A\u5E38\u7528\u76EE\u5F55\uFF08\u70B9\u51FB\u4E00\u952E\u6302\u8F7D / \u53D6\u6D88\uFF09"),te?M.default.createElement("span",{className:"dlg-sec-meta"},"\u63A2\u6D4B\u4E2D\u2026"):null),be.length?M.default.createElement("div",{className:"suggest-grid"},be.map(x=>{let ve=Pe===x.path?"\u5904\u7406\u4E2D\u2026":x.alreadyAdded?`\u5DF2\u6302\u8F7D${x.audioCount?` \xB7 ${x.audioCount}${x.truncated?"+":""}`:""}`:x.overlap?"\u8DEF\u5F84\u91CD\u53E0":x.audioCount>0?`\u53D1\u73B0 ${x.audioCount}${x.truncated?"+":""} \u97F3\u9891`:"\u70B9\u51FB\u6302\u8F7D";return M.default.createElement("button",{key:x.path,type:"button",className:`suggest-item ${x.alreadyAdded?"is-added":""} ${x.overlap?"is-overlap":""}`,disabled:!!Pe||!!x.overlap,onClick:()=>ue(x),title:x.overlap?`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${x.overlap}`:x.path},M.default.createElement("span",{className:"suggest-info"},M.default.createElement("span",{className:"suggest-name"},x.label),M.default.createElement("span",{className:"suggest-path"},x.displayPath)),M.default.createElement("span",{className:"suggest-badge"},ve))})):te?null:M.default.createElement("p",{className:"dlg-muted"},"\u672A\u63A2\u6D4B\u5230\u5E38\u89C1\u672C\u5730\u76EE\u5F55\uFF0C\u8BF7\u4F7F\u7528\u4E0A\u65B9\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u6216\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u8DEF\u5F84\u3002")),Ae.length>0?M.default.createElement("div",null,M.default.createElement("div",{className:"dlg-sec-head"},M.default.createElement("span",{className:"dlg-sec-label"},"\u5DF2\u6302\u8F7D\u76EE\u5F55\uFF08",Ae.length,"\uFF09"),v?M.default.createElement("button",{type:"button",className:"dlg-rescan-btn",onClick:Ue,disabled:R},M.default.createElement(G,{name:"refresh",size:13}),M.default.createElement("span",null,R?"\u626B\u63CF\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF\u5168\u90E8")):null),M.default.createElement("ul",{className:"mounted-list"},Ae.map(x=>M.default.createElement("li",{key:x.path,className:"mounted-row",title:x.path},M.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),M.default.createElement("span",{className:"mounted-info"},M.default.createElement("span",{className:"mounted-name"},x.name),M.default.createElement("span",{className:"mounted-path"},x.displayPath)),M.default.createElement("span",{className:"mounted-count"},x.count," \u96C6"),M.default.createElement("button",{type:"button",className:"mounted-del",onClick:async()=>{await g?.(x.path),await oe()},title:"\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8BE5\u6587\u4EF6\u5939\uFF08\u4E0D\u5220\u9664\u672C\u5730\u6587\u4EF6\uFF09"},"\u79FB\u9664"))))):null,M.default.createElement("form",{onSubmit:Dt},M.default.createElement("div",{className:"dlg-sec-head"},M.default.createElement("span",{className:"dlg-sec-label"},"\u624B\u52A8\u8DEF\u5F84\u6302\u8F7D\u4E0E\u5B9E\u65F6\u68C0\u6D4B")),M.default.createElement("div",{className:"path-row"},M.default.createElement("input",{ref:$,value:P,onChange:x=>{D(x.target.value),ce("")},placeholder:"\u8F93\u5165\u6216\u7C98\u8D34\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4F8B\u5982 ~/Music/Podcasts",spellCheck:!1,"aria-label":"\u6587\u4EF6\u5939\u8DEF\u5F84"}),M.default.createElement("button",{type:"submit",className:"btn primary",disabled:k||!P.trim()||L&&L.ok===!1},k?"\u6302\u8F7D\u4E2D\u2026":"\u6302\u8F7D\u76EE\u5F55")),Y&&P.trim()?M.default.createElement("div",{className:"preview-strip is-pending"},"\u6B63\u5728\u68C0\u67E5\u76EE\u5F55\u8DEF\u5F84\u4E0E\u97F3\u9891\u6570\u91CF\u2026"):L&&P.trim()?L.ok?M.default.createElement("div",{className:"preview-strip is-ok"},M.default.createElement("span",null,L.alreadyAdded?`\u8BE5\u76EE\u5F55\u5DF2\u5728\u5A92\u4F53\u5E93\u4E2D\uFF1A${L.displayPath}\uFF08\u7EA6 ${L.audioCount}${L.truncated?"+":""} \u4E2A\u97F3\u9891\uFF09`:`\u76EE\u5F55\u6709\u6548\uFF1A\u68C0\u6D4B\u5230 ${L.audioCount}${L.truncated?"+":""} \u4E2A\u97F3\u9891\u6587\u4EF6\uFF0C\u53EF\u76F4\u63A5\u6302\u8F7D`),M.default.createElement("span",{className:"preview-code"},"READY")):M.default.createElement("div",{className:"preview-strip is-err"},M.default.createElement("span",null,L.error||"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u76EE\u5F55"),M.default.createElement("span",{className:"preview-code"},"ERR")):null,L?.ok&&$i(L.displayPath)?M.default.createElement("p",{className:"dlg-muted",style:{marginTop:6}},"\u63D0\u793A\uFF1A\u6302\u8F7D\u300C\u4E0B\u8F7D / \u684C\u9762 / \u6587\u7A3F\u300D\u6839\u76EE\u5F55\u4F1A\u5728\u65E5\u5E38\u4FDD\u5B58\u6587\u4EF6\u65F6\u89E6\u53D1\u626B\u63CF\uFF0C\u66F4\u63A8\u8350\u4E13\u95E8\u5EFA\u4E00\u4E2A\u64AD\u5BA2\u5B50\u6587\u4EF6\u5939\u3002"):null),je?M.default.createElement("div",{className:"dialog-error"},je):null),M.default.createElement("div",{className:"dlg-foot"},M.default.createElement("span",null,"Podwave \u4EC5\u8BFB\u53D6\u97F3\u9891\u5143\u6570\u636E\uFF0C\u7EDD\u4E0D\u79FB\u52A8\u3001\u6539\u540D\u6216\u4E0A\u4F20\u539F\u59CB\u6587\u4EF6"),M.default.createElement("button",{type:"button",className:"btn ghost",onClick:re},"\u5B8C\u6210")))}var z=ut(require("react"),1);var Je=ut(require("react"),1);function mo({trigger:r,title:s,align:n="end",placement:p="down",className:u="",buttonClassName:g="",disabled:v=!1,children:y}){let[h,C]=(0,Je.useState)(!1),$=(0,Je.useRef)(null);(0,Je.useEffect)(()=>{if(!h)return;let P=k=>{$.current?.contains(k.target)||C(!1)},D=k=>{k.key==="Escape"&&C(!1)};return document.addEventListener("pointerdown",P),document.addEventListener("keydown",D),()=>{document.removeEventListener("pointerdown",P),document.removeEventListener("keydown",D)}},[h]),(0,Je.useEffect)(()=>{v&&h&&C(!1)},[v,h]);let T=["pop-panel",n==="start"?"is-start":"",p==="up"?"is-up":""].filter(Boolean).join(" ");return Je.default.createElement("span",{className:`pop-wrap ${u}`,ref:$},Je.default.createElement("button",{type:"button",className:g||"pop-btn",onClick:()=>C(P=>!P),title:s,disabled:v,"aria-haspopup":"menu","aria-expanded":h},r),h?Je.default.createElement("span",{className:T,role:"menu"},y({close:()=>C(!1)})):null)}function wt({children:r,hint:s,checked:n=!1,danger:p=!1,disabled:u=!1,onSelect:g}){let v=["pop-item",n?"is-on":"",p?"is-danger":""].filter(Boolean).join(" ");return Je.default.createElement("button",{type:"button",className:v,role:n?"menuitemcheckbox":"menuitem","aria-checked":n||void 0,disabled:u,onClick:g},Je.default.createElement("span",null,r),s?Je.default.createElement("span",{className:"pop-hint"},s):null)}function Jr({children:r,hint:s,href:n,onSelect:p}){return Je.default.createElement("a",{className:"pop-item",role:"menuitem",href:n,download:!0,onClick:p},Je.default.createElement("span",null,r),s?Je.default.createElement("span",{className:"pop-hint"},s):null)}var Ya=ut(require("react"),1);function Xr({value:r,onChange:s,compact:n=!1}){let p=Number.isFinite(Number(r))?Number(r):15;return Ya.default.createElement("label",{className:`sub-size ${n?"compact":""}`,title:"\u8C03\u6574\u5B57\u5E55\u5B57\u53F7\uFF08\u9762\u677F\u548C\u60AC\u6D6E\u5B57\u5E55\u5171\u7528\uFF09"},Ya.default.createElement("span",{className:"sub-size-label"},"\u5B57\u53F7"),Ya.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:p,"aria-label":"\u5B57\u5E55\u5B57\u53F7",onChange:u=>s(Number(u.target.value))}),Ya.default.createElement("span",{className:"sub-size-value"},p))}function Rn(r,s=[]){if(r==null||r==="")return null;if(typeof r=="number"&&Number.isFinite(r)){let g=Math.max(0,Math.floor(r)),v=Array.isArray(s)?s[g]||s.find(h=>h&&h.id===g):null,y=v&&typeof v=="object"&&v.label?v.label:`\u8BF4\u8BDD\u4EBA ${g+1}`;return{index:g,label:y}}let n=String(r).trim();if(!n)return null;if(Array.isArray(s)){let g=s.findIndex(v=>v&&typeof v=="object"&&(String(v.id)===n||String(v.raw)===n));if(g>=0){let v=s[g];return{index:Number.isFinite(Number(v.id))?Number(v.id):g,label:v.label||`\u8BF4\u8BDD\u4EBA ${g+1}`}}}let p=/^S0*(\d+)$/i.exec(n);if(p){let g=Math.max(1,Number(p[1]));return{index:g-1,label:`\u8BF4\u8BDD\u4EBA ${g}`}}if(/^\d+$/.test(n)){let g=Number(n);return{index:g,label:`\u8BF4\u8BDD\u4EBA ${g+1}`}}let u=Array.isArray(s)?s.indexOf(n):-1;return{index:u>=0?u:Math.abs(n.charCodeAt(0))%5,label:n}}function es(r){let s=String(r||"");return s?s.replace(/<\s*br\s*\/?>/gi,`
`).replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi,`
`).replace(/<\s*li[^>]*>/gi,"\u2022 ").replace(/<[^>]+>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&quot;/gi,'"').replace(/&#39;|&#x27;/gi,"'").replace(/\n{3,}/g,`

`).trim():""}var ts="/podwave/api",zi=z.default.memo(function({line:s,index:n,isActive:p,isEditing:u,isLast:g,draft:v,target:y,speakers:h,editRef:C,onSeek:$,onDraftChange:T,onSaveLine:P,onCancelEdit:D,onSplitLine:k,onMergeLine:O,onEditLine:U,onRetranslateLine:q}){let R=Rn(s.speaker,h);return z.default.createElement("div",{"data-seg":n,className:`seg-row ${p?"active":""} ${u?"is-editing":""}`,role:"button",tabIndex:0,title:`\u8DF3\u8F6C\u5230 ${et(s.start)}`,onClick:()=>$(s.start),onKeyDown:V=>{(V.key==="Enter"||V.key===" ")&&(V.preventDefault(),$(s.start))}},z.default.createElement("span",{className:"seg-time"},et(s.start)),u?z.default.createElement("span",{className:"seg-edit",onClick:V=>V.stopPropagation()},z.default.createElement("textarea",{ref:C,value:v,rows:Math.min(4,Math.max(2,Math.ceil((v.length||1)/40))),onChange:V=>T(V.target.value),onKeyDown:V=>{V.key==="Enter"&&(V.metaKey||V.ctrlKey)&&P(s.id),V.key==="Escape"&&D()}}),z.default.createElement("span",{className:"seg-edit-actions"},z.default.createElement("button",{className:"seg-tool",onClick:()=>P(s.id)},"\u4FDD\u5B58"),z.default.createElement("button",{className:"seg-tool",onClick:()=>k(s.id,C.current?.selectionStart??Math.floor(v.length/2))},"\u62C6\u5206"),y&&q?z.default.createElement("button",{className:"seg-tool",title:"\u53EA\u91CD\u7FFB\u8FD9\u4E00\u884C\u7684\u8BD1\u6587",onClick:()=>q(s)},"\u91CD\u7FFB"):null,z.default.createElement("button",{className:"seg-tool",onClick:D},"\u53D6\u6D88"))):z.default.createElement(z.default.Fragment,null,R?z.default.createElement("span",{className:`seg-speaker spk-${R.index%5}`},R.label):null,z.default.createElement("span",{className:"seg-text"},s.text,s.translations?.[y]?z.default.createElement("span",{className:"seg-trans"},s.translations[y]):null),z.default.createElement("span",{className:"seg-tools"},z.default.createElement("button",{className:"seg-tool",title:"\u7F16\u8F91\u8FD9\u4E00\u884C",onClick:V=>{V.stopPropagation(),U(s)}},"\u270E"),g?null:z.default.createElement("button",{className:"seg-tool",title:"\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76",onClick:V=>{V.stopPropagation(),O(s.id)}},"\u21E3"))))});function Sr({transcript:r,status:s,progress:n,stage:p,chunks:u,queued:g,elapsed:v,error:y,position:h,onSeek:C,onClose:$,onStart:T,onCancel:P,target:D,job:k,onChangeTarget:O,onTranslate:U,onRetranslate:q=null,onRetranslateLine:R=null,onOpenSettings:V,inline:Pe=!1,editingId:Me=null,draft:Fe="",onDraftChange:Le,onEditLine:je,onSaveLine:ce,onCancelEdit:be,onSplitLine:ze,onMergeLine:Te,onValidate:Ve,onResegment:te,issues:le=[],fontSize:L=15,onFontSize:_=null,width:Y=null,height:ke=null,onResize:Ie=null}){let oe=(0,z.useRef)(null),re=(0,z.useRef)(null),Ge=(0,z.useRef)(null),ue=(0,z.useRef)(null),[Dt,Ue]=(0,z.useState)(!1),ge=r?.lines?.findIndex(B=>h>=B.start&&h<B.end)??-1;(0,z.useEffect)(()=>{if(ge<0||!oe.current)return;oe.current.querySelector(`[data-seg="${ge}"]`)?.scrollIntoView({block:"nearest"})},[ge]);let Ae=B=>{let ae=ue.current;if(!ae)return null;let we=B.clientX-ae.startX,Ze=B.clientY-ae.startY,m=Math.max(320,window.innerWidth-60),j=Math.max(220,window.innerHeight-(Pe?160:140));return Pe?{width:null,height:Math.round(Math.min(j,Math.max(240,ae.height+Ze)))}:{width:Math.round(Math.min(m,Math.max(320,ae.width-we))),height:Math.round(Math.min(j,Math.max(200,ae.height-Ze)))}},x=B=>{if(B.button!==void 0&&B.button!==0)return;let ae=Ge.current;if(!ae||!Ie)return;B.preventDefault();let we=ae.getBoundingClientRect();ue.current={startX:B.clientX,startY:B.clientY,width:we.width,height:we.height},B.currentTarget.setPointerCapture?.(B.pointerId)},ee=B=>{if(!ue.current)return;let ae=Ae(B);ae&&Ie(ae.width,ae.height,!1)},ve=B=>{if(!ue.current)return;let ae=Ae(B);ue.current=null,B.currentTarget.releasePointerCapture?.(B.pointerId),ae&&Ie(ae.width,ae.height,!0)},Ye=s==="queued"||s==="running",at=k?.status==="running"||k?.status==="queued",Ke=k?.missing??0,We=at?`\u7FFB\u8BD1\u4E2D${k?.progress?.total?` ${k.progress.done||0}/${k.progress.total}`:""}`:k?.status==="partial"?"\u7EED\u7FFB":k?.status==="error"?"\u91CD\u8BD5\u7FFB\u8BD1":"\u7FFB\u8BD1",Ne=async()=>{let ae=(r?.lines||[]).map(we=>{let Ze=et(we.start),m=D?we.translations?.[D]:"";return m?`${Ze} ${we.text}
${" ".repeat(Ze.length+1)}${m}`:`${Ze} ${we.text}`}).join(`
`);try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(ae);else{let we=document.createElement("textarea");we.value=ae,we.style.position="fixed",we.style.opacity="0",document.body.appendChild(we),we.select(),document.execCommand("copy"),document.body.removeChild(we)}Ue(!0),setTimeout(()=>Ue(!1),1600)}catch{Ue(!1)}};return z.default.createElement("section",{ref:Ge,className:`transcript-panel ${Pe?"inline":""} ${ke?"is-sized":""}`,style:{"--sub-size":`${L}px`,width:!Pe&&Y?`${Y}px`:void 0,height:ke?`${ke}px`:void 0,maxHeight:ke?"none":void 0}},z.default.createElement("header",{className:"transcript-head"},z.default.createElement("h3",null,"\u5B57\u5E55"),r?z.default.createElement("span",{className:"transcript-meta"},r.language||"\u672A\u77E5\u8BED\u8A00"," \xB7 ",r.lines.length," \u884C",r.speakers?.length?` \xB7 ${r.speakers.length} \u4F4D\u8BF4\u8BDD\u4EBA`:""):null,z.default.createElement("div",{className:"transcript-actions"},z.default.createElement("select",{className:"tr-select",value:D,onChange:B=>O(B.target.value),title:"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F"},z.default.createElement("option",{value:""},"\u4EC5\u539F\u6587"),z.default.createElement("option",{value:"zh"},"\u4E2D\u6587\u53CC\u8BED"),z.default.createElement("option",{value:"en"},"English")),_?z.default.createElement(mo,{className:"tr-fs",trigger:"Aa",title:`\u5B57\u5E55\u5B57\u53F7 ${L}px`,align:"end"},()=>z.default.createElement("span",{className:"pop-fs"},z.default.createElement(Xr,{value:L,onChange:_}))):null,r&&D&&U?at?z.default.createElement("span",{className:"mini-link tr-translate is-busy",title:"\u6B63\u5728\u7FFB\u8BD1\u5B57\u5E55"},We):Ke>0?z.default.createElement("button",{className:"mini-link tr-translate is-primary",onClick:U,title:`\u8FD8\u6709 ${Ke} \u884C\u6CA1\u6709\u8BD1\u6587\uFF0C\u70B9\u8FD9\u91CC\u7FFB\u8BD1`},We):null:null,z.default.createElement(mo,{className:"tr-more",trigger:"\u22EF",title:"\u66F4\u591A"},({close:B})=>z.default.createElement(z.default.Fragment,null,r?z.default.createElement(wt,{hint:"\u67E5\u7A7A\u884C\u4E0E\u65F6\u95F4\u8F74",onSelect:()=>{B(),Ve()}},"\u6821\u9A8C\u5B57\u5E55"):null,r&&te?z.default.createElement(wt,{hint:"\u788E\u7247\u884C\u62FC\u56DE\u6574\u53E5",onSelect:()=>{B(),te()}},"\u6574\u7406\u65AD\u53E5"):null,r&&D&&q?z.default.createElement(wt,{hint:"\u6574\u7BC7\u8986\u76D6\u91CD\u7FFB\uFF0C\u4F1A\u95EE\u4E00\u53E5",onSelect:()=>{B(),q()}},"\u91CD\u65B0\u7FFB\u8BD1"):null,V?z.default.createElement(wt,{hint:"\u5728 DSH \u8BBE\u7F6E\u4E2D\u8C03\u6574",onSelect:()=>{B(),V()}},"\u8BBE\u7F6E"):null)),r?z.default.createElement(mo,{className:"tr-export",trigger:"\u5BFC\u51FA",title:"\u5BFC\u51FA\u5B57\u5E55"},({close:B})=>z.default.createElement(z.default.Fragment,null,z.default.createElement(Jr,{hint:D?"\u542B\u65F6\u95F4\u8F74\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u8F74\uFF0C\u526A\u8F91\u8F6F\u4EF6\u7528",href:`${ts}/episodes/${r.id}/transcript/export?format=srt&target=${D||"none"}`,onSelect:B},"\u5B57\u5E55\u6587\u4EF6 .srt"),z.default.createElement(Jr,{hint:D?"\u542B\u65F6\u95F4\u6233\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u6233\u7684\u6587\u7A3F",href:`${ts}/episodes/${r.id}/transcript/export?format=md&target=${D||"none"}`,onSelect:B},"\u6587\u7A3F .md"),z.default.createElement(wt,{hint:"\u7EAF\u6587\u672C\uFF0C\u8FDE\u8BD1\u6587\u4E00\u8D77",onSelect:Ne},Dt?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"))):null,$?z.default.createElement("button",{className:"transcript-close",onClick:$,title:"\u6536\u8D77\u5B57\u5E55\u9762\u677F"},"\xD7"):null)),z.default.createElement("div",{className:"transcript-body",ref:oe},r&&Ye?z.default.createElement("div",{className:"tr-strip"},z.default.createElement("span",null,s==="queued"?"\u6392\u961F\u4E2D\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":p==="diarizing"?"\u6B63\u5728\u5206\u79BB\u8BF4\u8BDD\u4EBA\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",n?.percent!=null?` ${n.percent}%`:"",p==="translating"&&n?.total?` \xB7 ${n.done||0}/${n.total} \u884C`:u?.total?` \xB7 \u7B2C ${Math.min((u.done||0)+1,u.total)}/${u.total} \u5757`:"",` \xB7 \u5DF2\u51FA ${r.lines.length} \u884C`),P?z.default.createElement("button",{className:"seg-tool",onClick:P},"\u53D6\u6D88"):null):null,r&&le?.length?z.default.createElement("div",{className:"tr-issues"},le.slice(0,5).map(B=>z.default.createElement("div",{key:B},"\xB7 ",B)),le.length>5?z.default.createElement("div",null,"\u2026\u5171 ",le.length," \u6761"):null):null,k?.status==="running"||k?.status==="queued"?z.default.createElement("div",{className:"tr-running"},"\u7FFB\u8BD1\u4E2D\u2026",k.progress?.total?` ${k.progress.done||0}/${k.progress.total}`:""):null,k?.status==="error"?z.default.createElement("div",{className:"tr-running err"},k.error,"\u5F85\u7FFB ",k.missing??0," \u884C\uFF0C\u70B9\u5DE5\u5177\u680F\u7684\u300C\u91CD\u8BD5\u7FFB\u8BD1\u300D\u518D\u8BD5\u4E00\u6B21"):null,k?.status==="partial"?z.default.createElement("div",{className:"tr-running"},"\u5DF2\u7FFB ",k.translated??0,"/",k.total??0," \u884C\uFF0C\u8FD8\u7F3A ",k.missing??0," \u884C \u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7EED\u7FFB\u300D\u63A5\u7740\u7FFB"):null,k?.status==="none"&&D&&r&&(k.missing??0)>0?z.default.createElement("div",{className:"tr-running"},"\u8FD8\u6CA1\u6709\u8BD1\u6587\uFF08\u5171 ",k.missing," \u884C\u5F85\u7FFB\uFF09\u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7FFB\u8BD1\u300D\u5F00\u59CB"):null,r?r.lines.map((B,ae)=>z.default.createElement(zi,{key:B.id,line:B,index:ae,isActive:ae===ge,isEditing:Me===B.id,isLast:ae===r.lines.length-1,draft:Me===B.id?Fe:"",target:D,speakers:r.speakers,editRef:re,onSeek:C,onDraftChange:Le,onSaveLine:ce,onCancelEdit:be,onSplitLine:ze,onMergeLine:Te,onEditLine:je,onRetranslateLine:R})):Ye?z.default.createElement("div",{className:"transcript-status"},s==="queued"?"\u6392\u961F\u4E2D\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":p==="merging"?"\u6B63\u5728\u5408\u5E76\u5B57\u5E55\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",n?.percent!=null?` ${n.percent}%`:"",u?.total?` \xB7 \u7B2C ${Math.min(u.done+1,u.total)}/${u.total} \u5757`:""," \xB7 \u5DF2\u7528 "+Math.round((v||0)/1e3)+" \u79D2",n?.percent!=null?z.default.createElement("span",{className:"tx-progress"},z.default.createElement("span",{style:{width:`${n.percent}%`}})):null,z.default.createElement("br",null),z.default.createElement("span",{className:"tx-hint"},"\u957F\u64AD\u5BA2\u4F1A\u81EA\u52A8\u5207\u5757\u8F6C\u5199\uFF1B\u5173\u6389\u9762\u677F\u4E5F\u4F1A\u7EE7\u7EED\u8DD1\uFF0C\u53EF\u5728\u300C\u4EFB\u52A1\u300D\u91CC\u770B\u8FDB\u5EA6\u3002"),z.default.createElement("br",null),P?z.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:P},"\u53D6\u6D88\u8F6C\u5199"):null):y?z.default.createElement("div",{className:"transcript-status"},z.default.createElement("span",{className:"err"},y),z.default.createElement("br",null),z.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:T},"\u91CD\u8BD5")):z.default.createElement("div",{className:"transcript-status"},"\u8FD8\u6CA1\u6709\u8F6C\u5199\u8FD9\u4E00\u96C6\u3002",z.default.createElement("br",null),z.default.createElement("button",{className:"btn primary",style:{marginTop:10},onClick:T},"\u5F00\u59CB\u8F6C\u5199"))),Ie?z.default.createElement(z.default.Fragment,null,Pe?null:z.default.createElement(z.default.Fragment,null,z.default.createElement("span",{className:"transcript-grip is-left",onPointerDown:x,onPointerMove:ee,onPointerUp:ve,onPointerCancel:ve,title:"\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6"}),z.default.createElement("span",{className:"transcript-grip is-top",onPointerDown:x,onPointerMove:ee,onPointerUp:ve,onPointerCancel:ve,title:"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6"})),z.default.createElement("span",{className:`transcript-resize ${Pe?"is-inline":""}`,onPointerDown:x,onPointerMove:ee,onPointerUp:ve,onPointerCancel:ve,onDoubleClick:()=>Ie(null,null,!0),title:Pe?"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09":"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"})):null)}var H=ut(require("react"),1);var Ci=[["original","\u4EC5\u539F\u6587"],["bilingual","\u539F\u6587 + \u8BD1\u6587"],["translation","\u4EC5\u8BD1\u6587"]];function Gr({lines:r=[],draft:s="",displayMode:n="bilingual",onDisplayMode:p,status:u="listening",error:g="",device:v="",count:y=0,elapsed:h=0,fontSize:C=15,level:$=0,hint:T="",onStop:P,onSave:D,onClose:k}){let O=(0,H.useRef)(null),U=(0,H.useRef)(null),q=(0,H.useRef)(null),R=(0,H.useRef)(null),[V,Pe]=(0,H.useState)(null),[Me,Fe]=(0,H.useState)(null),Le=r.slice(-6);(0,H.useEffect)(()=>{let L=O.current;L&&(L.scrollTop=L.scrollHeight)},[r.length,s,n]);let je=(L,_)=>{let Y=U.current,ke=Y?.offsetWidth||520,Ie=Y?.offsetHeight||160;return{x:Math.min(Math.max(8,L),Math.max(8,window.innerWidth-ke-8)),y:Math.min(Math.max(8,_),Math.max(8,window.innerHeight-Ie-8))}},ce=L=>{if(L.button!==void 0&&L.button!==0||L.target instanceof Element&&L.target.closest('button, input, select, a, [role="button"]'))return;let _=U.current;if(!_)return;let Y=_.getBoundingClientRect();q.current={dx:L.clientX-Y.left,dy:L.clientY-Y.top},L.currentTarget.setPointerCapture?.(L.pointerId)},be=L=>{let _=q.current;_&&Pe(je(L.clientX-_.dx,L.clientY-_.dy))},ze=L=>{q.current&&(q.current=null,L.currentTarget.releasePointerCapture?.(L.pointerId))},Te=L=>{if(L.button!==void 0&&L.button!==0)return;L.stopPropagation();let _=U.current;if(!_)return;let Y=_.getBoundingClientRect();R.current={startX:L.clientX,startY:L.clientY,width:Y.width,height:Y.height},L.currentTarget.setPointerCapture?.(L.pointerId)},Ve=L=>{let _=R.current;if(!_)return;L.stopPropagation();let Y=Math.round(Math.min(window.innerWidth-24,Math.max(360,_.width+(L.clientX-_.startX)))),ke=Math.round(Math.min(window.innerHeight-24,Math.max(140,_.height+(L.clientY-_.startY))));Fe({width:Y,height:ke})},te=L=>{R.current&&(L.stopPropagation(),R.current=null,L.currentTarget.releasePointerCapture?.(L.pointerId))},le=u==="asking";return H.default.createElement("div",{ref:U,className:"live-caption",style:{...V?{left:V.x,top:V.y,bottom:"auto",transform:"none"}:{},...Me?{width:`${Me.width}px`,height:`${Me.height}px`,maxHeight:"none"}:{}}},H.default.createElement("div",{className:"live-caption-head",onPointerDown:ce,onPointerMove:be,onPointerUp:ze,title:"\u62D6\u52A8\u6807\u9898\u680F\u53EF\u4EE5\u632A\u4F4D\u7F6E"},H.default.createElement("span",{className:"live-caption-dot","data-live":u==="listening"?"on":"off","aria-hidden":"true"}),H.default.createElement("span",{className:"live-caption-title"},"\u5B9E\u65F6\u5B57\u5E55"),H.default.createElement("span",{className:"live-caption-meta"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u8BBE\u5907\u2026":null,u==="listening"?`${v||"\u7CFB\u7EDF\u58F0\u97F3"} \xB7 ${y} \u53E5 \xB7 ${et(h)}`:null,u==="saving"?"\u6B63\u5728\u4FDD\u5B58\u2026":null,le?`\u5DF2\u505C\u6B62 \xB7 \u5171 ${y} \u53E5`:null),H.default.createElement("button",{type:"button",className:"icon-btn live-caption-close",title:le?"\u5173\u6389":"\u505C\u6B62\u5E76\u5173\u95ED",onPointerDown:L=>L.stopPropagation(),onClick:le?k:P},H.default.createElement(G,{name:"close",size:14}))),H.default.createElement("div",{className:`live-meter ${$>.004?"is-live":""}`,title:"\u8F93\u5165\u7535\u5E73\uFF08\u8BF4\u8BDD\u65F6\u4F1A\u8DF3\uFF09"},H.default.createElement("span",{style:{width:`${Math.min(100,Math.max(2,$*400))}%`}})),H.default.createElement("div",{className:"live-caption-body",ref:O},Le.length||s?H.default.createElement(H.default.Fragment,null,Le.map(L=>{let _=L.translations?.zh||L.translations?.en||"",Y=n!=="translation"||!_,ke=n!=="original"&&!!_,Ie=n==="translation"&&_?_:L.text;return H.default.createElement("div",{key:L.id,className:"live-line"},H.default.createElement("p",{className:"live-line-text",style:{fontSize:C}},Ie),Y&&ke?H.default.createElement("p",{className:"live-line-tr",style:{fontSize:Math.round(C*.84)}},_):null)}),s?H.default.createElement("div",{className:"live-line is-draft"},H.default.createElement("p",{className:"live-line-text",style:{fontSize:C,opacity:.72}},s," \u2026")):null):H.default.createElement("p",{className:"live-caption-empty"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u97F3\u9891\u8BBE\u5907\u2026":"\u7B49\u7740\u542C\u2026",u==="listening"?" \u64AD\u653E\u4EFB\u4F55\u58F0\u97F3\uFF0C\u5B57\u5E55\u4F1A\u4E00\u53E5\u4E00\u53E5\u51FA\u73B0\u3002":"")),T&&!g?H.default.createElement("p",{className:"live-caption-note"},T):null,g?H.default.createElement("p",{className:"live-caption-error"},g):null,H.default.createElement("div",{className:"live-caption-foot"},le?H.default.createElement(H.default.Fragment,null,H.default.createElement("span",{className:"live-caption-ask"},"\u4FDD\u5B58\u8FD9\u6B21\u5B57\u5E55\uFF1F"),H.default.createElement("button",{className:"btn ghost",onClick:()=>D(!1)},"\u4E0D\u7528"),H.default.createElement("button",{className:"btn primary",onClick:()=>D(!0)},"\u4FDD\u5B58")):H.default.createElement(H.default.Fragment,null,H.default.createElement("span",{className:"live-mode-switch",role:"group","aria-label":"\u663E\u793A\u5185\u5BB9"},Ci.map(([L,_])=>H.default.createElement("button",{key:L,type:"button",className:n===L?"is-on":"",onClick:()=>p?.(L)},_))),H.default.createElement("button",{className:"btn ghost",onClick:P,disabled:u==="saving"},"\u505C\u6B62"))),H.default.createElement("span",{className:"caption-resize",onPointerDown:Te,onPointerMove:Ve,onPointerUp:te,onPointerCancel:te,onDoubleClick:()=>Fe(null),title:"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}))}var gt=ut(require("react"),1);var Wo={open:!1,options:null,resolve:null},Yr=new Set;function os(){for(let r of Yr)r(Wo)}function it(r){Wo.resolve&&Wo.resolve(!1);let s=typeof r=="string"?{message:r}:r||{};return new Promise(n=>{Wo={open:!0,options:s,resolve:n},os()})}function as(r){return Yr.add(r),r(Wo),()=>Yr.delete(r)}function Za(r){let s=Wo.resolve;Wo={open:!1,options:null,resolve:null},os(),s&&s(!!r)}function Zr(){let[r,s]=(0,gt.useState)({open:!1,options:null});if((0,gt.useEffect)(()=>as(s),[]),(0,gt.useEffect)(()=>{if(!r.open)return;let y=h=>{h.key==="Escape"&&Za(!1),h.key==="Enter"&&Za(!0)};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[r.open]),!r.open)return null;let n=r.options||{},p=n.title||"",u=String(n.message||""),g=n.confirmLabel||"\u786E\u5B9A",v=n.cancelLabel||"\u53D6\u6D88";return gt.default.createElement("div",{className:"confirm-overlay",role:"dialog","aria-modal":"true","aria-label":p||"\u786E\u8BA4"},gt.default.createElement("div",{className:"confirm-card"},p?gt.default.createElement("h3",{className:"confirm-title"},p):null,gt.default.createElement("p",{className:"confirm-message"},u),gt.default.createElement("div",{className:"confirm-actions"},gt.default.createElement("button",{type:"button",className:"confirm-btn",onClick:()=>Za(!1)},v),gt.default.createElement("button",{type:"button",className:`confirm-btn is-primary ${n.danger?"is-danger":""}`,onClick:()=>Za(!0)},g))))}function Rr(r){if(!r||!r.length)return 0;let s=0;for(let n=0;n<r.length;n+=1)s+=r[n]*r[n];return Math.sqrt(s/r.length)}function Qr(r){return Math.round((Number(r)||0)*1e3)/1e3}var Si=/blackhole|loopback|vb-?audio|vb-?cable|stereo ?mix|立体声混音|soundflower|virtual|existential|parrot|oray/i,Mi=/microphone|麦克风|mic\b/i;function rs(r){let s=String(r?.label||""),n=String(r?.deviceId||""),p=0;return Si.test(s)&&(p+=100),Mi.test(s)&&(p-=10),s||(p-=5),(n==="default"||n==="communications")&&(p-=30),p}function en(r){let s=(r||[]).filter(n=>n&&n.kind==="audioinput"&&n.deviceId);return s.length?[...s].sort((n,p)=>rs(p)-rs(n))[0]:null}var Mr=class{constructor({sampleRate:s=16e3,silenceMs:n=450,maxMs:p=6e3,minMs:u=400,prerollMs:g=300}={}){this.sampleRate=s,this.silenceMs=n,this.maxMs=p,this.minMs=u,this.prerollMs=g,this.total=0,this.noise=null,this.inSpeech=!1,this.preroll=[],this.segment=[],this.segmentStart=0,this.silence=0,this.lastVoiced=0,this.firstVoiced=0}get threshold(){let s=this.noise===null?.005:this.noise;return Math.max(.005,Math.min(.05,s*2.5))}get seconds(){return this.total/this.sampleRate}push(s){let n=[];if(!s||!s.length)return n;let p=this.total;this.total+=s.length;let u=Rr(s);this.noise===null&&(this.noise=u);let g=u>=this.threshold;if(!this.inSpeech)return g?(this.segment=this.preroll.slice(),this.segmentStart=this.segment.length?this.segment[0].at:p,this.preroll=[],this.segment.push({at:p,data:s}),this.inSpeech=!0,this.silence=0,this.firstVoiced=p,this.lastVoiced=this.total,n):(this.noise=this.noise*.9+u*.1,this.preroll.push({at:p,data:s}),this.trimPreroll(),n);this.segment.push({at:p,data:s}),g?(this.silence=0,this.lastVoiced=this.total):this.silence+=s.length;let v=(this.total-this.segmentStart)/this.sampleRate*1e3;if(this.silence/this.sampleRate*1e3>=this.silenceMs){let h=this.cut("silence");return h&&n.push(h),n}if(v>=this.maxMs){let h=this.cut("max");h&&n.push(h)}return n}flush(){if(!this.inSpeech)return[];let s=this.cut("flush");return s?[s]:[]}peekSamples(s=6){if(!this.inSpeech||!this.segment.length||(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3<350)return null;let p=this.segment.reduce(($,T)=>$+T.data.length,0),u=Math.round(s*this.sampleRate),g=Math.min(p,u),v=p-g,y=new Float32Array(g),h=0,C=0;for(let $ of this.segment){let T=$.data.length;if(h+T<=v){h+=T;continue}let P=Math.max(0,v-h),D=P>0?$.data.subarray(P):$.data;y.set(D,C),C+=D.length,h+=T}return y}cut(s){let n=this.segmentStart/this.sampleRate,p=(this.lastVoiced-this.segmentStart)/this.sampleRate,u=this.segment.reduce((C,$)=>C+$.data.length,0),g=new Float32Array(u),v=0;for(let C of this.segment)g.set(C.data,v),v+=C.data.length;let y=Math.max(n+.2,n+Math.min(p+.12,u/this.sampleRate)),h=(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3;return this.inSpeech=!1,this.segment=[],this.silence=0,s==="silence"&&h<this.minMs?null:{samples:g,start:Qr(n),end:Qr(y),seconds:Qr(y-n),reason:s}}trimPreroll(){let s=Math.round(this.prerollMs/1e3*this.sampleRate),n=0;for(let p=this.preroll.length-1;p>=0;p-=1)if(n+=this.preroll[p].data.length,n>s){this.preroll=this.preroll.slice(p);return}}};function ns(r,s=16e3){let n=r instanceof Float32Array?r:Float32Array.from(r||[]),p=new ArrayBuffer(44+n.length*2),u=new DataView(p),g=(y,h)=>{for(let C=0;C<h.length;C+=1)u.setUint8(y+C,h.charCodeAt(C))};g(0,"RIFF"),u.setUint32(4,36+n.length*2,!0),g(8,"WAVE"),g(12,"fmt "),u.setUint32(16,16,!0),u.setUint16(20,1,!0),u.setUint16(22,1,!0),u.setUint32(24,s,!0),u.setUint32(28,s*2,!0),u.setUint16(32,2,!0),u.setUint16(34,16,!0),g(36,"data"),u.setUint32(40,n.length*2,!0);let v=44;for(let y=0;y<n.length;y+=1){let h=Math.max(-1,Math.min(1,n[y]));u.setInt16(v,h<0?h*32768:h*32767,!0),v+=2}return new Uint8Array(p)}var Ti=`
class PodwaveTap extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0]
    const channel = input && input[0]
    if (channel && channel.length) this.port.postMessage(channel.slice(0))
    return true
  }
}
registerProcessor('podwave-tap', PodwaveTap)
`;async function is(){if(!navigator.mediaDevices?.enumerateDevices)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u8BFB\u4E0D\u5230\u97F3\u9891\u8BBE\u5907\u5217\u8868\uFF08\u9700\u8981\u5B89\u5168\u4E0A\u4E0B\u6587\uFF09");return(await navigator.mediaDevices.enumerateDevices()).filter(s=>s.kind==="audioinput")}async function ls({deviceId:r="",onSegment:s,onLevel:n,segmenterOptions:p={}}={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u62FF\u4E0D\u5230\u97F3\u9891\u8F93\u5165\u63A5\u53E3");let u;try{u=await navigator.mediaDevices.getUserMedia({audio:{...r?{deviceId:{exact:r}}:{},channelCount:1,echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1})}catch(D){if(D?.name==="OverconstrainedError"&&r)u=await navigator.mediaDevices.getUserMedia({audio:!0,video:!1});else throw new Error(Di(D))}let g;try{g=new AudioContext({sampleRate:16e3})}catch{g=new AudioContext}let v=g.sampleRate||16e3,y=new Mr({...p,sampleRate:v}),h=D=>{s?.({wav:ns(D.samples,v),start:D.start,end:D.end,seconds:D.seconds,reason:D.reason})},C=D=>{if(D){n?.(Rr(D));for(let k of y.push(D))h(k)}},$=g.createMediaStreamSource(u),T;try{let D=URL.createObjectURL(new Blob([Ti],{type:"application/javascript"}));await g.audioWorklet.addModule(D),URL.revokeObjectURL(D),T=new AudioWorkletNode(g,"podwave-tap",{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:"explicit"}),T.port.onmessage=k=>C(k.data)}catch{T=g.createScriptProcessor(2048,1,1),T.onaudioprocess=D=>C(new Float32Array(D.inputBuffer.getChannelData(0)))}let P=g.createGain();return P.gain.value=0,$.connect(T),T.connect(P),P.connect(g.destination),await g.resume().catch(()=>{}),{label:u.getAudioTracks()[0]?.label||"",sampleRate:v,async stop(){try{for(let D of y.flush())h(D)}catch{}try{T.port&&(T.port.onmessage=null),T.onaudioprocess=null}catch{}for(let D of[$,T,P])try{D.disconnect()}catch{}for(let D of u.getTracks())D.stop();await g.close().catch(()=>{})}}}function Di(r){let s=String(r?.name||"");return s==="NotAllowedError"||s==="SecurityError"?"\u6CA1\u6709\u97F3\u9891\u6743\u9650\u3002\u5728\u7CFB\u7EDF\u91CC\u5141\u8BB8 DSH \u4F7F\u7528\u9EA6\u514B\u98CE/\u97F3\u9891\u8F93\u5165\u4E4B\u540E\u518D\u8BD5":s==="NotFoundError"||s==="DevicesNotFoundError"?"\u627E\u4E0D\u5230\u8FD9\u4E2A\u97F3\u9891\u8BBE\u5907\u3002\u5148\u88C5\u865A\u62DF\u58F0\u5361\uFF08macOS \u7528 BlackHole\uFF09\uFF0C\u518D\u56DE\u6765\u9009\u5B83":s==="NotReadableError"?"\u8FD9\u4E2A\u8BBE\u5907\u88AB\u522B\u7684\u7A0B\u5E8F\u5360\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A\u8F93\u5165\u8BBE\u5907\u8BD5\u8BD5":r?.message||"\u6253\u4E0D\u5F00\u97F3\u9891\u8BBE\u5907"}var f=ut(require("react"),1),Xe="/podwave/api";async function Tt(r){let s=await fetch(r),n=await s.json().catch(()=>({}));if(!s.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return n}async function Ca(r,s){let n=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s||{})}),p=await n.json().catch(()=>({}));if(!n.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${n.status}\uFF09`);return p}function ds(r){let s=Math.max(0,Math.round(Number(r)||0)),n=Math.floor(s/3600),p=Math.floor(s%3600/60);return n?`${n} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function ps(r){if(!r)return"";let s=new Date(r);return Number.isNaN(s.getTime())?"":`${s.getFullYear()}/${s.getMonth()+1}/${s.getDate()}`}function tn({onPlay:r,currentId:s}){let[n,p]=(0,f.useState)(null),[u,g]=(0,f.useState)(""),[v,y]=(0,f.useState)(""),[h,C]=(0,f.useState)(""),[$,T]=(0,f.useState)(""),[P,D]=(0,f.useState)(0),[k,O]=(0,f.useState)(!1),[U,q]=(0,f.useState)(""),[R,V]=(0,f.useState)(""),[Pe,Me]=(0,f.useState)([]),[Fe,Le]=(0,f.useState)(!1),[je,ce]=(0,f.useState)(null),[be,ze]=(0,f.useState)([]),[Te,Ve]=(0,f.useState)(null),[te,le]=(0,f.useState)(!1),[L,_]=(0,f.useState)(""),[Y,ke]=(0,f.useState)(null),[Ie,oe]=(0,f.useState)(!1),[re,Ge]=(0,f.useState)(null),[ue,Dt]=(0,f.useState)(!1),Ue=(0,f.useCallback)(async(m=!1)=>{Le(!0);try{let j=await Tt(`${Xe}/xyz/subscriptions${m?"?refresh=1":""}`);Me(j.items||[])}catch(j){ge(j)}finally{Le(!1)}},[]);function ge(m){let j=String(m?.message||"");if(j.includes("\u767B\u5F55\u5DF2\u8FC7\u671F")||j.includes("\u767B\u5F55\u5DF2\u5931\u6548")){p(Et=>({...Et||{},loggedIn:!1})),Me([]),ce(null),ze([]),q(""),g("\u5C0F\u5B87\u5B99\u767B\u5F55\u5DF2\u8FC7\u671F\u3002\u6253\u5F00\u5C0F\u5B87\u5B99 App \u786E\u8BA4\u5DF2\u767B\u5F55\uFF0C\u518D\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u91CD\u65B0\u8FDE\u63A5\u3002");return}g(Ae(j))}function Ae(m){return m?m.includes("\u8BF7\u5347\u7EA7")?"\u5C0F\u5B87\u5B99\u7684\u77ED\u4FE1\u63A5\u53E3\u8981\u6C42\u65B0\u7248\u5BA2\u6237\u7AEF\u9A8C\u8BC1\uFF0C\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8BFB\u53D6 App \u7684\u767B\u5F55\u6001\u3002":m:"\u767B\u5F55\u5931\u8D25"}async function x(){try{await Ca(`${Xe}/xyz/open-web`,{})}catch(m){ge(m)}}(0,f.useEffect)(()=>{Tt(`${Xe}/xyz/status`).then(m=>{p(m),m.loggedIn&&Ue()}).catch(m=>ge(m)),Tt(`${Xe}/xyz/local-app`).then(m=>Ge(m)).catch(()=>Ge({available:!1}))},[Ue]),(0,f.useEffect)(()=>{if(!P)return;let m=setInterval(()=>D(j=>Math.max(0,j-1)),1e3);return()=>clearInterval(m)},[P]);async function ee(){if(g(""),!/^1\d{10}$/.test(h.trim())){g("\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7");return}y("send");try{let m=await Ca(`${Xe}/xyz/auth/send-code`,{phone:h.trim(),areaCode:"+86"});D(60),m.devCode&&g(`\u5F00\u53D1\u6A21\u5F0F\u9A8C\u8BC1\u7801\uFF1A${m.devCode}`)}catch(m){ge(m)}finally{y("")}}async function ve(){if(g(""),!h.trim()||!$.trim()){g("\u8BF7\u586B\u5199\u624B\u673A\u53F7\u548C\u9A8C\u8BC1\u7801");return}y("login");try{await Ca(`${Xe}/xyz/auth/login`,{phone:h.trim(),code:$.trim(),areaCode:"+86"});let m=await Tt(`${Xe}/xyz/status`);p(m),await Ue()}catch(m){ge(m)}finally{y("")}}async function Ye(){if(g(""),!U.trim()){g("\u8BF7\u7C98\u8D34 refresh token \u6216 access token");return}y("token");try{await Ca(`${Xe}/xyz/auth/token`,{refreshToken:U.trim(),deviceId:R.trim()});let m=await Tt(`${Xe}/xyz/status`);p(m),q(""),await Ue()}catch(m){ge(m)}finally{y("")}}async function at(){g("");try{if(!navigator.clipboard?.readText)throw new Error("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34");let m=await navigator.clipboard.readText();if(!m.trim())throw new Error("\u526A\u8D34\u677F\u662F\u7A7A\u7684");q(m.trim())}catch(m){g(m?.message||"\u8BFB\u53D6\u526A\u8D34\u677F\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34")}}async function Ke(){g(""),y("app");try{await Ca(`${Xe}/xyz/auth/from-app`,{});let m=await Tt(`${Xe}/xyz/status`);p(m),await Ue(!0)}catch(m){ge(m)}finally{Tt(`${Xe}/xyz/local-app`).then(m=>Ge(m)).catch(()=>{}),y("")}}async function We(){y("logout");try{await Ca(`${Xe}/xyz/auth/logout`,{}),p({loggedIn:!1}),Me([]),ce(null),ze([])}catch(m){ge(m)}finally{y("")}}async function Ne(m){ce(m),ze([]),Ve(null),le(!0),g("");try{let j=await Tt(`${Xe}/xyz/podcast/${encodeURIComponent(m.pid)}/episodes?limit=30`);ze(j.items||[]),Ve(j.loadMoreKey||null)}catch(j){ge(j)}finally{le(!1)}}async function B(){if(!(!je||!Te||te)){le(!0);try{let m=new URLSearchParams({limit:"30",loadMoreKey:Te}),j=await Tt(`${Xe}/xyz/podcast/${encodeURIComponent(je.pid)}/episodes?${m}`);ze(Et=>[...Et,...j.items||[]]),Ve(j.loadMoreKey||null)}catch(m){ge(m)}finally{le(!1)}}}async function ae(m){y(`play:${m.eid}`),g("");try{await r(m)}catch(j){ge(j)}finally{y("")}}async function we(){if(g(""),!L.trim()){g("\u8BF7\u7C98\u8D34\u64AD\u5BA2\u94FE\u63A5\u6216 24 \u4F4D pid");return}oe(!0);try{let m=L.trim();if(/\/episode\//i.test(m)){let j=await Tt(`${Xe}/xyz/public/episode?url=${encodeURIComponent(m)}`);ke({pid:j.podcast.pid,title:j.podcast.title,author:j.podcast.author,episodes:[j.episode]})}else{let j=await Tt(`${Xe}/xyz/public/podcast?url=${encodeURIComponent(m)}`);ke(j.podcast)}}catch(m){ge(m)}finally{oe(!1)}}async function Ze(m){y(`pplay:${m.eid}`),g("");try{await r({...m,public:!0})}catch(j){ge(j)}finally{y("")}}return n?n.loggedIn?je?f.default.createElement("div",{className:"xyz-panel"},f.default.createElement("div",{className:"xyz-head"},f.default.createElement("button",{className:"btn ghost",onClick:()=>{ce(null),ze([])}},"\u2190 \u8FD4\u56DE\u8BA2\u9605"),f.default.createElement("div",{className:"xyz-podcast-title"},je.title)),te&&be.length===0?f.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u5355\u96C6\u2026"):null,f.default.createElement("div",{className:"xyz-eps"},be.map(m=>f.default.createElement("div",{key:m.eid,className:`xyz-ep ${s===`xyz${m.eid}`?"is-current":""}`},f.default.createElement("div",{className:"xyz-ep-main"},f.default.createElement("div",{className:"xyz-ep-title"},m.title),f.default.createElement("div",{className:"xyz-ep-meta"},ps(m.pubDate)," \xB7 ",ds(m.duration),m.hasTranscript?f.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,m.hasTranslation?f.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),f.default.createElement("button",{className:"btn primary",disabled:v===`play:${m.eid}`,onClick:()=>ae(m)},v===`play:${m.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E"))),!te&&be.length===0?f.default.createElement("p",{className:"xyz-hint"},"\u8FD9\u4E2A\u64AD\u5BA2\u6682\u65F6\u6CA1\u6709\u53EF\u64AD\u653E\u7684\u5355\u96C6\u3002"):null,Te?f.default.createElement("button",{className:"btn ghost xyz-more",disabled:te,onClick:B},te?"\u52A0\u8F7D\u4E2D\u2026":"\u52A0\u8F7D\u66F4\u591A"):null),u?f.default.createElement("p",{className:"xyz-error"},u):null):f.default.createElement("div",{className:"xyz-panel"},f.default.createElement("div",{className:"xyz-head"},f.default.createElement("div",null,f.default.createElement("div",{className:"xyz-podcast-title"},"\u5C0F\u5B87\u5B99"),f.default.createElement("div",{className:"xyz-hint"},n.profile?.nickname?`\u5DF2\u767B\u5F55\uFF1A${n.profile.nickname}`:"\u5DF2\u767B\u5F55",(n.profile?.avatar,""))),f.default.createElement("div",{className:"xyz-head-actions"},f.default.createElement("button",{className:"btn ghost",disabled:Fe,onClick:()=>Ue(!0)},Fe?"\u5237\u65B0\u4E2D\u2026":"\u5237\u65B0\u8BA2\u9605"),f.default.createElement("button",{className:"btn ghost",disabled:v==="logout",onClick:We},"\u9000\u51FA\u767B\u5F55"))),Fe?f.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u8BA2\u9605\u2026"):null,f.default.createElement("div",{className:"xyz-subs"},Pe.map(m=>f.default.createElement("button",{key:m.pid,className:"xyz-sub-card",onClick:()=>Ne(m)},m.cover?f.default.createElement("img",{className:"xyz-cover",src:m.cover,alt:"",loading:"lazy"}):f.default.createElement("div",{className:"xyz-cover xyz-cover-empty"}),f.default.createElement("div",{className:"xyz-sub-text"},f.default.createElement("div",{className:"xyz-sub-title"},m.title),f.default.createElement("div",{className:"xyz-sub-meta"},m.author||""))))),!Fe&&Pe.length===0?f.default.createElement("p",{className:"xyz-hint"},"\u8FD8\u6CA1\u6709\u8BA2\u9605\u64AD\u5BA2\uFF0C\u5148\u53BB\u5C0F\u5B87\u5B99 App \u8BA2\u9605\u51E0\u4E2A\u5427\u3002"):null,u?f.default.createElement("p",{className:"xyz-error"},u):null):f.default.createElement("div",{className:"xyz-panel"},f.default.createElement("div",{className:"xyz-login"},f.default.createElement("h2",null,"\u8FDE\u63A5\u5C0F\u5B87\u5B99"),f.default.createElement("p",{className:"xyz-notice"},"\u5C0F\u5B87\u5B99\u6CA1\u6709\u5F00\u653E API\u3002\u63D2\u4EF6\u8BFB\u53D6\u4F60\u8D26\u53F7\u7684\u767B\u5F55\u6001\u6765\u540C\u6B65\u8BA2\u9605\u5E76\u5728\u7EBF\u64AD\u653E\uFF0Ctoken \u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002 \u7B2C\u4E09\u65B9\u63A5\u53E3\u6709\u6781\u5C0F\u6982\u7387\u89E6\u53D1\u98CE\u63A7\uFF0C\u8BF7\u81EA\u884C\u5224\u65AD\u662F\u5426\u4F7F\u7528\u3002"),f.default.createElement("div",{className:"xyz-actions"},f.default.createElement("button",{className:"btn primary",disabled:v==="app",onClick:Ke},v==="app"?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u53D6\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6001")),f.default.createElement("p",{className:"xyz-hint"},re===null?"\u6B63\u5728\u68C0\u67E5\u672C\u673A\u5C0F\u5B87\u5B99 App\u2026":re.available?`\u5DF2\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6570\u636E${re.deviceId?`\uFF08\u8BBE\u5907 ${re.deviceId.slice(0,8)}\u2026\uFF09`:""}\uFF0C\u70B9\u4E0A\u9762\u6309\u94AE\u5373\u53EF\u8FDE\u63A5\uFF0C\u4E0D\u7528\u518D\u5F00\u7F51\u9875\u6216\u6309 F12\u3002`:`${re.reason||"\u6CA1\u6709\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99\u767B\u5F55\u6001"}\u3002\u5728\u5C0F\u5B87\u5B99 App \u91CC\u767B\u5F55\u540E\u56DE\u5230\u8FD9\u91CC\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002`),f.default.createElement("button",{className:"xyz-link",onClick:()=>Dt(m=>!m)},ue?"\u6536\u8D77\u624B\u52A8\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5\uFF08\u7F51\u9875\u7248\u590D\u5236 token / \u9A8C\u8BC1\u7801\u767B\u5F55\uFF09"),ue?f.default.createElement(f.default.Fragment,null,f.default.createElement("ol",{className:"xyz-steps"},f.default.createElement("li",null,"\u70B9\u4E0B\u9762\u6309\u94AE\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875\u7248\uFF0C\u767B\u5F55\u3002"),f.default.createElement("li",null,"\u6309 F12 \u6253\u5F00\u5F00\u53D1\u8005\u5DE5\u5177\uFF0C\u5207\u5230 Network \u9762\u677F\uFF0C\u5237\u65B0\u9875\u9762\u3002"),f.default.createElement("li",null,"\u70B9\u4EFB\u610F\u4E00\u4E2A web-api.xiaoyuzhoufm.com \u7684\u8BF7\u6C42\uFF0C\u5728 Request Headers \u91CC\u590D\u5236 ",f.default.createElement("code",null,"x-jike-refresh-token"),"\uFF08\u62FF\u4E0D\u5230\u5C31\u590D\u5236 ",f.default.createElement("code",null,"x-jike-access-token"),"\uFF0C\u4E5F\u80FD\u4E34\u65F6\u7528\uFF09\u3002"),f.default.createElement("li",null,"\u7C98\u8D34\u5230\u4E0B\u9762\uFF0C\u70B9\u300C\u8FDE\u63A5\u300D\u3002")),f.default.createElement("div",{className:"xyz-actions"},f.default.createElement("button",{className:"btn ghost",onClick:x},"\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875")),f.default.createElement("div",{className:"xyz-advanced"},f.default.createElement("label",null,f.default.createElement("span",null,"refresh token \u6216 access token"),f.default.createElement("input",{value:U,onChange:m=>q(m.target.value),placeholder:"x-jike-refresh-token / x-jike-access-token"}),f.default.createElement("button",{className:"xyz-link",type:"button",onClick:at},"\u4ECE\u526A\u8D34\u677F\u7C98\u8D34")),f.default.createElement("label",null,f.default.createElement("span",null,"device id\uFF08\u53EF\u9009\uFF0C\u6362\u8BBE\u5907\u65F6\u586B\uFF09"),f.default.createElement("input",{value:R,onChange:m=>V(m.target.value),placeholder:"x-jike-device-id"})),f.default.createElement("button",{className:"btn primary",disabled:v==="token",onClick:Ye},v==="token"?"\u9A8C\u8BC1\u4E2D\u2026":"\u8FDE\u63A5")),f.default.createElement("button",{className:"xyz-link",onClick:()=>O(m=>!m)},k?"\u6536\u8D77":"\u624B\u673A\u9A8C\u8BC1\u7801\u767B\u5F55\uFF08\u5C0F\u5B87\u5B99\u53EF\u80FD\u5DF2\u9650\u5236\uFF0C\u6210\u529F\u7387\u4F4E\uFF09"),k?f.default.createElement(f.default.Fragment,null,f.default.createElement("div",{className:"xyz-fields"},f.default.createElement("label",null,f.default.createElement("span",null,"\u624B\u673A\u53F7"),f.default.createElement("input",{value:h,onChange:m=>C(m.target.value),placeholder:"11 \u4F4D\u624B\u673A\u53F7",inputMode:"numeric"})),f.default.createElement("button",{className:"btn ghost",disabled:v==="send"||P>0,onClick:ee},P>0?`${P}s \u540E\u91CD\u53D1`:v==="send"?"\u53D1\u9001\u4E2D\u2026":"\u53D1\u9001\u9A8C\u8BC1\u7801")),f.default.createElement("div",{className:"xyz-fields"},f.default.createElement("label",null,f.default.createElement("span",null,"\u9A8C\u8BC1\u7801"),f.default.createElement("input",{value:$,onChange:m=>T(m.target.value),placeholder:"\u77ED\u4FE1\u9A8C\u8BC1\u7801",inputMode:"numeric"})),f.default.createElement("button",{className:"btn primary",disabled:v==="login",onClick:ve},v==="login"?"\u767B\u5F55\u4E2D\u2026":"\u767B\u5F55"))):null):null,f.default.createElement("div",{className:"xyz-public"},f.default.createElement("h3",null,"\u4E0D\u767B\u5F55\u4E5F\u80FD\u542C\uFF1A\u516C\u5F00\u64AD\u5BA2"),f.default.createElement("p",{className:"xyz-hint"},"\u7C98\u8D34\u5C0F\u5B87\u5B99\u64AD\u5BA2\u94FE\u63A5\uFF08/podcast/\u2026\uFF09\u6216\u5355\u96C6\u94FE\u63A5\uFF08/episode/\u2026\uFF09\uFF0C\u53EF\u76F4\u63A5\u5728\u7EBF\u64AD\u653E\u5E76\u4E0B\u8F7D\u8F6C\u5199\u516C\u5F00\u5355\u96C6\u3002"),f.default.createElement("div",{className:"xyz-fields"},f.default.createElement("label",null,f.default.createElement("span",null,"\u64AD\u5BA2\u94FE\u63A5 / pid"),f.default.createElement("input",{value:L,onChange:m=>_(m.target.value),placeholder:"https://www.xiaoyuzhoufm.com/podcast/\u2026"})),f.default.createElement("button",{className:"btn ghost",disabled:Ie,onClick:we},Ie?"\u52A0\u8F7D\u4E2D\u2026":"\u6D4F\u89C8")),Y?f.default.createElement("div",{className:"xyz-eps"},f.default.createElement("div",{className:"xyz-ep-title"},Y.title,f.default.createElement("span",{className:"xyz-hint"}," \xB7 ",Y.author)),Y.episodes.map(m=>f.default.createElement("div",{key:m.eid,className:`xyz-ep ${s===`xyz${m.eid}`?"is-current":""}`},f.default.createElement("div",{className:"xyz-ep-main"},f.default.createElement("div",{className:"xyz-ep-title"},m.title),f.default.createElement("div",{className:"xyz-ep-meta"},ps(m.pubDate)," \xB7 ",ds(m.duration),m.hasTranscript?f.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,m.hasTranslation?f.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),f.default.createElement("button",{className:"btn primary",disabled:v===`pplay:${m.eid}`,onClick:()=>Ze(m)},v===`pplay:${m.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E")))):null),u?f.default.createElement("p",{className:"xyz-error"},u):null)):f.default.createElement("div",{className:"xyz-panel"},f.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u8BFB\u53D6\u5C0F\u5B87\u5B99\u767B\u5F55\u72B6\u6001\u2026"))}var W=ut(require("react"),1);var Qa="/podwave/api";async function Ei(r){let s=await fetch(r),n=await s.json().catch(()=>({}));if(!s.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 ${s.status}`);return n}function on({items:r=[],onRefresh:s,onFlash:n}){let[p,u]=(0,W.useState)(""),[g,v]=(0,W.useState)(null),[y,h]=(0,W.useState)(!1),[C,$]=(0,W.useState)(!1),T=(0,W.useCallback)(async k=>{u(k),h(!0);try{let O=await Ei(`${Qa}/live/history/${encodeURIComponent(k)}`);v(O.item||null)}catch(O){n?.(O.message||"\u8BFB\u53D6\u5931\u8D25"),v(null)}finally{h(!1)}},[n]);(0,W.useEffect)(()=>{p&&!r.some(k=>k.id===p)&&(u(""),v(null))},[r,p]);let P=async k=>{if(await it({title:"\u5220\u9664\u8BB0\u5F55",message:"\u5220\u9664\u8FD9\u6761\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55\uFF1F\u4F1A\u540C\u65F6\u5220\u9664\u5BF9\u5E94\u7684 JSON / SRT / MD \u6587\u4EF6\u3002",confirmLabel:"\u5220\u9664"}))try{if(!(await fetch(`${Qa}/live/history/${encodeURIComponent(k)}`,{method:"DELETE"})).ok)throw new Error("\u5220\u9664\u5931\u8D25");p===k&&(u(""),v(null)),await s?.(),n?.("\u5DF2\u5220\u9664\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55")}catch(O){n?.(O.message||"\u5220\u9664\u5931\u8D25")}},D=async()=>{if(!g?.lines?.length)return;let k=g.target||"zh",O=g.lines.map(U=>{let q=et(U.start),R=U.translations?.[k]||U.translations?.zh||U.translations?.en||"";return R?`${q} ${U.text}
${" ".repeat(q.length+1)}${R}`:`${q} ${U.text}`}).join(`
`);try{await navigator.clipboard.writeText(O),$(!0),setTimeout(()=>$(!1),1600)}catch{n?.("\u590D\u5236\u5931\u8D25")}};if(g){let k=g.target||"zh";return W.default.createElement("section",{className:"live-history-detail"},W.default.createElement("div",{className:"detail-top"},W.default.createElement("button",{className:"back-link",onClick:()=>{u(""),v(null)}},"\u2190 \u8FD4\u56DE\u5B9E\u65F6\u8BB0\u5F55"),W.default.createElement("div",{className:"live-history-actions"},W.default.createElement("a",{className:"btn ghost",href:`${Qa}/live/history/${encodeURIComponent(g.id)}/export?format=srt`},"\u5BFC\u51FA .srt"),W.default.createElement("a",{className:"btn ghost",href:`${Qa}/live/history/${encodeURIComponent(g.id)}/export?format=md`},"\u5BFC\u51FA .md"),W.default.createElement("button",{className:"btn ghost",onClick:D},C?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"),W.default.createElement("button",{className:"btn ghost danger",onClick:()=>P(g.id)},"\u5220\u9664"))),W.default.createElement("h2",{className:"live-history-title"},g.title),W.default.createElement("p",{className:"live-history-sub"},"\u5171 ",g.lines?.length||0," \u53E5 \xB7 ",$a(g.createdAt)),W.default.createElement("div",{className:"live-history-lines"},(g.lines||[]).map(O=>{let U=O.translations?.[k]||O.translations?.zh||O.translations?.en||"";return W.default.createElement("div",{key:O.id,className:"live-history-line"},W.default.createElement("span",{className:"seg-time"},et(O.start)),W.default.createElement("span",{className:"seg-text"},O.text,U?W.default.createElement("span",{className:"seg-trans"},U):null))})))}return W.default.createElement("section",{className:"live-history-panel"},y?W.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u8BB0\u5F55\u2026"):null,!y&&r.length===0?W.default.createElement("div",{className:"empty"},W.default.createElement("p",null,"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55"),W.default.createElement("p",{className:"empty-hint"},"\u70B9\u53F3\u4E0A\u89D2\u300C\u5B9E\u65F6\u5B57\u5E55\u300D\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF1B\u5F00\u542F\u300C\u505C\u6B62\u65F6\u81EA\u52A8\u4FDD\u5B58\u300D\u540E\uFF0C\u6BCF\u6B21\u7ED3\u675F\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\uFF0C\u65B9\u4FBF\u56DE\u770B\u548C\u5BFC\u51FA\u3002")):null,!y&&r.length>0?W.default.createElement("div",{className:"live-history-list"},r.map(k=>W.default.createElement("div",{key:k.id,className:"live-history-card",role:"button",tabIndex:0,onClick:()=>T(k.id),onKeyDown:O=>{(O.key==="Enter"||O.key===" ")&&(O.preventDefault(),T(k.id))}},W.default.createElement("div",{className:"live-history-card-main"},W.default.createElement("div",{className:"live-history-card-title"},k.title),W.default.createElement("div",{className:"live-history-card-meta"},$a(k.createdAt)," \xB7 ",k.lines," \u53E5",k.durationSec?` \xB7 ${Ga(k.durationSec)}`:""),k.preview?W.default.createElement("div",{className:"live-history-card-preview"},k.preview):null),W.default.createElement("div",{className:"live-history-card-ops",onClick:O=>O.stopPropagation()},W.default.createElement("a",{className:"mini-link",href:`${Qa}/live/history/${encodeURIComponent(k.id)}/export?format=md`},"\u5BFC\u51FA MD"),W.default.createElement("button",{className:"mini-link",onClick:()=>P(k.id)},"\u5220\u9664"))))):null)}var qo=require("react"),Dr="podwave:themeMode",Tr=new Set(["system","light","dark"]);function gs(r){return Tr.has(r)?r:"system"}function cs(){try{let r=window.localStorage?.getItem(Dr);return r?gs(r):"system"}catch{return"system"}}function an(r){try{if(!window.localStorage)return;r==="system"?window.localStorage.removeItem(Dr):window.localStorage.setItem(Dr,r)}catch{}}function Pi(r){let s=String(r||"").match(/rgba?\(([^)]+)\)/);if(!s)return null;let n=s[1].split(",").map(u=>Number.parseFloat(u));if(n.length<3||n.length>3&&n[3]===0)return null;let p=u=>{let g=u/255;return g<=.03928?g/12.92:((g+.055)/1.055)**2.4};return .2126*p(n[0])+.7152*p(n[1])+.0722*p(n[2])}function Li(){if(typeof document>"u")return null;for(let r of[document.body,document.documentElement]){if(!r)continue;let s=getComputedStyle(r).backgroundColor,n=Pi(s);if(n!==null)return n}return null}function us(){if(typeof document>"u")return"dark";let r=Li();if(r!==null)return r>.5?"light":"dark";let s=[document.documentElement.className,document.documentElement.dataset.theme,document.body?.className].filter(Boolean).join(" ").toLowerCase();return/\blight\b/.test(s)?"light":/\bdark\b/.test(s)?"dark":window.matchMedia?.("(prefers-color-scheme: light)")?.matches?"light":"dark"}function Ii(r,{persistRemote:s=!0}={}){let n=gs(r);return an(n),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:theme-mode",{detail:{mode:n}})),s&&typeof fetch=="function"&&fetch("/podwave/api/ui-settings",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({themeMode:n})}).then(p=>p.ok?p.json():null).then(p=>{p&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:p}))}).catch(()=>{}),n}function Ra(){let[r,s]=(0,qo.useState)(us),[n,p]=(0,qo.useState)(cs);(0,qo.useEffect)(()=>{let v=()=>s(us());v();let y=new MutationObserver(v);y.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.body&&y.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]});let h=window.matchMedia?.("(prefers-color-scheme: light)"),C=window.matchMedia?.("(prefers-color-scheme: dark)");h?.addEventListener?.("change",v),C?.addEventListener?.("change",v);let $=k=>{let O=k?.detail?.mode;Tr.has(O)&&p(O)},T=k=>{let O=k?.detail?.themeMode;Tr.has(O)&&(an(O),p(O))},P=k=>{k.key===Dr&&p(cs())};window.addEventListener("podwave:theme-mode",$),window.addEventListener("podwave:ui-settings",T),window.addEventListener("storage",P);let D=!1;return fetch("/podwave/api/ui-settings").then(k=>k.ok?k.json():null).then(k=>{D||!k||Tr.has(k.themeMode)&&(an(k.themeMode),p(k.themeMode))}).catch(()=>{}),()=>{D=!0,y.disconnect(),h?.removeEventListener?.("change",v),C?.removeEventListener?.("change",v),window.removeEventListener("podwave:theme-mode",$),window.removeEventListener("podwave:ui-settings",T),window.removeEventListener("storage",P)}},[]);let u=(0,qo.useCallback)(v=>{let y=Ii(v);p(y)},[]);return{theme:n==="system"?r:n,mode:n,systemTheme:r,setMode:u}}function vs(){return Ra().theme}function er(r){return String(r||"").replace(/\\/g,"/").replace(/^\/+|\/+$/g,"")}function fs(r,s){let n=er(s),p=n?`${n}/`:"",u=new Map;for(let g of r){let v=er(g?.rel);if(!v||p&&!v.startsWith(p))continue;let h=v.slice(p.length).split("/")[0];if(!h)continue;let C=p?`${p}${h}`:h,$=u.get(C)||{rel:C,name:h,count:0};$.count+=1,u.set(C,$)}return[...u.values()].sort((g,v)=>g.name.localeCompare(v.name,"zh-Hans-CN"))}function ms(r,s){let n=[{rel:"",label:r}],p=er(s);if(!p)return n;let u="";for(let g of p.split("/").filter(Boolean))u=u?`${u}/${g}`:g,n.push({rel:u,label:g});return n}function hs(r,s){let n=er(s);if(!n)return[...r];let p=`${n}/`;return r.filter(u=>{let g=er(u?.rel);return g===n||g.startsWith(p)})}var Sa=[{id:"coral",label:"\u6731\u7EA2"},{id:"amber",label:"\u7425\u73C0"},{id:"emerald",label:"\u7FE0\u7EFF"},{id:"teal",label:"\u9752\u84DD"},{id:"blue",label:"\u94B4\u84DD"},{id:"purple",label:"\u7D2B\u7F57\u5170"},{id:"pink",label:"\u73AB\u7C89"},{id:"slate",label:"\u77F3\u677F\u7070"}];function bs(r=[],s=[],n={}){let p=new Set(s.map(v=>v.id)),u=new Map(s.map(v=>[v.id,[]])),g=[];for(let v of r){let y=n?.[v];y&&p.has(y)?u.get(y).push(v):g.push(v)}return{groups:s.map(v=>({tag:v,folders:u.get(v.id)||[]})),ungrouped:g}}function ws(r=[],s={},{folder:n,targetFolder:p="",position:u="after",targetTagId:g}={}){let v=s?.[n]||"";if(!n||!r.includes(n))return{folders:[...r],folderTagMap:{...s},tagId:v,changed:!1};let y=[...r],h=v;if(p){if(p===n||!r.includes(p))return{folders:[...r],folderTagMap:{...s},tagId:v,changed:!1};h=s?.[p]||"";let P=r.filter(O=>O!==n),D=P.indexOf(p),k=u==="before"?D:D+1;P.splice(k,0,n),y=P}else if(g!==void 0){if(h=String(g||""),h===v)return{folders:[...r],folderTagMap:{...s},tagId:v,changed:!1};let P=r.filter(O=>O!==n),D=-1;for(let O=0;O<P.length;O+=1)(s?.[P[O]]||"")===h&&(D=O);let k=D>=0?D+1:P.length;P.splice(k,0,n),y=P}else return{folders:[...r],folderTagMap:{...s},tagId:v,changed:!1};let C={...s};h?C[n]=h:delete C[n];let T=y.length!==r.length||y.some((P,D)=>P!==r[D])||h!==v;return{folders:y,folderTagMap:C,tagId:h,changed:T}}var rn=[{id:"none",label:"\u5E73\u94FA\u5217\u8868"},{id:"tag",label:"\u6309\u6807\u7B7E\u6392\u5E03"},{id:"folder",label:"\u6309\u6587\u4EF6\u5939\u6392\u5E03"},{id:"transcript",label:"\u6309\u542C\u5199\u72B6\u6001\u6392\u5E03"}];function xs(r=[],s="",n=[],p={}){if(!s)return r;let u=new Set(n.map(g=>g.id));return s==="__ungrouped__"?r.filter(g=>!g?.root||!u.has(p?.[g.root])):u.has(s)?r.filter(g=>g?.root&&p?.[g.root]===s):[]}function ys(r=[],{groupBy:s="none",folders:n=[],folderTags:p=[],folderTagMap:u={},folderNames:g={},fallbackFolderLabel:v=y=>y}={}){if(s==="none"||!r.length)return[{key:"all",label:"",color:"",kind:"none",items:r}];if(s==="tag"){let y=new Set(p.map(T=>T.id)),h=new Map(p.map(T=>[T.id,[]])),C=[];for(let T of r){let P=T?.root?u?.[T.root]:"";P&&y.has(P)?h.get(P).push(T):C.push(T)}let $=[];for(let T of p){let P=h.get(T.id)||[];P.length&&$.push({key:`tag:${T.id}`,label:T.name,color:T.color,kind:"tag",items:P})}return C.length&&$.push({key:"tag:__ungrouped__",label:"\u672A\u5206\u7C7B",color:"",kind:"tag",items:C}),$}if(s==="folder"){let y=new Map;for(let $ of r){let T=$?.root||"__other__",P=y.get(T)||[];P.push($),y.set(T,P)}let h=[],C=new Set;for(let $ of n){let T=y.get($);T?.length&&(C.add($),h.push({key:`folder:${$}`,label:g?.[$]||v($),color:"",kind:"folder",items:T}))}for(let[$,T]of y.entries())C.has($)||!T.length||h.push({key:`folder:${$}`,label:$==="__other__"?"\u5176\u4ED6\u6765\u6E90":g?.[$]||v($),color:"",kind:"folder",items:T});return h}if(s==="transcript"){let y=[],h=[],C=[];for(let T of r)T?.hasTranscript&&!T?.partialTranscript&&T?.hasTranslation?y.push(T):T?.hasTranscript&&!T?.partialTranscript?h.push(T):C.push(T);let $=[];return y.length&&$.push({key:"tx:bilingual",label:"\u53CC\u8BED\u5B57\u5E55",color:"teal",kind:"transcript",items:y}),h.length&&$.push({key:"tx:transcribed",label:"\u4EC5\u6709\u5B57\u5E55",color:"emerald",kind:"transcript",items:h}),C.length&&$.push({key:"tx:pending",label:"\u672A\u542C\u5199",color:"slate",kind:"transcript",items:C}),$}return[{key:"all",label:"",color:"",kind:"none",items:r}]}function ks(r){if(r.type==="download")return r.status==="done"?"\u5DF2\u4E0B\u8F7D":r.status==="error"||r.status==="interrupted"?r.error||"\u4E0B\u8F7D\u5931\u8D25":`\u4E0B\u8F7D\u4E2D${r.progress?` ${r.progress}%`:""}`;let s=r.progress?.percent,n=r.chunks?.total?` \xB7 ${r.chunks.done}/${r.chunks.total} \u5757`:"";return r.status==="done"?`\u5B8C\u6210${r.lineCount?` \xB7 ${r.lineCount} \u884C`:""}${r.language?` \xB7 ${r.language}`:""}`:r.status==="error"||r.status==="interrupted"?r.error||"\u5931\u8D25":r.status==="cancelled"?r.error||"\u5DF2\u53D6\u6D88":r.status==="queued"?"\u6392\u961F\u4E2D":`${r.stage==="translating"?"\u7FFB\u8BD1\u4E2D":r.stage==="diarizing"?"\u8BC6\u522B\u8BF4\u8BDD\u4EBA":r.stage==="merging"?"\u5408\u5E76\u5B57\u5E55":r.stage==="preparing"?"\u51C6\u5907\u97F3\u9891":r.stage==="cancelling"?"\u6B63\u5728\u53D6\u6D88":"\u8F6C\u5199\u4E2D"}${s!=null?` ${s}%`:""}${n}`}var I="/podwave/api",Jo="application/x-podwave-folder",Ai=[.5,.75,1,1.25,1.5,1.75,2],Ns=t.default.memo(function({visible:s,progress:n,currentId:p,playing:u,batchMode:g,selected:v,onOpenEpisode:y,onToggleSelected:h,onToggleFavorite:C}){return t.default.createElement("div",{className:"episode-list"},s.map(($,T)=>{let P=n[$.id],D=P&&$.duration?P.position/$.duration:0,k=D>=.97,O=Math.min(100,Math.max(0,D*100)),U=p===$.id;return t.default.createElement("button",{key:$.id,className:`row ${U?"is-current":""} ${k?"is-finished":""} ${g&&v.includes($.id)?"is-selected":""}`,onClick:()=>g?h($.id):y($,!0)},t.default.createElement("span",{className:"col-index row-index"},g?v.includes($.id)?t.default.createElement("span",{className:"row-check"},t.default.createElement(G,{name:"check",size:14})):null:U&&u?t.default.createElement("span",{className:"playing-bars"},t.default.createElement("i",null),t.default.createElement("i",null),t.default.createElement("i",null)):T+1),t.default.createElement("span",{className:"row-main"},t.default.createElement(za,{item:$,size:40}),t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},$.title),t.default.createElement("span",{className:"row-meta"},t.default.createElement("span",{className:"row-meta-text"},$.artist,$.album?` \xB7 ${$.album}`:""," \xB7 ",$a($.mtime)),$.hasTranscript?t.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,$.hasTranslation?t.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null))),t.default.createElement("span",{className:"col-duration row-duration"},Ga($.duration)),t.default.createElement("span",{className:`row-star ${$.favorite?"is-on":""}`,role:"button",title:$.favorite?"\u53D6\u6D88\u6536\u85CF":"\u6536\u85CF",onClick:q=>{q.stopPropagation(),C($)}},"\u2605"),t.default.createElement("span",{className:"col-progress row-progress"},k?t.default.createElement("span",{className:"finished-mark"},t.default.createElement(G,{name:"check",size:14})," \u5DF2\u64AD\u5B8C"):O>0?t.default.createElement("span",{className:"mini-track"},t.default.createElement("span",{style:{width:`${O}%`}})):null))}))});async function Ce(r){let s=await fetch(r);if(!s.ok){let n=await s.json().catch(()=>({}));throw new Error(n.error||s.statusText)}return s.json()}async function Q(r,s,n){let p=await fetch(r,{method:s,headers:n?{"Content-Type":"application/json"}:void 0,body:n?JSON.stringify(n):void 0});if(!p.ok){let u=await p.json().catch(()=>({}));throw new Error(u.error||p.statusText)}return p.json()}async function Oi(r,s=1200){let n=await createImageBitmap(r),p=Math.min(1,s/Math.max(n.width,n.height)),u=Math.max(1,Math.round(n.width*p)),g=Math.max(1,Math.round(n.height*p)),v=document.createElement("canvas");v.width=u,v.height=g;let y=v.getContext("2d");y.fillStyle="#16161a",y.fillRect(0,0,u,g),y.drawImage(n,0,0,u,g),typeof n.close=="function"&&n.close();let h=await new Promise(C=>v.toBlob(C,"image/jpeg",.9));if(!h)throw new Error("\u8FD9\u5F20\u56FE\u8BFB\u4E0D\u51FA\u6765\uFF0C\u6362\u4E00\u5F20\u8BD5\u8BD5");return h}function nn(){let{mode:r,setMode:s}=Ra(),[n,p]=(0,t.useState)([]),[u,g]=(0,t.useState)([]),[v,y]=(0,t.useState)({}),[h,C]=(0,t.useState)(""),[$,T]=(0,t.useState)(""),P=(0,t.useRef)(!1),[D,k]=(0,t.useState)(!1),O=(0,t.useRef)(null),[U,q]=(0,t.useState)([]),[R,V]=(0,t.useState)({}),[Pe,Me]=(0,t.useState)({}),[Fe,Le]=(0,t.useState)(!1),[je,ce]=(0,t.useState)(""),[be,ze]=(0,t.useState)("coral"),[Te,Ve]=(0,t.useState)(""),[te,le]=(0,t.useState)(""),L=(0,t.useRef)(!1),[_,Y]=(0,t.useState)(""),[ke,Ie]=(0,t.useState)(""),oe=(0,t.useRef)(""),[re,Ge]=(0,t.useState)(null),[ue,Dt]=(0,t.useState)({}),[Ue,ge]=(0,t.useState)({running:!1}),[Ae,x]=(0,t.useState)({rate:1,volume:.9,lastEpisodeId:null}),[ee,ve]=(0,t.useState)(!1),[Ye,at]=(0,t.useState)(!1),[Ke,We]=(0,t.useState)(0),[Ne,B]=(0,t.useState)(0),[ae,we]=(0,t.useState)(0),[Ze,m]=(0,t.useState)(!1),[j,Et]=(0,t.useState)(""),[Xo,Go]=(0,t.useState)([]),[ho,or]=(0,t.useState)("recent"),[tt,bo]=(0,t.useState)("all"),[J,vt]=(0,t.useState)(""),[ar,Yt]=(0,t.useState)(""),[Pt,Yo]=(0,t.useState)("all"),[ft,Zt]=(0,t.useState)(""),[jt,Zo]=(0,t.useState)(()=>{try{let e=window.localStorage.getItem("podwave:groupBy");return rn.some(a=>a.id===e)?e:"none"}catch{return"none"}}),[wo,Qe]=(0,t.useState)({}),[qe,lt]=(0,t.useState)(null),[Z,xo]=(0,t.useState)(null),[Ut,Qo]=(0,t.useState)(!1),[xt,Lt]=(0,t.useState)(0),[rt,yo]=(0,t.useState)(0),[Qt,nt]=(0,t.useState)(!0),[Rt,ko]=(0,t.useState)(!1),[Ro,Oe]=(0,t.useState)(""),[ea,ta]=(0,t.useState)(""),[ne,It]=(0,t.useState)(null),[_e,No]=(0,t.useState)("none"),[rr,oa]=(0,t.useState)(null),[yt,Ma]=(0,t.useState)(null),Ta=(0,t.useRef)(new Set),[$o,Da]=(0,t.useState)(15),[se,aa]=(0,t.useState)({width:null,height:null}),[Ea,ra]=(0,t.useState)(null),Pa=(0,t.useRef)(null),[nr,zo]=(0,t.useState)(!1),[La,eo]=(0,t.useState)(0),[sr,kt]=(0,t.useState)(""),[At,Nt]=(0,t.useState)(!1),[na,sa]=(0,t.useState)(!0),[ia,Co]=(0,t.useState)(null),[xe,la]=(0,t.useState)("zh"),[da,ir]=(0,t.useState)(!0),[X,$t]=(0,t.useState)({status:"none"}),[fe,Ia]=(0,t.useState)([]),[pa,Aa]=(0,t.useState)(""),[lr,to]=(0,t.useState)(!1),[_t,So]=(0,t.useState)(!1),[dt,ca]=(0,t.useState)(null),[oo,Ht]=(0,t.useState)(!1),[zt,ao]=(0,t.useState)([]),[ua,ga]=(0,t.useState)(!1),[st,ro]=(0,t.useState)([]),[no,Mo]=(0,t.useState)(null),[va,To]=(0,t.useState)(""),[dr,Oa]=(0,t.useState)([]),[me,Ct]=(0,t.useState)("idle"),[Ba,mt]=(0,t.useState)([]),[pr,Vt]=(0,t.useState)(""),[cr,Do]=(0,t.useState)(""),[Fa,so]=(0,t.useState)(0),[ja,fa]=(0,t.useState)(0),[Er,ur]=(0,t.useState)(0),[Ua,Kt]=(0,t.useState)(""),[io,Wt]=(0,t.useState)(!1),[qt,Eo]=(0,t.useState)(!1),[Po,l]=(0,t.useState)(null),[d,N]=(0,t.useState)(!0),[he,ot]=(0,t.useState)(!1),[Lo,ma]=(0,t.useState)(.78),[Pr,gr]=(0,t.useState)(18),[Re,_a]=(0,t.useState)(780),[Ha,Io]=(0,t.useState)("bilingual"),De=(0,t.useRef)(null),Ao=(0,t.useRef)(""),ln=(0,t.useRef)(null),ie=(0,t.useRef)(null),dn=(0,t.useRef)(null),St=(0,t.useRef)(0),ha=(0,t.useRef)(Ae),Oo=(0,t.useRef)(0),pn=(0,t.useRef)(0),cn=(0,t.useRef)(0),un=(0,t.useRef)(0),Cs=(0,t.useRef)(!1),Lr=(0,t.useRef)(!1),ba=(0,t.useRef)(null),lo=(0,t.useRef)([]),vr=(0,t.useRef)(!1),Jt=(0,t.useRef)(""),He=(0,t.useRef)([]),Ir=(0,t.useRef)(0),Va=(0,t.useRef)(0),po=(0,t.useRef)(0),gn=(0,t.useRef)(!0),vn=(0,t.useRef)(0),fn=(0,t.useRef)(xe),mn=(0,t.useRef)(da);(0,t.useEffect)(()=>{at(!1),qe&&sa(!0)},[qe]),(0,t.useEffect)(()=>{ha.current=Ae},[Ae]),(0,t.useEffect)(()=>{ie.current=Z},[Z]),(0,t.useEffect)(()=>{dn.current=ne},[ne]),(0,t.useEffect)(()=>{St.current=rt},[rt]),(0,t.useEffect)(()=>{fn.current=xe},[xe]),(0,t.useEffect)(()=>{mn.current=da},[da]);let co=(0,t.useCallback)(async()=>{try{let e=await Ce(`${I}/live/history`);Ia(Array.isArray(e?.items)?e.items:[])}catch{}},[]);(0,t.useEffect)(()=>{co()},[co]),(0,t.useEffect)(()=>{let e=!1;return Ce(`${I}/transcribe/settings`).then(a=>{e||Ma(a||null)}).catch(()=>{}),()=>{e=!0}},[]),(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let a=await Ce(`${I}/ui-settings`);!e&&a&&(to(!!a.sidebarCollapsed),Number.isFinite(Number(a.subtitleSize))&&Da(Number(a.subtitleSize)),aa({width:Number.isFinite(Number(a.transcriptW))&&a.transcriptW!==null?Number(a.transcriptW):null,height:Number.isFinite(Number(a.transcriptH))&&a.transcriptH!==null?Number(a.transcriptH):null}),Number.isFinite(Number(a.episodeLeftW))&&a.episodeLeftW!==null&&ra(Number(a.episodeLeftW)),typeof a.autoShowTranslation=="boolean"&&ir(a.autoShowTranslation),(a.translateTarget===""||a.translateTarget==="zh"||a.translateTarget==="en")&&la(a.translateTarget))}catch{}})(),()=>{e=!0}},[]);let uo=(0,t.useCallback)(e=>{fetch(`${I}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})},[]),hn=(0,t.useCallback)(e=>{let a=Math.max(12,Math.min(42,Math.round(Number(e)||15)));Da(a),uo({subtitleSize:a})},[uo]),bn=(0,t.useCallback)((e,a,i)=>{let c={width:e??null,height:a??null};aa(c),i&&uo({transcriptW:c.width,transcriptH:c.height})},[uo]),fr=(0,t.useRef)(null),wn=(0,t.useRef)(null),xn=e=>{let a=fr.current;return a?Math.round(Math.min(460,Math.max(140,a.width+(e.clientX-a.startX)))):null},Ss=e=>{if(e.button!==void 0&&e.button!==0)return;let a=wn.current;a&&(e.preventDefault(),fr.current={startX:e.clientX,width:a.getBoundingClientRect().width},e.currentTarget.setPointerCapture?.(e.pointerId))},Ms=e=>{let a=xn(e);a!=null&&ra(a)},yn=e=>{if(!fr.current)return;let a=xn(e);fr.current=null,e.currentTarget.releasePointerCapture?.(e.pointerId),a!=null&&(ra(a),uo({episodeLeftW:a}))},Ts=()=>{ra(null),uo({episodeLeftW:null})},Ds=()=>Pa.current?.click(),Es=async e=>{if(!(!e||!qe)){zo(!0);try{let a=await Oi(e),i=await fetch(`${I}/episodes/${encodeURIComponent(qe)}/cover`,{method:"POST",headers:{"content-type":"image/jpeg"},body:a});if(!i.ok){let c=await i.json().catch(()=>({}));throw new Error(c.error||"\u6362\u5C01\u9762\u5931\u8D25")}await Ee(),S("\u5C01\u9762\u5DF2\u66F4\u65B0")}catch(a){S(String(a.message||a))}finally{zo(!1)}}},Ps=async()=>{if(qe){zo(!0);try{let e=await fetch(`${I}/episodes/${encodeURIComponent(qe)}/cover`,{method:"DELETE"});if(!e.ok){let a=await e.json().catch(()=>({}));throw new Error(a.error||"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762\u5931\u8D25")}await Ee(),S("\u5DF2\u6062\u590D\u9ED8\u8BA4\u5C01\u9762")}catch(e){S(String(e.message||e))}finally{zo(!1)}}},kn=(0,t.useCallback)(()=>{to(e=>{let a=!e;return fetch(`${I}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({sidebarCollapsed:a})}).catch(()=>{}),a})},[]),S=(0,t.useCallback)(e=>{ta(e),window.clearTimeout(un.current),un.current=window.setTimeout(()=>ta(""),2600)},[]);(0,t.useEffect)(()=>{if(me!=="listening"&&me!=="asking")return;fa(Date.now());let e=window.setInterval(()=>fa(Date.now()),1e3);return()=>window.clearInterval(e)},[me]),(0,t.useEffect)(()=>{if(me!=="listening")return;let e=window.setInterval(()=>ur(Ir.current),200);return()=>window.clearInterval(e)},[me]),(0,t.useEffect)(()=>{if(me!=="listening"||qt)return;let e=window.setInterval(()=>{let a=Date.now()-(Va.current||0);a>6e3&&He.current.length===0?Kt("\u6CA1\u6536\u5230\u58F0\u97F3\u3002\u7CFB\u7EDF\u8F93\u51FA\u8981\u9009\u300C\u591A\u8F93\u51FA\u8BBE\u5907\u300D\uFF08\u626C\u58F0\u5668 + BlackHole 2ch\uFF09\uFF0C\u53EA\u9009\u626C\u58F0\u5668\u7684\u8BDD\u63D2\u4EF6\u542C\u4E0D\u5230"):a<1500&&Kt("")},1200);return()=>window.clearInterval(e)},[me,qt]);let Xt=(0,t.useCallback)(e=>{fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"update",payload:e})}).catch(()=>{})},[]),Nn=(0,t.useCallback)(async()=>{if(!vr.current){vr.current=!0;try{for(;lo.current.length;){let e=lo.current.shift(),a=Jt.current;if(!a)break;try{let i=await fetch(`${I}/live/segment?session=${encodeURIComponent(a)}&start=${e.start}&end=${e.end}`,{method:"POST",headers:{"content-type":"audio/wav"},body:e.wav}),c=await i.json().catch(()=>({}));if(!i.ok)throw new Error(c.error||i.statusText);if(c.lines?.length){He.current=[...He.current,...c.lines],mt(He.current);let E=He.current,b=E[E.length-1],w=E[E.length-2];Xt({text:b?.text||"",translation:b?.translations?.zh||b?.translations?.en||"",previous:w?.text||"",previousTranslation:w?.translations?.zh||w?.translations?.en||"",status:"listening",hint:""})}Vt(c.lastError||"")}catch(i){Vt(i.message||String(i))}}}finally{vr.current=!1}}},[Xt]),qi=(0,t.useCallback)(e=>{Number.isFinite(Number(e.opacity))&&ma(Number(e.opacity)),Number.isFinite(Number(e.fontSize))&&gr(Number(e.fontSize)),Number.isFinite(Number(e.width))&&_a(Number(e.width)),Xt(e),window.clearTimeout(vn.current),vn.current=window.setTimeout(()=>{Q(`${I}/live/settings`,"PUT",e).catch(()=>{})},600)},[Xt]),Bo=(0,t.useCallback)(async e=>{Ct("saving");let a=Jt.current;Jt.current="",fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{});try{(await Q(`${I}/live/stop`,"POST",{session:a,save:!!e})).saved?(co(),S("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u5728\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u67E5\u770B")):S("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u7ED3\u675F")}catch(i){S(`\u7ED3\u675F\u5B9E\u65F6\u5B57\u5E55\u5931\u8D25\uFF1A${i.message||i}`)}finally{fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{}),Wt(!1),Eo(!1),ot(!1),po.current=0,lo.current=[],He.current=[],Ct("idle"),mt([]),Aa(""),Vt(""),Do(""),so(0)}},[S,co]),$n=(0,t.useCallback)(async()=>{if(qt){try{await Q(`${I}/live/tap`,"POST",{action:"stop",keep:!0})}catch{}try{let i=await Ce(`${I}/live/lines?since=${po.current}`);Array.isArray(i?.lines)&&i.lines.length&&(He.current=[...He.current,...i.lines],mt(He.current),po.current=He.current[He.current.length-1]?.id||po.current)}catch{}He.current.length?await Bo(d):await Bo(!1);return}let e=ba.current;ba.current=null,e&&await e.stop().catch(()=>{});let a=Date.now()+5e3;for(;(lo.current.length||vr.current)&&Date.now()<a;)await new Promise(i=>setTimeout(i,150));He.current.length&&!io?Ct("asking"):await Bo(He.current.length?d:!1)},[Bo,io,d,qt]);(0,t.useEffect)(()=>{if(!qt&&!io||me!=="listening")return;let e=!1,a=window.setInterval(async()=>{try{let i=await Ce(`${I}/live/lines?since=${po.current}`);if(e)return;if(qt){let c=!1,E=[...He.current];if(Array.isArray(i?.lines)&&i.lines.length){for(let b of i.lines)E.some(w=>w.id===b.id)||E.push(b);c=!0}if(Array.isArray(i?.recent)&&i.recent.length)for(let b of i.recent){let w=E.findIndex(F=>F.id===b.id);w>=0&&b.translations&&JSON.stringify(E[w].translations)!==JSON.stringify(b.translations)&&(E[w]={...E[w],translations:b.translations},c=!0)}c&&(He.current=E,mt(E),po.current=E[E.length-1]?.id||po.current),Aa(typeof i?.draft=="string"?i.draft:""),["original","bilingual","translation"].includes(i?.displayMode)&&Io(i.displayMode),Number.isFinite(Number(i?.level))&&(Ir.current=Number(i.level),Number(i.level)>.004&&(Va.current=Date.now())),typeof i?.hint=="string"&&i.hint!==Ua&&Kt(i.hint),i?.lastError&&Vt(String(i.lastError))}if(i?.alive===!1){let c=ba.current;ba.current=null,c&&c.stop().catch(()=>{}),Jt.current="",lo.current=[],po.current=0,He.current=[],mt([]),Aa(""),Wt(!1),Eo(!1),ot(!1),Ct("idle"),Do(""),so(0),Kt(""),co()}}catch{}},500);return()=>{e=!0,window.clearInterval(a)}},[qt,io,me,Ua,co]);let Ls=(0,t.useCallback)(e=>{["original","bilingual","translation"].includes(e)&&(Io(e),Xt({displayMode:e}),Q(`${I}/live/settings`,"PUT",{displayMode:e}).catch(()=>{}))},[Xt]),zn=(0,t.useCallback)(async(e={})=>{try{let a=Number.isFinite(Number(e.opacity))?Number(e.opacity):.78,i=Number.isFinite(Number(e.fontSize))?Number(e.fontSize):18,c=Number.isFinite(Number(e.width))?Number(e.width):780,E=Number.isFinite(Number(e.height))&&Number(e.height)>=88?Number(e.height):0,b=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";ma(a),gr(i),_a(c),Io(b);let w=await Q(`${I}/live/window`,"POST",{action:"open"});if(w?.ok)return Wt(!0),Xt({text:"",status:"listening",hint:"\u542C\u7740\u5462\uFF0C\u64AD\u653E\u58F0\u97F3\u5C31\u4F1A\u51FA\u5B57\u5E55",opacity:a,fontSize:i,width:c,height:E,displayMode:b,saveOnStop:gn.current}),!0;Wt(!1),w?.error&&S(`\u72EC\u7ACB\u5B57\u5E55\u7A97\u6CA1\u6253\u5F00\uFF0C\u5B57\u5E55\u663E\u793A\u5728\u5361\u7247\u91CC\uFF1A${w.error}`)}catch{Wt(!1)}return!1},[S,Xt]),Is=(0,t.useCallback)(async()=>{if(!(me==="starting"||me==="listening")){Vt(""),mt([]),He.current=[],Ct("starting");try{let e=await Ce(`${I}/live`);N(e.saveOnStop!==!1),gn.current=e.saveOnStop!==!1;let a=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";if(Io(a),!e.ready)throw new Error("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u7EBF\u4E0A\u8BED\u97F3\u8BC6\u522B\u901A\u9053\u3002\u8BF7\u5148\u5728 DSH \u767B\u5F55 DeepSeek \u8D26\u53F7\uFF0C\u6216\u5728\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u68C0\u67E5\u8F6C\u5199\u901A\u9053");let i=e.deviceId||"",c=e.deviceLabel||"";if(!i){let F=await is().catch(()=>[]),$e=en(F);$e&&(i=$e.deviceId,c=$e.label||"")}if(e.tap?.supported!==!1&&e.source!=="browser"){ot(!0);try{let F=await Q(`${I}/live/tap`,"POST",{target:e.target||"zh",displayMode:a,chunkMs:200});if(F?.ok){l(F),Eo(!0),Jt.current=F.session?.id||"",Do("\u7CFB\u7EDF\u97F3\u9891"),so(Date.now()),Ct("listening"),Va.current=Date.now(),await zn(e)||ot(!1);return}ot(!1),S(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${F?.error||"\u672A\u77E5\u539F\u56E0"}`)}catch(F){ot(!1),S(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${F.message||F}`)}}Eo(!1);let b=await Q(`${I}/live/start`,"POST",{target:e.target||"zh",displayMode:a});if(!b?.session?.id)throw new Error("\u5BBF\u4E3B\u6CA1\u7ED9\u51FA\u4F1A\u8BDD id");Jt.current=b.session.id;let w=await ls({deviceId:i,onLevel:F=>{Ir.current=F,F>.004&&(Va.current=Date.now())},onSegment:F=>{lo.current.length>8&&lo.current.shift(),lo.current.push(F),Nn()}});ba.current=w,Do(w.label||c||"\u7CFB\u7EDF\u58F0\u97F3"),so(Date.now()),Ct("listening"),Va.current=Date.now(),await zn(e),i&&(i!==e.deviceId||(w.label||c)!==e.deviceLabel)&&Q(`${I}/live/settings`,"PUT",{deviceId:i,deviceLabel:w.label||c}).catch(()=>{})}catch(e){Jt.current&&Q(`${I}/live/stop`,"POST",{session:Jt.current,save:!1}).catch(()=>{}),Jt.current="",ba.current=null,Ct("idle");let a=e.message||String(e);Vt(a),S(`\u5B9E\u65F6\u5B57\u5E55\u6CA1\u8D77\u6765\uFF1A${a}`)}}},[S,me,Nn,Xt,$o]),Ee=(0,t.useCallback)(async()=>{let e=await Ce(`${I}/episodes`);return p(e.items||[]),g(e.folders||[]),y(e.folderNames||{}),q(e.folderTags||[]),V(e.folderTagMap||{}),Dt(e.progress||{}),ge(e.scan||{running:!1}),e},[]);(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let a=await Ce(`${I}/health`).catch(()=>({}));a.mediaBase&&(Ao.current=a.mediaBase);let i=await Ce(`${I}/state`);if(e)return;x(i.settings),g(i.folders||[]),y(i.folderNames||{}),q(i.folderTags||[]),V(i.folderTagMap||{});let c=await Ce(`${I}/live/lines?since=0`).catch(()=>null);!e&&(c?.alive||c?.windowOpen||c?.running)&&(Eo(!!c?.running),Wt(!!c?.windowOpen),so(Date.now()),Ct("listening"));let E=await Ee();if(e)return;let b=i.settings?.lastEpisodeId,w=b?(E.items||[]).find(F=>F.id===b):null;if(w){xo(w),yo(w.duration||0);let F=E.progress?.[w.id]?.position||0;Oo.current=F>5?F:0,Lt(Oo.current);let $e=De.current;$e&&($e.src=Ao.current?`${Ao.current}/episodes/${w.id}/audio`:`${I}/episodes/${w.id}/audio`,$e.load(),$e.playbackRate=i.settings?.rate||1,$e.volume=i.settings?.volume??.9)}nt(!1),Cs.current=!0}catch(a){e||(Oe(a.message),nt(!1))}})(),()=>{e=!0}},[Ee]),(0,t.useEffect)(()=>{if(!Ue.running)return;let e=setInterval(()=>{Ee().catch(()=>{})},1500);return()=>clearInterval(e)},[Ue.running,Ee]),(0,t.useEffect)(()=>{let e=!1;if(It(null),oa(null),kt(""),eo(0),!Z?.id)return No("none"),()=>{e=!0};let a=Z.id;return(async()=>{try{let i=await Ce(`${I}/episodes/${a}/transcript`);if(e)return;if(No(i.status),ca(i.status==="queued"||i.status==="running"?i:null),i.status==="done"&&i.transcript){if(It(i.transcript),mn.current&&!fn.current){let c=Object.keys(i.transcript.providers||{}).filter(E=>E&&E!=="_provider")[0]||(i.transcript.lines?.some(E=>E.translations?.zh)?"zh":i.transcript.lines?.some(E=>E.translations?.en)?"en":"");c&&la(c)}}else i.status==="queued"||i.status==="running"?(eo(i.elapsedMs||0),i.transcript&&It(i.transcript)):i.status==="error"&&kt(i.error||"\u8F6C\u5199\u5931\u8D25");oa(a)}catch(i){e||(kt(i.message),oa(a))}})(),()=>{e=!0}},[Z?.id]),(0,t.useEffect)(()=>{Ce(`${I}/translate/settings`).then(Co).catch(()=>{})},[]),(0,t.useEffect)(()=>{let e=!1,a=Z?.id;return!a||!xe?($t({status:"none"}),()=>{e=!0}):((async()=>{try{let i=await Ce(`${I}/episodes/${a}/translate?target=${xe}`);e||$t(i)}catch{e||$t({status:"none"})}})(),()=>{e=!0})},[Z?.id,xe]),(0,t.useEffect)(()=>{if(_e!=="queued"&&_e!=="running")return;let e=!1,a=setInterval(async()=>{let i=ie.current?.id;if(i)try{let c=await Ce(`${I}/episodes/${i}/transcript`);if(e)return;No(c.status),ca(c.status==="queued"||c.status==="running"?c:null),eo(c.elapsedMs||0),(c.status==="queued"||c.status==="running")&&c.transcript?It(c.transcript):c.status==="done"&&c.transcript?(It(c.transcript),Nt(!0),Ee().catch(()=>{}),S("\u8F6C\u5199\u5B8C\u6210")):c.status==="error"&&kt(c.error||"\u8F6C\u5199\u5931\u8D25")}catch{}},2e3);return()=>{e=!0,clearInterval(a)}},[_e,S]),(0,t.useEffect)(()=>{if(X.status!=="running"&&X.status!=="queued")return;let e=!1,a=async c=>{let E=await Ce(`${I}/episodes/${c}/translate?target=${xe}`);if(!e){$t(E),E.status==="done"&&(Ee().catch(()=>{}),S("\u7FFB\u8BD1\u5B8C\u6210"));try{let b=await Ce(`${I}/episodes/${c}/transcript`);!e&&b.transcript&&It(b.transcript)}catch{}}},i=setInterval(()=>{let c=ie.current?.id;c&&a(c).catch(()=>{})},2e3);return()=>{e=!0,clearInterval(i)}},[X.status,xe,S]);let Ka=(0,t.useMemo)(()=>zt.filter(e=>e.status==="queued"||e.status==="running"),[zt]),Cn=Ka.length>0,Sn=(0,t.useCallback)(async()=>{let e=await Ce(`${I}/jobs`);return ao(e.items||[]),e.items||[]},[]);(0,t.useEffect)(()=>{let e=!1,a=async()=>{try{let c=await Ce(`${I}/jobs`);e||ao(c.items||[])}catch{}};a();let i=setInterval(a,oo||Cn?2500:2e4);return()=>{e=!0,clearInterval(i)}},[oo,Cn]),(0,t.useEffect)(()=>{let e=new Set(zt.filter(i=>i.type==="transcribe"&&i.status==="done").map(i=>`${i.key}:${i.finishedAt||""}`));if(O.current===null){O.current=e;return}let a=!1;for(let i of e)if(!O.current.has(i)){a=!0;break}O.current=e,a&&Ee().catch(()=>{})},[zt,Ee]);let Fo=(0,t.useCallback)((e,a,i,c=!1)=>{if(!e)return;let E=Date.now();!c&&E-cn.current<4e3||(cn.current=E,Q(`${I}/progress/${e}`,"PUT",{position:a,duration:i}).catch(()=>{}),Dt(b=>({...b,[e]:{position:a,duration:i,updatedAt:E}})))},[]),go=(0,t.useCallback)(e=>{x(a=>({...a,...e})),Q(`${I}/settings`,"PATCH",e).catch(()=>{})},[]);(0,t.useEffect)(()=>{if(!Ut||!Z||rr!==Z.id||yt?.realtime===!1||yt?.provider==="local"||_e==="done"||_e==="queued"||_e==="running"||ne&&!ne.partial)return;let e=Z.id;Ta.current.has(e)||(Ta.current.add(e),Q(`${I}/episodes/${e}/transcribe`,"POST",{realtime:!0}).then(a=>{a?.status==="queued"&&No("queued")}).catch(()=>{}))},[Ut,Z,rr,ne,_e,yt]);let Wa=(0,t.useCallback)(async()=>{let e=ie.current;if(!e)return;kt(""),Nt(!0);let a=dn.current,i=!!a&&!a.partial;if(i){let c=Array.isArray(a.lines)?a.lines.length:0,E=(yt?.provider||"api")==="api",b=[`\u91CD\u65B0\u8F6C\u5199\u8FD9\u4E00\u96C6\uFF1F\u73B0\u6709\u5B57\u5E55\uFF08${c} \u884C\uFF09\u4F1A\u88AB\u8986\u76D6\u3002`,"",E?"\u8D70\u4E91\u7AEF\u8F6C\u5199\uFF0C\u4F1A\u91CD\u65B0\u8BA1\u8D39\u4E00\u6B21\u3002":"\u8D70\u672C\u5730\u6A21\u578B\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u82B1\u94B1\uFF0C\u4F46\u4F1A\u5360 CPU/GPU\u3002"].join(`
`);if(!await it({title:"\u91CD\u65B0\u8F6C\u5199",message:b,confirmLabel:"\u91CD\u65B0\u8F6C\u5199"}))return}try{let c=await Q(`${I}/episodes/${e.id}/transcribe`,"POST",i?{force:!0}:{});No(c.status||"queued"),i&&S("\u91CD\u65B0\u8F6C\u5199\u5DF2\u5F00\u59CB")}catch(c){kt(c.message)}},[S,yt]),As=(0,t.useCallback)(()=>{if(qe){sa(e=>!e);return}if(At){Nt(!1);return}if(ne||_e==="queued"||_e==="running"){Nt(!0);return}Wa()},[qe,At,ne,_e,Wa]),Ar=(0,t.useCallback)(async()=>{if(ie.current)try{await Q(`${I}/episodes/${ie.current.id}/transcribe/cancel`,"POST",{}),S("\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026")}catch(e){kt(e.message)}},[S]),Or=(0,t.useCallback)(async(e,a)=>{try{if(a==="cancel"){let c=await Q(`${I}/episodes/${e.episodeId}/transcribe/cancel`,"POST",{});c?.status==="none"?S("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):S(c?.status==="cancelling"?"\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026":"\u5DF2\u53D6\u6D88\u8F6C\u5199")}else a==="retry"?await Q(`${I}/episodes/${e.episodeId}/transcribe`,"POST",{resume:!0,...typeof e.translate=="boolean"?{translate:e.translate}:{},...e.translateTarget?{target:e.translateTarget}:{}}):a==="clear"&&await Q(`${I}/jobs`,"DELETE",{key:e.key})}catch(c){S(`\u64CD\u4F5C\u5931\u8D25\uFF1A${c.message}`)}let i=await Ce(`${I}/jobs`).catch(()=>({items:[]}));ao(i.items||[])},[S]),Ot=(0,t.useCallback)(async(e,{force:a=!1,translate:i,target:c="",openJobs:E=!1}={})=>{let b=[...new Set(e)];if(!b.length)return null;try{let w={ids:b,...a?{force:!0}:{},...typeof i=="boolean"?{translate:i}:{},...c?{target:c}:{}},F=await Q(`${I}/transcribe/batch`,"POST",w);if(await Sn().catch(()=>{}),F.queued>0&&E&&Ht(!0),F.queued===0&&F.errors?.length){let $e=F.errors[0]?.error||"\u8F6C\u5199\u542F\u52A8\u5931\u8D25";Oe($e),S($e)}else S(`\u5DF2\u6392\u961F ${F.queued} \u96C6${F.skipped?`\uFF0C\u8DF3\u8FC7 ${F.skipped} \u96C6`:""}${F.errors?.length?`\uFF0C\u5931\u8D25 ${F.errors.length} \u96C6`:""}`);return ro([]),ga(!1),F}catch(w){return S(w.message),null}},[S,Sn]),Mn=(0,t.useCallback)(e=>{ro(a=>a.includes(e)?a.filter(i=>i!==e):[...a,e])},[]),vo=(0,t.useCallback)(async(e,a,i)=>{try{let c=await Q(`${I}${e}`,a,i||{});return c?.transcript&&It(c.transcript),c}catch(c){return S(c.message),null}},[S]),Tn=(0,t.useCallback)(e=>{Mo(e.id),To(e.text),Oa([])},[]),Dn=(0,t.useCallback)(async e=>{if(!ne)return;await vo(`/episodes/${ne.id}/transcript/lines/${e??no}`,"PUT",{text:va})&&(Mo(null),S("\u8FD9\u4E00\u884C\u5DF2\u4FDD\u5B58"))},[ne,no,va,vo,S]),En=(0,t.useCallback)(async(e,a)=>{if(!ne)return;await vo(`/episodes/${ne.id}/transcript/lines/${e??no}/split`,"POST",{offset:a})&&(Mo(null),S("\u5DF2\u62C6\u6210\u4E24\u884C"))},[ne,no,vo,S]),Pn=(0,t.useCallback)(async e=>{if(!ne)return;await vo(`/episodes/${ne.id}/transcript/lines/${e}/merge`,"POST",{})&&S("\u5DF2\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76")},[ne,vo,S]),Ln=(0,t.useCallback)(async()=>{if(!ne)return;let e=await vo(`/episodes/${ne.id}/transcript/resegment`,"POST",{});e&&(e.cleared?($t({status:"none",missing:e.after}),S(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C\uFF0C\u65E7\u8BD1\u6587\u5DF2\u5907\u4EFD\uFF0C\u9700\u8981\u91CD\u65B0\u7FFB\u8BD1`)):S(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C`))},[ne,vo,S]),In=(0,t.useCallback)(async()=>{if(ne)try{let e=await Ce(`${I}/episodes/${ne.id}/transcript/validate`);Oa(e.issues||[]),S(e.ok?"\u5B57\u5E55\u6821\u9A8C\u901A\u8FC7":`\u53D1\u73B0 ${(e.issues||[]).length} \u4E2A\u95EE\u9898`)}catch(e){S(e.message)}},[ne,S]),mr=(0,t.useCallback)(async()=>{let e=ie.current?.id;if(!e)return;let a=await Ce(`${I}/episodes/${e}/transcript`);a.transcript&&It(a.transcript)},[]),hr=(0,t.useCallback)(async(e=!1)=>{let a=ie.current?.id,i=xe;if(!(!a||!i)&&!(!e&&(X.status==="running"||X.status==="queued"))){$t({status:"running"});try{let c=await Q(`${I}/episodes/${a}/translate`,"POST",{target:i,force:e});$t(c),c.skipped?S(c.reason||"\u8FD9\u4E00\u96C6\u4E0D\u9700\u8981\u7FFB\u8BD1"):c.status==="done"&&(await mr(),S(e?"\u91CD\u65B0\u7FFB\u8BD1\u5B8C\u6210":"\u7FFB\u8BD1\u5B8C\u6210"))}catch(c){$t(E=>({...E,status:"error",error:c.message}))}}},[xe,X.status,mr,S]),An=(0,t.useCallback)(()=>hr(!1),[hr]),On=(0,t.useCallback)(async()=>{await it({title:"\u91CD\u65B0\u7FFB\u8BD1\u6574\u7BC7",message:`\u73B0\u6709\u7684 ${xe==="en"?"English":"\u4E2D\u6587"} \u8BD1\u6587\u4F1A\u88AB\u5168\u90E8\u8986\u76D6\u91CD\u7FFB\u4E00\u904D\uFF0C\u6309\u6574\u7BC7\u8BA1\u8D39\u3002
\u53EA\u60F3\u6539\u67D0\u4E00\u884C\u7684\u8BDD\uFF0C\u70B9\u90A3\u4E00\u884C\u7684 \u270E\uFF0C\u91CC\u9762\u6709\u300C\u91CD\u7FFB\u300D\u3002`,confirmLabel:"\u8986\u76D6\u91CD\u7FFB"})&&hr(!0)},[hr,xe]),Bn=(0,t.useCallback)(async e=>{let a=ie.current?.id;if(!(!a||!xe||!e?.id))try{await Q(`${I}/episodes/${a}/translate/line`,"POST",{lineId:e.id,target:xe}),await mr(),S("\u8FD9\u4E00\u884C\u5DF2\u91CD\u7FFB")}catch(i){S(i.message||"\u91CD\u7FFB\u5931\u8D25")}},[xe,mr,S]),Fn=(0,t.useCallback)(e=>{let a=e||"";la(a),uo({translateTarget:a})},[uo]),Os=async()=>{if(de?.eid)try{await fetch(`${I}/xyz/open-web`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:`https://www.xiaoyuzhoufm.com/episode/${de.eid}`})})}catch{S("\u65E0\u6CD5\u6253\u5F00\u6D4F\u89C8\u5668")}},jn=(0,t.useCallback)(e=>{let a=!e.favorite;p(i=>i.map(c=>c.id===e.id?{...c,favorite:a}:c)),Q(`${I}/episodes/${e.id}/favorite`,"PUT",{favorite:a}).catch(i=>S(i.message))},[S]),Un=async e=>{if(e.length&&await it({title:"\u79FB\u9664\u5355\u96C6",message:`\u4ECE\u64AD\u653E\u5668\u79FB\u9664 ${e.length} \u96C6\uFF1F\u53EA\u5220\u7D22\u5F15\uFF0C\u4E0D\u4F1A\u52A8\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})){for(let a of e)try{await fetch(`${I}/episodes/${a}`,{method:"DELETE"})}catch{}p(a=>a.filter(i=>!e.includes(i.id))),ro([]),e.includes(qe)&&lt(null),S(`\u5DF2\u79FB\u9664 ${e.length} \u96C6\uFF0C\u6E90\u6587\u4EF6\u672A\u52A8`)}},ht=(0,t.useMemo)(()=>{let e=[...n];return ho==="title"?e.sort((a,i)=>a.title.localeCompare(i.title,"zh-Hans-CN")):ho==="duration"?e.sort((a,i)=>(i.duration||0)-(a.duration||0)):e.sort((a,i)=>i.mtime-a.mtime),e},[n,ho]),fo=J?ar:"",br=(0,t.useMemo)(()=>J?n.filter(e=>e.root===J):[],[n,J]),wa=(0,t.useMemo)(()=>J?fs(br,fo):[],[br,J,fo]),Bs=(0,t.useCallback)(e=>{Zo(e),Qe({});try{window.localStorage.setItem("podwave:groupBy",e)}catch{}},[]),bt=(0,t.useMemo)(()=>{let e=j.trim().toLowerCase(),a=ht.filter(i=>{if(J&&i.root!==J||J&&(i.rel||"")!==fo||e&&!`${i.title} ${i.artist} ${i.album}`.toLowerCase().includes(e))return!1;let E=ue[i.id]?.position||0,b=i.duration||0,w=b?E/b:0;return tt==="inprogress"?E>5&&w<.97:tt==="finished"?w>=.97:Pt==="unheard"?E<=5:Pt==="transcribed"?!!i.hasTranscript:Pt==="translated"?!!i.hasTranslation:Pt==="favorites"?!!i.favorite:!0});return!J&&ft?xs(a,ft,U,R):a},[ht,j,tt,Pt,ue,J,fo,ft,U,R]),_n=(0,t.useMemo)(()=>!J&&jt!=="none"?ys(bt,{groupBy:jt,folders:u,folderTags:U,folderTagMap:R,folderNames:v,fallbackFolderLabel:Ko}):[],[J,jt,bt,u,U,R,v]),jo=(0,t.useMemo)(()=>bt.filter(e=>!e.hasTranscript||e.partialTranscript),[bt]),Br=(0,t.useMemo)(()=>n.filter(e=>{let a=ue[e.id];return!a||!a.position||a.position<5?!1:e.duration?a.position/e.duration<.97:!0}).sort((e,a)=>(ue[a.id]?.updatedAt||0)-(ue[e.id]?.updatedAt||0)),[n,ue]),Hn=(0,t.useMemo)(()=>Br.slice(0,4),[Br]),Fs=(0,t.useMemo)(()=>n.reduce((e,a)=>e+(a.duration||0),0),[n]),js=Math.round(Fs/3600*10)/10,wr=(0,t.useCallback)(e=>e&&v[e]||Ko(e),[v]),xa=(0,t.useMemo)(()=>J?ms(wr(J),fo):[],[J,wr,fo]),Uo=J?xa.length>1?xa[xa.length-1].label:wr(J):tt==="inprogress"?"\u7EE7\u7EED\u6536\u542C":tt==="finished"?"\u5DF2\u64AD\u5B8C":tt==="xyz"?"\u5C0F\u5B87\u5B99":tt==="live"?"\u5B9E\u65F6\u8BB0\u5F55":"\u5168\u90E8\u5355\u96C6",ya=(0,t.useMemo)(()=>new Set(Ka.filter(e=>e.type==="transcribe").map(e=>e.episodeId)),[Ka]),ye=(0,t.useMemo)(()=>J?hs(br,fo):[],[J,br,fo]),Bt=(0,t.useMemo)(()=>ye.filter(e=>ya.has(e.id)),[ye,ya]),pt=(0,t.useMemo)(()=>ye.filter(e=>(!e.hasTranscript||e.partialTranscript)&&!ya.has(e.id)),[ye,ya]),ka=xe==="en"||ia?.target==="en"?"en":"zh",_o=ka==="en"?"\u82F1\u6587":"\u4E2D\u6587",ct=(0,t.useMemo)(()=>ye.filter(e=>ya.has(e.id)?!1:!e.hasTranscript||e.partialTranscript?!0:!(e.translations||[]).includes(ka)),[ye,ya,ka]),de=qe?n.find(e=>e.id===qe)||(Z?.id===qe?Z:null):null,Us=Qt?"\u6B63\u5728\u8BFB\u53D6\u5A92\u4F53\u5E93\u2026":tt==="live"?`${fe.length} \u6761\u5DF2\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55`:Ue.running?"\u6B63\u5728\u626B\u63CF\u6587\u4EF6\u5939\u2026":J?`${bt.length} \u96C6${wa.length?` \xB7 ${wa.length} \u4E2A\u5B50\u6587\u4EF6\u5939`:""} \xB7 \u53EA\u770B\u8FD9\u4E00\u5C42`:`${bt.length} \u96C6 \xB7 \u5171 ${js} \u5C0F\u65F6 \xB7 ${u.length} \u4E2A\u6587\u4EF6\u5939`,Ji=(0,t.useMemo)(()=>Z?ht.findIndex(e=>e.id===Z.id):-1,[ht,Z]),Na=(0,t.useCallback)(()=>{let e=De.current;if(e){if(!ie.current){let a=bt[0]||ht[0];a&&Ho(a,!0);return}e.paused?e.play().catch(()=>{}):e.pause()}},[bt,ht]),Ho=(0,t.useCallback)((e,a=!0)=>{let i=De.current;if(!i||!e)return;if(ie.current&&ie.current.id===e.id){a&&Na();return}ie.current&&!i.ended&&i.currentTime>1&&Fo(ie.current.id,i.currentTime,i.duration||St.current,!0),ie.current=e,xo(e),lt(b=>b&&e.id),yo(e.duration||0);let c=ue[e.id]?.position||0,E=c>5&&(!e.duration||c<e.duration-10)?c:0;Oo.current=E,Lt(E),e.source==="xyz"?i.src=Ao.current?`${Ao.current}/xyz/${e.id.slice(3)}/audio`:`${I}/episodes/${e.id}/audio`:i.src=Ao.current?`${Ao.current}/episodes/${e.id}/audio`:`${I}/episodes/${e.id}/audio`,i.load(),i.playbackRate=ha.current.rate||1,i.volume=ha.current.volume??.9,a&&i.play().catch(()=>{}),go({lastEpisodeId:e.id})},[ue,Fo,go,Na]),_s=(0,t.useCallback)(async e=>{let a=e.public?`${I}/xyz/public/play`:`${I}/xyz/episodes/${encodeURIComponent(e.eid)}/play`,i=e.public?{pid:e.pid,eid:e.eid}:{},c=await fetch(a,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)}),E=await c.json().catch(()=>({}));if(!c.ok)throw new Error(E.error||"\u6253\u5F00\u5355\u96C6\u5931\u8D25");await Ee(),Ho(E.item,!0)},[Ee,Ho]);(0,t.useEffect)(()=>{let e=j.trim();if(e.length<2){Go([]);return}let a=window.setTimeout(()=>{Ce(`${I}/search?q=${encodeURIComponent(e)}`).then(i=>Go(Array.isArray(i.items)?i.items:[])).catch(()=>Go([]))},250);return()=>window.clearTimeout(a)},[j]);let qa=(0,t.useCallback)((e,a=!0)=>{e&&(Ho(e,a),lt(e.id))},[Ho]),Mt=(0,t.useCallback)(e=>{let a=De.current;if(!a||!ie.current)return;let i=Number(e);if(!Number.isFinite(i))return;let c=Number(St.current)||0,E=Number.isFinite(a.duration)&&a.duration>0?a.duration:c,b=Math.max(0,E>0?Math.min(i,E):i);try{a.currentTime=b}catch{Oo.current=b;return}Lt(b),Fo(ie.current.id,b,E||c,!0)},[Fo]),Hs=(0,t.useCallback)(e=>{let a=n.find(i=>i.id===e.episodeId);if(a){if(ie.current?.id===e.episodeId){Mt(e.start),lt(a.id);return}Oo.current=e.start,qa(a,!1)}},[n,qa,Mt]),Vn=(0,t.useCallback)(e=>{let a=ln.current;if(!a)return null;let i=a.getBoundingClientRect();return i.width?Math.min(1,Math.max(0,(e.clientX-i.left)/i.width)):null},[]),xr=(0,t.useCallback)(e=>{let a=Vn(e),i=Number.isFinite(St.current)&&St.current>0?St.current:Number.isFinite(De.current?.duration)?De.current.duration:0;a==null||!i||Mt(a*i)},[Vn,Mt]),Vs=(0,t.useCallback)(e=>{e.preventDefault(),Lr.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}xr(e)},[xr]),Ks=(0,t.useCallback)(e=>{Lr.current&&xr(e)},[xr]),Kn=(0,t.useCallback)(e=>{Lr.current=!1;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},[]),Ws=(0,t.useCallback)(e=>{let a=De.current;if(!a)return;let i=e.shiftKey?30:5;e.key==="ArrowLeft"&&(e.preventDefault(),Mt((a.currentTime||0)-i)),e.key==="ArrowRight"&&(e.preventDefault(),Mt((a.currentTime||0)+i)),e.key==="Home"&&(e.preventDefault(),Mt(0)),e.key==="End"&&(e.preventDefault(),Mt(Number.isFinite(a.duration)?a.duration:0))},[Mt]),Ja=(0,t.useCallback)(e=>{let a=De.current;if(!a||!ie.current)return;let i=Math.max(0,Math.min((a.currentTime||0)+e,(a.duration||St.current||0)-1));a.currentTime=i,Lt(i)},[]),Fr=(0,t.useCallback)(e=>{if(!ht.length)return;let i=((ie.current?ht.findIndex(c=>c.id===ie.current.id):-1)+e+ht.length)%ht.length;Ho(ht[i],!0)},[ht,Ho]),qs=(0,t.useCallback)(e=>{let a=De.current;a&&(a.playbackRate=e),go({rate:e}),ve(!1)},[go]);(0,t.useEffect)(()=>{if(!ee)return;let e=a=>{a.type==="keydown"&&a.key!=="Escape"||a.type==="pointerdown"&&a.target.closest?.(".rate-wrap")||ve(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[ee]),(0,t.useEffect)(()=>{if(!Ne)return;let e=()=>{let i=Math.max(0,Math.round((Ne-Date.now())/1e3));if(we(i),i<=0){let c=De.current;c&&!c.paused&&c.pause(),B(0),We(0),S("\u7761\u7720\u5B9A\u65F6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C")}};e();let a=window.setInterval(e,1e3);return()=>window.clearInterval(a)},[Ne,S]),(0,t.useEffect)(()=>{if(!Ze)return;let e=a=>{a.type==="keydown"&&a.key!=="Escape"||a.type==="pointerdown"&&a.target.closest?.(".sleep-wrap")||m(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Ze]);let jr=(0,t.useCallback)(e=>{if(m(!1),e==="off"){B(0),We(0),we(0);return}if(e==="end"){B(0),We(-1),we(0),S("\u672C\u96C6\u64AD\u5B8C\u81EA\u52A8\u6682\u505C");return}We(e),B(Date.now()+e*6e4),S(`\u5C06\u5728 ${e} \u5206\u949F\u540E\u6682\u505C`)},[S]),yr=(0,t.useCallback)(e=>{let a=Math.max(0,Math.min(1,e)),i=De.current;i&&(i.volume=a),go({volume:a})},[go]),Js=(0,t.useCallback)(()=>{let e=De.current,a=ha.current.volume>0?0:.9;e&&(e.volume=a),go({volume:a})},[go]),Xs=()=>{let e=De.current;if(!e||!ie.current)return;let a=performance.now();a-(pn.current||0)<400||(pn.current=a,Lt(e.currentTime),Fo(ie.current.id,e.currentTime,e.duration||St.current))},Gs=()=>{let e=De.current,a=ie.current;if(!e||!a)return;let i=Number.isFinite(e.duration)?e.duration:a.duration||0;yo(i);let c=Oo.current;Oo.current=0,c>0&&c<i-1&&(e.currentTime=c,Lt(c))},Ys=()=>{let e=De.current;if(ie.current&&Fo(ie.current.id,e?.duration||St.current||0,e?.duration||St.current||0,!0),Ke===-1){We(0),B(0),we(0),S("\u672C\u96C6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C");return}Fr(1)},Zs=(0,t.useMemo)(()=>{let e=new Map;for(let a of n)a?.root&&e.set(a.root,(e.get(a.root)||0)+1);return e},[n]),Qs=async()=>{await Q(`${I}/scan`,"POST",{}),await Ee(),S("\u6B63\u5728\u91CD\u65B0\u626B\u63CF\u5A92\u4F53\u5E93")},Rs=async e=>{await Q(`${I}/folders`,"POST",{path:e}),await Ee(),S("\u5DF2\u6DFB\u52A0\u6587\u4EF6\u5939\uFF0C\u6B63\u5728\u626B\u63CF")},ei=async()=>{let e=await fetch(`${I}/pick-folder`,{method:"POST",headers:{"content-type":"application/json"},body:"{}"}),a=await e.json().catch(()=>({}));if(!e.ok)throw new Error(a.error||"\u6253\u5F00\u7CFB\u7EDF\u9009\u62E9\u5668\u5931\u8D25");return a},ti=e=>{if(oe.current)return;let a=[...e.dataTransfer?.types||[]];a.includes(Jo)||!a.includes("Files")||(e.preventDefault(),_t||So(!0))},oi=e=>{e.currentTarget.contains(e.relatedTarget)||So(!1)},Wn=async e=>{let a=[...e?.files||[]],i=a.map(pe=>pe.path).filter(pe=>typeof pe=="string"&&pe),c=String(e?.getData("text/uri-list")||"").split(/\r?\n/).map(pe=>pe.trim()).filter(pe=>pe.startsWith("file://")).map(pe=>decodeURIComponent(pe.replace(/^file:\/\//,""))),E=[...new Set([...i,...c])];if(E.length){try{let pe=await Q(`${I}/import/paths`,"POST",{paths:E});await Ee(),S(pe.added?`\u5DF2\u6DFB\u52A0 ${pe.added} \u4E2A\u6587\u4EF6\u5939`:"\u8FD9\u4E9B\u6587\u4EF6\u5939\u5DF2\u7ECF\u5728\u5A92\u4F53\u5E93\u91CC\u4E86")}catch(pe){Oe(pe.message)}return}let b=a.filter(pe=>pe.size>0);if(!b.length){S("\u62D6\u8FDB\u6765\u7684\u662F\u6587\u4EF6\u5939\uFF0C\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D");return}let w=`drop-${Date.now()}`,F="",$e=0;for(let pe of b)try{let Gn=await fetch(`${I}/import/upload?name=${encodeURIComponent(pe.name)}&batch=${w}`,{method:"POST",body:pe}),ui=await Gn.json();Gn.ok&&(F=ui.folder||F,$e+=1)}catch{}if(F)try{await Q(`${I}/folders`,"POST",{path:F})}catch{}await Ee(),S($e?`\u5DF2\u5BFC\u5165 ${$e} \u4E2A\u97F3\u9891`:"\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},ai=async e=>{if(e.preventDefault(),So(!1),oe.current)return;let a=[...e.dataTransfer?.types||[]];a.includes(Jo)||!a.includes("Files")||await Wn(e.dataTransfer)},ri=(0,t.useCallback)(e=>{P.current=!1,C(e),T(v[e]||Ko(e))},[v]),Ur=(0,t.useCallback)(()=>{P.current=!0,C(""),T("")},[]),_r=(0,t.useCallback)(async(e,a)=>{if(P.current)return;P.current=!0,C(""),T("");let i=String(a||"").trim().slice(0,80),c=v[e]||"",E=Ko(e);if(!c&&i===E||c&&i===c||!c&&!i)return;let b=i===E?"":i;try{let w=await Q(`${I}/folders`,"PATCH",{path:e,name:b});y(w.folderNames||{}),S(b?`\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${b}\u300D`:"\u5DF2\u6062\u590D\u9ED8\u8BA4\u6587\u4EF6\u5939\u540D\u79F0")}catch(w){Oe(w.message)}},[v,S]),qn=async(e,a={})=>{if(!(!a?.skipConfirm&&!await it({title:"\u79FB\u9664\u6587\u4EF6\u5939",message:`\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8FD9\u4E2A\u6587\u4EF6\u5939\uFF1F
${e}

\u4E0D\u4F1A\u5220\u9664\u4F60\u7684\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})))try{let i=await Q(`${I}/folders`,"DELETE",{path:e});vt(c=>c===e?"":c),h===e&&Ur(),i?.folderNames&&y(i.folderNames),i?.folderTags&&q(i.folderTags),i?.folderTagMap&&V(i.folderTagMap),await Ee(),S("\u5DF2\u79FB\u9664\u6587\u4EF6\u5939")}catch(i){Oe(i.message)}},Xa=(0,t.useMemo)(()=>bs(u,U,R),[u,U,R]),ni=(0,t.useCallback)(async e=>{e?.preventDefault?.();let a=je.trim().slice(0,40);if(!a){S("\u8BF7\u8F93\u5165\u6807\u7B7E\u540D\u79F0");return}try{let i=await Q(`${I}/folder-tags`,"POST",{name:a,color:be});q(i.folderTags||[]),V(i.folderTagMap||{}),ce(""),Le(!1);let c=Sa.findIndex(E=>E.id===be);ze(Sa[(c+1)%Sa.length].id),S(`\u5DF2\u521B\u5EFA\u6807\u7B7E\u300C${a}\u300D`)}catch(i){Oe(i.message)}},[je,be,S]),si=(0,t.useCallback)(e=>{L.current=!1,Ve(e.id),le(e.name),Y("")},[]),kr=(0,t.useCallback)(()=>{L.current=!0,Ve(""),le("")},[]),Hr=(0,t.useCallback)(async(e,a)=>{if(L.current)return;L.current=!0,Ve(""),le("");let i=String(a||"").trim().slice(0,40);if(!(!i||i===e.name))try{let c=await Q(`${I}/folder-tags/${encodeURIComponent(e.id)}`,"PATCH",{name:i});q(c.folderTags||[]),V(c.folderTagMap||{}),S(`\u6807\u7B7E\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${i}\u300D`)}catch(c){Oe(c.message)}},[S]),ii=(0,t.useCallback)(async(e,a)=>{Y(""),q(i=>i.map(c=>c.id===e?{...c,color:a}:c));try{let i=await Q(`${I}/folder-tags/${encodeURIComponent(e)}`,"PATCH",{color:a});q(i.folderTags||[])}catch(i){await Ee().catch(()=>{}),Oe(i.message)}},[Ee]),li=(0,t.useCallback)(async(e,a)=>{if(!(a>0&&!await it({title:"\u5220\u9664\u6807\u7B7E",message:`\u5220\u9664\u6807\u7B7E\u300C${e.name}\u300D\uFF1F
\u91CC\u9762\u7684 ${a} \u4E2A\u6587\u4EF6\u5939\u4F1A\u56DE\u5230\u300C\u672A\u5206\u7C7B\u300D\uFF0C\u4E0D\u4F1A\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u3002`,confirmLabel:"\u5220\u9664\u6807\u7B7E",danger:!0})))try{let i=await Q(`${I}/folder-tags/${encodeURIComponent(e.id)}`,"DELETE");q(i.folderTags||[]),V(i.folderTagMap||{}),_===e.id&&Y(""),Te===e.id&&kr(),ft===e.id&&Zt(""),S(`\u5DF2\u5220\u9664\u6807\u7B7E\u300C${e.name}\u300D`)}catch(i){Oe(i.message)}},[_,Te,ft,kr,S]),Vo=(0,t.useCallback)(e=>{Ge(a=>a===e||a&&e&&a.type===e.type&&a.folder===e.folder&&a.position===e.position&&a.tagId===e.tagId?a:e)},[]),Vr=(0,t.useCallback)(()=>{oe.current="",Ie(""),Ge(null)},[]),Jn=(0,t.useCallback)(async e=>{let a=ws(u,R,e);if(a.changed){g(a.folders),V(a.folderTagMap),a.tagId&&Me(i=>i[a.tagId]?{...i,[a.tagId]:!1}:i);try{let i=await Q(`${I}/folders/order`,"PUT",{folders:a.folders,move:{path:e.folder,tagId:a.tagId}});Array.isArray(i.folders)&&g(i.folders),i.folderTagMap&&V(i.folderTagMap),Array.isArray(i.folderTags)&&q(i.folderTags)}catch(i){await Ee().catch(()=>{}),Oe(i.message)}}},[u,R,Ee]),Nr=(e,a)=>{oe.current&&(e.preventDefault(),e.stopPropagation(),e.dataTransfer.dropEffect="move",Vo(a))},$r=(e,a)=>{if(!oe.current&&![...e.dataTransfer?.types||[]].includes(Jo))return;e.preventDefault(),e.stopPropagation();let i=oe.current||e.dataTransfer.getData(Jo);Vr(),i&&Jn({folder:i,targetTagId:a})},Kr=(e,a="")=>{let i=Zs.get(e)||0,c=h===e,E=wr(e),b=re?.type==="folder"&&re.folder===e;return t.default.createElement("li",{key:e,title:e,"data-tag-color":a||void 0,draggable:!c,className:[J===e?"is-active":"",c?"is-editing":"",ke===e?"is-dragging":"",b?`is-drop-${re.position}`:""].filter(Boolean).join(" "),role:"button",tabIndex:0,onDragStart:w=>{if(c){w.preventDefault();return}oe.current=e,Ie(e),w.dataTransfer.effectAllowed="move",w.dataTransfer.setData(Jo,e),w.dataTransfer.setData("text/plain",e)},onDragOver:w=>{if(!oe.current||oe.current===e)return;w.preventDefault(),w.stopPropagation(),w.dataTransfer.dropEffect="move";let F=w.currentTarget.getBoundingClientRect(),$e=w.clientY<F.top+F.height/2?"before":"after";Vo({type:"folder",folder:e,position:$e})},onDragLeave:w=>{w.currentTarget.contains(w.relatedTarget)||re?.type==="folder"&&re.folder===e&&Vo(null)},onDrop:w=>{if(!oe.current&&![...w.dataTransfer?.types||[]].includes(Jo))return;w.preventDefault(),w.stopPropagation();let F=oe.current||w.dataTransfer.getData(Jo),$e=w.currentTarget.getBoundingClientRect(),pe=w.clientY<$e.top+$e.height/2?"before":"after";Vr(),F&&F!==e&&Jn({folder:F,targetFolder:e,position:pe})},onDragEnd:Vr,onClick:()=>{c||(lt(null),bo("all"),Yo("all"),Zt(""),Et(""),Yt(""),vt(w=>w===e?"":e))},onKeyDown:w=>{c||w.key!=="Enter"&&w.key!==" "||(w.preventDefault(),lt(null),bo("all"),Yo("all"),Zt(""),Et(""),Yt(""),vt(F=>F===e?"":e))}},t.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),t.default.createElement("span",{className:"slot-info"},c?t.default.createElement("input",{className:"folder-rename-input",type:"text",value:$,autoFocus:!0,maxLength:80,"aria-label":"\u91CD\u547D\u540D\u6587\u4EF6\u5939",onFocus:w=>w.target.select(),onClick:w=>w.stopPropagation(),onChange:w=>T(w.target.value),onKeyDown:w=>{w.stopPropagation(),!(w.nativeEvent?.isComposing||w.keyCode===229)&&(w.key==="Enter"?(w.preventDefault(),_r(e,w.currentTarget.value)):w.key==="Escape"&&(w.preventDefault(),Ur()))},onBlur:w=>_r(e,w.currentTarget.value)}):t.default.createElement("span",{className:"folder-name"},E),t.default.createElement("span",{className:"slot-path"},i," \u96C6")),c?t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u6587\u4EF6\u5939\u540D\u79F0",onMouseDown:w=>w.preventDefault(),onClick:w=>{w.stopPropagation(),_r(e,$)}},t.default.createElement(G,{name:"check",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D",onMouseDown:w=>w.preventDefault(),onClick:w=>{w.stopPropagation(),Ur()}},"\xD7")):t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D","aria-label":`\u91CD\u547D\u540D ${E}`,onClick:w=>{w.stopPropagation(),ri(e)}},t.default.createElement(G,{name:"edit",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u79FB\u9664","aria-label":`\u79FB\u9664 ${E}`,onClick:w=>{w.stopPropagation(),qn(e)}},"\xD7")))},di=(0,t.useCallback)(async()=>{if(!J||D)return;if(!ye.length){S("\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891");return}let a=(yt?.provider||"api")==="api"?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B\uFF0C\u6309\u97F3\u9891\u65F6\u957F\u8BA1\u8D39\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002";if(pt.length>0){let c=ye.length-pt.length,E=[`\u5C06\u300C${Uo}\u300D\u4E0B\u8FD8\u6CA1\u542C\u5199\u7684 ${pt.length} \u96C6\u52A0\u5165\u8F6C\u5199\u961F\u5217\uFF1F`];if(c>0&&E.push(`\u5DF2\u6709\u5B57\u5E55\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${c} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),E.push("",a),!await it({title:"\u5168\u90E8\u542C\u5199",message:E.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199\uFF08${pt.length} \u96C6\uFF09`}))return;k(!0);try{await Ot(pt.map(w=>w.id),{translate:!1,openJobs:!0})}finally{k(!1)}return}if(Bt.length>0){Ht(!0),S(`\u8FD9\u4E2A\u6587\u4EF6\u5939\u6709 ${Bt.length} \u96C6\u6B63\u5728\u542C\u5199\u961F\u5217\u4E2D`);return}if(await it({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199",message:[`\u300C${Uo}\u300D\u4E0B\u7684 ${ye.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5417\uFF1F`,"",a].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C\uFF08${ye.length} \u96C6\uFF09`})){k(!0);try{await Ot(ye.map(c=>c.id),{force:!0,translate:!1,openJobs:!0})}finally{k(!1)}}},[J,D,ye,pt,Bt,Uo,yt,Ot,S]),pi=(0,t.useCallback)(async()=>{if(!J||D)return;if(!ye.length){S("\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891");return}let e=(yt?.provider||"api")==="api",a=(ia?.provider||"dsh")==="local",i=e?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B + \u7FFB\u8BD1\uFF0C\u4F1A\u6D88\u8017\u8BC6\u522B\u4E0E\u6A21\u578B\u8C03\u7528\u989D\u5EA6\u3002":a?"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\u4E0E\u7FFB\u8BD1\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199 + \u4E91\u7AEF\u6A21\u578B\u7FFB\u8BD1\u3002";if(ct.length>0){let E=ct.filter(pe=>!pe.hasTranscript||pe.partialTranscript).length,b=ct.length-E,w=ye.length-ct.length,F=[`\u5C06\u300C${Uo}\u300D\u4E0B\u5F85\u5904\u7406\u7684 ${ct.length} \u96C6\u52A0\u5165\u961F\u5217\uFF08\u76EE\u6807\u8BED\u8A00\uFF1A${_o}\uFF09\uFF1F`];if(E>0&&b>0?F.push(`\u5176\u4E2D ${E} \u96C6\u5148\u542C\u5199\u518D\u7FFB\u8BD1\uFF0C${b} \u96C6\u5DF2\u6709\u5B57\u5E55\u5C06\u76F4\u63A5\u8865\u7FFB\u3002`):E>0?F.push(`\u5171 ${E} \u96C6\u5C06\u4F9D\u6B21\u5B8C\u6210\u542C\u5199\u5E76\u81EA\u52A8\u7FFB\u8BD1\u6210${_o}\u3002`):F.push(`\u8FD9 ${b} \u96C6\u5DF2\u6709\u5B57\u5E55\uFF0C\u5C06\u53EA\u8865\u7FFB\u6210${_o}\uFF0C\u4E0D\u91CD\u590D\u542C\u5199\u3002`),w>0&&F.push(`\u5DF2\u6709\u5B57\u5E55\u548C\u8BD1\u6587\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${w} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),F.push("",i),!await it({title:"\u5168\u90E8\u542C\u5199\u52A0\u7FFB\u8BD1",message:F.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199+\u7FFB\u8BD1\uFF08${ct.length} \u96C6\uFF09`}))return;k(!0);try{await Ot(ct.map(pe=>pe.id),{translate:!0,target:ka,openJobs:!0})}finally{k(!1)}return}if(Bt.length>0){Ht(!0),S(`\u8FD9\u4E2A\u6587\u4EF6\u5939\u6709 ${Bt.length} \u96C6\u6B63\u5728\u5904\u7406\u961F\u5217\u4E2D`);return}if(await it({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199\u52A0\u7FFB\u8BD1",message:[`\u300C${Uo}\u300D\u4E0B\u7684 ${ye.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u548C${_o}\u8BD1\u6587\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5E76\u91CD\u7FFB\u5417\uFF1F`,"",i].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C+\u91CD\u7FFB\uFF08${ye.length} \u96C6\uFF09`})){k(!0);try{await Ot(ye.map(E=>E.id),{force:!0,translate:!0,target:ka,openJobs:!0})}finally{k(!1)}}},[J,D,ye,ct,Bt,ka,_o,Uo,yt,ia,Ot,S]);(0,t.useEffect)(()=>{let e=a=>{let i=a.target?.tagName;i==="INPUT"||i==="TEXTAREA"||i==="SELECT"||a.metaKey||a.ctrlKey||a.altKey||(a.code==="Space"?(a.preventDefault(),Na()):a.key==="ArrowRight"?(a.preventDefault(),Ja(15)):a.key==="ArrowLeft"?(a.preventDefault(),Ja(-15)):a.key==="ArrowUp"?(a.preventDefault(),yr(ha.current.volume+.05)):a.key==="ArrowDown"?(a.preventDefault(),yr(ha.current.volume-.05)):a.key==="/"&&(a.preventDefault(),document.querySelector(".search input")?.focus()))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[Na,Ja,yr]);let ci=e=>{let a=ue[e.id];return!a||!e.duration?!1:a.position/e.duration>=.97},Xn=e=>{let a=ue[e.id];return!a||!e.duration?0:Math.min(100,Math.max(0,a.position/e.duration*100))};return t.default.createElement("div",{className:`shell ${lr?"nav-collapsed":""}`,onDragOver:ti,onDragLeave:oi,onDrop:ai},_t?t.default.createElement("div",{className:"drop-hint"},t.default.createElement("span",null,"\u677E\u5F00\u4EE5\u6DFB\u52A0\u97F3\u9891"),t.default.createElement("span",null,"\u6587\u4EF6\u5939\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D")):null,lr?t.default.createElement("div",{className:"nav-rail"},t.default.createElement("button",{className:"nav-reopen",title:"\u5C55\u5F00\u4FA7\u8FB9\u680F",onClick:kn},t.default.createElement(G,{name:"chevron-right",size:16}))):null,t.default.createElement("aside",{className:"sidebar"},t.default.createElement("div",{className:"brand"},t.default.createElement("span",{className:"brand-mark"},t.default.createElement(G,{name:"wave",size:16})),t.default.createElement("span",{className:"brand-name"},"Podwave"),t.default.createElement("span",{className:"brand-version"},"0.16"),t.default.createElement("button",{className:"icon-btn brand-collapse",title:"\u6536\u8D77\u4FA7\u8FB9\u680F",onClick:kn},t.default.createElement(G,{name:"chevron-left",size:16}))),t.default.createElement("nav",{className:"nav"},[["all","\u5168\u90E8\u5355\u96C6",n.length],["inprogress","\u7EE7\u7EED\u6536\u542C",Br.length],["finished","\u5DF2\u64AD\u5B8C",n.filter(ci).length],["xyz","\u5C0F\u5B87\u5B99",""],["live","\u5B9E\u65F6\u8BB0\u5F55",fe.length]].map(([e,a,i])=>t.default.createElement("button",{key:e,className:`nav-item ${tt===e&&!J?"active":""}`,onClick:()=>{lt(null),vt(""),Yt(""),bo(e),e==="live"&&co()}},t.default.createElement("span",{className:"nav-label"},t.default.createElement("span",{className:"nav-led","aria-hidden":"true"}),t.default.createElement("span",null,a)),t.default.createElement("span",{className:"nav-count"},i||"")))),t.default.createElement("div",{className:"side-section"},t.default.createElement("div",{className:"side-head"},t.default.createElement("span",null,"\u97F3\u9891\u76EE\u5F55"),t.default.createElement("div",{className:"side-head-actions"},t.default.createElement("button",{type:"button",className:`rack-tag-btn ${Fe?"is-on":""}`,title:"\u65B0\u5EFA\u5206\u7C7B\u6807\u7B7E",onClick:()=>{Le(e=>!e),Y("")}},t.default.createElement(G,{name:"tag",size:12}),t.default.createElement("span",null,"\u6807\u7B7E")),t.default.createElement("button",{className:"rack-add-btn",title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u6587\u4EF6\u5939",onClick:()=>ko(!0)},t.default.createElement(G,{name:"plus",size:13}),t.default.createElement("span",null,"\u6DFB\u52A0")))),Fe?t.default.createElement("form",{className:"tag-editor-card",onSubmit:ni},t.default.createElement("input",{className:"tag-editor-input",type:"text",value:je,autoFocus:!0,maxLength:40,placeholder:"\u6807\u7B7E\u540D\u79F0\uFF0C\u5982 \u82F1\u8BED / \u79D1\u6280","aria-label":"\u65B0\u6807\u7B7E\u540D\u79F0",onChange:e=>ce(e.target.value),onKeyDown:e=>{e.nativeEvent?.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),Le(!1),ce(""))}}),t.default.createElement("div",{className:"tag-color-row",role:"radiogroup","aria-label":"\u6807\u7B7E\u989C\u8272"},Sa.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.id,className:`tag-swatch ${be===e.id?"is-selected":""}`,title:e.label,"aria-label":e.label,"aria-checked":be===e.id,role:"radio",onClick:()=>ze(e.id)}))),t.default.createElement("div",{className:"tag-editor-actions"},t.default.createElement("button",{type:"button",className:"mini-link",onClick:()=>{Le(!1),ce("")}},"\u53D6\u6D88"),t.default.createElement("button",{type:"submit",className:"btn primary tag-create-btn"},"\u521B\u5EFA"))):null,u.length===0&&U.length===0?t.default.createElement("div",{className:"side-empty-card"},t.default.createElement("p",{className:"side-empty"},"\u8FD8\u6CA1\u6709\u6DFB\u52A0\u64AD\u5BA2\u76EE\u5F55"),t.default.createElement("button",{type:"button",className:"btn primary side-empty-cta",onClick:()=>ko(!0)},t.default.createElement(G,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u9009\u62E9\u6587\u4EF6\u5939"))):t.default.createElement("div",{className:"folder-groups"},Xa.groups.map(({tag:e,folders:a})=>{let i=!!Pe[e.id],c=Te===e.id,E=re?.type==="tag"&&re.tagId===e.id;return t.default.createElement("section",{key:e.id,"data-tag-color":e.color,className:`tag-group ${i?"is-collapsed":""} ${E?"is-drop-target":""}`},t.default.createElement("div",{className:"tag-head",role:"button",tabIndex:0,onClick:()=>{c||Me(b=>({...b,[e.id]:!b[e.id]}))},onKeyDown:b=>{c||b.key!=="Enter"&&b.key!==" "||(b.preventDefault(),Me(w=>({...w,[e.id]:!w[e.id]})))},onDragOver:b=>Nr(b,{type:"tag",tagId:e.id}),onDragLeave:b=>{b.currentTarget.contains(b.relatedTarget)||re?.type==="tag"&&re.tagId===e.id&&Vo(null)},onDrop:b=>$r(b,e.id)},t.default.createElement("span",{className:"tag-chevron","aria-hidden":"true"},t.default.createElement(G,{name:"chevron-right",size:12})),t.default.createElement("span",{className:"tag-dot","aria-hidden":"true"}),c?t.default.createElement("input",{className:"tag-rename-input",type:"text",value:te,autoFocus:!0,maxLength:40,"aria-label":"\u91CD\u547D\u540D\u6807\u7B7E",onFocus:b=>b.target.select(),onClick:b=>b.stopPropagation(),onChange:b=>le(b.target.value),onKeyDown:b=>{b.stopPropagation(),!(b.nativeEvent?.isComposing||b.keyCode===229)&&(b.key==="Enter"?(b.preventDefault(),Hr(e,b.currentTarget.value)):b.key==="Escape"&&(b.preventDefault(),kr()))},onBlur:b=>Hr(e,b.currentTarget.value)}):t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"tag-title"},e.name),t.default.createElement("span",{className:"tag-count"},a.length)),c?t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u6807\u7B7E\u540D\u79F0",onMouseDown:b=>b.preventDefault(),onClick:b=>{b.stopPropagation(),Hr(e,te)}},t.default.createElement(G,{name:"check",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D\u6807\u7B7E",onMouseDown:b=>b.preventDefault(),onClick:b=>{b.stopPropagation(),kr()}},"\xD7")):t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"tag-color-btn",title:"\u66F4\u6362\u989C\u8272","aria-label":`\u66F4\u6362\u300C${e.name}\u300D\u6807\u7B7E\u989C\u8272`,onClick:b=>{b.stopPropagation(),Y(w=>w===e.id?"":e.id)}}),t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D\u6807\u7B7E","aria-label":`\u91CD\u547D\u540D\u6807\u7B7E ${e.name}`,onClick:b=>{b.stopPropagation(),si(e)}},t.default.createElement(G,{name:"edit",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u5220\u9664\u6807\u7B7E","aria-label":`\u5220\u9664\u6807\u7B7E ${e.name}`,onClick:b=>{b.stopPropagation(),li(e,a.length)}},"\xD7"))),_===e.id?t.default.createElement("div",{className:"tag-color-popover",role:"radiogroup","aria-label":`\u9009\u62E9\u300C${e.name}\u300D\u989C\u8272`},Sa.map(b=>t.default.createElement("button",{key:b.id,type:"button","data-tag-color":b.id,className:`tag-swatch ${e.color===b.id?"is-selected":""}`,title:b.label,"aria-label":b.label,"aria-checked":e.color===b.id,role:"radio",onClick:w=>{w.stopPropagation(),ii(e.id,b.id)}}))):null,i?null:a.length>0?t.default.createElement("ul",{className:"folder-list"},a.map(b=>Kr(b,e.color))):t.default.createElement("div",{className:`tag-empty-drop ${E?"is-drop-target":""}`,onDragOver:b=>Nr(b,{type:"tag",tagId:e.id}),onDragLeave:b=>{b.currentTarget.contains(b.relatedTarget)||re?.type==="tag"&&re.tagId===e.id&&Vo(null)},onDrop:b=>$r(b,e.id)},"\u62D6\u52A8\u6587\u4EF6\u5939\u5230\u8FD9\u91CC\u5206\u7C7B"))}),U.length===0?t.default.createElement("ul",{className:"folder-list"},Xa.ungrouped.map(e=>Kr(e,""))):Xa.ungrouped.length>0?t.default.createElement("section",{className:"ungrouped-section"},t.default.createElement("div",{className:`ungrouped-head ${re?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>Nr(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||re?.type==="ungrouped"&&Vo(null)},onDrop:e=>$r(e,"")},t.default.createElement("span",null,"\u672A\u5206\u7C7B"),t.default.createElement("span",{className:"tag-count"},Xa.ungrouped.length)),t.default.createElement("ul",{className:"folder-list"},Xa.ungrouped.map(e=>Kr(e,"")))):ke&&R[ke]?t.default.createElement("div",{className:`ungrouped-drop-zone ${re?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>Nr(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||re?.type==="ungrouped"&&Vo(null)},onDrop:e=>$r(e,"")},"\u62D6\u5230\u8FD9\u91CC\u79FB\u51FA\u6807\u7B7E\uFF08\u672A\u5206\u7C7B\uFF09"):null)),t.default.createElement("div",{className:"side-foot"},t.default.createElement("div",{className:"theme-switch",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},[["light","\u6D45\u8272"],["dark","\u6DF1\u8272"],["system","\u7CFB\u7EDF"]].map(([e,a])=>t.default.createElement("button",{key:e,type:"button",className:`theme-seg ${r===e?"is-on":""}`,"aria-pressed":r===e,onClick:()=>s(e)},a))),t.default.createElement("strong",null,"\u672C\u5730\u53EA\u8BFB\u64AD\u653E"),t.default.createElement("span",null,"\u97F3\u9891\u4EC5\u4ECE\u786C\u76D8\u8BFB\u53D6\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"))),t.default.createElement("main",{className:"main"},t.default.createElement("header",{className:"topbar"},t.default.createElement("div",null,t.default.createElement("h1",null,Uo),t.default.createElement("p",{className:"subline"},Us)),t.default.createElement("div",{className:"tools"},t.default.createElement("button",{className:"tool-btn",onClick:()=>ko(!0),title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u672C\u5730\u64AD\u5BA2\u6587\u4EF6\u5939"},t.default.createElement(G,{name:"folder-plus",size:15}),t.default.createElement("span",null,"\u7BA1\u7406\u6587\u4EF6\u5939")),t.default.createElement("button",{className:`tool-btn ${me!=="idle"?"is-on is-live":""}`,onClick:()=>{me==="idle"?Is():me==="listening"?$n():me==="asking"&&Bo(!1)},disabled:me==="starting"||me==="saving",title:me==="idle"?"\u5B9E\u65F6\u5B57\u5E55\uFF1A\u542C\u7CFB\u7EDF\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF08YouTube\u3001\u76F4\u64AD\u3001\u4F1A\u8BAE\u90FD\u80FD\u7528\uFF09":"\u505C\u6B62\u5E76\u5173\u95ED\u5B9E\u65F6\u5B57\u5E55"},t.default.createElement("span",{className:"live-dot","aria-hidden":"true"}),t.default.createElement("span",null,me==="starting"?"\u6253\u5F00\u5B57\u5E55\u7A97\u2026":me==="saving"?"\u6B63\u5728\u505C\u6B62\u2026":me!=="idle"?"\u505C\u6B62\u5B57\u5E55":"\u5B9E\u65F6\u5B57\u5E55")),t.default.createElement("button",{className:`tool-btn ${oo?"is-on":""}`,onClick:()=>Ht(e=>!e),title:"\u8F6C\u5199\u4EFB\u52A1"},t.default.createElement(G,{name:"tasks",size:16}),t.default.createElement("span",null,"\u4EFB\u52A1",Ka.length?` ${Ka.length}`:"")),t.default.createElement("button",{className:`tool-btn ${ua?"is-on":""}`,onClick:()=>{ga(e=>!e),ro([])},title:"\u6279\u91CF\u9009\u62E9"},t.default.createElement(G,{name:"check",size:16}),t.default.createElement("span",null,"\u9009\u62E9")),t.default.createElement("label",{className:"search"},t.default.createElement(G,{name:"search",size:16}),t.default.createElement("input",{value:j,onChange:e=>Et(e.target.value),placeholder:"\u641C\u7D22\u5355\u96C6\u6216\u8282\u76EE"})),t.default.createElement("select",{className:"sort",value:ho,onChange:e=>or(e.target.value)},t.default.createElement("option",{value:"recent"},"\u6700\u8FD1\u6DFB\u52A0"),t.default.createElement("option",{value:"title"},"\u6807\u9898"),t.default.createElement("option",{value:"duration"},"\u65F6\u957F")))),ua?t.default.createElement("div",{className:"batch-bar"},t.default.createElement("span",null,"\u5DF2\u9009 ",st.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",onClick:()=>ro(bt.map(e=>e.id))},"\u5168\u9009\u5F53\u524D"),t.default.createElement(mo,{className:"batch-transcribe",buttonClassName:"btn primary",title:"\u6279\u91CF\u8F6C\u5199",placement:"down",disabled:!jo.length&&!st.length,trigger:"\u8F6C\u5199"},({close:e})=>t.default.createElement(t.default.Fragment,null,t.default.createElement(wt,{hint:`${jo.length} \u96C6`,disabled:!jo.length,onSelect:()=>{e(),Ot(jo.map(a=>a.id))}},"\u8F6C\u5199\u672A\u8F6C\u5199\u7684"),t.default.createElement(wt,{hint:`${st.length} \u96C6`,disabled:!st.length,onSelect:()=>{e(),Ot(st)}},"\u8F6C\u5199\u9009\u4E2D\u7684"))),t.default.createElement("button",{className:"btn ghost danger",disabled:!st.length,onClick:()=>Un(st)},"\u79FB\u9664\u9009\u4E2D"),t.default.createElement("button",{className:"btn ghost",onClick:()=>{ro([]),ga(!1)}},"\u53D6\u6D88")):null,Ro?t.default.createElement("div",{className:"banner error",onClick:()=>Oe("")},Ro," ",t.default.createElement("span",{className:"banner-dismiss"},"\u77E5\u9053\u4E86")):null,de?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"detail-top"},t.default.createElement("button",{className:"back-link",onClick:()=>lt(null)},"\u2190 \u5168\u90E8\u5355\u96C6"),t.default.createElement("span",{className:"detail-count"},de.artist,de.album?` \xB7 ${de.album}`:"")),t.default.createElement("div",{className:"episode-view",style:Ea?{"--episode-left-w":`${Ea}px`}:void 0},t.default.createElement("div",{className:"episode-left",ref:wn},t.default.createElement("div",{className:"episode-cover"},t.default.createElement("button",{className:"cover-swap",onClick:Ds,disabled:nr,title:"\u70B9\u51FB\u66F4\u6362\u5C01\u9762","aria-label":"\u66F4\u6362\u5C01\u9762"},t.default.createElement(za,{item:de,size:288}),t.default.createElement("span",{className:"cover-swap-hint"},nr?"\u4E0A\u4F20\u4E2D\u2026":"\u6362\u5C01\u9762")),t.default.createElement("input",{ref:Pa,type:"file",accept:"image/*",hidden:!0,onChange:e=>{let a=e.target.files?.[0];e.target.value="",Es(a)}})),t.default.createElement("h2",{className:"episode-title"},de.title),t.default.createElement("p",{className:"episode-sub"},de.artist,de.album?` \xB7 ${de.album}`:""),t.default.createElement("p",{className:"episode-path",title:de.file},de.location||de.file),t.default.createElement("p",{className:"episode-stats"},Ga(de.duration)," \xB7 ",$a(de.mtime)," \xB7 \u5DF2\u542C ",Math.round(Xn(de)),"%"),de.shownotes?t.default.createElement("div",{className:`episode-notes ${Ye?"is-open":""}`},t.default.createElement("button",{className:"notes-head",onClick:()=>at(e=>!e)},"\u5355\u96C6\u4ECB\u7ECD ",Ye?"\u6536\u8D77":"\u5C55\u5F00"),t.default.createElement("p",{className:"notes-body"},es(de.shownotes))):null,t.default.createElement("div",{className:"episode-actions"},t.default.createElement("button",{className:"btn primary",onClick:Na},Ut&&Z?.id===de.id?"\u6682\u505C":"\u64AD\u653E"),_e==="queued"||_e==="running"?t.default.createElement("button",{className:"btn ghost",onClick:Ar},"\u53D6\u6D88\u8F6C\u5199"):t.default.createElement("button",{className:"btn ghost",onClick:Wa},de.source==="xyz"?ne?"\u91CD\u65B0\u4E0B\u8F7D\u5E76\u8F6C\u5199":"\u4E0B\u8F7D\u5E76\u8F6C\u5199":ne?"\u91CD\u65B0\u8F6C\u5199":"\u8F6C\u5199\u5B57\u5E55"),t.default.createElement(mo,{className:"detail-more",buttonClassName:"btn ghost",title:"\u66F4\u591A\u64CD\u4F5C",placement:"down",trigger:"\u66F4\u591A"},({close:e})=>t.default.createElement(t.default.Fragment,null,de.source==="xyz"?t.default.createElement(wt,{onSelect:()=>{e(),Os()}},"\u5728\u6D4F\u89C8\u5668\u6253\u5F00"):null,de.hasCover?t.default.createElement(wt,{hint:"\u6362\u56DE\u97F3\u9891\u81EA\u5E26\u7684\u56FE",onSelect:()=>{e(),Ps()}},"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762"):null,t.default.createElement(wt,{danger:!0,onSelect:()=>{e(),Un([de.id])}},"\u4ECE\u64AD\u653E\u5668\u79FB\u9664"))))),na?t.default.createElement("div",{className:"episode-right"},t.default.createElement("span",{className:"episode-split",onPointerDown:Ss,onPointerMove:Ms,onPointerUp:yn,onPointerCancel:yn,onDoubleClick:Ts,title:"\u5DE6\u53F3\u62D6\u52A8\u8C03\u6574\u5C01\u9762\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}),t.default.createElement(Sr,{inline:!0,transcript:ne,status:_e,progress:dt?.progress,stage:dt?.stage,chunks:dt?.chunks,queued:dt?.queued,elapsed:La,editingId:no,draft:va,onDraftChange:To,onEditLine:Tn,onSaveLine:Dn,onCancelEdit:()=>Mo(null),onSplitLine:En,onMergeLine:Pn,onValidate:In,onResegment:Ln,issues:dr,onCancel:Ar,error:sr,position:xt,fontSize:$o,onFontSize:hn,width:se.width,height:se.height,onResize:bn,onSeek:Mt,onClose:()=>sa(!1),onStart:Wa,target:xe,job:X,onChangeTarget:Fn,onTranslate:An,onRetranslate:On,onRetranslateLine:Bn,onOpenSettings:()=>S("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")})):null)):tt==="xyz"?t.default.createElement(tn,{onPlay:_s,currentId:Z?.id}):tt==="live"?t.default.createElement(on,{items:fe,onRefresh:co,onFlash:S}):t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"filter-bar"},t.default.createElement("div",{className:"filter-chips"},[["all","\u5168\u90E8"],["unheard","\u672A\u542C"],["transcribed","\u6709\u5B57\u5E55"],["translated","\u6709\u8BD1\u6587"],["favorites","\u6536\u85CF"]].map(([e,a])=>t.default.createElement("button",{key:e,className:`chip ${Pt===e?"is-on":""}`,onClick:()=>Yo(e)},a)),!J&&U.length>0?t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"chip-sep","aria-hidden":"true"}),t.default.createElement("button",{type:"button",className:`chip ${ft?"":"is-on"}`,onClick:()=>Zt("")},"\u5168\u90E8\u7C7B\u578B"),U.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.color,className:`chip ${ft===e.id?"is-on":""}`,onClick:()=>Zt(a=>a===e.id?"":e.id)},t.default.createElement("span",{className:"chip-dot","aria-hidden":"true"}),t.default.createElement("span",null,e.name))),t.default.createElement("button",{type:"button",className:`chip ${ft==="__ungrouped__"?"is-on":""}`,onClick:()=>Zt(e=>e==="__ungrouped__"?"":"__ungrouped__")},"\u672A\u5206\u7C7B")):null),J?null:t.default.createElement("div",{className:"filter-arrange"},t.default.createElement("label",{className:"group-select-wrap"},t.default.createElement("span",null,"\u6392\u5E03"),t.default.createElement("select",{className:"group-select",value:jt,onChange:e=>Bs(e.target.value),"aria-label":"\u5355\u96C6\u6392\u5E03\u65B9\u5F0F"},rn.map(e=>t.default.createElement("option",{key:e.id,value:e.id},e.label)))))),tt==="all"&&!j&&Hn.length>0?t.default.createElement("section",{className:"continue"},t.default.createElement("h2",null,"\u63A5\u7740\u542C"),t.default.createElement("div",{className:"continue-row"},Hn.map(e=>{let a=Xn(e);return t.default.createElement("button",{key:e.id,className:`continue-card ${Z?.id===e.id?"is-current":""}`,onClick:()=>qa(e,!0)},t.default.createElement(za,{item:e,size:64}),t.default.createElement("div",{className:"continue-text"},t.default.createElement("div",{className:"continue-title"},e.title),t.default.createElement("div",{className:"continue-meta"},e.artist),t.default.createElement("div",{className:"mini-track"},t.default.createElement("div",{style:{width:`${a}%`}}))))}))):null,j.trim().length>=2&&Xo.length>0?t.default.createElement("section",{className:"search-hits"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",null,"\u5B57\u5E55\u5339\u914D"),t.default.createElement("span",{className:"col-duration"},Xo.length)),Xo.map(e=>t.default.createElement("button",{key:`${e.episodeId}-${e.lineId}`,className:"hit-row",onClick:()=>Hs(e)},t.default.createElement("span",{className:"hit-time"},et(e.start)),t.default.createElement("span",{className:"hit-text"},e.text),t.default.createElement("span",{className:"hit-title"},e.title)))):null,J?t.default.createElement("div",{className:"folder-bar"},t.default.createElement("nav",{className:"crumbs","aria-label":"\u76EE\u5F55"},xa.map((e,a)=>t.default.createElement("span",{key:e.rel||"root",className:"crumb-item"},a>0?t.default.createElement("span",{className:"crumb-sep"},"/"):t.default.createElement(G,{name:"folder",size:14}),t.default.createElement("button",{className:`crumb ${a===xa.length-1?"is-current":""}`,onClick:()=>Yt(e.rel),disabled:a===xa.length-1},e.label)))),t.default.createElement("div",{className:"folder-bar-actions"},ye.length>0?Bt.length>0?t.default.createElement("button",{type:"button",className:"folder-bar-status is-running",onClick:()=>Ht(!0),title:"\u70B9\u51FB\u67E5\u770B\u8F6C\u5199\u4EFB\u52A1\u961F\u5217"},"\u961F\u5217\u4E2D ",Bt.length," \u96C6"):pt.length>0?t.default.createElement("span",{className:"folder-bar-status"},"\u672A\u542C\u5199 ",pt.length," / ",ye.length," \u96C6"):t.default.createElement("span",{className:"folder-bar-status"},"\u5DF2\u5168\u90E8\u542C\u5199\uFF08",ye.length," \u96C6\uFF09"):null,t.default.createElement("button",{type:"button",className:`btn ${pt.length>0?"primary":""} folder-transcribe-btn`,onClick:di,disabled:D||ye.length===0,title:ye.length===0?"\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u97F3\u9891":pt.length>0?`\u6279\u91CF\u542C\u5199\u5F53\u524D\u6587\u4EF6\u5939\u4E0B\u672A\u8F6C\u5199\u7684 ${pt.length} \u96C6\uFF08\u542B\u5B50\u6587\u4EF6\u5939\uFF09`:Bt.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4EFB\u52A1":"\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199"},t.default.createElement(G,{name:"wave",size:14}),t.default.createElement("span",null,D?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199"),pt.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},pt.length):null),t.default.createElement("button",{type:"button",className:`btn ${ct.length>0?"is-translate":""} folder-transcribe-btn`,onClick:pi,disabled:D||ye.length===0,title:ye.length===0?"\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u97F3\u9891":ct.length>0?`\u4E00\u952E\u5B8C\u6210\u5F53\u524D\u6587\u4EF6\u5939\uFF08\u542B\u5B50\u6587\u4EF6\u5939\uFF09\u7684\u542C\u5199\u4E0E${_o}\u7FFB\u8BD1\uFF0C\u5F85\u5904\u7406 ${ct.length} \u96C6`:Bt.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4E0E\u7FFB\u8BD1\u4EFB\u52A1":`\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\u548C${_o}\u8BD1\u6587\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199\u52A0\u7FFB\u8BD1`},t.default.createElement(G,{name:"translate",size:14}),t.default.createElement("span",null,D?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199\u52A0\u7FFB\u8BD1"),ct.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},ct.length):null))):null,t.default.createElement("section",{className:"list-section"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",{className:"col-index"},"#"),t.default.createElement("span",null,"\u5355\u96C6"),t.default.createElement("span",{className:"col-duration"},"\u65F6\u957F"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress"},"\u8FDB\u5EA6")),!Qt&&J&&wa.length>0&&!j?t.default.createElement("div",{className:"folder-rows"},wa.map(e=>t.default.createElement("button",{key:e.rel,className:"row folder-row",onClick:()=>Yt(e.rel),title:e.name},t.default.createElement("span",{className:"col-index row-index"},t.default.createElement(G,{name:"folder",size:16})),t.default.createElement("span",{className:"row-main"},t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},e.name),t.default.createElement("span",{className:"row-meta"},e.count," \u4E2A\u97F3\u9891 \xB7 \u70B9\u8FDB\u53BB\u53EA\u770B\u8FD9\u4E2A\u6587\u4EF6\u5939"))),t.default.createElement("span",{className:"col-duration row-duration"},"\u203A"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress","aria-hidden":"true"})))):null,Qt?t.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u2026"):bt.length===0&&!(J&&wa.length>0&&!j)?t.default.createElement("div",{className:"empty"},t.default.createElement("p",null,n.length===0?"\u5A92\u4F53\u5E93\u8FD8\u662F\u7A7A\u7684":"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u96C6"),t.default.createElement("p",{className:"empty-hint"},n.length===0?"\u6DFB\u52A0\u4E00\u4E2A\u5B58\u653E\u64AD\u5BA2\u97F3\u9891\u7684\u6587\u4EF6\u5939\uFF0CPodwave \u4F1A\u81EA\u52A8\u5217\u51FA\u6240\u6709\u5355\u96C6\u3002":J?`\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u76F4\u63A5\u653E\u5728\u8FD9\u91CC\u7684\u97F3\u9891${wa.length?"\uFF0C\u70B9\u4E0A\u9762\u7684\u5B50\u6587\u4EF6\u5939\u8FDB\u53BB\u770B\u770B":"\u3002"}`:"\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u5207\u56DE\u5168\u90E8\u5355\u96C6\u3002"),n.length===0?t.default.createElement("button",{className:"btn primary",onClick:()=>ko(!0)},"\u6DFB\u52A0\u6587\u4EF6\u5939"):null,n.length>0&&J?t.default.createElement("button",{className:"btn",onClick:()=>vt("")},"\u6E05\u9664\u6587\u4EF6\u5939\u7B5B\u9009"):null):!J&&jt!=="none"&&_n.length>0?t.default.createElement("div",{className:"episode-groups"},_n.map(e=>{let a=!!wo[e.key];return t.default.createElement("div",{key:e.key,className:`episode-group ${a?"is-collapsed":""}`},t.default.createElement("button",{type:"button",className:"episode-group-head","data-tag-color":e.color||void 0,onClick:()=>Qe(i=>({...i,[e.key]:!i[e.key]}))},t.default.createElement("span",{className:"episode-group-chevron","aria-hidden":"true"},t.default.createElement(G,{name:"chevron-right",size:13})),e.color?t.default.createElement("span",{className:"episode-group-dot","aria-hidden":"true"}):null,t.default.createElement("span",{className:"episode-group-title"},e.label),t.default.createElement("span",{className:"episode-group-count"},e.items.length," \u96C6")),a?null:t.default.createElement(Ns,{visible:e.items,progress:ue,currentId:Z?.id,playing:Ut,batchMode:ua,selected:st,onOpenEpisode:qa,onToggleSelected:Mn,onToggleFavorite:jn}))})):t.default.createElement(Ns,{visible:bt,progress:ue,currentId:Z?.id,playing:Ut,batchMode:ua,selected:st,onOpenEpisode:qa,onToggleSelected:Mn,onToggleFavorite:jn})))),At&&Z&&!de?t.default.createElement(Sr,{transcript:ne,status:_e,progress:dt?.progress,stage:dt?.stage,chunks:dt?.chunks,queued:dt?.queued,elapsed:La,editingId:no,draft:va,onDraftChange:To,onEditLine:Tn,onSaveLine:Dn,onCancelEdit:()=>Mo(null),onSplitLine:En,onMergeLine:Pn,onValidate:In,onResegment:Ln,issues:dr,onCancel:Ar,error:sr,position:xt,fontSize:$o,onFontSize:hn,width:se.width,height:se.height,onResize:bn,onSeek:Mt,onClose:()=>Nt(!1),onStart:Wa,target:xe,job:X,onChangeTarget:Fn,onTranslate:An,onRetranslate:On,onRetranslateLine:Bn,onOpenSettings:()=>S("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")}):null,oo?t.default.createElement("section",{className:"jobs-panel"},t.default.createElement("header",{className:"jobs-head"},t.default.createElement("h3",null,"\u8F6C\u5199\u4EFB\u52A1"),t.default.createElement("button",{className:"mini-link",onClick:()=>Ht(!1)},"\u5173\u95ED")),t.default.createElement("div",{className:"jobs-body"},zt.length===0?t.default.createElement("p",{className:"jobs-empty"},"\u8FD8\u6CA1\u6709\u4EFB\u52A1\u3002\u70B9\u300C\u8F6C\u5199\u5B57\u5E55\u300D\uFF0C\u6216\u5728\u4E0B\u9762\u6279\u91CF\u8F6C\u5199\u672A\u8F6C\u5199\u7684\u5355\u96C6\u3002"):zt.map(e=>t.default.createElement("div",{key:e.key,className:`job-row job-${e.status}`},t.default.createElement("div",{className:"job-main"},t.default.createElement("span",{className:"job-title"},e.episodeTitle||e.episodeId),t.default.createElement("span",{className:"job-meta"},ks(e)),e.status==="running"&&e.progress?.percent!=null?t.default.createElement("span",{className:"job-bar"},t.default.createElement("span",{style:{width:`${e.progress.percent}%`}})):null),t.default.createElement("div",{className:"job-actions"},["queued","running","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Or(e,"cancel")},"\u53D6\u6D88"):null,e.status==="error"||e.status==="interrupted"||e.status==="cancelled"?t.default.createElement("button",{className:"mini-link",onClick:()=>Or(e,"retry")},"\u91CD\u8BD5"):null,["done","error","cancelled","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Or(e,"clear")},"\u6E05\u9664"):null)))),t.default.createElement("footer",{className:"jobs-foot"},t.default.createElement("button",{className:"btn primary",disabled:!jo.length,onClick:()=>Ot(jo.map(e=>e.id))},"\u8F6C\u5199\u5F53\u524D\u89C6\u56FE\u672A\u8F6C\u5199\u7684 ",jo.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",disabled:!st.length,onClick:()=>Ot(st)},"\u8F6C\u5199\u5DF2\u9009 ",st.length," \u96C6"))):null,t.default.createElement("footer",{className:"player"},t.default.createElement("div",{className:"seek-wrap",ref:ln,role:"slider",tabIndex:0,"aria-label":"\u64AD\u653E\u8FDB\u5EA6","aria-valuemin":0,"aria-valuemax":Math.round(rt||0),"aria-valuenow":Math.round(xt||0),"aria-valuetext":`${et(xt)} / ${et(rt)}`,onPointerDown:Vs,onPointerMove:Ks,onPointerUp:Kn,onPointerCancel:Kn,onKeyDown:Ws},t.default.createElement("div",{className:"seek-ticks","aria-hidden":"true"}),t.default.createElement("div",{className:"seek-track"},t.default.createElement("div",{className:"seek-fill",style:{width:`${rt?Math.min(100,Math.max(0,xt/rt*100)):0}%`}})),t.default.createElement("div",{className:"seek-thumb",style:{left:`${rt?Math.min(100,Math.max(0,xt/rt*100)):0}%`}})),t.default.createElement("div",{className:"player-body"},t.default.createElement("div",{className:"now"},Z?t.default.createElement("button",{className:"now-open",onClick:()=>lt(Z.id),"aria-label":"\u6253\u5F00\u5F53\u524D\u5355\u96C6\u8BE6\u60C5",title:"\u6253\u5F00\u8BE6\u60C5"},t.default.createElement(za,{item:Z,size:48}),t.default.createElement("div",{className:"now-text"},t.default.createElement("div",{className:"now-title",title:Z.title},Z.title),t.default.createElement("div",{className:"now-artist"},Z.artist))):t.default.createElement("div",{className:"now-empty"},"\u9009\u62E9\u4E00\u96C6\u5F00\u59CB\u64AD\u653E")),t.default.createElement("div",{className:"transport"},t.default.createElement("button",{className:"icon-btn",title:"\u4E0A\u4E00\u96C6",onClick:()=>Fr(-1)},t.default.createElement(G,{name:"prev"})),t.default.createElement("button",{className:"skip-btn",title:"\u540E\u9000 15 \u79D2",onClick:()=>Ja(-15)},"\u221215"),t.default.createElement("button",{className:"play-btn",onClick:Na,disabled:!Z&&bt.length===0,title:"\u64AD\u653E/\u6682\u505C (\u7A7A\u683C)"},t.default.createElement(G,{name:Ut?"pause":"play",size:20})),t.default.createElement("button",{className:"skip-btn",title:"\u524D\u8FDB 15 \u79D2",onClick:()=>Ja(15)},"+15"),t.default.createElement("button",{className:"icon-btn",title:"\u4E0B\u4E00\u96C6",onClick:()=>Fr(1)},t.default.createElement(G,{name:"next"}))),t.default.createElement("div",{className:"player-right"},t.default.createElement("button",{className:`subs-btn ${(de?na:At)?"active":""}`,disabled:!Z,onClick:As,title:(de?na:At)?"\u6536\u8D77\u5B57\u5E55\u9762\u677F":"\u5C55\u5F00\u5B57\u5E55\u9762\u677F"},t.default.createElement(G,{name:"wave",size:15}),t.default.createElement("span",null,ne?"\u5B57\u5E55":_e==="queued"||_e==="running"?"\u8F6C\u5199\u4E2D":"\u8F6C\u5199")),t.default.createElement("span",{className:"time"},et(xt)," / ",et(rt)),t.default.createElement("span",{className:"rate-wrap"},t.default.createElement("button",{className:"rate-btn",onClick:()=>{m(!1),ve(e=>!e)},title:"\u64AD\u653E\u901F\u5EA6","aria-haspopup":"menu","aria-expanded":ee},Ae.rate,"\xD7"),ee?t.default.createElement("span",{className:"rate-menu",role:"menu"},Ai.map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":e===Ae.rate,className:e===Ae.rate?"is-on":"",onClick:()=>qs(e)},e,"\xD7"))):null),t.default.createElement("span",{className:"sleep-wrap"},t.default.createElement("button",{className:`rate-btn sleep-btn ${Ne?"active":""}`,onClick:()=>{ve(!1),m(e=>!e)},title:"\u7761\u7720\u5B9A\u65F6","aria-haspopup":"menu","aria-expanded":Ze},t.default.createElement(G,{name:"moon",size:14}),Ne?t.default.createElement("span",{className:"sleep-left"},et(ae)):null),Ze?t.default.createElement("span",{className:"sleep-menu",role:"menu"},t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":!Ne&&Ke!==-1,className:!Ne&&Ke!==-1?"is-on":"",onClick:()=>jr("off")},"\u5173\u95ED"),[15,30,45,60].map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":Ke===e,className:Ke===e?"is-on":"",onClick:()=>jr(e)},e," \u5206\u949F")),t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":Ke===-1,className:Ke===-1?"is-on":"",onClick:()=>jr("end")},"\u672C\u96C6\u7ED3\u675F")):null),t.default.createElement("button",{className:"icon-btn",onClick:Js,title:"\u9759\u97F3"},t.default.createElement(G,{name:Ae.volume>0?"volume":"mute"})),t.default.createElement("input",{className:"volume",type:"range",min:0,max:1,step:.05,value:Ae.volume,onChange:e=>yr(Number(e.target.value)),"aria-label":"\u97F3\u91CF"})))),Rt?t.default.createElement(qr,{folders:u,folderNames:v,items:n,onClose:()=>ko(!1),onSubmit:Rs,onPick:ei,onRemoveFolder:qn,onRescan:Qs,onDropFiles:Wn}):null,ea?t.default.createElement("div",{className:"toast"},ea):null,me!=="idle"&&!io&&!he?t.default.createElement(Gr,{lines:Ba,draft:pa,displayMode:Ha,onDisplayMode:Ls,status:me,error:pr,device:cr,count:Ba.length,elapsed:Fa?Math.max(0,Math.round((ja-Fa)/1e3)):0,fontSize:$o,level:Er,hint:Ua,onStop:$n,onSave:Bo,onClose:()=>Bo(!1)}):null,t.default.createElement(Zr,null),t.default.createElement("audio",{ref:De,preload:"metadata",onPlay:()=>Qo(!0),onPause:()=>{Qo(!1);let e=De.current;ie.current&&e&&e.currentTime>0&&!e.ended&&Fo(ie.current.id,e.currentTime,e.duration||St.current,!0)},onTimeUpdate:Xs,onLoadedMetadata:Gs,onEnded:Ys,onError:()=>{Qo(!1),S("\u8FD9\u4E2A\u6587\u4EF6\u65E0\u6CD5\u64AD\u653E")}}))}var o=ut(require("react"),1);var tr="0.16.0";var K="/podwave/api";async function Se(r){let s=await fetch(r),n=await s.json().catch(()=>({}));if(!s.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 ${s.status}`);return n}async function Be(r,s,n){let p=await fetch(r,{method:s,headers:{"content-type":"application/json"},body:JSON.stringify(n??{})}),u=await p.json().catch(()=>({}));if(!p.ok)throw new Error(u.error||`\u8BF7\u6C42\u5931\u8D25 ${p.status}`);return u}function Bi(r){let s=Math.max(0,Math.round(Number(r)||0)),n=Math.floor(s/3600),p=Math.floor(s%3600/60);return n>0?`${n} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function Gt(r){let s=Number(r)||0;return s?s<1024**2?`${Math.round(s/1024)} KB`:s<1024**3?`${(s/1024**2).toFixed(1)} MB`:`${(s/1024**3).toFixed(1)} GB`:"0 B"}function Fi(r){if(!r)return"";let s=new Date(r),n=p=>String(p).padStart(2,"0");return`${s.getFullYear()}-${n(s.getMonth()+1)}-${n(s.getDate())} ${n(s.getHours())}:${n(s.getMinutes())}`}function ji(r){let s=r?.projectDir;return s?r?.projectKind==="workspace"?`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 models/\uFF08${s}\uFF09`:`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u63D2\u4EF6\u76EE\u5F55\uFF08${s}\uFF09`:"\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u6570\u636E\u76EE\u5F55\u91CC"}function Ui(r){return r?.projectKind==="workspace"?"\u7528\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u7528\u9879\u76EE\u6587\u4EF6\u5939"}function _i(r){return r?.custom?"\u81EA\u5B9A\u4E49\u4F4D\u7F6E":r?.projectDir&&r.dir===r.projectDir?r.projectKind==="workspace"?"\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u9879\u76EE\u6587\u4EF6\u5939":r?.legacyDir&&r.dir===r.legacyDir?"\u539F\u6709\u7684 ~/.podwave/models":"\u9ED8\u8BA4\u4F4D\u7F6E"}var $s=[{id:"cloud",title:"\u7701\u5FC3\u4E91\u7AEF",tag:"\u63A8\u8350",desc:"\u514D\u4E0B\u8F7D\u5927\u6A21\u578B\uFF0C\u76F4\u63A5\u590D\u7528 DSH \u5DF2\u63A5\u8D26\u53F7\u4E0E\u6A21\u578B\uFF0C\u5F00\u7BB1\u5373\u7528\u3002"},{id:"offline",title:"\u5B8C\u5168\u79BB\u7EBF\u514D\u8D39",tag:"\u96F6\u8D39\u7528",desc:"\u97F3\u9891\u4E0E\u5B57\u5E55\u4E0D\u51FA\u672C\u673A\uFF0C\u4F7F\u7528\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u4E0E\u672C\u5730\u7FFB\u8BD1\u6A21\u578B\u3002"},{id:"hybrid",title:"\u7701\u94B1\u6DF7\u5408",tag:"\u5747\u8861",desc:"\u672C\u5730\u514D\u8D39\u8F6C\u5199 + DSH \u5F53\u524D\u6A21\u578B\u9AD8\u8D28\u91CF\u7FFB\u8BD1\u3002"}];function sn(){let{theme:r,mode:s,systemTheme:n,setMode:p}=Ra(),[u,g]=(0,o.useState)("api"),[v,y]=(0,o.useState)("auto"),[h,C]=(0,o.useState)("dsh"),[$,T]=(0,o.useState)(""),[P,D]=(0,o.useState)({defaultSelection:null,providers:[]}),[k,O]=(0,o.useState)(!1),[U,q]=(0,o.useState)("zh"),[R,V]=(0,o.useState)(!0),[Pe,Me]=(0,o.useState)(!0),[Fe,Le]=(0,o.useState)(!0),[je,ce]=(0,o.useState)(""),[be,ze]=(0,o.useState)(null),[Te,Ve]=(0,o.useState)("https://api.deepseek.com"),[te,le]=(0,o.useState)("deepseek-chat"),[L,_]=(0,o.useState)(""),[Y,ke]=(0,o.useState)([]),[Ie,oe]=(0,o.useState)(!1),[re,Ge]=(0,o.useState)(""),[ue,Dt]=(0,o.useState)(!1),[Ue,ge]=(0,o.useState)(""),[Ae,x]=(0,o.useState)([]),[ee,ve]=(0,o.useState)(!0),[Ye,at]=(0,o.useState)("bilingual"),[Ke,We]=(0,o.useState)("auto"),[Ne,B]=(0,o.useState)(!0),[ae,we]=(0,o.useState)(!1),[Ze,m]=(0,o.useState)(.78),[j,Et]=(0,o.useState)(18),[Xo,Go]=(0,o.useState)(15),[ho,or]=(0,o.useState)(780),[tt,bo]=(0,o.useState)(""),J=(0,o.useRef)(0),[vt,ar]=(0,o.useState)(!1),[Yt,Pt]=(0,o.useState)(""),[Yo,ft]=(0,o.useState)(15),[Zt,jt]=(0,o.useState)(!0),[Zo,wo]=(0,o.useState)([]),[Qe,qe]=(0,o.useState)(null),[lt,Z]=(0,o.useState)(""),[xo,Ut]=(0,o.useState)(!1),[Qo,xt]=(0,o.useState)({asrModel:"",translateModel:""}),[Lt,rt]=(0,o.useState)(""),[yo,Qt]=(0,o.useState)(""),[nt,Rt]=(0,o.useState)(null),[ko,Ro]=(0,o.useState)({showSidebarPanel:!0}),[Oe,ea]=(0,o.useState)({mode:"copy",orphans:0,orphanBytes:0}),[ta,ne]=(0,o.useState)([]),[It,_e]=(0,o.useState)(""),[No,rr]=(0,o.useState)(0),[oa,yt]=(0,o.useState)(0),[Ma,Ta]=(0,o.useState)({files:0,bytes:0}),[$o,Da]=(0,o.useState)(!1),[se,aa]=(0,o.useState)(null),[Ea,ra]=(0,o.useState)(null),[Pa,nr]=(0,o.useState)(null),[zo,La]=(0,o.useState)(!1),[eo,sr]=(0,o.useState)("auto"),[kt,At]=(0,o.useState)(!1),[Nt,na]=(0,o.useState)(null),[sa,ia]=(0,o.useState)(!1),[Co,xe]=(0,o.useState)(""),[la,da]=(0,o.useState)(""),[ir,X]=(0,o.useState)(""),$t=(0,o.useRef)(0),fe=(0,o.useCallback)(l=>{da(l),window.clearTimeout($t.current),$t.current=window.setTimeout(()=>da(""),2400)},[]),Ia=(0,o.useCallback)(async()=>{try{let d=(await navigator.mediaDevices.enumerateDevices()).filter(N=>N.kind==="audioinput");return x(d),d}catch{return[]}},[]),pa=(0,o.useCallback)(async()=>{try{let[l,d,N,he,ot,Lo,ma,Pr,gr,Re,_a,Ha]=await Promise.all([Se(`${K}/history`),Se(`${K}/live/history`).catch(()=>({items:[]})),Se(`${K}/models`),Se(`${K}/translate/settings`),Se(`${K}/ui-settings`),Se(`${K}/transcribe/settings`),Se(`${K}/import/settings`),Se(`${K}/setup`),Se(`${K}/update`),Se(`${K}/live`),Se(`${K}/xyz/cache`).catch(()=>({files:0,bytes:0})),Se(`${K}/dsh/models`).catch(()=>({defaultSelection:null,providers:[]}))]);D({defaultSelection:Ha?.defaultSelection||null,providers:Array.isArray(Ha?.providers)?Ha.providers:[]}),Ta({files:Number(_a?.files)||0,bytes:Number(_a?.bytes)||0}),aa(Pr),na(gr),Pr?.job?.status==="running"&&At(!0),ea({mode:ma.mode||"copy",orphans:ma.orphans||0,orphanBytes:ma.orphanBytes||0}),Ro({showSidebarPanel:ot?.showSidebarPanel!==!1}),Me(ot?.autoShowTranslation!==!1),ar(ot?.advancedOpen===!0),Pt((Lo.hotwords||[]).join(" ")),ft(Lo.chunkMinutes||15),jt(Lo.diarize!==!1),g(Lo.provider||"api"),y(Lo.asrChannel||"auto"),Le(Lo.realtime!==!1),ge(Re?.deviceId||""),ve(Re?.saveOnStop!==!1),at(["original","bilingual","translation"].includes(Re?.displayMode)?Re.displayMode:"bilingual"),We(Re?.source||"auto"),B(Re?.tap?.supported!==!1),we(!!Re?.draft?.available),Number.isFinite(Number(Re?.opacity))&&m(Number(Re.opacity)),Number.isFinite(Number(Re?.fontSize))&&Et(Number(Re.fontSize)),Number.isFinite(Number(Re?.translationFontSize))&&Go(Number(Re.translationFontSize)),Number.isFinite(Number(Re?.width))&&or(Number(Re.width)),Ia(),ne(l.items||[]),_e(l.dir||""),rr(Number(l.bytes)||0),yt(Array.isArray(d?.items)?d.items.length:0),wo(N.models||[]),qe(N.storage||null),Z(N.storage?.dir||""),xt(N.config||{asrModel:"",translateModel:""}),Rt(N.transcribe||null),rt(N.config?.asrModel||""),Qt(N.config?.translateModel||""),ze(he),C(he.provider||"dsh"),T(he.dshRoute||""),q(he.target==="en"?"en":"zh"),V(he.autoAfterTranscribe!==!1),Ve(he.apiBase||"https://api.deepseek.com"),le(he.apiModel||"deepseek-chat"),_(""),X(""),he.provider==="api"&&Be(`${K}/translate/models`,"POST",{base:he.apiBase,key:void 0}).then(Io=>{let De=Array.isArray(Io?.models)?Io.models:[];ke(De),Ge(De.length?`\u5DF2\u53D1\u73B0 ${De.length} \u4E2A\u6A21\u578B`:"")}).catch(()=>{})}catch(l){X(l.message)}},[Ia]);(0,o.useEffect)(()=>{pa()},[pa]),(0,o.useEffect)(()=>{let l=!1;return Se(`${K}/setup/plan?source=${eo}&mode=${u==="local"||h==="local"?"local":"basic"}`).then(N=>{l||ra(N)}).catch(()=>{}),()=>{l=!0}},[eo,u,h,se?.job?.status]),(0,o.useEffect)(()=>{if(!kt&&se?.job?.status!=="running")return;let l=window.setInterval(async()=>{try{let d=await Se(`${K}/setup`);aa(d),d.job?.status!=="running"&&(At(!1),pa())}catch{}},2500);return()=>window.clearInterval(l)},[kt,se?.job?.status,pa]);let Aa=u==="api"&&h==="dsh"?"cloud":u==="local"&&h==="local"?"offline":u==="local"&&h==="dsh"?"hybrid":"custom",lr=async l=>{if(!je){ce(l),X("");try{let d=await Be(`${K}/preset`,"POST",{preset:l});d.transcribe&&(g(d.transcribe.provider||"api"),d.transcribe.runtime&&Rt(d.transcribe.runtime)),d.translate&&(ze(d.translate),C(d.translate.provider||"dsh"),V(d.translate.autoAfterTranscribe!==!1)),d.models&&(xt(d.models.config||{asrModel:"",translateModel:""}),rt(d.models.config?.asrModel||""),Qt(d.models.config?.translateModel||""),wo(d.models.models||[]),qe(d.models.storage||null));let N=$s.find(he=>he.id===l)?.title||l;fe(`\u5DF2\u5207\u6362\u5230\u300C${N}\u300D`)}catch(d){X(d.message)}finally{ce("")}}},to=async(l,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{X("");try{let N=await Be(`${K}/transcribe/settings`,"PUT",l);N.provider&&g(N.provider),N.asrChannel&&y(N.asrChannel),typeof N.realtime=="boolean"&&Le(N.realtime),typeof N.diarize=="boolean"&&jt(N.diarize),Number.isFinite(Number(N.chunkMinutes))&&ft(Number(N.chunkMinutes)),Array.isArray(N.hotwords)&&Pt(N.hotwords.join(" ")),N.runtime&&Rt(N.runtime),d&&fe(d)}catch(N){X(N.message)}},_t=async(l,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{X("");try{let N=await Be(`${K}/translate/settings`,"PUT",l);return ze(N),C(N.provider||"dsh"),typeof N.dshRoute=="string"&&T(N.dshRoute),q(N.target==="en"?"en":"zh"),V(N.autoAfterTranscribe!==!1),N.apiBase&&Ve(N.apiBase),N.apiModel&&le(N.apiModel),d&&fe(d),N}catch(N){return X(N.message),null}},So=async(l,d="")=>{try{let N=await Be(`${K}/ui-settings`,"PUT",l);typeof N?.showSidebarPanel=="boolean"&&Ro({showSidebarPanel:N.showSidebarPanel}),typeof N?.autoShowTranslation=="boolean"&&Me(N.autoShowTranslation),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:N})),d&&fe(d)}catch(N){X(N.message)}},dt=async(l,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{X("");try{let N=await Be(`${K}/live/settings`,"PUT",l);typeof N.saveOnStop=="boolean"&&ve(N.saveOnStop),["original","bilingual","translation"].includes(N.displayMode)&&at(N.displayMode),N.source&&We(N.source),typeof N.deviceId=="string"&&ge(N.deviceId),d&&fe(d)}catch(N){X(N.message)}},ca=async()=>{let l=L.trim();if(!l)return;xe("key");let d=await _t({apiKey:l},"API Key \u5DF2\u4FDD\u5B58");xe(""),d&&(_(""),Se(`${K}/transcribe/settings`).then(N=>{N?.runtime&&Rt(N.runtime)}).catch(()=>{}))},oo=async(l=Te,d=te)=>{let N=String(l||"").trim(),he=String(d||"").trim(),ot={};N&&(ot.apiBase=N),he&&he!=="__saved"&&(ot.apiModel=he),Object.keys(ot).length&&await _t(ot,"\u7F51\u5173\u8BBE\u7F6E\u5DF2\u4FDD\u5B58")},Ht=async()=>{let l=Yt.split(/[\s,，、]+/).map(d=>d.trim()).filter(Boolean).slice(0,500);await to({hotwords:l},"\u70ED\u8BCD\u5DF2\u4FDD\u5B58")},zt=async l=>{X("");try{let d=await Be(`${K}/models`,"PUT",l);xt(d.config),rt(d.config?.asrModel||""),Qt(d.config?.translateModel||""),wo(d.models||[]),Rt(d.transcribe||null),d.translate&&ze(d.translate),fe("\u6A21\u578B\u5DF2\u5207\u6362")}catch(d){X(d.message)}},ao=l=>{Number.isFinite(Number(l.opacity))&&m(Number(l.opacity)),Number.isFinite(Number(l.fontSize))&&Et(Number(l.fontSize)),Number.isFinite(Number(l.translationFontSize))&&Go(Number(l.translationFontSize)),Number.isFinite(Number(l.width))&&or(Number(l.width)),window.clearTimeout(J.current),J.current=window.setTimeout(()=>{Be(`${K}/live/settings`,"PUT",l).catch(d=>X(d.message))},300)},ua=async()=>{bo("\u6B63\u5728\u8BF7\u6C42\u97F3\u9891\u8BBE\u5907\u6743\u9650\u2026");try{let d=await navigator.mediaDevices.getUserMedia({audio:!0});for(let N of d.getTracks())N.stop()}catch(d){bo(`\u65E0\u6CD5\u8BFB\u53D6\u97F3\u9891\u8BBE\u5907\uFF1A${d.message||d}`);return}let l=await Ia();bo(l.length?`\u627E\u5230 ${l.length} \u4E2A\u97F3\u9891\u8F93\u5165\u8BBE\u5907`:"\u672A\u53D1\u73B0\u97F3\u9891\u8F93\u5165\u8BBE\u5907")},ga=async(l="basic")=>{X(""),At(!0);try{await Be(`${K}/setup/install`,"POST",{source:eo,mode:l});let d=await Se(`${K}/setup`);aa(d),fe(l==="local"?"\u5F00\u59CB\u4E0B\u8F7D\u79BB\u7EBF\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u2026":"\u5F00\u59CB\u5B89\u88C5\u57FA\u7840\u7EC4\u4EF6\u2026")}catch(d){At(!1),X(d.message)}},st=async()=>{try{await Be(`${K}/setup/cancel`,"POST",{}),fe("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u5B89\u88C5")}catch(l){X(l.message)}},ro=async()=>{La(!0);try{let l=await Se(`${K}/setup/verify`);nr(l),fe(l.ok?"\u73AF\u5883\u68C0\u67E5\u5168\u90E8\u901A\u8FC7":"\u90E8\u5206\u68C0\u67E5\u9879\u672A\u901A\u8FC7")}catch(l){fe(l.message||"\u68C0\u67E5\u5931\u8D25")}finally{La(!1)}},no=async()=>{try{let l=await Se(`${K}/setup/diagnose`),d=JSON.stringify(l,null,2);try{await navigator.clipboard.writeText(d)}catch{let N=document.createElement("textarea");N.value=d,N.style.position="fixed",N.style.opacity="0",document.body.appendChild(N),N.select(),document.execCommand("copy"),N.remove()}fe("\u8BCA\u65AD\u4FE1\u606F\u5DF2\u590D\u5236")}catch(l){fe(l.message||"\u590D\u5236\u5931\u8D25")}},Mo=async()=>{O(!0);try{let[l,d,N]=await Promise.all([Se(`${K}/dsh/models?force=1`),Se(`${K}/transcribe/settings`).catch(()=>null),Se(`${K}/translate/settings`).catch(()=>null)]);D({defaultSelection:l?.defaultSelection||null,providers:Array.isArray(l?.providers)?l.providers:[]}),d?.runtime&&Rt(d.runtime),d?.asrChannel&&y(d.asrChannel),N&&ze(N),fe("\u5DF2\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868")}catch(l){X(l.message||"\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{O(!1)}},va=async()=>{oe(!0),Ge("");try{let l=await Be(`${K}/translate/models`,"POST",{base:Te,key:L.trim()||void 0}),d=Array.isArray(l?.models)?l.models:[];ke(d),Ge(d.length?`\u5DF2\u53D1\u73B0 ${d.length} \u4E2A\u6A21\u578B`:"\u8BE5\u5730\u5740\u672A\u8FD4\u56DE\u6A21\u578B\u5217\u8868\uFF0C\u53EF\u624B\u52A8\u8F93\u5165")}catch(l){Ge(l.message||"\u83B7\u53D6\u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{oe(!1)}},To=async(l,d=!0)=>{Ut(!0),X("");try{let N=await Be(`${K}/models/dir`,"POST",{dir:l,move:d});qe(N.storage||null),wo(N.models||[]),Z(N.storage?.dir||"");let he=(N.moved||[]).length;fe(he?`\u5DF2\u8FC1\u79FB ${he} \u4E2A\u6A21\u578B`:"\u6A21\u578B\u76EE\u5F55\u5DF2\u66F4\u65B0")}catch(N){X(N.message)}finally{Ut(!1)}},dr=async l=>{xe(`model:${l}`),X("");try{let d=await Be(`${K}/models/remove`,"POST",{name:l});qe(d||null),wo(d.models||[]),fe(`\u5DF2\u5220\u9664 ${l}`)}catch(d){X(d.message)}finally{xe("")}},Oa=async l=>{X("");try{let d=await Be(`${K}/import/settings`,"PUT",{mode:l});ea(N=>({...N,mode:d.mode})),fe("\u5BFC\u5165\u65B9\u5F0F\u5DF2\u4FDD\u5B58")}catch(d){X(d.message)}},me=async()=>{if(Oe.orphans&&await it({title:"\u6E05\u7406\u5BFC\u5165\u526F\u672C",message:`\u6E05\u7406 ${Oe.orphans} \u4E2A\u672A\u5F15\u7528\u7684\u5BFC\u5165\u526F\u672C\uFF1F\u4E0D\u4F1A\u5F71\u54CD\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u6E05\u7406"})){xe("imports");try{let l=await Be(`${K}/imports/orphans`,"DELETE",{});ea(d=>({...d,orphans:0,orphanBytes:0})),fe(`\u5DF2\u6E05\u7406 ${l.removed||0} \u4E2A\u526F\u672C`)}catch(l){X(l.message)}finally{xe("")}}},Ct=async()=>{ia(!0);try{na(await Se(`${K}/update?force=1`))}catch{fe("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}finally{ia(!1)}},Ba=()=>{let l=!vt;ar(l),Be(`${K}/ui-settings`,"PUT",{advancedOpen:l}).catch(()=>{})},mt=Zo.length?Zo:[{name:Qo.asrModel||"moss-transcribe-diarize",kind:"asr",ready:!!nt?.modelReady},{name:Qo.translateModel||"hy-mt3-1.8b-4bit",kind:"translate",ready:!!be?.localReady}],pr=l=>l.kind||(/asr|sensevoice|sherpa|moss/i.test(l.name)?"asr":/^hy-mt/i.test(l.name)?"translate":""),Vt=mt.filter(l=>pr(l)==="asr"&&l.ready!==!1),cr=mt.filter(l=>pr(l)==="translate"&&l.ready!==!1),Do=(l,d)=>{if(!d||l.some(he=>he.name===d))return l;let N=mt.find(he=>he.name===d);return[{name:d,ready:N?N.ready!==!1:!1,kind:N?.kind||"",missing:!0},...l]},Fa=Do(Vt.length?Vt:mt,Lt),so=Do(cr.length?cr:mt,yo),ja=!!(nt?.installed&&nt?.modelReady),fa=!!be?.localReady,Er=u==="local"&&!ja||h==="local"&&!fa,ur=!!(be?.hasApiKey||nt?.api?.hasKey),Ua=Array.isArray(nt?.asrChannels)?nt.asrChannels:[],Kt=nt?.activeAsrChannel||null,io=!!(nt?.api?.hasKey||Kt),Wt=be?.dshDefaultLabel||(P.defaultSelection?`${P.defaultSelection.provider} / ${P.defaultSelection.model}`:""),qt=!$||P.providers.some(l=>l.models?.some(d=>d.value===$)),Eo=!!(tr&&se?.version&&se.version!==tr),Po=!!(kt||se?.job?.status==="running");return o.default.createElement("div",{className:"podwave-root podwave-settings-host","data-pw-theme":r,style:{height:"auto",overflow:"visible"}},o.default.createElement("style",null,Cr),o.default.createElement("div",{className:"podwave-settings"},o.default.createElement("header",{className:"settings-head"},o.default.createElement("h1",null,"\u64AD\u5BA2"),o.default.createElement("p",null,"\u6240\u6709\u4FEE\u6539\u81EA\u52A8\u4FDD\u5B58\uFF0C\u7ACB\u5373\u751F\u6548\u3002")),Eo?o.default.createElement("div",{className:"settings-stale"},"\u63D2\u4EF6\u5DF2\u66F4\u65B0\u5230 v",tr,"\uFF0C\u5F53\u524D\u8FD0\u884C\u7684\u540E\u53F0\u4ECD\u662F v",se.version,"\u3002",o.default.createElement("strong",null,"\u91CD\u542F DSH")," \u540E\u6240\u6709\u65B0\u4F18\u5316\u5C06\u5B8C\u5168\u751F\u6548\u3002"):null,ir?o.default.createElement("div",{className:"banner error",onClick:()=>X("")},ir):null,la?o.default.createElement("div",{className:"settings-message"},la):null,o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5916\u89C2\u6A21\u5F0F"),o.default.createElement("p",{className:"settings-hint"},"\u5207\u6362\u6D45\u8272\u3001\u6DF1\u8272\u6216\u81EA\u52A8\u8DDF\u968F\u7CFB\u7EDF\u5916\u89C2\uFF0C\u4E3B\u754C\u9762\u4E0E\u8BBE\u7F6E\u9875\u5B9E\u65F6\u540C\u6B65\u3002"),o.default.createElement("div",{className:"theme-cards",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},o.default.createElement("button",{type:"button",className:`theme-card ${s==="light"?"is-active":""}`,"aria-pressed":s==="light",onClick:()=>{p("light"),fe("\u5DF2\u5207\u6362\u5230\u6D45\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-l"}),o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"}),o.default.createElement("div",{className:"sw-bar is-c"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6D45\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u62C9\u4E1D\u6696\u7070\u9762\u677F\uFF0C\u65E5\u95F4\u9AD8\u6E05\u6670"))),o.default.createElement("button",{type:"button",className:`theme-card ${s==="dark"?"is-active":""}`,"aria-pressed":s==="dark",onClick:()=>{p("dark"),fe("\u5DF2\u5207\u6362\u5230\u6DF1\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-dark-l"}),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}),o.default.createElement("div",{className:"sw-bar is-c-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6DF1\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u9633\u6781\u77F3\u58A8\u6697\u9762\uFF0C\u591C\u95F4\u4F4E\u7729\u5149"))),o.default.createElement("button",{type:"button",className:`theme-card ${s==="system"?"is-active":""}`,"aria-pressed":s==="system",onClick:()=>{p("system"),fe("\u5DF2\u5207\u6362\u4E3A\u8DDF\u968F\u7CFB\u7EDF")}},o.default.createElement("div",{className:"theme-swatch sw-sys","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"})),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u8DDF\u968F\u7CFB\u7EDF"),o.default.createElement("span",null,"\u5F53\u524D\u7CFB\u7EDF\u4E3A",n==="dark"?"\u6DF1\u8272":"\u6D45\u8272"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u4F7F\u7528\u65B9\u5F0F\uFF08\u4E00\u952E\u914D\u7F6E\uFF09"),o.default.createElement("p",{className:"settings-hint"},"\u9009\u4E00\u79CD\u6700\u987A\u624B\u7684\u65B9\u5F0F\uFF0C\u8F6C\u5199\u548C\u7FFB\u8BD1\u4F1A\u81EA\u52A8\u914D\u5408\u597D\u3002"),o.default.createElement("div",{className:"preset-grid"},$s.map(l=>{let d=Aa===l.id;return o.default.createElement("button",{key:l.id,type:"button",className:`preset-card ${d?"is-active":""}`,disabled:!!je,onClick:()=>lr(l.id)},o.default.createElement("div",{className:"preset-head"},o.default.createElement("span",{className:"preset-title"},l.title),o.default.createElement("span",{className:`preset-tag ${d?"is-active":""}`},d?"\u5F53\u524D":l.tag)),o.default.createElement("p",{className:"preset-desc"},l.desc))})),o.default.createElement("div",{className:"preset-summary"},o.default.createElement("span",null,"\u8F6C\u5199\uFF1A",u==="local"?ja?`\u672C\u5730 ${nt?.modelName||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u6A21\u578B\u672A\u5C31\u7EEA":io?`${Kt?.label||"DSH \u4E91\u7AEF\u8BC6\u522B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672A\u68C0\u6D4B\u5230 DSH \u8BED\u97F3\u901A\u9053"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u7FFB\u8BD1\uFF1A",h==="dsh"?be?.dshReady?`DSH\uFF08${be.dshLabel}\uFF09`:"DSH \u6A21\u578B\uFF08\u5F85\u9009\u62E9\uFF09":h==="local"?fa?`\u672C\u5730 ${be?.localModel||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u7FFB\u8BD1\u672A\u5C31\u7EEA":`\u81EA\u5B9A\u4E49 API\uFF08${te}\uFF09`)),Er?o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{className:"settings-btn",disabled:Po,onClick:()=>ga("local")},Po?"\u6B63\u5728\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B\u2026":"\u4E00\u952E\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B"),Po?o.default.createElement("button",{className:"settings-btn ghost",onClick:st},"\u53D6\u6D88"):o.default.createElement("span",{className:"settings-status"},Ea?.totalBytes?`\u7EA6\u9700\u4E0B\u8F7D ${Gt(Ea.totalBytes)}`:"\u5B89\u88C5 Python \u8FD0\u884C\u73AF\u5883\u4E0E\u63A8\u8350\u672C\u5730\u6A21\u578B")):null,se?.job&&(Po||se.job.error)?o.default.createElement("div",{className:"setup-job"},o.default.createElement("div",{className:"setup-job-line"},o.default.createElement("span",null,se.job.stage||se.job.status),o.default.createElement("span",null,se.job.progress||0,"% \xB7 ",Gt(se.job.bytes)," / ",Gt(se.job.expected))),o.default.createElement("div",{className:"setup-progress"},o.default.createElement("span",{style:{width:`${se.job.progress||0}%`}})),se.job.error?o.default.createElement("p",{className:"settings-empty"},"\u5931\u8D25\uFF1A",se.job.error):null):null,o.default.createElement("div",{className:"settings-fields",style:{marginTop:14}},o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u8F6C\u5199\u6A21\u578B"),u==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:Lt,onChange:l=>zt({asrModel:l.target.value})},Fa.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},ja?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:v,onChange:l=>{let d=l.target.value;y(d),to({asrChannel:d},"\u8F6C\u5199\u901A\u9053\u5DF2\u5207\u6362")}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u590D\u7528 DSH \u5DF2\u63A5\u901A\u9053",Kt?`\uFF08${Kt.label}\uFF09`:"\uFF08\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u901A\u9053\uFF09"),Ua.map(l=>o.default.createElement("option",{key:l.id,value:l.id},l.label))),o.default.createElement("span",{className:"settings-status"},io?"\u5DF2\u5C31\u7EEA":"\u9700\u5728 DSH \u767B\u5F55\u6216\u914D Key"))),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u6A21\u578B"),h==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:yo,onChange:l=>zt({translateModel:l.target.value})},so.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},fa?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):h==="api"?o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"settings-status",style:{flex:1}},"\u81EA\u5B9A\u4E49\u7F51\u5173\uFF08",te,"\uFF09"),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>{vt||Ba()}},"\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:$,onChange:l=>{let d=l.target.value;T(d),_t({provider:"dsh",dshRoute:d},d?"\u5DF2\u56FA\u5B9A DSH \u7FFB\u8BD1\u6A21\u578B":"\u5DF2\u8BBE\u4E3A\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B")}},o.default.createElement("option",{value:""},"\u8DDF\u968F DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B",Wt?`\uFF08${Wt}\uFF09`:""),!qt&&$?o.default.createElement("option",{value:$},$,"\uFF08\u5DF2\u4FDD\u5B58\uFF09"):null,P.providers.map(l=>o.default.createElement("optgroup",{key:l.id,label:l.name},l.models.map(d=>o.default.createElement("option",{key:d.value,value:d.value},d.name!==d.id?`${d.name} (${d.id})`:d.id))))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",disabled:k,onClick:Mo},k?"\u540C\u6B65\u4E2D\u2026":"\u5237\u65B0\u6A21\u578B"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B57\u5E55\u4E0E\u7FFB\u8BD1"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u76EE\u6807\u8BED\u8A00"),o.default.createElement("select",{value:U,onChange:l=>{let d=l.target.value==="en"?"en":"zh";q(d),_t({target:d},"\u76EE\u6807\u8BED\u8A00\u5DF2\u66F4\u65B0"),So({translateTarget:d})}},o.default.createElement("option",{value:"zh"},"\u4E2D\u6587\uFF08\u5916\u8BED\u81EA\u52A8\u8BD1\u6210\u4E2D\u6587\uFF09"),o.default.createElement("option",{value:"en"},"English\uFF08\u4E2D\u6587\u81EA\u52A8\u8BD1\u6210\u82F1\u6587\uFF09"))),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:R,onChange:l=>{let d=l.target.checked;V(d),_t({autoAfterTranscribe:d})}}),o.default.createElement("span",null,"\u5916\u8BED\u64AD\u5BA2\u8F6C\u5199\u5B8C\u81EA\u52A8\u7FFB\u8BD1\uFF08\u4E2D\u6587\u64AD\u5BA2\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4E0D\u7528\u518D\u624B\u52A8\u70B9\u7FFB\u8BD1\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Pe,onChange:l=>{let d=l.target.checked;Me(d),So({autoShowTranslation:d},"\u5DF2\u81EA\u52A8\u4FDD\u5B58")}}),o.default.createElement("span",null,"\u6253\u5F00\u5DF2\u6709\u8BD1\u6587\u7684\u5355\u96C6\u65F6\u9ED8\u8BA4\u5C55\u793A\u53CC\u8BED\u5B57\u5E55")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Fe,onChange:l=>{let d=l.target.checked;Le(d),to({realtime:d})}}),o.default.createElement("span",null,"\u8FB9\u64AD\u8FB9\u51FA\u5B57\u5E55\uFF08\u4E91\u7AEF\u8F6C\u5199\u6A21\u5F0F\u4E0B\uFF0C\u64AD\u653E\u65F6\u6309\u8FDB\u5EA6\u6EDA\u52A8\u8BC6\u522B\uFF09")))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B9E\u65F6\u5B57\u5E55\uFF08\u542C\u7535\u8111\u58F0\u97F3\uFF09"),o.default.createElement("p",{className:"settings-hint"},Ne?"macOS 14.2+ \u76F4\u63A5\u76D1\u542C\u7CFB\u7EDF\u58F0\u97F3\uFF0C\u65E0\u9700\u865A\u62DF\u58F0\u5361\u3002\u5B57\u5E55\u6846\u53EF\u76F4\u63A5\u62D6\u8FB9\u7F18\u6216\u53F3\u4E0B\u89D2\u6539\u5927\u5C0F\uFF08\u53CC\u51FB\u53F3\u4E0B\u89D2\u6062\u590D\u81EA\u52A8\u9AD8\u5EA6\uFF09\uFF0C\u60AC\u505C\u70B9 \u2699 \u53EF\u968F\u65F6\u5207\u663E\u793A\u5185\u5BB9\u3002":"\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891\u3001\u76F4\u64AD\u6216\u4F1A\u8BAE\uFF0C\u9700\u8981\u914D\u5408\u865A\u62DF\u58F0\u5361\uFF08\u53EF\u5728\u4E0B\u65B9\u9AD8\u7EA7\u8BBE\u7F6E\u4E2D\u9009\u8BBE\u5907\uFF09\u3002"),o.default.createElement("div",{className:"preset-summary",style:{marginBottom:12,alignItems:"center"}},o.default.createElement("span",null,"\u91C7\u96C6\uFF1A",Ne?"\u7CFB\u7EDF\u97F3\u9891\u76F4\u91C7\uFF08\u5DF2\u652F\u6301\uFF09":"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u77AC\u65F6\u6EDA\u5B57\u8349\u7A3F\uFF1A",ae?"\u5DF2\u542F\u7528\uFF08\u672C\u5730 SenseVoice\uFF09":"\u672A\u5B89\u88C5 SenseVoice\uFF0C\u4F7F\u7528\u4E91\u7AEF\u76F4\u51FA"),Ne?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>Be(`${K}/live/open-privacy`,"POST",{}).catch(()=>{}),title:"\u524D\u5F80 macOS \u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u5F55\u5C4F\u4E0E\u7CFB\u7EDF\u5F55\u97F3"},"\u6253\u5F00\u7CFB\u7EDF\u5F55\u97F3\u6743\u9650\u8BBE\u7F6E"):null),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u663E\u793A\u5185\u5BB9"),o.default.createElement("select",{value:Ye,onChange:l=>{let d=l.target.value;at(d),dt({displayMode:d},"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F\u5DF2\u66F4\u65B0")}},o.default.createElement("option",{value:"bilingual"},"\u539F\u6587 + \u8BD1\u6587\uFF08\u53CC\u8BED\uFF09"),o.default.createElement("option",{value:"original"},"\u4EC5\u663E\u793A\u539F\u6587\uFF08\u66F4\u5FEB\uFF0C\u4E0D\u8C03\u7528\u7FFB\u8BD1\uFF09"),o.default.createElement("option",{value:"translation"},"\u4EC5\u663E\u793A\u8BD1\u6587\uFF08\u65E0\u8BD1\u6587\u65F6\u5E73\u6ED1\u663E\u793A\u539F\u6587\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E95\u677F\u4E0D\u900F\u660E\u5EA6"),o.default.createElement("input",{type:"range",min:"15",max:"100",step:"1",value:Math.round(Ze*100),onChange:l=>ao({opacity:Number(l.target.value)/100})}),o.default.createElement("span",{className:"settings-status"},Math.round(Ze*100),"%")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u539F\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:j,onChange:l=>ao({fontSize:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},j,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u8BD1\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"10",max:"42",step:"1",value:Xo,onChange:l=>ao({translationFontSize:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},Xo,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7A97\u53E3\u5BBD\u5EA6"),o.default.createElement("input",{type:"range",min:"380",max:"1200",step:"10",value:ho,onChange:l=>ao({width:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},ho,"px")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ee,onChange:l=>{let d=l.target.checked;ve(d),dt({saveOnStop:d})}}),o.default.createElement("span",null,"\u505C\u6B62\u5B9E\u65F6\u5B57\u5E55\u65F6\u81EA\u52A8\u4FDD\u5B58\u8BB0\u5F55\uFF08\u53EF\u5728\u64AD\u5BA2\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u56DE\u770B\u4E0E\u5BFC\u51FA\uFF09")))),o.default.createElement("section",{className:`settings-card collapsible ${vt?"is-open":""}`},o.default.createElement("button",{type:"button",className:"card-head",onClick:Ba,"aria-expanded":vt,title:vt?"\u6536\u8D77\u9AD8\u7EA7\u8BBE\u7F6E":"\u5C55\u5F00\u9AD8\u7EA7\u8BBE\u7F6E"},o.default.createElement("h2",null,"\u9AD8\u7EA7\u8BBE\u7F6E"),o.default.createElement("span",{className:"card-badge"},"\u6A21\u578B \xB7 \u7F51\u5173 \xB7 \u70ED\u8BCD \xB7 \u8BBE\u5907 \xB7 \u8BCA\u65AD"),o.default.createElement("span",{className:"card-caret","aria-hidden":"true"},"\u25BE")),vt?o.default.createElement("div",{className:"advanced-body"},o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u7FFB\u8BD1\u5F15\u64CE\u4E0E\u81EA\u5B9A\u4E49\u7F51\u5173"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u5F15\u64CE"),o.default.createElement("select",{value:h,onChange:l=>_t({provider:l.target.value})},o.default.createElement("option",{value:"dsh"},"DSH \u5F53\u524D\u6A21\u578B"),o.default.createElement("option",{value:"local"},"\u672C\u5730\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("option",{value:"api"},"\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9 API"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"API \u5730\u5740"),o.default.createElement("input",{value:Te,onChange:l=>Ve(l.target.value),onBlur:()=>oo(Te,te),placeholder:"https://api.deepseek.com",spellCheck:!1})),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u5BF9\u8BDD\u6A21\u578B"),ue||!Y.length?o.default.createElement("input",{value:te,onChange:l=>le(l.target.value),onBlur:()=>oo(Te,te),placeholder:"deepseek-chat",spellCheck:!1}):o.default.createElement("select",{value:(Y.includes(te),te),onChange:l=>{let d=l.target.value;le(d),oo(Te,d)}},!Y.includes(te)&&te?o.default.createElement("option",{value:te},te,"\uFF08\u5F53\u524D\u5DF2\u4FDD\u5B58\uFF09"):null,Y.map(l=>o.default.createElement("option",{key:l,value:l},l))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:va,disabled:Ie},Ie?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u5217\u8868"),Y.length?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>Dt(l=>!l)},ue?"\u9009\u5217\u8868":"\u624B\u586B"):null),re?o.default.createElement("p",{className:"settings-status"},re):null,o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u81EA\u5B9A\u4E49 API Key"),o.default.createElement("input",{type:"password",value:L,onChange:l=>_(l.target.value),onBlur:ca,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),ca())},placeholder:ur?`\u5DF2\u4FDD\u5B58 ${be?.apiKeyMasked||"sk-****"}\uFF08\u53EF\u9009\uFF0C\u4EC5\u81EA\u5B9A\u4E49\u7F51\u5173\u7528\uFF09`:"sk-...\uFF08\u53EF\u9009\uFF0C\u4EC5\u4E0D\u4F7F\u7528 DSH \u901A\u9053\u65F6\u586B\u5199\uFF09",spellCheck:!1}),L.trim()?o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:Co==="key",onClick:ca},Co==="key"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"):o.default.createElement("span",{className:"settings-status"},ur?"\u5DF2\u914D\u7F6E":"\u672A\u586B\u5199")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u8F6C\u5199\u7EC6\u8282"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E13\u6709\u70ED\u8BCD"),o.default.createElement("input",{value:Yt,onChange:l=>Pt(l.target.value),onBlur:Ht,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),Ht())},placeholder:"\u7A7A\u683C\u5206\u9694\uFF0C\u4F8B\u5982\uFF1ADeepSeek \u64AD\u5BA2 \u7845\u8C37"})),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u5206\u5757\uFF08\u5206\uFF09"),o.default.createElement("input",{type:"number",min:"1",max:"60",value:Yo,onChange:l=>ft(l.target.value),onBlur:()=>to({chunkMinutes:Math.min(60,Math.max(1,Number(Yo)||15))})}),o.default.createElement("span",{className:"settings-status"},"\u4EC5\u672C\u5730\u6A21\u578B\u751F\u6548")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Zt,onChange:l=>{let d=l.target.checked;jt(d),to({diarize:d})}}),o.default.createElement("span",null,"\u81EA\u52A8\u8BC6\u522B\u8BF4\u8BDD\u4EBA\uFF08MOSS \u81EA\u5E26\uFF1B\u5176\u5B83\u5F15\u64CE\u9700\u672C\u5730\u58F0\u7EB9\u6A21\u578B\uFF09")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u672C\u5730\u6A21\u578B\u4E0E\u5B58\u50A8\u4F4D\u7F6E"),nt?.modelProblem?o.default.createElement("p",{className:"settings-stale"},nt.modelProblem):null,o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u8F6C\u5199\u6A21\u578B"),o.default.createElement("select",{value:Lt,onChange:l=>{let d=l.target.value;rt(d),zt({asrModel:d})}},Fa.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":l.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09")))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u7FFB\u8BD1\u6A21\u578B"),o.default.createElement("select",{value:yo,onChange:l=>{let d=l.target.value;Qt(d),zt({translateModel:d})}},so.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":l.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09"))))),Qe?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"model-path",style:{marginTop:10}},o.default.createElement("code",{className:"model-path-text",title:Qe.dir},Qe.dir),o.default.createElement("span",{className:"model-path-size"},_i(Qe)," \xB7 \u5171 ",Gt(Qe.totalBytes))),o.default.createElement("p",{className:"settings-hint"},ji(Qe)),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u66F4\u6539\u5B58\u653E\u4F4D\u7F6E"),o.default.createElement("input",{value:lt,onChange:l=>Z(l.target.value),placeholder:"~/Models/podwave",spellCheck:!1}),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:xo||lt.trim()===Qe.dir,onClick:()=>To(lt,!0)},xo?"\u8FC1\u79FB\u4E2D\u2026":"\u8FC1\u79FB"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>Be(`${K}/models/open`,"POST",{}).catch(()=>{})},"\u6253\u5F00\u6A21\u578B\u6587\u4EF6\u5939"),Qe.projectDir&&Qe.dir!==Qe.projectDir?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:xo,onClick:()=>To(Qe.projectDir,!0)},Ui(Qe)):null,Qe.custom?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:xo,onClick:()=>To("",!0)},"\u6062\u590D\u9ED8\u8BA4\u4F4D\u7F6E"):null),Zo.length?o.default.createElement("ul",{className:"model-list"},Zo.map(l=>o.default.createElement("li",{key:l.name,className:"model-row"},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},l.name),o.default.createElement("span",{className:"model-meta"},l.kindLabel," \xB7 ",Gt(l.bytes),l.inUse?" \xB7 \u4F7F\u7528\u4E2D":"",l.ready?"":" \xB7 \u672A\u5C31\u7EEA")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:l.inUse||Co===`model:${l.name}`,onClick:()=>dr(l.name)},Co===`model:${l.name}`?"\u5220\u9664\u4E2D\u2026":"\u5220\u9664")))):null):null,o.default.createElement("div",{className:"model-row",style:{marginTop:12,borderTop:"1px solid var(--line-soft)",paddingTop:12}},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},"\u5C0F\u5B87\u5B99\u79BB\u7EBF\u97F3\u9891\u7F13\u5B58"),o.default.createElement("span",{className:"model-meta"},"\u5171 ",Ma.files," \u4E2A\u97F3\u9891 \xB7 ",Gt(Ma.bytes),"\uFF08\u6E05\u7406\u540E\u4E0D\u5F71\u54CD\u5DF2\u751F\u6210\u7684\u5B57\u5E55\u4E0E\u8BD1\u6587\uFF09")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:!Ma.bytes||$o,onClick:async()=>{Da(!0),X("");try{let l=await fetch(`${K}/xyz/cache`,{method:"DELETE"}),d=await l.json().catch(()=>({}));if(!l.ok)throw new Error(d.error||"\u6E05\u7406\u5931\u8D25");Ta({files:Number(d.files)||0,bytes:Number(d.bytes)||0}),fe(`\u5DF2\u6E05\u7406 ${d.removedFiles||0} \u4E2A\u7F13\u5B58\u97F3\u9891\uFF0C\u91CA\u653E ${Gt(d.freedBytes||0)}`)}catch(l){X(l.message)}finally{Da(!1)}}},$o?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u97F3\u9891\u7F13\u5B58"))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5B9E\u65F6\u5B57\u5E55\u97F3\u9891\u6E90"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u91C7\u96C6\u65B9\u5F0F"),o.default.createElement("select",{value:Ke,onChange:l=>{let d=l.target.value;We(d),dt({source:d})}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\uFF08\u4F18\u5148\u7CFB\u7EDF\u97F3\u9891\uFF09"),o.default.createElement("option",{value:"tap"},"\u4EC5\u7CFB\u7EDF\u97F3\u9891\uFF08macOS 14.2+\uFF09"),o.default.createElement("option",{value:"browser"},"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE\uFF08BlackHole / VB-Cable\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u865A\u62DF\u58F0\u5361\u8BBE\u5907"),o.default.createElement("select",{value:Ue,onChange:l=>{let d=l.target.value,N=Ae.find(he=>he.deviceId===d)?.label||"";ge(d),dt({deviceId:d,deviceLabel:N})}},o.default.createElement("option",{value:""},"\u81EA\u52A8\u9009\u62E9\uFF08\u4F18\u5148\u865A\u62DF\u58F0\u5361\uFF09"),Ae.map((l,d)=>o.default.createElement("option",{key:l.deviceId||d,value:l.deviceId},l.label||`\u97F3\u9891\u8F93\u5165 ${d+1}`))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:ua},"\u68C0\u6D4B\u8BBE\u5907")),tt?o.default.createElement("p",{className:"settings-status"},tt):null)),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u73AF\u5883\u68C0\u67E5\u4E0E\u4F9D\u8D56\u5B89\u88C5"),se?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"setup-platform"},se.platform?.osLabel," \xB7 ",se.platform?.arch," \xB7 ",se.platform?.memoryGB,"GB \u5185\u5B58 \xB7 ",se.platform?.gpu," \xB7 \u63A8\u8350\uFF1A",se.engine?.label),o.default.createElement("ul",{className:"setup-components"},(se.components||[]).map(l=>o.default.createElement("li",{key:l.id,className:l.ready?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},l.label),o.default.createElement("span",{className:"setup-component-detail"},l.detail),!l.ready&&l.bytes?o.default.createElement("span",{className:"setup-component-size"},Gt(l.bytes)):null))),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E0B\u8F7D\u7EBF\u8DEF"),o.default.createElement("select",{value:eo,onChange:l=>sr(l.target.value)},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u6D4B\u901F"),o.default.createElement("option",{value:"intl"},"\u56FD\u9645\uFF08Hugging Face / GitHub\uFF09"),o.default.createElement("option",{value:"cn"},"\u56FD\u5185\u955C\u50CF\uFF08hf-mirror / ModelScope\uFF09")))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn",disabled:Po,onClick:()=>ga("local")},Po?"\u5B89\u88C5\u4E2D\u2026":"\u5B89\u88C5/\u8865\u9F50\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:zo,onClick:ro},zo?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u5B89\u88C5"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:no},"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F")),Pa?o.default.createElement("ul",{className:"setup-components",style:{marginTop:10}},Pa.checks.map(l=>o.default.createElement("li",{key:l.id,className:l.ok?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},l.label),o.default.createElement("span",{className:"setup-component-detail"},l.detail)))):null):o.default.createElement("p",{className:"settings-empty"},"\u6B63\u5728\u626B\u63CF\u672C\u673A\u73AF\u5883\u2026")),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5BFC\u5165\u7B56\u7565\u4E0E\u5B57\u5E55\u8BB0\u5F55"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:Oe.mode==="copy",onChange:()=>Oa("copy")}),o.default.createElement("span",null,"\u62D6\u5165\u97F3\u9891\u65F6\u590D\u5236\u5230 ~/.podwave/imports/\uFF08\u5220\u6E90\u6587\u4EF6\u4E5F\u4E0D\u5F71\u54CD\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:Oe.mode==="reference",onChange:()=>Oa("reference")}),o.default.createElement("span",null,"\u539F\u5730\u5F15\u7528\uFF08\u4E0D\u590D\u5236\u6587\u4EF6\uFF09"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:me,disabled:Co==="imports"||!Oe.orphans},Oe.orphans?`\u6E05\u7406 ${Oe.orphans} \u4E2A\u5BFC\u5165\u526F\u672C\uFF08${(Oe.orphanBytes/1048576).toFixed(1)} MB\uFF09`:"\u65E0\u672A\u5F15\u7528\u526F\u672C"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>Be(`${K}/history/open`,"POST",{}).catch(()=>{}),disabled:!It},"\u6253\u5F00\u5B57\u5E55\u6587\u4EF6\u5939\uFF08",ta.length," \u96C6 \xB7 ",Gt(No),"\uFF09"),oa>0?o.default.createElement("span",{className:"settings-status"},"\u542B ",oa," \u6761\u5B9E\u65F6\u5B57\u5E55"):null),ta.length>0?o.default.createElement("ul",{className:"history-list",style:{marginTop:10}},ta.slice(0,8).map(l=>o.default.createElement("li",{key:l.id,className:"history-row"},o.default.createElement("div",{className:"history-main"},o.default.createElement("span",{className:"history-title"},l.title),o.default.createElement("span",{className:"history-meta"},l.duration?`${Bi(l.duration)} \xB7 `:"",l.lines," \u884C",l.translations?.length?` \xB7 \u5DF2\u8BD1 ${l.translations.join("/")}`:"")),o.default.createElement("span",{className:"history-date"},Fi(l.completedAt))))):null),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u754C\u9762\u4E0E\u7248\u672C"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ko.showSidebarPanel,onChange:l=>{let d=l.target.checked;Ro({showSidebarPanel:d}),So({showSidebarPanel:d},"\u754C\u9762\u8BBE\u7F6E\u5DF2\u66F4\u65B0")}}),o.default.createElement("span",null,"\u5728 DSH \u4FA7\u8FB9\u680F\u663E\u793A\u300C\u64AD\u5BA2\u300D\u5165\u53E3"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:Ct,disabled:sa},sa?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u66F4\u65B0"),o.default.createElement("span",{className:"settings-status"},"\u5F53\u524D v",Nt?.current||tr,Nt?.updateAvailable&&Nt?.latest?` \xB7 \u65B0\u7248\u672C v${Nt.latest} \u53EF\u7528`:Nt?.latest?" \xB7 \u5DF2\u662F\u6700\u65B0":"")))):null)))}function zs({size:r=16}){return Ft.default.createElement("svg",{width:r,height:r,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true"},Ft.default.createElement("rect",{x:"1.5",y:"6",width:"1.8",height:"4",rx:"0.9",fill:"currentColor",opacity:"0.5"}),Ft.default.createElement("rect",{x:"4.4",y:"3.6",width:"1.8",height:"8.8",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Ft.default.createElement("rect",{x:"7.3",y:"1.6",width:"1.8",height:"12.8",rx:"0.9",fill:"currentColor"}),Ft.default.createElement("rect",{x:"10.2",y:"4.4",width:"1.8",height:"7.2",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Ft.default.createElement("rect",{x:"13.1",y:"6.6",width:"1.8",height:"2.8",rx:"0.9",fill:"currentColor",opacity:"0.5"}))}function Hi(){let r=vs();return Ft.default.createElement("div",{className:"podwave-root","data-pw-theme":r},Ft.default.createElement("style",null,Cr),Ft.default.createElement(nn,null))}function Vi(r){r.slots.inject("main",()=>r.slots.register({name:"main",key:"podwave"},Hi)),r.slots.inject("settings.section",()=>r.slots.register({name:"settings.section",id:"podwave",order:40,label:()=>"\u64AD\u5BA2"},sn));let s=null,n=!0,p=!1,u=!1,g="podwave-hide-nav",v=h=>{if(typeof document>"u")return;let C=document.getElementById(g);h&&!C?(C=document.createElement("style"),C.id=g,C.textContent='button[aria-label="\u64AD\u5BA2"]{display:none!important}',document.head.appendChild(C)):!h&&C&&C.remove()};r.slots.inject("sidebar.panellist",()=>{if(p=!0,!(!n||s))return s=r.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},zs),u=!0,()=>{s=null,u=!1}});let y=h=>{if(v(!h),n=h,h&&p&&!s)s=r.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},zs),u=!0;else if(!h&&s){let C=s;s=null;try{typeof C?.dispose=="function"?C.dispose():typeof C=="function"?C():typeof C?.dispose>"u"&&typeof C?.unregister=="function"&&C.unregister()}catch{}}};fetch("/podwave/api/ui-settings").then(h=>h.ok?h.json():null).then(h=>y(h?.showSidebarPanel!==!1)).catch(()=>y(!0)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("podwave:ui-settings",h=>{y(h?.detail?.showSidebarPanel!==!1)})}var Ki=["slots"];

return module.exports}})
