window.__ModuleLoader__.load({id:"dsh-podwave",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Pi=Object.create;var Ir=Object.defineProperty;var Li=Object.getOwnPropertyDescriptor;var Ii=Object.getOwnPropertyNames;var Ai=Object.getPrototypeOf,Oi=Object.prototype.hasOwnProperty;var Bi=(n,i)=>{for(var s in i)Ir(n,s,{get:i[s],enumerable:!0})},vs=(n,i,s,d)=>{if(i&&typeof i=="object"||typeof i=="function")for(let u of Ii(i))!Oi.call(n,u)&&u!==s&&Ir(n,u,{get:()=>i[u],enumerable:!(d=Li(i,u))||d.enumerable});return n};var ft=(n,i,s)=>(s=n!=null?Pi(Ai(n)):{},vs(i||!n||!n.__esModule?Ir(s,"default",{value:n,enumerable:!0}):s,n)),Fi=n=>vs(Ir({},"__esModule",{value:!0}),n);var pl={};Bi(pl,{apply:()=>ll,inject:()=>dl});module.exports=Fi(pl);var Qt=ft(require("react"),1);var Ar=`/* Podwave \xB7 Direction 1: \u58F0\u97F3\u5DE5\u4F5C\u53F0\uFF08Studio Deck\uFF09\u5168\u91CF\u8BBE\u8BA1\u7CFB\u7EDF */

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

.podwave-root .tag-editor-hint {
  font-size: 11px;
  color: var(--dim);
  line-height: 1.4;
}

.podwave-root .tag-group.is-drop-target {
  border-color: var(--tag-color);
  background: var(--tag-soft);
}

.podwave-root .tag-head {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 4px;
  border-radius: 5px;
  cursor: pointer;
  user-select: none;
  transition: background 0.12s;
}

.podwave-root .tag-head:hover {
  background: var(--surface);
}

.podwave-root .tag-head.is-active {
  background: var(--tag-soft);
  box-shadow: inset 2px 0 0 var(--tag-color);
}

.podwave-root .tag-chevron-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--dim);
  transform: rotate(90deg);
  transition: transform 0.12s, background 0.12s, color 0.12s;
  flex-shrink: 0;
}

.podwave-root .tag-chevron-btn:hover {
  background: var(--surface-2);
  color: var(--text);
}

.podwave-root .tag-group.is-collapsed .tag-chevron-btn {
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
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  padding: 7px 10px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--muted);
  cursor: pointer;
  transition: border-color 0.12s, background 0.12s, opacity 0.12s;
}

.podwave-root .folder-item-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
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

.podwave-root .folder-list li:hover,
.podwave-root .folder-list li.is-menu-open {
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

.podwave-root .slot-bar {
  position: relative;
  width: 12px;
  min-height: 28px;
  margin-left: -4px;
  padding: 0;
  border: 0;
  background: transparent;
  align-self: stretch;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}

.podwave-root .slot-bar::before {
  content: "";
  width: 4px;
  height: 100%;
  min-height: 26px;
  border-radius: 999px;
  background: var(--ok);
  transition: width 0.12s, background 0.12s, filter 0.12s;
}

.podwave-root .slot-bar[data-tag-color]::before {
  background: var(--tag-color);
}

.podwave-root .slot-bar:hover::before {
  width: 5px;
  filter: brightness(1.12);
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

.podwave-root .folder-tag-btn,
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

.podwave-root .folder-tag-btn[data-tag-color] {
  color: var(--tag-color);
  opacity: 0.72;
}

.podwave-root .folder-list li:hover .folder-tag-btn,
.podwave-root .folder-list li:focus-within .folder-tag-btn,
.podwave-root .folder-list li.is-active .folder-tag-btn,
.podwave-root .folder-list li.is-menu-open .folder-tag-btn,
.podwave-root .folder-tag-btn.is-on,
.podwave-root .folder-list li:hover .folder-rename,
.podwave-root .folder-list li:focus-within .folder-rename,
.podwave-root .folder-list li.is-editing .folder-rename,
.podwave-root .folder-list li:hover .folder-remove,
.podwave-root .folder-list li:focus-within .folder-remove,
.podwave-root .folder-list li.is-editing .folder-remove { opacity: 1; }
.podwave-root .folder-tag-btn:hover,
.podwave-root .folder-tag-btn.is-on { color: var(--text); background: var(--surface-2); }
.podwave-root .folder-tag-btn[data-tag-color]:hover,
.podwave-root .folder-tag-btn[data-tag-color].is-on { color: var(--tag-color); background: var(--tag-soft); }
.podwave-root .folder-rename:hover { color: var(--text); background: var(--surface-2); }
.podwave-root .folder-remove:hover { color: var(--danger); background: var(--danger-soft); }

.podwave-root .folder-meta-popover {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--line-soft);
  display: flex;
  flex-direction: column;
  gap: 7px;
  cursor: default;
}

.podwave-root .folder-meta-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.podwave-root .folder-meta-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--dim);
}

.podwave-root .folder-meta-close {
  border: 0;
  background: transparent;
  color: var(--dim);
  font-size: 14px;
  line-height: 1;
  padding: 0 3px;
  border-radius: 4px;
}

.podwave-root .folder-meta-close:hover {
  color: var(--text);
  background: var(--surface-2);
}

.podwave-root .color-bar-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.podwave-root .color-bar-swatch {
  width: 11px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--tag-color);
  transition: transform 0.1s, box-shadow 0.1s;
}

.podwave-root .color-bar-swatch.is-default {
  background: var(--ok);
}

.podwave-root .color-bar-swatch:hover {
  transform: scale(1.14);
}

.podwave-root .color-bar-swatch.is-selected {
  box-shadow: 0 0 0 2px var(--surface), 0 0 0 3.5px var(--tag-color);
}

.podwave-root .color-bar-swatch.is-default.is-selected {
  box-shadow: 0 0 0 2px var(--surface), 0 0 0 3.5px var(--ok);
}

.podwave-root .workspace-assign-row {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.podwave-root .workspace-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 7px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--deck);
  color: var(--muted);
  font-size: 11px;
  font-weight: 500;
  max-width: 100%;
}

.podwave-root .workspace-pill:hover {
  border-color: var(--line-strong);
  color: var(--text);
}

.podwave-root .workspace-pill.is-selected {
  border-color: var(--line-strong);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
}

.podwave-root .workspace-pill[data-tag-color].is-selected {
  border-color: var(--tag-color);
  background: var(--tag-soft);
  color: var(--tag-color);
}

.podwave-root .workspace-pill.is-add {
  border-style: dashed;
  color: var(--dim);
}

.podwave-root .workspace-pill.is-add:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.podwave-root .workspace-pill-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--tag-color);
  flex-shrink: 0;
}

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

.podwave-root .chip-bar {
  width: 3px;
  height: 12px;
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

.podwave-root .episode-group-bar {
  width: 3.5px;
  height: 14px;
  border-radius: 999px;
  background: var(--tag-color);
  flex-shrink: 0;
}

.podwave-root .episode-group-bar.is-default {
  background: var(--ok);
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

.podwave-root .folder-bar,
.podwave-root .workspace-bar {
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

.podwave-root .folder-bar-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  flex: 1 1 auto;
  min-width: 0;
}

.podwave-root .folder-bar .crumbs {
  flex: 0 1 auto;
  min-width: 0;
  padding: 0;
  margin-bottom: 0;
  background: transparent;
  border: 0;
  border-radius: 0;
}

.podwave-root .slot-bar-mini {
  width: 3px;
  height: 13px;
  border-radius: 999px;
  background: var(--ok);
  flex-shrink: 0;
}

.podwave-root .slot-bar-mini[data-tag-color] {
  background: var(--tag-color);
}

.podwave-root .folder-ws-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid var(--tag-color);
  background: var(--tag-soft);
  color: var(--tag-color);
  font-size: 11.5px;
  font-weight: 600;
}

.podwave-root .folder-ws-pill:hover {
  filter: brightness(1.08);
}

.podwave-root .workspace-bar-left {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1 1 260px;
  min-width: 0;
}

.podwave-root .workspace-bar-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.podwave-root .workspace-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid var(--tag-color);
  background: var(--tag-soft);
  color: var(--tag-color);
  font-size: 12.5px;
  font-weight: 600;
}

.podwave-root .workspace-kind-tag {
  font-size: 11.5px;
  color: var(--dim);
}

.podwave-root .workspace-empty-hint {
  font-size: 12px;
  color: var(--dim);
}

.podwave-root .workspace-folder-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.podwave-root .workspace-folder-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid var(--line);
  background: var(--deck);
  color: var(--muted);
  font-size: 12px;
  max-width: 240px;
}

.podwave-root .workspace-folder-pill:hover {
  border-color: var(--line-strong);
  background: var(--surface-2);
  color: var(--text);
}

.podwave-root .workspace-folder-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.podwave-root .workspace-folder-count {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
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
`;var t=ft(require("react"),1);var A=ft(require("react"),1);function Y({name:n,size:i=18}){let s={width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"};switch(n){case"play":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M8 5.5c0-.8.9-1.3 1.6-.9l9 5.9c.6.4.6 1.4 0 1.8l-9 5.9c-.7.4-1.6-.1-1.6-.9V5.5Z"}));case"pause":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("rect",{x:"7",y:"5",width:"3.4",height:"14",rx:"1"}),A.default.createElement("rect",{x:"13.6",y:"5",width:"3.4",height:"14",rx:"1"}));case"prev":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M7 5.5a1 1 0 0 1 2 0v13a1 1 0 0 1-2 0v-13Z"}),A.default.createElement("path",{d:"M18.4 6c.6-.4 1.6.1 1.6.9v10.2c0 .8-1 1.3-1.6.9l-7.6-5.1a1.1 1.1 0 0 1 0-1.8L18.4 6Z"}));case"next":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M17 5.5a1 1 0 0 0-2 0v13a1 1 0 0 0 2 0v-13Z"}),A.default.createElement("path",{d:"M5.6 6c-.6-.4-1.6.1-1.6.9v10.2c0 .8 1 1.3 1.6.9l7.6-5.1a1.1 1.1 0 0 0 0-1.8L5.6 6Z"}));case"plus":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M12 5v14M5 12h14"}));case"search":return A.default.createElement("svg",{...s},A.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"6"}),A.default.createElement("path",{d:"m15 15 4 4"}));case"folder":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}));case"volume":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),A.default.createElement("path",{d:"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"}));case"mute":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),A.default.createElement("path",{d:"m16 9.5 5 5M21 9.5l-5 5"}));case"tasks":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h12M8 18h12"}));case"check":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"m5 12.5 4.5 4.5L19 7"}));case"wave":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("rect",{x:"4",y:"10",width:"2",height:"4",rx:"1"}),A.default.createElement("rect",{x:"8",y:"7",width:"2",height:"10",rx:"1"}),A.default.createElement("rect",{x:"12",y:"4",width:"2",height:"16",rx:"1"}),A.default.createElement("rect",{x:"16",y:"8",width:"2",height:"8",rx:"1"}),A.default.createElement("rect",{x:"20",y:"11",width:"2",height:"2",rx:"1"}));case"chevron-left":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"m14.5 6-6 6 6 6"}));case"chevron-right":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"m9.5 6 6 6-6 6"}));case"close":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));case"sun":return A.default.createElement("svg",{...s},A.default.createElement("circle",{cx:"12",cy:"12",r:"4"}),A.default.createElement("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"}));case"moon":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"}));case"monitor":return A.default.createElement("svg",{...s},A.default.createElement("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),A.default.createElement("path",{d:"M8 20h8M12 16v4"}));case"folder-plus":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}),A.default.createElement("path",{d:"M12 10.5v4.5M9.75 12.75h4.5"}));case"refresh":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M20 11a8 8 0 0 0-14.5-4.5M4 4v3.5h3.5"}),A.default.createElement("path",{d:"M4 13a8 8 0 0 0 14.5 4.5M20 20v-3.5h-3.5"}));case"trash":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M4 7h16M9.5 4h5M10 11v6M14 11v6"}),A.default.createElement("path",{d:"M6.5 7l.8 11.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7"}));case"edit":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M12 20h9"}),A.default.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"}));case"tag":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M20.59 13.41 13.42 20.58a2.12 2.12 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"}),A.default.createElement("circle",{cx:"7.5",cy:"7.5",r:"1.2",fill:"currentColor",stroke:"none"}));case"workspace":return A.default.createElement("svg",{...s},A.default.createElement("rect",{x:"3.5",y:"4",width:"7",height:"7",rx:"1.5"}),A.default.createElement("rect",{x:"13.5",y:"4",width:"7",height:"7",rx:"1.5"}),A.default.createElement("rect",{x:"3.5",y:"13.5",width:"7",height:"6.5",rx:"1.5"}),A.default.createElement("rect",{x:"13.5",y:"13.5",width:"7",height:"6.5",rx:"1.5"}));case"translate":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M5 8h10M10 5v3M7 8c0 4 2.5 7 6 8.5M12.5 8c-.8 3-3 5.8-6.5 7.5"}),A.default.createElement("path",{d:"M14 19l3.2-8 3.2 8M15.1 16.5h4.2"}));default:return null}}var on=ft(require("react"),1);function rt(n){if(!Number.isFinite(n)||n<0)return"0:00";let i=Math.floor(n),s=Math.floor(i/3600),d=Math.floor(i%3600/60),u=i%60;return s>0?`${s}:${String(d).padStart(2,"0")}:${String(u).padStart(2,"0")}`:`${d}:${String(u).padStart(2,"0")}`}function Za(n){if(!n)return"\u2014";let i=Math.floor(n/3600),s=Math.round(n%3600/60);return i>0?`${i} \u5C0F\u65F6 ${s} \u5206`:`${Math.max(1,s)} \u5206\u949F`}function Ca(n){if(!n)return"";let i=new Date(n),s=Date.now()-n;return s<60*1e3?"\u521A\u521A":s<3600*1e3?`${Math.floor(s/6e4)} \u5206\u949F\u524D`:s<1440*60*1e3?`${Math.floor(s/36e5)} \u5C0F\u65F6\u524D`:s<10080*60*1e3?`${Math.floor(s/864e5)} \u5929\u524D`:`${i.getMonth()+1} \u6708 ${i.getDate()} \u65E5`}function fs(n){let s=String(n||"").trim().match(/[A-Za-z\u3400-\u9fff]/);return s?s[0].toUpperCase():"\u266B"}function ea(n){let i=String(n).split("/").filter(Boolean);return i.length<=2?`/${i.join("/")}`:`${i.slice(-2).join("/")}`}var _i="/podwave/api";function za({item:n,size:i=44,className:s=""}){let d={width:i,height:i};if(n&&n.hasCover){let u=n.coverAt?`?v=${n.coverAt}`:"";return on.default.createElement("img",{className:`cover ${s}`,style:d,src:`${_i}/episodes/${n.id}/cover${u}`,alt:"",loading:"lazy",draggable:!1})}return on.default.createElement("div",{className:`cover cover-fallback ${s}`,style:d,"aria-hidden":!0},fs(n&&n.title))}var P=ft(require("react"),1);var ms="/podwave/api";async function Ui(n){let i=await fetch(n),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return s}async function Hi(n,i){let s=await fetch(n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i??{})}),d=await s.json().catch(()=>({}));if(!s.ok)throw new Error(d.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return d}var Vi=n=>["~/Downloads","~/Desktop","~/Documents"].includes(String(n||"").replace(/\/+$/,""));function an({folders:n=[],folderNames:i={},items:s=[],onSubmit:d,onPick:u,onRemoveFolder:g,onRescan:v,onDropFiles:$,onClose:f}){let C=(0,P.useRef)(null),E=(0,P.useRef)(null),S=(0,P.useRef)(f);S.current=f;let[w,z]=(0,P.useState)(""),[y,B]=(0,P.useState)(!1),[_,G]=(0,P.useState)(!1),[Q,H]=(0,P.useState)(!1),[ie,ye]=(0,P.useState)(""),[Fe,ve]=(0,P.useState)(!1),[tt,fe]=(0,P.useState)(""),[Se,he]=(0,P.useState)([]),[De,Ue]=(0,P.useState)([]),[te,be]=(0,P.useState)(!0),[L,U]=(0,P.useState)(null),[re,ke]=(0,P.useState)(!1),Ae=(0,P.useMemo)(()=>{let x=new Map;for(let J of s)J?.root&&x.set(J.root,(x.get(J.root)||0)+1);return x},[s]),$e=(0,P.useCallback)(async()=>{be(!0);try{let x=await Ui(`${ms}/folders/suggestions`);he(Array.isArray(x?.suggestions)?x.suggestions:[]),Ue(Array.isArray(x?.folders)?x.folders:[])}catch{he([])}finally{be(!1)}},[]);(0,P.useEffect)(()=>{$e()},[$e,n.length,i]),(0,P.useEffect)(()=>{let x=C.current;if(!x)return;x.open||x.showModal?.();let J=()=>{x.returnValue="",S.current?.()};x.addEventListener("close",J);let Ne=null;if(!("closedBy"in HTMLDialogElement.prototype)){let Ge=Pe=>{let F=x.getBoundingClientRect();return Pe.clientX<F.left||Pe.clientX>F.right||Pe.clientY<F.top||Pe.clientY>F.bottom},lt=!1,Ve=Pe=>{lt=Ge(Pe)},st=Pe=>{lt&&Ge(Pe)&&x.close()};x.addEventListener("pointerdown",Ve),x.addEventListener("pointerup",st),Ne=()=>{x.removeEventListener("pointerdown",Ve),x.removeEventListener("pointerup",st)}}return()=>{x.removeEventListener("close",J),Ne?.(),x.open&&x.close()}},[]),(0,P.useEffect)(()=>{let x=w.trim();if(!x){U(null),ke(!1);return}let J=!1;ke(!0);let Ne=window.setTimeout(async()=>{try{let Ge=await Hi(`${ms}/folders/preview`,{path:x});J||U(Ge)}catch(Ge){J||U({ok:!1,error:Ge.message})}finally{J||ke(!1)}},250);return()=>{J=!0,window.clearTimeout(Ne)}},[w]);let He=()=>{let x=C.current;x?.open?x.close():f?.()},Je=async()=>{if(!_){G(!0),fe("");try{let x=await u();if(x?.canceled)return;if(x?.error)throw new Error(x.error);x?.path&&(await d(x.path),await $e())}catch(x){fe(x.message)}finally{G(!1)}}},Ee=async x=>{if(!ie){fe(""),ye(x.path);try{if(x.alreadyAdded)await g?.(x.path,{skipConfirm:!0});else{if(x.overlap)throw new Error(`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${x.overlap}`);await d(x.path)}await $e()}catch(J){fe(J.message)}finally{ye("")}}},St=async x=>{x.preventDefault();let J=w.trim();if(!(!J||y)){B(!0),fe("");try{await d(J),z(""),U(null),await $e()}catch(Ne){fe(Ne.message)}finally{B(!1)}}},Xe=async()=>{if(!(!v||Q)){H(!0);try{await v(),await $e()}catch(x){fe(x.message)}finally{H(!1)}}},R=async x=>{if(x.preventDefault(),x.stopPropagation(),ve(!1),!!$)try{await $(x.dataTransfer),await $e()}catch(J){fe(J.message)}},ce=De.length?De:n.map(x=>({path:x,displayPath:x,name:i[x]||ea(x),count:Ae.get(x)||0}));return P.default.createElement("dialog",{ref:C,className:"folder-dialog",closedby:"any","aria-labelledby":"pw-folder-dialog-title"},P.default.createElement("div",{className:"dlg-head"},P.default.createElement("div",{className:"dlg-head-title"},P.default.createElement("span",{className:"dlg-head-dot","aria-hidden":"true"}),P.default.createElement("h1",{id:"pw-folder-dialog-title"},"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u64AD\u5BA2\u6587\u4EF6\u5939")),P.default.createElement("button",{type:"button",className:"dlg-close",onClick:He,"aria-label":"\u5173\u95ED\u5F39\u7A97",title:"\u5173\u95ED (Esc)"},P.default.createElement(Y,{name:"close",size:16}))),P.default.createElement("div",{className:"dlg-body"},P.default.createElement("div",{className:`drop-zone ${Fe?"is-over":""}`,onDragOver:x=>{[...x.dataTransfer?.types||[]].includes("Files")&&(x.preventDefault(),x.stopPropagation(),Fe||ve(!0))},onDragLeave:x=>{x.currentTarget.contains(x.relatedTarget)||ve(!1)},onDrop:R},P.default.createElement("div",{className:"drop-left"},P.default.createElement("div",{className:"drop-icon","aria-hidden":"true"},P.default.createElement(Y,{name:"folder-plus",size:22})),P.default.createElement("div",null,P.default.createElement("strong",null,Fe?"\u677E\u5F00\u4EE5\u6DFB\u52A0\u76EE\u5F55\u6216\u97F3\u9891":"\u4ECE\u7CFB\u7EDF\u9009\u62E9\u5668\u6D4F\u89C8\u6587\u4EF6\u5939"),P.default.createElement("span",null,"\u6216\u76F4\u63A5\u628A\u672C\u5730\u6587\u4EF6\u5939 / \u97F3\u9891\u62D6\u5230\u8FD9\u91CC\uFF0C\u81EA\u52A8\u76D1\u6D4B\u65B0\u589E\u5355\u96C6"))),P.default.createElement("button",{type:"button",className:"btn primary",onClick:Je,disabled:_,autoFocus:!0},_?"\u6253\u5F00\u4E2D\u2026":"\u9009\u62E9\u6587\u4EF6\u5939")),P.default.createElement("div",null,P.default.createElement("div",{className:"dlg-sec-head"},P.default.createElement("span",{className:"dlg-sec-label"},"\u672C\u673A\u5E38\u7528\u76EE\u5F55\uFF08\u70B9\u51FB\u4E00\u952E\u6302\u8F7D / \u53D6\u6D88\uFF09"),te?P.default.createElement("span",{className:"dlg-sec-meta"},"\u63A2\u6D4B\u4E2D\u2026"):null),Se.length?P.default.createElement("div",{className:"suggest-grid"},Se.map(x=>{let Ne=ie===x.path?"\u5904\u7406\u4E2D\u2026":x.alreadyAdded?`\u5DF2\u6302\u8F7D${x.audioCount?` \xB7 ${x.audioCount}${x.truncated?"+":""}`:""}`:x.overlap?"\u8DEF\u5F84\u91CD\u53E0":x.audioCount>0?`\u53D1\u73B0 ${x.audioCount}${x.truncated?"+":""} \u97F3\u9891`:"\u70B9\u51FB\u6302\u8F7D";return P.default.createElement("button",{key:x.path,type:"button",className:`suggest-item ${x.alreadyAdded?"is-added":""} ${x.overlap?"is-overlap":""}`,disabled:!!ie||!!x.overlap,onClick:()=>Ee(x),title:x.overlap?`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${x.overlap}`:x.path},P.default.createElement("span",{className:"suggest-info"},P.default.createElement("span",{className:"suggest-name"},x.label),P.default.createElement("span",{className:"suggest-path"},x.displayPath)),P.default.createElement("span",{className:"suggest-badge"},Ne))})):te?null:P.default.createElement("p",{className:"dlg-muted"},"\u672A\u63A2\u6D4B\u5230\u5E38\u89C1\u672C\u5730\u76EE\u5F55\uFF0C\u8BF7\u4F7F\u7528\u4E0A\u65B9\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u6216\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u8DEF\u5F84\u3002")),ce.length>0?P.default.createElement("div",null,P.default.createElement("div",{className:"dlg-sec-head"},P.default.createElement("span",{className:"dlg-sec-label"},"\u5DF2\u6302\u8F7D\u76EE\u5F55\uFF08",ce.length,"\uFF09"),v?P.default.createElement("button",{type:"button",className:"dlg-rescan-btn",onClick:Xe,disabled:Q},P.default.createElement(Y,{name:"refresh",size:13}),P.default.createElement("span",null,Q?"\u626B\u63CF\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF\u5168\u90E8")):null),P.default.createElement("ul",{className:"mounted-list"},ce.map(x=>P.default.createElement("li",{key:x.path,className:"mounted-row",title:x.path},P.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),P.default.createElement("span",{className:"mounted-info"},P.default.createElement("span",{className:"mounted-name"},x.name),P.default.createElement("span",{className:"mounted-path"},x.displayPath)),P.default.createElement("span",{className:"mounted-count"},x.count," \u96C6"),P.default.createElement("button",{type:"button",className:"mounted-del",onClick:async()=>{await g?.(x.path),await $e()},title:"\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8BE5\u6587\u4EF6\u5939\uFF08\u4E0D\u5220\u9664\u672C\u5730\u6587\u4EF6\uFF09"},"\u79FB\u9664"))))):null,P.default.createElement("form",{onSubmit:St},P.default.createElement("div",{className:"dlg-sec-head"},P.default.createElement("span",{className:"dlg-sec-label"},"\u624B\u52A8\u8DEF\u5F84\u6302\u8F7D\u4E0E\u5B9E\u65F6\u68C0\u6D4B")),P.default.createElement("div",{className:"path-row"},P.default.createElement("input",{ref:E,value:w,onChange:x=>{z(x.target.value),fe("")},placeholder:"\u8F93\u5165\u6216\u7C98\u8D34\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4F8B\u5982 ~/Music/Podcasts",spellCheck:!1,"aria-label":"\u6587\u4EF6\u5939\u8DEF\u5F84"}),P.default.createElement("button",{type:"submit",className:"btn primary",disabled:y||!w.trim()||L&&L.ok===!1},y?"\u6302\u8F7D\u4E2D\u2026":"\u6302\u8F7D\u76EE\u5F55")),re&&w.trim()?P.default.createElement("div",{className:"preview-strip is-pending"},"\u6B63\u5728\u68C0\u67E5\u76EE\u5F55\u8DEF\u5F84\u4E0E\u97F3\u9891\u6570\u91CF\u2026"):L&&w.trim()?L.ok?P.default.createElement("div",{className:"preview-strip is-ok"},P.default.createElement("span",null,L.alreadyAdded?`\u8BE5\u76EE\u5F55\u5DF2\u5728\u5A92\u4F53\u5E93\u4E2D\uFF1A${L.displayPath}\uFF08\u7EA6 ${L.audioCount}${L.truncated?"+":""} \u4E2A\u97F3\u9891\uFF09`:`\u76EE\u5F55\u6709\u6548\uFF1A\u68C0\u6D4B\u5230 ${L.audioCount}${L.truncated?"+":""} \u4E2A\u97F3\u9891\u6587\u4EF6\uFF0C\u53EF\u76F4\u63A5\u6302\u8F7D`),P.default.createElement("span",{className:"preview-code"},"READY")):P.default.createElement("div",{className:"preview-strip is-err"},P.default.createElement("span",null,L.error||"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u76EE\u5F55"),P.default.createElement("span",{className:"preview-code"},"ERR")):null,L?.ok&&Vi(L.displayPath)?P.default.createElement("p",{className:"dlg-muted",style:{marginTop:6}},"\u63D0\u793A\uFF1A\u6302\u8F7D\u300C\u4E0B\u8F7D / \u684C\u9762 / \u6587\u7A3F\u300D\u6839\u76EE\u5F55\u4F1A\u5728\u65E5\u5E38\u4FDD\u5B58\u6587\u4EF6\u65F6\u89E6\u53D1\u626B\u63CF\uFF0C\u66F4\u63A8\u8350\u4E13\u95E8\u5EFA\u4E00\u4E2A\u64AD\u5BA2\u5B50\u6587\u4EF6\u5939\u3002"):null),tt?P.default.createElement("div",{className:"dialog-error"},tt):null),P.default.createElement("div",{className:"dlg-foot"},P.default.createElement("span",null,"Podwave \u4EC5\u8BFB\u53D6\u97F3\u9891\u5143\u6570\u636E\uFF0C\u7EDD\u4E0D\u79FB\u52A8\u3001\u6539\u540D\u6216\u4E0A\u4F20\u539F\u59CB\u6587\u4EF6"),P.default.createElement("button",{type:"button",className:"btn ghost",onClick:He},"\u5B8C\u6210")))}var M=ft(require("react"),1);var Re=ft(require("react"),1);function So({trigger:n,title:i,align:s="end",placement:d="down",className:u="",buttonClassName:g="",disabled:v=!1,children:$}){let[f,C]=(0,Re.useState)(!1),E=(0,Re.useRef)(null);(0,Re.useEffect)(()=>{if(!f)return;let w=y=>{E.current?.contains(y.target)||C(!1)},z=y=>{y.key==="Escape"&&C(!1)};return document.addEventListener("pointerdown",w),document.addEventListener("keydown",z),()=>{document.removeEventListener("pointerdown",w),document.removeEventListener("keydown",z)}},[f]),(0,Re.useEffect)(()=>{v&&f&&C(!1)},[v,f]);let S=["pop-panel",s==="start"?"is-start":"",d==="up"?"is-up":""].filter(Boolean).join(" ");return Re.default.createElement("span",{className:`pop-wrap ${u}`,ref:E},Re.default.createElement("button",{type:"button",className:g||"pop-btn",onClick:()=>C(w=>!w),title:i,disabled:v,"aria-haspopup":"menu","aria-expanded":f},n),f?Re.default.createElement("span",{className:S,role:"menu"},$({close:()=>C(!1)})):null)}function zt({children:n,hint:i,checked:s=!1,danger:d=!1,disabled:u=!1,onSelect:g}){let v=["pop-item",s?"is-on":"",d?"is-danger":""].filter(Boolean).join(" ");return Re.default.createElement("button",{type:"button",className:v,role:s?"menuitemcheckbox":"menuitem","aria-checked":s||void 0,disabled:u,onClick:g},Re.default.createElement("span",null,n),i?Re.default.createElement("span",{className:"pop-hint"},i):null)}function rn({children:n,hint:i,href:s,onSelect:d}){return Re.default.createElement("a",{className:"pop-item",role:"menuitem",href:s,download:!0,onClick:d},Re.default.createElement("span",null,n),i?Re.default.createElement("span",{className:"pop-hint"},i):null)}var Qa=ft(require("react"),1);function nn({value:n,onChange:i,compact:s=!1}){let d=Number.isFinite(Number(n))?Number(n):15;return Qa.default.createElement("label",{className:`sub-size ${s?"compact":""}`,title:"\u8C03\u6574\u5B57\u5E55\u5B57\u53F7\uFF08\u9762\u677F\u548C\u60AC\u6D6E\u5B57\u5E55\u5171\u7528\uFF09"},Qa.default.createElement("span",{className:"sub-size-label"},"\u5B57\u53F7"),Qa.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:d,"aria-label":"\u5B57\u5E55\u5B57\u53F7",onChange:u=>i(Number(u.target.value))}),Qa.default.createElement("span",{className:"sub-size-value"},d))}function hs(n,i=[]){if(n==null||n==="")return null;if(typeof n=="number"&&Number.isFinite(n)){let g=Math.max(0,Math.floor(n)),v=Array.isArray(i)?i[g]||i.find(f=>f&&f.id===g):null,$=v&&typeof v=="object"&&v.label?v.label:`\u8BF4\u8BDD\u4EBA ${g+1}`;return{index:g,label:$}}let s=String(n).trim();if(!s)return null;if(Array.isArray(i)){let g=i.findIndex(v=>v&&typeof v=="object"&&(String(v.id)===s||String(v.raw)===s));if(g>=0){let v=i[g];return{index:Number.isFinite(Number(v.id))?Number(v.id):g,label:v.label||`\u8BF4\u8BDD\u4EBA ${g+1}`}}}let d=/^S0*(\d+)$/i.exec(s);if(d){let g=Math.max(1,Number(d[1]));return{index:g-1,label:`\u8BF4\u8BDD\u4EBA ${g}`}}if(/^\d+$/.test(s)){let g=Number(s);return{index:g,label:`\u8BF4\u8BDD\u4EBA ${g+1}`}}let u=Array.isArray(i)?i.indexOf(s):-1;return{index:u>=0?u:Math.abs(s.charCodeAt(0))%5,label:s}}function bs(n){let i=String(n||"");return i?i.replace(/<\s*br\s*\/?>/gi,`
`).replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi,`
`).replace(/<\s*li[^>]*>/gi,"\u2022 ").replace(/<[^>]+>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&quot;/gi,'"').replace(/&#39;|&#x27;/gi,"'").replace(/\n{3,}/g,`

`).trim():""}var ws="/podwave/api",Wi=M.default.memo(function({line:i,index:s,isActive:d,isEditing:u,isLast:g,draft:v,target:$,speakers:f,editRef:C,onSeek:E,onDraftChange:S,onSaveLine:w,onCancelEdit:z,onSplitLine:y,onMergeLine:B,onEditLine:_,onRetranslateLine:G}){let Q=hs(i.speaker,f);return M.default.createElement("div",{"data-seg":s,className:`seg-row ${d?"active":""} ${u?"is-editing":""}`,role:"button",tabIndex:0,title:`\u8DF3\u8F6C\u5230 ${rt(i.start)}`,onClick:()=>E(i.start),onKeyDown:H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),E(i.start))}},M.default.createElement("span",{className:"seg-time"},rt(i.start)),u?M.default.createElement("span",{className:"seg-edit",onClick:H=>H.stopPropagation()},M.default.createElement("textarea",{ref:C,value:v,rows:Math.min(4,Math.max(2,Math.ceil((v.length||1)/40))),onChange:H=>S(H.target.value),onKeyDown:H=>{H.key==="Enter"&&(H.metaKey||H.ctrlKey)&&w(i.id),H.key==="Escape"&&z()}}),M.default.createElement("span",{className:"seg-edit-actions"},M.default.createElement("button",{className:"seg-tool",onClick:()=>w(i.id)},"\u4FDD\u5B58"),M.default.createElement("button",{className:"seg-tool",onClick:()=>y(i.id,C.current?.selectionStart??Math.floor(v.length/2))},"\u62C6\u5206"),$&&G?M.default.createElement("button",{className:"seg-tool",title:"\u53EA\u91CD\u7FFB\u8FD9\u4E00\u884C\u7684\u8BD1\u6587",onClick:()=>G(i)},"\u91CD\u7FFB"):null,M.default.createElement("button",{className:"seg-tool",onClick:z},"\u53D6\u6D88"))):M.default.createElement(M.default.Fragment,null,Q?M.default.createElement("span",{className:`seg-speaker spk-${Q.index%5}`},Q.label):null,M.default.createElement("span",{className:"seg-text"},i.text,i.translations?.[$]?M.default.createElement("span",{className:"seg-trans"},i.translations[$]):null),M.default.createElement("span",{className:"seg-tools"},M.default.createElement("button",{className:"seg-tool",title:"\u7F16\u8F91\u8FD9\u4E00\u884C",onClick:H=>{H.stopPropagation(),_(i)}},"\u270E"),g?null:M.default.createElement("button",{className:"seg-tool",title:"\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76",onClick:H=>{H.stopPropagation(),B(i.id)}},"\u21E3"))))});function Or({transcript:n,status:i,progress:s,stage:d,chunks:u,queued:g,elapsed:v,error:$,position:f,onSeek:C,onClose:E,onStart:S,onCancel:w,target:z,job:y,onChangeTarget:B,onTranslate:_,onRetranslate:G=null,onRetranslateLine:Q=null,onOpenSettings:H,inline:ie=!1,editingId:ye=null,draft:Fe="",onDraftChange:ve,onEditLine:tt,onSaveLine:fe,onCancelEdit:Se,onSplitLine:he,onMergeLine:De,onValidate:Ue,onResegment:te,issues:be=[],fontSize:L=15,onFontSize:U=null,width:re=null,height:ke=null,onResize:Ae=null}){let $e=(0,M.useRef)(null),He=(0,M.useRef)(null),Je=(0,M.useRef)(null),Ee=(0,M.useRef)(null),[St,Xe]=(0,M.useState)(!1),R=n?.lines?.findIndex(F=>f>=F.start&&f<F.end)??-1;(0,M.useEffect)(()=>{if(R<0||!$e.current)return;$e.current.querySelector(`[data-seg="${R}"]`)?.scrollIntoView({block:"nearest"})},[R]);let ce=F=>{let ne=Ee.current;if(!ne)return null;let Ce=F.clientX-ne.startX,je=F.clientY-ne.startY,h=Math.max(320,window.innerWidth-60),K=Math.max(220,window.innerHeight-(ie?160:140));return ie?{width:null,height:Math.round(Math.min(K,Math.max(240,ne.height+je)))}:{width:Math.round(Math.min(h,Math.max(320,ne.width-Ce))),height:Math.round(Math.min(K,Math.max(200,ne.height-je)))}},x=F=>{if(F.button!==void 0&&F.button!==0)return;let ne=Je.current;if(!ne||!Ae)return;F.preventDefault();let Ce=ne.getBoundingClientRect();Ee.current={startX:F.clientX,startY:F.clientY,width:Ce.width,height:Ce.height},F.currentTarget.setPointerCapture?.(F.pointerId)},J=F=>{if(!Ee.current)return;let ne=ce(F);ne&&Ae(ne.width,ne.height,!1)},Ne=F=>{if(!Ee.current)return;let ne=ce(F);Ee.current=null,F.currentTarget.releasePointerCapture?.(F.pointerId),ne&&Ae(ne.width,ne.height,!0)},Ge=i==="queued"||i==="running",lt=y?.status==="running"||y?.status==="queued",Ve=y?.missing??0,st=lt?`\u7FFB\u8BD1\u4E2D${y?.progress?.total?` ${y.progress.done||0}/${y.progress.total}`:""}`:y?.status==="partial"?"\u7EED\u7FFB":y?.status==="error"?"\u91CD\u8BD5\u7FFB\u8BD1":"\u7FFB\u8BD1",Pe=async()=>{let ne=(n?.lines||[]).map(Ce=>{let je=rt(Ce.start),h=z?Ce.translations?.[z]:"";return h?`${je} ${Ce.text}
${" ".repeat(je.length+1)}${h}`:`${je} ${Ce.text}`}).join(`
`);try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(ne);else{let Ce=document.createElement("textarea");Ce.value=ne,Ce.style.position="fixed",Ce.style.opacity="0",document.body.appendChild(Ce),Ce.select(),document.execCommand("copy"),document.body.removeChild(Ce)}Xe(!0),setTimeout(()=>Xe(!1),1600)}catch{Xe(!1)}};return M.default.createElement("section",{ref:Je,className:`transcript-panel ${ie?"inline":""} ${ke?"is-sized":""}`,style:{"--sub-size":`${L}px`,width:!ie&&re?`${re}px`:void 0,height:ke?`${ke}px`:void 0,maxHeight:ke?"none":void 0}},M.default.createElement("header",{className:"transcript-head"},M.default.createElement("h3",null,"\u5B57\u5E55"),n?M.default.createElement("span",{className:"transcript-meta"},n.language||"\u672A\u77E5\u8BED\u8A00"," \xB7 ",n.lines.length," \u884C",n.speakers?.length?` \xB7 ${n.speakers.length} \u4F4D\u8BF4\u8BDD\u4EBA`:""):null,M.default.createElement("div",{className:"transcript-actions"},M.default.createElement("select",{className:"tr-select",value:z,onChange:F=>B(F.target.value),title:"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F"},M.default.createElement("option",{value:""},"\u4EC5\u539F\u6587"),M.default.createElement("option",{value:"zh"},"\u4E2D\u6587\u53CC\u8BED"),M.default.createElement("option",{value:"en"},"English")),U?M.default.createElement(So,{className:"tr-fs",trigger:"Aa",title:`\u5B57\u5E55\u5B57\u53F7 ${L}px`,align:"end"},()=>M.default.createElement("span",{className:"pop-fs"},M.default.createElement(nn,{value:L,onChange:U}))):null,n&&z&&_?lt?M.default.createElement("span",{className:"mini-link tr-translate is-busy",title:"\u6B63\u5728\u7FFB\u8BD1\u5B57\u5E55"},st):Ve>0?M.default.createElement("button",{className:"mini-link tr-translate is-primary",onClick:_,title:`\u8FD8\u6709 ${Ve} \u884C\u6CA1\u6709\u8BD1\u6587\uFF0C\u70B9\u8FD9\u91CC\u7FFB\u8BD1`},st):null:null,M.default.createElement(So,{className:"tr-more",trigger:"\u22EF",title:"\u66F4\u591A"},({close:F})=>M.default.createElement(M.default.Fragment,null,n?M.default.createElement(zt,{hint:"\u67E5\u7A7A\u884C\u4E0E\u65F6\u95F4\u8F74",onSelect:()=>{F(),Ue()}},"\u6821\u9A8C\u5B57\u5E55"):null,n&&te?M.default.createElement(zt,{hint:"\u788E\u7247\u884C\u62FC\u56DE\u6574\u53E5",onSelect:()=>{F(),te()}},"\u6574\u7406\u65AD\u53E5"):null,n&&z&&G?M.default.createElement(zt,{hint:"\u6574\u7BC7\u8986\u76D6\u91CD\u7FFB\uFF0C\u4F1A\u95EE\u4E00\u53E5",onSelect:()=>{F(),G()}},"\u91CD\u65B0\u7FFB\u8BD1"):null,H?M.default.createElement(zt,{hint:"\u5728 DSH \u8BBE\u7F6E\u4E2D\u8C03\u6574",onSelect:()=>{F(),H()}},"\u8BBE\u7F6E"):null)),n?M.default.createElement(So,{className:"tr-export",trigger:"\u5BFC\u51FA",title:"\u5BFC\u51FA\u5B57\u5E55"},({close:F})=>M.default.createElement(M.default.Fragment,null,M.default.createElement(rn,{hint:z?"\u542B\u65F6\u95F4\u8F74\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u8F74\uFF0C\u526A\u8F91\u8F6F\u4EF6\u7528",href:`${ws}/episodes/${n.id}/transcript/export?format=srt&target=${z||"none"}`,onSelect:F},"\u5B57\u5E55\u6587\u4EF6 .srt"),M.default.createElement(rn,{hint:z?"\u542B\u65F6\u95F4\u6233\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u6233\u7684\u6587\u7A3F",href:`${ws}/episodes/${n.id}/transcript/export?format=md&target=${z||"none"}`,onSelect:F},"\u6587\u7A3F .md"),M.default.createElement(zt,{hint:"\u7EAF\u6587\u672C\uFF0C\u8FDE\u8BD1\u6587\u4E00\u8D77",onSelect:Pe},St?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"))):null,E?M.default.createElement("button",{className:"transcript-close",onClick:E,title:"\u6536\u8D77\u5B57\u5E55\u9762\u677F"},"\xD7"):null)),M.default.createElement("div",{className:"transcript-body",ref:$e},n&&Ge?M.default.createElement("div",{className:"tr-strip"},M.default.createElement("span",null,i==="queued"?"\u6392\u961F\u4E2D\u2026":d==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":d==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":d==="diarizing"?"\u6B63\u5728\u5206\u79BB\u8BF4\u8BDD\u4EBA\u2026":d==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",s?.percent!=null?` ${s.percent}%`:"",d==="translating"&&s?.total?` \xB7 ${s.done||0}/${s.total} \u884C`:u?.total?` \xB7 \u7B2C ${Math.min((u.done||0)+1,u.total)}/${u.total} \u5757`:"",` \xB7 \u5DF2\u51FA ${n.lines.length} \u884C`),w?M.default.createElement("button",{className:"seg-tool",onClick:w},"\u53D6\u6D88"):null):null,n&&be?.length?M.default.createElement("div",{className:"tr-issues"},be.slice(0,5).map(F=>M.default.createElement("div",{key:F},"\xB7 ",F)),be.length>5?M.default.createElement("div",null,"\u2026\u5171 ",be.length," \u6761"):null):null,y?.status==="running"||y?.status==="queued"?M.default.createElement("div",{className:"tr-running"},"\u7FFB\u8BD1\u4E2D\u2026",y.progress?.total?` ${y.progress.done||0}/${y.progress.total}`:""):null,y?.status==="error"?M.default.createElement("div",{className:"tr-running err"},y.error,"\u5F85\u7FFB ",y.missing??0," \u884C\uFF0C\u70B9\u5DE5\u5177\u680F\u7684\u300C\u91CD\u8BD5\u7FFB\u8BD1\u300D\u518D\u8BD5\u4E00\u6B21"):null,y?.status==="partial"?M.default.createElement("div",{className:"tr-running"},"\u5DF2\u7FFB ",y.translated??0,"/",y.total??0," \u884C\uFF0C\u8FD8\u7F3A ",y.missing??0," \u884C \u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7EED\u7FFB\u300D\u63A5\u7740\u7FFB"):null,y?.status==="none"&&z&&n&&(y.missing??0)>0?M.default.createElement("div",{className:"tr-running"},"\u8FD8\u6CA1\u6709\u8BD1\u6587\uFF08\u5171 ",y.missing," \u884C\u5F85\u7FFB\uFF09\u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7FFB\u8BD1\u300D\u5F00\u59CB"):null,n?n.lines.map((F,ne)=>M.default.createElement(Wi,{key:F.id,line:F,index:ne,isActive:ne===R,isEditing:ye===F.id,isLast:ne===n.lines.length-1,draft:ye===F.id?Fe:"",target:z,speakers:n.speakers,editRef:He,onSeek:C,onDraftChange:ve,onSaveLine:fe,onCancelEdit:Se,onSplitLine:he,onMergeLine:De,onEditLine:tt,onRetranslateLine:Q})):Ge?M.default.createElement("div",{className:"transcript-status"},i==="queued"?"\u6392\u961F\u4E2D\u2026":d==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":d==="merging"?"\u6B63\u5728\u5408\u5E76\u5B57\u5E55\u2026":d==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":d==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",s?.percent!=null?` ${s.percent}%`:"",u?.total?` \xB7 \u7B2C ${Math.min(u.done+1,u.total)}/${u.total} \u5757`:""," \xB7 \u5DF2\u7528 "+Math.round((v||0)/1e3)+" \u79D2",s?.percent!=null?M.default.createElement("span",{className:"tx-progress"},M.default.createElement("span",{style:{width:`${s.percent}%`}})):null,M.default.createElement("br",null),M.default.createElement("span",{className:"tx-hint"},"\u957F\u64AD\u5BA2\u4F1A\u81EA\u52A8\u5207\u5757\u8F6C\u5199\uFF1B\u5173\u6389\u9762\u677F\u4E5F\u4F1A\u7EE7\u7EED\u8DD1\uFF0C\u53EF\u5728\u300C\u4EFB\u52A1\u300D\u91CC\u770B\u8FDB\u5EA6\u3002"),M.default.createElement("br",null),w?M.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:w},"\u53D6\u6D88\u8F6C\u5199"):null):$?M.default.createElement("div",{className:"transcript-status"},M.default.createElement("span",{className:"err"},$),M.default.createElement("br",null),M.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:S},"\u91CD\u8BD5")):M.default.createElement("div",{className:"transcript-status"},"\u8FD8\u6CA1\u6709\u8F6C\u5199\u8FD9\u4E00\u96C6\u3002",M.default.createElement("br",null),M.default.createElement("button",{className:"btn primary",style:{marginTop:10},onClick:S},"\u5F00\u59CB\u8F6C\u5199"))),Ae?M.default.createElement(M.default.Fragment,null,ie?null:M.default.createElement(M.default.Fragment,null,M.default.createElement("span",{className:"transcript-grip is-left",onPointerDown:x,onPointerMove:J,onPointerUp:Ne,onPointerCancel:Ne,title:"\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6"}),M.default.createElement("span",{className:"transcript-grip is-top",onPointerDown:x,onPointerMove:J,onPointerUp:Ne,onPointerCancel:Ne,title:"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6"})),M.default.createElement("span",{className:`transcript-resize ${ie?"is-inline":""}`,onPointerDown:x,onPointerMove:J,onPointerUp:Ne,onPointerCancel:Ne,onDoubleClick:()=>Ae(null,null,!0),title:ie?"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09":"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"})):null)}var W=ft(require("react"),1);var Ki=[["original","\u4EC5\u539F\u6587"],["bilingual","\u539F\u6587 + \u8BD1\u6587"],["translation","\u4EC5\u8BD1\u6587"]];function sn({lines:n=[],draft:i="",displayMode:s="bilingual",onDisplayMode:d,status:u="listening",error:g="",device:v="",count:$=0,elapsed:f=0,fontSize:C=15,level:E=0,hint:S="",onStop:w,onSave:z,onClose:y}){let B=(0,W.useRef)(null),_=(0,W.useRef)(null),G=(0,W.useRef)(null),Q=(0,W.useRef)(null),[H,ie]=(0,W.useState)(null),[ye,Fe]=(0,W.useState)(null),ve=n.slice(-6);(0,W.useEffect)(()=>{let L=B.current;L&&(L.scrollTop=L.scrollHeight)},[n.length,i,s]);let tt=(L,U)=>{let re=_.current,ke=re?.offsetWidth||520,Ae=re?.offsetHeight||160;return{x:Math.min(Math.max(8,L),Math.max(8,window.innerWidth-ke-8)),y:Math.min(Math.max(8,U),Math.max(8,window.innerHeight-Ae-8))}},fe=L=>{if(L.button!==void 0&&L.button!==0||L.target instanceof Element&&L.target.closest('button, input, select, a, [role="button"]'))return;let U=_.current;if(!U)return;let re=U.getBoundingClientRect();G.current={dx:L.clientX-re.left,dy:L.clientY-re.top},L.currentTarget.setPointerCapture?.(L.pointerId)},Se=L=>{let U=G.current;U&&ie(tt(L.clientX-U.dx,L.clientY-U.dy))},he=L=>{G.current&&(G.current=null,L.currentTarget.releasePointerCapture?.(L.pointerId))},De=L=>{if(L.button!==void 0&&L.button!==0)return;L.stopPropagation();let U=_.current;if(!U)return;let re=U.getBoundingClientRect();Q.current={startX:L.clientX,startY:L.clientY,width:re.width,height:re.height},L.currentTarget.setPointerCapture?.(L.pointerId)},Ue=L=>{let U=Q.current;if(!U)return;L.stopPropagation();let re=Math.round(Math.min(window.innerWidth-24,Math.max(360,U.width+(L.clientX-U.startX)))),ke=Math.round(Math.min(window.innerHeight-24,Math.max(140,U.height+(L.clientY-U.startY))));Fe({width:re,height:ke})},te=L=>{Q.current&&(L.stopPropagation(),Q.current=null,L.currentTarget.releasePointerCapture?.(L.pointerId))},be=u==="asking";return W.default.createElement("div",{ref:_,className:"live-caption",style:{...H?{left:H.x,top:H.y,bottom:"auto",transform:"none"}:{},...ye?{width:`${ye.width}px`,height:`${ye.height}px`,maxHeight:"none"}:{}}},W.default.createElement("div",{className:"live-caption-head",onPointerDown:fe,onPointerMove:Se,onPointerUp:he,title:"\u62D6\u52A8\u6807\u9898\u680F\u53EF\u4EE5\u632A\u4F4D\u7F6E"},W.default.createElement("span",{className:"live-caption-dot","data-live":u==="listening"?"on":"off","aria-hidden":"true"}),W.default.createElement("span",{className:"live-caption-title"},"\u5B9E\u65F6\u5B57\u5E55"),W.default.createElement("span",{className:"live-caption-meta"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u8BBE\u5907\u2026":null,u==="listening"?`${v||"\u7CFB\u7EDF\u58F0\u97F3"} \xB7 ${$} \u53E5 \xB7 ${rt(f)}`:null,u==="saving"?"\u6B63\u5728\u4FDD\u5B58\u2026":null,be?`\u5DF2\u505C\u6B62 \xB7 \u5171 ${$} \u53E5`:null),W.default.createElement("button",{type:"button",className:"icon-btn live-caption-close",title:be?"\u5173\u6389":"\u505C\u6B62\u5E76\u5173\u95ED",onPointerDown:L=>L.stopPropagation(),onClick:be?y:w},W.default.createElement(Y,{name:"close",size:14}))),W.default.createElement("div",{className:`live-meter ${E>.004?"is-live":""}`,title:"\u8F93\u5165\u7535\u5E73\uFF08\u8BF4\u8BDD\u65F6\u4F1A\u8DF3\uFF09"},W.default.createElement("span",{style:{width:`${Math.min(100,Math.max(2,E*400))}%`}})),W.default.createElement("div",{className:"live-caption-body",ref:B},ve.length||i?W.default.createElement(W.default.Fragment,null,ve.map(L=>{let U=L.translations?.zh||L.translations?.en||"",re=s!=="translation"||!U,ke=s!=="original"&&!!U,Ae=s==="translation"&&U?U:L.text;return W.default.createElement("div",{key:L.id,className:"live-line"},W.default.createElement("p",{className:"live-line-text",style:{fontSize:C}},Ae),re&&ke?W.default.createElement("p",{className:"live-line-tr",style:{fontSize:Math.round(C*.84)}},U):null)}),i?W.default.createElement("div",{className:"live-line is-draft"},W.default.createElement("p",{className:"live-line-text",style:{fontSize:C,opacity:.72}},i," \u2026")):null):W.default.createElement("p",{className:"live-caption-empty"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u97F3\u9891\u8BBE\u5907\u2026":"\u7B49\u7740\u542C\u2026",u==="listening"?" \u64AD\u653E\u4EFB\u4F55\u58F0\u97F3\uFF0C\u5B57\u5E55\u4F1A\u4E00\u53E5\u4E00\u53E5\u51FA\u73B0\u3002":"")),S&&!g?W.default.createElement("p",{className:"live-caption-note"},S):null,g?W.default.createElement("p",{className:"live-caption-error"},g):null,W.default.createElement("div",{className:"live-caption-foot"},be?W.default.createElement(W.default.Fragment,null,W.default.createElement("span",{className:"live-caption-ask"},"\u4FDD\u5B58\u8FD9\u6B21\u5B57\u5E55\uFF1F"),W.default.createElement("button",{className:"btn ghost",onClick:()=>z(!1)},"\u4E0D\u7528"),W.default.createElement("button",{className:"btn primary",onClick:()=>z(!0)},"\u4FDD\u5B58")):W.default.createElement(W.default.Fragment,null,W.default.createElement("span",{className:"live-mode-switch",role:"group","aria-label":"\u663E\u793A\u5185\u5BB9"},Ki.map(([L,U])=>W.default.createElement("button",{key:L,type:"button",className:s===L?"is-on":"",onClick:()=>d?.(L)},U))),W.default.createElement("button",{className:"btn ghost",onClick:w,disabled:u==="saving"},"\u505C\u6B62"))),W.default.createElement("span",{className:"caption-resize",onPointerDown:De,onPointerMove:Ue,onPointerUp:te,onPointerCancel:te,onDoubleClick:()=>Fe(null),title:"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}))}var mt=ft(require("react"),1);var ta={open:!1,options:null,resolve:null},ln=new Set;function xs(){for(let n of ln)n(ta)}function it(n){ta.resolve&&ta.resolve(!1);let i=typeof n=="string"?{message:n}:n||{};return new Promise(s=>{ta={open:!0,options:i,resolve:s},xs()})}function ys(n){return ln.add(n),n(ta),()=>ln.delete(n)}function Ra(n){let i=ta.resolve;ta={open:!1,options:null,resolve:null},xs(),i&&i(!!n)}function dn(){let[n,i]=(0,mt.useState)({open:!1,options:null});if((0,mt.useEffect)(()=>ys(i),[]),(0,mt.useEffect)(()=>{if(!n.open)return;let $=f=>{f.key==="Escape"&&Ra(!1),f.key==="Enter"&&Ra(!0)};return document.addEventListener("keydown",$),()=>document.removeEventListener("keydown",$)},[n.open]),!n.open)return null;let s=n.options||{},d=s.title||"",u=String(s.message||""),g=s.confirmLabel||"\u786E\u5B9A",v=s.cancelLabel||"\u53D6\u6D88";return mt.default.createElement("div",{className:"confirm-overlay",role:"dialog","aria-modal":"true","aria-label":d||"\u786E\u8BA4"},mt.default.createElement("div",{className:"confirm-card"},d?mt.default.createElement("h3",{className:"confirm-title"},d):null,mt.default.createElement("p",{className:"confirm-message"},u),mt.default.createElement("div",{className:"confirm-actions"},mt.default.createElement("button",{type:"button",className:"confirm-btn",onClick:()=>Ra(!1)},v),mt.default.createElement("button",{type:"button",className:`confirm-btn is-primary ${s.danger?"is-danger":""}`,onClick:()=>Ra(!0)},g))))}function cn(n){if(!n||!n.length)return 0;let i=0;for(let s=0;s<n.length;s+=1)i+=n[s]*n[s];return Math.sqrt(i/n.length)}function pn(n){return Math.round((Number(n)||0)*1e3)/1e3}var qi=/blackhole|loopback|vb-?audio|vb-?cable|stereo ?mix|立体声混音|soundflower|virtual|existential|parrot|oray/i,Ji=/microphone|麦克风|mic\b/i;function ks(n){let i=String(n?.label||""),s=String(n?.deviceId||""),d=0;return qi.test(i)&&(d+=100),Ji.test(i)&&(d-=10),i||(d-=5),(s==="default"||s==="communications")&&(d-=30),d}function un(n){let i=(n||[]).filter(s=>s&&s.kind==="audioinput"&&s.deviceId);return i.length?[...i].sort((s,d)=>ks(d)-ks(s))[0]:null}var Br=class{constructor({sampleRate:i=16e3,silenceMs:s=450,maxMs:d=6e3,minMs:u=400,prerollMs:g=300}={}){this.sampleRate=i,this.silenceMs=s,this.maxMs=d,this.minMs=u,this.prerollMs=g,this.total=0,this.noise=null,this.inSpeech=!1,this.preroll=[],this.segment=[],this.segmentStart=0,this.silence=0,this.lastVoiced=0,this.firstVoiced=0}get threshold(){let i=this.noise===null?.005:this.noise;return Math.max(.005,Math.min(.05,i*2.5))}get seconds(){return this.total/this.sampleRate}push(i){let s=[];if(!i||!i.length)return s;let d=this.total;this.total+=i.length;let u=cn(i);this.noise===null&&(this.noise=u);let g=u>=this.threshold;if(!this.inSpeech)return g?(this.segment=this.preroll.slice(),this.segmentStart=this.segment.length?this.segment[0].at:d,this.preroll=[],this.segment.push({at:d,data:i}),this.inSpeech=!0,this.silence=0,this.firstVoiced=d,this.lastVoiced=this.total,s):(this.noise=this.noise*.9+u*.1,this.preroll.push({at:d,data:i}),this.trimPreroll(),s);this.segment.push({at:d,data:i}),g?(this.silence=0,this.lastVoiced=this.total):this.silence+=i.length;let v=(this.total-this.segmentStart)/this.sampleRate*1e3;if(this.silence/this.sampleRate*1e3>=this.silenceMs){let f=this.cut("silence");return f&&s.push(f),s}if(v>=this.maxMs){let f=this.cut("max");f&&s.push(f)}return s}flush(){if(!this.inSpeech)return[];let i=this.cut("flush");return i?[i]:[]}peekSamples(i=6){if(!this.inSpeech||!this.segment.length||(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3<350)return null;let d=this.segment.reduce((E,S)=>E+S.data.length,0),u=Math.round(i*this.sampleRate),g=Math.min(d,u),v=d-g,$=new Float32Array(g),f=0,C=0;for(let E of this.segment){let S=E.data.length;if(f+S<=v){f+=S;continue}let w=Math.max(0,v-f),z=w>0?E.data.subarray(w):E.data;$.set(z,C),C+=z.length,f+=S}return $}cut(i){let s=this.segmentStart/this.sampleRate,d=(this.lastVoiced-this.segmentStart)/this.sampleRate,u=this.segment.reduce((C,E)=>C+E.data.length,0),g=new Float32Array(u),v=0;for(let C of this.segment)g.set(C.data,v),v+=C.data.length;let $=Math.max(s+.2,s+Math.min(d+.12,u/this.sampleRate)),f=(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3;return this.inSpeech=!1,this.segment=[],this.silence=0,i==="silence"&&f<this.minMs?null:{samples:g,start:pn(s),end:pn($),seconds:pn($-s),reason:i}}trimPreroll(){let i=Math.round(this.prerollMs/1e3*this.sampleRate),s=0;for(let d=this.preroll.length-1;d>=0;d-=1)if(s+=this.preroll[d].data.length,s>i){this.preroll=this.preroll.slice(d);return}}};function Ns(n,i=16e3){let s=n instanceof Float32Array?n:Float32Array.from(n||[]),d=new ArrayBuffer(44+s.length*2),u=new DataView(d),g=($,f)=>{for(let C=0;C<f.length;C+=1)u.setUint8($+C,f.charCodeAt(C))};g(0,"RIFF"),u.setUint32(4,36+s.length*2,!0),g(8,"WAVE"),g(12,"fmt "),u.setUint32(16,16,!0),u.setUint16(20,1,!0),u.setUint16(22,1,!0),u.setUint32(24,i,!0),u.setUint32(28,i*2,!0),u.setUint16(32,2,!0),u.setUint16(34,16,!0),g(36,"data"),u.setUint32(40,s.length*2,!0);let v=44;for(let $=0;$<s.length;$+=1){let f=Math.max(-1,Math.min(1,s[$]));u.setInt16(v,f<0?f*32768:f*32767,!0),v+=2}return new Uint8Array(d)}var Xi=`
class PodwaveTap extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0]
    const channel = input && input[0]
    if (channel && channel.length) this.port.postMessage(channel.slice(0))
    return true
  }
}
registerProcessor('podwave-tap', PodwaveTap)
`;async function Cs(){if(!navigator.mediaDevices?.enumerateDevices)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u8BFB\u4E0D\u5230\u97F3\u9891\u8BBE\u5907\u5217\u8868\uFF08\u9700\u8981\u5B89\u5168\u4E0A\u4E0B\u6587\uFF09");return(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="audioinput")}async function zs({deviceId:n="",onSegment:i,onLevel:s,segmenterOptions:d={}}={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u62FF\u4E0D\u5230\u97F3\u9891\u8F93\u5165\u63A5\u53E3");let u;try{u=await navigator.mediaDevices.getUserMedia({audio:{...n?{deviceId:{exact:n}}:{},channelCount:1,echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1})}catch(z){if(z?.name==="OverconstrainedError"&&n)u=await navigator.mediaDevices.getUserMedia({audio:!0,video:!1});else throw new Error(Gi(z))}let g;try{g=new AudioContext({sampleRate:16e3})}catch{g=new AudioContext}let v=g.sampleRate||16e3,$=new Br({...d,sampleRate:v}),f=z=>{i?.({wav:Ns(z.samples,v),start:z.start,end:z.end,seconds:z.seconds,reason:z.reason})},C=z=>{if(z){s?.(cn(z));for(let y of $.push(z))f(y)}},E=g.createMediaStreamSource(u),S;try{let z=URL.createObjectURL(new Blob([Xi],{type:"application/javascript"}));await g.audioWorklet.addModule(z),URL.revokeObjectURL(z),S=new AudioWorkletNode(g,"podwave-tap",{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:"explicit"}),S.port.onmessage=y=>C(y.data)}catch{S=g.createScriptProcessor(2048,1,1),S.onaudioprocess=z=>C(new Float32Array(z.inputBuffer.getChannelData(0)))}let w=g.createGain();return w.gain.value=0,E.connect(S),S.connect(w),w.connect(g.destination),await g.resume().catch(()=>{}),{label:u.getAudioTracks()[0]?.label||"",sampleRate:v,async stop(){try{for(let z of $.flush())f(z)}catch{}try{S.port&&(S.port.onmessage=null),S.onaudioprocess=null}catch{}for(let z of[E,S,w])try{z.disconnect()}catch{}for(let z of u.getTracks())z.stop();await g.close().catch(()=>{})}}}function Gi(n){let i=String(n?.name||"");return i==="NotAllowedError"||i==="SecurityError"?"\u6CA1\u6709\u97F3\u9891\u6743\u9650\u3002\u5728\u7CFB\u7EDF\u91CC\u5141\u8BB8 DSH \u4F7F\u7528\u9EA6\u514B\u98CE/\u97F3\u9891\u8F93\u5165\u4E4B\u540E\u518D\u8BD5":i==="NotFoundError"||i==="DevicesNotFoundError"?"\u627E\u4E0D\u5230\u8FD9\u4E2A\u97F3\u9891\u8BBE\u5907\u3002\u5148\u88C5\u865A\u62DF\u58F0\u5361\uFF08macOS \u7528 BlackHole\uFF09\uFF0C\u518D\u56DE\u6765\u9009\u5B83":i==="NotReadableError"?"\u8FD9\u4E2A\u8BBE\u5907\u88AB\u522B\u7684\u7A0B\u5E8F\u5360\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A\u8F93\u5165\u8BBE\u5907\u8BD5\u8BD5":n?.message||"\u6253\u4E0D\u5F00\u97F3\u9891\u8BBE\u5907"}var m=ft(require("react"),1),et="/podwave/api";async function Bt(n){let i=await fetch(n),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return s}async function Sa(n,i){let s=await fetch(n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i||{})}),d=await s.json().catch(()=>({}));if(!s.ok)throw new Error(d.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return d}function Ss(n){let i=Math.max(0,Math.round(Number(n)||0)),s=Math.floor(i/3600),d=Math.floor(i%3600/60);return s?`${s} \u5C0F\u65F6 ${d} \u5206`:`${d} \u5206\u949F`}function Ms(n){if(!n)return"";let i=new Date(n);return Number.isNaN(i.getTime())?"":`${i.getFullYear()}/${i.getMonth()+1}/${i.getDate()}`}function gn({onPlay:n,currentId:i}){let[s,d]=(0,m.useState)(null),[u,g]=(0,m.useState)(""),[v,$]=(0,m.useState)(""),[f,C]=(0,m.useState)(""),[E,S]=(0,m.useState)(""),[w,z]=(0,m.useState)(0),[y,B]=(0,m.useState)(!1),[_,G]=(0,m.useState)(""),[Q,H]=(0,m.useState)(""),[ie,ye]=(0,m.useState)([]),[Fe,ve]=(0,m.useState)(!1),[tt,fe]=(0,m.useState)(null),[Se,he]=(0,m.useState)([]),[De,Ue]=(0,m.useState)(null),[te,be]=(0,m.useState)(!1),[L,U]=(0,m.useState)(""),[re,ke]=(0,m.useState)(null),[Ae,$e]=(0,m.useState)(!1),[He,Je]=(0,m.useState)(null),[Ee,St]=(0,m.useState)(!1),Xe=(0,m.useCallback)(async(h=!1)=>{ve(!0);try{let K=await Bt(`${et}/xyz/subscriptions${h?"?refresh=1":""}`);ye(K.items||[])}catch(K){R(K)}finally{ve(!1)}},[]);function R(h){let K=String(h?.message||"");if(K.includes("\u767B\u5F55\u5DF2\u8FC7\u671F")||K.includes("\u767B\u5F55\u5DF2\u5931\u6548")){d(ht=>({...ht||{},loggedIn:!1})),ye([]),fe(null),he([]),G(""),g("\u5C0F\u5B87\u5B99\u767B\u5F55\u5DF2\u8FC7\u671F\u3002\u6253\u5F00\u5C0F\u5B87\u5B99 App \u786E\u8BA4\u5DF2\u767B\u5F55\uFF0C\u518D\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u91CD\u65B0\u8FDE\u63A5\u3002");return}g(ce(K))}function ce(h){return h?h.includes("\u8BF7\u5347\u7EA7")?"\u5C0F\u5B87\u5B99\u7684\u77ED\u4FE1\u63A5\u53E3\u8981\u6C42\u65B0\u7248\u5BA2\u6237\u7AEF\u9A8C\u8BC1\uFF0C\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8BFB\u53D6 App \u7684\u767B\u5F55\u6001\u3002":h:"\u767B\u5F55\u5931\u8D25"}async function x(){try{await Sa(`${et}/xyz/open-web`,{})}catch(h){R(h)}}(0,m.useEffect)(()=>{Bt(`${et}/xyz/status`).then(h=>{d(h),h.loggedIn&&Xe()}).catch(h=>R(h)),Bt(`${et}/xyz/local-app`).then(h=>Je(h)).catch(()=>Je({available:!1}))},[Xe]),(0,m.useEffect)(()=>{if(!w)return;let h=setInterval(()=>z(K=>Math.max(0,K-1)),1e3);return()=>clearInterval(h)},[w]);async function J(){if(g(""),!/^1\d{10}$/.test(f.trim())){g("\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7");return}$("send");try{let h=await Sa(`${et}/xyz/auth/send-code`,{phone:f.trim(),areaCode:"+86"});z(60),h.devCode&&g(`\u5F00\u53D1\u6A21\u5F0F\u9A8C\u8BC1\u7801\uFF1A${h.devCode}`)}catch(h){R(h)}finally{$("")}}async function Ne(){if(g(""),!f.trim()||!E.trim()){g("\u8BF7\u586B\u5199\u624B\u673A\u53F7\u548C\u9A8C\u8BC1\u7801");return}$("login");try{await Sa(`${et}/xyz/auth/login`,{phone:f.trim(),code:E.trim(),areaCode:"+86"});let h=await Bt(`${et}/xyz/status`);d(h),await Xe()}catch(h){R(h)}finally{$("")}}async function Ge(){if(g(""),!_.trim()){g("\u8BF7\u7C98\u8D34 refresh token \u6216 access token");return}$("token");try{await Sa(`${et}/xyz/auth/token`,{refreshToken:_.trim(),deviceId:Q.trim()});let h=await Bt(`${et}/xyz/status`);d(h),G(""),await Xe()}catch(h){R(h)}finally{$("")}}async function lt(){g("");try{if(!navigator.clipboard?.readText)throw new Error("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34");let h=await navigator.clipboard.readText();if(!h.trim())throw new Error("\u526A\u8D34\u677F\u662F\u7A7A\u7684");G(h.trim())}catch(h){g(h?.message||"\u8BFB\u53D6\u526A\u8D34\u677F\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34")}}async function Ve(){g(""),$("app");try{await Sa(`${et}/xyz/auth/from-app`,{});let h=await Bt(`${et}/xyz/status`);d(h),await Xe(!0)}catch(h){R(h)}finally{Bt(`${et}/xyz/local-app`).then(h=>Je(h)).catch(()=>{}),$("")}}async function st(){$("logout");try{await Sa(`${et}/xyz/auth/logout`,{}),d({loggedIn:!1}),ye([]),fe(null),he([])}catch(h){R(h)}finally{$("")}}async function Pe(h){fe(h),he([]),Ue(null),be(!0),g("");try{let K=await Bt(`${et}/xyz/podcast/${encodeURIComponent(h.pid)}/episodes?limit=30`);he(K.items||[]),Ue(K.loadMoreKey||null)}catch(K){R(K)}finally{be(!1)}}async function F(){if(!(!tt||!De||te)){be(!0);try{let h=new URLSearchParams({limit:"30",loadMoreKey:De}),K=await Bt(`${et}/xyz/podcast/${encodeURIComponent(tt.pid)}/episodes?${h}`);he(ht=>[...ht,...K.items||[]]),Ue(K.loadMoreKey||null)}catch(h){R(h)}finally{be(!1)}}}async function ne(h){$(`play:${h.eid}`),g("");try{await n(h)}catch(K){R(K)}finally{$("")}}async function Ce(){if(g(""),!L.trim()){g("\u8BF7\u7C98\u8D34\u64AD\u5BA2\u94FE\u63A5\u6216 24 \u4F4D pid");return}$e(!0);try{let h=L.trim();if(/\/episode\//i.test(h)){let K=await Bt(`${et}/xyz/public/episode?url=${encodeURIComponent(h)}`);ke({pid:K.podcast.pid,title:K.podcast.title,author:K.podcast.author,episodes:[K.episode]})}else{let K=await Bt(`${et}/xyz/public/podcast?url=${encodeURIComponent(h)}`);ke(K.podcast)}}catch(h){R(h)}finally{$e(!1)}}async function je(h){$(`pplay:${h.eid}`),g("");try{await n({...h,public:!0})}catch(K){R(K)}finally{$("")}}return s?s.loggedIn?tt?m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-head"},m.default.createElement("button",{className:"btn ghost",onClick:()=>{fe(null),he([])}},"\u2190 \u8FD4\u56DE\u8BA2\u9605"),m.default.createElement("div",{className:"xyz-podcast-title"},tt.title)),te&&Se.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u5355\u96C6\u2026"):null,m.default.createElement("div",{className:"xyz-eps"},Se.map(h=>m.default.createElement("div",{key:h.eid,className:`xyz-ep ${i===`xyz${h.eid}`?"is-current":""}`},m.default.createElement("div",{className:"xyz-ep-main"},m.default.createElement("div",{className:"xyz-ep-title"},h.title),m.default.createElement("div",{className:"xyz-ep-meta"},Ms(h.pubDate)," \xB7 ",Ss(h.duration),h.hasTranscript?m.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,h.hasTranslation?m.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),m.default.createElement("button",{className:"btn primary",disabled:v===`play:${h.eid}`,onClick:()=>ne(h)},v===`play:${h.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E"))),!te&&Se.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u8FD9\u4E2A\u64AD\u5BA2\u6682\u65F6\u6CA1\u6709\u53EF\u64AD\u653E\u7684\u5355\u96C6\u3002"):null,De?m.default.createElement("button",{className:"btn ghost xyz-more",disabled:te,onClick:F},te?"\u52A0\u8F7D\u4E2D\u2026":"\u52A0\u8F7D\u66F4\u591A"):null),u?m.default.createElement("p",{className:"xyz-error"},u):null):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-head"},m.default.createElement("div",null,m.default.createElement("div",{className:"xyz-podcast-title"},"\u5C0F\u5B87\u5B99"),m.default.createElement("div",{className:"xyz-hint"},s.profile?.nickname?`\u5DF2\u767B\u5F55\uFF1A${s.profile.nickname}`:"\u5DF2\u767B\u5F55",(s.profile?.avatar,""))),m.default.createElement("div",{className:"xyz-head-actions"},m.default.createElement("button",{className:"btn ghost",disabled:Fe,onClick:()=>Xe(!0)},Fe?"\u5237\u65B0\u4E2D\u2026":"\u5237\u65B0\u8BA2\u9605"),m.default.createElement("button",{className:"btn ghost",disabled:v==="logout",onClick:st},"\u9000\u51FA\u767B\u5F55"))),Fe?m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u8BA2\u9605\u2026"):null,m.default.createElement("div",{className:"xyz-subs"},ie.map(h=>m.default.createElement("button",{key:h.pid,className:"xyz-sub-card",onClick:()=>Pe(h)},h.cover?m.default.createElement("img",{className:"xyz-cover",src:h.cover,alt:"",loading:"lazy"}):m.default.createElement("div",{className:"xyz-cover xyz-cover-empty"}),m.default.createElement("div",{className:"xyz-sub-text"},m.default.createElement("div",{className:"xyz-sub-title"},h.title),m.default.createElement("div",{className:"xyz-sub-meta"},h.author||""))))),!Fe&&ie.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u8FD8\u6CA1\u6709\u8BA2\u9605\u64AD\u5BA2\uFF0C\u5148\u53BB\u5C0F\u5B87\u5B99 App \u8BA2\u9605\u51E0\u4E2A\u5427\u3002"):null,u?m.default.createElement("p",{className:"xyz-error"},u):null):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-login"},m.default.createElement("h2",null,"\u8FDE\u63A5\u5C0F\u5B87\u5B99"),m.default.createElement("p",{className:"xyz-notice"},"\u5C0F\u5B87\u5B99\u6CA1\u6709\u5F00\u653E API\u3002\u63D2\u4EF6\u8BFB\u53D6\u4F60\u8D26\u53F7\u7684\u767B\u5F55\u6001\u6765\u540C\u6B65\u8BA2\u9605\u5E76\u5728\u7EBF\u64AD\u653E\uFF0Ctoken \u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002 \u7B2C\u4E09\u65B9\u63A5\u53E3\u6709\u6781\u5C0F\u6982\u7387\u89E6\u53D1\u98CE\u63A7\uFF0C\u8BF7\u81EA\u884C\u5224\u65AD\u662F\u5426\u4F7F\u7528\u3002"),m.default.createElement("div",{className:"xyz-actions"},m.default.createElement("button",{className:"btn primary",disabled:v==="app",onClick:Ve},v==="app"?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u53D6\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6001")),m.default.createElement("p",{className:"xyz-hint"},He===null?"\u6B63\u5728\u68C0\u67E5\u672C\u673A\u5C0F\u5B87\u5B99 App\u2026":He.available?`\u5DF2\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6570\u636E${He.deviceId?`\uFF08\u8BBE\u5907 ${He.deviceId.slice(0,8)}\u2026\uFF09`:""}\uFF0C\u70B9\u4E0A\u9762\u6309\u94AE\u5373\u53EF\u8FDE\u63A5\uFF0C\u4E0D\u7528\u518D\u5F00\u7F51\u9875\u6216\u6309 F12\u3002`:`${He.reason||"\u6CA1\u6709\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99\u767B\u5F55\u6001"}\u3002\u5728\u5C0F\u5B87\u5B99 App \u91CC\u767B\u5F55\u540E\u56DE\u5230\u8FD9\u91CC\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002`),m.default.createElement("button",{className:"xyz-link",onClick:()=>St(h=>!h)},Ee?"\u6536\u8D77\u624B\u52A8\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5\uFF08\u7F51\u9875\u7248\u590D\u5236 token / \u9A8C\u8BC1\u7801\u767B\u5F55\uFF09"),Ee?m.default.createElement(m.default.Fragment,null,m.default.createElement("ol",{className:"xyz-steps"},m.default.createElement("li",null,"\u70B9\u4E0B\u9762\u6309\u94AE\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875\u7248\uFF0C\u767B\u5F55\u3002"),m.default.createElement("li",null,"\u6309 F12 \u6253\u5F00\u5F00\u53D1\u8005\u5DE5\u5177\uFF0C\u5207\u5230 Network \u9762\u677F\uFF0C\u5237\u65B0\u9875\u9762\u3002"),m.default.createElement("li",null,"\u70B9\u4EFB\u610F\u4E00\u4E2A web-api.xiaoyuzhoufm.com \u7684\u8BF7\u6C42\uFF0C\u5728 Request Headers \u91CC\u590D\u5236 ",m.default.createElement("code",null,"x-jike-refresh-token"),"\uFF08\u62FF\u4E0D\u5230\u5C31\u590D\u5236 ",m.default.createElement("code",null,"x-jike-access-token"),"\uFF0C\u4E5F\u80FD\u4E34\u65F6\u7528\uFF09\u3002"),m.default.createElement("li",null,"\u7C98\u8D34\u5230\u4E0B\u9762\uFF0C\u70B9\u300C\u8FDE\u63A5\u300D\u3002")),m.default.createElement("div",{className:"xyz-actions"},m.default.createElement("button",{className:"btn ghost",onClick:x},"\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875")),m.default.createElement("div",{className:"xyz-advanced"},m.default.createElement("label",null,m.default.createElement("span",null,"refresh token \u6216 access token"),m.default.createElement("input",{value:_,onChange:h=>G(h.target.value),placeholder:"x-jike-refresh-token / x-jike-access-token"}),m.default.createElement("button",{className:"xyz-link",type:"button",onClick:lt},"\u4ECE\u526A\u8D34\u677F\u7C98\u8D34")),m.default.createElement("label",null,m.default.createElement("span",null,"device id\uFF08\u53EF\u9009\uFF0C\u6362\u8BBE\u5907\u65F6\u586B\uFF09"),m.default.createElement("input",{value:Q,onChange:h=>H(h.target.value),placeholder:"x-jike-device-id"})),m.default.createElement("button",{className:"btn primary",disabled:v==="token",onClick:Ge},v==="token"?"\u9A8C\u8BC1\u4E2D\u2026":"\u8FDE\u63A5")),m.default.createElement("button",{className:"xyz-link",onClick:()=>B(h=>!h)},y?"\u6536\u8D77":"\u624B\u673A\u9A8C\u8BC1\u7801\u767B\u5F55\uFF08\u5C0F\u5B87\u5B99\u53EF\u80FD\u5DF2\u9650\u5236\uFF0C\u6210\u529F\u7387\u4F4E\uFF09"),y?m.default.createElement(m.default.Fragment,null,m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u624B\u673A\u53F7"),m.default.createElement("input",{value:f,onChange:h=>C(h.target.value),placeholder:"11 \u4F4D\u624B\u673A\u53F7",inputMode:"numeric"})),m.default.createElement("button",{className:"btn ghost",disabled:v==="send"||w>0,onClick:J},w>0?`${w}s \u540E\u91CD\u53D1`:v==="send"?"\u53D1\u9001\u4E2D\u2026":"\u53D1\u9001\u9A8C\u8BC1\u7801")),m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u9A8C\u8BC1\u7801"),m.default.createElement("input",{value:E,onChange:h=>S(h.target.value),placeholder:"\u77ED\u4FE1\u9A8C\u8BC1\u7801",inputMode:"numeric"})),m.default.createElement("button",{className:"btn primary",disabled:v==="login",onClick:Ne},v==="login"?"\u767B\u5F55\u4E2D\u2026":"\u767B\u5F55"))):null):null,m.default.createElement("div",{className:"xyz-public"},m.default.createElement("h3",null,"\u4E0D\u767B\u5F55\u4E5F\u80FD\u542C\uFF1A\u516C\u5F00\u64AD\u5BA2"),m.default.createElement("p",{className:"xyz-hint"},"\u7C98\u8D34\u5C0F\u5B87\u5B99\u64AD\u5BA2\u94FE\u63A5\uFF08/podcast/\u2026\uFF09\u6216\u5355\u96C6\u94FE\u63A5\uFF08/episode/\u2026\uFF09\uFF0C\u53EF\u76F4\u63A5\u5728\u7EBF\u64AD\u653E\u5E76\u4E0B\u8F7D\u8F6C\u5199\u516C\u5F00\u5355\u96C6\u3002"),m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u64AD\u5BA2\u94FE\u63A5 / pid"),m.default.createElement("input",{value:L,onChange:h=>U(h.target.value),placeholder:"https://www.xiaoyuzhoufm.com/podcast/\u2026"})),m.default.createElement("button",{className:"btn ghost",disabled:Ae,onClick:Ce},Ae?"\u52A0\u8F7D\u4E2D\u2026":"\u6D4F\u89C8")),re?m.default.createElement("div",{className:"xyz-eps"},m.default.createElement("div",{className:"xyz-ep-title"},re.title,m.default.createElement("span",{className:"xyz-hint"}," \xB7 ",re.author)),re.episodes.map(h=>m.default.createElement("div",{key:h.eid,className:`xyz-ep ${i===`xyz${h.eid}`?"is-current":""}`},m.default.createElement("div",{className:"xyz-ep-main"},m.default.createElement("div",{className:"xyz-ep-title"},h.title),m.default.createElement("div",{className:"xyz-ep-meta"},Ms(h.pubDate)," \xB7 ",Ss(h.duration),h.hasTranscript?m.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,h.hasTranslation?m.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),m.default.createElement("button",{className:"btn primary",disabled:v===`pplay:${h.eid}`,onClick:()=>je(h)},v===`pplay:${h.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E")))):null),u?m.default.createElement("p",{className:"xyz-error"},u):null)):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u8BFB\u53D6\u5C0F\u5B87\u5B99\u767B\u5F55\u72B6\u6001\u2026"))}var X=ft(require("react"),1);var er="/podwave/api";async function Yi(n){let i=await fetch(n),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return s}function vn({items:n=[],onRefresh:i,onFlash:s}){let[d,u]=(0,X.useState)(""),[g,v]=(0,X.useState)(null),[$,f]=(0,X.useState)(!1),[C,E]=(0,X.useState)(!1),S=(0,X.useCallback)(async y=>{u(y),f(!0);try{let B=await Yi(`${er}/live/history/${encodeURIComponent(y)}`);v(B.item||null)}catch(B){s?.(B.message||"\u8BFB\u53D6\u5931\u8D25"),v(null)}finally{f(!1)}},[s]);(0,X.useEffect)(()=>{d&&!n.some(y=>y.id===d)&&(u(""),v(null))},[n,d]);let w=async y=>{if(await it({title:"\u5220\u9664\u8BB0\u5F55",message:"\u5220\u9664\u8FD9\u6761\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55\uFF1F\u4F1A\u540C\u65F6\u5220\u9664\u5BF9\u5E94\u7684 JSON / SRT / MD \u6587\u4EF6\u3002",confirmLabel:"\u5220\u9664"}))try{if(!(await fetch(`${er}/live/history/${encodeURIComponent(y)}`,{method:"DELETE"})).ok)throw new Error("\u5220\u9664\u5931\u8D25");d===y&&(u(""),v(null)),await i?.(),s?.("\u5DF2\u5220\u9664\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55")}catch(B){s?.(B.message||"\u5220\u9664\u5931\u8D25")}},z=async()=>{if(!g?.lines?.length)return;let y=g.target||"zh",B=g.lines.map(_=>{let G=rt(_.start),Q=_.translations?.[y]||_.translations?.zh||_.translations?.en||"";return Q?`${G} ${_.text}
${" ".repeat(G.length+1)}${Q}`:`${G} ${_.text}`}).join(`
`);try{await navigator.clipboard.writeText(B),E(!0),setTimeout(()=>E(!1),1600)}catch{s?.("\u590D\u5236\u5931\u8D25")}};if(g){let y=g.target||"zh";return X.default.createElement("section",{className:"live-history-detail"},X.default.createElement("div",{className:"detail-top"},X.default.createElement("button",{className:"back-link",onClick:()=>{u(""),v(null)}},"\u2190 \u8FD4\u56DE\u5B9E\u65F6\u8BB0\u5F55"),X.default.createElement("div",{className:"live-history-actions"},X.default.createElement("a",{className:"btn ghost",href:`${er}/live/history/${encodeURIComponent(g.id)}/export?format=srt`},"\u5BFC\u51FA .srt"),X.default.createElement("a",{className:"btn ghost",href:`${er}/live/history/${encodeURIComponent(g.id)}/export?format=md`},"\u5BFC\u51FA .md"),X.default.createElement("button",{className:"btn ghost",onClick:z},C?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"),X.default.createElement("button",{className:"btn ghost danger",onClick:()=>w(g.id)},"\u5220\u9664"))),X.default.createElement("h2",{className:"live-history-title"},g.title),X.default.createElement("p",{className:"live-history-sub"},"\u5171 ",g.lines?.length||0," \u53E5 \xB7 ",Ca(g.createdAt)),X.default.createElement("div",{className:"live-history-lines"},(g.lines||[]).map(B=>{let _=B.translations?.[y]||B.translations?.zh||B.translations?.en||"";return X.default.createElement("div",{key:B.id,className:"live-history-line"},X.default.createElement("span",{className:"seg-time"},rt(B.start)),X.default.createElement("span",{className:"seg-text"},B.text,_?X.default.createElement("span",{className:"seg-trans"},_):null))})))}return X.default.createElement("section",{className:"live-history-panel"},$?X.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u8BB0\u5F55\u2026"):null,!$&&n.length===0?X.default.createElement("div",{className:"empty"},X.default.createElement("p",null,"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55"),X.default.createElement("p",{className:"empty-hint"},"\u70B9\u53F3\u4E0A\u89D2\u300C\u5B9E\u65F6\u5B57\u5E55\u300D\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF1B\u5F00\u542F\u300C\u505C\u6B62\u65F6\u81EA\u52A8\u4FDD\u5B58\u300D\u540E\uFF0C\u6BCF\u6B21\u7ED3\u675F\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\uFF0C\u65B9\u4FBF\u56DE\u770B\u548C\u5BFC\u51FA\u3002")):null,!$&&n.length>0?X.default.createElement("div",{className:"live-history-list"},n.map(y=>X.default.createElement("div",{key:y.id,className:"live-history-card",role:"button",tabIndex:0,onClick:()=>S(y.id),onKeyDown:B=>{(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),S(y.id))}},X.default.createElement("div",{className:"live-history-card-main"},X.default.createElement("div",{className:"live-history-card-title"},y.title),X.default.createElement("div",{className:"live-history-card-meta"},Ca(y.createdAt)," \xB7 ",y.lines," \u53E5",y.durationSec?` \xB7 ${Za(y.durationSec)}`:""),y.preview?X.default.createElement("div",{className:"live-history-card-preview"},y.preview):null),X.default.createElement("div",{className:"live-history-card-ops",onClick:B=>B.stopPropagation()},X.default.createElement("a",{className:"mini-link",href:`${er}/live/history/${encodeURIComponent(y.id)}/export?format=md`},"\u5BFC\u51FA MD"),X.default.createElement("button",{className:"mini-link",onClick:()=>w(y.id)},"\u5220\u9664"))))):null)}var oa=require("react"),jr="podwave:themeMode",Fr=new Set(["system","light","dark"]);function Es(n){return Fr.has(n)?n:"system"}function Ts(){try{let n=window.localStorage?.getItem(jr);return n?Es(n):"system"}catch{return"system"}}function fn(n){try{if(!window.localStorage)return;n==="system"?window.localStorage.removeItem(jr):window.localStorage.setItem(jr,n)}catch{}}function Zi(n){let i=String(n||"").match(/rgba?\(([^)]+)\)/);if(!i)return null;let s=i[1].split(",").map(u=>Number.parseFloat(u));if(s.length<3||s.length>3&&s[3]===0)return null;let d=u=>{let g=u/255;return g<=.03928?g/12.92:((g+.055)/1.055)**2.4};return .2126*d(s[0])+.7152*d(s[1])+.0722*d(s[2])}function Qi(){if(typeof document>"u")return null;for(let n of[document.body,document.documentElement]){if(!n)continue;let i=getComputedStyle(n).backgroundColor,s=Zi(i);if(s!==null)return s}return null}function Ds(){if(typeof document>"u")return"dark";let n=Qi();if(n!==null)return n>.5?"light":"dark";let i=[document.documentElement.className,document.documentElement.dataset.theme,document.body?.className].filter(Boolean).join(" ").toLowerCase();return/\blight\b/.test(i)?"light":/\bdark\b/.test(i)?"dark":window.matchMedia?.("(prefers-color-scheme: light)")?.matches?"light":"dark"}function Ri(n,{persistRemote:i=!0}={}){let s=Es(n);return fn(s),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:theme-mode",{detail:{mode:s}})),i&&typeof fetch=="function"&&fetch("/podwave/api/ui-settings",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({themeMode:s})}).then(d=>d.ok?d.json():null).then(d=>{d&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:d}))}).catch(()=>{}),s}function tr(){let[n,i]=(0,oa.useState)(Ds),[s,d]=(0,oa.useState)(Ts);(0,oa.useEffect)(()=>{let v=()=>i(Ds());v();let $=new MutationObserver(v);$.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.body&&$.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]});let f=window.matchMedia?.("(prefers-color-scheme: light)"),C=window.matchMedia?.("(prefers-color-scheme: dark)");f?.addEventListener?.("change",v),C?.addEventListener?.("change",v);let E=y=>{let B=y?.detail?.mode;Fr.has(B)&&d(B)},S=y=>{let B=y?.detail?.themeMode;Fr.has(B)&&(fn(B),d(B))},w=y=>{y.key===jr&&d(Ts())};window.addEventListener("podwave:theme-mode",E),window.addEventListener("podwave:ui-settings",S),window.addEventListener("storage",w);let z=!1;return fetch("/podwave/api/ui-settings").then(y=>y.ok?y.json():null).then(y=>{z||!y||Fr.has(y.themeMode)&&(fn(y.themeMode),d(y.themeMode))}).catch(()=>{}),()=>{z=!0,$.disconnect(),f?.removeEventListener?.("change",v),C?.removeEventListener?.("change",v),window.removeEventListener("podwave:theme-mode",E),window.removeEventListener("podwave:ui-settings",S),window.removeEventListener("storage",w)}},[]);let u=(0,oa.useCallback)(v=>{let $=Ri(v);d($)},[]);return{theme:s==="system"?n:s,mode:s,systemTheme:n,setMode:u}}function Ps(){return tr().theme}function or(n){return String(n||"").replace(/\\/g,"/").replace(/^\/+|\/+$/g,"")}function Ls(n,i){let s=or(i),d=s?`${s}/`:"",u=new Map;for(let g of n){let v=or(g?.rel);if(!v||d&&!v.startsWith(d))continue;let f=v.slice(d.length).split("/")[0];if(!f)continue;let C=d?`${d}${f}`:f,E=u.get(C)||{rel:C,name:f,count:0};E.count+=1,u.set(C,E)}return[...u.values()].sort((g,v)=>g.name.localeCompare(v.name,"zh-Hans-CN"))}function Is(n,i){let s=[{rel:"",label:n}],d=or(i);if(!d)return s;let u="";for(let g of d.split("/").filter(Boolean))u=u?`${u}/${g}`:g,s.push({rel:u,label:g});return s}function As(n,i){let s=or(i);if(!s)return[...n];let d=`${s}/`;return n.filter(u=>{let g=or(u?.rel);return g===s||g.startsWith(d)})}var Ft=[{id:"coral",label:"\u6731\u7EA2"},{id:"amber",label:"\u7425\u73C0"},{id:"emerald",label:"\u7FE0\u7EFF"},{id:"teal",label:"\u9752\u84DD"},{id:"blue",label:"\u94B4\u84DD"},{id:"purple",label:"\u7D2B\u7F57\u5170"},{id:"pink",label:"\u73AB\u7C89"},{id:"slate",label:"\u77F3\u677F\u7070"}];function mn(n){return n&&Ft.find(i=>i.id===n)?.label||"\u9ED8\u8BA4\u7EFF"}function Os(n=[],i=[],s={}){let d=new Set(i.map(v=>v.id)),u=new Map(i.map(v=>[v.id,[]])),g=[];for(let v of n){let $=s?.[v];$&&d.has($)?u.get($).push(v):g.push(v)}return{groups:i.map(v=>({tag:v,folders:u.get(v.id)||[]})),ungrouped:g}}function Bs(n=[],i={},{folder:s,targetFolder:d="",position:u="after",targetTagId:g}={}){let v=i?.[s]||"";if(!s||!n.includes(s))return{folders:[...n],folderTagMap:{...i},tagId:v,changed:!1};let $=[...n],f=v;if(d){if(d===s||!n.includes(d))return{folders:[...n],folderTagMap:{...i},tagId:v,changed:!1};f=i?.[d]||"";let w=n.filter(B=>B!==s),z=w.indexOf(d),y=u==="before"?z:z+1;w.splice(y,0,s),$=w}else if(g!==void 0){if(f=String(g||""),f===v)return{folders:[...n],folderTagMap:{...i},tagId:v,changed:!1};let w=n.filter(B=>B!==s),z=-1;for(let B=0;B<w.length;B+=1)(i?.[w[B]]||"")===f&&(z=B);let y=z>=0?z+1:w.length;w.splice(y,0,s),$=w}else return{folders:[...n],folderTagMap:{...i},tagId:v,changed:!1};let C={...i};f?C[s]=f:delete C[s];let S=$.length!==n.length||$.some((w,z)=>w!==n[z])||f!==v;return{folders:$,folderTagMap:C,tagId:f,changed:S}}var _r=[{id:"none",label:"\u5E73\u94FA\u5217\u8868"},{id:"workspace",label:"\u6309\u5DE5\u4F5C\u533A\u6392\u5E03"},{id:"color",label:"\u6309\u8272\u6807\u6392\u5E03"},{id:"folder",label:"\u6309\u6587\u4EF6\u5939\u6392\u5E03"},{id:"transcript",label:"\u6309\u542C\u5199\u72B6\u6001\u6392\u5E03"}];function Fs(n=[],i="",s={}){return i?i==="__default__"?n.filter(d=>!d?.root||!s?.[d.root]):n.filter(d=>d?.root&&s?.[d.root]===i):n}function js(n=[],i="",s=[],d={}){if(!i)return n;let u=new Set(s.map(g=>g.id));return i==="__ungrouped__"?n.filter(g=>!g?.root||!u.has(d?.[g.root])):u.has(i)?n.filter(g=>g?.root&&d?.[g.root]===i):[]}function _s(n=[],{groupBy:i="none",folders:s=[],folderTags:d=[],folderTagMap:u={},folderColors:g={},folderNames:v={},fallbackFolderLabel:$=f=>f}={}){if(i==="none"||!n.length)return[{key:"all",label:"",color:"",kind:"none",items:n}];if(i==="workspace"||i==="tag"){let f=new Set(d.map(w=>w.id)),C=new Map(d.map(w=>[w.id,[]])),E=[];for(let w of n){let z=w?.root?u?.[w.root]:"";z&&f.has(z)?C.get(z).push(w):E.push(w)}let S=[];for(let w of d){let z=C.get(w.id)||[];z.length&&S.push({key:`tag:${w.id}`,label:w.name,color:w.color,kind:"workspace",items:z})}return E.length&&S.push({key:"tag:__ungrouped__",label:"\u672A\u5F52\u7C7B",color:"",kind:"workspace",items:E}),S}if(i==="color"){let f=new Map(Ft.map(S=>[S.id,[]])),C=[];for(let S of n){let w=S?.root?g?.[S.root]:"";w&&f.has(w)?f.get(w).push(S):C.push(S)}let E=[];for(let S of Ft){let w=f.get(S.id)||[];w.length&&E.push({key:`color:${S.id}`,label:S.label,color:S.id,kind:"color",items:w})}return C.length&&E.push({key:"color:__default__",label:"\u9ED8\u8BA4\u7EFF",color:"",kind:"color",items:C}),E}if(i==="folder"){let f=new Map;for(let S of n){let w=S?.root||"__other__",z=f.get(w)||[];z.push(S),f.set(w,z)}let C=[],E=new Set;for(let S of s){let w=f.get(S);w?.length&&(E.add(S),C.push({key:`folder:${S}`,label:v?.[S]||$(S),color:g?.[S]||"",kind:"folder",items:w}))}for(let[S,w]of f.entries())E.has(S)||!w.length||C.push({key:`folder:${S}`,label:S==="__other__"?"\u5176\u4ED6\u6765\u6E90":v?.[S]||$(S),color:S==="__other__"?"":g?.[S]||"",kind:"folder",items:w});return C}if(i==="transcript"){let f=[],C=[],E=[];for(let w of n)w?.hasTranscript&&!w?.partialTranscript&&w?.hasTranslation?f.push(w):w?.hasTranscript&&!w?.partialTranscript?C.push(w):E.push(w);let S=[];return f.length&&S.push({key:"tx:bilingual",label:"\u53CC\u8BED\u5B57\u5E55",color:"teal",kind:"transcript",items:f}),C.length&&S.push({key:"tx:transcribed",label:"\u4EC5\u6709\u5B57\u5E55",color:"emerald",kind:"transcript",items:C}),E.length&&S.push({key:"tx:pending",label:"\u672A\u542C\u5199",color:"slate",kind:"transcript",items:E}),S}return[{key:"all",label:"",color:"",kind:"none",items:n}]}function Us(n){if(n.type==="download")return n.status==="done"?"\u5DF2\u4E0B\u8F7D":n.status==="error"||n.status==="interrupted"?n.error||"\u4E0B\u8F7D\u5931\u8D25":`\u4E0B\u8F7D\u4E2D${n.progress?` ${n.progress}%`:""}`;let i=n.progress?.percent,s=n.chunks?.total?` \xB7 ${n.chunks.done}/${n.chunks.total} \u5757`:"";return n.status==="done"?`\u5B8C\u6210${n.lineCount?` \xB7 ${n.lineCount} \u884C`:""}${n.language?` \xB7 ${n.language}`:""}`:n.status==="error"||n.status==="interrupted"?n.error||"\u5931\u8D25":n.status==="cancelled"?n.error||"\u5DF2\u53D6\u6D88":n.status==="queued"?"\u6392\u961F\u4E2D":`${n.stage==="translating"?"\u7FFB\u8BD1\u4E2D":n.stage==="diarizing"?"\u8BC6\u522B\u8BF4\u8BDD\u4EBA":n.stage==="merging"?"\u5408\u5E76\u5B57\u5E55":n.stage==="preparing"?"\u51C6\u5907\u97F3\u9891":n.stage==="cancelling"?"\u6B63\u5728\u53D6\u6D88":"\u8F6C\u5199\u4E2D"}${i!=null?` ${i}%`:""}${s}`}var I="/podwave/api",aa="application/x-podwave-folder",el=[.5,.75,1,1.25,1.5,1.75,2],Hs=t.default.memo(function({visible:i,progress:s,currentId:d,playing:u,batchMode:g,selected:v,onOpenEpisode:$,onToggleSelected:f,onToggleFavorite:C}){return t.default.createElement("div",{className:"episode-list"},i.map((E,S)=>{let w=s[E.id],z=w&&E.duration?w.position/E.duration:0,y=z>=.97,B=Math.min(100,Math.max(0,z*100)),_=d===E.id;return t.default.createElement("button",{key:E.id,className:`row ${_?"is-current":""} ${y?"is-finished":""} ${g&&v.includes(E.id)?"is-selected":""}`,onClick:()=>g?f(E.id):$(E,!0)},t.default.createElement("span",{className:"col-index row-index"},g?v.includes(E.id)?t.default.createElement("span",{className:"row-check"},t.default.createElement(Y,{name:"check",size:14})):null:_&&u?t.default.createElement("span",{className:"playing-bars"},t.default.createElement("i",null),t.default.createElement("i",null),t.default.createElement("i",null)):S+1),t.default.createElement("span",{className:"row-main"},t.default.createElement(za,{item:E,size:40}),t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},E.title),t.default.createElement("span",{className:"row-meta"},t.default.createElement("span",{className:"row-meta-text"},E.artist,E.album?` \xB7 ${E.album}`:""," \xB7 ",Ca(E.mtime)),E.hasTranscript?t.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,E.hasTranslation?t.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null))),t.default.createElement("span",{className:"col-duration row-duration"},Za(E.duration)),t.default.createElement("span",{className:`row-star ${E.favorite?"is-on":""}`,role:"button",title:E.favorite?"\u53D6\u6D88\u6536\u85CF":"\u6536\u85CF",onClick:G=>{G.stopPropagation(),C(E)}},"\u2605"),t.default.createElement("span",{className:"col-progress row-progress"},y?t.default.createElement("span",{className:"finished-mark"},t.default.createElement(Y,{name:"check",size:14})," \u5DF2\u64AD\u5B8C"):B>0?t.default.createElement("span",{className:"mini-track"},t.default.createElement("span",{style:{width:`${B}%`}})):null))}))});async function Me(n){let i=await fetch(n);if(!i.ok){let s=await i.json().catch(()=>({}));throw new Error(s.error||i.statusText)}return i.json()}async function ee(n,i,s){let d=await fetch(n,{method:i,headers:s?{"Content-Type":"application/json"}:void 0,body:s?JSON.stringify(s):void 0});if(!d.ok){let u=await d.json().catch(()=>({}));throw new Error(u.error||d.statusText)}return d.json()}async function tl(n,i=1200){let s=await createImageBitmap(n),d=Math.min(1,i/Math.max(s.width,s.height)),u=Math.max(1,Math.round(s.width*d)),g=Math.max(1,Math.round(s.height*d)),v=document.createElement("canvas");v.width=u,v.height=g;let $=v.getContext("2d");$.fillStyle="#16161a",$.fillRect(0,0,u,g),$.drawImage(s,0,0,u,g),typeof s.close=="function"&&s.close();let f=await new Promise(C=>v.toBlob(C,"image/jpeg",.9));if(!f)throw new Error("\u8FD9\u5F20\u56FE\u8BFB\u4E0D\u51FA\u6765\uFF0C\u6362\u4E00\u5F20\u8BD5\u8BD5");return f}function hn(){let{mode:n,setMode:i}=tr(),[s,d]=(0,t.useState)([]),[u,g]=(0,t.useState)([]),[v,$]=(0,t.useState)({}),[f,C]=(0,t.useState)(""),[E,S]=(0,t.useState)(""),w=(0,t.useRef)(!1),[z,y]=(0,t.useState)(!1),B=(0,t.useRef)(null),[_,G]=(0,t.useState)([]),[Q,H]=(0,t.useState)({}),[ie,ye]=(0,t.useState)({}),[Fe,ve]=(0,t.useState)(""),[tt,fe]=(0,t.useState)({}),[Se,he]=(0,t.useState)(!1),[De,Ue]=(0,t.useState)(""),[te,be]=(0,t.useState)("coral"),[L,U]=(0,t.useState)(""),[re,ke]=(0,t.useState)(""),[Ae,$e]=(0,t.useState)(""),He=(0,t.useRef)(!1),[Je,Ee]=(0,t.useState)(""),[St,Xe]=(0,t.useState)(""),R=(0,t.useRef)(""),[ce,x]=(0,t.useState)(null),[J,Ne]=(0,t.useState)({}),[Ge,lt]=(0,t.useState)({running:!1}),[Ve,st]=(0,t.useState)({rate:1,volume:.9,lastEpisodeId:null}),[Pe,F]=(0,t.useState)(!1),[ne,Ce]=(0,t.useState)(!1),[je,h]=(0,t.useState)(0),[K,ht]=(0,t.useState)(0),[rr,Mo]=(0,t.useState)(0),[To,Do]=(0,t.useState)(!1),[bt,Eo]=(0,t.useState)(""),[ra,jt]=(0,t.useState)([]),[Po,nr]=(0,t.useState)("recent"),[ot,na]=(0,t.useState)("all"),[V,Rt]=(0,t.useState)(""),[We,wt]=(0,t.useState)(""),[Lo,Le]=(0,t.useState)(""),[Mt,Io]=(0,t.useState)("all"),[xt,Tt]=(0,t.useState)(""),[lo,_t]=(0,t.useState)(""),[sa,Ma]=(0,t.useState)(()=>{try{let e=window.localStorage.getItem("podwave:groupBy"),a=e==="tag"?"workspace":e;return _r.some(r=>r.id===a)?a:"none"}catch{return"none"}}),[ia,la]=(0,t.useState)({}),[Ye,Ie]=(0,t.useState)(null),[Z,sr]=(0,t.useState)(null),[Ut,yt]=(0,t.useState)(!1),[Dt,Ht]=(0,t.useState)(0),[Et,Ta]=(0,t.useState)(0),[Da,ir]=(0,t.useState)(!0),[Ur,po]=(0,t.useState)(!1),[lr,Ze]=(0,t.useState)(""),[Ea,Pa]=(0,t.useState)(""),[se,ae]=(0,t.useState)(null),[Oe,co]=(0,t.useState)("none"),[dr,da]=(0,t.useState)(null),[Pt,pr]=(0,t.useState)(null),La=(0,t.useRef)(new Set),[eo,cr]=(0,t.useState)(15),[uo,Ao]=(0,t.useState)({width:null,height:null}),[go,Oo]=(0,t.useState)(null),Ia=(0,t.useRef)(null),[Aa,Vt]=(0,t.useState)(!1),[to,pa]=(0,t.useState)(0),[Oa,Wt]=(0,t.useState)(""),[oe,vo]=(0,t.useState)(!1),[me,Bo]=(0,t.useState)(!0),[fo,Hr]=(0,t.useState)(null),[Be,oo]=(0,t.useState)("zh"),[Kt,Ba]=(0,t.useState)(!0),[dt,kt]=(0,t.useState)({status:"none"}),[Fo,ur]=(0,t.useState)([]),[ca,mo]=(0,t.useState)(""),[gr,Fa]=(0,t.useState)(!1),[vr,ja]=(0,t.useState)(!1),[qt,fr]=(0,t.useState)(null),[ua,Jt]=(0,t.useState)(!1),[ho,ga]=(0,t.useState)([]),[va,_a]=(0,t.useState)(!1),[nt,Nt]=(0,t.useState)([]),[ao,bo]=(0,t.useState)(null),[jo,fa]=(0,t.useState)(""),[Ua,Ha]=(0,t.useState)([]),[le,pt]=(0,t.useState)("idle"),[mr,ro]=(0,t.useState)([]),[Vr,Lt]=(0,t.useState)(""),[hr,_o]=(0,t.useState)(""),[br,Uo]=(0,t.useState)(0),[wo,l]=(0,t.useState)(0),[p,N]=(0,t.useState)(0),[de,ct]=(0,t.useState)(""),[$t,Xt]=(0,t.useState)(!1),[Gt,Ho]=(0,t.useState)(!1),[at,wr]=(0,t.useState)(null),[Vo,xr]=(0,t.useState)(!0),[Va,ma]=(0,t.useState)(!1),[cl,wn]=(0,t.useState)(.78),[ul,xn]=(0,t.useState)(18),[gl,yn]=(0,t.useState)(780),[Ks,yr]=(0,t.useState)("bilingual"),Qe=(0,t.useRef)(null),Wo=(0,t.useRef)(""),kn=(0,t.useRef)(null),pe=(0,t.useRef)(null),Nn=(0,t.useRef)(null),It=(0,t.useRef)(0),ha=(0,t.useRef)(Ve),Ko=(0,t.useRef)(0),$n=(0,t.useRef)(0),Cn=(0,t.useRef)(0),zn=(0,t.useRef)(0),qs=(0,t.useRef)(!1),Wr=(0,t.useRef)(!1),ba=(0,t.useRef)(null),xo=(0,t.useRef)([]),kr=(0,t.useRef)(!1),no=(0,t.useRef)(""),Ke=(0,t.useRef)([]),Kr=(0,t.useRef)(0),Wa=(0,t.useRef)(0),yo=(0,t.useRef)(0),Sn=(0,t.useRef)(!0),Mn=(0,t.useRef)(0),Tn=(0,t.useRef)(Be),Dn=(0,t.useRef)(Kt);(0,t.useEffect)(()=>{Ce(!1),Ye&&Bo(!0)},[Ye]),(0,t.useEffect)(()=>{ha.current=Ve},[Ve]),(0,t.useEffect)(()=>{pe.current=Z},[Z]),(0,t.useEffect)(()=>{Nn.current=se},[se]),(0,t.useEffect)(()=>{It.current=Et},[Et]),(0,t.useEffect)(()=>{Tn.current=Be},[Be]),(0,t.useEffect)(()=>{Dn.current=Kt},[Kt]);let ko=(0,t.useCallback)(async()=>{try{let e=await Me(`${I}/live/history`);ur(Array.isArray(e?.items)?e.items:[])}catch{}},[]);(0,t.useEffect)(()=>{ko()},[ko]),(0,t.useEffect)(()=>{let e=!1;return Me(`${I}/transcribe/settings`).then(a=>{e||pr(a||null)}).catch(()=>{}),()=>{e=!0}},[]),(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let a=await Me(`${I}/ui-settings`);!e&&a&&(Fa(!!a.sidebarCollapsed),Number.isFinite(Number(a.subtitleSize))&&cr(Number(a.subtitleSize)),Ao({width:Number.isFinite(Number(a.transcriptW))&&a.transcriptW!==null?Number(a.transcriptW):null,height:Number.isFinite(Number(a.transcriptH))&&a.transcriptH!==null?Number(a.transcriptH):null}),Number.isFinite(Number(a.episodeLeftW))&&a.episodeLeftW!==null&&Oo(Number(a.episodeLeftW)),typeof a.autoShowTranslation=="boolean"&&Ba(a.autoShowTranslation),(a.translateTarget===""||a.translateTarget==="zh"||a.translateTarget==="en")&&oo(a.translateTarget))}catch{}})(),()=>{e=!0}},[]);let No=(0,t.useCallback)(e=>{fetch(`${I}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})},[]),En=(0,t.useCallback)(e=>{let a=Math.max(12,Math.min(42,Math.round(Number(e)||15)));cr(a),No({subtitleSize:a})},[No]),Pn=(0,t.useCallback)((e,a,r)=>{let c={width:e??null,height:a??null};Ao(c),r&&No({transcriptW:c.width,transcriptH:c.height})},[No]),Nr=(0,t.useRef)(null),Ln=(0,t.useRef)(null),In=e=>{let a=Nr.current;return a?Math.round(Math.min(460,Math.max(140,a.width+(e.clientX-a.startX)))):null},Js=e=>{if(e.button!==void 0&&e.button!==0)return;let a=Ln.current;a&&(e.preventDefault(),Nr.current={startX:e.clientX,width:a.getBoundingClientRect().width},e.currentTarget.setPointerCapture?.(e.pointerId))},Xs=e=>{let a=In(e);a!=null&&Oo(a)},An=e=>{if(!Nr.current)return;let a=In(e);Nr.current=null,e.currentTarget.releasePointerCapture?.(e.pointerId),a!=null&&(Oo(a),No({episodeLeftW:a}))},Gs=()=>{Oo(null),No({episodeLeftW:null})},Ys=()=>Ia.current?.click(),Zs=async e=>{if(!(!e||!Ye)){Vt(!0);try{let a=await tl(e),r=await fetch(`${I}/episodes/${encodeURIComponent(Ye)}/cover`,{method:"POST",headers:{"content-type":"image/jpeg"},body:a});if(!r.ok){let c=await r.json().catch(()=>({}));throw new Error(c.error||"\u6362\u5C01\u9762\u5931\u8D25")}await we(),T("\u5C01\u9762\u5DF2\u66F4\u65B0")}catch(a){T(String(a.message||a))}finally{Vt(!1)}}},Qs=async()=>{if(Ye){Vt(!0);try{let e=await fetch(`${I}/episodes/${encodeURIComponent(Ye)}/cover`,{method:"DELETE"});if(!e.ok){let a=await e.json().catch(()=>({}));throw new Error(a.error||"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762\u5931\u8D25")}await we(),T("\u5DF2\u6062\u590D\u9ED8\u8BA4\u5C01\u9762")}catch(e){T(String(e.message||e))}finally{Vt(!1)}}},On=(0,t.useCallback)(()=>{Fa(e=>{let a=!e;return fetch(`${I}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({sidebarCollapsed:a})}).catch(()=>{}),a})},[]),T=(0,t.useCallback)(e=>{Pa(e),window.clearTimeout(zn.current),zn.current=window.setTimeout(()=>Pa(""),2600)},[]);(0,t.useEffect)(()=>{if(le!=="listening"&&le!=="asking")return;l(Date.now());let e=window.setInterval(()=>l(Date.now()),1e3);return()=>window.clearInterval(e)},[le]),(0,t.useEffect)(()=>{if(le!=="listening")return;let e=window.setInterval(()=>N(Kr.current),200);return()=>window.clearInterval(e)},[le]),(0,t.useEffect)(()=>{if(le!=="listening"||Gt)return;let e=window.setInterval(()=>{let a=Date.now()-(Wa.current||0);a>6e3&&Ke.current.length===0?ct("\u6CA1\u6536\u5230\u58F0\u97F3\u3002\u7CFB\u7EDF\u8F93\u51FA\u8981\u9009\u300C\u591A\u8F93\u51FA\u8BBE\u5907\u300D\uFF08\u626C\u58F0\u5668 + BlackHole 2ch\uFF09\uFF0C\u53EA\u9009\u626C\u58F0\u5668\u7684\u8BDD\u63D2\u4EF6\u542C\u4E0D\u5230"):a<1500&&ct("")},1200);return()=>window.clearInterval(e)},[le,Gt]);let so=(0,t.useCallback)(e=>{fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"update",payload:e})}).catch(()=>{})},[]),Bn=(0,t.useCallback)(async()=>{if(!kr.current){kr.current=!0;try{for(;xo.current.length;){let e=xo.current.shift(),a=no.current;if(!a)break;try{let r=await fetch(`${I}/live/segment?session=${encodeURIComponent(a)}&start=${e.start}&end=${e.end}`,{method:"POST",headers:{"content-type":"audio/wav"},body:e.wav}),c=await r.json().catch(()=>({}));if(!r.ok)throw new Error(c.error||r.statusText);if(c.lines?.length){Ke.current=[...Ke.current,...c.lines],ro(Ke.current);let D=Ke.current,O=D[D.length-1],b=D[D.length-2];so({text:O?.text||"",translation:O?.translations?.zh||O?.translations?.en||"",previous:b?.text||"",previousTranslation:b?.translations?.zh||b?.translations?.en||"",status:"listening",hint:""})}Lt(c.lastError||"")}catch(r){Lt(r.message||String(r))}}}finally{kr.current=!1}}},[so]),vl=(0,t.useCallback)(e=>{Number.isFinite(Number(e.opacity))&&wn(Number(e.opacity)),Number.isFinite(Number(e.fontSize))&&xn(Number(e.fontSize)),Number.isFinite(Number(e.width))&&yn(Number(e.width)),so(e),window.clearTimeout(Mn.current),Mn.current=window.setTimeout(()=>{ee(`${I}/live/settings`,"PUT",e).catch(()=>{})},600)},[so]),qo=(0,t.useCallback)(async e=>{pt("saving");let a=no.current;no.current="",fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{});try{(await ee(`${I}/live/stop`,"POST",{session:a,save:!!e})).saved?(ko(),T("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u5728\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u67E5\u770B")):T("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u7ED3\u675F")}catch(r){T(`\u7ED3\u675F\u5B9E\u65F6\u5B57\u5E55\u5931\u8D25\uFF1A${r.message||r}`)}finally{fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{}),Xt(!1),Ho(!1),ma(!1),yo.current=0,xo.current=[],Ke.current=[],pt("idle"),ro([]),mo(""),Lt(""),_o(""),Uo(0)}},[T,ko]),Fn=(0,t.useCallback)(async()=>{if(Gt){try{await ee(`${I}/live/tap`,"POST",{action:"stop",keep:!0})}catch{}try{let r=await Me(`${I}/live/lines?since=${yo.current}`);Array.isArray(r?.lines)&&r.lines.length&&(Ke.current=[...Ke.current,...r.lines],ro(Ke.current),yo.current=Ke.current[Ke.current.length-1]?.id||yo.current)}catch{}Ke.current.length?await qo(Vo):await qo(!1);return}let e=ba.current;ba.current=null,e&&await e.stop().catch(()=>{});let a=Date.now()+5e3;for(;(xo.current.length||kr.current)&&Date.now()<a;)await new Promise(r=>setTimeout(r,150));Ke.current.length&&!$t?pt("asking"):await qo(Ke.current.length?Vo:!1)},[qo,$t,Vo,Gt]);(0,t.useEffect)(()=>{if(!Gt&&!$t||le!=="listening")return;let e=!1,a=window.setInterval(async()=>{try{let r=await Me(`${I}/live/lines?since=${yo.current}`);if(e)return;if(Gt){let c=!1,D=[...Ke.current];if(Array.isArray(r?.lines)&&r.lines.length){for(let O of r.lines)D.some(b=>b.id===O.id)||D.push(O);c=!0}if(Array.isArray(r?.recent)&&r.recent.length)for(let O of r.recent){let b=D.findIndex(j=>j.id===O.id);b>=0&&O.translations&&JSON.stringify(D[b].translations)!==JSON.stringify(O.translations)&&(D[b]={...D[b],translations:O.translations},c=!0)}c&&(Ke.current=D,ro(D),yo.current=D[D.length-1]?.id||yo.current),mo(typeof r?.draft=="string"?r.draft:""),["original","bilingual","translation"].includes(r?.displayMode)&&yr(r.displayMode),Number.isFinite(Number(r?.level))&&(Kr.current=Number(r.level),Number(r.level)>.004&&(Wa.current=Date.now())),typeof r?.hint=="string"&&r.hint!==de&&ct(r.hint),r?.lastError&&Lt(String(r.lastError))}if(r?.alive===!1){let c=ba.current;ba.current=null,c&&c.stop().catch(()=>{}),no.current="",xo.current=[],yo.current=0,Ke.current=[],ro([]),mo(""),Xt(!1),Ho(!1),ma(!1),pt("idle"),_o(""),Uo(0),ct(""),ko()}}catch{}},500);return()=>{e=!0,window.clearInterval(a)}},[Gt,$t,le,de,ko]);let Rs=(0,t.useCallback)(e=>{["original","bilingual","translation"].includes(e)&&(yr(e),so({displayMode:e}),ee(`${I}/live/settings`,"PUT",{displayMode:e}).catch(()=>{}))},[so]),jn=(0,t.useCallback)(async(e={})=>{try{let a=Number.isFinite(Number(e.opacity))?Number(e.opacity):.78,r=Number.isFinite(Number(e.fontSize))?Number(e.fontSize):18,c=Number.isFinite(Number(e.width))?Number(e.width):780,D=Number.isFinite(Number(e.height))&&Number(e.height)>=88?Number(e.height):0,O=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";wn(a),xn(r),yn(c),yr(O);let b=await ee(`${I}/live/window`,"POST",{action:"open"});if(b?.ok)return Xt(!0),so({text:"",status:"listening",hint:"\u542C\u7740\u5462\uFF0C\u64AD\u653E\u58F0\u97F3\u5C31\u4F1A\u51FA\u5B57\u5E55",opacity:a,fontSize:r,width:c,height:D,displayMode:O,saveOnStop:Sn.current}),!0;Xt(!1),b?.error&&T(`\u72EC\u7ACB\u5B57\u5E55\u7A97\u6CA1\u6253\u5F00\uFF0C\u5B57\u5E55\u663E\u793A\u5728\u5361\u7247\u91CC\uFF1A${b.error}`)}catch{Xt(!1)}return!1},[T,so]),ei=(0,t.useCallback)(async()=>{if(!(le==="starting"||le==="listening")){Lt(""),ro([]),Ke.current=[],pt("starting");try{let e=await Me(`${I}/live`);xr(e.saveOnStop!==!1),Sn.current=e.saveOnStop!==!1;let a=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";if(yr(a),!e.ready)throw new Error("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u7EBF\u4E0A\u8BED\u97F3\u8BC6\u522B\u901A\u9053\u3002\u8BF7\u5148\u5728 DSH \u767B\u5F55 DeepSeek \u8D26\u53F7\uFF0C\u6216\u5728\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u68C0\u67E5\u8F6C\u5199\u901A\u9053");let r=e.deviceId||"",c=e.deviceLabel||"";if(!r){let j=await Cs().catch(()=>[]),ge=un(j);ge&&(r=ge.deviceId,c=ge.label||"")}if(e.tap?.supported!==!1&&e.source!=="browser"){ma(!0);try{let j=await ee(`${I}/live/tap`,"POST",{target:e.target||"zh",displayMode:a,chunkMs:200});if(j?.ok){wr(j),Ho(!0),no.current=j.session?.id||"",_o("\u7CFB\u7EDF\u97F3\u9891"),Uo(Date.now()),pt("listening"),Wa.current=Date.now(),await jn(e)||ma(!1);return}ma(!1),T(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${j?.error||"\u672A\u77E5\u539F\u56E0"}`)}catch(j){ma(!1),T(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${j.message||j}`)}}Ho(!1);let O=await ee(`${I}/live/start`,"POST",{target:e.target||"zh",displayMode:a});if(!O?.session?.id)throw new Error("\u5BBF\u4E3B\u6CA1\u7ED9\u51FA\u4F1A\u8BDD id");no.current=O.session.id;let b=await zs({deviceId:r,onLevel:j=>{Kr.current=j,j>.004&&(Wa.current=Date.now())},onSegment:j=>{xo.current.length>8&&xo.current.shift(),xo.current.push(j),Bn()}});ba.current=b,_o(b.label||c||"\u7CFB\u7EDF\u58F0\u97F3"),Uo(Date.now()),pt("listening"),Wa.current=Date.now(),await jn(e),r&&(r!==e.deviceId||(b.label||c)!==e.deviceLabel)&&ee(`${I}/live/settings`,"PUT",{deviceId:r,deviceLabel:b.label||c}).catch(()=>{})}catch(e){no.current&&ee(`${I}/live/stop`,"POST",{session:no.current,save:!1}).catch(()=>{}),no.current="",ba.current=null,pt("idle");let a=e.message||String(e);Lt(a),T(`\u5B9E\u65F6\u5B57\u5E55\u6CA1\u8D77\u6765\uFF1A${a}`)}}},[T,le,Bn,so,eo]),we=(0,t.useCallback)(async()=>{let e=await Me(`${I}/episodes`);return d(e.items||[]),g(e.folders||[]),$(e.folderNames||{}),G(e.folderTags||[]),H(e.folderTagMap||{}),ye(e.folderColors||{}),Ne(e.progress||{}),lt(e.scan||{running:!1}),e},[]);(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let a=await Me(`${I}/health`).catch(()=>({}));a.mediaBase&&(Wo.current=a.mediaBase);let r=await Me(`${I}/state`);if(e)return;st(r.settings),g(r.folders||[]),$(r.folderNames||{}),G(r.folderTags||[]),H(r.folderTagMap||{}),ye(r.folderColors||{});let c=await Me(`${I}/live/lines?since=0`).catch(()=>null);!e&&(c?.alive||c?.windowOpen||c?.running)&&(Ho(!!c?.running),Xt(!!c?.windowOpen),Uo(Date.now()),pt("listening"));let D=await we();if(e)return;let O=r.settings?.lastEpisodeId,b=O?(D.items||[]).find(j=>j.id===O):null;if(b){sr(b),Ta(b.duration||0);let j=D.progress?.[b.id]?.position||0;Ko.current=j>5?j:0,Ht(Ko.current);let ge=Qe.current;ge&&(ge.src=Wo.current?`${Wo.current}/episodes/${b.id}/audio`:`${I}/episodes/${b.id}/audio`,ge.load(),ge.playbackRate=r.settings?.rate||1,ge.volume=r.settings?.volume??.9)}ir(!1),qs.current=!0}catch(a){e||(Ze(a.message),ir(!1))}})(),()=>{e=!0}},[we]),(0,t.useEffect)(()=>{if(!Ge.running)return;let e=setInterval(()=>{we().catch(()=>{})},1500);return()=>clearInterval(e)},[Ge.running,we]),(0,t.useEffect)(()=>{let e=!1;if(ae(null),da(null),Wt(""),pa(0),!Z?.id)return co("none"),()=>{e=!0};let a=Z.id;return(async()=>{try{let r=await Me(`${I}/episodes/${a}/transcript`);if(e)return;if(co(r.status),fr(r.status==="queued"||r.status==="running"?r:null),r.status==="done"&&r.transcript){if(ae(r.transcript),Dn.current&&!Tn.current){let c=Object.keys(r.transcript.providers||{}).filter(D=>D&&D!=="_provider")[0]||(r.transcript.lines?.some(D=>D.translations?.zh)?"zh":r.transcript.lines?.some(D=>D.translations?.en)?"en":"");c&&oo(c)}}else r.status==="queued"||r.status==="running"?(pa(r.elapsedMs||0),r.transcript&&ae(r.transcript)):r.status==="error"&&Wt(r.error||"\u8F6C\u5199\u5931\u8D25");da(a)}catch(r){e||(Wt(r.message),da(a))}})(),()=>{e=!0}},[Z?.id]),(0,t.useEffect)(()=>{Me(`${I}/translate/settings`).then(Hr).catch(()=>{})},[]),(0,t.useEffect)(()=>{let e=!1,a=Z?.id;return!a||!Be?(kt({status:"none"}),()=>{e=!0}):((async()=>{try{let r=await Me(`${I}/episodes/${a}/translate?target=${Be}`);e||kt(r)}catch{e||kt({status:"none"})}})(),()=>{e=!0})},[Z?.id,Be]),(0,t.useEffect)(()=>{if(Oe!=="queued"&&Oe!=="running")return;let e=!1,a=setInterval(async()=>{let r=pe.current?.id;if(r)try{let c=await Me(`${I}/episodes/${r}/transcript`);if(e)return;co(c.status),fr(c.status==="queued"||c.status==="running"?c:null),pa(c.elapsedMs||0),(c.status==="queued"||c.status==="running")&&c.transcript?ae(c.transcript):c.status==="done"&&c.transcript?(ae(c.transcript),vo(!0),we().catch(()=>{}),T("\u8F6C\u5199\u5B8C\u6210")):c.status==="error"&&Wt(c.error||"\u8F6C\u5199\u5931\u8D25")}catch{}},2e3);return()=>{e=!0,clearInterval(a)}},[Oe,T]),(0,t.useEffect)(()=>{if(dt.status!=="running"&&dt.status!=="queued")return;let e=!1,a=async c=>{let D=await Me(`${I}/episodes/${c}/translate?target=${Be}`);if(!e){kt(D),D.status==="done"&&(we().catch(()=>{}),T("\u7FFB\u8BD1\u5B8C\u6210"));try{let O=await Me(`${I}/episodes/${c}/transcript`);!e&&O.transcript&&ae(O.transcript)}catch{}}},r=setInterval(()=>{let c=pe.current?.id;c&&a(c).catch(()=>{})},2e3);return()=>{e=!0,clearInterval(r)}},[dt.status,Be,T]);let Ka=(0,t.useMemo)(()=>ho.filter(e=>e.status==="queued"||e.status==="running"),[ho]),_n=Ka.length>0,Un=(0,t.useCallback)(async()=>{let e=await Me(`${I}/jobs`);return ga(e.items||[]),e.items||[]},[]);(0,t.useEffect)(()=>{let e=!1,a=async()=>{try{let c=await Me(`${I}/jobs`);e||ga(c.items||[])}catch{}};a();let r=setInterval(a,ua||_n?2500:2e4);return()=>{e=!0,clearInterval(r)}},[ua,_n]),(0,t.useEffect)(()=>{let e=new Set(ho.filter(r=>r.type==="transcribe"&&r.status==="done").map(r=>`${r.key}:${r.finishedAt||""}`));if(B.current===null){B.current=e;return}let a=!1;for(let r of e)if(!B.current.has(r)){a=!0;break}B.current=e,a&&we().catch(()=>{})},[ho,we]);let Jo=(0,t.useCallback)((e,a,r,c=!1)=>{if(!e)return;let D=Date.now();!c&&D-Cn.current<4e3||(Cn.current=D,ee(`${I}/progress/${e}`,"PUT",{position:a,duration:r}).catch(()=>{}),Ne(O=>({...O,[e]:{position:a,duration:r,updatedAt:D}})))},[]),$o=(0,t.useCallback)(e=>{st(a=>({...a,...e})),ee(`${I}/settings`,"PATCH",e).catch(()=>{})},[]);(0,t.useEffect)(()=>{if(!Ut||!Z||dr!==Z.id||Pt?.realtime===!1||Pt?.provider==="local"||Oe==="done"||Oe==="queued"||Oe==="running"||se&&!se.partial)return;let e=Z.id;La.current.has(e)||(La.current.add(e),ee(`${I}/episodes/${e}/transcribe`,"POST",{realtime:!0}).then(a=>{a?.status==="queued"&&co("queued")}).catch(()=>{}))},[Ut,Z,dr,se,Oe,Pt]);let qa=(0,t.useCallback)(async()=>{let e=pe.current;if(!e)return;Wt(""),vo(!0);let a=Nn.current,r=!!a&&!a.partial;if(r){let c=Array.isArray(a.lines)?a.lines.length:0,D=(Pt?.provider||"api")==="api",O=[`\u91CD\u65B0\u8F6C\u5199\u8FD9\u4E00\u96C6\uFF1F\u73B0\u6709\u5B57\u5E55\uFF08${c} \u884C\uFF09\u4F1A\u88AB\u8986\u76D6\u3002`,"",D?"\u8D70\u4E91\u7AEF\u8F6C\u5199\uFF0C\u4F1A\u91CD\u65B0\u8BA1\u8D39\u4E00\u6B21\u3002":"\u8D70\u672C\u5730\u6A21\u578B\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u82B1\u94B1\uFF0C\u4F46\u4F1A\u5360 CPU/GPU\u3002"].join(`
`);if(!await it({title:"\u91CD\u65B0\u8F6C\u5199",message:O,confirmLabel:"\u91CD\u65B0\u8F6C\u5199"}))return}try{let c=await ee(`${I}/episodes/${e.id}/transcribe`,"POST",r?{force:!0}:{});co(c.status||"queued"),r&&T("\u91CD\u65B0\u8F6C\u5199\u5DF2\u5F00\u59CB")}catch(c){Wt(c.message)}},[T,Pt]),ti=(0,t.useCallback)(()=>{if(Ye){Bo(e=>!e);return}if(oe){vo(!1);return}if(se||Oe==="queued"||Oe==="running"){vo(!0);return}qa()},[Ye,oe,se,Oe,qa]),qr=(0,t.useCallback)(async()=>{if(pe.current)try{await ee(`${I}/episodes/${pe.current.id}/transcribe/cancel`,"POST",{}),T("\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026")}catch(e){Wt(e.message)}},[T]),Jr=(0,t.useCallback)(async(e,a)=>{try{if(a==="cancel"){let c=await ee(`${I}/episodes/${e.episodeId}/transcribe/cancel`,"POST",{});c?.status==="none"?T("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):T(c?.status==="cancelling"?"\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026":"\u5DF2\u53D6\u6D88\u8F6C\u5199")}else a==="retry"?await ee(`${I}/episodes/${e.episodeId}/transcribe`,"POST",{resume:!0,...typeof e.translate=="boolean"?{translate:e.translate}:{},...e.translateTarget?{target:e.translateTarget}:{}}):a==="clear"&&await ee(`${I}/jobs`,"DELETE",{key:e.key})}catch(c){T(`\u64CD\u4F5C\u5931\u8D25\uFF1A${c.message}`)}let r=await Me(`${I}/jobs`).catch(()=>({items:[]}));ga(r.items||[])},[T]),Yt=(0,t.useCallback)(async(e,{force:a=!1,translate:r,target:c="",openJobs:D=!1}={})=>{let O=[...new Set(e)];if(!O.length)return null;try{let b={ids:O,...a?{force:!0}:{},...typeof r=="boolean"?{translate:r}:{},...c?{target:c}:{}},j=await ee(`${I}/transcribe/batch`,"POST",b);if(await Un().catch(()=>{}),j.queued>0&&D&&Jt(!0),j.queued===0&&j.errors?.length){let ge=j.errors[0]?.error||"\u8F6C\u5199\u542F\u52A8\u5931\u8D25";Ze(ge),T(ge)}else T(`\u5DF2\u6392\u961F ${j.queued} \u96C6${j.skipped?`\uFF0C\u8DF3\u8FC7 ${j.skipped} \u96C6`:""}${j.errors?.length?`\uFF0C\u5931\u8D25 ${j.errors.length} \u96C6`:""}`);return Nt([]),_a(!1),j}catch(b){return T(b.message),null}},[T,Un]),Hn=(0,t.useCallback)(e=>{Nt(a=>a.includes(e)?a.filter(r=>r!==e):[...a,e])},[]),Co=(0,t.useCallback)(async(e,a,r)=>{try{let c=await ee(`${I}${e}`,a,r||{});return c?.transcript&&ae(c.transcript),c}catch(c){return T(c.message),null}},[T]),Vn=(0,t.useCallback)(e=>{bo(e.id),fa(e.text),Ha([])},[]),Wn=(0,t.useCallback)(async e=>{if(!se)return;await Co(`/episodes/${se.id}/transcript/lines/${e??ao}`,"PUT",{text:jo})&&(bo(null),T("\u8FD9\u4E00\u884C\u5DF2\u4FDD\u5B58"))},[se,ao,jo,Co,T]),Kn=(0,t.useCallback)(async(e,a)=>{if(!se)return;await Co(`/episodes/${se.id}/transcript/lines/${e??ao}/split`,"POST",{offset:a})&&(bo(null),T("\u5DF2\u62C6\u6210\u4E24\u884C"))},[se,ao,Co,T]),qn=(0,t.useCallback)(async e=>{if(!se)return;await Co(`/episodes/${se.id}/transcript/lines/${e}/merge`,"POST",{})&&T("\u5DF2\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76")},[se,Co,T]),Jn=(0,t.useCallback)(async()=>{if(!se)return;let e=await Co(`/episodes/${se.id}/transcript/resegment`,"POST",{});e&&(e.cleared?(kt({status:"none",missing:e.after}),T(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C\uFF0C\u65E7\u8BD1\u6587\u5DF2\u5907\u4EFD\uFF0C\u9700\u8981\u91CD\u65B0\u7FFB\u8BD1`)):T(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C`))},[se,Co,T]),Xn=(0,t.useCallback)(async()=>{if(se)try{let e=await Me(`${I}/episodes/${se.id}/transcript/validate`);Ha(e.issues||[]),T(e.ok?"\u5B57\u5E55\u6821\u9A8C\u901A\u8FC7":`\u53D1\u73B0 ${(e.issues||[]).length} \u4E2A\u95EE\u9898`)}catch(e){T(e.message)}},[se,T]),$r=(0,t.useCallback)(async()=>{let e=pe.current?.id;if(!e)return;let a=await Me(`${I}/episodes/${e}/transcript`);a.transcript&&ae(a.transcript)},[]),Cr=(0,t.useCallback)(async(e=!1)=>{let a=pe.current?.id,r=Be;if(!(!a||!r)&&!(!e&&(dt.status==="running"||dt.status==="queued"))){kt({status:"running"});try{let c=await ee(`${I}/episodes/${a}/translate`,"POST",{target:r,force:e});kt(c),c.skipped?T(c.reason||"\u8FD9\u4E00\u96C6\u4E0D\u9700\u8981\u7FFB\u8BD1"):c.status==="done"&&(await $r(),T(e?"\u91CD\u65B0\u7FFB\u8BD1\u5B8C\u6210":"\u7FFB\u8BD1\u5B8C\u6210"))}catch(c){kt(D=>({...D,status:"error",error:c.message}))}}},[Be,dt.status,$r,T]),Gn=(0,t.useCallback)(()=>Cr(!1),[Cr]),Yn=(0,t.useCallback)(async()=>{await it({title:"\u91CD\u65B0\u7FFB\u8BD1\u6574\u7BC7",message:`\u73B0\u6709\u7684 ${Be==="en"?"English":"\u4E2D\u6587"} \u8BD1\u6587\u4F1A\u88AB\u5168\u90E8\u8986\u76D6\u91CD\u7FFB\u4E00\u904D\uFF0C\u6309\u6574\u7BC7\u8BA1\u8D39\u3002
\u53EA\u60F3\u6539\u67D0\u4E00\u884C\u7684\u8BDD\uFF0C\u70B9\u90A3\u4E00\u884C\u7684 \u270E\uFF0C\u91CC\u9762\u6709\u300C\u91CD\u7FFB\u300D\u3002`,confirmLabel:"\u8986\u76D6\u91CD\u7FFB"})&&Cr(!0)},[Cr,Be]),Zn=(0,t.useCallback)(async e=>{let a=pe.current?.id;if(!(!a||!Be||!e?.id))try{await ee(`${I}/episodes/${a}/translate/line`,"POST",{lineId:e.id,target:Be}),await $r(),T("\u8FD9\u4E00\u884C\u5DF2\u91CD\u7FFB")}catch(r){T(r.message||"\u91CD\u7FFB\u5931\u8D25")}},[Be,$r,T]),Qn=(0,t.useCallback)(e=>{let a=e||"";oo(a),No({translateTarget:a})},[No]),oi=async()=>{if(ue?.eid)try{await fetch(`${I}/xyz/open-web`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:`https://www.xiaoyuzhoufm.com/episode/${ue.eid}`})})}catch{T("\u65E0\u6CD5\u6253\u5F00\u6D4F\u89C8\u5668")}},Rn=(0,t.useCallback)(e=>{let a=!e.favorite;d(r=>r.map(c=>c.id===e.id?{...c,favorite:a}:c)),ee(`${I}/episodes/${e.id}/favorite`,"PUT",{favorite:a}).catch(r=>T(r.message))},[T]),es=async e=>{if(e.length&&await it({title:"\u79FB\u9664\u5355\u96C6",message:`\u4ECE\u64AD\u653E\u5668\u79FB\u9664 ${e.length} \u96C6\uFF1F\u53EA\u5220\u7D22\u5F15\uFF0C\u4E0D\u4F1A\u52A8\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})){for(let a of e)try{await fetch(`${I}/episodes/${a}`,{method:"DELETE"})}catch{}d(a=>a.filter(r=>!e.includes(r.id))),Nt([]),e.includes(Ye)&&Ie(null),T(`\u5DF2\u79FB\u9664 ${e.length} \u96C6\uFF0C\u6E90\u6587\u4EF6\u672A\u52A8`)}},Ct=(0,t.useMemo)(()=>{let e=[...s];return Po==="title"?e.sort((a,r)=>a.title.localeCompare(r.title,"zh-Hans-CN")):Po==="duration"?e.sort((a,r)=>(r.duration||0)-(a.duration||0)):e.sort((a,r)=>r.mtime-a.mtime),e},[s,Po]),zo=V?Lo:"",zr=(0,t.useMemo)(()=>V?s.filter(e=>e.root===V):[],[s,V]),wa=(0,t.useMemo)(()=>V?Ls(zr,zo):[],[zr,V,zo]),ze=(0,t.useMemo)(()=>We&&_.find(e=>e.id===We)||null,[We,_]),At=(0,t.useMemo)(()=>ze?u.filter(e=>Q[e]===ze.id):[],[ze,u,Q]),Sr=(0,t.useMemo)(()=>new Set(At),[At]),ts=(0,t.useMemo)(()=>{let e=ze?At:u,a=new Set(e.map(r=>ie[r]).filter(Boolean));return Ft.filter(r=>a.has(r.id))},[ze,At,u,ie]),os=(0,t.useMemo)(()=>We?_r.filter(e=>e.id!=="workspace"):_r,[We]),Ja=os.some(e=>e.id===sa)?sa:"none",ai=(0,t.useCallback)(e=>{Ma(e),la({});try{window.localStorage.setItem("podwave:groupBy",e)}catch{}},[]),ut=(0,t.useMemo)(()=>{let e=bt.trim().toLowerCase(),a=Ct.filter(r=>{if(V&&r.root!==V)return!1;if(V){if((r.rel||"")!==zo)return!1}else if(We&&(!r.root||!Sr.has(r.root)))return!1;if(e&&!`${r.title} ${r.artist} ${r.album}`.toLowerCase().includes(e))return!1;let D=J[r.id]?.position||0,O=r.duration||0,b=O?D/O:0;return ot==="inprogress"?D>5&&b<.97:ot==="finished"?b>=.97:Mt==="unheard"?D<=5:Mt==="transcribed"?!!r.hasTranscript:Mt==="translated"?!!r.hasTranslation:Mt==="favorites"?!!r.favorite:!0});return!V&&!We&&xt&&(a=js(a,xt,_,Q)),!V&&lo&&(a=Fs(a,lo,ie)),a},[Ct,bt,ot,Mt,J,V,We,Sr,zo,xt,lo,_,Q,ie]),as=(0,t.useMemo)(()=>!V&&Ja!=="none"?_s(ut,{groupBy:Ja,folders:ze?At:u,folderTags:_,folderTagMap:Q,folderColors:ie,folderNames:v,fallbackFolderLabel:ea}):[],[V,Ja,ut,ze,At,u,_,Q,ie,v]),Xo=(0,t.useMemo)(()=>ut.filter(e=>!e.hasTranscript||e.partialTranscript),[ut]),Xr=(0,t.useMemo)(()=>s.filter(e=>{let a=J[e.id];return!a||!a.position||a.position<5?!1:e.duration?a.position/e.duration<.97:!0}).sort((e,a)=>(J[a.id]?.updatedAt||0)-(J[e.id]?.updatedAt||0)),[s,J]),rs=(0,t.useMemo)(()=>Xr.slice(0,4),[Xr]),ri=(0,t.useMemo)(()=>s.reduce((e,a)=>e+(a.duration||0),0),[s]),ni=Math.round(ri/3600*10)/10,Go=(0,t.useCallback)(e=>e&&v[e]||ea(e),[v]),xa=(0,t.useMemo)(()=>V?Is(Go(V),zo):[],[V,Go,zo]),Yo=V?xa.length>1?xa[xa.length-1].label:Go(V):ze?ze.name:ot==="inprogress"?"\u7EE7\u7EED\u6536\u542C":ot==="finished"?"\u5DF2\u64AD\u5B8C":ot==="xyz"?"\u5C0F\u5B87\u5B99":ot==="live"?"\u5B9E\u65F6\u8BB0\u5F55":"\u5168\u90E8\u5355\u96C6",ya=(0,t.useMemo)(()=>new Set(Ka.filter(e=>e.type==="transcribe").map(e=>e.episodeId)),[Ka]),xe=(0,t.useMemo)(()=>V?As(zr,zo):ze?s.filter(e=>e.root&&Sr.has(e.root)):[],[V,zr,zo,ze,s,Sr]),Zt=(0,t.useMemo)(()=>xe.filter(e=>ya.has(e.id)),[xe,ya]),gt=(0,t.useMemo)(()=>xe.filter(e=>(!e.hasTranscript||e.partialTranscript)&&!ya.has(e.id)),[xe,ya]),ka=Be==="en"||fo?.target==="en"?"en":"zh",Zo=ka==="en"?"\u82F1\u6587":"\u4E2D\u6587",vt=(0,t.useMemo)(()=>xe.filter(e=>ya.has(e.id)?!1:!e.hasTranscript||e.partialTranscript?!0:!(e.translations||[]).includes(ka)),[xe,ya,ka]),ue=Ye?s.find(e=>e.id===Ye)||(Z?.id===Ye?Z:null):null,si=Da?"\u6B63\u5728\u8BFB\u53D6\u5A92\u4F53\u5E93\u2026":ot==="live"?`${Fo.length} \u6761\u5DF2\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55`:Ge.running?"\u6B63\u5728\u626B\u63CF\u6587\u4EF6\u5939\u2026":V?`${ut.length} \u96C6${wa.length?` \xB7 ${wa.length} \u4E2A\u5B50\u6587\u4EF6\u5939`:""} \xB7 \u53EA\u770B\u8FD9\u4E00\u5C42`:ze?`${ut.length} \u96C6 \xB7 ${At.length} \u4E2A\u6587\u4EF6\u5939 \xB7 \u903B\u8F91\u5DE5\u4F5C\u533A\uFF08\u4E0D\u6539\u53D8\u672C\u5730\u8DEF\u5F84\uFF09`:`${ut.length} \u96C6 \xB7 \u5171 ${ni} \u5C0F\u65F6 \xB7 ${u.length} \u4E2A\u6587\u4EF6\u5939`,fl=(0,t.useMemo)(()=>Z?Ct.findIndex(e=>e.id===Z.id):-1,[Ct,Z]),Na=(0,t.useCallback)(()=>{let e=Qe.current;if(e){if(!pe.current){let a=ut[0]||Ct[0];a&&Qo(a,!0);return}e.paused?e.play().catch(()=>{}):e.pause()}},[ut,Ct]),Qo=(0,t.useCallback)((e,a=!0)=>{let r=Qe.current;if(!r||!e)return;if(pe.current&&pe.current.id===e.id){a&&Na();return}pe.current&&!r.ended&&r.currentTime>1&&Jo(pe.current.id,r.currentTime,r.duration||It.current,!0),pe.current=e,sr(e),Ie(O=>O&&e.id),Ta(e.duration||0);let c=J[e.id]?.position||0,D=c>5&&(!e.duration||c<e.duration-10)?c:0;Ko.current=D,Ht(D),e.source==="xyz"?r.src=Wo.current?`${Wo.current}/xyz/${e.id.slice(3)}/audio`:`${I}/episodes/${e.id}/audio`:r.src=Wo.current?`${Wo.current}/episodes/${e.id}/audio`:`${I}/episodes/${e.id}/audio`,r.load(),r.playbackRate=ha.current.rate||1,r.volume=ha.current.volume??.9,a&&r.play().catch(()=>{}),$o({lastEpisodeId:e.id})},[J,Jo,$o,Na]),ii=(0,t.useCallback)(async e=>{let a=e.public?`${I}/xyz/public/play`:`${I}/xyz/episodes/${encodeURIComponent(e.eid)}/play`,r=e.public?{pid:e.pid,eid:e.eid}:{},c=await fetch(a,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(r)}),D=await c.json().catch(()=>({}));if(!c.ok)throw new Error(D.error||"\u6253\u5F00\u5355\u96C6\u5931\u8D25");await we(),Qo(D.item,!0)},[we,Qo]);(0,t.useEffect)(()=>{let e=bt.trim();if(e.length<2){jt([]);return}let a=window.setTimeout(()=>{Me(`${I}/search?q=${encodeURIComponent(e)}`).then(r=>jt(Array.isArray(r.items)?r.items:[])).catch(()=>jt([]))},250);return()=>window.clearTimeout(a)},[bt]);let Xa=(0,t.useCallback)((e,a=!0)=>{e&&(Qo(e,a),Ie(e.id))},[Qo]),Ot=(0,t.useCallback)(e=>{let a=Qe.current;if(!a||!pe.current)return;let r=Number(e);if(!Number.isFinite(r))return;let c=Number(It.current)||0,D=Number.isFinite(a.duration)&&a.duration>0?a.duration:c,O=Math.max(0,D>0?Math.min(r,D):r);try{a.currentTime=O}catch{Ko.current=O;return}Ht(O),Jo(pe.current.id,O,D||c,!0)},[Jo]),li=(0,t.useCallback)(e=>{let a=s.find(r=>r.id===e.episodeId);if(a){if(pe.current?.id===e.episodeId){Ot(e.start),Ie(a.id);return}Ko.current=e.start,Xa(a,!1)}},[s,Xa,Ot]),ns=(0,t.useCallback)(e=>{let a=kn.current;if(!a)return null;let r=a.getBoundingClientRect();return r.width?Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)):null},[]),Mr=(0,t.useCallback)(e=>{let a=ns(e),r=Number.isFinite(It.current)&&It.current>0?It.current:Number.isFinite(Qe.current?.duration)?Qe.current.duration:0;a==null||!r||Ot(a*r)},[ns,Ot]),di=(0,t.useCallback)(e=>{e.preventDefault(),Wr.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}Mr(e)},[Mr]),pi=(0,t.useCallback)(e=>{Wr.current&&Mr(e)},[Mr]),ss=(0,t.useCallback)(e=>{Wr.current=!1;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},[]),ci=(0,t.useCallback)(e=>{let a=Qe.current;if(!a)return;let r=e.shiftKey?30:5;e.key==="ArrowLeft"&&(e.preventDefault(),Ot((a.currentTime||0)-r)),e.key==="ArrowRight"&&(e.preventDefault(),Ot((a.currentTime||0)+r)),e.key==="Home"&&(e.preventDefault(),Ot(0)),e.key==="End"&&(e.preventDefault(),Ot(Number.isFinite(a.duration)?a.duration:0))},[Ot]),Ga=(0,t.useCallback)(e=>{let a=Qe.current;if(!a||!pe.current)return;let r=Math.max(0,Math.min((a.currentTime||0)+e,(a.duration||It.current||0)-1));a.currentTime=r,Ht(r)},[]),Gr=(0,t.useCallback)(e=>{if(!Ct.length)return;let r=((pe.current?Ct.findIndex(c=>c.id===pe.current.id):-1)+e+Ct.length)%Ct.length;Qo(Ct[r],!0)},[Ct,Qo]),ui=(0,t.useCallback)(e=>{let a=Qe.current;a&&(a.playbackRate=e),$o({rate:e}),F(!1)},[$o]);(0,t.useEffect)(()=>{if(!Pe)return;let e=a=>{a.type==="keydown"&&a.key!=="Escape"||a.type==="pointerdown"&&a.target.closest?.(".rate-wrap")||F(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Pe]),(0,t.useEffect)(()=>{if(!K)return;let e=()=>{let r=Math.max(0,Math.round((K-Date.now())/1e3));if(Mo(r),r<=0){let c=Qe.current;c&&!c.paused&&c.pause(),ht(0),h(0),T("\u7761\u7720\u5B9A\u65F6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C")}};e();let a=window.setInterval(e,1e3);return()=>window.clearInterval(a)},[K,T]),(0,t.useEffect)(()=>{if(!To)return;let e=a=>{a.type==="keydown"&&a.key!=="Escape"||a.type==="pointerdown"&&a.target.closest?.(".sleep-wrap")||Do(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[To]);let Yr=(0,t.useCallback)(e=>{if(Do(!1),e==="off"){ht(0),h(0),Mo(0);return}if(e==="end"){ht(0),h(-1),Mo(0),T("\u672C\u96C6\u64AD\u5B8C\u81EA\u52A8\u6682\u505C");return}h(e),ht(Date.now()+e*6e4),T(`\u5C06\u5728 ${e} \u5206\u949F\u540E\u6682\u505C`)},[T]),Tr=(0,t.useCallback)(e=>{let a=Math.max(0,Math.min(1,e)),r=Qe.current;r&&(r.volume=a),$o({volume:a})},[$o]),gi=(0,t.useCallback)(()=>{let e=Qe.current,a=ha.current.volume>0?0:.9;e&&(e.volume=a),$o({volume:a})},[$o]),vi=()=>{let e=Qe.current;if(!e||!pe.current)return;let a=performance.now();a-($n.current||0)<400||($n.current=a,Ht(e.currentTime),Jo(pe.current.id,e.currentTime,e.duration||It.current))},fi=()=>{let e=Qe.current,a=pe.current;if(!e||!a)return;let r=Number.isFinite(e.duration)?e.duration:a.duration||0;Ta(r);let c=Ko.current;Ko.current=0,c>0&&c<r-1&&(e.currentTime=c,Ht(c))},mi=()=>{let e=Qe.current;if(pe.current&&Jo(pe.current.id,e?.duration||It.current||0,e?.duration||It.current||0,!0),je===-1){h(0),ht(0),Mo(0),T("\u672C\u96C6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C");return}Gr(1)},is=(0,t.useMemo)(()=>{let e=new Map;for(let a of s)a?.root&&e.set(a.root,(e.get(a.root)||0)+1);return e},[s]),hi=async()=>{await ee(`${I}/scan`,"POST",{}),await we(),T("\u6B63\u5728\u91CD\u65B0\u626B\u63CF\u5A92\u4F53\u5E93")},bi=async e=>{await ee(`${I}/folders`,"POST",{path:e}),await we(),T("\u5DF2\u6DFB\u52A0\u6587\u4EF6\u5939\uFF0C\u6B63\u5728\u626B\u63CF")},wi=async()=>{let e=await fetch(`${I}/pick-folder`,{method:"POST",headers:{"content-type":"application/json"},body:"{}"}),a=await e.json().catch(()=>({}));if(!e.ok)throw new Error(a.error||"\u6253\u5F00\u7CFB\u7EDF\u9009\u62E9\u5668\u5931\u8D25");return a},xi=e=>{if(R.current)return;let a=[...e.dataTransfer?.types||[]];a.includes(aa)||!a.includes("Files")||(e.preventDefault(),vr||ja(!0))},yi=e=>{e.currentTarget.contains(e.relatedTarget)||ja(!1)},ls=async e=>{let a=[...e?.files||[]],r=a.map(k=>k.path).filter(k=>typeof k=="string"&&k),c=String(e?.getData("text/uri-list")||"").split(/\r?\n/).map(k=>k.trim()).filter(k=>k.startsWith("file://")).map(k=>decodeURIComponent(k.replace(/^file:\/\//,""))),D=[...new Set([...r,...c])];if(D.length){try{let k=await ee(`${I}/import/paths`,"POST",{paths:D});await we(),T(k.added?`\u5DF2\u6DFB\u52A0 ${k.added} \u4E2A\u6587\u4EF6\u5939`:"\u8FD9\u4E9B\u6587\u4EF6\u5939\u5DF2\u7ECF\u5728\u5A92\u4F53\u5E93\u91CC\u4E86")}catch(k){Ze(k.message)}return}let O=a.filter(k=>k.size>0);if(!O.length){T("\u62D6\u8FDB\u6765\u7684\u662F\u6587\u4EF6\u5939\uFF0C\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D");return}let b=`drop-${Date.now()}`,j="",ge=0;for(let k of O)try{let qe=await fetch(`${I}/import/upload?name=${encodeURIComponent(k.name)}&batch=${b}`,{method:"POST",body:k}),$a=await qe.json();qe.ok&&(j=$a.folder||j,ge+=1)}catch{}if(j)try{await ee(`${I}/folders`,"POST",{path:j})}catch{}await we(),T(ge?`\u5DF2\u5BFC\u5165 ${ge} \u4E2A\u97F3\u9891`:"\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},ki=async e=>{if(e.preventDefault(),ja(!1),R.current)return;let a=[...e.dataTransfer?.types||[]];a.includes(aa)||!a.includes("Files")||await ls(e.dataTransfer)},Ni=(0,t.useCallback)(e=>{w.current=!1,C(e),S(v[e]||ea(e))},[v]),Zr=(0,t.useCallback)(()=>{w.current=!0,C(""),S("")},[]),Qr=(0,t.useCallback)(async(e,a)=>{if(w.current)return;w.current=!0,C(""),S("");let r=String(a||"").trim().slice(0,80),c=v[e]||"",D=ea(e);if(!c&&r===D||c&&r===c||!c&&!r)return;let O=r===D?"":r;try{let b=await ee(`${I}/folders`,"PATCH",{path:e,name:O});$(b.folderNames||{}),T(O?`\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${O}\u300D`:"\u5DF2\u6062\u590D\u9ED8\u8BA4\u6587\u4EF6\u5939\u540D\u79F0")}catch(b){Ze(b.message)}},[v,T]),ds=async(e,a={})=>{if(!(!a?.skipConfirm&&!await it({title:"\u79FB\u9664\u6587\u4EF6\u5939",message:`\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8FD9\u4E2A\u6587\u4EF6\u5939\uFF1F
${e}

\u4E0D\u4F1A\u5220\u9664\u4F60\u7684\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})))try{let r=await ee(`${I}/folders`,"DELETE",{path:e});Rt(c=>c===e?"":c),ve(c=>c===e?"":c),f===e&&Zr(),r?.folderNames&&$(r.folderNames),r?.folderTags&&G(r.folderTags),r?.folderTagMap&&H(r.folderTagMap),r?.folderColors&&ye(r.folderColors),await we(),T("\u5DF2\u79FB\u9664\u6587\u4EF6\u5939")}catch(r){Ze(r.message)}};(0,t.useEffect)(()=>{if(!Fe)return;let e=r=>{r.target?.closest?.(".folder-meta-popover, .slot-bar, .folder-tag-btn")||ve("")},a=r=>{r.key==="Escape"&&ve("")};return window.addEventListener("pointerdown",e),window.addEventListener("keydown",a),()=>{window.removeEventListener("pointerdown",e),window.removeEventListener("keydown",a)}},[Fe]);let Ya=(0,t.useMemo)(()=>Os(u,_,Q),[u,_,Q]),ps=(0,t.useCallback)(async(e,a)=>{ye(r=>{let c={...r};return a?c[e]=a:delete c[e],c});try{let r=await ee(`${I}/folders`,"PATCH",{path:e,color:a});r?.folderColors&&ye(r.folderColors)}catch(r){await we().catch(()=>{}),Ze(r.message)}},[we]),Dr=(0,t.useCallback)(async(e,a)=>{H(r=>{let c={...r};return a?c[e]=a:delete c[e],c}),a&&fe(r=>r[a]?{...r,[a]:!1}:r);try{let r=await ee(`${I}/folders`,"PATCH",{path:e,tagId:a});r?.folderTagMap&&H(r.folderTagMap)}catch(r){await we().catch(()=>{}),Ze(r.message)}},[we]),$i=(0,t.useCallback)(async e=>{e?.preventDefault?.();let a=De.trim().slice(0,40);if(!a){T("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u533A\u540D\u79F0");return}try{let r=await ee(`${I}/folder-tags`,"POST",{name:a,color:te});G(r.folderTags||[]),H(r.folderTagMap||{}),Ue(""),he(!1);let c=Ft.findIndex(O=>O.id===te);be(Ft[(c+1)%Ft.length].id);let D=L;U(""),D&&r.tag?.id?(await Dr(D,r.tag.id),T(`\u5DF2\u521B\u5EFA\u5DE5\u4F5C\u533A\u300C${a}\u300D\u5E76\u5F52\u5165\u6587\u4EF6\u5939`)):T(`\u5DF2\u521B\u5EFA\u5DE5\u4F5C\u533A\u300C${a}\u300D`)}catch(r){Ze(r.message)}},[De,te,L,Dr,T]),Ci=(0,t.useCallback)(e=>{He.current=!1,ke(e.id),$e(e.name),Ee("")},[]),Er=(0,t.useCallback)(()=>{He.current=!0,ke(""),$e("")},[]),Rr=(0,t.useCallback)(async(e,a)=>{if(He.current)return;He.current=!0,ke(""),$e("");let r=String(a||"").trim().slice(0,40);if(!(!r||r===e.name))try{let c=await ee(`${I}/folder-tags/${encodeURIComponent(e.id)}`,"PATCH",{name:r});G(c.folderTags||[]),H(c.folderTagMap||{}),T(`\u5DE5\u4F5C\u533A\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${r}\u300D`)}catch(c){Ze(c.message)}},[T]),zi=(0,t.useCallback)(async(e,a)=>{Ee(""),G(r=>r.map(c=>c.id===e?{...c,color:a}:c));try{let r=await ee(`${I}/folder-tags/${encodeURIComponent(e)}`,"PATCH",{color:a});G(r.folderTags||[])}catch(r){await we().catch(()=>{}),Ze(r.message)}},[we]),Si=(0,t.useCallback)(async(e,a)=>{if(!(a>0&&!await it({title:"\u5220\u9664\u5DE5\u4F5C\u533A",message:`\u5220\u9664\u5DE5\u4F5C\u533A\u300C${e.name}\u300D\uFF1F
\u91CC\u9762\u7684 ${a} \u4E2A\u6587\u4EF6\u5939\u4F1A\u56DE\u5230\u300C\u672A\u5F52\u7C7B\u300D\uFF0C\u672C\u5730\u6587\u4EF6\u4E0D\u4F1A\u88AB\u79FB\u52A8\u6216\u5220\u9664\u3002`,confirmLabel:"\u5220\u9664\u5DE5\u4F5C\u533A",danger:!0})))try{let r=await ee(`${I}/folder-tags/${encodeURIComponent(e.id)}`,"DELETE");G(r.folderTags||[]),H(r.folderTagMap||{}),Je===e.id&&Ee(""),re===e.id&&Er(),xt===e.id&&Tt(""),We===e.id&&wt(""),T(`\u5DF2\u5220\u9664\u5DE5\u4F5C\u533A\u300C${e.name}\u300D`)}catch(r){Ze(r.message)}},[Je,re,xt,We,Er,T]),Ro=(0,t.useCallback)(e=>{x(a=>a===e||a&&e&&a.type===e.type&&a.folder===e.folder&&a.position===e.position&&a.tagId===e.tagId?a:e)},[]),en=(0,t.useCallback)(()=>{R.current="",Xe(""),x(null)},[]),cs=(0,t.useCallback)(async e=>{let a=Bs(u,Q,e);if(a.changed){g(a.folders),H(a.folderTagMap),a.tagId&&fe(r=>r[a.tagId]?{...r,[a.tagId]:!1}:r);try{let r=await ee(`${I}/folders/order`,"PUT",{folders:a.folders,move:{path:e.folder,tagId:a.tagId}});Array.isArray(r.folders)&&g(r.folders),r.folderTagMap&&H(r.folderTagMap),Array.isArray(r.folderTags)&&G(r.folderTags),r.folderColors&&ye(r.folderColors)}catch(r){await we().catch(()=>{}),Ze(r.message)}}},[u,Q,we]),Pr=(e,a)=>{R.current&&(e.preventDefault(),e.stopPropagation(),e.dataTransfer.dropEffect="move",Ro(a))},Lr=(e,a)=>{if(!R.current&&![...e.dataTransfer?.types||[]].includes(aa))return;e.preventDefault(),e.stopPropagation();let r=R.current||e.dataTransfer.getData(aa);en(),r&&cs({folder:r,targetTagId:a})},tn=e=>{let a=is.get(e)||0,r=f===e,c=Fe===e,D=ie[e]||"",O=Q[e]||"",b=Go(e),j=ce?.type==="folder"&&ce.folder===e,ge=()=>{Ie(null),na("all"),Io("all"),Tt(""),_t(""),wt(""),Eo(""),Le(""),Rt(k=>k===e?"":e)};return t.default.createElement("li",{key:e,title:e,draggable:!r&&!c,className:[V===e?"is-active":"",r?"is-editing":"",c?"is-menu-open":"",St===e?"is-dragging":"",j?`is-drop-${ce.position}`:""].filter(Boolean).join(" "),role:"button",tabIndex:0,onDragStart:k=>{if(r||c){k.preventDefault();return}R.current=e,Xe(e),k.dataTransfer.effectAllowed="move",k.dataTransfer.setData(aa,e),k.dataTransfer.setData("text/plain",e)},onDragOver:k=>{if(!R.current||R.current===e)return;k.preventDefault(),k.stopPropagation(),k.dataTransfer.dropEffect="move";let qe=k.currentTarget.getBoundingClientRect(),$a=k.clientY<qe.top+qe.height/2?"before":"after";Ro({type:"folder",folder:e,position:$a})},onDragLeave:k=>{k.currentTarget.contains(k.relatedTarget)||ce?.type==="folder"&&ce.folder===e&&Ro(null)},onDrop:k=>{if(!R.current&&![...k.dataTransfer?.types||[]].includes(aa))return;k.preventDefault(),k.stopPropagation();let qe=R.current||k.dataTransfer.getData(aa),$a=k.currentTarget.getBoundingClientRect(),Ei=k.clientY<$a.top+$a.height/2?"before":"after";en(),qe&&qe!==e&&cs({folder:qe,targetFolder:e,position:Ei})},onDragEnd:en,onClick:()=>{r||ge()},onKeyDown:k=>{r||k.key!=="Enter"&&k.key!==" "||(k.preventDefault(),ge())}},t.default.createElement("div",{className:"folder-item-row"},t.default.createElement("button",{type:"button",className:`slot-bar ${D?"is-colored":""}`,"data-tag-color":D||void 0,title:`\u989C\u8272\u6807\u7B7E\uFF1A${mn(D)}\uFF08\u70B9\u51FB\u8BBE\u7F6E\u8272\u6807\u4E0E\u5DE5\u4F5C\u533A\uFF09`,"aria-label":`\u8BBE\u7F6E ${b} \u989C\u8272\u6807\u7B7E`,onClick:k=>{k.stopPropagation(),Ee(""),ve(qe=>qe===e?"":e)}}),t.default.createElement("span",{className:"slot-info"},r?t.default.createElement("input",{className:"folder-rename-input",type:"text",value:E,autoFocus:!0,maxLength:80,"aria-label":"\u91CD\u547D\u540D\u6587\u4EF6\u5939",onFocus:k=>k.target.select(),onClick:k=>k.stopPropagation(),onChange:k=>S(k.target.value),onKeyDown:k=>{k.stopPropagation(),!(k.nativeEvent?.isComposing||k.keyCode===229)&&(k.key==="Enter"?(k.preventDefault(),Qr(e,k.currentTarget.value)):k.key==="Escape"&&(k.preventDefault(),Zr()))},onBlur:k=>Qr(e,k.currentTarget.value)}):t.default.createElement("span",{className:"folder-name"},b),t.default.createElement("span",{className:"slot-path"},a," \u96C6")),r?t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u6587\u4EF6\u5939\u540D\u79F0",onMouseDown:k=>k.preventDefault(),onClick:k=>{k.stopPropagation(),Qr(e,E)}},t.default.createElement(Y,{name:"check",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D",onMouseDown:k=>k.preventDefault(),onClick:k=>{k.stopPropagation(),Zr()}},"\xD7")):t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:`folder-tag-btn ${c?"is-on":""}`,"data-tag-color":D||void 0,title:"\u8272\u6807\u4E0E\u5DE5\u4F5C\u533A","aria-label":`\u8BBE\u7F6E ${b} \u8272\u6807\u4E0E\u5DE5\u4F5C\u533A`,onClick:k=>{k.stopPropagation(),Ee(""),ve(qe=>qe===e?"":e)}},t.default.createElement(Y,{name:"tag",size:13})),t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D","aria-label":`\u91CD\u547D\u540D ${b}`,onClick:k=>{k.stopPropagation(),ve(""),Ni(e)}},t.default.createElement(Y,{name:"edit",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u79FB\u9664","aria-label":`\u79FB\u9664 ${b}`,onClick:k=>{k.stopPropagation(),ds(e)}},"\xD7"))),c?t.default.createElement("div",{className:"folder-meta-popover",onClick:k=>k.stopPropagation(),onKeyDown:k=>{k.stopPropagation(),k.key==="Escape"&&ve("")}},t.default.createElement("div",{className:"folder-meta-head"},t.default.createElement("span",{className:"folder-meta-label"},"\u7AD6\u6761\u8272\u6807"),t.default.createElement("button",{type:"button",className:"folder-meta-close","aria-label":"\u5173\u95ED\u989C\u8272\u4E0E\u5DE5\u4F5C\u533A\u9762\u677F",onClick:()=>ve("")},"\xD7")),t.default.createElement("div",{className:"color-bar-row",role:"radiogroup","aria-label":`\u9009\u62E9\u300C${b}\u300D\u7AD6\u6761\u989C\u8272`},t.default.createElement("button",{type:"button",className:`color-bar-swatch is-default ${D?"":"is-selected"}`,title:"\u9ED8\u8BA4\u7EFF","aria-label":"\u9ED8\u8BA4\u7EFF","aria-checked":!D,role:"radio",onClick:()=>ps(e,"")}),Ft.map(k=>t.default.createElement("button",{key:k.id,type:"button","data-tag-color":k.id,className:`color-bar-swatch ${D===k.id?"is-selected":""}`,title:k.label,"aria-label":k.label,"aria-checked":D===k.id,role:"radio",onClick:()=>ps(e,k.id)}))),t.default.createElement("div",{className:"folder-meta-label"},"\u903B\u8F91\u5DE5\u4F5C\u533A"),t.default.createElement("div",{className:"workspace-assign-row"},t.default.createElement("button",{type:"button",className:`workspace-pill ${O?"":"is-selected"}`,onClick:()=>Dr(e,"")},"\u672A\u5F52\u7C7B"),_.map(k=>t.default.createElement("button",{key:k.id,type:"button","data-tag-color":k.color,className:`workspace-pill ${O===k.id?"is-selected":""}`,onClick:()=>Dr(e,k.id)},t.default.createElement("span",{className:"workspace-pill-dot","aria-hidden":"true"}),t.default.createElement("span",null,k.name))),t.default.createElement("button",{type:"button",className:"workspace-pill is-add",onClick:()=>{U(e),he(!0),ve("")}},"+ \u65B0\u5EFA\u5DE5\u4F5C\u533A"))):null)},Mi=(0,t.useCallback)(async()=>{if(!V&&!ze||z)return;let e=ze?"\u5DE5\u4F5C\u533A":"\u6587\u4EF6\u5939";if(!xe.length){T(`\u8FD9\u4E2A${e}\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891`);return}let r=(Pt?.provider||"api")==="api"?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B\uFF0C\u6309\u97F3\u9891\u65F6\u957F\u8BA1\u8D39\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002";if(gt.length>0){let D=xe.length-gt.length,O=[`\u5C06\u300C${Yo}\u300D\u4E0B\u8FD8\u6CA1\u542C\u5199\u7684 ${gt.length} \u96C6\u52A0\u5165\u8F6C\u5199\u961F\u5217\uFF1F`];if(D>0&&O.push(`\u5DF2\u6709\u5B57\u5E55\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${D} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),O.push("",r),!await it({title:"\u5168\u90E8\u542C\u5199",message:O.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199\uFF08${gt.length} \u96C6\uFF09`}))return;y(!0);try{await Yt(gt.map(j=>j.id),{translate:!1,openJobs:!0})}finally{y(!1)}return}if(Zt.length>0){Jt(!0),T(`\u8FD9\u4E2A${e}\u6709 ${Zt.length} \u96C6\u6B63\u5728\u542C\u5199\u961F\u5217\u4E2D`);return}if(await it({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199",message:[`\u300C${Yo}\u300D\u4E0B\u7684 ${xe.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5417\uFF1F`,"",r].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C\uFF08${xe.length} \u96C6\uFF09`})){y(!0);try{await Yt(xe.map(D=>D.id),{force:!0,translate:!1,openJobs:!0})}finally{y(!1)}}},[V,ze,z,xe,gt,Zt,Yo,Pt,Yt,T]),Ti=(0,t.useCallback)(async()=>{if(!V&&!ze||z)return;let e=ze?"\u5DE5\u4F5C\u533A":"\u6587\u4EF6\u5939";if(!xe.length){T(`\u8FD9\u4E2A${e}\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891`);return}let a=(Pt?.provider||"api")==="api",r=(fo?.provider||"dsh")==="local",c=a?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B + \u7FFB\u8BD1\uFF0C\u4F1A\u6D88\u8017\u8BC6\u522B\u4E0E\u6A21\u578B\u8C03\u7528\u989D\u5EA6\u3002":r?"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\u4E0E\u7FFB\u8BD1\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199 + \u4E91\u7AEF\u6A21\u578B\u7FFB\u8BD1\u3002";if(vt.length>0){let O=vt.filter(qe=>!qe.hasTranscript||qe.partialTranscript).length,b=vt.length-O,j=xe.length-vt.length,ge=[`\u5C06\u300C${Yo}\u300D\u4E0B\u5F85\u5904\u7406\u7684 ${vt.length} \u96C6\u52A0\u5165\u961F\u5217\uFF08\u76EE\u6807\u8BED\u8A00\uFF1A${Zo}\uFF09\uFF1F`];if(O>0&&b>0?ge.push(`\u5176\u4E2D ${O} \u96C6\u5148\u542C\u5199\u518D\u7FFB\u8BD1\uFF0C${b} \u96C6\u5DF2\u6709\u5B57\u5E55\u5C06\u76F4\u63A5\u8865\u7FFB\u3002`):O>0?ge.push(`\u5171 ${O} \u96C6\u5C06\u4F9D\u6B21\u5B8C\u6210\u542C\u5199\u5E76\u81EA\u52A8\u7FFB\u8BD1\u6210${Zo}\u3002`):ge.push(`\u8FD9 ${b} \u96C6\u5DF2\u6709\u5B57\u5E55\uFF0C\u5C06\u53EA\u8865\u7FFB\u6210${Zo}\uFF0C\u4E0D\u91CD\u590D\u542C\u5199\u3002`),j>0&&ge.push(`\u5DF2\u6709\u5B57\u5E55\u548C\u8BD1\u6587\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${j} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),ge.push("",c),!await it({title:"\u5168\u90E8\u542C\u5199\u52A0\u7FFB\u8BD1",message:ge.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199+\u7FFB\u8BD1\uFF08${vt.length} \u96C6\uFF09`}))return;y(!0);try{await Yt(vt.map(qe=>qe.id),{translate:!0,target:ka,openJobs:!0})}finally{y(!1)}return}if(Zt.length>0){Jt(!0),T(`\u8FD9\u4E2A${e}\u6709 ${Zt.length} \u96C6\u6B63\u5728\u5904\u7406\u961F\u5217\u4E2D`);return}if(await it({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199\u52A0\u7FFB\u8BD1",message:[`\u300C${Yo}\u300D\u4E0B\u7684 ${xe.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u548C${Zo}\u8BD1\u6587\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5E76\u91CD\u7FFB\u5417\uFF1F`,"",c].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C+\u91CD\u7FFB\uFF08${xe.length} \u96C6\uFF09`})){y(!0);try{await Yt(xe.map(O=>O.id),{force:!0,translate:!0,target:ka,openJobs:!0})}finally{y(!1)}}},[V,ze,z,xe,vt,Zt,ka,Zo,Yo,Pt,fo,Yt,T]);(0,t.useEffect)(()=>{let e=a=>{let r=a.target?.tagName;r==="INPUT"||r==="TEXTAREA"||r==="SELECT"||a.metaKey||a.ctrlKey||a.altKey||(a.code==="Space"?(a.preventDefault(),Na()):a.key==="ArrowRight"?(a.preventDefault(),Ga(15)):a.key==="ArrowLeft"?(a.preventDefault(),Ga(-15)):a.key==="ArrowUp"?(a.preventDefault(),Tr(ha.current.volume+.05)):a.key==="ArrowDown"?(a.preventDefault(),Tr(ha.current.volume-.05)):a.key==="/"&&(a.preventDefault(),document.querySelector(".search input")?.focus()))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[Na,Ga,Tr]);let Di=e=>{let a=J[e.id];return!a||!e.duration?!1:a.position/e.duration>=.97},us=e=>{let a=J[e.id];return!a||!e.duration?0:Math.min(100,Math.max(0,a.position/e.duration*100))},gs=e=>t.default.createElement("div",{className:"folder-bar-actions"},xe.length>0?Zt.length>0?t.default.createElement("button",{type:"button",className:"folder-bar-status is-running",onClick:()=>Jt(!0),title:"\u70B9\u51FB\u67E5\u770B\u8F6C\u5199\u4EFB\u52A1\u961F\u5217"},"\u961F\u5217\u4E2D ",Zt.length," \u96C6"):gt.length>0?t.default.createElement("span",{className:"folder-bar-status"},"\u672A\u542C\u5199 ",gt.length," / ",xe.length," \u96C6"):t.default.createElement("span",{className:"folder-bar-status"},"\u5DF2\u5168\u90E8\u542C\u5199\uFF08",xe.length," \u96C6\uFF09"):null,t.default.createElement("button",{type:"button",className:`btn ${gt.length>0?"primary":""} folder-transcribe-btn`,onClick:Mi,disabled:z||xe.length===0,title:xe.length===0?`\u8FD9\u4E2A${e}\u91CC\u6CA1\u6709\u97F3\u9891`:gt.length>0?`\u6279\u91CF\u542C\u5199\u5F53\u524D${e}\u4E0B\u672A\u8F6C\u5199\u7684 ${gt.length} \u96C6`:Zt.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4EFB\u52A1":"\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199"},t.default.createElement(Y,{name:"wave",size:14}),t.default.createElement("span",null,z?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199"),gt.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},gt.length):null),t.default.createElement("button",{type:"button",className:`btn ${vt.length>0?"is-translate":""} folder-transcribe-btn`,onClick:Ti,disabled:z||xe.length===0,title:xe.length===0?`\u8FD9\u4E2A${e}\u91CC\u6CA1\u6709\u97F3\u9891`:vt.length>0?`\u4E00\u952E\u5B8C\u6210\u5F53\u524D${e}\u7684\u542C\u5199\u4E0E${Zo}\u7FFB\u8BD1\uFF0C\u5F85\u5904\u7406 ${vt.length} \u96C6`:Zt.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4E0E\u7FFB\u8BD1\u4EFB\u52A1":`\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\u548C${Zo}\u8BD1\u6587\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199\u52A0\u7FFB\u8BD1`},t.default.createElement(Y,{name:"translate",size:14}),t.default.createElement("span",null,z?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199\u52A0\u7FFB\u8BD1"),vt.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},vt.length):null));return t.default.createElement("div",{className:`shell ${gr?"nav-collapsed":""}`,onDragOver:xi,onDragLeave:yi,onDrop:ki},vr?t.default.createElement("div",{className:"drop-hint"},t.default.createElement("span",null,"\u677E\u5F00\u4EE5\u6DFB\u52A0\u97F3\u9891"),t.default.createElement("span",null,"\u6587\u4EF6\u5939\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D")):null,gr?t.default.createElement("div",{className:"nav-rail"},t.default.createElement("button",{className:"nav-reopen",title:"\u5C55\u5F00\u4FA7\u8FB9\u680F",onClick:On},t.default.createElement(Y,{name:"chevron-right",size:16}))):null,t.default.createElement("aside",{className:"sidebar"},t.default.createElement("div",{className:"brand"},t.default.createElement("span",{className:"brand-mark"},t.default.createElement(Y,{name:"wave",size:16})),t.default.createElement("span",{className:"brand-name"},"Podwave"),t.default.createElement("span",{className:"brand-version"},"0.17"),t.default.createElement("button",{className:"icon-btn brand-collapse",title:"\u6536\u8D77\u4FA7\u8FB9\u680F",onClick:On},t.default.createElement(Y,{name:"chevron-left",size:16}))),t.default.createElement("nav",{className:"nav"},[["all","\u5168\u90E8\u5355\u96C6",s.length],["inprogress","\u7EE7\u7EED\u6536\u542C",Xr.length],["finished","\u5DF2\u64AD\u5B8C",s.filter(Di).length],["xyz","\u5C0F\u5B87\u5B99",""],["live","\u5B9E\u65F6\u8BB0\u5F55",Fo.length]].map(([e,a,r])=>t.default.createElement("button",{key:e,className:`nav-item ${ot===e&&!V&&!We?"active":""}`,onClick:()=>{Ie(null),Rt(""),wt(""),_t(""),ve(""),Le(""),na(e),e==="live"&&ko()}},t.default.createElement("span",{className:"nav-label"},t.default.createElement("span",{className:"nav-led","aria-hidden":"true"}),t.default.createElement("span",null,a)),t.default.createElement("span",{className:"nav-count"},r||"")))),t.default.createElement("div",{className:"side-section"},t.default.createElement("div",{className:"side-head"},t.default.createElement("span",null,"\u97F3\u9891\u76EE\u5F55"),t.default.createElement("div",{className:"side-head-actions"},t.default.createElement("button",{type:"button",className:`rack-tag-btn ${Se?"is-on":""}`,title:"\u65B0\u5EFA\u903B\u8F91\u5DE5\u4F5C\u533A\uFF08\u4EC5\u5F52\u7C7B\uFF0C\u4E0D\u79FB\u52A8\u672C\u5730\u6587\u4EF6\u5939\uFF09",onClick:()=>{he(e=>(e&&U(""),!e)),Ee("")}},t.default.createElement(Y,{name:"workspace",size:12}),t.default.createElement("span",null,"\u5DE5\u4F5C\u533A")),t.default.createElement("button",{className:"rack-add-btn",title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u6587\u4EF6\u5939",onClick:()=>po(!0)},t.default.createElement(Y,{name:"plus",size:13}),t.default.createElement("span",null,"\u6DFB\u52A0")))),Se?t.default.createElement("form",{className:"tag-editor-card",onSubmit:$i},t.default.createElement("input",{className:"tag-editor-input",type:"text",value:De,autoFocus:!0,maxLength:40,placeholder:"\u5DE5\u4F5C\u533A\u540D\u79F0\uFF0C\u5982 \u82F1\u8BED\u7CBE\u542C / \u79D1\u6280","aria-label":"\u65B0\u5DE5\u4F5C\u533A\u540D\u79F0",onChange:e=>Ue(e.target.value),onKeyDown:e=>{e.nativeEvent?.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),he(!1),U(""),Ue(""))}}),t.default.createElement("div",{className:"tag-editor-hint"},L?`\u903B\u8F91\u5F52\u7C7B\u300C${Go(L)}\u300D\uFF0C\u4E0D\u6539\u52A8\u672C\u5730\u8DEF\u5F84`:"\u903B\u8F91\u5F52\u7C7B\uFF0C\u4E0D\u6539\u53D8\u78C1\u76D8\u4E0A\u7684\u771F\u5B9E\u76EE\u5F55\u4F4D\u7F6E"),t.default.createElement("div",{className:"tag-color-row",role:"radiogroup","aria-label":"\u5DE5\u4F5C\u533A\u989C\u8272"},Ft.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.id,className:`tag-swatch ${te===e.id?"is-selected":""}`,title:e.label,"aria-label":e.label,"aria-checked":te===e.id,role:"radio",onClick:()=>be(e.id)}))),t.default.createElement("div",{className:"tag-editor-actions"},t.default.createElement("button",{type:"button",className:"mini-link",onClick:()=>{he(!1),U(""),Ue("")}},"\u53D6\u6D88"),t.default.createElement("button",{type:"submit",className:"btn primary tag-create-btn"},"\u521B\u5EFA"))):null,u.length===0&&_.length===0?t.default.createElement("div",{className:"side-empty-card"},t.default.createElement("p",{className:"side-empty"},"\u8FD8\u6CA1\u6709\u6DFB\u52A0\u64AD\u5BA2\u76EE\u5F55"),t.default.createElement("button",{type:"button",className:"btn primary side-empty-cta",onClick:()=>po(!0)},t.default.createElement(Y,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u9009\u62E9\u6587\u4EF6\u5939"))):t.default.createElement("div",{className:"folder-groups"},Ya.groups.map(({tag:e,folders:a})=>{let r=!!tt[e.id],c=re===e.id,D=ce?.type==="tag"&&ce.tagId===e.id,O=()=>{Ie(null),Rt(""),Le(""),na("all"),Io("all"),Tt(""),_t(""),Eo(""),wt(b=>b===e.id?"":e.id),fe(b=>b[e.id]?{...b,[e.id]:!1}:b)};return t.default.createElement("section",{key:e.id,"data-tag-color":e.color,className:`tag-group ${r?"is-collapsed":""} ${D?"is-drop-target":""}`},t.default.createElement("div",{className:`tag-head ${We===e.id?"is-active":""}`,role:"button",tabIndex:0,title:`\u6253\u5F00\u300C${e.name}\u300D\u5DE5\u4F5C\u533A\uFF08\u5171 ${a.length} \u4E2A\u6587\u4EF6\u5939\uFF09`,onClick:()=>{c||O()},onKeyDown:b=>{c||b.key!=="Enter"&&b.key!==" "||(b.preventDefault(),O())},onDragOver:b=>Pr(b,{type:"tag",tagId:e.id}),onDragLeave:b=>{b.currentTarget.contains(b.relatedTarget)||ce?.type==="tag"&&ce.tagId===e.id&&Ro(null)},onDrop:b=>Lr(b,e.id)},t.default.createElement("button",{type:"button",className:"tag-chevron-btn","aria-label":r?`\u5C55\u5F00\u5DE5\u4F5C\u533A ${e.name}`:`\u6298\u53E0\u5DE5\u4F5C\u533A ${e.name}`,title:r?"\u5C55\u5F00":"\u6298\u53E0",onClick:b=>{b.stopPropagation(),fe(j=>({...j,[e.id]:!j[e.id]}))}},t.default.createElement(Y,{name:"chevron-right",size:12})),t.default.createElement("span",{className:"tag-dot","aria-hidden":"true"}),c?t.default.createElement("input",{className:"tag-rename-input",type:"text",value:Ae,autoFocus:!0,maxLength:40,"aria-label":"\u91CD\u547D\u540D\u5DE5\u4F5C\u533A",onFocus:b=>b.target.select(),onClick:b=>b.stopPropagation(),onChange:b=>$e(b.target.value),onKeyDown:b=>{b.stopPropagation(),!(b.nativeEvent?.isComposing||b.keyCode===229)&&(b.key==="Enter"?(b.preventDefault(),Rr(e,b.currentTarget.value)):b.key==="Escape"&&(b.preventDefault(),Er()))},onBlur:b=>Rr(e,b.currentTarget.value)}):t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"tag-title"},e.name),t.default.createElement("span",{className:"tag-count"},a.length)),c?t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u5DE5\u4F5C\u533A\u540D\u79F0",onMouseDown:b=>b.preventDefault(),onClick:b=>{b.stopPropagation(),Rr(e,Ae)}},t.default.createElement(Y,{name:"check",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D\u5DE5\u4F5C\u533A",onMouseDown:b=>b.preventDefault(),onClick:b=>{b.stopPropagation(),Er()}},"\xD7")):t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"tag-color-btn",title:"\u66F4\u6362\u989C\u8272","aria-label":`\u66F4\u6362\u300C${e.name}\u300D\u5DE5\u4F5C\u533A\u989C\u8272`,onClick:b=>{b.stopPropagation(),Ee(j=>j===e.id?"":e.id)}}),t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D\u5DE5\u4F5C\u533A","aria-label":`\u91CD\u547D\u540D\u5DE5\u4F5C\u533A ${e.name}`,onClick:b=>{b.stopPropagation(),Ci(e)}},t.default.createElement(Y,{name:"edit",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u5220\u9664\u5DE5\u4F5C\u533A","aria-label":`\u5220\u9664\u5DE5\u4F5C\u533A ${e.name}`,onClick:b=>{b.stopPropagation(),Si(e,a.length)}},"\xD7"))),Je===e.id?t.default.createElement("div",{className:"tag-color-popover",role:"radiogroup","aria-label":`\u9009\u62E9\u300C${e.name}\u300D\u989C\u8272`},Ft.map(b=>t.default.createElement("button",{key:b.id,type:"button","data-tag-color":b.id,className:`tag-swatch ${e.color===b.id?"is-selected":""}`,title:b.label,"aria-label":b.label,"aria-checked":e.color===b.id,role:"radio",onClick:j=>{j.stopPropagation(),zi(e.id,b.id)}}))):null,r?null:a.length>0?t.default.createElement("ul",{className:"folder-list"},a.map(b=>tn(b))):t.default.createElement("div",{className:`tag-empty-drop ${D?"is-drop-target":""}`,onDragOver:b=>Pr(b,{type:"tag",tagId:e.id}),onDragLeave:b=>{b.currentTarget.contains(b.relatedTarget)||ce?.type==="tag"&&ce.tagId===e.id&&Ro(null)},onDrop:b=>Lr(b,e.id)},"\u62D6\u52A8\u6587\u4EF6\u5939\u5230\u8FD9\u91CC\u5F52\u5165\u5DE5\u4F5C\u533A"))}),_.length===0?t.default.createElement("ul",{className:"folder-list"},Ya.ungrouped.map(e=>tn(e))):Ya.ungrouped.length>0?t.default.createElement("section",{className:"ungrouped-section"},t.default.createElement("div",{className:`ungrouped-head ${ce?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>Pr(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||ce?.type==="ungrouped"&&Ro(null)},onDrop:e=>Lr(e,"")},t.default.createElement("span",null,"\u672A\u5F52\u7C7B"),t.default.createElement("span",{className:"tag-count"},Ya.ungrouped.length)),t.default.createElement("ul",{className:"folder-list"},Ya.ungrouped.map(e=>tn(e)))):St&&Q[St]?t.default.createElement("div",{className:`ungrouped-drop-zone ${ce?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>Pr(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||ce?.type==="ungrouped"&&Ro(null)},onDrop:e=>Lr(e,"")},"\u62D6\u5230\u8FD9\u91CC\u79FB\u51FA\u5DE5\u4F5C\u533A\uFF08\u672A\u5F52\u7C7B\uFF09"):null)),t.default.createElement("div",{className:"side-foot"},t.default.createElement("div",{className:"theme-switch",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},[["light","\u6D45\u8272"],["dark","\u6DF1\u8272"],["system","\u7CFB\u7EDF"]].map(([e,a])=>t.default.createElement("button",{key:e,type:"button",className:`theme-seg ${n===e?"is-on":""}`,"aria-pressed":n===e,onClick:()=>i(e)},a))),t.default.createElement("strong",null,"\u672C\u5730\u53EA\u8BFB\u64AD\u653E"),t.default.createElement("span",null,"\u97F3\u9891\u4EC5\u4ECE\u786C\u76D8\u8BFB\u53D6\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"))),t.default.createElement("main",{className:"main"},t.default.createElement("header",{className:"topbar"},t.default.createElement("div",null,t.default.createElement("h1",null,Yo),t.default.createElement("p",{className:"subline"},si)),t.default.createElement("div",{className:"tools"},t.default.createElement("button",{className:"tool-btn",onClick:()=>po(!0),title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u672C\u5730\u64AD\u5BA2\u6587\u4EF6\u5939"},t.default.createElement(Y,{name:"folder-plus",size:15}),t.default.createElement("span",null,"\u7BA1\u7406\u6587\u4EF6\u5939")),t.default.createElement("button",{className:`tool-btn ${le!=="idle"?"is-on is-live":""}`,onClick:()=>{le==="idle"?ei():le==="listening"?Fn():le==="asking"&&qo(!1)},disabled:le==="starting"||le==="saving",title:le==="idle"?"\u5B9E\u65F6\u5B57\u5E55\uFF1A\u542C\u7CFB\u7EDF\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF08YouTube\u3001\u76F4\u64AD\u3001\u4F1A\u8BAE\u90FD\u80FD\u7528\uFF09":"\u505C\u6B62\u5E76\u5173\u95ED\u5B9E\u65F6\u5B57\u5E55"},t.default.createElement("span",{className:"live-dot","aria-hidden":"true"}),t.default.createElement("span",null,le==="starting"?"\u6253\u5F00\u5B57\u5E55\u7A97\u2026":le==="saving"?"\u6B63\u5728\u505C\u6B62\u2026":le!=="idle"?"\u505C\u6B62\u5B57\u5E55":"\u5B9E\u65F6\u5B57\u5E55")),t.default.createElement("button",{className:`tool-btn ${ua?"is-on":""}`,onClick:()=>Jt(e=>!e),title:"\u8F6C\u5199\u4EFB\u52A1"},t.default.createElement(Y,{name:"tasks",size:16}),t.default.createElement("span",null,"\u4EFB\u52A1",Ka.length?` ${Ka.length}`:"")),t.default.createElement("button",{className:`tool-btn ${va?"is-on":""}`,onClick:()=>{_a(e=>!e),Nt([])},title:"\u6279\u91CF\u9009\u62E9"},t.default.createElement(Y,{name:"check",size:16}),t.default.createElement("span",null,"\u9009\u62E9")),t.default.createElement("label",{className:"search"},t.default.createElement(Y,{name:"search",size:16}),t.default.createElement("input",{value:bt,onChange:e=>Eo(e.target.value),placeholder:"\u641C\u7D22\u5355\u96C6\u6216\u8282\u76EE"})),t.default.createElement("select",{className:"sort",value:Po,onChange:e=>nr(e.target.value)},t.default.createElement("option",{value:"recent"},"\u6700\u8FD1\u6DFB\u52A0"),t.default.createElement("option",{value:"title"},"\u6807\u9898"),t.default.createElement("option",{value:"duration"},"\u65F6\u957F")))),va?t.default.createElement("div",{className:"batch-bar"},t.default.createElement("span",null,"\u5DF2\u9009 ",nt.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",onClick:()=>Nt(ut.map(e=>e.id))},"\u5168\u9009\u5F53\u524D"),t.default.createElement(So,{className:"batch-transcribe",buttonClassName:"btn primary",title:"\u6279\u91CF\u8F6C\u5199",placement:"down",disabled:!Xo.length&&!nt.length,trigger:"\u8F6C\u5199"},({close:e})=>t.default.createElement(t.default.Fragment,null,t.default.createElement(zt,{hint:`${Xo.length} \u96C6`,disabled:!Xo.length,onSelect:()=>{e(),Yt(Xo.map(a=>a.id))}},"\u8F6C\u5199\u672A\u8F6C\u5199\u7684"),t.default.createElement(zt,{hint:`${nt.length} \u96C6`,disabled:!nt.length,onSelect:()=>{e(),Yt(nt)}},"\u8F6C\u5199\u9009\u4E2D\u7684"))),t.default.createElement("button",{className:"btn ghost danger",disabled:!nt.length,onClick:()=>es(nt)},"\u79FB\u9664\u9009\u4E2D"),t.default.createElement("button",{className:"btn ghost",onClick:()=>{Nt([]),_a(!1)}},"\u53D6\u6D88")):null,lr?t.default.createElement("div",{className:"banner error",onClick:()=>Ze("")},lr," ",t.default.createElement("span",{className:"banner-dismiss"},"\u77E5\u9053\u4E86")):null,ue?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"detail-top"},t.default.createElement("button",{className:"back-link",onClick:()=>Ie(null)},"\u2190 \u5168\u90E8\u5355\u96C6"),t.default.createElement("span",{className:"detail-count"},ue.artist,ue.album?` \xB7 ${ue.album}`:"")),t.default.createElement("div",{className:"episode-view",style:go?{"--episode-left-w":`${go}px`}:void 0},t.default.createElement("div",{className:"episode-left",ref:Ln},t.default.createElement("div",{className:"episode-cover"},t.default.createElement("button",{className:"cover-swap",onClick:Ys,disabled:Aa,title:"\u70B9\u51FB\u66F4\u6362\u5C01\u9762","aria-label":"\u66F4\u6362\u5C01\u9762"},t.default.createElement(za,{item:ue,size:288}),t.default.createElement("span",{className:"cover-swap-hint"},Aa?"\u4E0A\u4F20\u4E2D\u2026":"\u6362\u5C01\u9762")),t.default.createElement("input",{ref:Ia,type:"file",accept:"image/*",hidden:!0,onChange:e=>{let a=e.target.files?.[0];e.target.value="",Zs(a)}})),t.default.createElement("h2",{className:"episode-title"},ue.title),t.default.createElement("p",{className:"episode-sub"},ue.artist,ue.album?` \xB7 ${ue.album}`:""),t.default.createElement("p",{className:"episode-path",title:ue.file},ue.location||ue.file),t.default.createElement("p",{className:"episode-stats"},Za(ue.duration)," \xB7 ",Ca(ue.mtime)," \xB7 \u5DF2\u542C ",Math.round(us(ue)),"%"),ue.shownotes?t.default.createElement("div",{className:`episode-notes ${ne?"is-open":""}`},t.default.createElement("button",{className:"notes-head",onClick:()=>Ce(e=>!e)},"\u5355\u96C6\u4ECB\u7ECD ",ne?"\u6536\u8D77":"\u5C55\u5F00"),t.default.createElement("p",{className:"notes-body"},bs(ue.shownotes))):null,t.default.createElement("div",{className:"episode-actions"},t.default.createElement("button",{className:"btn primary",onClick:Na},Ut&&Z?.id===ue.id?"\u6682\u505C":"\u64AD\u653E"),Oe==="queued"||Oe==="running"?t.default.createElement("button",{className:"btn ghost",onClick:qr},"\u53D6\u6D88\u8F6C\u5199"):t.default.createElement("button",{className:"btn ghost",onClick:qa},ue.source==="xyz"?se?"\u91CD\u65B0\u4E0B\u8F7D\u5E76\u8F6C\u5199":"\u4E0B\u8F7D\u5E76\u8F6C\u5199":se?"\u91CD\u65B0\u8F6C\u5199":"\u8F6C\u5199\u5B57\u5E55"),t.default.createElement(So,{className:"detail-more",buttonClassName:"btn ghost",title:"\u66F4\u591A\u64CD\u4F5C",placement:"down",trigger:"\u66F4\u591A"},({close:e})=>t.default.createElement(t.default.Fragment,null,ue.source==="xyz"?t.default.createElement(zt,{onSelect:()=>{e(),oi()}},"\u5728\u6D4F\u89C8\u5668\u6253\u5F00"):null,ue.hasCover?t.default.createElement(zt,{hint:"\u6362\u56DE\u97F3\u9891\u81EA\u5E26\u7684\u56FE",onSelect:()=>{e(),Qs()}},"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762"):null,t.default.createElement(zt,{danger:!0,onSelect:()=>{e(),es([ue.id])}},"\u4ECE\u64AD\u653E\u5668\u79FB\u9664"))))),me?t.default.createElement("div",{className:"episode-right"},t.default.createElement("span",{className:"episode-split",onPointerDown:Js,onPointerMove:Xs,onPointerUp:An,onPointerCancel:An,onDoubleClick:Gs,title:"\u5DE6\u53F3\u62D6\u52A8\u8C03\u6574\u5C01\u9762\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}),t.default.createElement(Or,{inline:!0,transcript:se,status:Oe,progress:qt?.progress,stage:qt?.stage,chunks:qt?.chunks,queued:qt?.queued,elapsed:to,editingId:ao,draft:jo,onDraftChange:fa,onEditLine:Vn,onSaveLine:Wn,onCancelEdit:()=>bo(null),onSplitLine:Kn,onMergeLine:qn,onValidate:Xn,onResegment:Jn,issues:Ua,onCancel:qr,error:Oa,position:Dt,fontSize:eo,onFontSize:En,width:uo.width,height:uo.height,onResize:Pn,onSeek:Ot,onClose:()=>Bo(!1),onStart:qa,target:Be,job:dt,onChangeTarget:Qn,onTranslate:Gn,onRetranslate:Yn,onRetranslateLine:Zn,onOpenSettings:()=>T("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")})):null)):ot==="xyz"?t.default.createElement(gn,{onPlay:ii,currentId:Z?.id}):ot==="live"?t.default.createElement(vn,{items:Fo,onRefresh:ko,onFlash:T}):t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"filter-bar"},t.default.createElement("div",{className:"filter-chips"},[["all","\u5168\u90E8"],["unheard","\u672A\u542C"],["transcribed","\u6709\u5B57\u5E55"],["translated","\u6709\u8BD1\u6587"],["favorites","\u6536\u85CF"]].map(([e,a])=>t.default.createElement("button",{key:e,className:`chip ${Mt===e?"is-on":""}`,onClick:()=>Io(e)},a)),!V&&!We&&_.length>0?t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"chip-sep","aria-hidden":"true"}),t.default.createElement("button",{type:"button",className:`chip ${xt?"":"is-on"}`,onClick:()=>Tt("")},"\u5168\u90E8\u5DE5\u4F5C\u533A"),_.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.color,className:`chip ${xt===e.id?"is-on":""}`,onClick:()=>Tt(a=>a===e.id?"":e.id)},t.default.createElement("span",{className:"chip-dot","aria-hidden":"true"}),t.default.createElement("span",null,e.name))),t.default.createElement("button",{type:"button",className:`chip ${xt==="__ungrouped__"?"is-on":""}`,onClick:()=>Tt(e=>e==="__ungrouped__"?"":"__ungrouped__")},"\u672A\u5F52\u7C7B")):null,!V&&ts.length>0?t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"chip-sep","aria-hidden":"true"}),lo?t.default.createElement("button",{type:"button",className:"chip",onClick:()=>_t("")},"\u5168\u90E8\u8272\u6807"):null,ts.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.id,className:`chip ${lo===e.id?"is-on":""}`,onClick:()=>_t(a=>a===e.id?"":e.id)},t.default.createElement("span",{className:"chip-bar","aria-hidden":"true"}),t.default.createElement("span",null,e.label)))):null),V?null:t.default.createElement("div",{className:"filter-arrange"},t.default.createElement("label",{className:"group-select-wrap"},t.default.createElement("span",null,"\u6392\u5E03"),t.default.createElement("select",{className:"group-select",value:Ja,onChange:e=>ai(e.target.value),"aria-label":"\u5355\u96C6\u6392\u5E03\u65B9\u5F0F"},os.map(e=>t.default.createElement("option",{key:e.id,value:e.id},e.label)))))),ot==="all"&&!We&&!bt&&rs.length>0?t.default.createElement("section",{className:"continue"},t.default.createElement("h2",null,"\u63A5\u7740\u542C"),t.default.createElement("div",{className:"continue-row"},rs.map(e=>{let a=us(e);return t.default.createElement("button",{key:e.id,className:`continue-card ${Z?.id===e.id?"is-current":""}`,onClick:()=>Xa(e,!0)},t.default.createElement(za,{item:e,size:64}),t.default.createElement("div",{className:"continue-text"},t.default.createElement("div",{className:"continue-title"},e.title),t.default.createElement("div",{className:"continue-meta"},e.artist),t.default.createElement("div",{className:"mini-track"},t.default.createElement("div",{style:{width:`${a}%`}}))))}))):null,bt.trim().length>=2&&ra.length>0?t.default.createElement("section",{className:"search-hits"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",null,"\u5B57\u5E55\u5339\u914D"),t.default.createElement("span",{className:"col-duration"},ra.length)),ra.map(e=>t.default.createElement("button",{key:`${e.episodeId}-${e.lineId}`,className:"hit-row",onClick:()=>li(e)},t.default.createElement("span",{className:"hit-time"},rt(e.start)),t.default.createElement("span",{className:"hit-text"},e.text),t.default.createElement("span",{className:"hit-title"},e.title)))):null,V?(()=>{let e=Q[V]||"",a=e?_.find(c=>c.id===e):null,r=ie[V]||"";return t.default.createElement("div",{className:"folder-bar"},t.default.createElement("div",{className:"folder-bar-left"},t.default.createElement("span",{className:`slot-bar-mini ${r?"is-colored":""}`,"data-tag-color":r||void 0,title:`\u7AD6\u6761\u8272\u6807\uFF1A${mn(r)}`,"aria-hidden":"true"}),t.default.createElement("nav",{className:"crumbs","aria-label":"\u76EE\u5F55"},xa.map((c,D)=>t.default.createElement("span",{key:c.rel||"root",className:"crumb-item"},D>0?t.default.createElement("span",{className:"crumb-sep"},"/"):t.default.createElement(Y,{name:"folder",size:14}),t.default.createElement("button",{className:`crumb ${D===xa.length-1?"is-current":""}`,onClick:()=>Le(c.rel),disabled:D===xa.length-1},c.label)))),a?t.default.createElement("button",{type:"button",className:"folder-ws-pill","data-tag-color":a.color,title:`\u6253\u5F00\u5DE5\u4F5C\u533A\u300C${a.name}\u300D`,onClick:()=>{Rt(""),Le(""),_t(""),wt(a.id)}},t.default.createElement("span",{className:"workspace-pill-dot","aria-hidden":"true"}),t.default.createElement("span",null,a.name)):null),gs("\u6587\u4EF6\u5939"))})():ze?t.default.createElement("div",{className:"workspace-bar"},t.default.createElement("div",{className:"workspace-bar-left"},t.default.createElement("div",{className:"workspace-bar-head"},t.default.createElement("span",{className:"workspace-badge","data-tag-color":ze.color},t.default.createElement(Y,{name:"workspace",size:13}),t.default.createElement("span",null,ze.name)),t.default.createElement("span",{className:"workspace-kind-tag"},"\u903B\u8F91\u5DE5\u4F5C\u533A"),At.length===0?t.default.createElement("span",{className:"workspace-empty-hint"},"\u62D6\u52A8\u5DE6\u4FA7\u6587\u4EF6\u5939\u5230\u8FD9\u91CC\u5F52\u7C7B\uFF0C\u672C\u5730\u6587\u4EF6\u5939\u4E0D\u4F1A\u79FB\u52A8"):null),At.length>0?t.default.createElement("div",{className:"workspace-folder-pills"},At.map(e=>{let a=ie[e]||"";return t.default.createElement("button",{key:e,type:"button",className:"workspace-folder-pill",title:`\u8FDB\u5165\u6587\u4EF6\u5939\u300C${Go(e)}\u300D\uFF08${e}\uFF09`,onClick:()=>{wt(""),Le(""),_t(""),Rt(e)}},t.default.createElement("span",{className:`slot-bar-mini ${a?"is-colored":""}`,"data-tag-color":a||void 0,"aria-hidden":"true"}),t.default.createElement("span",{className:"workspace-folder-name"},Go(e)),t.default.createElement("span",{className:"workspace-folder-count"},is.get(e)||0))})):null),gs("\u5DE5\u4F5C\u533A")):null,t.default.createElement("section",{className:"list-section"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",{className:"col-index"},"#"),t.default.createElement("span",null,"\u5355\u96C6"),t.default.createElement("span",{className:"col-duration"},"\u65F6\u957F"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress"},"\u8FDB\u5EA6")),!Da&&V&&wa.length>0&&!bt?t.default.createElement("div",{className:"folder-rows"},wa.map(e=>t.default.createElement("button",{key:e.rel,className:"row folder-row",onClick:()=>Le(e.rel),title:e.name},t.default.createElement("span",{className:"col-index row-index"},t.default.createElement(Y,{name:"folder",size:16})),t.default.createElement("span",{className:"row-main"},t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},e.name),t.default.createElement("span",{className:"row-meta"},e.count," \u4E2A\u97F3\u9891 \xB7 \u70B9\u8FDB\u53BB\u53EA\u770B\u8FD9\u4E2A\u6587\u4EF6\u5939"))),t.default.createElement("span",{className:"col-duration row-duration"},"\u203A"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress","aria-hidden":"true"})))):null,Da?t.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u2026"):ut.length===0&&!(V&&wa.length>0&&!bt)?t.default.createElement("div",{className:"empty"},t.default.createElement("p",null,s.length===0?"\u5A92\u4F53\u5E93\u8FD8\u662F\u7A7A\u7684":"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u96C6"),t.default.createElement("p",{className:"empty-hint"},s.length===0?"\u6DFB\u52A0\u4E00\u4E2A\u5B58\u653E\u64AD\u5BA2\u97F3\u9891\u7684\u6587\u4EF6\u5939\uFF0CPodwave \u4F1A\u81EA\u52A8\u5217\u51FA\u6240\u6709\u5355\u96C6\u3002":V?`\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u76F4\u63A5\u653E\u5728\u8FD9\u91CC\u7684\u97F3\u9891${wa.length?"\uFF0C\u70B9\u4E0A\u9762\u7684\u5B50\u6587\u4EF6\u5939\u8FDB\u53BB\u770B\u770B":"\u3002"}`:ze&&At.length===0?"\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u8FD8\u6CA1\u6709\u6587\u4EF6\u5939\uFF0C\u53EF\u4EE5\u628A\u5DE6\u4FA7\u7684\u6587\u4EF6\u5939\u62D6\u8FDB\u6765\u6216\u70B9\u51FB\u6587\u4EF6\u5939\u5F69\u8272\u6309\u94AE\u5F52\u7C7B\u3002":"\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u5207\u56DE\u5168\u90E8\u5355\u96C6\u3002"),s.length===0?t.default.createElement("button",{className:"btn primary",onClick:()=>po(!0)},"\u6DFB\u52A0\u6587\u4EF6\u5939"):null,s.length>0&&V?t.default.createElement("button",{className:"btn",onClick:()=>Rt("")},"\u6E05\u9664\u6587\u4EF6\u5939\u7B5B\u9009"):null,s.length>0&&ze?t.default.createElement("button",{className:"btn",onClick:()=>wt("")},"\u8FD4\u56DE\u5168\u90E8\u5355\u96C6"):null):!V&&Ja!=="none"&&as.length>0?t.default.createElement("div",{className:"episode-groups"},as.map(e=>{let a=!!ia[e.key];return t.default.createElement("div",{key:e.key,className:`episode-group ${a?"is-collapsed":""}`},t.default.createElement("button",{type:"button",className:"episode-group-head","data-tag-color":e.color||void 0,onClick:()=>la(r=>({...r,[e.key]:!r[e.key]}))},t.default.createElement("span",{className:"episode-group-chevron","aria-hidden":"true"},t.default.createElement(Y,{name:"chevron-right",size:13})),e.color||e.key==="color:__default__"?t.default.createElement("span",{className:`episode-group-bar ${e.key==="color:__default__"?"is-default":""}`,"aria-hidden":"true"}):null,t.default.createElement("span",{className:"episode-group-title"},e.label),t.default.createElement("span",{className:"episode-group-count"},e.items.length," \u96C6")),a?null:t.default.createElement(Hs,{visible:e.items,progress:J,currentId:Z?.id,playing:Ut,batchMode:va,selected:nt,onOpenEpisode:Xa,onToggleSelected:Hn,onToggleFavorite:Rn}))})):t.default.createElement(Hs,{visible:ut,progress:J,currentId:Z?.id,playing:Ut,batchMode:va,selected:nt,onOpenEpisode:Xa,onToggleSelected:Hn,onToggleFavorite:Rn})))),oe&&Z&&!ue?t.default.createElement(Or,{transcript:se,status:Oe,progress:qt?.progress,stage:qt?.stage,chunks:qt?.chunks,queued:qt?.queued,elapsed:to,editingId:ao,draft:jo,onDraftChange:fa,onEditLine:Vn,onSaveLine:Wn,onCancelEdit:()=>bo(null),onSplitLine:Kn,onMergeLine:qn,onValidate:Xn,onResegment:Jn,issues:Ua,onCancel:qr,error:Oa,position:Dt,fontSize:eo,onFontSize:En,width:uo.width,height:uo.height,onResize:Pn,onSeek:Ot,onClose:()=>vo(!1),onStart:qa,target:Be,job:dt,onChangeTarget:Qn,onTranslate:Gn,onRetranslate:Yn,onRetranslateLine:Zn,onOpenSettings:()=>T("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 \u64AD\u5BA2\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")}):null,ua?t.default.createElement("section",{className:"jobs-panel"},t.default.createElement("header",{className:"jobs-head"},t.default.createElement("h3",null,"\u8F6C\u5199\u4EFB\u52A1"),t.default.createElement("button",{className:"mini-link",onClick:()=>Jt(!1)},"\u5173\u95ED")),t.default.createElement("div",{className:"jobs-body"},ho.length===0?t.default.createElement("p",{className:"jobs-empty"},"\u8FD8\u6CA1\u6709\u4EFB\u52A1\u3002\u70B9\u300C\u8F6C\u5199\u5B57\u5E55\u300D\uFF0C\u6216\u5728\u4E0B\u9762\u6279\u91CF\u8F6C\u5199\u672A\u8F6C\u5199\u7684\u5355\u96C6\u3002"):ho.map(e=>t.default.createElement("div",{key:e.key,className:`job-row job-${e.status}`},t.default.createElement("div",{className:"job-main"},t.default.createElement("span",{className:"job-title"},e.episodeTitle||e.episodeId),t.default.createElement("span",{className:"job-meta"},Us(e)),e.status==="running"&&e.progress?.percent!=null?t.default.createElement("span",{className:"job-bar"},t.default.createElement("span",{style:{width:`${e.progress.percent}%`}})):null),t.default.createElement("div",{className:"job-actions"},["queued","running","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Jr(e,"cancel")},"\u53D6\u6D88"):null,e.status==="error"||e.status==="interrupted"||e.status==="cancelled"?t.default.createElement("button",{className:"mini-link",onClick:()=>Jr(e,"retry")},"\u91CD\u8BD5"):null,["done","error","cancelled","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Jr(e,"clear")},"\u6E05\u9664"):null)))),t.default.createElement("footer",{className:"jobs-foot"},t.default.createElement("button",{className:"btn primary",disabled:!Xo.length,onClick:()=>Yt(Xo.map(e=>e.id))},"\u8F6C\u5199\u5F53\u524D\u89C6\u56FE\u672A\u8F6C\u5199\u7684 ",Xo.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",disabled:!nt.length,onClick:()=>Yt(nt)},"\u8F6C\u5199\u5DF2\u9009 ",nt.length," \u96C6"))):null,t.default.createElement("footer",{className:"player"},t.default.createElement("div",{className:"seek-wrap",ref:kn,role:"slider",tabIndex:0,"aria-label":"\u64AD\u653E\u8FDB\u5EA6","aria-valuemin":0,"aria-valuemax":Math.round(Et||0),"aria-valuenow":Math.round(Dt||0),"aria-valuetext":`${rt(Dt)} / ${rt(Et)}`,onPointerDown:di,onPointerMove:pi,onPointerUp:ss,onPointerCancel:ss,onKeyDown:ci},t.default.createElement("div",{className:"seek-ticks","aria-hidden":"true"}),t.default.createElement("div",{className:"seek-track"},t.default.createElement("div",{className:"seek-fill",style:{width:`${Et?Math.min(100,Math.max(0,Dt/Et*100)):0}%`}})),t.default.createElement("div",{className:"seek-thumb",style:{left:`${Et?Math.min(100,Math.max(0,Dt/Et*100)):0}%`}})),t.default.createElement("div",{className:"player-body"},t.default.createElement("div",{className:"now"},Z?t.default.createElement("button",{className:"now-open",onClick:()=>Ie(Z.id),"aria-label":"\u6253\u5F00\u5F53\u524D\u5355\u96C6\u8BE6\u60C5",title:"\u6253\u5F00\u8BE6\u60C5"},t.default.createElement(za,{item:Z,size:48}),t.default.createElement("div",{className:"now-text"},t.default.createElement("div",{className:"now-title",title:Z.title},Z.title),t.default.createElement("div",{className:"now-artist"},Z.artist))):t.default.createElement("div",{className:"now-empty"},"\u9009\u62E9\u4E00\u96C6\u5F00\u59CB\u64AD\u653E")),t.default.createElement("div",{className:"transport"},t.default.createElement("button",{className:"icon-btn",title:"\u4E0A\u4E00\u96C6",onClick:()=>Gr(-1)},t.default.createElement(Y,{name:"prev"})),t.default.createElement("button",{className:"skip-btn",title:"\u540E\u9000 15 \u79D2",onClick:()=>Ga(-15)},"\u221215"),t.default.createElement("button",{className:"play-btn",onClick:Na,disabled:!Z&&ut.length===0,title:"\u64AD\u653E/\u6682\u505C (\u7A7A\u683C)"},t.default.createElement(Y,{name:Ut?"pause":"play",size:20})),t.default.createElement("button",{className:"skip-btn",title:"\u524D\u8FDB 15 \u79D2",onClick:()=>Ga(15)},"+15"),t.default.createElement("button",{className:"icon-btn",title:"\u4E0B\u4E00\u96C6",onClick:()=>Gr(1)},t.default.createElement(Y,{name:"next"}))),t.default.createElement("div",{className:"player-right"},t.default.createElement("button",{className:`subs-btn ${(ue?me:oe)?"active":""}`,disabled:!Z,onClick:ti,title:(ue?me:oe)?"\u6536\u8D77\u5B57\u5E55\u9762\u677F":"\u5C55\u5F00\u5B57\u5E55\u9762\u677F"},t.default.createElement(Y,{name:"wave",size:15}),t.default.createElement("span",null,se?"\u5B57\u5E55":Oe==="queued"||Oe==="running"?"\u8F6C\u5199\u4E2D":"\u8F6C\u5199")),t.default.createElement("span",{className:"time"},rt(Dt)," / ",rt(Et)),t.default.createElement("span",{className:"rate-wrap"},t.default.createElement("button",{className:"rate-btn",onClick:()=>{Do(!1),F(e=>!e)},title:"\u64AD\u653E\u901F\u5EA6","aria-haspopup":"menu","aria-expanded":Pe},Ve.rate,"\xD7"),Pe?t.default.createElement("span",{className:"rate-menu",role:"menu"},el.map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":e===Ve.rate,className:e===Ve.rate?"is-on":"",onClick:()=>ui(e)},e,"\xD7"))):null),t.default.createElement("span",{className:"sleep-wrap"},t.default.createElement("button",{className:`rate-btn sleep-btn ${K?"active":""}`,onClick:()=>{F(!1),Do(e=>!e)},title:"\u7761\u7720\u5B9A\u65F6","aria-haspopup":"menu","aria-expanded":To},t.default.createElement(Y,{name:"moon",size:14}),K?t.default.createElement("span",{className:"sleep-left"},rt(rr)):null),To?t.default.createElement("span",{className:"sleep-menu",role:"menu"},t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":!K&&je!==-1,className:!K&&je!==-1?"is-on":"",onClick:()=>Yr("off")},"\u5173\u95ED"),[15,30,45,60].map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":je===e,className:je===e?"is-on":"",onClick:()=>Yr(e)},e," \u5206\u949F")),t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":je===-1,className:je===-1?"is-on":"",onClick:()=>Yr("end")},"\u672C\u96C6\u7ED3\u675F")):null),t.default.createElement("button",{className:"icon-btn",onClick:gi,title:"\u9759\u97F3"},t.default.createElement(Y,{name:Ve.volume>0?"volume":"mute"})),t.default.createElement("input",{className:"volume",type:"range",min:0,max:1,step:.05,value:Ve.volume,onChange:e=>Tr(Number(e.target.value)),"aria-label":"\u97F3\u91CF"})))),Ur?t.default.createElement(an,{folders:u,folderNames:v,items:s,onClose:()=>po(!1),onSubmit:bi,onPick:wi,onRemoveFolder:ds,onRescan:hi,onDropFiles:ls}):null,Ea?t.default.createElement("div",{className:"toast"},Ea):null,le!=="idle"&&!$t&&!Va?t.default.createElement(sn,{lines:mr,draft:ca,displayMode:Ks,onDisplayMode:Rs,status:le,error:Vr,device:hr,count:mr.length,elapsed:br?Math.max(0,Math.round((wo-br)/1e3)):0,fontSize:eo,level:p,hint:de,onStop:Fn,onSave:qo,onClose:()=>qo(!1)}):null,t.default.createElement(dn,null),t.default.createElement("audio",{ref:Qe,preload:"metadata",onPlay:()=>yt(!0),onPause:()=>{yt(!1);let e=Qe.current;pe.current&&e&&e.currentTime>0&&!e.ended&&Jo(pe.current.id,e.currentTime,e.duration||It.current,!0)},onTimeUpdate:vi,onLoadedMetadata:fi,onEnded:mi,onError:()=>{yt(!1),T("\u8FD9\u4E2A\u6587\u4EF6\u65E0\u6CD5\u64AD\u653E")}}))}var o=ft(require("react"),1);var ar="0.17.0";var q="/podwave/api";async function Te(n){let i=await fetch(n),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return s}async function _e(n,i,s){let d=await fetch(n,{method:i,headers:{"content-type":"application/json"},body:JSON.stringify(s??{})}),u=await d.json().catch(()=>({}));if(!d.ok)throw new Error(u.error||`\u8BF7\u6C42\u5931\u8D25 ${d.status}`);return u}function ol(n){let i=Math.max(0,Math.round(Number(n)||0)),s=Math.floor(i/3600),d=Math.floor(i%3600/60);return s>0?`${s} \u5C0F\u65F6 ${d} \u5206`:`${d} \u5206\u949F`}function io(n){let i=Number(n)||0;return i?i<1024**2?`${Math.round(i/1024)} KB`:i<1024**3?`${(i/1024**2).toFixed(1)} MB`:`${(i/1024**3).toFixed(1)} GB`:"0 B"}function al(n){if(!n)return"";let i=new Date(n),s=d=>String(d).padStart(2,"0");return`${i.getFullYear()}-${s(i.getMonth()+1)}-${s(i.getDate())} ${s(i.getHours())}:${s(i.getMinutes())}`}function rl(n){let i=n?.projectDir;return i?n?.projectKind==="workspace"?`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 models/\uFF08${i}\uFF09`:`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u63D2\u4EF6\u76EE\u5F55\uFF08${i}\uFF09`:"\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u6570\u636E\u76EE\u5F55\u91CC"}function nl(n){return n?.projectKind==="workspace"?"\u7528\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u7528\u9879\u76EE\u6587\u4EF6\u5939"}function sl(n){return n?.custom?"\u81EA\u5B9A\u4E49\u4F4D\u7F6E":n?.projectDir&&n.dir===n.projectDir?n.projectKind==="workspace"?"\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u9879\u76EE\u6587\u4EF6\u5939":n?.legacyDir&&n.dir===n.legacyDir?"\u539F\u6709\u7684 ~/.podwave/models":"\u9ED8\u8BA4\u4F4D\u7F6E"}var Vs=[{id:"cloud",title:"\u7701\u5FC3\u4E91\u7AEF",tag:"\u63A8\u8350",desc:"\u514D\u4E0B\u8F7D\u5927\u6A21\u578B\uFF0C\u76F4\u63A5\u590D\u7528 DSH \u5DF2\u63A5\u8D26\u53F7\u4E0E\u6A21\u578B\uFF0C\u5F00\u7BB1\u5373\u7528\u3002"},{id:"offline",title:"\u5B8C\u5168\u79BB\u7EBF\u514D\u8D39",tag:"\u96F6\u8D39\u7528",desc:"\u97F3\u9891\u4E0E\u5B57\u5E55\u4E0D\u51FA\u672C\u673A\uFF0C\u4F7F\u7528\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u4E0E\u672C\u5730\u7FFB\u8BD1\u6A21\u578B\u3002"},{id:"hybrid",title:"\u7701\u94B1\u6DF7\u5408",tag:"\u5747\u8861",desc:"\u672C\u5730\u514D\u8D39\u8F6C\u5199 + DSH \u5F53\u524D\u6A21\u578B\u9AD8\u8D28\u91CF\u7FFB\u8BD1\u3002"}];function bn(){let{theme:n,mode:i,systemTheme:s,setMode:d}=tr(),[u,g]=(0,o.useState)("api"),[v,$]=(0,o.useState)("auto"),[f,C]=(0,o.useState)("dsh"),[E,S]=(0,o.useState)(""),[w,z]=(0,o.useState)({defaultSelection:null,providers:[]}),[y,B]=(0,o.useState)(!1),[_,G]=(0,o.useState)("zh"),[Q,H]=(0,o.useState)(!0),[ie,ye]=(0,o.useState)(!0),[Fe,ve]=(0,o.useState)(!0),[tt,fe]=(0,o.useState)(""),[Se,he]=(0,o.useState)(null),[De,Ue]=(0,o.useState)("https://api.deepseek.com"),[te,be]=(0,o.useState)("deepseek-chat"),[L,U]=(0,o.useState)(""),[re,ke]=(0,o.useState)([]),[Ae,$e]=(0,o.useState)(!1),[He,Je]=(0,o.useState)(""),[Ee,St]=(0,o.useState)(!1),[Xe,R]=(0,o.useState)(""),[ce,x]=(0,o.useState)([]),[J,Ne]=(0,o.useState)(!0),[Ge,lt]=(0,o.useState)("bilingual"),[Ve,st]=(0,o.useState)("auto"),[Pe,F]=(0,o.useState)(!0),[ne,Ce]=(0,o.useState)(!1),[je,h]=(0,o.useState)(.78),[K,ht]=(0,o.useState)(18),[rr,Mo]=(0,o.useState)(15),[To,Do]=(0,o.useState)(780),[bt,Eo]=(0,o.useState)(""),ra=(0,o.useRef)(0),[jt,Po]=(0,o.useState)(!1),[nr,ot]=(0,o.useState)(""),[na,V]=(0,o.useState)(15),[Rt,We]=(0,o.useState)(!0),[wt,Lo]=(0,o.useState)([]),[Le,Mt]=(0,o.useState)(null),[Io,xt]=(0,o.useState)(""),[Tt,lo]=(0,o.useState)(!1),[_t,sa]=(0,o.useState)({asrModel:"",translateModel:""}),[Ma,ia]=(0,o.useState)(""),[la,Ye]=(0,o.useState)(""),[Ie,Z]=(0,o.useState)(null),[sr,Ut]=(0,o.useState)({showSidebarPanel:!0}),[yt,Dt]=(0,o.useState)({mode:"copy",orphans:0,orphanBytes:0}),[Ht,Et]=(0,o.useState)([]),[Ta,Da]=(0,o.useState)(""),[ir,Ur]=(0,o.useState)(0),[po,lr]=(0,o.useState)(0),[Ze,Ea]=(0,o.useState)({files:0,bytes:0}),[Pa,se]=(0,o.useState)(!1),[ae,Oe]=(0,o.useState)(null),[co,dr]=(0,o.useState)(null),[da,Pt]=(0,o.useState)(null),[pr,La]=(0,o.useState)(!1),[eo,cr]=(0,o.useState)("auto"),[uo,Ao]=(0,o.useState)(!1),[go,Oo]=(0,o.useState)(null),[Ia,Aa]=(0,o.useState)(!1),[Vt,to]=(0,o.useState)(""),[pa,Oa]=(0,o.useState)(""),[Wt,oe]=(0,o.useState)(""),vo=(0,o.useRef)(0),me=(0,o.useCallback)(l=>{Oa(l),window.clearTimeout(vo.current),vo.current=window.setTimeout(()=>Oa(""),2400)},[]),Bo=(0,o.useCallback)(async()=>{try{let p=(await navigator.mediaDevices.enumerateDevices()).filter(N=>N.kind==="audioinput");return x(p),p}catch{return[]}},[]),fo=(0,o.useCallback)(async()=>{try{let[l,p,N,de,ct,$t,Xt,Gt,Ho,at,wr,Vo]=await Promise.all([Te(`${q}/history`),Te(`${q}/live/history`).catch(()=>({items:[]})),Te(`${q}/models`),Te(`${q}/translate/settings`),Te(`${q}/ui-settings`),Te(`${q}/transcribe/settings`),Te(`${q}/import/settings`),Te(`${q}/setup`),Te(`${q}/update`),Te(`${q}/live`),Te(`${q}/xyz/cache`).catch(()=>({files:0,bytes:0})),Te(`${q}/dsh/models`).catch(()=>({defaultSelection:null,providers:[]}))]);z({defaultSelection:Vo?.defaultSelection||null,providers:Array.isArray(Vo?.providers)?Vo.providers:[]}),Ea({files:Number(wr?.files)||0,bytes:Number(wr?.bytes)||0}),Oe(Gt),Oo(Ho),Gt?.job?.status==="running"&&Ao(!0),Dt({mode:Xt.mode||"copy",orphans:Xt.orphans||0,orphanBytes:Xt.orphanBytes||0}),Ut({showSidebarPanel:ct?.showSidebarPanel!==!1}),ye(ct?.autoShowTranslation!==!1),Po(ct?.advancedOpen===!0),ot(($t.hotwords||[]).join(" ")),V($t.chunkMinutes||15),We($t.diarize!==!1),g($t.provider||"api"),$($t.asrChannel||"auto"),ve($t.realtime!==!1),R(at?.deviceId||""),Ne(at?.saveOnStop!==!1),lt(["original","bilingual","translation"].includes(at?.displayMode)?at.displayMode:"bilingual"),st(at?.source||"auto"),F(at?.tap?.supported!==!1),Ce(!!at?.draft?.available),Number.isFinite(Number(at?.opacity))&&h(Number(at.opacity)),Number.isFinite(Number(at?.fontSize))&&ht(Number(at.fontSize)),Number.isFinite(Number(at?.translationFontSize))&&Mo(Number(at.translationFontSize)),Number.isFinite(Number(at?.width))&&Do(Number(at.width)),Bo(),Et(l.items||[]),Da(l.dir||""),Ur(Number(l.bytes)||0),lr(Array.isArray(p?.items)?p.items.length:0),Lo(N.models||[]),Mt(N.storage||null),xt(N.storage?.dir||""),sa(N.config||{asrModel:"",translateModel:""}),Z(N.transcribe||null),ia(N.config?.asrModel||""),Ye(N.config?.translateModel||""),he(de),C(de.provider||"dsh"),S(de.dshRoute||""),G(de.target==="en"?"en":"zh"),H(de.autoAfterTranscribe!==!1),Ue(de.apiBase||"https://api.deepseek.com"),be(de.apiModel||"deepseek-chat"),U(""),oe(""),de.provider==="api"&&_e(`${q}/translate/models`,"POST",{base:de.apiBase,key:void 0}).then(xr=>{let Va=Array.isArray(xr?.models)?xr.models:[];ke(Va),Je(Va.length?`\u5DF2\u53D1\u73B0 ${Va.length} \u4E2A\u6A21\u578B`:"")}).catch(()=>{})}catch(l){oe(l.message)}},[Bo]);(0,o.useEffect)(()=>{fo()},[fo]),(0,o.useEffect)(()=>{let l=!1;return Te(`${q}/setup/plan?source=${eo}&mode=${u==="local"||f==="local"?"local":"basic"}`).then(N=>{l||dr(N)}).catch(()=>{}),()=>{l=!0}},[eo,u,f,ae?.job?.status]),(0,o.useEffect)(()=>{if(!uo&&ae?.job?.status!=="running")return;let l=window.setInterval(async()=>{try{let p=await Te(`${q}/setup`);Oe(p),p.job?.status!=="running"&&(Ao(!1),fo())}catch{}},2500);return()=>window.clearInterval(l)},[uo,ae?.job?.status,fo]);let Hr=u==="api"&&f==="dsh"?"cloud":u==="local"&&f==="local"?"offline":u==="local"&&f==="dsh"?"hybrid":"custom",Be=async l=>{if(!tt){fe(l),oe("");try{let p=await _e(`${q}/preset`,"POST",{preset:l});p.transcribe&&(g(p.transcribe.provider||"api"),p.transcribe.runtime&&Z(p.transcribe.runtime)),p.translate&&(he(p.translate),C(p.translate.provider||"dsh"),H(p.translate.autoAfterTranscribe!==!1)),p.models&&(sa(p.models.config||{asrModel:"",translateModel:""}),ia(p.models.config?.asrModel||""),Ye(p.models.config?.translateModel||""),Lo(p.models.models||[]),Mt(p.models.storage||null));let N=Vs.find(de=>de.id===l)?.title||l;me(`\u5DF2\u5207\u6362\u5230\u300C${N}\u300D`)}catch(p){oe(p.message)}finally{fe("")}}},oo=async(l,p="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{oe("");try{let N=await _e(`${q}/transcribe/settings`,"PUT",l);N.provider&&g(N.provider),N.asrChannel&&$(N.asrChannel),typeof N.realtime=="boolean"&&ve(N.realtime),typeof N.diarize=="boolean"&&We(N.diarize),Number.isFinite(Number(N.chunkMinutes))&&V(Number(N.chunkMinutes)),Array.isArray(N.hotwords)&&ot(N.hotwords.join(" ")),N.runtime&&Z(N.runtime),p&&me(p)}catch(N){oe(N.message)}},Kt=async(l,p="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{oe("");try{let N=await _e(`${q}/translate/settings`,"PUT",l);return he(N),C(N.provider||"dsh"),typeof N.dshRoute=="string"&&S(N.dshRoute),G(N.target==="en"?"en":"zh"),H(N.autoAfterTranscribe!==!1),N.apiBase&&Ue(N.apiBase),N.apiModel&&be(N.apiModel),p&&me(p),N}catch(N){return oe(N.message),null}},Ba=async(l,p="")=>{try{let N=await _e(`${q}/ui-settings`,"PUT",l);typeof N?.showSidebarPanel=="boolean"&&Ut({showSidebarPanel:N.showSidebarPanel}),typeof N?.autoShowTranslation=="boolean"&&ye(N.autoShowTranslation),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:N})),p&&me(p)}catch(N){oe(N.message)}},dt=async(l,p="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{oe("");try{let N=await _e(`${q}/live/settings`,"PUT",l);typeof N.saveOnStop=="boolean"&&Ne(N.saveOnStop),["original","bilingual","translation"].includes(N.displayMode)&&lt(N.displayMode),N.source&&st(N.source),typeof N.deviceId=="string"&&R(N.deviceId),p&&me(p)}catch(N){oe(N.message)}},kt=async()=>{let l=L.trim();if(!l)return;to("key");let p=await Kt({apiKey:l},"API Key \u5DF2\u4FDD\u5B58");to(""),p&&(U(""),Te(`${q}/transcribe/settings`).then(N=>{N?.runtime&&Z(N.runtime)}).catch(()=>{}))},Fo=async(l=De,p=te)=>{let N=String(l||"").trim(),de=String(p||"").trim(),ct={};N&&(ct.apiBase=N),de&&de!=="__saved"&&(ct.apiModel=de),Object.keys(ct).length&&await Kt(ct,"\u7F51\u5173\u8BBE\u7F6E\u5DF2\u4FDD\u5B58")},ur=async()=>{let l=nr.split(/[\s,，、]+/).map(p=>p.trim()).filter(Boolean).slice(0,500);await oo({hotwords:l},"\u70ED\u8BCD\u5DF2\u4FDD\u5B58")},ca=async l=>{oe("");try{let p=await _e(`${q}/models`,"PUT",l);sa(p.config),ia(p.config?.asrModel||""),Ye(p.config?.translateModel||""),Lo(p.models||[]),Z(p.transcribe||null),p.translate&&he(p.translate),me("\u6A21\u578B\u5DF2\u5207\u6362")}catch(p){oe(p.message)}},mo=l=>{Number.isFinite(Number(l.opacity))&&h(Number(l.opacity)),Number.isFinite(Number(l.fontSize))&&ht(Number(l.fontSize)),Number.isFinite(Number(l.translationFontSize))&&Mo(Number(l.translationFontSize)),Number.isFinite(Number(l.width))&&Do(Number(l.width)),window.clearTimeout(ra.current),ra.current=window.setTimeout(()=>{_e(`${q}/live/settings`,"PUT",l).catch(p=>oe(p.message))},300)},gr=async()=>{Eo("\u6B63\u5728\u8BF7\u6C42\u97F3\u9891\u8BBE\u5907\u6743\u9650\u2026");try{let p=await navigator.mediaDevices.getUserMedia({audio:!0});for(let N of p.getTracks())N.stop()}catch(p){Eo(`\u65E0\u6CD5\u8BFB\u53D6\u97F3\u9891\u8BBE\u5907\uFF1A${p.message||p}`);return}let l=await Bo();Eo(l.length?`\u627E\u5230 ${l.length} \u4E2A\u97F3\u9891\u8F93\u5165\u8BBE\u5907`:"\u672A\u53D1\u73B0\u97F3\u9891\u8F93\u5165\u8BBE\u5907")},Fa=async(l="basic")=>{oe(""),Ao(!0);try{await _e(`${q}/setup/install`,"POST",{source:eo,mode:l});let p=await Te(`${q}/setup`);Oe(p),me(l==="local"?"\u5F00\u59CB\u4E0B\u8F7D\u79BB\u7EBF\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u2026":"\u5F00\u59CB\u5B89\u88C5\u57FA\u7840\u7EC4\u4EF6\u2026")}catch(p){Ao(!1),oe(p.message)}},vr=async()=>{try{await _e(`${q}/setup/cancel`,"POST",{}),me("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u5B89\u88C5")}catch(l){oe(l.message)}},ja=async()=>{La(!0);try{let l=await Te(`${q}/setup/verify`);Pt(l),me(l.ok?"\u73AF\u5883\u68C0\u67E5\u5168\u90E8\u901A\u8FC7":"\u90E8\u5206\u68C0\u67E5\u9879\u672A\u901A\u8FC7")}catch(l){me(l.message||"\u68C0\u67E5\u5931\u8D25")}finally{La(!1)}},qt=async()=>{try{let l=await Te(`${q}/setup/diagnose`),p=JSON.stringify(l,null,2);try{await navigator.clipboard.writeText(p)}catch{let N=document.createElement("textarea");N.value=p,N.style.position="fixed",N.style.opacity="0",document.body.appendChild(N),N.select(),document.execCommand("copy"),N.remove()}me("\u8BCA\u65AD\u4FE1\u606F\u5DF2\u590D\u5236")}catch(l){me(l.message||"\u590D\u5236\u5931\u8D25")}},fr=async()=>{B(!0);try{let[l,p,N]=await Promise.all([Te(`${q}/dsh/models?force=1`),Te(`${q}/transcribe/settings`).catch(()=>null),Te(`${q}/translate/settings`).catch(()=>null)]);z({defaultSelection:l?.defaultSelection||null,providers:Array.isArray(l?.providers)?l.providers:[]}),p?.runtime&&Z(p.runtime),p?.asrChannel&&$(p.asrChannel),N&&he(N),me("\u5DF2\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868")}catch(l){oe(l.message||"\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{B(!1)}},ua=async()=>{$e(!0),Je("");try{let l=await _e(`${q}/translate/models`,"POST",{base:De,key:L.trim()||void 0}),p=Array.isArray(l?.models)?l.models:[];ke(p),Je(p.length?`\u5DF2\u53D1\u73B0 ${p.length} \u4E2A\u6A21\u578B`:"\u8BE5\u5730\u5740\u672A\u8FD4\u56DE\u6A21\u578B\u5217\u8868\uFF0C\u53EF\u624B\u52A8\u8F93\u5165")}catch(l){Je(l.message||"\u83B7\u53D6\u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{$e(!1)}},Jt=async(l,p=!0)=>{lo(!0),oe("");try{let N=await _e(`${q}/models/dir`,"POST",{dir:l,move:p});Mt(N.storage||null),Lo(N.models||[]),xt(N.storage?.dir||"");let de=(N.moved||[]).length;me(de?`\u5DF2\u8FC1\u79FB ${de} \u4E2A\u6A21\u578B`:"\u6A21\u578B\u76EE\u5F55\u5DF2\u66F4\u65B0")}catch(N){oe(N.message)}finally{lo(!1)}},ho=async l=>{to(`model:${l}`),oe("");try{let p=await _e(`${q}/models/remove`,"POST",{name:l});Mt(p||null),Lo(p.models||[]),me(`\u5DF2\u5220\u9664 ${l}`)}catch(p){oe(p.message)}finally{to("")}},ga=async l=>{oe("");try{let p=await _e(`${q}/import/settings`,"PUT",{mode:l});Dt(N=>({...N,mode:p.mode})),me("\u5BFC\u5165\u65B9\u5F0F\u5DF2\u4FDD\u5B58")}catch(p){oe(p.message)}},va=async()=>{if(yt.orphans&&await it({title:"\u6E05\u7406\u5BFC\u5165\u526F\u672C",message:`\u6E05\u7406 ${yt.orphans} \u4E2A\u672A\u5F15\u7528\u7684\u5BFC\u5165\u526F\u672C\uFF1F\u4E0D\u4F1A\u5F71\u54CD\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u6E05\u7406"})){to("imports");try{let l=await _e(`${q}/imports/orphans`,"DELETE",{});Dt(p=>({...p,orphans:0,orphanBytes:0})),me(`\u5DF2\u6E05\u7406 ${l.removed||0} \u4E2A\u526F\u672C`)}catch(l){oe(l.message)}finally{to("")}}},_a=async()=>{Aa(!0);try{Oo(await Te(`${q}/update?force=1`))}catch{me("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}finally{Aa(!1)}},nt=()=>{let l=!jt;Po(l),_e(`${q}/ui-settings`,"PUT",{advancedOpen:l}).catch(()=>{})},Nt=wt.length?wt:[{name:_t.asrModel||"moss-transcribe-diarize",kind:"asr",ready:!!Ie?.modelReady},{name:_t.translateModel||"hy-mt3-1.8b-4bit",kind:"translate",ready:!!Se?.localReady}],ao=l=>l.kind||(/asr|sensevoice|sherpa|moss/i.test(l.name)?"asr":/^hy-mt/i.test(l.name)?"translate":""),bo=Nt.filter(l=>ao(l)==="asr"&&l.ready!==!1),jo=Nt.filter(l=>ao(l)==="translate"&&l.ready!==!1),fa=(l,p)=>{if(!p||l.some(de=>de.name===p))return l;let N=Nt.find(de=>de.name===p);return[{name:p,ready:N?N.ready!==!1:!1,kind:N?.kind||"",missing:!0},...l]},Ua=fa(bo.length?bo:Nt,Ma),Ha=fa(jo.length?jo:Nt,la),le=!!(Ie?.installed&&Ie?.modelReady),pt=!!Se?.localReady,mr=u==="local"&&!le||f==="local"&&!pt,ro=!!(Se?.hasApiKey||Ie?.api?.hasKey),Vr=Array.isArray(Ie?.asrChannels)?Ie.asrChannels:[],Lt=Ie?.activeAsrChannel||null,hr=!!(Ie?.api?.hasKey||Lt),_o=Se?.dshDefaultLabel||(w.defaultSelection?`${w.defaultSelection.provider} / ${w.defaultSelection.model}`:""),br=!E||w.providers.some(l=>l.models?.some(p=>p.value===E)),Uo=!!(ar&&ae?.version&&ae.version!==ar),wo=!!(uo||ae?.job?.status==="running");return o.default.createElement("div",{className:"podwave-root podwave-settings-host","data-pw-theme":n,style:{height:"auto",overflow:"visible"}},o.default.createElement("style",null,Ar),o.default.createElement("div",{className:"podwave-settings"},o.default.createElement("header",{className:"settings-head"},o.default.createElement("h1",null,"\u64AD\u5BA2"),o.default.createElement("p",null,"\u6240\u6709\u4FEE\u6539\u81EA\u52A8\u4FDD\u5B58\uFF0C\u7ACB\u5373\u751F\u6548\u3002")),Uo?o.default.createElement("div",{className:"settings-stale"},"\u63D2\u4EF6\u5DF2\u66F4\u65B0\u5230 v",ar,"\uFF0C\u5F53\u524D\u8FD0\u884C\u7684\u540E\u53F0\u4ECD\u662F v",ae.version,"\u3002",o.default.createElement("strong",null,"\u91CD\u542F DSH")," \u540E\u6240\u6709\u65B0\u4F18\u5316\u5C06\u5B8C\u5168\u751F\u6548\u3002"):null,Wt?o.default.createElement("div",{className:"banner error",onClick:()=>oe("")},Wt):null,pa?o.default.createElement("div",{className:"settings-message"},pa):null,o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5916\u89C2\u6A21\u5F0F"),o.default.createElement("p",{className:"settings-hint"},"\u5207\u6362\u6D45\u8272\u3001\u6DF1\u8272\u6216\u81EA\u52A8\u8DDF\u968F\u7CFB\u7EDF\u5916\u89C2\uFF0C\u4E3B\u754C\u9762\u4E0E\u8BBE\u7F6E\u9875\u5B9E\u65F6\u540C\u6B65\u3002"),o.default.createElement("div",{className:"theme-cards",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},o.default.createElement("button",{type:"button",className:`theme-card ${i==="light"?"is-active":""}`,"aria-pressed":i==="light",onClick:()=>{d("light"),me("\u5DF2\u5207\u6362\u5230\u6D45\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-l"}),o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"}),o.default.createElement("div",{className:"sw-bar is-c"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6D45\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u62C9\u4E1D\u6696\u7070\u9762\u677F\uFF0C\u65E5\u95F4\u9AD8\u6E05\u6670"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="dark"?"is-active":""}`,"aria-pressed":i==="dark",onClick:()=>{d("dark"),me("\u5DF2\u5207\u6362\u5230\u6DF1\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-dark-l"}),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}),o.default.createElement("div",{className:"sw-bar is-c-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6DF1\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u9633\u6781\u77F3\u58A8\u6697\u9762\uFF0C\u591C\u95F4\u4F4E\u7729\u5149"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="system"?"is-active":""}`,"aria-pressed":i==="system",onClick:()=>{d("system"),me("\u5DF2\u5207\u6362\u4E3A\u8DDF\u968F\u7CFB\u7EDF")}},o.default.createElement("div",{className:"theme-swatch sw-sys","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"})),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u8DDF\u968F\u7CFB\u7EDF"),o.default.createElement("span",null,"\u5F53\u524D\u7CFB\u7EDF\u4E3A",s==="dark"?"\u6DF1\u8272":"\u6D45\u8272"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u4F7F\u7528\u65B9\u5F0F\uFF08\u4E00\u952E\u914D\u7F6E\uFF09"),o.default.createElement("p",{className:"settings-hint"},"\u9009\u4E00\u79CD\u6700\u987A\u624B\u7684\u65B9\u5F0F\uFF0C\u8F6C\u5199\u548C\u7FFB\u8BD1\u4F1A\u81EA\u52A8\u914D\u5408\u597D\u3002"),o.default.createElement("div",{className:"preset-grid"},Vs.map(l=>{let p=Hr===l.id;return o.default.createElement("button",{key:l.id,type:"button",className:`preset-card ${p?"is-active":""}`,disabled:!!tt,onClick:()=>Be(l.id)},o.default.createElement("div",{className:"preset-head"},o.default.createElement("span",{className:"preset-title"},l.title),o.default.createElement("span",{className:`preset-tag ${p?"is-active":""}`},p?"\u5F53\u524D":l.tag)),o.default.createElement("p",{className:"preset-desc"},l.desc))})),o.default.createElement("div",{className:"preset-summary"},o.default.createElement("span",null,"\u8F6C\u5199\uFF1A",u==="local"?le?`\u672C\u5730 ${Ie?.modelName||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u6A21\u578B\u672A\u5C31\u7EEA":hr?`${Lt?.label||"DSH \u4E91\u7AEF\u8BC6\u522B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672A\u68C0\u6D4B\u5230 DSH \u8BED\u97F3\u901A\u9053"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u7FFB\u8BD1\uFF1A",f==="dsh"?Se?.dshReady?`DSH\uFF08${Se.dshLabel}\uFF09`:"DSH \u6A21\u578B\uFF08\u5F85\u9009\u62E9\uFF09":f==="local"?pt?`\u672C\u5730 ${Se?.localModel||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u7FFB\u8BD1\u672A\u5C31\u7EEA":`\u81EA\u5B9A\u4E49 API\uFF08${te}\uFF09`)),mr?o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{className:"settings-btn",disabled:wo,onClick:()=>Fa("local")},wo?"\u6B63\u5728\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B\u2026":"\u4E00\u952E\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B"),wo?o.default.createElement("button",{className:"settings-btn ghost",onClick:vr},"\u53D6\u6D88"):o.default.createElement("span",{className:"settings-status"},co?.totalBytes?`\u7EA6\u9700\u4E0B\u8F7D ${io(co.totalBytes)}`:"\u5B89\u88C5 Python \u8FD0\u884C\u73AF\u5883\u4E0E\u63A8\u8350\u672C\u5730\u6A21\u578B")):null,ae?.job&&(wo||ae.job.error)?o.default.createElement("div",{className:"setup-job"},o.default.createElement("div",{className:"setup-job-line"},o.default.createElement("span",null,ae.job.stage||ae.job.status),o.default.createElement("span",null,ae.job.progress||0,"% \xB7 ",io(ae.job.bytes)," / ",io(ae.job.expected))),o.default.createElement("div",{className:"setup-progress"},o.default.createElement("span",{style:{width:`${ae.job.progress||0}%`}})),ae.job.error?o.default.createElement("p",{className:"settings-empty"},"\u5931\u8D25\uFF1A",ae.job.error):null):null,o.default.createElement("div",{className:"settings-fields",style:{marginTop:14}},o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u8F6C\u5199\u6A21\u578B"),u==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:Ma,onChange:l=>ca({asrModel:l.target.value})},Ua.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},le?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:v,onChange:l=>{let p=l.target.value;$(p),oo({asrChannel:p},"\u8F6C\u5199\u901A\u9053\u5DF2\u5207\u6362")}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u590D\u7528 DSH \u5DF2\u63A5\u901A\u9053",Lt?`\uFF08${Lt.label}\uFF09`:"\uFF08\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u901A\u9053\uFF09"),Vr.map(l=>o.default.createElement("option",{key:l.id,value:l.id},l.label))),o.default.createElement("span",{className:"settings-status"},hr?"\u5DF2\u5C31\u7EEA":"\u9700\u5728 DSH \u767B\u5F55\u6216\u914D Key"))),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u6A21\u578B"),f==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:la,onChange:l=>ca({translateModel:l.target.value})},Ha.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},pt?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):f==="api"?o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"settings-status",style:{flex:1}},"\u81EA\u5B9A\u4E49\u7F51\u5173\uFF08",te,"\uFF09"),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>{jt||nt()}},"\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:E,onChange:l=>{let p=l.target.value;S(p),Kt({provider:"dsh",dshRoute:p},p?"\u5DF2\u56FA\u5B9A DSH \u7FFB\u8BD1\u6A21\u578B":"\u5DF2\u8BBE\u4E3A\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B")}},o.default.createElement("option",{value:""},"\u8DDF\u968F DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B",_o?`\uFF08${_o}\uFF09`:""),!br&&E?o.default.createElement("option",{value:E},E,"\uFF08\u5DF2\u4FDD\u5B58\uFF09"):null,w.providers.map(l=>o.default.createElement("optgroup",{key:l.id,label:l.name},l.models.map(p=>o.default.createElement("option",{key:p.value,value:p.value},p.name!==p.id?`${p.name} (${p.id})`:p.id))))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",disabled:y,onClick:fr},y?"\u540C\u6B65\u4E2D\u2026":"\u5237\u65B0\u6A21\u578B"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B57\u5E55\u4E0E\u7FFB\u8BD1"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u76EE\u6807\u8BED\u8A00"),o.default.createElement("select",{value:_,onChange:l=>{let p=l.target.value==="en"?"en":"zh";G(p),Kt({target:p},"\u76EE\u6807\u8BED\u8A00\u5DF2\u66F4\u65B0"),Ba({translateTarget:p})}},o.default.createElement("option",{value:"zh"},"\u4E2D\u6587\uFF08\u5916\u8BED\u81EA\u52A8\u8BD1\u6210\u4E2D\u6587\uFF09"),o.default.createElement("option",{value:"en"},"English\uFF08\u4E2D\u6587\u81EA\u52A8\u8BD1\u6210\u82F1\u6587\uFF09"))),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Q,onChange:l=>{let p=l.target.checked;H(p),Kt({autoAfterTranscribe:p})}}),o.default.createElement("span",null,"\u5916\u8BED\u64AD\u5BA2\u8F6C\u5199\u5B8C\u81EA\u52A8\u7FFB\u8BD1\uFF08\u4E2D\u6587\u64AD\u5BA2\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4E0D\u7528\u518D\u624B\u52A8\u70B9\u7FFB\u8BD1\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ie,onChange:l=>{let p=l.target.checked;ye(p),Ba({autoShowTranslation:p},"\u5DF2\u81EA\u52A8\u4FDD\u5B58")}}),o.default.createElement("span",null,"\u6253\u5F00\u5DF2\u6709\u8BD1\u6587\u7684\u5355\u96C6\u65F6\u9ED8\u8BA4\u5C55\u793A\u53CC\u8BED\u5B57\u5E55")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Fe,onChange:l=>{let p=l.target.checked;ve(p),oo({realtime:p})}}),o.default.createElement("span",null,"\u8FB9\u64AD\u8FB9\u51FA\u5B57\u5E55\uFF08\u4E91\u7AEF\u8F6C\u5199\u6A21\u5F0F\u4E0B\uFF0C\u64AD\u653E\u65F6\u6309\u8FDB\u5EA6\u6EDA\u52A8\u8BC6\u522B\uFF09")))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B9E\u65F6\u5B57\u5E55\uFF08\u542C\u7535\u8111\u58F0\u97F3\uFF09"),o.default.createElement("p",{className:"settings-hint"},Pe?"macOS 14.2+ \u76F4\u63A5\u76D1\u542C\u7CFB\u7EDF\u58F0\u97F3\uFF0C\u65E0\u9700\u865A\u62DF\u58F0\u5361\u3002\u5B57\u5E55\u6846\u53EF\u76F4\u63A5\u62D6\u8FB9\u7F18\u6216\u53F3\u4E0B\u89D2\u6539\u5927\u5C0F\uFF08\u53CC\u51FB\u53F3\u4E0B\u89D2\u6062\u590D\u81EA\u52A8\u9AD8\u5EA6\uFF09\uFF0C\u60AC\u505C\u70B9 \u2699 \u53EF\u968F\u65F6\u5207\u663E\u793A\u5185\u5BB9\u3002":"\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891\u3001\u76F4\u64AD\u6216\u4F1A\u8BAE\uFF0C\u9700\u8981\u914D\u5408\u865A\u62DF\u58F0\u5361\uFF08\u53EF\u5728\u4E0B\u65B9\u9AD8\u7EA7\u8BBE\u7F6E\u4E2D\u9009\u8BBE\u5907\uFF09\u3002"),o.default.createElement("div",{className:"preset-summary",style:{marginBottom:12,alignItems:"center"}},o.default.createElement("span",null,"\u91C7\u96C6\uFF1A",Pe?"\u7CFB\u7EDF\u97F3\u9891\u76F4\u91C7\uFF08\u5DF2\u652F\u6301\uFF09":"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u77AC\u65F6\u6EDA\u5B57\u8349\u7A3F\uFF1A",ne?"\u5DF2\u542F\u7528\uFF08\u672C\u5730 SenseVoice\uFF09":"\u672A\u5B89\u88C5 SenseVoice\uFF0C\u4F7F\u7528\u4E91\u7AEF\u76F4\u51FA"),Pe?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>_e(`${q}/live/open-privacy`,"POST",{}).catch(()=>{}),title:"\u524D\u5F80 macOS \u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u5F55\u5C4F\u4E0E\u7CFB\u7EDF\u5F55\u97F3"},"\u6253\u5F00\u7CFB\u7EDF\u5F55\u97F3\u6743\u9650\u8BBE\u7F6E"):null),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u663E\u793A\u5185\u5BB9"),o.default.createElement("select",{value:Ge,onChange:l=>{let p=l.target.value;lt(p),dt({displayMode:p},"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F\u5DF2\u66F4\u65B0")}},o.default.createElement("option",{value:"bilingual"},"\u539F\u6587 + \u8BD1\u6587\uFF08\u53CC\u8BED\uFF09"),o.default.createElement("option",{value:"original"},"\u4EC5\u663E\u793A\u539F\u6587\uFF08\u66F4\u5FEB\uFF0C\u4E0D\u8C03\u7528\u7FFB\u8BD1\uFF09"),o.default.createElement("option",{value:"translation"},"\u4EC5\u663E\u793A\u8BD1\u6587\uFF08\u65E0\u8BD1\u6587\u65F6\u5E73\u6ED1\u663E\u793A\u539F\u6587\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E95\u677F\u4E0D\u900F\u660E\u5EA6"),o.default.createElement("input",{type:"range",min:"15",max:"100",step:"1",value:Math.round(je*100),onChange:l=>mo({opacity:Number(l.target.value)/100})}),o.default.createElement("span",{className:"settings-status"},Math.round(je*100),"%")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u539F\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:K,onChange:l=>mo({fontSize:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},K,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u8BD1\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"10",max:"42",step:"1",value:rr,onChange:l=>mo({translationFontSize:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},rr,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7A97\u53E3\u5BBD\u5EA6"),o.default.createElement("input",{type:"range",min:"380",max:"1200",step:"10",value:To,onChange:l=>mo({width:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},To,"px")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:J,onChange:l=>{let p=l.target.checked;Ne(p),dt({saveOnStop:p})}}),o.default.createElement("span",null,"\u505C\u6B62\u5B9E\u65F6\u5B57\u5E55\u65F6\u81EA\u52A8\u4FDD\u5B58\u8BB0\u5F55\uFF08\u53EF\u5728\u64AD\u5BA2\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u56DE\u770B\u4E0E\u5BFC\u51FA\uFF09")))),o.default.createElement("section",{className:`settings-card collapsible ${jt?"is-open":""}`},o.default.createElement("button",{type:"button",className:"card-head",onClick:nt,"aria-expanded":jt,title:jt?"\u6536\u8D77\u9AD8\u7EA7\u8BBE\u7F6E":"\u5C55\u5F00\u9AD8\u7EA7\u8BBE\u7F6E"},o.default.createElement("h2",null,"\u9AD8\u7EA7\u8BBE\u7F6E"),o.default.createElement("span",{className:"card-badge"},"\u6A21\u578B \xB7 \u7F51\u5173 \xB7 \u70ED\u8BCD \xB7 \u8BBE\u5907 \xB7 \u8BCA\u65AD"),o.default.createElement("span",{className:"card-caret","aria-hidden":"true"},"\u25BE")),jt?o.default.createElement("div",{className:"advanced-body"},o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u7FFB\u8BD1\u5F15\u64CE\u4E0E\u81EA\u5B9A\u4E49\u7F51\u5173"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u5F15\u64CE"),o.default.createElement("select",{value:f,onChange:l=>Kt({provider:l.target.value})},o.default.createElement("option",{value:"dsh"},"DSH \u5F53\u524D\u6A21\u578B"),o.default.createElement("option",{value:"local"},"\u672C\u5730\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("option",{value:"api"},"\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9 API"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"API \u5730\u5740"),o.default.createElement("input",{value:De,onChange:l=>Ue(l.target.value),onBlur:()=>Fo(De,te),placeholder:"https://api.deepseek.com",spellCheck:!1})),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u5BF9\u8BDD\u6A21\u578B"),Ee||!re.length?o.default.createElement("input",{value:te,onChange:l=>be(l.target.value),onBlur:()=>Fo(De,te),placeholder:"deepseek-chat",spellCheck:!1}):o.default.createElement("select",{value:(re.includes(te),te),onChange:l=>{let p=l.target.value;be(p),Fo(De,p)}},!re.includes(te)&&te?o.default.createElement("option",{value:te},te,"\uFF08\u5F53\u524D\u5DF2\u4FDD\u5B58\uFF09"):null,re.map(l=>o.default.createElement("option",{key:l,value:l},l))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:ua,disabled:Ae},Ae?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u5217\u8868"),re.length?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>St(l=>!l)},Ee?"\u9009\u5217\u8868":"\u624B\u586B"):null),He?o.default.createElement("p",{className:"settings-status"},He):null,o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u81EA\u5B9A\u4E49 API Key"),o.default.createElement("input",{type:"password",value:L,onChange:l=>U(l.target.value),onBlur:kt,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),kt())},placeholder:ro?`\u5DF2\u4FDD\u5B58 ${Se?.apiKeyMasked||"sk-****"}\uFF08\u53EF\u9009\uFF0C\u4EC5\u81EA\u5B9A\u4E49\u7F51\u5173\u7528\uFF09`:"sk-...\uFF08\u53EF\u9009\uFF0C\u4EC5\u4E0D\u4F7F\u7528 DSH \u901A\u9053\u65F6\u586B\u5199\uFF09",spellCheck:!1}),L.trim()?o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:Vt==="key",onClick:kt},Vt==="key"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"):o.default.createElement("span",{className:"settings-status"},ro?"\u5DF2\u914D\u7F6E":"\u672A\u586B\u5199")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u8F6C\u5199\u7EC6\u8282"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E13\u6709\u70ED\u8BCD"),o.default.createElement("input",{value:nr,onChange:l=>ot(l.target.value),onBlur:ur,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),ur())},placeholder:"\u7A7A\u683C\u5206\u9694\uFF0C\u4F8B\u5982\uFF1ADeepSeek \u64AD\u5BA2 \u7845\u8C37"})),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u5206\u5757\uFF08\u5206\uFF09"),o.default.createElement("input",{type:"number",min:"1",max:"60",value:na,onChange:l=>V(l.target.value),onBlur:()=>oo({chunkMinutes:Math.min(60,Math.max(1,Number(na)||15))})}),o.default.createElement("span",{className:"settings-status"},"\u4EC5\u672C\u5730\u6A21\u578B\u751F\u6548")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Rt,onChange:l=>{let p=l.target.checked;We(p),oo({diarize:p})}}),o.default.createElement("span",null,"\u81EA\u52A8\u8BC6\u522B\u8BF4\u8BDD\u4EBA\uFF08MOSS \u81EA\u5E26\uFF1B\u5176\u5B83\u5F15\u64CE\u9700\u672C\u5730\u58F0\u7EB9\u6A21\u578B\uFF09")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u672C\u5730\u6A21\u578B\u4E0E\u5B58\u50A8\u4F4D\u7F6E"),Ie?.modelProblem?o.default.createElement("p",{className:"settings-stale"},Ie.modelProblem):null,o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u8F6C\u5199\u6A21\u578B"),o.default.createElement("select",{value:Ma,onChange:l=>{let p=l.target.value;ia(p),ca({asrModel:p})}},Ua.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":l.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09")))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u7FFB\u8BD1\u6A21\u578B"),o.default.createElement("select",{value:la,onChange:l=>{let p=l.target.value;Ye(p),ca({translateModel:p})}},Ha.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":l.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09"))))),Le?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"model-path",style:{marginTop:10}},o.default.createElement("code",{className:"model-path-text",title:Le.dir},Le.dir),o.default.createElement("span",{className:"model-path-size"},sl(Le)," \xB7 \u5171 ",io(Le.totalBytes))),o.default.createElement("p",{className:"settings-hint"},rl(Le)),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u66F4\u6539\u5B58\u653E\u4F4D\u7F6E"),o.default.createElement("input",{value:Io,onChange:l=>xt(l.target.value),placeholder:"~/Models/podwave",spellCheck:!1}),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:Tt||Io.trim()===Le.dir,onClick:()=>Jt(Io,!0)},Tt?"\u8FC1\u79FB\u4E2D\u2026":"\u8FC1\u79FB"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>_e(`${q}/models/open`,"POST",{}).catch(()=>{})},"\u6253\u5F00\u6A21\u578B\u6587\u4EF6\u5939"),Le.projectDir&&Le.dir!==Le.projectDir?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:Tt,onClick:()=>Jt(Le.projectDir,!0)},nl(Le)):null,Le.custom?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:Tt,onClick:()=>Jt("",!0)},"\u6062\u590D\u9ED8\u8BA4\u4F4D\u7F6E"):null),wt.length?o.default.createElement("ul",{className:"model-list"},wt.map(l=>o.default.createElement("li",{key:l.name,className:"model-row"},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},l.name),o.default.createElement("span",{className:"model-meta"},l.kindLabel," \xB7 ",io(l.bytes),l.inUse?" \xB7 \u4F7F\u7528\u4E2D":"",l.ready?"":" \xB7 \u672A\u5C31\u7EEA")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:l.inUse||Vt===`model:${l.name}`,onClick:()=>ho(l.name)},Vt===`model:${l.name}`?"\u5220\u9664\u4E2D\u2026":"\u5220\u9664")))):null):null,o.default.createElement("div",{className:"model-row",style:{marginTop:12,borderTop:"1px solid var(--line-soft)",paddingTop:12}},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},"\u5C0F\u5B87\u5B99\u79BB\u7EBF\u97F3\u9891\u7F13\u5B58"),o.default.createElement("span",{className:"model-meta"},"\u5171 ",Ze.files," \u4E2A\u97F3\u9891 \xB7 ",io(Ze.bytes),"\uFF08\u6E05\u7406\u540E\u4E0D\u5F71\u54CD\u5DF2\u751F\u6210\u7684\u5B57\u5E55\u4E0E\u8BD1\u6587\uFF09")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:!Ze.bytes||Pa,onClick:async()=>{se(!0),oe("");try{let l=await fetch(`${q}/xyz/cache`,{method:"DELETE"}),p=await l.json().catch(()=>({}));if(!l.ok)throw new Error(p.error||"\u6E05\u7406\u5931\u8D25");Ea({files:Number(p.files)||0,bytes:Number(p.bytes)||0}),me(`\u5DF2\u6E05\u7406 ${p.removedFiles||0} \u4E2A\u7F13\u5B58\u97F3\u9891\uFF0C\u91CA\u653E ${io(p.freedBytes||0)}`)}catch(l){oe(l.message)}finally{se(!1)}}},Pa?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u97F3\u9891\u7F13\u5B58"))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5B9E\u65F6\u5B57\u5E55\u97F3\u9891\u6E90"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u91C7\u96C6\u65B9\u5F0F"),o.default.createElement("select",{value:Ve,onChange:l=>{let p=l.target.value;st(p),dt({source:p})}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\uFF08\u4F18\u5148\u7CFB\u7EDF\u97F3\u9891\uFF09"),o.default.createElement("option",{value:"tap"},"\u4EC5\u7CFB\u7EDF\u97F3\u9891\uFF08macOS 14.2+\uFF09"),o.default.createElement("option",{value:"browser"},"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE\uFF08BlackHole / VB-Cable\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u865A\u62DF\u58F0\u5361\u8BBE\u5907"),o.default.createElement("select",{value:Xe,onChange:l=>{let p=l.target.value,N=ce.find(de=>de.deviceId===p)?.label||"";R(p),dt({deviceId:p,deviceLabel:N})}},o.default.createElement("option",{value:""},"\u81EA\u52A8\u9009\u62E9\uFF08\u4F18\u5148\u865A\u62DF\u58F0\u5361\uFF09"),ce.map((l,p)=>o.default.createElement("option",{key:l.deviceId||p,value:l.deviceId},l.label||`\u97F3\u9891\u8F93\u5165 ${p+1}`))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:gr},"\u68C0\u6D4B\u8BBE\u5907")),bt?o.default.createElement("p",{className:"settings-status"},bt):null)),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u73AF\u5883\u68C0\u67E5\u4E0E\u4F9D\u8D56\u5B89\u88C5"),ae?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"setup-platform"},ae.platform?.osLabel," \xB7 ",ae.platform?.arch," \xB7 ",ae.platform?.memoryGB,"GB \u5185\u5B58 \xB7 ",ae.platform?.gpu," \xB7 \u63A8\u8350\uFF1A",ae.engine?.label),o.default.createElement("ul",{className:"setup-components"},(ae.components||[]).map(l=>o.default.createElement("li",{key:l.id,className:l.ready?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},l.label),o.default.createElement("span",{className:"setup-component-detail"},l.detail),!l.ready&&l.bytes?o.default.createElement("span",{className:"setup-component-size"},io(l.bytes)):null))),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E0B\u8F7D\u7EBF\u8DEF"),o.default.createElement("select",{value:eo,onChange:l=>cr(l.target.value)},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u6D4B\u901F"),o.default.createElement("option",{value:"intl"},"\u56FD\u9645\uFF08Hugging Face / GitHub\uFF09"),o.default.createElement("option",{value:"cn"},"\u56FD\u5185\u955C\u50CF\uFF08hf-mirror / ModelScope\uFF09")))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn",disabled:wo,onClick:()=>Fa("local")},wo?"\u5B89\u88C5\u4E2D\u2026":"\u5B89\u88C5/\u8865\u9F50\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:pr,onClick:ja},pr?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u5B89\u88C5"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:qt},"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F")),da?o.default.createElement("ul",{className:"setup-components",style:{marginTop:10}},da.checks.map(l=>o.default.createElement("li",{key:l.id,className:l.ok?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},l.label),o.default.createElement("span",{className:"setup-component-detail"},l.detail)))):null):o.default.createElement("p",{className:"settings-empty"},"\u6B63\u5728\u626B\u63CF\u672C\u673A\u73AF\u5883\u2026")),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5BFC\u5165\u7B56\u7565\u4E0E\u5B57\u5E55\u8BB0\u5F55"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:yt.mode==="copy",onChange:()=>ga("copy")}),o.default.createElement("span",null,"\u62D6\u5165\u97F3\u9891\u65F6\u590D\u5236\u5230 ~/.podwave/imports/\uFF08\u5220\u6E90\u6587\u4EF6\u4E5F\u4E0D\u5F71\u54CD\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:yt.mode==="reference",onChange:()=>ga("reference")}),o.default.createElement("span",null,"\u539F\u5730\u5F15\u7528\uFF08\u4E0D\u590D\u5236\u6587\u4EF6\uFF09"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:va,disabled:Vt==="imports"||!yt.orphans},yt.orphans?`\u6E05\u7406 ${yt.orphans} \u4E2A\u5BFC\u5165\u526F\u672C\uFF08${(yt.orphanBytes/1048576).toFixed(1)} MB\uFF09`:"\u65E0\u672A\u5F15\u7528\u526F\u672C"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>_e(`${q}/history/open`,"POST",{}).catch(()=>{}),disabled:!Ta},"\u6253\u5F00\u5B57\u5E55\u6587\u4EF6\u5939\uFF08",Ht.length," \u96C6 \xB7 ",io(ir),"\uFF09"),po>0?o.default.createElement("span",{className:"settings-status"},"\u542B ",po," \u6761\u5B9E\u65F6\u5B57\u5E55"):null),Ht.length>0?o.default.createElement("ul",{className:"history-list",style:{marginTop:10}},Ht.slice(0,8).map(l=>o.default.createElement("li",{key:l.id,className:"history-row"},o.default.createElement("div",{className:"history-main"},o.default.createElement("span",{className:"history-title"},l.title),o.default.createElement("span",{className:"history-meta"},l.duration?`${ol(l.duration)} \xB7 `:"",l.lines," \u884C",l.translations?.length?` \xB7 \u5DF2\u8BD1 ${l.translations.join("/")}`:"")),o.default.createElement("span",{className:"history-date"},al(l.completedAt))))):null),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u754C\u9762\u4E0E\u7248\u672C"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:sr.showSidebarPanel,onChange:l=>{let p=l.target.checked;Ut({showSidebarPanel:p}),Ba({showSidebarPanel:p},"\u754C\u9762\u8BBE\u7F6E\u5DF2\u66F4\u65B0")}}),o.default.createElement("span",null,"\u5728 DSH \u4FA7\u8FB9\u680F\u663E\u793A\u300C\u64AD\u5BA2\u300D\u5165\u53E3"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:_a,disabled:Ia},Ia?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u66F4\u65B0"),o.default.createElement("span",{className:"settings-status"},"\u5F53\u524D v",go?.current||ar,go?.updateAvailable&&go?.latest?` \xB7 \u65B0\u7248\u672C v${go.latest} \u53EF\u7528`:go?.latest?" \xB7 \u5DF2\u662F\u6700\u65B0":"")))):null)))}function Ws({size:n=16}){return Qt.default.createElement("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true"},Qt.default.createElement("rect",{x:"1.5",y:"6",width:"1.8",height:"4",rx:"0.9",fill:"currentColor",opacity:"0.5"}),Qt.default.createElement("rect",{x:"4.4",y:"3.6",width:"1.8",height:"8.8",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Qt.default.createElement("rect",{x:"7.3",y:"1.6",width:"1.8",height:"12.8",rx:"0.9",fill:"currentColor"}),Qt.default.createElement("rect",{x:"10.2",y:"4.4",width:"1.8",height:"7.2",rx:"0.9",fill:"currentColor",opacity:"0.75"}),Qt.default.createElement("rect",{x:"13.1",y:"6.6",width:"1.8",height:"2.8",rx:"0.9",fill:"currentColor",opacity:"0.5"}))}function il(){let n=Ps();return Qt.default.createElement("div",{className:"podwave-root","data-pw-theme":n},Qt.default.createElement("style",null,Ar),Qt.default.createElement(hn,null))}function ll(n){n.slots.inject("main",()=>n.slots.register({name:"main",key:"podwave"},il)),n.slots.inject("settings.section",()=>n.slots.register({name:"settings.section",id:"podwave",order:40,label:()=>"\u64AD\u5BA2"},bn));let i=null,s=!0,d=!1,u=!1,g="podwave-hide-nav",v=f=>{if(typeof document>"u")return;let C=document.getElementById(g);f&&!C?(C=document.createElement("style"),C.id=g,C.textContent='button[aria-label="\u64AD\u5BA2"]{display:none!important}',document.head.appendChild(C)):!f&&C&&C.remove()};n.slots.inject("sidebar.panellist",()=>{if(d=!0,!(!s||i))return i=n.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},Ws),u=!0,()=>{i=null,u=!1}});let $=f=>{if(v(!f),s=f,f&&d&&!i)i=n.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"\u64AD\u5BA2"},Ws),u=!0;else if(!f&&i){let C=i;i=null;try{typeof C?.dispose=="function"?C.dispose():typeof C=="function"?C():typeof C?.dispose>"u"&&typeof C?.unregister=="function"&&C.unregister()}catch{}}};fetch("/podwave/api/ui-settings").then(f=>f.ok?f.json():null).then(f=>$(f?.showSidebarPanel!==!1)).catch(()=>$(!0)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("podwave:ui-settings",f=>{$(f?.detail?.showSidebarPanel!==!1)})}var dl=["slots"];

return module.exports}})
