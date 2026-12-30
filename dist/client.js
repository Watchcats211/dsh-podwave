window.__ModuleLoader__.load({id:"dsh-podwave",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var _i=Object.create;var Ia=Object.defineProperty;var Ui=Object.getOwnPropertyDescriptor;var Hi=Object.getOwnPropertyNames;var Vi=Object.getPrototypeOf,Wi=Object.prototype.hasOwnProperty;var qi=(n,i)=>{for(var s in i)Ia(n,s,{get:i[s],enumerable:!0})},Ns=(n,i,s,p)=>{if(i&&typeof i=="object"||typeof i=="function")for(let u of Hi(i))!Wi.call(n,u)&&u!==s&&Ia(n,u,{get:()=>i[u],enumerable:!(p=Ui(i,u))||p.enumerable});return n};var ct=(n,i,s)=>(s=n!=null?_i(Vi(n)):{},Ns(i||!n||!n.__esModule?Ia(s,"default",{value:n,enumerable:!0}):s,n)),Ki=n=>Ns(Ia({},"__esModule",{value:!0}),n);var kl={};qi(kl,{apply:()=>xl,inject:()=>yl});module.exports=Ki(kl);var gt=ct(require("react"),1);var Aa=`/* Podwave \xB7 Direction 1: \u58F0\u97F3\u5DE5\u4F5C\u53F0\uFF08Studio Deck\uFF09\u5168\u91CF\u8BBE\u8BA1\u7CFB\u7EDF */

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
  padding: 12px 20px 36px;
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
  gap: 6px 12px;
  padding: 7px 12px;
  margin-bottom: 10px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 7px;
  box-shadow: var(--bevel);
}

.podwave-root .topbar.is-detail {
  flex-wrap: nowrap;
  padding: 6px 12px;
  margin-bottom: 10px;
}

.podwave-root .topbar-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 0 1 auto;
  min-width: 0;
  max-width: 100%;
}

.podwave-root .topbar-detail-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}

.podwave-root .topbar h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.podwave-root .subline {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--dim);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.podwave-root .topbar-sep {
  color: var(--line-strong);
  font-size: 12px;
  flex-shrink: 0;
}

.podwave-root .topbar.is-detail .back-link {
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  padding: 3px 6px;
  margin-left: -6px;
  border-radius: 5px;
}

.podwave-root .topbar.is-detail .back-link:hover {
  background: var(--surface-2);
}

.podwave-root .topbar.is-detail .detail-count {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--dim);
}

.podwave-root .tools {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 auto;
  justify-content: flex-end;
  min-width: 0;
  flex-wrap: wrap;
}

.podwave-root .tools.is-detail {
  flex: 0 0 auto;
  flex-wrap: nowrap;
}

.podwave-root .tools-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}

.podwave-root .tools-query {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: 0 1 250px;
  min-width: 180px;
  flex-wrap: nowrap;
}

.podwave-root .search {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 29px;
  padding: 0 8px;
  flex: 1 1 115px;
  min-width: 92px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg);
  color: var(--dim);
}

.podwave-root .search:focus-within { border-color: var(--accent); }

.podwave-root .search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--text);
  font-size: 12.5px;
}

.podwave-root .search input::placeholder { color: var(--dim); }

.podwave-root .sort {
  height: 29px;
  padding: 0 7px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  font-size: 12.5px;
  cursor: pointer;
  flex-shrink: 0;
}

.podwave-root .topbar .tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 29px;
  padding: 0 9px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--bevel);
  color: var(--text);
  font-size: 12.5px;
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
  margin-bottom: 12px;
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
  gap: 6px 10px;
  margin: 0 0 10px;
}

.podwave-root .filter-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0; }

.podwave-root .chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: 5px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  font-size: 12.5px;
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
  font-size: 12px;
  color: var(--dim);
}

.podwave-root .group-select {
  height: 28px;
  padding: 0 8px;
  border: 1px solid var(--line-strong);
  border-radius: 5px;
  background: var(--surface);
  color: var(--text);
  font-size: 12px;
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

.podwave-root .continue { margin-bottom: 14px; }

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
  gap: 6px 10px;
  padding: 6px 10px;
  margin-bottom: 8px;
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
  height: 28px;
  padding: 0 10px;
  font-size: 12px;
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
  height: clamp(360px, calc(100vh - 210px), 760px);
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
  .podwave-root .main { padding: 10px 14px 32px; }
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
  .podwave-root .tools-query { flex: 1 1 180px; }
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
  .podwave-root .main { padding: 10px 14px 32px; }
  .podwave-root .suggest-grid { grid-template-columns: 1fr; }
}

@media (max-width: 760px) {
  .podwave-root .shell { grid-template-columns: 1fr; }
  .podwave-root .sidebar { display: none; }
  .podwave-root .tools-query { flex: 1 1 180px; }
  .podwave-root .list-head, .podwave-root .row { grid-template-columns: 28px minmax(0, 1fr) 76px 22px; }
  .podwave-root .row-progress, .podwave-root .list-head .col-progress { display: none; }
  .podwave-root .player-right .sleep-wrap,
  .podwave-root .player-right .volume { display: none; }
}
`;var t=ct(require("react"),1);var A=ct(require("react"),1);function Q({name:n,size:i=18}){let s={width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"};switch(n){case"play":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M8 5.5c0-.8.9-1.3 1.6-.9l9 5.9c.6.4.6 1.4 0 1.8l-9 5.9c-.7.4-1.6-.1-1.6-.9V5.5Z"}));case"pause":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("rect",{x:"7",y:"5",width:"3.4",height:"14",rx:"1"}),A.default.createElement("rect",{x:"13.6",y:"5",width:"3.4",height:"14",rx:"1"}));case"prev":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M7 5.5a1 1 0 0 1 2 0v13a1 1 0 0 1-2 0v-13Z"}),A.default.createElement("path",{d:"M18.4 6c.6-.4 1.6.1 1.6.9v10.2c0 .8-1 1.3-1.6.9l-7.6-5.1a1.1 1.1 0 0 1 0-1.8L18.4 6Z"}));case"next":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("path",{d:"M17 5.5a1 1 0 0 0-2 0v13a1 1 0 0 0 2 0v-13Z"}),A.default.createElement("path",{d:"M5.6 6c-.6-.4-1.6.1-1.6.9v10.2c0 .8 1 1.3 1.6.9l7.6-5.1a1.1 1.1 0 0 0 0-1.8L5.6 6Z"}));case"plus":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M12 5v14M5 12h14"}));case"search":return A.default.createElement("svg",{...s},A.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"6"}),A.default.createElement("path",{d:"m15 15 4 4"}));case"folder":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}));case"volume":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),A.default.createElement("path",{d:"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"}));case"mute":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),A.default.createElement("path",{d:"m16 9.5 5 5M21 9.5l-5 5"}));case"tasks":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h12M8 18h12"}));case"check":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"m5 12.5 4.5 4.5L19 7"}));case"wave":return A.default.createElement("svg",{...s,fill:"currentColor",stroke:"none"},A.default.createElement("rect",{x:"4",y:"10",width:"2",height:"4",rx:"1"}),A.default.createElement("rect",{x:"8",y:"7",width:"2",height:"10",rx:"1"}),A.default.createElement("rect",{x:"12",y:"4",width:"2",height:"16",rx:"1"}),A.default.createElement("rect",{x:"16",y:"8",width:"2",height:"8",rx:"1"}),A.default.createElement("rect",{x:"20",y:"11",width:"2",height:"2",rx:"1"}));case"chevron-left":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"m14.5 6-6 6 6 6"}));case"chevron-right":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"m9.5 6 6 6-6 6"}));case"close":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));case"sun":return A.default.createElement("svg",{...s},A.default.createElement("circle",{cx:"12",cy:"12",r:"4"}),A.default.createElement("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"}));case"moon":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"}));case"monitor":return A.default.createElement("svg",{...s},A.default.createElement("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),A.default.createElement("path",{d:"M8 20h8M12 16v4"}));case"folder-plus":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}),A.default.createElement("path",{d:"M12 10.5v4.5M9.75 12.75h4.5"}));case"refresh":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M20 11a8 8 0 0 0-14.5-4.5M4 4v3.5h3.5"}),A.default.createElement("path",{d:"M4 13a8 8 0 0 0 14.5 4.5M20 20v-3.5h-3.5"}));case"trash":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M4 7h16M9.5 4h5M10 11v6M14 11v6"}),A.default.createElement("path",{d:"M6.5 7l.8 11.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7"}));case"edit":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M12 20h9"}),A.default.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"}));case"tag":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M20.59 13.41 13.42 20.58a2.12 2.12 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"}),A.default.createElement("circle",{cx:"7.5",cy:"7.5",r:"1.2",fill:"currentColor",stroke:"none"}));case"workspace":return A.default.createElement("svg",{...s},A.default.createElement("rect",{x:"3.5",y:"4",width:"7",height:"7",rx:"1.5"}),A.default.createElement("rect",{x:"13.5",y:"4",width:"7",height:"7",rx:"1.5"}),A.default.createElement("rect",{x:"3.5",y:"13.5",width:"7",height:"6.5",rx:"1.5"}),A.default.createElement("rect",{x:"13.5",y:"13.5",width:"7",height:"6.5",rx:"1.5"}));case"translate":return A.default.createElement("svg",{...s},A.default.createElement("path",{d:"M5 8h10M10 5v3M7 8c0 4 2.5 7 6 8.5M12.5 8c-.8 3-3 5.8-6.5 7.5"}),A.default.createElement("path",{d:"M14 19l3.2-8 3.2 8M15.1 16.5h4.2"}));default:return null}}var nn=ct(require("react"),1);function at(n){if(!Number.isFinite(n)||n<0)return"0:00";let i=Math.floor(n),s=Math.floor(i/3600),p=Math.floor(i%3600/60),u=i%60;return s>0?`${s}:${String(p).padStart(2,"0")}:${String(u).padStart(2,"0")}`:`${p}:${String(u).padStart(2,"0")}`}function ra(n){if(!n)return"\u2014";let i=Math.floor(n/3600),s=Math.round(n%3600/60);return i>0?`${i} \u5C0F\u65F6 ${s} \u5206`:`${Math.max(1,s)} \u5206\u949F`}function Mr(n){if(!n)return"";let i=new Date(n),s=Date.now()-n;return s<60*1e3?"\u521A\u521A":s<3600*1e3?`${Math.floor(s/6e4)} \u5206\u949F\u524D`:s<1440*60*1e3?`${Math.floor(s/36e5)} \u5C0F\u65F6\u524D`:s<10080*60*1e3?`${Math.floor(s/864e5)} \u5929\u524D`:`${i.getMonth()+1} \u6708 ${i.getDate()} \u65E5`}function $s(n){let s=String(n||"").trim().match(/[A-Za-z\u3400-\u9fff]/);return s?s[0].toUpperCase():"\u266B"}function or(n){let i=String(n).split("/").filter(Boolean);return i.length<=2?`/${i.join("/")}`:`${i.slice(-2).join("/")}`}var Xi="/podwave/api";function Tr({item:n,size:i=44,className:s=""}){let p={width:i,height:i};if(n&&n.hasCover){let u=n.coverAt?`?v=${n.coverAt}`:"";return nn.default.createElement("img",{className:`cover ${s}`,style:p,src:`${Xi}/episodes/${n.id}/cover${u}`,alt:"",loading:"lazy",draggable:!1})}return nn.default.createElement("div",{className:`cover cover-fallback ${s}`,style:p,"aria-hidden":!0},$s(n&&n.title))}var P=ct(require("react"),1);var Cs="/podwave/api";async function Gi(n){let i=await fetch(n),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return s}async function Yi(n,i){let s=await fetch(n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i??{})}),p=await s.json().catch(()=>({}));if(!s.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return p}var Zi=n=>["~/Downloads","~/Desktop","~/Documents"].includes(String(n||"").replace(/\/+$/,""));function sn({folders:n=[],folderNames:i={},items:s=[],onSubmit:p,onPick:u,onRemoveFolder:g,onRescan:f,onDropFiles:N,onClose:v}){let $=(0,P.useRef)(null),E=(0,P.useRef)(null),z=(0,P.useRef)(v);z.current=v;let[w,C]=(0,P.useState)(""),[S,F]=(0,P.useState)(!1),[B,Y]=(0,P.useState)(!1),[ee,H]=(0,P.useState)(!1),[de,ye]=(0,P.useState)(""),[Oe,fe]=(0,P.useState)(!1),[tt,me]=(0,P.useState)(""),[Se,he]=(0,P.useState)([]),[Ee,_e]=(0,P.useState)([]),[re,be]=(0,P.useState)(!0),[L,U]=(0,P.useState)(null),[ae,ke]=(0,P.useState)(!1),Ie=(0,P.useMemo)(()=>{let x=new Map;for(let X of s)X?.root&&x.set(X.root,(x.get(X.root)||0)+1);return x},[s]),$e=(0,P.useCallback)(async()=>{be(!0);try{let x=await Gi(`${Cs}/folders/suggestions`);he(Array.isArray(x?.suggestions)?x.suggestions:[]),_e(Array.isArray(x?.folders)?x.folders:[])}catch{he([])}finally{be(!1)}},[]);(0,P.useEffect)(()=>{$e()},[$e,n.length,i]),(0,P.useEffect)(()=>{let x=$.current;if(!x)return;x.open||x.showModal?.();let X=()=>{x.returnValue="",z.current?.()};x.addEventListener("close",X);let Ne=null;if(!("closedBy"in HTMLDialogElement.prototype)){let Xe=Le=>{let j=x.getBoundingClientRect();return Le.clientX<j.left||Le.clientX>j.right||Le.clientY<j.top||Le.clientY>j.bottom},vt=!1,He=Le=>{vt=Xe(Le)},lt=Le=>{vt&&Xe(Le)&&x.close()};x.addEventListener("pointerdown",He),x.addEventListener("pointerup",lt),Ne=()=>{x.removeEventListener("pointerdown",He),x.removeEventListener("pointerup",lt)}}return()=>{x.removeEventListener("close",X),Ne?.(),x.open&&x.close()}},[]),(0,P.useEffect)(()=>{let x=w.trim();if(!x){U(null),ke(!1);return}let X=!1;ke(!0);let Ne=window.setTimeout(async()=>{try{let Xe=await Yi(`${Cs}/folders/preview`,{path:x});X||U(Xe)}catch(Xe){X||U({ok:!1,error:Xe.message})}finally{X||ke(!1)}},250);return()=>{X=!0,window.clearTimeout(Ne)}},[w]);let Ue=()=>{let x=$.current;x?.open?x.close():v?.()},Ke=async()=>{if(!B){Y(!0),me("");try{let x=await u();if(x?.canceled)return;if(x?.error)throw new Error(x.error);x?.path&&(await p(x.path),await $e())}catch(x){me(x.message)}finally{Y(!1)}}},Pe=async x=>{if(!de){me(""),ye(x.path);try{if(x.alreadyAdded)await g?.(x.path,{skipConfirm:!0});else{if(x.overlap)throw new Error(`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${x.overlap}`);await p(x.path)}await $e()}catch(X){me(X.message)}finally{ye("")}}},Pt=async x=>{x.preventDefault();let X=w.trim();if(!(!X||S)){F(!0),me("");try{await p(X),C(""),U(null),await $e()}catch(Ne){me(Ne.message)}finally{F(!1)}}},Je=async()=>{if(!(!f||ee)){H(!0);try{await f(),await $e()}catch(x){me(x.message)}finally{H(!1)}}},te=async x=>{if(x.preventDefault(),x.stopPropagation(),fe(!1),!!N)try{await N(x.dataTransfer),await $e()}catch(X){me(X.message)}},ue=Ee.length?Ee:n.map(x=>({path:x,displayPath:x,name:i[x]||or(x),count:Ie.get(x)||0}));return P.default.createElement("dialog",{ref:$,className:"folder-dialog",closedby:"any","aria-labelledby":"pw-folder-dialog-title"},P.default.createElement("div",{className:"dlg-head"},P.default.createElement("div",{className:"dlg-head-title"},P.default.createElement("span",{className:"dlg-head-dot","aria-hidden":"true"}),P.default.createElement("h1",{id:"pw-folder-dialog-title"},"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u64AD\u5BA2\u6587\u4EF6\u5939")),P.default.createElement("button",{type:"button",className:"dlg-close",onClick:Ue,"aria-label":"\u5173\u95ED\u5F39\u7A97",title:"\u5173\u95ED (Esc)"},P.default.createElement(Q,{name:"close",size:16}))),P.default.createElement("div",{className:"dlg-body"},P.default.createElement("div",{className:`drop-zone ${Oe?"is-over":""}`,onDragOver:x=>{[...x.dataTransfer?.types||[]].includes("Files")&&(x.preventDefault(),x.stopPropagation(),Oe||fe(!0))},onDragLeave:x=>{x.currentTarget.contains(x.relatedTarget)||fe(!1)},onDrop:te},P.default.createElement("div",{className:"drop-left"},P.default.createElement("div",{className:"drop-icon","aria-hidden":"true"},P.default.createElement(Q,{name:"folder-plus",size:22})),P.default.createElement("div",null,P.default.createElement("strong",null,Oe?"\u677E\u5F00\u4EE5\u6DFB\u52A0\u76EE\u5F55\u6216\u97F3\u9891":"\u4ECE\u7CFB\u7EDF\u9009\u62E9\u5668\u6D4F\u89C8\u6587\u4EF6\u5939"),P.default.createElement("span",null,"\u6216\u76F4\u63A5\u628A\u672C\u5730\u6587\u4EF6\u5939 / \u97F3\u9891\u62D6\u5230\u8FD9\u91CC\uFF0C\u81EA\u52A8\u76D1\u6D4B\u65B0\u589E\u5355\u96C6"))),P.default.createElement("button",{type:"button",className:"btn primary",onClick:Ke,disabled:B,autoFocus:!0},B?"\u6253\u5F00\u4E2D\u2026":"\u9009\u62E9\u6587\u4EF6\u5939")),P.default.createElement("div",null,P.default.createElement("div",{className:"dlg-sec-head"},P.default.createElement("span",{className:"dlg-sec-label"},"\u672C\u673A\u5E38\u7528\u76EE\u5F55\uFF08\u70B9\u51FB\u4E00\u952E\u6302\u8F7D / \u53D6\u6D88\uFF09"),re?P.default.createElement("span",{className:"dlg-sec-meta"},"\u63A2\u6D4B\u4E2D\u2026"):null),Se.length?P.default.createElement("div",{className:"suggest-grid"},Se.map(x=>{let Ne=de===x.path?"\u5904\u7406\u4E2D\u2026":x.alreadyAdded?`\u5DF2\u6302\u8F7D${x.audioCount?` \xB7 ${x.audioCount}${x.truncated?"+":""}`:""}`:x.overlap?"\u8DEF\u5F84\u91CD\u53E0":x.audioCount>0?`\u53D1\u73B0 ${x.audioCount}${x.truncated?"+":""} \u97F3\u9891`:"\u70B9\u51FB\u6302\u8F7D";return P.default.createElement("button",{key:x.path,type:"button",className:`suggest-item ${x.alreadyAdded?"is-added":""} ${x.overlap?"is-overlap":""}`,disabled:!!de||!!x.overlap,onClick:()=>Pe(x),title:x.overlap?`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${x.overlap}`:x.path},P.default.createElement("span",{className:"suggest-info"},P.default.createElement("span",{className:"suggest-name"},x.label),P.default.createElement("span",{className:"suggest-path"},x.displayPath)),P.default.createElement("span",{className:"suggest-badge"},Ne))})):re?null:P.default.createElement("p",{className:"dlg-muted"},"\u672A\u63A2\u6D4B\u5230\u5E38\u89C1\u672C\u5730\u76EE\u5F55\uFF0C\u8BF7\u4F7F\u7528\u4E0A\u65B9\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u6216\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u8DEF\u5F84\u3002")),ue.length>0?P.default.createElement("div",null,P.default.createElement("div",{className:"dlg-sec-head"},P.default.createElement("span",{className:"dlg-sec-label"},"\u5DF2\u6302\u8F7D\u76EE\u5F55\uFF08",ue.length,"\uFF09"),f?P.default.createElement("button",{type:"button",className:"dlg-rescan-btn",onClick:Je,disabled:ee},P.default.createElement(Q,{name:"refresh",size:13}),P.default.createElement("span",null,ee?"\u626B\u63CF\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF\u5168\u90E8")):null),P.default.createElement("ul",{className:"mounted-list"},ue.map(x=>P.default.createElement("li",{key:x.path,className:"mounted-row",title:x.path},P.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),P.default.createElement("span",{className:"mounted-info"},P.default.createElement("span",{className:"mounted-name"},x.name),P.default.createElement("span",{className:"mounted-path"},x.displayPath)),P.default.createElement("span",{className:"mounted-count"},x.count," \u96C6"),P.default.createElement("button",{type:"button",className:"mounted-del",onClick:async()=>{await g?.(x.path),await $e()},title:"\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8BE5\u6587\u4EF6\u5939\uFF08\u4E0D\u5220\u9664\u672C\u5730\u6587\u4EF6\uFF09"},"\u79FB\u9664"))))):null,P.default.createElement("form",{onSubmit:Pt},P.default.createElement("div",{className:"dlg-sec-head"},P.default.createElement("span",{className:"dlg-sec-label"},"\u624B\u52A8\u8DEF\u5F84\u6302\u8F7D\u4E0E\u5B9E\u65F6\u68C0\u6D4B")),P.default.createElement("div",{className:"path-row"},P.default.createElement("input",{ref:E,value:w,onChange:x=>{C(x.target.value),me("")},placeholder:"\u8F93\u5165\u6216\u7C98\u8D34\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4F8B\u5982 ~/Music/Podcasts",spellCheck:!1,"aria-label":"\u6587\u4EF6\u5939\u8DEF\u5F84"}),P.default.createElement("button",{type:"submit",className:"btn primary",disabled:S||!w.trim()||L&&L.ok===!1},S?"\u6302\u8F7D\u4E2D\u2026":"\u6302\u8F7D\u76EE\u5F55")),ae&&w.trim()?P.default.createElement("div",{className:"preview-strip is-pending"},"\u6B63\u5728\u68C0\u67E5\u76EE\u5F55\u8DEF\u5F84\u4E0E\u97F3\u9891\u6570\u91CF\u2026"):L&&w.trim()?L.ok?P.default.createElement("div",{className:"preview-strip is-ok"},P.default.createElement("span",null,L.alreadyAdded?`\u8BE5\u76EE\u5F55\u5DF2\u5728\u5A92\u4F53\u5E93\u4E2D\uFF1A${L.displayPath}\uFF08\u7EA6 ${L.audioCount}${L.truncated?"+":""} \u4E2A\u97F3\u9891\uFF09`:`\u76EE\u5F55\u6709\u6548\uFF1A\u68C0\u6D4B\u5230 ${L.audioCount}${L.truncated?"+":""} \u4E2A\u97F3\u9891\u6587\u4EF6\uFF0C\u53EF\u76F4\u63A5\u6302\u8F7D`),P.default.createElement("span",{className:"preview-code"},"READY")):P.default.createElement("div",{className:"preview-strip is-err"},P.default.createElement("span",null,L.error||"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u76EE\u5F55"),P.default.createElement("span",{className:"preview-code"},"ERR")):null,L?.ok&&Zi(L.displayPath)?P.default.createElement("p",{className:"dlg-muted",style:{marginTop:6}},"\u63D0\u793A\uFF1A\u6302\u8F7D\u300C\u4E0B\u8F7D / \u684C\u9762 / \u6587\u7A3F\u300D\u6839\u76EE\u5F55\u4F1A\u5728\u65E5\u5E38\u4FDD\u5B58\u6587\u4EF6\u65F6\u89E6\u53D1\u626B\u63CF\uFF0C\u66F4\u63A8\u8350\u4E13\u95E8\u5EFA\u4E00\u4E2A\u64AD\u5BA2\u5B50\u6587\u4EF6\u5939\u3002"):null),tt?P.default.createElement("div",{className:"dialog-error"},tt):null),P.default.createElement("div",{className:"dlg-foot"},P.default.createElement("span",null,"Podwave \u4EC5\u8BFB\u53D6\u97F3\u9891\u5143\u6570\u636E\uFF0C\u7EDD\u4E0D\u79FB\u52A8\u3001\u6539\u540D\u6216\u4E0A\u4F20\u539F\u59CB\u6587\u4EF6"),P.default.createElement("button",{type:"button",className:"btn ghost",onClick:Ue},"\u5B8C\u6210")))}var T=ct(require("react"),1);var Re=ct(require("react"),1);function So({trigger:n,title:i,align:s="end",placement:p="down",className:u="",buttonClassName:g="",disabled:f=!1,children:N}){let[v,$]=(0,Re.useState)(!1),E=(0,Re.useRef)(null);(0,Re.useEffect)(()=>{if(!v)return;let w=S=>{E.current?.contains(S.target)||$(!1)},C=S=>{S.key==="Escape"&&$(!1)};return document.addEventListener("pointerdown",w),document.addEventListener("keydown",C),()=>{document.removeEventListener("pointerdown",w),document.removeEventListener("keydown",C)}},[v]),(0,Re.useEffect)(()=>{f&&v&&$(!1)},[f,v]);let z=["pop-panel",s==="start"?"is-start":"",p==="up"?"is-up":""].filter(Boolean).join(" ");return Re.default.createElement("span",{className:`pop-wrap ${u}`,ref:E},Re.default.createElement("button",{type:"button",className:g||"pop-btn",onClick:()=>$(w=>!w),title:i,disabled:f,"aria-haspopup":"menu","aria-expanded":v},n),v?Re.default.createElement("span",{className:z,role:"menu"},N({close:()=>$(!1)})):null)}function kt({children:n,hint:i,checked:s=!1,danger:p=!1,disabled:u=!1,onSelect:g}){let f=["pop-item",s?"is-on":"",p?"is-danger":""].filter(Boolean).join(" ");return Re.default.createElement("button",{type:"button",className:f,role:s?"menuitemcheckbox":"menuitem","aria-checked":s||void 0,disabled:u,onClick:g},Re.default.createElement("span",null,n),i?Re.default.createElement("span",{className:"pop-hint"},i):null)}function ln({children:n,hint:i,href:s,onSelect:p}){return Re.default.createElement("a",{className:"pop-item",role:"menuitem",href:s,download:!0,onClick:p},Re.default.createElement("span",null,n),i?Re.default.createElement("span",{className:"pop-hint"},i):null)}var aa=ct(require("react"),1);function dn({value:n,onChange:i,compact:s=!1}){let p=Number.isFinite(Number(n))?Number(n):15;return aa.default.createElement("label",{className:`sub-size ${s?"compact":""}`,title:"\u8C03\u6574\u5B57\u5E55\u5B57\u53F7\uFF08\u9762\u677F\u548C\u60AC\u6D6E\u5B57\u5E55\u5171\u7528\uFF09"},aa.default.createElement("span",{className:"sub-size-label"},"\u5B57\u53F7"),aa.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:p,"aria-label":"\u5B57\u5E55\u5B57\u53F7",onChange:u=>i(Number(u.target.value))}),aa.default.createElement("span",{className:"sub-size-value"},p))}function zs(n,i=[]){if(n==null||n==="")return null;if(typeof n=="number"&&Number.isFinite(n)){let g=Math.max(0,Math.floor(n)),f=Array.isArray(i)?i[g]||i.find(v=>v&&v.id===g):null,N=f&&typeof f=="object"&&f.label?f.label:`\u8BF4\u8BDD\u4EBA ${g+1}`;return{index:g,label:N}}let s=String(n).trim();if(!s)return null;if(Array.isArray(i)){let g=i.findIndex(f=>f&&typeof f=="object"&&(String(f.id)===s||String(f.raw)===s));if(g>=0){let f=i[g];return{index:Number.isFinite(Number(f.id))?Number(f.id):g,label:f.label||`\u8BF4\u8BDD\u4EBA ${g+1}`}}}let p=/^S0*(\d+)$/i.exec(s);if(p){let g=Math.max(1,Number(p[1]));return{index:g-1,label:`\u8BF4\u8BDD\u4EBA ${g}`}}if(/^\d+$/.test(s)){let g=Number(s);return{index:g,label:`\u8BF4\u8BDD\u4EBA ${g+1}`}}let u=Array.isArray(i)?i.indexOf(s):-1;return{index:u>=0?u:Math.abs(s.charCodeAt(0))%5,label:s}}function Ss(n){let i=String(n||"");return i?i.replace(/<\s*br\s*\/?>/gi,`
`).replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi,`
`).replace(/<\s*li[^>]*>/gi,"\u2022 ").replace(/<[^>]+>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&quot;/gi,'"').replace(/&#39;|&#x27;/gi,"'").replace(/\n{3,}/g,`

`).trim():""}var Ms="/podwave/api",Qi=T.default.memo(function({line:i,index:s,isActive:p,isEditing:u,isLast:g,draft:f,target:N,speakers:v,editRef:$,onSeek:E,onDraftChange:z,onSaveLine:w,onCancelEdit:C,onSplitLine:S,onMergeLine:F,onEditLine:B,onRetranslateLine:Y}){let ee=zs(i.speaker,v);return T.default.createElement("div",{"data-seg":s,className:`seg-row ${p?"active":""} ${u?"is-editing":""}`,role:"button",tabIndex:0,title:`\u8DF3\u8F6C\u5230 ${at(i.start)}`,onClick:()=>E(i.start),onKeyDown:H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),E(i.start))}},T.default.createElement("span",{className:"seg-time"},at(i.start)),u?T.default.createElement("span",{className:"seg-edit",onClick:H=>H.stopPropagation()},T.default.createElement("textarea",{ref:$,value:f,rows:Math.min(4,Math.max(2,Math.ceil((f.length||1)/40))),onChange:H=>z(H.target.value),onKeyDown:H=>{H.key==="Enter"&&(H.metaKey||H.ctrlKey)&&w(i.id),H.key==="Escape"&&C()}}),T.default.createElement("span",{className:"seg-edit-actions"},T.default.createElement("button",{className:"seg-tool",onClick:()=>w(i.id)},"\u4FDD\u5B58"),T.default.createElement("button",{className:"seg-tool",onClick:()=>S(i.id,$.current?.selectionStart??Math.floor(f.length/2))},"\u62C6\u5206"),N&&Y?T.default.createElement("button",{className:"seg-tool",title:"\u53EA\u91CD\u7FFB\u8FD9\u4E00\u884C\u7684\u8BD1\u6587",onClick:()=>Y(i)},"\u91CD\u7FFB"):null,T.default.createElement("button",{className:"seg-tool",onClick:C},"\u53D6\u6D88"))):T.default.createElement(T.default.Fragment,null,ee?T.default.createElement("span",{className:`seg-speaker spk-${ee.index%5}`},ee.label):null,T.default.createElement("span",{className:"seg-text"},i.text,i.translations?.[N]?T.default.createElement("span",{className:"seg-trans"},i.translations[N]):null),T.default.createElement("span",{className:"seg-tools"},T.default.createElement("button",{className:"seg-tool",title:"\u7F16\u8F91\u8FD9\u4E00\u884C",onClick:H=>{H.stopPropagation(),B(i)}},"\u270E"),g?null:T.default.createElement("button",{className:"seg-tool",title:"\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76",onClick:H=>{H.stopPropagation(),F(i.id)}},"\u21E3"))))});function Oa({transcript:n,status:i,progress:s,stage:p,chunks:u,queued:g,elapsed:f,error:N,position:v,onSeek:$,onClose:E,onStart:z,onCancel:w,target:C,job:S,onChangeTarget:F,onTranslate:B,onRetranslate:Y=null,onRetranslateLine:ee=null,onOpenSettings:H,inline:de=!1,editingId:ye=null,draft:Oe="",onDraftChange:fe,onEditLine:tt,onSaveLine:me,onCancelEdit:Se,onSplitLine:he,onMergeLine:Ee,onValidate:_e,onResegment:re,issues:be=[],fontSize:L=15,onFontSize:U=null,width:ae=null,height:ke=null,onResize:Ie=null}){let $e=(0,T.useRef)(null),Ue=(0,T.useRef)(null),Ke=(0,T.useRef)(null),Pe=(0,T.useRef)(null),[Pt,Je]=(0,T.useState)(!1),te=n?.lines?.findIndex(j=>v>=j.start&&v<j.end)??-1;(0,T.useEffect)(()=>{if(te<0||!$e.current)return;$e.current.querySelector(`[data-seg="${te}"]`)?.scrollIntoView({block:"nearest"})},[te]);let ue=j=>{let ie=Pe.current;if(!ie)return null;let Ce=j.clientX-ie.startX,Fe=j.clientY-ie.startY,h=Math.max(320,window.innerWidth-60),q=Math.max(220,window.innerHeight-(de?160:140));return de?{width:null,height:Math.round(Math.min(q,Math.max(240,ie.height+Fe)))}:{width:Math.round(Math.min(h,Math.max(320,ie.width-Ce))),height:Math.round(Math.min(q,Math.max(200,ie.height-Fe)))}},x=j=>{if(j.button!==void 0&&j.button!==0)return;let ie=Ke.current;if(!ie||!Ie)return;j.preventDefault();let Ce=ie.getBoundingClientRect();Pe.current={startX:j.clientX,startY:j.clientY,width:Ce.width,height:Ce.height},j.currentTarget.setPointerCapture?.(j.pointerId)},X=j=>{if(!Pe.current)return;let ie=ue(j);ie&&Ie(ie.width,ie.height,!1)},Ne=j=>{if(!Pe.current)return;let ie=ue(j);Pe.current=null,j.currentTarget.releasePointerCapture?.(j.pointerId),ie&&Ie(ie.width,ie.height,!0)},Xe=i==="queued"||i==="running",vt=S?.status==="running"||S?.status==="queued",He=S?.missing??0,lt=vt?`\u7FFB\u8BD1\u4E2D${S?.progress?.total?` ${S.progress.done||0}/${S.progress.total}`:""}`:S?.status==="partial"?"\u7EED\u7FFB":S?.status==="error"?"\u91CD\u8BD5\u7FFB\u8BD1":"\u7FFB\u8BD1",Le=async()=>{let ie=(n?.lines||[]).map(Ce=>{let Fe=at(Ce.start),h=C?Ce.translations?.[C]:"";return h?`${Fe} ${Ce.text}
${" ".repeat(Fe.length+1)}${h}`:`${Fe} ${Ce.text}`}).join(`
`);try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(ie);else{let Ce=document.createElement("textarea");Ce.value=ie,Ce.style.position="fixed",Ce.style.opacity="0",document.body.appendChild(Ce),Ce.select(),document.execCommand("copy"),document.body.removeChild(Ce)}Je(!0),setTimeout(()=>Je(!1),1600)}catch{Je(!1)}};return T.default.createElement("section",{ref:Ke,className:`transcript-panel ${de?"inline":""} ${ke?"is-sized":""}`,style:{"--sub-size":`${L}px`,width:!de&&ae?`${ae}px`:void 0,height:ke?`${ke}px`:void 0,maxHeight:ke?"none":void 0}},T.default.createElement("header",{className:"transcript-head"},T.default.createElement("h3",null,"\u5B57\u5E55"),n?T.default.createElement("span",{className:"transcript-meta"},n.language||"\u672A\u77E5\u8BED\u8A00"," \xB7 ",n.lines.length," \u884C",n.speakers?.length?` \xB7 ${n.speakers.length} \u4F4D\u8BF4\u8BDD\u4EBA`:""):null,T.default.createElement("div",{className:"transcript-actions"},T.default.createElement("select",{className:"tr-select",value:C,onChange:j=>F(j.target.value),title:"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F"},T.default.createElement("option",{value:""},"\u4EC5\u539F\u6587"),T.default.createElement("option",{value:"zh"},"\u4E2D\u6587\u53CC\u8BED"),T.default.createElement("option",{value:"en"},"English")),U?T.default.createElement(So,{className:"tr-fs",trigger:"Aa",title:`\u5B57\u5E55\u5B57\u53F7 ${L}px`,align:"end"},()=>T.default.createElement("span",{className:"pop-fs"},T.default.createElement(dn,{value:L,onChange:U}))):null,n&&C&&B?vt?T.default.createElement("span",{className:"mini-link tr-translate is-busy",title:"\u6B63\u5728\u7FFB\u8BD1\u5B57\u5E55"},lt):He>0?T.default.createElement("button",{className:"mini-link tr-translate is-primary",onClick:B,title:`\u8FD8\u6709 ${He} \u884C\u6CA1\u6709\u8BD1\u6587\uFF0C\u70B9\u8FD9\u91CC\u7FFB\u8BD1`},lt):null:null,T.default.createElement(So,{className:"tr-more",trigger:"\u22EF",title:"\u66F4\u591A"},({close:j})=>T.default.createElement(T.default.Fragment,null,n?T.default.createElement(kt,{hint:"\u67E5\u7A7A\u884C\u4E0E\u65F6\u95F4\u8F74",onSelect:()=>{j(),_e()}},"\u6821\u9A8C\u5B57\u5E55"):null,n&&re?T.default.createElement(kt,{hint:"\u788E\u7247\u884C\u62FC\u56DE\u6574\u53E5",onSelect:()=>{j(),re()}},"\u6574\u7406\u65AD\u53E5"):null,n&&C&&Y?T.default.createElement(kt,{hint:"\u6574\u7BC7\u8986\u76D6\u91CD\u7FFB\uFF0C\u4F1A\u95EE\u4E00\u53E5",onSelect:()=>{j(),Y()}},"\u91CD\u65B0\u7FFB\u8BD1"):null,H?T.default.createElement(kt,{hint:"\u5728 DSH \u8BBE\u7F6E\u4E2D\u8C03\u6574",onSelect:()=>{j(),H()}},"\u8BBE\u7F6E"):null)),n?T.default.createElement(So,{className:"tr-export",trigger:"\u5BFC\u51FA",title:"\u5BFC\u51FA\u5B57\u5E55"},({close:j})=>T.default.createElement(T.default.Fragment,null,T.default.createElement(ln,{hint:C?"\u542B\u65F6\u95F4\u8F74\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u8F74\uFF0C\u526A\u8F91\u8F6F\u4EF6\u7528",href:`${Ms}/episodes/${n.id}/transcript/export?format=srt&target=${C||"none"}`,onSelect:j},"\u5B57\u5E55\u6587\u4EF6 .srt"),T.default.createElement(ln,{hint:C?"\u542B\u65F6\u95F4\u6233\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u6233\u7684\u6587\u7A3F",href:`${Ms}/episodes/${n.id}/transcript/export?format=md&target=${C||"none"}`,onSelect:j},"\u6587\u7A3F .md"),T.default.createElement(kt,{hint:"\u7EAF\u6587\u672C\uFF0C\u8FDE\u8BD1\u6587\u4E00\u8D77",onSelect:Le},Pt?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"))):null,E?T.default.createElement("button",{className:"transcript-close",onClick:E,title:"\u6536\u8D77\u5B57\u5E55\u9762\u677F"},"\xD7"):null)),T.default.createElement("div",{className:"transcript-body",ref:$e},n&&Xe?T.default.createElement("div",{className:"tr-strip"},T.default.createElement("span",null,i==="queued"?"\u6392\u961F\u4E2D\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":p==="diarizing"?"\u6B63\u5728\u5206\u79BB\u8BF4\u8BDD\u4EBA\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",s?.percent!=null?` ${s.percent}%`:"",p==="translating"&&s?.total?` \xB7 ${s.done||0}/${s.total} \u884C`:u?.total?` \xB7 \u7B2C ${Math.min((u.done||0)+1,u.total)}/${u.total} \u5757`:"",` \xB7 \u5DF2\u51FA ${n.lines.length} \u884C`),w?T.default.createElement("button",{className:"seg-tool",onClick:w},"\u53D6\u6D88"):null):null,n&&be?.length?T.default.createElement("div",{className:"tr-issues"},be.slice(0,5).map(j=>T.default.createElement("div",{key:j},"\xB7 ",j)),be.length>5?T.default.createElement("div",null,"\u2026\u5171 ",be.length," \u6761"):null):null,S?.status==="running"||S?.status==="queued"?T.default.createElement("div",{className:"tr-running"},"\u7FFB\u8BD1\u4E2D\u2026",S.progress?.total?` ${S.progress.done||0}/${S.progress.total}`:""):null,S?.status==="error"?T.default.createElement("div",{className:"tr-running err"},S.error,"\u5F85\u7FFB ",S.missing??0," \u884C\uFF0C\u70B9\u5DE5\u5177\u680F\u7684\u300C\u91CD\u8BD5\u7FFB\u8BD1\u300D\u518D\u8BD5\u4E00\u6B21"):null,S?.status==="partial"?T.default.createElement("div",{className:"tr-running"},"\u5DF2\u7FFB ",S.translated??0,"/",S.total??0," \u884C\uFF0C\u8FD8\u7F3A ",S.missing??0," \u884C \u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7EED\u7FFB\u300D\u63A5\u7740\u7FFB"):null,S?.status==="none"&&C&&n&&(S.missing??0)>0?T.default.createElement("div",{className:"tr-running"},"\u8FD8\u6CA1\u6709\u8BD1\u6587\uFF08\u5171 ",S.missing," \u884C\u5F85\u7FFB\uFF09\u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7FFB\u8BD1\u300D\u5F00\u59CB"):null,n?n.lines.map((j,ie)=>T.default.createElement(Qi,{key:j.id,line:j,index:ie,isActive:ie===te,isEditing:ye===j.id,isLast:ie===n.lines.length-1,draft:ye===j.id?Oe:"",target:C,speakers:n.speakers,editRef:Ue,onSeek:$,onDraftChange:fe,onSaveLine:me,onCancelEdit:Se,onSplitLine:he,onMergeLine:Ee,onEditLine:tt,onRetranslateLine:ee})):Xe?T.default.createElement("div",{className:"transcript-status"},i==="queued"?"\u6392\u961F\u4E2D\u2026":p==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":p==="merging"?"\u6B63\u5728\u5408\u5E76\u5B57\u5E55\u2026":p==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":p==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",s?.percent!=null?` ${s.percent}%`:"",u?.total?` \xB7 \u7B2C ${Math.min(u.done+1,u.total)}/${u.total} \u5757`:""," \xB7 \u5DF2\u7528 "+Math.round((f||0)/1e3)+" \u79D2",s?.percent!=null?T.default.createElement("span",{className:"tx-progress"},T.default.createElement("span",{style:{width:`${s.percent}%`}})):null,T.default.createElement("br",null),T.default.createElement("span",{className:"tx-hint"},"\u957F\u64AD\u5BA2\u4F1A\u81EA\u52A8\u5207\u5757\u8F6C\u5199\uFF1B\u5173\u6389\u9762\u677F\u4E5F\u4F1A\u7EE7\u7EED\u8DD1\uFF0C\u53EF\u5728\u300C\u4EFB\u52A1\u300D\u91CC\u770B\u8FDB\u5EA6\u3002"),T.default.createElement("br",null),w?T.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:w},"\u53D6\u6D88\u8F6C\u5199"):null):N?T.default.createElement("div",{className:"transcript-status"},T.default.createElement("span",{className:"err"},N),T.default.createElement("br",null),T.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:z},"\u91CD\u8BD5")):T.default.createElement("div",{className:"transcript-status"},"\u8FD8\u6CA1\u6709\u8F6C\u5199\u8FD9\u4E00\u96C6\u3002",T.default.createElement("br",null),T.default.createElement("button",{className:"btn primary",style:{marginTop:10},onClick:z},"\u5F00\u59CB\u8F6C\u5199"))),Ie?T.default.createElement(T.default.Fragment,null,de?null:T.default.createElement(T.default.Fragment,null,T.default.createElement("span",{className:"transcript-grip is-left",onPointerDown:x,onPointerMove:X,onPointerUp:Ne,onPointerCancel:Ne,title:"\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6"}),T.default.createElement("span",{className:"transcript-grip is-top",onPointerDown:x,onPointerMove:X,onPointerUp:Ne,onPointerCancel:Ne,title:"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6"})),T.default.createElement("span",{className:`transcript-resize ${de?"is-inline":""}`,onPointerDown:x,onPointerMove:X,onPointerUp:Ne,onPointerCancel:Ne,onDoubleClick:()=>Ie(null,null,!0),title:de?"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09":"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"})):null)}var W=ct(require("react"),1);var Ri=[["original","\u4EC5\u539F\u6587"],["bilingual","\u539F\u6587 + \u8BD1\u6587"],["translation","\u4EC5\u8BD1\u6587"]];function pn({lines:n=[],draft:i="",displayMode:s="bilingual",onDisplayMode:p,status:u="listening",error:g="",device:f="",count:N=0,elapsed:v=0,fontSize:$=15,level:E=0,hint:z="",onStop:w,onSave:C,onClose:S}){let F=(0,W.useRef)(null),B=(0,W.useRef)(null),Y=(0,W.useRef)(null),ee=(0,W.useRef)(null),[H,de]=(0,W.useState)(null),[ye,Oe]=(0,W.useState)(null),fe=n.slice(-6);(0,W.useEffect)(()=>{let L=F.current;L&&(L.scrollTop=L.scrollHeight)},[n.length,i,s]);let tt=(L,U)=>{let ae=B.current,ke=ae?.offsetWidth||520,Ie=ae?.offsetHeight||160;return{x:Math.min(Math.max(8,L),Math.max(8,window.innerWidth-ke-8)),y:Math.min(Math.max(8,U),Math.max(8,window.innerHeight-Ie-8))}},me=L=>{if(L.button!==void 0&&L.button!==0||L.target instanceof Element&&L.target.closest('button, input, select, a, [role="button"]'))return;let U=B.current;if(!U)return;let ae=U.getBoundingClientRect();Y.current={dx:L.clientX-ae.left,dy:L.clientY-ae.top},L.currentTarget.setPointerCapture?.(L.pointerId)},Se=L=>{let U=Y.current;U&&de(tt(L.clientX-U.dx,L.clientY-U.dy))},he=L=>{Y.current&&(Y.current=null,L.currentTarget.releasePointerCapture?.(L.pointerId))},Ee=L=>{if(L.button!==void 0&&L.button!==0)return;L.stopPropagation();let U=B.current;if(!U)return;let ae=U.getBoundingClientRect();ee.current={startX:L.clientX,startY:L.clientY,width:ae.width,height:ae.height},L.currentTarget.setPointerCapture?.(L.pointerId)},_e=L=>{let U=ee.current;if(!U)return;L.stopPropagation();let ae=Math.round(Math.min(window.innerWidth-24,Math.max(360,U.width+(L.clientX-U.startX)))),ke=Math.round(Math.min(window.innerHeight-24,Math.max(140,U.height+(L.clientY-U.startY))));Oe({width:ae,height:ke})},re=L=>{ee.current&&(L.stopPropagation(),ee.current=null,L.currentTarget.releasePointerCapture?.(L.pointerId))},be=u==="asking";return W.default.createElement("div",{ref:B,className:"live-caption",style:{...H?{left:H.x,top:H.y,bottom:"auto",transform:"none"}:{},...ye?{width:`${ye.width}px`,height:`${ye.height}px`,maxHeight:"none"}:{}}},W.default.createElement("div",{className:"live-caption-head",onPointerDown:me,onPointerMove:Se,onPointerUp:he,title:"\u62D6\u52A8\u6807\u9898\u680F\u53EF\u4EE5\u632A\u4F4D\u7F6E"},W.default.createElement("span",{className:"live-caption-dot","data-live":u==="listening"?"on":"off","aria-hidden":"true"}),W.default.createElement("span",{className:"live-caption-title"},"\u5B9E\u65F6\u5B57\u5E55"),W.default.createElement("span",{className:"live-caption-meta"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u8BBE\u5907\u2026":null,u==="listening"?`${f||"\u7CFB\u7EDF\u58F0\u97F3"} \xB7 ${N} \u53E5 \xB7 ${at(v)}`:null,u==="saving"?"\u6B63\u5728\u4FDD\u5B58\u2026":null,be?`\u5DF2\u505C\u6B62 \xB7 \u5171 ${N} \u53E5`:null),W.default.createElement("button",{type:"button",className:"icon-btn live-caption-close",title:be?"\u5173\u6389":"\u505C\u6B62\u5E76\u5173\u95ED",onPointerDown:L=>L.stopPropagation(),onClick:be?S:w},W.default.createElement(Q,{name:"close",size:14}))),W.default.createElement("div",{className:`live-meter ${E>.004?"is-live":""}`,title:"\u8F93\u5165\u7535\u5E73\uFF08\u8BF4\u8BDD\u65F6\u4F1A\u8DF3\uFF09"},W.default.createElement("span",{style:{width:`${Math.min(100,Math.max(2,E*400))}%`}})),W.default.createElement("div",{className:"live-caption-body",ref:F},fe.length||i?W.default.createElement(W.default.Fragment,null,fe.map(L=>{let U=L.translations?.zh||L.translations?.en||"",ae=s!=="translation"||!U,ke=s!=="original"&&!!U,Ie=s==="translation"&&U?U:L.text;return W.default.createElement("div",{key:L.id,className:"live-line"},W.default.createElement("p",{className:"live-line-text",style:{fontSize:$}},Ie),ae&&ke?W.default.createElement("p",{className:"live-line-tr",style:{fontSize:Math.round($*.84)}},U):null)}),i?W.default.createElement("div",{className:"live-line is-draft"},W.default.createElement("p",{className:"live-line-text",style:{fontSize:$,opacity:.72}},i," \u2026")):null):W.default.createElement("p",{className:"live-caption-empty"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u97F3\u9891\u8BBE\u5907\u2026":"\u7B49\u7740\u542C\u2026",u==="listening"?" \u64AD\u653E\u4EFB\u4F55\u58F0\u97F3\uFF0C\u5B57\u5E55\u4F1A\u4E00\u53E5\u4E00\u53E5\u51FA\u73B0\u3002":"")),z&&!g?W.default.createElement("p",{className:"live-caption-note"},z):null,g?W.default.createElement("p",{className:"live-caption-error"},g):null,W.default.createElement("div",{className:"live-caption-foot"},be?W.default.createElement(W.default.Fragment,null,W.default.createElement("span",{className:"live-caption-ask"},"\u4FDD\u5B58\u8FD9\u6B21\u5B57\u5E55\uFF1F"),W.default.createElement("button",{className:"btn ghost",onClick:()=>C(!1)},"\u4E0D\u7528"),W.default.createElement("button",{className:"btn primary",onClick:()=>C(!0)},"\u4FDD\u5B58")):W.default.createElement(W.default.Fragment,null,W.default.createElement("span",{className:"live-mode-switch",role:"group","aria-label":"\u663E\u793A\u5185\u5BB9"},Ri.map(([L,U])=>W.default.createElement("button",{key:L,type:"button",className:s===L?"is-on":"",onClick:()=>p?.(L)},U))),W.default.createElement("button",{className:"btn ghost",onClick:w,disabled:u==="saving"},"\u505C\u6B62"))),W.default.createElement("span",{className:"caption-resize",onPointerDown:Ee,onPointerMove:_e,onPointerUp:re,onPointerCancel:re,onDoubleClick:()=>Oe(null),title:"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}))}var Nt=ct(require("react"),1);var rr={open:!1,options:null,resolve:null},cn=new Set;function Ts(){for(let n of cn)n(rr)}function ut(n){rr.resolve&&rr.resolve(!1);let i=typeof n=="string"?{message:n}:n||{};return new Promise(s=>{rr={open:!0,options:i,resolve:s},Ts()})}function Ds(n){return cn.add(n),n(rr),()=>cn.delete(n)}function na(n){let i=rr.resolve;rr={open:!1,options:null,resolve:null},Ts(),i&&i(!!n)}function un(){let[n,i]=(0,Nt.useState)({open:!1,options:null});if((0,Nt.useEffect)(()=>Ds(i),[]),(0,Nt.useEffect)(()=>{if(!n.open)return;let N=v=>{v.key==="Escape"&&na(!1),v.key==="Enter"&&na(!0)};return document.addEventListener("keydown",N),()=>document.removeEventListener("keydown",N)},[n.open]),!n.open)return null;let s=n.options||{},p=s.title||"",u=String(s.message||""),g=s.confirmLabel||"\u786E\u5B9A",f=s.cancelLabel||"\u53D6\u6D88";return Nt.default.createElement("div",{className:"confirm-overlay",role:"dialog","aria-modal":"true","aria-label":p||"\u786E\u8BA4"},Nt.default.createElement("div",{className:"confirm-card"},p?Nt.default.createElement("h3",{className:"confirm-title"},p):null,Nt.default.createElement("p",{className:"confirm-message"},u),Nt.default.createElement("div",{className:"confirm-actions"},Nt.default.createElement("button",{type:"button",className:"confirm-btn",onClick:()=>na(!1)},f),Nt.default.createElement("button",{type:"button",className:`confirm-btn is-primary ${s.danger?"is-danger":""}`,onClick:()=>na(!0)},g))))}function vn(n){if(!n||!n.length)return 0;let i=0;for(let s=0;s<n.length;s+=1)i+=n[s]*n[s];return Math.sqrt(i/n.length)}function gn(n){return Math.round((Number(n)||0)*1e3)/1e3}var el=/blackhole|loopback|vb-?audio|vb-?cable|stereo ?mix|立体声混音|soundflower|virtual|existential|parrot|oray/i,tl=/microphone|麦克风|mic\b/i;function Es(n){let i=String(n?.label||""),s=String(n?.deviceId||""),p=0;return el.test(i)&&(p+=100),tl.test(i)&&(p-=10),i||(p-=5),(s==="default"||s==="communications")&&(p-=30),p}function fn(n){let i=(n||[]).filter(s=>s&&s.kind==="audioinput"&&s.deviceId);return i.length?[...i].sort((s,p)=>Es(p)-Es(s))[0]:null}var Fa=class{constructor({sampleRate:i=16e3,silenceMs:s=450,maxMs:p=6e3,minMs:u=400,prerollMs:g=300}={}){this.sampleRate=i,this.silenceMs=s,this.maxMs=p,this.minMs=u,this.prerollMs=g,this.total=0,this.noise=null,this.inSpeech=!1,this.preroll=[],this.segment=[],this.segmentStart=0,this.silence=0,this.lastVoiced=0,this.firstVoiced=0}get threshold(){let i=this.noise===null?.005:this.noise;return Math.max(.005,Math.min(.05,i*2.5))}get seconds(){return this.total/this.sampleRate}push(i){let s=[];if(!i||!i.length)return s;let p=this.total;this.total+=i.length;let u=vn(i);this.noise===null&&(this.noise=u);let g=u>=this.threshold;if(!this.inSpeech)return g?(this.segment=this.preroll.slice(),this.segmentStart=this.segment.length?this.segment[0].at:p,this.preroll=[],this.segment.push({at:p,data:i}),this.inSpeech=!0,this.silence=0,this.firstVoiced=p,this.lastVoiced=this.total,s):(this.noise=this.noise*.9+u*.1,this.preroll.push({at:p,data:i}),this.trimPreroll(),s);this.segment.push({at:p,data:i}),g?(this.silence=0,this.lastVoiced=this.total):this.silence+=i.length;let f=(this.total-this.segmentStart)/this.sampleRate*1e3;if(this.silence/this.sampleRate*1e3>=this.silenceMs){let v=this.cut("silence");return v&&s.push(v),s}if(f>=this.maxMs){let v=this.cut("max");v&&s.push(v)}return s}flush(){if(!this.inSpeech)return[];let i=this.cut("flush");return i?[i]:[]}peekSamples(i=6){if(!this.inSpeech||!this.segment.length||(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3<350)return null;let p=this.segment.reduce((E,z)=>E+z.data.length,0),u=Math.round(i*this.sampleRate),g=Math.min(p,u),f=p-g,N=new Float32Array(g),v=0,$=0;for(let E of this.segment){let z=E.data.length;if(v+z<=f){v+=z;continue}let w=Math.max(0,f-v),C=w>0?E.data.subarray(w):E.data;N.set(C,$),$+=C.length,v+=z}return N}cut(i){let s=this.segmentStart/this.sampleRate,p=(this.lastVoiced-this.segmentStart)/this.sampleRate,u=this.segment.reduce(($,E)=>$+E.data.length,0),g=new Float32Array(u),f=0;for(let $ of this.segment)g.set($.data,f),f+=$.data.length;let N=Math.max(s+.2,s+Math.min(p+.12,u/this.sampleRate)),v=(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3;return this.inSpeech=!1,this.segment=[],this.silence=0,i==="silence"&&v<this.minMs?null:{samples:g,start:gn(s),end:gn(N),seconds:gn(N-s),reason:i}}trimPreroll(){let i=Math.round(this.prerollMs/1e3*this.sampleRate),s=0;for(let p=this.preroll.length-1;p>=0;p-=1)if(s+=this.preroll[p].data.length,s>i){this.preroll=this.preroll.slice(p);return}}};function Ps(n,i=16e3){let s=n instanceof Float32Array?n:Float32Array.from(n||[]),p=new ArrayBuffer(44+s.length*2),u=new DataView(p),g=(N,v)=>{for(let $=0;$<v.length;$+=1)u.setUint8(N+$,v.charCodeAt($))};g(0,"RIFF"),u.setUint32(4,36+s.length*2,!0),g(8,"WAVE"),g(12,"fmt "),u.setUint32(16,16,!0),u.setUint16(20,1,!0),u.setUint16(22,1,!0),u.setUint32(24,i,!0),u.setUint32(28,i*2,!0),u.setUint16(32,2,!0),u.setUint16(34,16,!0),g(36,"data"),u.setUint32(40,s.length*2,!0);let f=44;for(let N=0;N<s.length;N+=1){let v=Math.max(-1,Math.min(1,s[N]));u.setInt16(f,v<0?v*32768:v*32767,!0),f+=2}return new Uint8Array(p)}var ol=`
class PodwaveTap extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0]
    const channel = input && input[0]
    if (channel && channel.length) this.port.postMessage(channel.slice(0))
    return true
  }
}
registerProcessor('podwave-tap', PodwaveTap)
`;async function Is(){if(!navigator.mediaDevices?.enumerateDevices)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u8BFB\u4E0D\u5230\u97F3\u9891\u8BBE\u5907\u5217\u8868\uFF08\u9700\u8981\u5B89\u5168\u4E0A\u4E0B\u6587\uFF09");return(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="audioinput")}async function As({deviceId:n="",onSegment:i,onLevel:s,segmenterOptions:p={}}={}){if(!navigator.mediaDevices?.getUserMedia)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u62FF\u4E0D\u5230\u97F3\u9891\u8F93\u5165\u63A5\u53E3");let u;try{u=await navigator.mediaDevices.getUserMedia({audio:{...n?{deviceId:{exact:n}}:{},channelCount:1,echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1})}catch(C){if(C?.name==="OverconstrainedError"&&n)u=await navigator.mediaDevices.getUserMedia({audio:!0,video:!1});else throw new Error(rl(C))}let g;try{g=new AudioContext({sampleRate:16e3})}catch{g=new AudioContext}let f=g.sampleRate||16e3,N=new Fa({...p,sampleRate:f}),v=C=>{i?.({wav:Ps(C.samples,f),start:C.start,end:C.end,seconds:C.seconds,reason:C.reason})},$=C=>{if(C){s?.(vn(C));for(let S of N.push(C))v(S)}},E=g.createMediaStreamSource(u),z;try{let C=URL.createObjectURL(new Blob([ol],{type:"application/javascript"}));await g.audioWorklet.addModule(C),URL.revokeObjectURL(C),z=new AudioWorkletNode(g,"podwave-tap",{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:"explicit"}),z.port.onmessage=S=>$(S.data)}catch{z=g.createScriptProcessor(2048,1,1),z.onaudioprocess=C=>$(new Float32Array(C.inputBuffer.getChannelData(0)))}let w=g.createGain();return w.gain.value=0,E.connect(z),z.connect(w),w.connect(g.destination),await g.resume().catch(()=>{}),{label:u.getAudioTracks()[0]?.label||"",sampleRate:f,async stop(){try{for(let C of N.flush())v(C)}catch{}try{z.port&&(z.port.onmessage=null),z.onaudioprocess=null}catch{}for(let C of[E,z,w])try{C.disconnect()}catch{}for(let C of u.getTracks())C.stop();await g.close().catch(()=>{})}}}function rl(n){let i=String(n?.name||"");return i==="NotAllowedError"||i==="SecurityError"?"\u6CA1\u6709\u97F3\u9891\u6743\u9650\u3002\u5728\u7CFB\u7EDF\u91CC\u5141\u8BB8 DSH \u4F7F\u7528\u9EA6\u514B\u98CE/\u97F3\u9891\u8F93\u5165\u4E4B\u540E\u518D\u8BD5":i==="NotFoundError"||i==="DevicesNotFoundError"?"\u627E\u4E0D\u5230\u8FD9\u4E2A\u97F3\u9891\u8BBE\u5907\u3002\u5148\u88C5\u865A\u62DF\u58F0\u5361\uFF08macOS \u7528 BlackHole\uFF09\uFF0C\u518D\u56DE\u6765\u9009\u5B83":i==="NotReadableError"?"\u8FD9\u4E2A\u8BBE\u5907\u88AB\u522B\u7684\u7A0B\u5E8F\u5360\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A\u8F93\u5165\u8BBE\u5907\u8BD5\u8BD5":n?.message||"\u6253\u4E0D\u5F00\u97F3\u9891\u8BBE\u5907"}var m=ct(require("react"),1),et="/podwave/api";async function _t(n){let i=await fetch(n),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return s}async function Dr(n,i){let s=await fetch(n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i||{})}),p=await s.json().catch(()=>({}));if(!s.ok)throw new Error(p.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${s.status}\uFF09`);return p}function Os(n){let i=Math.max(0,Math.round(Number(n)||0)),s=Math.floor(i/3600),p=Math.floor(i%3600/60);return s?`${s} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function Fs(n){if(!n)return"";let i=new Date(n);return Number.isNaN(i.getTime())?"":`${i.getFullYear()}/${i.getMonth()+1}/${i.getDate()}`}function mn({onPlay:n,currentId:i}){let[s,p]=(0,m.useState)(null),[u,g]=(0,m.useState)(""),[f,N]=(0,m.useState)(""),[v,$]=(0,m.useState)(""),[E,z]=(0,m.useState)(""),[w,C]=(0,m.useState)(0),[S,F]=(0,m.useState)(!1),[B,Y]=(0,m.useState)(""),[ee,H]=(0,m.useState)(""),[de,ye]=(0,m.useState)([]),[Oe,fe]=(0,m.useState)(!1),[tt,me]=(0,m.useState)(null),[Se,he]=(0,m.useState)([]),[Ee,_e]=(0,m.useState)(null),[re,be]=(0,m.useState)(!1),[L,U]=(0,m.useState)(""),[ae,ke]=(0,m.useState)(null),[Ie,$e]=(0,m.useState)(!1),[Ue,Ke]=(0,m.useState)(null),[Pe,Pt]=(0,m.useState)(!1),Je=(0,m.useCallback)(async(h=!1)=>{fe(!0);try{let q=await _t(`${et}/xyz/subscriptions${h?"?refresh=1":""}`);ye(q.items||[])}catch(q){te(q)}finally{fe(!1)}},[]);function te(h){let q=String(h?.message||"");if(q.includes("\u767B\u5F55\u5DF2\u8FC7\u671F")||q.includes("\u767B\u5F55\u5DF2\u5931\u6548")){p($t=>({...$t||{},loggedIn:!1})),ye([]),me(null),he([]),Y(""),g("\u5C0F\u5B87\u5B99\u767B\u5F55\u5DF2\u8FC7\u671F\u3002\u6253\u5F00\u5C0F\u5B87\u5B99 App \u786E\u8BA4\u5DF2\u767B\u5F55\uFF0C\u518D\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u91CD\u65B0\u8FDE\u63A5\u3002");return}g(ue(q))}function ue(h){return h?h.includes("\u8BF7\u5347\u7EA7")?"\u5C0F\u5B87\u5B99\u7684\u77ED\u4FE1\u63A5\u53E3\u8981\u6C42\u65B0\u7248\u5BA2\u6237\u7AEF\u9A8C\u8BC1\uFF0C\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8BFB\u53D6 App \u7684\u767B\u5F55\u6001\u3002":h:"\u767B\u5F55\u5931\u8D25"}async function x(){try{await Dr(`${et}/xyz/open-web`,{})}catch(h){te(h)}}(0,m.useEffect)(()=>{_t(`${et}/xyz/status`).then(h=>{p(h),h.loggedIn&&Je()}).catch(h=>te(h)),_t(`${et}/xyz/local-app`).then(h=>Ke(h)).catch(()=>Ke({available:!1}))},[Je]),(0,m.useEffect)(()=>{if(!w)return;let h=setInterval(()=>C(q=>Math.max(0,q-1)),1e3);return()=>clearInterval(h)},[w]);async function X(){if(g(""),!/^1\d{10}$/.test(v.trim())){g("\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7");return}N("send");try{let h=await Dr(`${et}/xyz/auth/send-code`,{phone:v.trim(),areaCode:"+86"});C(60),h.devCode&&g(`\u5F00\u53D1\u6A21\u5F0F\u9A8C\u8BC1\u7801\uFF1A${h.devCode}`)}catch(h){te(h)}finally{N("")}}async function Ne(){if(g(""),!v.trim()||!E.trim()){g("\u8BF7\u586B\u5199\u624B\u673A\u53F7\u548C\u9A8C\u8BC1\u7801");return}N("login");try{await Dr(`${et}/xyz/auth/login`,{phone:v.trim(),code:E.trim(),areaCode:"+86"});let h=await _t(`${et}/xyz/status`);p(h),await Je()}catch(h){te(h)}finally{N("")}}async function Xe(){if(g(""),!B.trim()){g("\u8BF7\u7C98\u8D34 refresh token \u6216 access token");return}N("token");try{await Dr(`${et}/xyz/auth/token`,{refreshToken:B.trim(),deviceId:ee.trim()});let h=await _t(`${et}/xyz/status`);p(h),Y(""),await Je()}catch(h){te(h)}finally{N("")}}async function vt(){g("");try{if(!navigator.clipboard?.readText)throw new Error("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34");let h=await navigator.clipboard.readText();if(!h.trim())throw new Error("\u526A\u8D34\u677F\u662F\u7A7A\u7684");Y(h.trim())}catch(h){g(h?.message||"\u8BFB\u53D6\u526A\u8D34\u677F\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34")}}async function He(){g(""),N("app");try{await Dr(`${et}/xyz/auth/from-app`,{});let h=await _t(`${et}/xyz/status`);p(h),await Je(!0)}catch(h){te(h)}finally{_t(`${et}/xyz/local-app`).then(h=>Ke(h)).catch(()=>{}),N("")}}async function lt(){N("logout");try{await Dr(`${et}/xyz/auth/logout`,{}),p({loggedIn:!1}),ye([]),me(null),he([])}catch(h){te(h)}finally{N("")}}async function Le(h){me(h),he([]),_e(null),be(!0),g("");try{let q=await _t(`${et}/xyz/podcast/${encodeURIComponent(h.pid)}/episodes?limit=30`);he(q.items||[]),_e(q.loadMoreKey||null)}catch(q){te(q)}finally{be(!1)}}async function j(){if(!(!tt||!Ee||re)){be(!0);try{let h=new URLSearchParams({limit:"30",loadMoreKey:Ee}),q=await _t(`${et}/xyz/podcast/${encodeURIComponent(tt.pid)}/episodes?${h}`);he($t=>[...$t,...q.items||[]]),_e(q.loadMoreKey||null)}catch(h){te(h)}finally{be(!1)}}}async function ie(h){N(`play:${h.eid}`),g("");try{await n(h)}catch(q){te(q)}finally{N("")}}async function Ce(){if(g(""),!L.trim()){g("\u8BF7\u7C98\u8D34\u64AD\u5BA2\u94FE\u63A5\u6216 24 \u4F4D pid");return}$e(!0);try{let h=L.trim();if(/\/episode\//i.test(h)){let q=await _t(`${et}/xyz/public/episode?url=${encodeURIComponent(h)}`);ke({pid:q.podcast.pid,title:q.podcast.title,author:q.podcast.author,episodes:[q.episode]})}else{let q=await _t(`${et}/xyz/public/podcast?url=${encodeURIComponent(h)}`);ke(q.podcast)}}catch(h){te(h)}finally{$e(!1)}}async function Fe(h){N(`pplay:${h.eid}`),g("");try{await n({...h,public:!0})}catch(q){te(q)}finally{N("")}}return s?s.loggedIn?tt?m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-head"},m.default.createElement("button",{className:"btn ghost",onClick:()=>{me(null),he([])}},"\u2190 \u8FD4\u56DE\u8BA2\u9605"),m.default.createElement("div",{className:"xyz-podcast-title"},tt.title)),re&&Se.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u5355\u96C6\u2026"):null,m.default.createElement("div",{className:"xyz-eps"},Se.map(h=>m.default.createElement("div",{key:h.eid,className:`xyz-ep ${i===`xyz${h.eid}`?"is-current":""}`},m.default.createElement("div",{className:"xyz-ep-main"},m.default.createElement("div",{className:"xyz-ep-title"},h.title),m.default.createElement("div",{className:"xyz-ep-meta"},Fs(h.pubDate)," \xB7 ",Os(h.duration),h.hasTranscript?m.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,h.hasTranslation?m.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),m.default.createElement("button",{className:"btn primary",disabled:f===`play:${h.eid}`,onClick:()=>ie(h)},f===`play:${h.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E"))),!re&&Se.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u8FD9\u4E2A\u64AD\u5BA2\u6682\u65F6\u6CA1\u6709\u53EF\u64AD\u653E\u7684\u5355\u96C6\u3002"):null,Ee?m.default.createElement("button",{className:"btn ghost xyz-more",disabled:re,onClick:j},re?"\u52A0\u8F7D\u4E2D\u2026":"\u52A0\u8F7D\u66F4\u591A"):null),u?m.default.createElement("p",{className:"xyz-error"},u):null):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-head"},m.default.createElement("div",null,m.default.createElement("div",{className:"xyz-podcast-title"},"\u5C0F\u5B87\u5B99"),m.default.createElement("div",{className:"xyz-hint"},s.profile?.nickname?`\u5DF2\u767B\u5F55\uFF1A${s.profile.nickname}`:"\u5DF2\u767B\u5F55",(s.profile?.avatar,""))),m.default.createElement("div",{className:"xyz-head-actions"},m.default.createElement("button",{className:"btn ghost",disabled:Oe,onClick:()=>Je(!0)},Oe?"\u5237\u65B0\u4E2D\u2026":"\u5237\u65B0\u8BA2\u9605"),m.default.createElement("button",{className:"btn ghost",disabled:f==="logout",onClick:lt},"\u9000\u51FA\u767B\u5F55"))),Oe?m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u8BA2\u9605\u2026"):null,m.default.createElement("div",{className:"xyz-subs"},de.map(h=>m.default.createElement("button",{key:h.pid,className:"xyz-sub-card",onClick:()=>Le(h)},h.cover?m.default.createElement("img",{className:"xyz-cover",src:h.cover,alt:"",loading:"lazy"}):m.default.createElement("div",{className:"xyz-cover xyz-cover-empty"}),m.default.createElement("div",{className:"xyz-sub-text"},m.default.createElement("div",{className:"xyz-sub-title"},h.title),m.default.createElement("div",{className:"xyz-sub-meta"},h.author||""))))),!Oe&&de.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u8FD8\u6CA1\u6709\u8BA2\u9605\u64AD\u5BA2\uFF0C\u5148\u53BB\u5C0F\u5B87\u5B99 App \u8BA2\u9605\u51E0\u4E2A\u5427\u3002"):null,u?m.default.createElement("p",{className:"xyz-error"},u):null):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-login"},m.default.createElement("h2",null,"\u8FDE\u63A5\u5C0F\u5B87\u5B99"),m.default.createElement("p",{className:"xyz-notice"},"\u5C0F\u5B87\u5B99\u6CA1\u6709\u5F00\u653E API\u3002\u63D2\u4EF6\u8BFB\u53D6\u4F60\u8D26\u53F7\u7684\u767B\u5F55\u6001\u6765\u540C\u6B65\u8BA2\u9605\u5E76\u5728\u7EBF\u64AD\u653E\uFF0Ctoken \u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002 \u7B2C\u4E09\u65B9\u63A5\u53E3\u6709\u6781\u5C0F\u6982\u7387\u89E6\u53D1\u98CE\u63A7\uFF0C\u8BF7\u81EA\u884C\u5224\u65AD\u662F\u5426\u4F7F\u7528\u3002"),m.default.createElement("div",{className:"xyz-actions"},m.default.createElement("button",{className:"btn primary",disabled:f==="app",onClick:He},f==="app"?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u53D6\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6001")),m.default.createElement("p",{className:"xyz-hint"},Ue===null?"\u6B63\u5728\u68C0\u67E5\u672C\u673A\u5C0F\u5B87\u5B99 App\u2026":Ue.available?`\u5DF2\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6570\u636E${Ue.deviceId?`\uFF08\u8BBE\u5907 ${Ue.deviceId.slice(0,8)}\u2026\uFF09`:""}\uFF0C\u70B9\u4E0A\u9762\u6309\u94AE\u5373\u53EF\u8FDE\u63A5\uFF0C\u4E0D\u7528\u518D\u5F00\u7F51\u9875\u6216\u6309 F12\u3002`:`${Ue.reason||"\u6CA1\u6709\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99\u767B\u5F55\u6001"}\u3002\u5728\u5C0F\u5B87\u5B99 App \u91CC\u767B\u5F55\u540E\u56DE\u5230\u8FD9\u91CC\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002`),m.default.createElement("button",{className:"xyz-link",onClick:()=>Pt(h=>!h)},Pe?"\u6536\u8D77\u624B\u52A8\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5\uFF08\u7F51\u9875\u7248\u590D\u5236 token / \u9A8C\u8BC1\u7801\u767B\u5F55\uFF09"),Pe?m.default.createElement(m.default.Fragment,null,m.default.createElement("ol",{className:"xyz-steps"},m.default.createElement("li",null,"\u70B9\u4E0B\u9762\u6309\u94AE\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875\u7248\uFF0C\u767B\u5F55\u3002"),m.default.createElement("li",null,"\u6309 F12 \u6253\u5F00\u5F00\u53D1\u8005\u5DE5\u5177\uFF0C\u5207\u5230 Network \u9762\u677F\uFF0C\u5237\u65B0\u9875\u9762\u3002"),m.default.createElement("li",null,"\u70B9\u4EFB\u610F\u4E00\u4E2A web-api.xiaoyuzhoufm.com \u7684\u8BF7\u6C42\uFF0C\u5728 Request Headers \u91CC\u590D\u5236 ",m.default.createElement("code",null,"x-jike-refresh-token"),"\uFF08\u62FF\u4E0D\u5230\u5C31\u590D\u5236 ",m.default.createElement("code",null,"x-jike-access-token"),"\uFF0C\u4E5F\u80FD\u4E34\u65F6\u7528\uFF09\u3002"),m.default.createElement("li",null,"\u7C98\u8D34\u5230\u4E0B\u9762\uFF0C\u70B9\u300C\u8FDE\u63A5\u300D\u3002")),m.default.createElement("div",{className:"xyz-actions"},m.default.createElement("button",{className:"btn ghost",onClick:x},"\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875")),m.default.createElement("div",{className:"xyz-advanced"},m.default.createElement("label",null,m.default.createElement("span",null,"refresh token \u6216 access token"),m.default.createElement("input",{value:B,onChange:h=>Y(h.target.value),placeholder:"x-jike-refresh-token / x-jike-access-token"}),m.default.createElement("button",{className:"xyz-link",type:"button",onClick:vt},"\u4ECE\u526A\u8D34\u677F\u7C98\u8D34")),m.default.createElement("label",null,m.default.createElement("span",null,"device id\uFF08\u53EF\u9009\uFF0C\u6362\u8BBE\u5907\u65F6\u586B\uFF09"),m.default.createElement("input",{value:ee,onChange:h=>H(h.target.value),placeholder:"x-jike-device-id"})),m.default.createElement("button",{className:"btn primary",disabled:f==="token",onClick:Xe},f==="token"?"\u9A8C\u8BC1\u4E2D\u2026":"\u8FDE\u63A5")),m.default.createElement("button",{className:"xyz-link",onClick:()=>F(h=>!h)},S?"\u6536\u8D77":"\u624B\u673A\u9A8C\u8BC1\u7801\u767B\u5F55\uFF08\u5C0F\u5B87\u5B99\u53EF\u80FD\u5DF2\u9650\u5236\uFF0C\u6210\u529F\u7387\u4F4E\uFF09"),S?m.default.createElement(m.default.Fragment,null,m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u624B\u673A\u53F7"),m.default.createElement("input",{value:v,onChange:h=>$(h.target.value),placeholder:"11 \u4F4D\u624B\u673A\u53F7",inputMode:"numeric"})),m.default.createElement("button",{className:"btn ghost",disabled:f==="send"||w>0,onClick:X},w>0?`${w}s \u540E\u91CD\u53D1`:f==="send"?"\u53D1\u9001\u4E2D\u2026":"\u53D1\u9001\u9A8C\u8BC1\u7801")),m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u9A8C\u8BC1\u7801"),m.default.createElement("input",{value:E,onChange:h=>z(h.target.value),placeholder:"\u77ED\u4FE1\u9A8C\u8BC1\u7801",inputMode:"numeric"})),m.default.createElement("button",{className:"btn primary",disabled:f==="login",onClick:Ne},f==="login"?"\u767B\u5F55\u4E2D\u2026":"\u767B\u5F55"))):null):null,m.default.createElement("div",{className:"xyz-public"},m.default.createElement("h3",null,"\u4E0D\u767B\u5F55\u4E5F\u80FD\u542C\uFF1A\u516C\u5F00\u64AD\u5BA2"),m.default.createElement("p",{className:"xyz-hint"},"\u7C98\u8D34\u5C0F\u5B87\u5B99\u64AD\u5BA2\u94FE\u63A5\uFF08/podcast/\u2026\uFF09\u6216\u5355\u96C6\u94FE\u63A5\uFF08/episode/\u2026\uFF09\uFF0C\u53EF\u76F4\u63A5\u5728\u7EBF\u64AD\u653E\u5E76\u4E0B\u8F7D\u8F6C\u5199\u516C\u5F00\u5355\u96C6\u3002"),m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u64AD\u5BA2\u94FE\u63A5 / pid"),m.default.createElement("input",{value:L,onChange:h=>U(h.target.value),placeholder:"https://www.xiaoyuzhoufm.com/podcast/\u2026"})),m.default.createElement("button",{className:"btn ghost",disabled:Ie,onClick:Ce},Ie?"\u52A0\u8F7D\u4E2D\u2026":"\u6D4F\u89C8")),ae?m.default.createElement("div",{className:"xyz-eps"},m.default.createElement("div",{className:"xyz-ep-title"},ae.title,m.default.createElement("span",{className:"xyz-hint"}," \xB7 ",ae.author)),ae.episodes.map(h=>m.default.createElement("div",{key:h.eid,className:`xyz-ep ${i===`xyz${h.eid}`?"is-current":""}`},m.default.createElement("div",{className:"xyz-ep-main"},m.default.createElement("div",{className:"xyz-ep-title"},h.title),m.default.createElement("div",{className:"xyz-ep-meta"},Fs(h.pubDate)," \xB7 ",Os(h.duration),h.hasTranscript?m.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,h.hasTranslation?m.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),m.default.createElement("button",{className:"btn primary",disabled:f===`pplay:${h.eid}`,onClick:()=>Fe(h)},f===`pplay:${h.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E")))):null),u?m.default.createElement("p",{className:"xyz-error"},u):null)):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u8BFB\u53D6\u5C0F\u5B87\u5B99\u767B\u5F55\u72B6\u6001\u2026"))}var G=ct(require("react"),1);var sa="/podwave/api";async function al(n){let i=await fetch(n),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return s}function hn({items:n=[],onRefresh:i,onFlash:s}){let[p,u]=(0,G.useState)(""),[g,f]=(0,G.useState)(null),[N,v]=(0,G.useState)(!1),[$,E]=(0,G.useState)(!1),z=(0,G.useCallback)(async S=>{u(S),v(!0);try{let F=await al(`${sa}/live/history/${encodeURIComponent(S)}`);f(F.item||null)}catch(F){s?.(F.message||"\u8BFB\u53D6\u5931\u8D25"),f(null)}finally{v(!1)}},[s]);(0,G.useEffect)(()=>{p&&!n.some(S=>S.id===p)&&(u(""),f(null))},[n,p]);let w=async S=>{if(await ut({title:"\u5220\u9664\u8BB0\u5F55",message:"\u5220\u9664\u8FD9\u6761\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55\uFF1F\u4F1A\u540C\u65F6\u5220\u9664\u5BF9\u5E94\u7684 JSON / SRT / MD \u6587\u4EF6\u3002",confirmLabel:"\u5220\u9664"}))try{if(!(await fetch(`${sa}/live/history/${encodeURIComponent(S)}`,{method:"DELETE"})).ok)throw new Error("\u5220\u9664\u5931\u8D25");p===S&&(u(""),f(null)),await i?.(),s?.("\u5DF2\u5220\u9664\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55")}catch(F){s?.(F.message||"\u5220\u9664\u5931\u8D25")}},C=async()=>{if(!g?.lines?.length)return;let S=g.target||"zh",F=g.lines.map(B=>{let Y=at(B.start),ee=B.translations?.[S]||B.translations?.zh||B.translations?.en||"";return ee?`${Y} ${B.text}
${" ".repeat(Y.length+1)}${ee}`:`${Y} ${B.text}`}).join(`
`);try{await navigator.clipboard.writeText(F),E(!0),setTimeout(()=>E(!1),1600)}catch{s?.("\u590D\u5236\u5931\u8D25")}};if(g){let S=g.target||"zh";return G.default.createElement("section",{className:"live-history-detail"},G.default.createElement("div",{className:"detail-top"},G.default.createElement("button",{className:"back-link",onClick:()=>{u(""),f(null)}},"\u2190 \u8FD4\u56DE\u5B9E\u65F6\u8BB0\u5F55"),G.default.createElement("div",{className:"live-history-actions"},G.default.createElement("a",{className:"btn ghost",href:`${sa}/live/history/${encodeURIComponent(g.id)}/export?format=srt`},"\u5BFC\u51FA .srt"),G.default.createElement("a",{className:"btn ghost",href:`${sa}/live/history/${encodeURIComponent(g.id)}/export?format=md`},"\u5BFC\u51FA .md"),G.default.createElement("button",{className:"btn ghost",onClick:C},$?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"),G.default.createElement("button",{className:"btn ghost danger",onClick:()=>w(g.id)},"\u5220\u9664"))),G.default.createElement("h2",{className:"live-history-title"},g.title),G.default.createElement("p",{className:"live-history-sub"},"\u5171 ",g.lines?.length||0," \u53E5 \xB7 ",Mr(g.createdAt)),G.default.createElement("div",{className:"live-history-lines"},(g.lines||[]).map(F=>{let B=F.translations?.[S]||F.translations?.zh||F.translations?.en||"";return G.default.createElement("div",{key:F.id,className:"live-history-line"},G.default.createElement("span",{className:"seg-time"},at(F.start)),G.default.createElement("span",{className:"seg-text"},F.text,B?G.default.createElement("span",{className:"seg-trans"},B):null))})))}return G.default.createElement("section",{className:"live-history-panel"},N?G.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u8BB0\u5F55\u2026"):null,!N&&n.length===0?G.default.createElement("div",{className:"empty"},G.default.createElement("p",null,"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55"),G.default.createElement("p",{className:"empty-hint"},"\u70B9\u53F3\u4E0A\u89D2\u300C\u5B9E\u65F6\u5B57\u5E55\u300D\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF1B\u5F00\u542F\u300C\u505C\u6B62\u65F6\u81EA\u52A8\u4FDD\u5B58\u300D\u540E\uFF0C\u6BCF\u6B21\u7ED3\u675F\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\uFF0C\u65B9\u4FBF\u56DE\u770B\u548C\u5BFC\u51FA\u3002")):null,!N&&n.length>0?G.default.createElement("div",{className:"live-history-list"},n.map(S=>G.default.createElement("div",{key:S.id,className:"live-history-card",role:"button",tabIndex:0,onClick:()=>z(S.id),onKeyDown:F=>{(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),z(S.id))}},G.default.createElement("div",{className:"live-history-card-main"},G.default.createElement("div",{className:"live-history-card-title"},S.title),G.default.createElement("div",{className:"live-history-card-meta"},Mr(S.createdAt)," \xB7 ",S.lines," \u53E5",S.durationSec?` \xB7 ${ra(S.durationSec)}`:""),S.preview?G.default.createElement("div",{className:"live-history-card-preview"},S.preview):null),G.default.createElement("div",{className:"live-history-card-ops",onClick:F=>F.stopPropagation()},G.default.createElement("a",{className:"mini-link",href:`${sa}/live/history/${encodeURIComponent(S.id)}/export?format=md`},"\u5BFC\u51FA MD"),G.default.createElement("button",{className:"mini-link",onClick:()=>w(S.id)},"\u5220\u9664"))))):null)}var it=ct(require("react"),1),ja="podwave:themeMode",Ba=new Set(["system","light","dark"]),wn=(0,it.createContext)(null);function nl(n){if(n?.active)return n.active.colorScheme==="light"?"light":n.active.colorScheme==="dark"?"dark":void 0}function sl({useTheme:n,children:i}){let s=n(nl);return it.default.createElement(wn.Provider,{value:s==="light"||s==="dark"?s:null},i)}function xn({useTheme:n,children:i}){return typeof n=="function"?it.default.createElement(sl,{useTheme:n},i):it.default.createElement(wn.Provider,{value:null},i)}function _s(n){return Ba.has(n)?n:"system"}function Bs(){try{let n=window.localStorage?.getItem(ja);return n?_s(n):"system"}catch{return"system"}}function bn(n){try{if(!window.localStorage)return;n==="system"?window.localStorage.removeItem(ja):window.localStorage.setItem(ja,n)}catch{}}function il(n){let i=String(n||"").match(/rgba?\(([^)]+)\)/);if(!i)return null;let s=i[1].split(",").map(u=>Number.parseFloat(u));if(s.length<3||s.length>3&&s[3]===0)return null;let p=u=>{let g=u/255;return g<=.03928?g/12.92:((g+.055)/1.055)**2.4};return .2126*p(s[0])+.7152*p(s[1])+.0722*p(s[2])}function ll(){if(typeof document>"u")return null;for(let n of[document.body,document.documentElement]){if(!n)continue;let i=getComputedStyle(n).backgroundColor,s=il(i);if(s!==null)return s}return null}function js(){if(typeof document>"u")return"dark";let n=ll();if(n!==null)return n>.5?"light":"dark";let i=[document.documentElement.className,document.documentElement.dataset.theme,document.body?.className].filter(Boolean).join(" ").toLowerCase();return/\blight\b/.test(i)?"light":/\bdark\b/.test(i)?"dark":window.matchMedia?.("(prefers-color-scheme: light)")?.matches?"light":"dark"}function dl(n,{persistRemote:i=!0}={}){let s=_s(n);return bn(s),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:theme-mode",{detail:{mode:s}})),i&&typeof fetch=="function"&&fetch("/podwave/api/ui-settings",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({themeMode:s})}).then(p=>p.ok?p.json():null).then(p=>{p&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:p}))}).catch(()=>{}),s}function Er(){let n=(0,it.useContext)(wn),[i,s]=(0,it.useState)(js),[p,u]=(0,it.useState)(Bs);(0,it.useEffect)(()=>{let N=()=>s(js());N();let v=new MutationObserver(N);v.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.body&&v.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]});let $=window.matchMedia?.("(prefers-color-scheme: light)"),E=window.matchMedia?.("(prefers-color-scheme: dark)");$?.addEventListener?.("change",N),E?.addEventListener?.("change",N);let z=F=>{let B=F?.detail?.mode;Ba.has(B)&&u(B)},w=F=>{let B=F?.detail?.themeMode;Ba.has(B)&&(bn(B),u(B))},C=F=>{F.key===ja&&u(Bs())};window.addEventListener("podwave:theme-mode",z),window.addEventListener("podwave:ui-settings",w),window.addEventListener("storage",C);let S=!1;return fetch("/podwave/api/ui-settings").then(F=>F.ok?F.json():null).then(F=>{S||!F||Ba.has(F.themeMode)&&(bn(F.themeMode),u(F.themeMode))}).catch(()=>{}),()=>{S=!0,v.disconnect(),$?.removeEventListener?.("change",N),E?.removeEventListener?.("change",N),window.removeEventListener("podwave:theme-mode",z),window.removeEventListener("podwave:ui-settings",w),window.removeEventListener("storage",C)}},[]);let g=(0,it.useCallback)(N=>{let v=dl(N);u(v)},[]);return{theme:p==="system"?n||i:p,mode:p,systemTheme:i,setMode:g}}function ia(n){return String(n||"").replace(/\\/g,"/").replace(/^\/+|\/+$/g,"")}function Us(n,i){let s=ia(i),p=s?`${s}/`:"",u=new Map;for(let g of n){let f=ia(g?.rel);if(!f||p&&!f.startsWith(p))continue;let v=f.slice(p.length).split("/")[0];if(!v)continue;let $=p?`${p}${v}`:v,E=u.get($)||{rel:$,name:v,count:0};E.count+=1,u.set($,E)}return[...u.values()].sort((g,f)=>g.name.localeCompare(f.name,"zh-Hans-CN"))}function Hs(n,i){let s=[{rel:"",label:n}],p=ia(i);if(!p)return s;let u="";for(let g of p.split("/").filter(Boolean))u=u?`${u}/${g}`:g,s.push({rel:u,label:g});return s}function Vs(n,i){let s=ia(i);if(!s)return[...n];let p=`${s}/`;return n.filter(u=>{let g=ia(u?.rel);return g===s||g.startsWith(p)})}var Ut=[{id:"coral",label:"\u6731\u7EA2"},{id:"amber",label:"\u7425\u73C0"},{id:"emerald",label:"\u7FE0\u7EFF"},{id:"teal",label:"\u9752\u84DD"},{id:"blue",label:"\u94B4\u84DD"},{id:"purple",label:"\u7D2B\u7F57\u5170"},{id:"pink",label:"\u73AB\u7C89"},{id:"slate",label:"\u77F3\u677F\u7070"}];function yn(n){return n&&Ut.find(i=>i.id===n)?.label||"\u9ED8\u8BA4\u7EFF"}function Ws(n=[],i=[],s={}){let p=new Set(i.map(f=>f.id)),u=new Map(i.map(f=>[f.id,[]])),g=[];for(let f of n){let N=s?.[f];N&&p.has(N)?u.get(N).push(f):g.push(f)}return{groups:i.map(f=>({tag:f,folders:u.get(f.id)||[]})),ungrouped:g}}function qs(n=[],i={},{folder:s,targetFolder:p="",position:u="after",targetTagId:g}={}){let f=i?.[s]||"";if(!s||!n.includes(s))return{folders:[...n],folderTagMap:{...i},tagId:f,changed:!1};let N=[...n],v=f;if(p){if(p===s||!n.includes(p))return{folders:[...n],folderTagMap:{...i},tagId:f,changed:!1};v=i?.[p]||"";let w=n.filter(F=>F!==s),C=w.indexOf(p),S=u==="before"?C:C+1;w.splice(S,0,s),N=w}else if(g!==void 0){if(v=String(g||""),v===f)return{folders:[...n],folderTagMap:{...i},tagId:f,changed:!1};let w=n.filter(F=>F!==s),C=-1;for(let F=0;F<w.length;F+=1)(i?.[w[F]]||"")===v&&(C=F);let S=C>=0?C+1:w.length;w.splice(S,0,s),N=w}else return{folders:[...n],folderTagMap:{...i},tagId:f,changed:!1};let $={...i};v?$[s]=v:delete $[s];let z=N.length!==n.length||N.some((w,C)=>w!==n[C])||v!==f;return{folders:N,folderTagMap:$,tagId:v,changed:z}}var _a=[{id:"none",label:"\u5E73\u94FA\u5217\u8868"},{id:"workspace",label:"\u6309\u5DE5\u4F5C\u533A\u6392\u5E03"},{id:"color",label:"\u6309\u8272\u6807\u6392\u5E03"},{id:"folder",label:"\u6309\u6587\u4EF6\u5939\u6392\u5E03"},{id:"transcript",label:"\u6309\u542C\u5199\u72B6\u6001\u6392\u5E03"}];function Ks(n=[],i="",s={}){return i?i==="__default__"?n.filter(p=>!p?.root||!s?.[p.root]):n.filter(p=>p?.root&&s?.[p.root]===i):n}function Js(n=[],i="",s=[],p={}){if(!i)return n;let u=new Set(s.map(g=>g.id));return i==="__ungrouped__"?n.filter(g=>!g?.root||!u.has(p?.[g.root])):u.has(i)?n.filter(g=>g?.root&&p?.[g.root]===i):[]}function Xs(n=[],{groupBy:i="none",folders:s=[],folderTags:p=[],folderTagMap:u={},folderColors:g={},folderNames:f={},fallbackFolderLabel:N=v=>v}={}){if(i==="none"||!n.length)return[{key:"all",label:"",color:"",kind:"none",items:n}];if(i==="workspace"||i==="tag"){let v=new Set(p.map(w=>w.id)),$=new Map(p.map(w=>[w.id,[]])),E=[];for(let w of n){let C=w?.root?u?.[w.root]:"";C&&v.has(C)?$.get(C).push(w):E.push(w)}let z=[];for(let w of p){let C=$.get(w.id)||[];C.length&&z.push({key:`tag:${w.id}`,label:w.name,color:w.color,kind:"workspace",items:C})}return E.length&&z.push({key:"tag:__ungrouped__",label:"\u672A\u5F52\u7C7B",color:"",kind:"workspace",items:E}),z}if(i==="color"){let v=new Map(Ut.map(z=>[z.id,[]])),$=[];for(let z of n){let w=z?.root?g?.[z.root]:"";w&&v.has(w)?v.get(w).push(z):$.push(z)}let E=[];for(let z of Ut){let w=v.get(z.id)||[];w.length&&E.push({key:`color:${z.id}`,label:z.label,color:z.id,kind:"color",items:w})}return $.length&&E.push({key:"color:__default__",label:"\u9ED8\u8BA4\u7EFF",color:"",kind:"color",items:$}),E}if(i==="folder"){let v=new Map;for(let z of n){let w=z?.root||"__other__",C=v.get(w)||[];C.push(z),v.set(w,C)}let $=[],E=new Set;for(let z of s){let w=v.get(z);w?.length&&(E.add(z),$.push({key:`folder:${z}`,label:f?.[z]||N(z),color:g?.[z]||"",kind:"folder",items:w}))}for(let[z,w]of v.entries())E.has(z)||!w.length||$.push({key:`folder:${z}`,label:z==="__other__"?"\u5176\u4ED6\u6765\u6E90":f?.[z]||N(z),color:z==="__other__"?"":g?.[z]||"",kind:"folder",items:w});return $}if(i==="transcript"){let v=[],$=[],E=[];for(let w of n)w?.hasTranscript&&!w?.partialTranscript&&w?.hasTranslation?v.push(w):w?.hasTranscript&&!w?.partialTranscript?$.push(w):E.push(w);let z=[];return v.length&&z.push({key:"tx:bilingual",label:"\u53CC\u8BED\u5B57\u5E55",color:"teal",kind:"transcript",items:v}),$.length&&z.push({key:"tx:transcribed",label:"\u4EC5\u6709\u5B57\u5E55",color:"emerald",kind:"transcript",items:$}),E.length&&z.push({key:"tx:pending",label:"\u672A\u542C\u5199",color:"slate",kind:"transcript",items:E}),z}return[{key:"all",label:"",color:"",kind:"none",items:n}]}function Gs(n){if(n.type==="download")return n.status==="done"?"\u5DF2\u4E0B\u8F7D":n.status==="error"||n.status==="interrupted"?n.error||"\u4E0B\u8F7D\u5931\u8D25":`\u4E0B\u8F7D\u4E2D${n.progress?` ${n.progress}%`:""}`;let i=n.progress?.percent,s=n.chunks?.total?` \xB7 ${n.chunks.done}/${n.chunks.total} \u5757`:"";return n.status==="done"?n.type==="translate"?`\u7FFB\u8BD1\u5B8C\u6210${n.progress?.total?` \xB7 ${n.progress.total} \u884C`:""}`:`\u5B8C\u6210${n.lineCount?` \xB7 ${n.lineCount} \u884C`:""}${n.language?` \xB7 ${n.language}`:""}`:n.status==="error"||n.status==="interrupted"?n.error||"\u5931\u8D25":n.status==="cancelled"?n.error||"\u5DF2\u53D6\u6D88":n.status==="queued"?"\u6392\u961F\u4E2D":`${n.stage==="translating"||n.type==="translate"?"\u7FFB\u8BD1\u4E2D":n.stage==="diarizing"?"\u8BC6\u522B\u8BF4\u8BDD\u4EBA":n.stage==="merging"?"\u5408\u5E76\u5B57\u5E55":n.stage==="preparing"?"\u51C6\u5907\u97F3\u9891":n.stage==="cancelling"?"\u6B63\u5728\u53D6\u6D88":"\u8F6C\u5199\u4E2D"}${i!=null?` ${i}%`:""}${s}`}var I="/podwave/api",ar="application/x-podwave-folder",pl=[.5,.75,1,1.25,1.5,1.75,2],Ys=t.default.memo(function({visible:i,progress:s,currentId:p,playing:u,batchMode:g,selected:f,onOpenEpisode:N,onToggleSelected:v,onToggleFavorite:$}){return t.default.createElement("div",{className:"episode-list"},i.map((E,z)=>{let w=s[E.id],C=w&&E.duration?w.position/E.duration:0,S=C>=.97,F=Math.min(100,Math.max(0,C*100)),B=p===E.id;return t.default.createElement("button",{key:E.id,className:`row ${B?"is-current":""} ${S?"is-finished":""} ${g&&f.includes(E.id)?"is-selected":""}`,onClick:()=>g?v(E.id):N(E,!0)},t.default.createElement("span",{className:"col-index row-index"},g?f.includes(E.id)?t.default.createElement("span",{className:"row-check"},t.default.createElement(Q,{name:"check",size:14})):null:B&&u?t.default.createElement("span",{className:"playing-bars"},t.default.createElement("i",null),t.default.createElement("i",null),t.default.createElement("i",null)):z+1),t.default.createElement("span",{className:"row-main"},t.default.createElement(Tr,{item:E,size:40}),t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},E.title),t.default.createElement("span",{className:"row-meta"},t.default.createElement("span",{className:"row-meta-text"},E.artist,E.album?` \xB7 ${E.album}`:""," \xB7 ",Mr(E.mtime)),E.hasTranscript?t.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,E.hasTranslation?t.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null))),t.default.createElement("span",{className:"col-duration row-duration"},ra(E.duration)),t.default.createElement("span",{className:`row-star ${E.favorite?"is-on":""}`,role:"button",title:E.favorite?"\u53D6\u6D88\u6536\u85CF":"\u6536\u85CF",onClick:Y=>{Y.stopPropagation(),$(E)}},"\u2605"),t.default.createElement("span",{className:"col-progress row-progress"},S?t.default.createElement("span",{className:"finished-mark"},t.default.createElement(Q,{name:"check",size:14})," \u5DF2\u64AD\u5B8C"):F>0?t.default.createElement("span",{className:"mini-track"},t.default.createElement("span",{style:{width:`${F}%`}})):null))}))});async function Te(n){let i=await fetch(n);if(!i.ok){let s=await i.json().catch(()=>({}));throw new Error(s.error||i.statusText)}return i.json()}async function R(n,i,s){let p=await fetch(n,{method:i,headers:s?{"Content-Type":"application/json"}:void 0,body:s?JSON.stringify(s):void 0});if(!p.ok){let u=await p.json().catch(()=>({}));throw new Error(u.error||p.statusText)}return p.json()}async function cl(n,i=1200){let s=await createImageBitmap(n),p=Math.min(1,i/Math.max(s.width,s.height)),u=Math.max(1,Math.round(s.width*p)),g=Math.max(1,Math.round(s.height*p)),f=document.createElement("canvas");f.width=u,f.height=g;let N=f.getContext("2d");N.fillStyle="#16161a",N.fillRect(0,0,u,g),N.drawImage(s,0,0,u,g),typeof s.close=="function"&&s.close();let v=await new Promise($=>f.toBlob($,"image/jpeg",.9));if(!v)throw new Error("\u8FD9\u5F20\u56FE\u8BFB\u4E0D\u51FA\u6765\uFF0C\u6362\u4E00\u5F20\u8BD5\u8BD5");return v}function kn(){let{mode:n,setMode:i}=Er(),[s,p]=(0,t.useState)([]),[u,g]=(0,t.useState)([]),[f,N]=(0,t.useState)({}),[v,$]=(0,t.useState)(""),[E,z]=(0,t.useState)(""),w=(0,t.useRef)(!1),[C,S]=(0,t.useState)(!1),F=(0,t.useRef)(null),[B,Y]=(0,t.useState)([]),[ee,H]=(0,t.useState)({}),[de,ye]=(0,t.useState)({}),[Oe,fe]=(0,t.useState)(""),[tt,me]=(0,t.useState)({}),[Se,he]=(0,t.useState)(!1),[Ee,_e]=(0,t.useState)(""),[re,be]=(0,t.useState)("coral"),[L,U]=(0,t.useState)(""),[ae,ke]=(0,t.useState)(""),[Ie,$e]=(0,t.useState)(""),Ue=(0,t.useRef)(!1),[Ke,Pe]=(0,t.useState)(""),[Pt,Je]=(0,t.useState)(""),te=(0,t.useRef)(""),[ue,x]=(0,t.useState)(null),[X,Ne]=(0,t.useState)({}),[Xe,vt]=(0,t.useState)({running:!1}),[He,lt]=(0,t.useState)({rate:1,volume:.9,lastEpisodeId:null}),[Le,j]=(0,t.useState)(!1),[ie,Ce]=(0,t.useState)(!1),[Fe,h]=(0,t.useState)(0),[q,$t]=(0,t.useState)(0),[da,Mo]=(0,t.useState)(0),[To,Do]=(0,t.useState)(!1),[Ct,Eo]=(0,t.useState)(""),[nr,Ht]=(0,t.useState)([]),[Po,pa]=(0,t.useState)("recent"),[Ae,sr]=(0,t.useState)("all"),[V,eo]=(0,t.useState)(""),[Ve,Vt]=(0,t.useState)(""),[Pr,Wt]=(0,t.useState)(""),[qt,co]=(0,t.useState)("all"),[dt,Me]=(0,t.useState)(""),[Kt,Lt]=(0,t.useState)(""),[ir,lr]=(0,t.useState)(()=>{try{let e=window.localStorage.getItem("podwave:groupBy"),r=e==="tag"?"workspace":e;return _a.some(a=>a.id===r)?r:"none"}catch{return"none"}}),[ca,Lr]=(0,t.useState)({}),[ot,ft]=(0,t.useState)(null),[oe,dr]=(0,t.useState)(null),[It,rt]=(0,t.useState)(!1),[pt,uo]=(0,t.useState)(0),[mt,zt]=(0,t.useState)(0),[Lo,pr]=(0,t.useState)(!0),[Ua,Io]=(0,t.useState)(!1),[ua,nt]=(0,t.useState)(""),[ga,Ir]=(0,t.useState)(""),[le,St]=(0,t.useState)(null),[Be,go]=(0,t.useState)("none"),[Ar,pe]=(0,t.useState)(null),[ht,va]=(0,t.useState)(null),fa=(0,t.useRef)(new Set),[Ao,ma]=(0,t.useState)(15),[Oo,Or]=(0,t.useState)({width:null,height:null}),[Fo,cr]=(0,t.useState)(null),ur=(0,t.useRef)(null),[Bo,Jt]=(0,t.useState)(!1),[Fr,gr]=(0,t.useState)(0),[Br,bt]=(0,t.useState)(""),[Mt,vo]=(0,t.useState)(!1),[vr,fr]=(0,t.useState)(!0),[ne,ha]=(0,t.useState)(null),[J,jo]=(0,t.useState)("zh"),[fo,Ha]=(0,t.useState)(!0),[Xt,st]=(0,t.useState)({status:"none"}),[At,jr]=(0,t.useState)([]),[mr,_o]=(0,t.useState)(""),[hr,_r]=(0,t.useState)(!1),[Uo,mo]=(0,t.useState)(!1),[Gt,Ur]=(0,t.useState)(null),[br,ho]=(0,t.useState)(!1),[Tt,Hr]=(0,t.useState)([]),[wr,Ho]=(0,t.useState)(!1),[Ge,to]=(0,t.useState)([]),[bo,Vo]=(0,t.useState)(null),[Wo,oo]=(0,t.useState)(""),[Vr,Wr]=(0,t.useState)([]),[ge,Dt]=(0,t.useState)("idle"),[qr,ro]=(0,t.useState)([]),[Kr,Yt]=(0,t.useState)(""),[Va,qo]=(0,t.useState)(""),[Jr,Zt]=(0,t.useState)(0),[ba,Xr]=(0,t.useState)(0),[Wa,qa]=(0,t.useState)(0),[Qt,l]=(0,t.useState)(""),[d,y]=(0,t.useState)(!1),[Z,Ye]=(0,t.useState)(!1),[ao,Gr]=(0,t.useState)(null),[xr,Ka]=(0,t.useState)(!0),[Ze,no]=(0,t.useState)(!1),[wa,Yr]=(0,t.useState)(.78),[xa,$n]=(0,t.useState)(18),[Nl,Cn]=(0,t.useState)(780),[Rs,ya]=(0,t.useState)("bilingual"),Qe=(0,t.useRef)(null),Ko=(0,t.useRef)(""),zn=(0,t.useRef)(null),ce=(0,t.useRef)(null),Sn=(0,t.useRef)(null),Ot=(0,t.useRef)(0),yr=(0,t.useRef)(He),Jo=(0,t.useRef)(0),Mn=(0,t.useRef)(0),Tn=(0,t.useRef)(0),Dn=(0,t.useRef)(0),ei=(0,t.useRef)(!1),Ja=(0,t.useRef)(!1),kr=(0,t.useRef)(null),wo=(0,t.useRef)([]),ka=(0,t.useRef)(!1),so=(0,t.useRef)(""),We=(0,t.useRef)([]),Xa=(0,t.useRef)(0),Zr=(0,t.useRef)(0),xo=(0,t.useRef)(0),En=(0,t.useRef)(!0),Pn=(0,t.useRef)(0),Ln=(0,t.useRef)(J),In=(0,t.useRef)(fo);(0,t.useEffect)(()=>{Ce(!1),ot&&fr(!0)},[ot]),(0,t.useEffect)(()=>{yr.current=He},[He]),(0,t.useEffect)(()=>{ce.current=oe},[oe]),(0,t.useEffect)(()=>{Sn.current=le},[le]),(0,t.useEffect)(()=>{Ot.current=mt},[mt]),(0,t.useEffect)(()=>{Ln.current=J},[J]),(0,t.useEffect)(()=>{In.current=fo},[fo]);let yo=(0,t.useCallback)(async()=>{try{let e=await Te(`${I}/live/history`);jr(Array.isArray(e?.items)?e.items:[])}catch{}},[]);(0,t.useEffect)(()=>{yo()},[yo]),(0,t.useEffect)(()=>{let e=!1;return Te(`${I}/transcribe/settings`).then(r=>{e||va(r||null)}).catch(()=>{}),()=>{e=!0}},[]),(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let r=await Te(`${I}/ui-settings`);!e&&r&&(_r(!!r.sidebarCollapsed),Number.isFinite(Number(r.subtitleSize))&&ma(Number(r.subtitleSize)),Or({width:Number.isFinite(Number(r.transcriptW))&&r.transcriptW!==null?Number(r.transcriptW):null,height:Number.isFinite(Number(r.transcriptH))&&r.transcriptH!==null?Number(r.transcriptH):null}),Number.isFinite(Number(r.episodeLeftW))&&r.episodeLeftW!==null&&cr(Number(r.episodeLeftW)),typeof r.autoShowTranslation=="boolean"&&Ha(r.autoShowTranslation),(r.translateTarget===""||r.translateTarget==="zh"||r.translateTarget==="en")&&jo(r.translateTarget))}catch{}})(),()=>{e=!0}},[]);let ko=(0,t.useCallback)(e=>{fetch(`${I}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})},[]),An=(0,t.useCallback)(e=>{let r=Math.max(12,Math.min(42,Math.round(Number(e)||15)));ma(r),ko({subtitleSize:r})},[ko]),On=(0,t.useCallback)((e,r,a)=>{let c={width:e??null,height:r??null};Or(c),a&&ko({transcriptW:c.width,transcriptH:c.height})},[ko]),Na=(0,t.useRef)(null),Fn=(0,t.useRef)(null),Bn=e=>{let r=Na.current;return r?Math.round(Math.min(460,Math.max(140,r.width+(e.clientX-r.startX)))):null},ti=e=>{if(e.button!==void 0&&e.button!==0)return;let r=Fn.current;r&&(e.preventDefault(),Na.current={startX:e.clientX,width:r.getBoundingClientRect().width},e.currentTarget.setPointerCapture?.(e.pointerId))},oi=e=>{let r=Bn(e);r!=null&&cr(r)},jn=e=>{if(!Na.current)return;let r=Bn(e);Na.current=null,e.currentTarget.releasePointerCapture?.(e.pointerId),r!=null&&(cr(r),ko({episodeLeftW:r}))},ri=()=>{cr(null),ko({episodeLeftW:null})},ai=()=>ur.current?.click(),ni=async e=>{if(!(!e||!ot)){Jt(!0);try{let r=await cl(e),a=await fetch(`${I}/episodes/${encodeURIComponent(ot)}/cover`,{method:"POST",headers:{"content-type":"image/jpeg"},body:r});if(!a.ok){let c=await a.json().catch(()=>({}));throw new Error(c.error||"\u6362\u5C01\u9762\u5931\u8D25")}await we(),D("\u5C01\u9762\u5DF2\u66F4\u65B0")}catch(r){D(String(r.message||r))}finally{Jt(!1)}}},si=async()=>{if(ot){Jt(!0);try{let e=await fetch(`${I}/episodes/${encodeURIComponent(ot)}/cover`,{method:"DELETE"});if(!e.ok){let r=await e.json().catch(()=>({}));throw new Error(r.error||"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762\u5931\u8D25")}await we(),D("\u5DF2\u6062\u590D\u9ED8\u8BA4\u5C01\u9762")}catch(e){D(String(e.message||e))}finally{Jt(!1)}}},_n=(0,t.useCallback)(()=>{_r(e=>{let r=!e;return fetch(`${I}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({sidebarCollapsed:r})}).catch(()=>{}),r})},[]),D=(0,t.useCallback)(e=>{Ir(e),window.clearTimeout(Dn.current),Dn.current=window.setTimeout(()=>Ir(""),2600)},[]);(0,t.useEffect)(()=>{if(ge!=="listening"&&ge!=="asking")return;Xr(Date.now());let e=window.setInterval(()=>Xr(Date.now()),1e3);return()=>window.clearInterval(e)},[ge]),(0,t.useEffect)(()=>{if(ge!=="listening")return;let e=window.setInterval(()=>qa(Xa.current),200);return()=>window.clearInterval(e)},[ge]),(0,t.useEffect)(()=>{if(ge!=="listening"||Z)return;let e=window.setInterval(()=>{let r=Date.now()-(Zr.current||0);r>6e3&&We.current.length===0?l("\u6CA1\u6536\u5230\u58F0\u97F3\u3002\u7CFB\u7EDF\u8F93\u51FA\u8981\u9009\u300C\u591A\u8F93\u51FA\u8BBE\u5907\u300D\uFF08\u626C\u58F0\u5668 + BlackHole 2ch\uFF09\uFF0C\u53EA\u9009\u626C\u58F0\u5668\u7684\u8BDD\u63D2\u4EF6\u542C\u4E0D\u5230"):r<1500&&l("")},1200);return()=>window.clearInterval(e)},[ge,Z]);let io=(0,t.useCallback)(e=>{fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"update",payload:e})}).catch(()=>{})},[]),Un=(0,t.useCallback)(async()=>{if(!ka.current){ka.current=!0;try{for(;wo.current.length;){let e=wo.current.shift(),r=so.current;if(!r)break;try{let a=await fetch(`${I}/live/segment?session=${encodeURIComponent(r)}&start=${e.start}&end=${e.end}`,{method:"POST",headers:{"content-type":"audio/wav"},body:e.wav}),c=await a.json().catch(()=>({}));if(!a.ok)throw new Error(c.error||a.statusText);if(c.lines?.length){We.current=[...We.current,...c.lines],ro(We.current);let M=We.current,O=M[M.length-1],b=M[M.length-2];io({text:O?.text||"",translation:O?.translations?.zh||O?.translations?.en||"",previous:b?.text||"",previousTranslation:b?.translations?.zh||b?.translations?.en||"",status:"listening",hint:""})}Yt(c.lastError||"")}catch(a){Yt(a.message||String(a))}}}finally{ka.current=!1}}},[io]),$l=(0,t.useCallback)(e=>{Number.isFinite(Number(e.opacity))&&Yr(Number(e.opacity)),Number.isFinite(Number(e.fontSize))&&$n(Number(e.fontSize)),Number.isFinite(Number(e.width))&&Cn(Number(e.width)),io(e),window.clearTimeout(Pn.current),Pn.current=window.setTimeout(()=>{R(`${I}/live/settings`,"PUT",e).catch(()=>{})},600)},[io]),Xo=(0,t.useCallback)(async e=>{Dt("saving");let r=so.current;so.current="",fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{});try{(await R(`${I}/live/stop`,"POST",{session:r,save:!!e})).saved?(yo(),D("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u5728\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u67E5\u770B")):D("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u7ED3\u675F")}catch(a){D(`\u7ED3\u675F\u5B9E\u65F6\u5B57\u5E55\u5931\u8D25\uFF1A${a.message||a}`)}finally{fetch(`${I}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"close"})}).catch(()=>{}),y(!1),Ye(!1),no(!1),xo.current=0,wo.current=[],We.current=[],Dt("idle"),ro([]),_o(""),Yt(""),qo(""),Zt(0)}},[D,yo]),Hn=(0,t.useCallback)(async()=>{if(Z){try{await R(`${I}/live/tap`,"POST",{action:"stop",keep:!0})}catch{}try{let a=await Te(`${I}/live/lines?since=${xo.current}`);Array.isArray(a?.lines)&&a.lines.length&&(We.current=[...We.current,...a.lines],ro(We.current),xo.current=We.current[We.current.length-1]?.id||xo.current)}catch{}We.current.length?await Xo(xr):await Xo(!1);return}let e=kr.current;kr.current=null,e&&await e.stop().catch(()=>{});let r=Date.now()+5e3;for(;(wo.current.length||ka.current)&&Date.now()<r;)await new Promise(a=>setTimeout(a,150));We.current.length&&!d?Dt("asking"):await Xo(We.current.length?xr:!1)},[Xo,d,xr,Z]);(0,t.useEffect)(()=>{if(!Z&&!d||ge!=="listening")return;let e=!1,r=window.setInterval(async()=>{try{let a=await Te(`${I}/live/lines?since=${xo.current}`);if(e)return;if(Z){let c=!1,M=[...We.current];if(Array.isArray(a?.lines)&&a.lines.length){for(let O of a.lines)M.some(b=>b.id===O.id)||M.push(O);c=!0}if(Array.isArray(a?.recent)&&a.recent.length)for(let O of a.recent){let b=M.findIndex(_=>_.id===O.id);b>=0&&O.translations&&JSON.stringify(M[b].translations)!==JSON.stringify(O.translations)&&(M[b]={...M[b],translations:O.translations},c=!0)}c&&(We.current=M,ro(M),xo.current=M[M.length-1]?.id||xo.current),_o(typeof a?.draft=="string"?a.draft:""),["original","bilingual","translation"].includes(a?.displayMode)&&ya(a.displayMode),Number.isFinite(Number(a?.level))&&(Xa.current=Number(a.level),Number(a.level)>.004&&(Zr.current=Date.now())),typeof a?.hint=="string"&&a.hint!==Qt&&l(a.hint),a?.lastError&&Yt(String(a.lastError))}if(a?.alive===!1){let c=kr.current;kr.current=null,c&&c.stop().catch(()=>{}),so.current="",wo.current=[],xo.current=0,We.current=[],ro([]),_o(""),y(!1),Ye(!1),no(!1),Dt("idle"),qo(""),Zt(0),l(""),yo()}}catch{}},500);return()=>{e=!0,window.clearInterval(r)}},[Z,d,ge,Qt,yo]);let ii=(0,t.useCallback)(e=>{["original","bilingual","translation"].includes(e)&&(ya(e),io({displayMode:e}),R(`${I}/live/settings`,"PUT",{displayMode:e}).catch(()=>{}))},[io]),Vn=(0,t.useCallback)(async(e={})=>{try{let r=Number.isFinite(Number(e.opacity))?Number(e.opacity):.78,a=Number.isFinite(Number(e.fontSize))?Number(e.fontSize):18,c=Number.isFinite(Number(e.width))?Number(e.width):780,M=Number.isFinite(Number(e.height))&&Number(e.height)>=88?Number(e.height):0,O=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";Yr(r),$n(a),Cn(c),ya(O);let b=await R(`${I}/live/window`,"POST",{action:"open"});if(b?.ok)return y(!0),io({text:"",status:"listening",hint:"\u542C\u7740\u5462\uFF0C\u64AD\u653E\u58F0\u97F3\u5C31\u4F1A\u51FA\u5B57\u5E55",opacity:r,fontSize:a,width:c,height:M,displayMode:O,saveOnStop:En.current}),!0;y(!1),b?.error&&D(`\u72EC\u7ACB\u5B57\u5E55\u7A97\u6CA1\u6253\u5F00\uFF0C\u5B57\u5E55\u663E\u793A\u5728\u5361\u7247\u91CC\uFF1A${b.error}`)}catch{y(!1)}return!1},[D,io]),li=(0,t.useCallback)(async()=>{if(!(ge==="starting"||ge==="listening")){Yt(""),ro([]),We.current=[],Dt("starting");try{let e=await Te(`${I}/live`);Ka(e.saveOnStop!==!1),En.current=e.saveOnStop!==!1;let r=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";if(ya(r),!e.ready)throw new Error(e.error||"\u6240\u9009\u8BED\u97F3\u8BC6\u522B\u901A\u9053\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5 Podwave \u8BBE\u7F6E");let a=e.deviceId||"",c=e.deviceLabel||"";if(!a){let _=await Is().catch(()=>[]),ve=fn(_);ve&&(a=ve.deviceId,c=ve.label||"")}if(e.tap?.supported!==!1&&e.source!=="browser"){no(!0);try{let _=await R(`${I}/live/tap`,"POST",{target:e.target||"zh",displayMode:r,chunkMs:200});if(_?.ok){Gr(_),Ye(!0),so.current=_.session?.id||"",qo("\u7CFB\u7EDF\u97F3\u9891"),Zt(Date.now()),Dt("listening"),Zr.current=Date.now(),await Vn(e)||no(!1);return}no(!1),D(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${_?.error||"\u672A\u77E5\u539F\u56E0"}`)}catch(_){no(!1),D(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u865A\u62DF\u58F0\u5361\uFF1A${_.message||_}`)}}Ye(!1);let O=await R(`${I}/live/start`,"POST",{target:e.target||"zh",displayMode:r});if(!O?.session?.id)throw new Error("\u5BBF\u4E3B\u6CA1\u7ED9\u51FA\u4F1A\u8BDD id");so.current=O.session.id;let b=await As({deviceId:a,onLevel:_=>{Xa.current=_,_>.004&&(Zr.current=Date.now())},onSegment:_=>{wo.current.length>8&&wo.current.shift(),wo.current.push(_),Un()}});kr.current=b,qo(b.label||c||"\u7CFB\u7EDF\u58F0\u97F3"),Zt(Date.now()),Dt("listening"),Zr.current=Date.now(),await Vn(e),a&&(a!==e.deviceId||(b.label||c)!==e.deviceLabel)&&R(`${I}/live/settings`,"PUT",{deviceId:a,deviceLabel:b.label||c}).catch(()=>{})}catch(e){so.current&&R(`${I}/live/stop`,"POST",{session:so.current,save:!1}).catch(()=>{}),so.current="",kr.current=null,Dt("idle");let r=e.message||String(e);Yt(r),D(`\u5B9E\u65F6\u5B57\u5E55\u6CA1\u8D77\u6765\uFF1A${r}`)}}},[D,ge,Un,io,Ao]),we=(0,t.useCallback)(async()=>{let e=await Te(`${I}/episodes`);return p(e.items||[]),g(e.folders||[]),N(e.folderNames||{}),Y(e.folderTags||[]),H(e.folderTagMap||{}),ye(e.folderColors||{}),Ne(e.progress||{}),vt(e.scan||{running:!1}),e},[]);(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let r=await Te(`${I}/health`).catch(()=>({}));r.mediaBase&&(Ko.current=r.mediaBase);let a=await Te(`${I}/state`);if(e)return;lt(a.settings),g(a.folders||[]),N(a.folderNames||{}),Y(a.folderTags||[]),H(a.folderTagMap||{}),ye(a.folderColors||{});let c=await Te(`${I}/live/lines?since=0`).catch(()=>null);!e&&(c?.alive||c?.windowOpen||c?.running)&&(Ye(!!c?.running),y(!!c?.windowOpen),Zt(Date.now()),Dt("listening"));let M=await we();if(e)return;let O=a.settings?.lastEpisodeId,b=O?(M.items||[]).find(_=>_.id===O):null;if(b){dr(b),zt(b.duration||0);let _=M.progress?.[b.id]?.position||0;Jo.current=_>5?_:0,uo(Jo.current);let ve=Qe.current;ve&&(ve.src=Ko.current?`${Ko.current}/episodes/${b.id}/audio`:`${I}/episodes/${b.id}/audio`,ve.load(),ve.playbackRate=a.settings?.rate||1,ve.volume=a.settings?.volume??.9)}pr(!1),ei.current=!0}catch(r){e||(nt(r.message),pr(!1))}})(),()=>{e=!0}},[we]),(0,t.useEffect)(()=>{if(!Xe.running)return;let e=setInterval(()=>{we().catch(()=>{})},1500);return()=>clearInterval(e)},[Xe.running,we]),(0,t.useEffect)(()=>{let e=!1;if(St(null),pe(null),bt(""),gr(0),!oe?.id)return go("none"),()=>{e=!0};let r=oe.id;return(async()=>{try{let a=await Te(`${I}/episodes/${r}/transcript`);if(e)return;if(go(a.status),Ur(a.status==="queued"||a.status==="running"?a:null),a.status==="done"&&a.transcript){if(St(a.transcript),In.current&&!Ln.current){let c=Object.keys(a.transcript.providers||{}).filter(M=>M&&M!=="_provider")[0]||(a.transcript.lines?.some(M=>M.translations?.zh)?"zh":a.transcript.lines?.some(M=>M.translations?.en)?"en":"");c&&jo(c)}}else a.status==="queued"||a.status==="running"?(gr(a.elapsedMs||0),a.transcript&&St(a.transcript)):a.status==="error"&&bt(a.error||"\u8F6C\u5199\u5931\u8D25");pe(r)}catch(a){e||(bt(a.message),pe(r))}})(),()=>{e=!0}},[oe?.id]),(0,t.useEffect)(()=>{Te(`${I}/translate/settings`).then(ha).catch(()=>{})},[]),(0,t.useEffect)(()=>{let e=!1,r=oe?.id;return!r||!J?(st({status:"none"}),()=>{e=!0}):((async()=>{try{let a=await Te(`${I}/episodes/${r}/translate?target=${J}`);e||st(a)}catch{e||st({status:"none"})}})(),()=>{e=!0})},[oe?.id,J]),(0,t.useEffect)(()=>{if(Be!=="queued"&&Be!=="running")return;let e=!1,r=setInterval(async()=>{let a=ce.current?.id;if(a)try{let c=await Te(`${I}/episodes/${a}/transcript`);if(e)return;go(c.status),Ur(c.status==="queued"||c.status==="running"?c:null),gr(c.elapsedMs||0),(c.status==="queued"||c.status==="running")&&c.transcript?St(c.transcript):c.status==="done"&&c.transcript?(St(c.transcript),vo(!0),we().catch(()=>{}),D("\u8F6C\u5199\u5B8C\u6210")):c.status==="error"&&bt(c.error||"\u8F6C\u5199\u5931\u8D25")}catch{}},2e3);return()=>{e=!0,clearInterval(r)}},[Be,D]),(0,t.useEffect)(()=>{if(Xt.status!=="running"&&Xt.status!=="queued")return;let e=!1,r=async c=>{let M=await Te(`${I}/episodes/${c}/translate?target=${J}`);if(!e){st(M),M.status==="done"&&(we().catch(()=>{}),D("\u7FFB\u8BD1\u5B8C\u6210"));try{let O=await Te(`${I}/episodes/${c}/transcript`);!e&&O.transcript&&St(O.transcript)}catch{}}},a=setInterval(()=>{let c=ce.current?.id;c&&r(c).catch(()=>{})},2e3);return()=>{e=!0,clearInterval(a)}},[Xt.status,J,D]);let Go=(0,t.useMemo)(()=>Tt.filter(e=>e.status==="queued"||e.status==="running"),[Tt]),Wn=(0,t.useMemo)(()=>Tt.filter(e=>e.status==="running").length,[Tt]),qn=(0,t.useMemo)(()=>Tt.filter(e=>e.status==="queued").length,[Tt]),Kn=(0,t.useMemo)(()=>{let e=r=>r==="running"?0:r==="queued"?1:2;return[...Tt].sort((r,a)=>{let c=e(r.status),M=e(a.status);if(c!==M)return c-M;if(c<=1){let O=(r.queuedAt||r.startedAt||0)-(a.queuedAt||a.startedAt||0);return O!==0?O:String(r.key||"").localeCompare(String(a.key||""))}return(a.updatedAt||0)-(r.updatedAt||0)})},[Tt]),Jn=Go.length>0,Xn=(0,t.useCallback)(async()=>{let e=await Te(`${I}/jobs`);return Hr(e.items||[]),e.items||[]},[]);(0,t.useEffect)(()=>{let e=!1,r=async()=>{try{let c=await Te(`${I}/jobs`);e||Hr(c.items||[])}catch{}};r();let a=setInterval(r,br||Jn?2500:2e4);return()=>{e=!0,clearInterval(a)}},[br,Jn]),(0,t.useEffect)(()=>{let e=new Set(Tt.filter(a=>(a.type==="transcribe"||a.type==="translate")&&a.status==="done").map(a=>`${a.key}:${a.finishedAt||""}`));if(F.current===null){F.current=e;return}let r=!1;for(let a of e)if(!F.current.has(a)){r=!0;break}F.current=e,r&&we().catch(()=>{})},[Tt,we]);let Yo=(0,t.useCallback)((e,r,a,c=!1)=>{if(!e)return;let M=Date.now();!c&&M-Tn.current<4e3||(Tn.current=M,R(`${I}/progress/${e}`,"PUT",{position:r,duration:a}).catch(()=>{}),Ne(O=>({...O,[e]:{position:r,duration:a,updatedAt:M}})))},[]),No=(0,t.useCallback)(e=>{lt(r=>({...r,...e})),R(`${I}/settings`,"PATCH",e).catch(()=>{})},[]);(0,t.useEffect)(()=>{if(!It||!oe||Ar!==oe.id||ht?.realtime===!1||ht?.provider==="local"||Be==="done"||Be==="queued"||Be==="running"||le&&!le.partial)return;let e=oe.id;fa.current.has(e)||(fa.current.add(e),R(`${I}/episodes/${e}/transcribe`,"POST",{realtime:!0}).then(r=>{r?.status==="queued"&&go("queued")}).catch(()=>{}))},[It,oe,Ar,le,Be,ht]);let Qr=(0,t.useCallback)(async()=>{let e=ce.current;if(!e)return;bt(""),vo(!0);let r=Sn.current,a=!!r&&!r.partial;if(a){let c=Array.isArray(r.lines)?r.lines.length:0,M=(ht?.provider||"api")==="api",O=[`\u91CD\u65B0\u8F6C\u5199\u8FD9\u4E00\u96C6\uFF1F\u73B0\u6709\u5B57\u5E55\uFF08${c} \u884C\uFF09\u4F1A\u88AB\u8986\u76D6\u3002`,"",M?"\u8D70\u4E91\u7AEF\u8F6C\u5199\uFF0C\u4F1A\u91CD\u65B0\u8BA1\u8D39\u4E00\u6B21\u3002":"\u8D70\u672C\u5730\u6A21\u578B\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u82B1\u94B1\uFF0C\u4F46\u4F1A\u5360 CPU/GPU\u3002"].join(`
`);if(!await ut({title:"\u91CD\u65B0\u8F6C\u5199",message:O,confirmLabel:"\u91CD\u65B0\u8F6C\u5199"}))return}try{let c=await R(`${I}/episodes/${e.id}/transcribe`,"POST",a?{force:!0}:{});go(c.status||"queued"),a&&D("\u91CD\u65B0\u8F6C\u5199\u5DF2\u5F00\u59CB")}catch(c){bt(c.message)}},[D,ht]),di=(0,t.useCallback)(()=>{if(ot){fr(e=>!e);return}if(Mt){vo(!1);return}if(le||Be==="queued"||Be==="running"){vo(!0);return}Qr()},[ot,Mt,le,Be,Qr]),Ga=(0,t.useCallback)(async()=>{if(ce.current)try{await R(`${I}/episodes/${ce.current.id}/transcribe/cancel`,"POST",{}),D("\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026")}catch(e){bt(e.message)}},[D]),Ya=(0,t.useCallback)(async(e,r)=>{try{if(r==="cancel")if(e.type==="translate")(await R(`${I}/episodes/${e.episodeId}/translate/cancel`,"POST",{target:e.target||"zh"}))?.status==="none"?D("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):D("\u5DF2\u53D6\u6D88\u7FFB\u8BD1");else{let c=await R(`${I}/episodes/${e.episodeId}/transcribe/cancel`,"POST",{});c?.status==="none"?D("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):D(c?.status==="cancelling"?"\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026":"\u5DF2\u53D6\u6D88\u8F6C\u5199")}else r==="retry"?e.type==="translate"?await R(`${I}/episodes/${e.episodeId}/translate`,"POST",{target:e.target||"zh"}):await R(`${I}/episodes/${e.episodeId}/transcribe`,"POST",{resume:!0,...typeof e.translate=="boolean"?{translate:e.translate}:{},...e.translateTarget?{target:e.translateTarget}:{}}):r==="clear"&&await R(`${I}/jobs`,"DELETE",{key:e.key})}catch(c){D(`\u64CD\u4F5C\u5931\u8D25\uFF1A${c.message}`)}let a=await Te(`${I}/jobs`).catch(()=>({items:[]}));Hr(a.items||[])},[D]),Ft=(0,t.useCallback)(async(e,{force:r=!1,translate:a,target:c="",openJobs:M=!1}={})=>{let O=[...new Set(e)];if(!O.length)return null;try{let b={ids:O,...r?{force:!0}:{},...typeof a=="boolean"?{translate:a}:{},...c?{target:c}:{}},_=await R(`${I}/transcribe/batch`,"POST",b);if(await Xn().catch(()=>{}),_.queued>0&&M&&ho(!0),_.queued===0&&_.errors?.length){let ve=_.errors[0]?.error||"\u8F6C\u5199\u542F\u52A8\u5931\u8D25";nt(ve),D(ve)}else D(`\u5DF2\u542F\u52A8 ${_.queued} \u96C6\u4EFB\u52A1${_.skipped?`\uFF0C\u8DF3\u8FC7 ${_.skipped} \u96C6`:""}${_.errors?.length?`\uFF0C\u5931\u8D25 ${_.errors.length} \u96C6`:""}`);return to([]),Ho(!1),_}catch(b){return D(b.message),null}},[D,Xn]),Gn=(0,t.useCallback)(e=>{to(r=>r.includes(e)?r.filter(a=>a!==e):[...r,e])},[]),$o=(0,t.useCallback)(async(e,r,a)=>{try{let c=await R(`${I}${e}`,r,a||{});return c?.transcript&&St(c.transcript),c}catch(c){return D(c.message),null}},[D]),Yn=(0,t.useCallback)(e=>{Vo(e.id),oo(e.text),Wr([])},[]),Zn=(0,t.useCallback)(async e=>{if(!le)return;await $o(`/episodes/${le.id}/transcript/lines/${e??bo}`,"PUT",{text:Wo})&&(Vo(null),D("\u8FD9\u4E00\u884C\u5DF2\u4FDD\u5B58"))},[le,bo,Wo,$o,D]),Qn=(0,t.useCallback)(async(e,r)=>{if(!le)return;await $o(`/episodes/${le.id}/transcript/lines/${e??bo}/split`,"POST",{offset:r})&&(Vo(null),D("\u5DF2\u62C6\u6210\u4E24\u884C"))},[le,bo,$o,D]),Rn=(0,t.useCallback)(async e=>{if(!le)return;await $o(`/episodes/${le.id}/transcript/lines/${e}/merge`,"POST",{})&&D("\u5DF2\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76")},[le,$o,D]),es=(0,t.useCallback)(async()=>{if(!le)return;let e=await $o(`/episodes/${le.id}/transcript/resegment`,"POST",{});e&&(e.cleared?(st({status:"none",missing:e.after}),D(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C\uFF0C\u65E7\u8BD1\u6587\u5DF2\u5907\u4EFD\uFF0C\u9700\u8981\u91CD\u65B0\u7FFB\u8BD1`)):D(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C`))},[le,$o,D]),ts=(0,t.useCallback)(async()=>{if(le)try{let e=await Te(`${I}/episodes/${le.id}/transcript/validate`);Wr(e.issues||[]),D(e.ok?"\u5B57\u5E55\u6821\u9A8C\u901A\u8FC7":`\u53D1\u73B0 ${(e.issues||[]).length} \u4E2A\u95EE\u9898`)}catch(e){D(e.message)}},[le,D]),$a=(0,t.useCallback)(async()=>{let e=ce.current?.id;if(!e)return;let r=await Te(`${I}/episodes/${e}/transcript`);r.transcript&&St(r.transcript)},[]),Ca=(0,t.useCallback)(async(e=!1)=>{let r=ce.current?.id,a=J;if(!(!r||!a)&&!(!e&&(Xt.status==="running"||Xt.status==="queued"))){st({status:"running"});try{let c=await R(`${I}/episodes/${r}/translate`,"POST",{target:a,force:e});st(c),c.skipped?D(c.reason||"\u8FD9\u4E00\u96C6\u4E0D\u9700\u8981\u7FFB\u8BD1"):c.status==="done"&&(await $a(),D(e?"\u91CD\u65B0\u7FFB\u8BD1\u5B8C\u6210":"\u7FFB\u8BD1\u5B8C\u6210"))}catch(c){st(M=>({...M,status:"error",error:c.message}))}}},[J,Xt.status,$a,D]),os=(0,t.useCallback)(()=>Ca(!1),[Ca]),rs=(0,t.useCallback)(async()=>{await ut({title:"\u91CD\u65B0\u7FFB\u8BD1\u6574\u7BC7",message:`\u73B0\u6709\u7684 ${J==="en"?"English":"\u4E2D\u6587"} \u8BD1\u6587\u4F1A\u88AB\u5168\u90E8\u8986\u76D6\u91CD\u7FFB\u4E00\u904D\uFF0C\u6309\u6574\u7BC7\u8BA1\u8D39\u3002
\u53EA\u60F3\u6539\u67D0\u4E00\u884C\u7684\u8BDD\uFF0C\u70B9\u90A3\u4E00\u884C\u7684 \u270E\uFF0C\u91CC\u9762\u6709\u300C\u91CD\u7FFB\u300D\u3002`,confirmLabel:"\u8986\u76D6\u91CD\u7FFB"})&&Ca(!0)},[Ca,J]),as=(0,t.useCallback)(async e=>{let r=ce.current?.id;if(!(!r||!J||!e?.id))try{await R(`${I}/episodes/${r}/translate/line`,"POST",{lineId:e.id,target:J}),await $a(),D("\u8FD9\u4E00\u884C\u5DF2\u91CD\u7FFB")}catch(a){D(a.message||"\u91CD\u7FFB\u5931\u8D25")}},[J,$a,D]),ns=(0,t.useCallback)(e=>{let r=e||"";jo(r),ko({translateTarget:r})},[ko]),pi=async()=>{if(se?.eid)try{await fetch(`${I}/xyz/open-web`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:`https://www.xiaoyuzhoufm.com/episode/${se.eid}`})})}catch{D("\u65E0\u6CD5\u6253\u5F00\u6D4F\u89C8\u5668")}},ss=(0,t.useCallback)(e=>{let r=!e.favorite;p(a=>a.map(c=>c.id===e.id?{...c,favorite:r}:c)),R(`${I}/episodes/${e.id}/favorite`,"PUT",{favorite:r}).catch(a=>D(a.message))},[D]),is=async e=>{if(e.length&&await ut({title:"\u79FB\u9664\u5355\u96C6",message:`\u4ECE\u64AD\u653E\u5668\u79FB\u9664 ${e.length} \u96C6\uFF1F\u53EA\u5220\u7D22\u5F15\uFF0C\u4E0D\u4F1A\u52A8\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})){for(let r of e)try{await fetch(`${I}/episodes/${r}`,{method:"DELETE"})}catch{}p(r=>r.filter(a=>!e.includes(a.id))),to([]),e.includes(ot)&&ft(null),D(`\u5DF2\u79FB\u9664 ${e.length} \u96C6\uFF0C\u6E90\u6587\u4EF6\u672A\u52A8`)}},Et=(0,t.useMemo)(()=>{let e=[...s];return Po==="title"?e.sort((r,a)=>r.title.localeCompare(a.title,"zh-Hans-CN")):Po==="duration"?e.sort((r,a)=>(a.duration||0)-(r.duration||0)):e.sort((r,a)=>a.mtime-r.mtime),e},[s,Po]),Co=V?Pr:"",za=(0,t.useMemo)(()=>V?s.filter(e=>e.root===V):[],[s,V]),Nr=(0,t.useMemo)(()=>V?Us(za,Co):[],[za,V,Co]),ze=(0,t.useMemo)(()=>Ve&&B.find(e=>e.id===Ve)||null,[Ve,B]),Bt=(0,t.useMemo)(()=>ze?u.filter(e=>ee[e]===ze.id):[],[ze,u,ee]),Sa=(0,t.useMemo)(()=>new Set(Bt),[Bt]),ls=(0,t.useMemo)(()=>{let e=ze?Bt:u,r=new Set(e.map(a=>de[a]).filter(Boolean));return Ut.filter(a=>r.has(a.id))},[ze,Bt,u,de]),ds=(0,t.useMemo)(()=>Ve?_a.filter(e=>e.id!=="workspace"):_a,[Ve]),Rr=ds.some(e=>e.id===ir)?ir:"none",ci=(0,t.useCallback)(e=>{lr(e),Lr({});try{window.localStorage.setItem("podwave:groupBy",e)}catch{}},[]),wt=(0,t.useMemo)(()=>{let e=Ct.trim().toLowerCase(),r=Et.filter(a=>{if(V&&a.root!==V)return!1;if(V){if((a.rel||"")!==Co)return!1}else if(Ve&&(!a.root||!Sa.has(a.root)))return!1;if(e&&!`${a.title} ${a.artist} ${a.album}`.toLowerCase().includes(e))return!1;let M=X[a.id]?.position||0,O=a.duration||0,b=O?M/O:0;return Ae==="inprogress"?M>5&&b<.97:Ae==="finished"?b>=.97:qt==="unheard"?M<=5:qt==="transcribed"?!!a.hasTranscript:qt==="translated"?!!a.hasTranslation:qt==="favorites"?!!a.favorite:!0});return!V&&!Ve&&dt&&(r=Js(r,dt,B,ee)),!V&&Kt&&(r=Ks(r,Kt,de)),r},[Et,Ct,Ae,qt,X,V,Ve,Sa,Co,dt,Kt,B,ee,de]),ps=(0,t.useMemo)(()=>!V&&Rr!=="none"?Xs(wt,{groupBy:Rr,folders:ze?Bt:u,folderTags:B,folderTagMap:ee,folderColors:de,folderNames:f,fallbackFolderLabel:or}):[],[V,Rr,wt,ze,Bt,u,B,ee,de,f]),Zo=(0,t.useMemo)(()=>wt.filter(e=>!e.hasTranscript||e.partialTranscript),[wt]),Za=(0,t.useMemo)(()=>s.filter(e=>{let r=X[e.id];return!r||!r.position||r.position<5?!1:e.duration?r.position/e.duration<.97:!0}).sort((e,r)=>(X[r.id]?.updatedAt||0)-(X[e.id]?.updatedAt||0)),[s,X]),cs=(0,t.useMemo)(()=>Za.slice(0,4),[Za]),ui=(0,t.useMemo)(()=>s.reduce((e,r)=>e+(r.duration||0),0),[s]),gi=Math.round(ui/3600*10)/10,Qo=(0,t.useCallback)(e=>e&&f[e]||or(e),[f]),$r=(0,t.useMemo)(()=>V?Hs(Qo(V),Co):[],[V,Qo,Co]),zo=V?$r.length>1?$r[$r.length-1].label:Qo(V):ze?ze.name:Ae==="inprogress"?"\u7EE7\u7EED\u6536\u542C":Ae==="finished"?"\u5DF2\u64AD\u5B8C":Ae==="xyz"?"\u5C0F\u5B87\u5B99":Ae==="live"?"\u5B9E\u65F6\u8BB0\u5F55":"\u5168\u90E8\u5355\u96C6",Cr=(0,t.useMemo)(()=>new Set(Go.filter(e=>e.type==="transcribe").map(e=>e.episodeId)),[Go]),xe=(0,t.useMemo)(()=>V?Vs(za,Co):ze?s.filter(e=>e.root&&Sa.has(e.root)):[],[V,za,Co,ze,s,Sa]),Rt=(0,t.useMemo)(()=>xe.filter(e=>Cr.has(e.id)),[xe,Cr]),xt=(0,t.useMemo)(()=>xe.filter(e=>(!e.hasTranscript||e.partialTranscript)&&!Cr.has(e.id)),[xe,Cr]),lo=J==="en"||ne?.target==="en"?"en":"zh",Ro=lo==="en"?"\u82F1\u6587":"\u4E2D\u6587",us=(0,t.useMemo)(()=>new Set(Go.filter(e=>e.type==="translate"&&(e.target||"zh")===lo).map(e=>e.episodeId)),[Go,lo]),yt=(0,t.useMemo)(()=>xe.filter(e=>Cr.has(e.id)||us.has(e.id)?!1:!e.hasTranscript||e.partialTranscript?!0:!(e.translations||[]).includes(lo)),[xe,Cr,us,lo]),se=ot?s.find(e=>e.id===ot)||(oe?.id===ot?oe:null):null,vi=Lo?"\u6B63\u5728\u8BFB\u53D6\u5A92\u4F53\u5E93\u2026":Ae==="live"?`${At.length} \u6761\u5DF2\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55`:Xe.running?"\u6B63\u5728\u626B\u63CF\u6587\u4EF6\u5939\u2026":V?`${wt.length} \u96C6${Nr.length?` \xB7 ${Nr.length} \u4E2A\u5B50\u6587\u4EF6\u5939`:""} \xB7 \u53EA\u770B\u8FD9\u4E00\u5C42`:ze?`${wt.length} \u96C6 \xB7 ${Bt.length} \u4E2A\u6587\u4EF6\u5939 \xB7 \u903B\u8F91\u5DE5\u4F5C\u533A\uFF08\u4E0D\u6539\u53D8\u672C\u5730\u8DEF\u5F84\uFF09`:`${wt.length} \u96C6 \xB7 \u5171 ${gi} \u5C0F\u65F6 \xB7 ${u.length} \u4E2A\u6587\u4EF6\u5939`,Cl=(0,t.useMemo)(()=>oe?Et.findIndex(e=>e.id===oe.id):-1,[Et,oe]),zr=(0,t.useCallback)(()=>{let e=Qe.current;if(e){if(!ce.current){let r=wt[0]||Et[0];r&&er(r,!0);return}e.paused?e.play().catch(()=>{}):e.pause()}},[wt,Et]),er=(0,t.useCallback)((e,r=!0)=>{let a=Qe.current;if(!a||!e)return;if(ce.current&&ce.current.id===e.id){r&&zr();return}ce.current&&!a.ended&&a.currentTime>1&&Yo(ce.current.id,a.currentTime,a.duration||Ot.current,!0),ce.current=e,dr(e),ft(O=>O&&e.id),zt(e.duration||0);let c=X[e.id]?.position||0,M=c>5&&(!e.duration||c<e.duration-10)?c:0;Jo.current=M,uo(M),e.source==="xyz"?a.src=Ko.current?`${Ko.current}/xyz/${e.id.slice(3)}/audio`:`${I}/episodes/${e.id}/audio`:a.src=Ko.current?`${Ko.current}/episodes/${e.id}/audio`:`${I}/episodes/${e.id}/audio`,a.load(),a.playbackRate=yr.current.rate||1,a.volume=yr.current.volume??.9,r&&a.play().catch(()=>{}),No({lastEpisodeId:e.id})},[X,Yo,No,zr]),fi=(0,t.useCallback)(async e=>{let r=e.public?`${I}/xyz/public/play`:`${I}/xyz/episodes/${encodeURIComponent(e.eid)}/play`,a=e.public?{pid:e.pid,eid:e.eid}:{},c=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(a)}),M=await c.json().catch(()=>({}));if(!c.ok)throw new Error(M.error||"\u6253\u5F00\u5355\u96C6\u5931\u8D25");await we(),er(M.item,!0)},[we,er]);(0,t.useEffect)(()=>{let e=Ct.trim();if(e.length<2){Ht([]);return}let r=window.setTimeout(()=>{Te(`${I}/search?q=${encodeURIComponent(e)}`).then(a=>Ht(Array.isArray(a.items)?a.items:[])).catch(()=>Ht([]))},250);return()=>window.clearTimeout(r)},[Ct]);let ea=(0,t.useCallback)((e,r=!0)=>{e&&(er(e,r),ft(e.id))},[er]),jt=(0,t.useCallback)(e=>{let r=Qe.current;if(!r||!ce.current)return;let a=Number(e);if(!Number.isFinite(a))return;let c=Number(Ot.current)||0,M=Number.isFinite(r.duration)&&r.duration>0?r.duration:c,O=Math.max(0,M>0?Math.min(a,M):a);try{r.currentTime=O}catch{Jo.current=O;return}uo(O),Yo(ce.current.id,O,M||c,!0)},[Yo]),mi=(0,t.useCallback)(e=>{let r=s.find(a=>a.id===e.episodeId);if(r){if(ce.current?.id===e.episodeId){jt(e.start),ft(r.id);return}Jo.current=e.start,ea(r,!1)}},[s,ea,jt]),gs=(0,t.useCallback)(e=>{let r=zn.current;if(!r)return null;let a=r.getBoundingClientRect();return a.width?Math.min(1,Math.max(0,(e.clientX-a.left)/a.width)):null},[]),Ma=(0,t.useCallback)(e=>{let r=gs(e),a=Number.isFinite(Ot.current)&&Ot.current>0?Ot.current:Number.isFinite(Qe.current?.duration)?Qe.current.duration:0;r==null||!a||jt(r*a)},[gs,jt]),hi=(0,t.useCallback)(e=>{e.preventDefault(),Ja.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}Ma(e)},[Ma]),bi=(0,t.useCallback)(e=>{Ja.current&&Ma(e)},[Ma]),vs=(0,t.useCallback)(e=>{Ja.current=!1;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},[]),wi=(0,t.useCallback)(e=>{let r=Qe.current;if(!r)return;let a=e.shiftKey?30:5;e.key==="ArrowLeft"&&(e.preventDefault(),jt((r.currentTime||0)-a)),e.key==="ArrowRight"&&(e.preventDefault(),jt((r.currentTime||0)+a)),e.key==="Home"&&(e.preventDefault(),jt(0)),e.key==="End"&&(e.preventDefault(),jt(Number.isFinite(r.duration)?r.duration:0))},[jt]),ta=(0,t.useCallback)(e=>{let r=Qe.current;if(!r||!ce.current)return;let a=Math.max(0,Math.min((r.currentTime||0)+e,(r.duration||Ot.current||0)-1));r.currentTime=a,uo(a)},[]),Qa=(0,t.useCallback)(e=>{if(!Et.length)return;let a=((ce.current?Et.findIndex(c=>c.id===ce.current.id):-1)+e+Et.length)%Et.length;er(Et[a],!0)},[Et,er]),xi=(0,t.useCallback)(e=>{let r=Qe.current;r&&(r.playbackRate=e),No({rate:e}),j(!1)},[No]);(0,t.useEffect)(()=>{if(!Le)return;let e=r=>{r.type==="keydown"&&r.key!=="Escape"||r.type==="pointerdown"&&r.target.closest?.(".rate-wrap")||j(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Le]),(0,t.useEffect)(()=>{if(!q)return;let e=()=>{let a=Math.max(0,Math.round((q-Date.now())/1e3));if(Mo(a),a<=0){let c=Qe.current;c&&!c.paused&&c.pause(),$t(0),h(0),D("\u7761\u7720\u5B9A\u65F6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C")}};e();let r=window.setInterval(e,1e3);return()=>window.clearInterval(r)},[q,D]),(0,t.useEffect)(()=>{if(!To)return;let e=r=>{r.type==="keydown"&&r.key!=="Escape"||r.type==="pointerdown"&&r.target.closest?.(".sleep-wrap")||Do(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[To]);let Ra=(0,t.useCallback)(e=>{if(Do(!1),e==="off"){$t(0),h(0),Mo(0);return}if(e==="end"){$t(0),h(-1),Mo(0),D("\u672C\u96C6\u64AD\u5B8C\u81EA\u52A8\u6682\u505C");return}h(e),$t(Date.now()+e*6e4),D(`\u5C06\u5728 ${e} \u5206\u949F\u540E\u6682\u505C`)},[D]),Ta=(0,t.useCallback)(e=>{let r=Math.max(0,Math.min(1,e)),a=Qe.current;a&&(a.volume=r),No({volume:r})},[No]),yi=(0,t.useCallback)(()=>{let e=Qe.current,r=yr.current.volume>0?0:.9;e&&(e.volume=r),No({volume:r})},[No]),ki=()=>{let e=Qe.current;if(!e||!ce.current)return;let r=performance.now();r-(Mn.current||0)<400||(Mn.current=r,uo(e.currentTime),Yo(ce.current.id,e.currentTime,e.duration||Ot.current))},Ni=()=>{let e=Qe.current,r=ce.current;if(!e||!r)return;let a=Number.isFinite(e.duration)?e.duration:r.duration||0;zt(a);let c=Jo.current;Jo.current=0,c>0&&c<a-1&&(e.currentTime=c,uo(c))},$i=()=>{let e=Qe.current;if(ce.current&&Yo(ce.current.id,e?.duration||Ot.current||0,e?.duration||Ot.current||0,!0),Fe===-1){h(0),$t(0),Mo(0),D("\u672C\u96C6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C");return}Qa(1)},fs=(0,t.useMemo)(()=>{let e=new Map;for(let r of s)r?.root&&e.set(r.root,(e.get(r.root)||0)+1);return e},[s]),Ci=async()=>{await R(`${I}/scan`,"POST",{}),await we(),D("\u6B63\u5728\u91CD\u65B0\u626B\u63CF\u5A92\u4F53\u5E93")},zi=async e=>{await R(`${I}/folders`,"POST",{path:e}),await we(),D("\u5DF2\u6DFB\u52A0\u6587\u4EF6\u5939\uFF0C\u6B63\u5728\u626B\u63CF")},Si=async()=>{let e=await fetch(`${I}/pick-folder`,{method:"POST",headers:{"content-type":"application/json"},body:"{}"}),r=await e.json().catch(()=>({}));if(!e.ok)throw new Error(r.error||"\u6253\u5F00\u7CFB\u7EDF\u9009\u62E9\u5668\u5931\u8D25");return r},Mi=e=>{if(te.current)return;let r=[...e.dataTransfer?.types||[]];r.includes(ar)||!r.includes("Files")||(e.preventDefault(),Uo||mo(!0))},Ti=e=>{e.currentTarget.contains(e.relatedTarget)||mo(!1)},ms=async e=>{let r=[...e?.files||[]],a=r.map(k=>k.path).filter(k=>typeof k=="string"&&k),c=String(e?.getData("text/uri-list")||"").split(/\r?\n/).map(k=>k.trim()).filter(k=>k.startsWith("file://")).map(k=>decodeURIComponent(k.replace(/^file:\/\//,""))),M=[...new Set([...a,...c])];if(M.length){try{let k=await R(`${I}/import/paths`,"POST",{paths:M});await we(),D(k.added?`\u5DF2\u6DFB\u52A0 ${k.added} \u4E2A\u6587\u4EF6\u5939`:"\u8FD9\u4E9B\u6587\u4EF6\u5939\u5DF2\u7ECF\u5728\u5A92\u4F53\u5E93\u91CC\u4E86")}catch(k){nt(k.message)}return}let O=r.filter(k=>k.size>0);if(!O.length){D("\u62D6\u8FDB\u6765\u7684\u662F\u6587\u4EF6\u5939\uFF0C\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D");return}let b=`drop-${Date.now()}`,_="",ve=0;for(let k of O)try{let qe=await fetch(`${I}/import/upload?name=${encodeURIComponent(k.name)}&batch=${b}`,{method:"POST",body:k}),Sr=await qe.json();qe.ok&&(_=Sr.folder||_,ve+=1)}catch{}if(_)try{await R(`${I}/folders`,"POST",{path:_})}catch{}await we(),D(ve?`\u5DF2\u5BFC\u5165 ${ve} \u4E2A\u97F3\u9891`:"\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},Di=async e=>{if(e.preventDefault(),mo(!1),te.current)return;let r=[...e.dataTransfer?.types||[]];r.includes(ar)||!r.includes("Files")||await ms(e.dataTransfer)},Ei=(0,t.useCallback)(e=>{w.current=!1,$(e),z(f[e]||or(e))},[f]),en=(0,t.useCallback)(()=>{w.current=!0,$(""),z("")},[]),tn=(0,t.useCallback)(async(e,r)=>{if(w.current)return;w.current=!0,$(""),z("");let a=String(r||"").trim().slice(0,80),c=f[e]||"",M=or(e);if(!c&&a===M||c&&a===c||!c&&!a)return;let O=a===M?"":a;try{let b=await R(`${I}/folders`,"PATCH",{path:e,name:O});N(b.folderNames||{}),D(O?`\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${O}\u300D`:"\u5DF2\u6062\u590D\u9ED8\u8BA4\u6587\u4EF6\u5939\u540D\u79F0")}catch(b){nt(b.message)}},[f,D]),hs=async(e,r={})=>{if(!(!r?.skipConfirm&&!await ut({title:"\u79FB\u9664\u6587\u4EF6\u5939",message:`\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8FD9\u4E2A\u6587\u4EF6\u5939\uFF1F
${e}

\u4E0D\u4F1A\u5220\u9664\u4F60\u7684\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})))try{let a=await R(`${I}/folders`,"DELETE",{path:e});eo(c=>c===e?"":c),fe(c=>c===e?"":c),v===e&&en(),a?.folderNames&&N(a.folderNames),a?.folderTags&&Y(a.folderTags),a?.folderTagMap&&H(a.folderTagMap),a?.folderColors&&ye(a.folderColors),await we(),D("\u5DF2\u79FB\u9664\u6587\u4EF6\u5939")}catch(a){nt(a.message)}};(0,t.useEffect)(()=>{if(!Oe)return;let e=a=>{a.target?.closest?.(".folder-meta-popover, .slot-bar, .folder-tag-btn")||fe("")},r=a=>{a.key==="Escape"&&fe("")};return window.addEventListener("pointerdown",e),window.addEventListener("keydown",r),()=>{window.removeEventListener("pointerdown",e),window.removeEventListener("keydown",r)}},[Oe]);let oa=(0,t.useMemo)(()=>Ws(u,B,ee),[u,B,ee]),bs=(0,t.useCallback)(async(e,r)=>{ye(a=>{let c={...a};return r?c[e]=r:delete c[e],c});try{let a=await R(`${I}/folders`,"PATCH",{path:e,color:r});a?.folderColors&&ye(a.folderColors)}catch(a){await we().catch(()=>{}),nt(a.message)}},[we]),Da=(0,t.useCallback)(async(e,r)=>{H(a=>{let c={...a};return r?c[e]=r:delete c[e],c}),r&&me(a=>a[r]?{...a,[r]:!1}:a);try{let a=await R(`${I}/folders`,"PATCH",{path:e,tagId:r});a?.folderTagMap&&H(a.folderTagMap)}catch(a){await we().catch(()=>{}),nt(a.message)}},[we]),Pi=(0,t.useCallback)(async e=>{e?.preventDefault?.();let r=Ee.trim().slice(0,40);if(!r){D("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u533A\u540D\u79F0");return}try{let a=await R(`${I}/folder-tags`,"POST",{name:r,color:re});Y(a.folderTags||[]),H(a.folderTagMap||{}),_e(""),he(!1);let c=Ut.findIndex(O=>O.id===re);be(Ut[(c+1)%Ut.length].id);let M=L;U(""),M&&a.tag?.id?(await Da(M,a.tag.id),D(`\u5DF2\u521B\u5EFA\u5DE5\u4F5C\u533A\u300C${r}\u300D\u5E76\u5F52\u5165\u6587\u4EF6\u5939`)):D(`\u5DF2\u521B\u5EFA\u5DE5\u4F5C\u533A\u300C${r}\u300D`)}catch(a){nt(a.message)}},[Ee,re,L,Da,D]),Li=(0,t.useCallback)(e=>{Ue.current=!1,ke(e.id),$e(e.name),Pe("")},[]),Ea=(0,t.useCallback)(()=>{Ue.current=!0,ke(""),$e("")},[]),on=(0,t.useCallback)(async(e,r)=>{if(Ue.current)return;Ue.current=!0,ke(""),$e("");let a=String(r||"").trim().slice(0,40);if(!(!a||a===e.name))try{let c=await R(`${I}/folder-tags/${encodeURIComponent(e.id)}`,"PATCH",{name:a});Y(c.folderTags||[]),H(c.folderTagMap||{}),D(`\u5DE5\u4F5C\u533A\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${a}\u300D`)}catch(c){nt(c.message)}},[D]),Ii=(0,t.useCallback)(async(e,r)=>{Pe(""),Y(a=>a.map(c=>c.id===e?{...c,color:r}:c));try{let a=await R(`${I}/folder-tags/${encodeURIComponent(e)}`,"PATCH",{color:r});Y(a.folderTags||[])}catch(a){await we().catch(()=>{}),nt(a.message)}},[we]),Ai=(0,t.useCallback)(async(e,r)=>{if(!(r>0&&!await ut({title:"\u5220\u9664\u5DE5\u4F5C\u533A",message:`\u5220\u9664\u5DE5\u4F5C\u533A\u300C${e.name}\u300D\uFF1F
\u91CC\u9762\u7684 ${r} \u4E2A\u6587\u4EF6\u5939\u4F1A\u56DE\u5230\u300C\u672A\u5F52\u7C7B\u300D\uFF0C\u672C\u5730\u6587\u4EF6\u4E0D\u4F1A\u88AB\u79FB\u52A8\u6216\u5220\u9664\u3002`,confirmLabel:"\u5220\u9664\u5DE5\u4F5C\u533A",danger:!0})))try{let a=await R(`${I}/folder-tags/${encodeURIComponent(e.id)}`,"DELETE");Y(a.folderTags||[]),H(a.folderTagMap||{}),Ke===e.id&&Pe(""),ae===e.id&&Ea(),dt===e.id&&Me(""),Ve===e.id&&Vt(""),D(`\u5DF2\u5220\u9664\u5DE5\u4F5C\u533A\u300C${e.name}\u300D`)}catch(a){nt(a.message)}},[Ke,ae,dt,Ve,Ea,D]),tr=(0,t.useCallback)(e=>{x(r=>r===e||r&&e&&r.type===e.type&&r.folder===e.folder&&r.position===e.position&&r.tagId===e.tagId?r:e)},[]),rn=(0,t.useCallback)(()=>{te.current="",Je(""),x(null)},[]),ws=(0,t.useCallback)(async e=>{let r=qs(u,ee,e);if(r.changed){g(r.folders),H(r.folderTagMap),r.tagId&&me(a=>a[r.tagId]?{...a,[r.tagId]:!1}:a);try{let a=await R(`${I}/folders/order`,"PUT",{folders:r.folders,move:{path:e.folder,tagId:r.tagId}});Array.isArray(a.folders)&&g(a.folders),a.folderTagMap&&H(a.folderTagMap),Array.isArray(a.folderTags)&&Y(a.folderTags),a.folderColors&&ye(a.folderColors)}catch(a){await we().catch(()=>{}),nt(a.message)}}},[u,ee,we]),Pa=(e,r)=>{te.current&&(e.preventDefault(),e.stopPropagation(),e.dataTransfer.dropEffect="move",tr(r))},La=(e,r)=>{if(!te.current&&![...e.dataTransfer?.types||[]].includes(ar))return;e.preventDefault(),e.stopPropagation();let a=te.current||e.dataTransfer.getData(ar);rn(),a&&ws({folder:a,targetTagId:r})},an=e=>{let r=fs.get(e)||0,a=v===e,c=Oe===e,M=de[e]||"",O=ee[e]||"",b=Qo(e),_=ue?.type==="folder"&&ue.folder===e,ve=()=>{ft(null),sr("all"),co("all"),Me(""),Lt(""),Vt(""),Eo(""),Wt(""),eo(k=>k===e?"":e)};return t.default.createElement("li",{key:e,title:e,draggable:!a&&!c,className:[V===e?"is-active":"",a?"is-editing":"",c?"is-menu-open":"",Pt===e?"is-dragging":"",_?`is-drop-${ue.position}`:""].filter(Boolean).join(" "),role:"button",tabIndex:0,onDragStart:k=>{if(a||c){k.preventDefault();return}te.current=e,Je(e),k.dataTransfer.effectAllowed="move",k.dataTransfer.setData(ar,e),k.dataTransfer.setData("text/plain",e)},onDragOver:k=>{if(!te.current||te.current===e)return;k.preventDefault(),k.stopPropagation(),k.dataTransfer.dropEffect="move";let qe=k.currentTarget.getBoundingClientRect(),Sr=k.clientY<qe.top+qe.height/2?"before":"after";tr({type:"folder",folder:e,position:Sr})},onDragLeave:k=>{k.currentTarget.contains(k.relatedTarget)||ue?.type==="folder"&&ue.folder===e&&tr(null)},onDrop:k=>{if(!te.current&&![...k.dataTransfer?.types||[]].includes(ar))return;k.preventDefault(),k.stopPropagation();let qe=te.current||k.dataTransfer.getData(ar),Sr=k.currentTarget.getBoundingClientRect(),ji=k.clientY<Sr.top+Sr.height/2?"before":"after";rn(),qe&&qe!==e&&ws({folder:qe,targetFolder:e,position:ji})},onDragEnd:rn,onClick:()=>{a||ve()},onKeyDown:k=>{a||k.key!=="Enter"&&k.key!==" "||(k.preventDefault(),ve())}},t.default.createElement("div",{className:"folder-item-row"},t.default.createElement("button",{type:"button",className:`slot-bar ${M?"is-colored":""}`,"data-tag-color":M||void 0,title:`\u989C\u8272\u6807\u7B7E\uFF1A${yn(M)}\uFF08\u70B9\u51FB\u8BBE\u7F6E\u8272\u6807\u4E0E\u5DE5\u4F5C\u533A\uFF09`,"aria-label":`\u8BBE\u7F6E ${b} \u989C\u8272\u6807\u7B7E`,onClick:k=>{k.stopPropagation(),Pe(""),fe(qe=>qe===e?"":e)}}),t.default.createElement("span",{className:"slot-info"},a?t.default.createElement("input",{className:"folder-rename-input",type:"text",value:E,autoFocus:!0,maxLength:80,"aria-label":"\u91CD\u547D\u540D\u6587\u4EF6\u5939",onFocus:k=>k.target.select(),onClick:k=>k.stopPropagation(),onChange:k=>z(k.target.value),onKeyDown:k=>{k.stopPropagation(),!(k.nativeEvent?.isComposing||k.keyCode===229)&&(k.key==="Enter"?(k.preventDefault(),tn(e,k.currentTarget.value)):k.key==="Escape"&&(k.preventDefault(),en()))},onBlur:k=>tn(e,k.currentTarget.value)}):t.default.createElement("span",{className:"folder-name"},b),t.default.createElement("span",{className:"slot-path"},r," \u96C6")),a?t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u6587\u4EF6\u5939\u540D\u79F0",onMouseDown:k=>k.preventDefault(),onClick:k=>{k.stopPropagation(),tn(e,E)}},t.default.createElement(Q,{name:"check",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D",onMouseDown:k=>k.preventDefault(),onClick:k=>{k.stopPropagation(),en()}},"\xD7")):t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:`folder-tag-btn ${c?"is-on":""}`,"data-tag-color":M||void 0,title:"\u8272\u6807\u4E0E\u5DE5\u4F5C\u533A","aria-label":`\u8BBE\u7F6E ${b} \u8272\u6807\u4E0E\u5DE5\u4F5C\u533A`,onClick:k=>{k.stopPropagation(),Pe(""),fe(qe=>qe===e?"":e)}},t.default.createElement(Q,{name:"tag",size:13})),t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D","aria-label":`\u91CD\u547D\u540D ${b}`,onClick:k=>{k.stopPropagation(),fe(""),Ei(e)}},t.default.createElement(Q,{name:"edit",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u79FB\u9664","aria-label":`\u79FB\u9664 ${b}`,onClick:k=>{k.stopPropagation(),hs(e)}},"\xD7"))),c?t.default.createElement("div",{className:"folder-meta-popover",onClick:k=>k.stopPropagation(),onKeyDown:k=>{k.stopPropagation(),k.key==="Escape"&&fe("")}},t.default.createElement("div",{className:"folder-meta-head"},t.default.createElement("span",{className:"folder-meta-label"},"\u7AD6\u6761\u8272\u6807"),t.default.createElement("button",{type:"button",className:"folder-meta-close","aria-label":"\u5173\u95ED\u989C\u8272\u4E0E\u5DE5\u4F5C\u533A\u9762\u677F",onClick:()=>fe("")},"\xD7")),t.default.createElement("div",{className:"color-bar-row",role:"radiogroup","aria-label":`\u9009\u62E9\u300C${b}\u300D\u7AD6\u6761\u989C\u8272`},t.default.createElement("button",{type:"button",className:`color-bar-swatch is-default ${M?"":"is-selected"}`,title:"\u9ED8\u8BA4\u7EFF","aria-label":"\u9ED8\u8BA4\u7EFF","aria-checked":!M,role:"radio",onClick:()=>bs(e,"")}),Ut.map(k=>t.default.createElement("button",{key:k.id,type:"button","data-tag-color":k.id,className:`color-bar-swatch ${M===k.id?"is-selected":""}`,title:k.label,"aria-label":k.label,"aria-checked":M===k.id,role:"radio",onClick:()=>bs(e,k.id)}))),t.default.createElement("div",{className:"folder-meta-label"},"\u903B\u8F91\u5DE5\u4F5C\u533A"),t.default.createElement("div",{className:"workspace-assign-row"},t.default.createElement("button",{type:"button",className:`workspace-pill ${O?"":"is-selected"}`,onClick:()=>Da(e,"")},"\u672A\u5F52\u7C7B"),B.map(k=>t.default.createElement("button",{key:k.id,type:"button","data-tag-color":k.color,className:`workspace-pill ${O===k.id?"is-selected":""}`,onClick:()=>Da(e,k.id)},t.default.createElement("span",{className:"workspace-pill-dot","aria-hidden":"true"}),t.default.createElement("span",null,k.name))),t.default.createElement("button",{type:"button",className:"workspace-pill is-add",onClick:()=>{U(e),he(!0),fe("")}},"+ \u65B0\u5EFA\u5DE5\u4F5C\u533A"))):null)},Oi=(0,t.useCallback)(async()=>{if(!V&&!ze||C)return;let e=ze?"\u5DE5\u4F5C\u533A":"\u6587\u4EF6\u5939";if(!xe.length){D(`\u8FD9\u4E2A${e}\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891`);return}let r=(ht?.provider||"api")==="api",a=r?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B\uFF0C\u6309\u97F3\u9891\u65F6\u957F\u8BA1\u8D39\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002";if(xt.length>0){let M=xe.length-xt.length,O=[`\u5C06\u300C${zo}\u300D\u4E0B\u8FD8\u6CA1\u542C\u5199\u7684 ${xt.length} \u96C6${r?"\u5E76\u884C\u542C\u5199":"\u52A0\u5165\u8F6C\u5199\u961F\u5217"}\uFF1F`];if(M>0&&O.push(`\u5DF2\u6709\u5B57\u5E55\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${M} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),O.push("",a),!await ut({title:"\u5168\u90E8\u542C\u5199",message:O.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199\uFF08${xt.length} \u96C6\uFF09`}))return;S(!0);try{await Ft(xt.map(_=>_.id),{translate:!1,openJobs:!0})}finally{S(!1)}return}if(Rt.length>0){ho(!0),D(`\u8FD9\u4E2A${e}\u6709 ${Rt.length} \u96C6\u6B63\u5728\u542C\u5199\u961F\u5217\u4E2D`);return}if(await ut({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199",message:[`\u300C${zo}\u300D\u4E0B\u7684 ${xe.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5417\uFF1F`,"",a].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C\uFF08${xe.length} \u96C6\uFF09`})){S(!0);try{await Ft(xe.map(M=>M.id),{force:!0,translate:!1,openJobs:!0})}finally{S(!1)}}},[V,ze,C,xe,xt,Rt,zo,ht,Ft,D]),Fi=(0,t.useCallback)(async()=>{if(!V&&!ze||C)return;let e=ze?"\u5DE5\u4F5C\u533A":"\u6587\u4EF6\u5939";if(!xe.length){D(`\u8FD9\u4E2A${e}\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891`);return}let r=(ht?.provider||"api")==="api",a=(ne?.provider||"dsh")==="local",c=r?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B + \u7FFB\u8BD1\uFF0C\u4F1A\u6D88\u8017\u8BC6\u522B\u4E0E\u6A21\u578B\u8C03\u7528\u989D\u5EA6\u3002":a?"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\u4E0E\u7FFB\u8BD1\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199 + \u4E91\u7AEF\u6A21\u578B\u7FFB\u8BD1\u3002";if(yt.length>0){let O=yt.filter(qe=>!qe.hasTranscript||qe.partialTranscript).length,b=yt.length-O,_=xe.length-yt.length,ve=[`\u5C06\u300C${zo}\u300D\u4E0B\u5F85\u5904\u7406\u7684 ${yt.length} \u96C6\u52A0\u5165${r||!a?"\u5E76\u884C":""}\u961F\u5217\uFF08\u76EE\u6807\u8BED\u8A00\uFF1A${Ro}\uFF09\uFF1F`];if(O>0&&b>0?ve.push(`\u5176\u4E2D ${O} \u96C6\u542C\u5199\u5E76\u81EA\u52A8\u7FFB\u8BD1\uFF0C${b} \u96C6\u5DF2\u6709\u5B57\u5E55\u5C06\u76F4\u63A5${a?"\u4F9D\u6B21":"\u5E76\u884C"}\u8865\u7FFB\u3002`):O>0?ve.push(`\u5171 ${O} \u96C6\u5C06${r?"\u5E76\u884C":"\u4F9D\u6B21"}\u5B8C\u6210\u542C\u5199\u5E76\u81EA\u52A8\u7FFB\u8BD1\u6210${Ro}\u3002`):ve.push(`\u8FD9 ${b} \u96C6\u5DF2\u6709\u5B57\u5E55\uFF0C\u5C06\u53EA${a?"\u4F9D\u6B21":"\u5E76\u884C"}\u8865\u7FFB\u6210${Ro}\uFF0C\u4E0D\u91CD\u590D\u542C\u5199\u3002`),_>0&&ve.push(`\u5DF2\u6709\u5B57\u5E55\u548C\u8BD1\u6587\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${_} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),ve.push("",c),!await ut({title:"\u5168\u90E8\u542C\u5199\u52A0\u7FFB\u8BD1",message:ve.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199+\u7FFB\u8BD1\uFF08${yt.length} \u96C6\uFF09`}))return;S(!0);try{await Ft(yt.map(qe=>qe.id),{translate:!0,target:lo,openJobs:!0})}finally{S(!1)}return}if(Rt.length>0){ho(!0),D(`\u8FD9\u4E2A${e}\u6709 ${Rt.length} \u96C6\u6B63\u5728\u5904\u7406\u961F\u5217\u4E2D`);return}if(await ut({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199\u52A0\u7FFB\u8BD1",message:[`\u300C${zo}\u300D\u4E0B\u7684 ${xe.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u548C${Ro}\u8BD1\u6587\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5E76\u91CD\u7FFB\u5417\uFF1F`,"",c].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C+\u91CD\u7FFB\uFF08${xe.length} \u96C6\uFF09`})){S(!0);try{await Ft(xe.map(O=>O.id),{force:!0,translate:!0,target:lo,openJobs:!0})}finally{S(!1)}}},[V,ze,C,xe,yt,Rt,lo,Ro,zo,ht,ne,Ft,D]);(0,t.useEffect)(()=>{let e=r=>{let a=r.target?.tagName;a==="INPUT"||a==="TEXTAREA"||a==="SELECT"||r.metaKey||r.ctrlKey||r.altKey||(r.code==="Space"?(r.preventDefault(),zr()):r.key==="ArrowRight"?(r.preventDefault(),ta(15)):r.key==="ArrowLeft"?(r.preventDefault(),ta(-15)):r.key==="ArrowUp"?(r.preventDefault(),Ta(yr.current.volume+.05)):r.key==="ArrowDown"?(r.preventDefault(),Ta(yr.current.volume-.05)):r.key==="/"&&(r.preventDefault(),document.querySelector(".search input")?.focus()))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[zr,ta,Ta]);let Bi=e=>{let r=X[e.id];return!r||!e.duration?!1:r.position/e.duration>=.97},xs=e=>{let r=X[e.id];return!r||!e.duration?0:Math.min(100,Math.max(0,r.position/e.duration*100))},ys=()=>t.default.createElement(t.default.Fragment,null,t.default.createElement("button",{className:`tool-btn ${ge!=="idle"?"is-on is-live":""}`,onClick:()=>{ge==="idle"?li():ge==="listening"?Hn():ge==="asking"&&Xo(!1)},disabled:ge==="starting"||ge==="saving",title:ge==="idle"?"\u5B9E\u65F6\u5B57\u5E55\uFF1A\u542C\u7CFB\u7EDF\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF08YouTube\u3001\u76F4\u64AD\u3001\u4F1A\u8BAE\u90FD\u80FD\u7528\uFF09":"\u505C\u6B62\u5E76\u5173\u95ED\u5B9E\u65F6\u5B57\u5E55"},t.default.createElement("span",{className:"live-dot","aria-hidden":"true"}),t.default.createElement("span",null,ge==="starting"?"\u6253\u5F00\u5B57\u5E55\u7A97\u2026":ge==="saving"?"\u6B63\u5728\u505C\u6B62\u2026":ge!=="idle"?"\u505C\u6B62\u5B57\u5E55":"\u5B9E\u65F6\u5B57\u5E55")),t.default.createElement("button",{className:`tool-btn ${br?"is-on":""}`,onClick:()=>ho(e=>!e),title:"\u8F6C\u5199\u4EFB\u52A1"},t.default.createElement(Q,{name:"tasks",size:14}),t.default.createElement("span",null,"\u4EFB\u52A1",Go.length?` ${Go.length}`:""))),ks=e=>t.default.createElement("div",{className:"folder-bar-actions"},xe.length>0?Rt.length>0?t.default.createElement("button",{type:"button",className:"folder-bar-status is-running",onClick:()=>ho(!0),title:"\u70B9\u51FB\u67E5\u770B\u8F6C\u5199\u4EFB\u52A1\u961F\u5217"},"\u961F\u5217\u4E2D ",Rt.length," \u96C6"):xt.length>0?t.default.createElement("span",{className:"folder-bar-status"},"\u672A\u542C\u5199 ",xt.length," / ",xe.length," \u96C6"):t.default.createElement("span",{className:"folder-bar-status"},"\u5DF2\u5168\u90E8\u542C\u5199\uFF08",xe.length," \u96C6\uFF09"):null,t.default.createElement("button",{type:"button",className:`btn ${xt.length>0?"primary":""} folder-transcribe-btn`,onClick:Oi,disabled:C||xe.length===0,title:xe.length===0?`\u8FD9\u4E2A${e}\u91CC\u6CA1\u6709\u97F3\u9891`:xt.length>0?`\u6279\u91CF\u542C\u5199\u5F53\u524D${e}\u4E0B\u672A\u8F6C\u5199\u7684 ${xt.length} \u96C6`:Rt.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4EFB\u52A1":"\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199"},t.default.createElement(Q,{name:"wave",size:14}),t.default.createElement("span",null,C?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199"),xt.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},xt.length):null),t.default.createElement("button",{type:"button",className:`btn ${yt.length>0?"is-translate":""} folder-transcribe-btn`,onClick:Fi,disabled:C||xe.length===0,title:xe.length===0?`\u8FD9\u4E2A${e}\u91CC\u6CA1\u6709\u97F3\u9891`:yt.length>0?`\u4E00\u952E\u5B8C\u6210\u5F53\u524D${e}\u7684\u542C\u5199\u4E0E${Ro}\u7FFB\u8BD1\uFF0C\u5F85\u5904\u7406 ${yt.length} \u96C6`:Rt.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4E0E\u7FFB\u8BD1\u4EFB\u52A1":`\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\u548C${Ro}\u8BD1\u6587\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199\u52A0\u7FFB\u8BD1`},t.default.createElement(Q,{name:"translate",size:14}),t.default.createElement("span",null,C?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199\u52A0\u7FFB\u8BD1"),yt.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},yt.length):null));return t.default.createElement("div",{className:`shell ${hr?"nav-collapsed":""}`,onDragOver:Mi,onDragLeave:Ti,onDrop:Di},Uo?t.default.createElement("div",{className:"drop-hint"},t.default.createElement("span",null,"\u677E\u5F00\u4EE5\u6DFB\u52A0\u97F3\u9891"),t.default.createElement("span",null,"\u6587\u4EF6\u5939\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D")):null,hr?t.default.createElement("div",{className:"nav-rail"},t.default.createElement("button",{className:"nav-reopen",title:"\u5C55\u5F00\u4FA7\u8FB9\u680F",onClick:_n},t.default.createElement(Q,{name:"chevron-right",size:16}))):null,t.default.createElement("aside",{className:"sidebar"},t.default.createElement("div",{className:"brand"},t.default.createElement("span",{className:"brand-mark"},t.default.createElement(Q,{name:"wave",size:16})),t.default.createElement("span",{className:"brand-name"},"Podwave"),t.default.createElement("span",{className:"brand-version"},"0.20"),t.default.createElement("button",{className:"icon-btn brand-collapse",title:"\u6536\u8D77\u4FA7\u8FB9\u680F",onClick:_n},t.default.createElement(Q,{name:"chevron-left",size:16}))),t.default.createElement("nav",{className:"nav"},[["all","\u5168\u90E8\u5355\u96C6",s.length],["inprogress","\u7EE7\u7EED\u6536\u542C",Za.length],["finished","\u5DF2\u64AD\u5B8C",s.filter(Bi).length],["xyz","\u5C0F\u5B87\u5B99",""],["live","\u5B9E\u65F6\u8BB0\u5F55",At.length]].map(([e,r,a])=>t.default.createElement("button",{key:e,className:`nav-item ${Ae===e&&!V&&!Ve?"active":""}`,onClick:()=>{ft(null),eo(""),Vt(""),Lt(""),fe(""),Wt(""),sr(e),e==="live"&&yo()}},t.default.createElement("span",{className:"nav-label"},t.default.createElement("span",{className:"nav-led","aria-hidden":"true"}),t.default.createElement("span",null,r)),t.default.createElement("span",{className:"nav-count"},a||"")))),t.default.createElement("div",{className:"side-section"},t.default.createElement("div",{className:"side-head"},t.default.createElement("span",null,"\u97F3\u9891\u76EE\u5F55"),t.default.createElement("div",{className:"side-head-actions"},t.default.createElement("button",{type:"button",className:`rack-tag-btn ${Se?"is-on":""}`,title:"\u65B0\u5EFA\u903B\u8F91\u5DE5\u4F5C\u533A\uFF08\u4EC5\u5F52\u7C7B\uFF0C\u4E0D\u79FB\u52A8\u672C\u5730\u6587\u4EF6\u5939\uFF09",onClick:()=>{he(e=>(e&&U(""),!e)),Pe("")}},t.default.createElement(Q,{name:"workspace",size:12}),t.default.createElement("span",null,"\u5DE5\u4F5C\u533A")),t.default.createElement("button",{className:"rack-add-btn",title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u6587\u4EF6\u5939",onClick:()=>Io(!0)},t.default.createElement(Q,{name:"plus",size:13}),t.default.createElement("span",null,"\u6DFB\u52A0")))),Se?t.default.createElement("form",{className:"tag-editor-card",onSubmit:Pi},t.default.createElement("input",{className:"tag-editor-input",type:"text",value:Ee,autoFocus:!0,maxLength:40,placeholder:"\u5DE5\u4F5C\u533A\u540D\u79F0\uFF0C\u5982 \u82F1\u8BED\u7CBE\u542C / \u79D1\u6280","aria-label":"\u65B0\u5DE5\u4F5C\u533A\u540D\u79F0",onChange:e=>_e(e.target.value),onKeyDown:e=>{e.nativeEvent?.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),he(!1),U(""),_e(""))}}),t.default.createElement("div",{className:"tag-editor-hint"},L?`\u903B\u8F91\u5F52\u7C7B\u300C${Qo(L)}\u300D\uFF0C\u4E0D\u6539\u52A8\u672C\u5730\u8DEF\u5F84`:"\u903B\u8F91\u5F52\u7C7B\uFF0C\u4E0D\u6539\u53D8\u78C1\u76D8\u4E0A\u7684\u771F\u5B9E\u76EE\u5F55\u4F4D\u7F6E"),t.default.createElement("div",{className:"tag-color-row",role:"radiogroup","aria-label":"\u5DE5\u4F5C\u533A\u989C\u8272"},Ut.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.id,className:`tag-swatch ${re===e.id?"is-selected":""}`,title:e.label,"aria-label":e.label,"aria-checked":re===e.id,role:"radio",onClick:()=>be(e.id)}))),t.default.createElement("div",{className:"tag-editor-actions"},t.default.createElement("button",{type:"button",className:"mini-link",onClick:()=>{he(!1),U(""),_e("")}},"\u53D6\u6D88"),t.default.createElement("button",{type:"submit",className:"btn primary tag-create-btn"},"\u521B\u5EFA"))):null,u.length===0&&B.length===0?t.default.createElement("div",{className:"side-empty-card"},t.default.createElement("p",{className:"side-empty"},"\u8FD8\u6CA1\u6709\u6DFB\u52A0\u64AD\u5BA2\u76EE\u5F55"),t.default.createElement("button",{type:"button",className:"btn primary side-empty-cta",onClick:()=>Io(!0)},t.default.createElement(Q,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u9009\u62E9\u6587\u4EF6\u5939"))):t.default.createElement("div",{className:"folder-groups"},oa.groups.map(({tag:e,folders:r})=>{let a=!!tt[e.id],c=ae===e.id,M=ue?.type==="tag"&&ue.tagId===e.id,O=()=>{ft(null),eo(""),Wt(""),sr("all"),co("all"),Me(""),Lt(""),Eo(""),Vt(b=>b===e.id?"":e.id),me(b=>b[e.id]?{...b,[e.id]:!1}:b)};return t.default.createElement("section",{key:e.id,"data-tag-color":e.color,className:`tag-group ${a?"is-collapsed":""} ${M?"is-drop-target":""}`},t.default.createElement("div",{className:`tag-head ${Ve===e.id?"is-active":""}`,role:"button",tabIndex:0,title:`\u6253\u5F00\u300C${e.name}\u300D\u5DE5\u4F5C\u533A\uFF08\u5171 ${r.length} \u4E2A\u6587\u4EF6\u5939\uFF09`,onClick:()=>{c||O()},onKeyDown:b=>{c||b.key!=="Enter"&&b.key!==" "||(b.preventDefault(),O())},onDragOver:b=>Pa(b,{type:"tag",tagId:e.id}),onDragLeave:b=>{b.currentTarget.contains(b.relatedTarget)||ue?.type==="tag"&&ue.tagId===e.id&&tr(null)},onDrop:b=>La(b,e.id)},t.default.createElement("button",{type:"button",className:"tag-chevron-btn","aria-label":a?`\u5C55\u5F00\u5DE5\u4F5C\u533A ${e.name}`:`\u6298\u53E0\u5DE5\u4F5C\u533A ${e.name}`,title:a?"\u5C55\u5F00":"\u6298\u53E0",onClick:b=>{b.stopPropagation(),me(_=>({..._,[e.id]:!_[e.id]}))}},t.default.createElement(Q,{name:"chevron-right",size:12})),t.default.createElement("span",{className:"tag-dot","aria-hidden":"true"}),c?t.default.createElement("input",{className:"tag-rename-input",type:"text",value:Ie,autoFocus:!0,maxLength:40,"aria-label":"\u91CD\u547D\u540D\u5DE5\u4F5C\u533A",onFocus:b=>b.target.select(),onClick:b=>b.stopPropagation(),onChange:b=>$e(b.target.value),onKeyDown:b=>{b.stopPropagation(),!(b.nativeEvent?.isComposing||b.keyCode===229)&&(b.key==="Enter"?(b.preventDefault(),on(e,b.currentTarget.value)):b.key==="Escape"&&(b.preventDefault(),Ea()))},onBlur:b=>on(e,b.currentTarget.value)}):t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"tag-title"},e.name),t.default.createElement("span",{className:"tag-count"},r.length)),c?t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u5DE5\u4F5C\u533A\u540D\u79F0",onMouseDown:b=>b.preventDefault(),onClick:b=>{b.stopPropagation(),on(e,Ie)}},t.default.createElement(Q,{name:"check",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D\u5DE5\u4F5C\u533A",onMouseDown:b=>b.preventDefault(),onClick:b=>{b.stopPropagation(),Ea()}},"\xD7")):t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"tag-color-btn",title:"\u66F4\u6362\u989C\u8272","aria-label":`\u66F4\u6362\u300C${e.name}\u300D\u5DE5\u4F5C\u533A\u989C\u8272`,onClick:b=>{b.stopPropagation(),Pe(_=>_===e.id?"":e.id)}}),t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D\u5DE5\u4F5C\u533A","aria-label":`\u91CD\u547D\u540D\u5DE5\u4F5C\u533A ${e.name}`,onClick:b=>{b.stopPropagation(),Li(e)}},t.default.createElement(Q,{name:"edit",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u5220\u9664\u5DE5\u4F5C\u533A","aria-label":`\u5220\u9664\u5DE5\u4F5C\u533A ${e.name}`,onClick:b=>{b.stopPropagation(),Ai(e,r.length)}},"\xD7"))),Ke===e.id?t.default.createElement("div",{className:"tag-color-popover",role:"radiogroup","aria-label":`\u9009\u62E9\u300C${e.name}\u300D\u989C\u8272`},Ut.map(b=>t.default.createElement("button",{key:b.id,type:"button","data-tag-color":b.id,className:`tag-swatch ${e.color===b.id?"is-selected":""}`,title:b.label,"aria-label":b.label,"aria-checked":e.color===b.id,role:"radio",onClick:_=>{_.stopPropagation(),Ii(e.id,b.id)}}))):null,a?null:r.length>0?t.default.createElement("ul",{className:"folder-list"},r.map(b=>an(b))):t.default.createElement("div",{className:`tag-empty-drop ${M?"is-drop-target":""}`,onDragOver:b=>Pa(b,{type:"tag",tagId:e.id}),onDragLeave:b=>{b.currentTarget.contains(b.relatedTarget)||ue?.type==="tag"&&ue.tagId===e.id&&tr(null)},onDrop:b=>La(b,e.id)},"\u62D6\u52A8\u6587\u4EF6\u5939\u5230\u8FD9\u91CC\u5F52\u5165\u5DE5\u4F5C\u533A"))}),B.length===0?t.default.createElement("ul",{className:"folder-list"},oa.ungrouped.map(e=>an(e))):oa.ungrouped.length>0?t.default.createElement("section",{className:"ungrouped-section"},t.default.createElement("div",{className:`ungrouped-head ${ue?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>Pa(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||ue?.type==="ungrouped"&&tr(null)},onDrop:e=>La(e,"")},t.default.createElement("span",null,"\u672A\u5F52\u7C7B"),t.default.createElement("span",{className:"tag-count"},oa.ungrouped.length)),t.default.createElement("ul",{className:"folder-list"},oa.ungrouped.map(e=>an(e)))):Pt&&ee[Pt]?t.default.createElement("div",{className:`ungrouped-drop-zone ${ue?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>Pa(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||ue?.type==="ungrouped"&&tr(null)},onDrop:e=>La(e,"")},"\u62D6\u5230\u8FD9\u91CC\u79FB\u51FA\u5DE5\u4F5C\u533A\uFF08\u672A\u5F52\u7C7B\uFF09"):null)),t.default.createElement("div",{className:"side-foot"},t.default.createElement("div",{className:"theme-switch",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},[["light","\u6D45\u8272"],["dark","\u6DF1\u8272"],["system","\u7CFB\u7EDF"]].map(([e,r])=>t.default.createElement("button",{key:e,type:"button",className:`theme-seg ${n===e?"is-on":""}`,"aria-pressed":n===e,onClick:()=>i(e)},r))),t.default.createElement("strong",null,"\u672C\u5730\u53EA\u8BFB\u64AD\u653E"),t.default.createElement("span",null,"\u97F3\u9891\u4EC5\u4ECE\u786C\u76D8\u8BFB\u53D6\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"))),t.default.createElement("main",{className:"main"},se?t.default.createElement("header",{className:"topbar is-detail"},t.default.createElement("div",{className:"topbar-detail-left"},t.default.createElement("button",{type:"button",className:"back-link",onClick:()=>ft(null)},"\u2190 ",zo),t.default.createElement("span",{className:"topbar-sep","aria-hidden":"true"},"/"),t.default.createElement("span",{className:"detail-count",title:`${se.artist}${se.album?` \xB7 ${se.album}`:""}`},se.artist,se.album?` \xB7 ${se.album}`:"")),t.default.createElement("div",{className:"tools is-detail"},ys())):t.default.createElement("header",{className:"topbar"},t.default.createElement("div",{className:"topbar-title"},t.default.createElement("h1",null,zo),t.default.createElement("span",{className:"subline"},vi)),t.default.createElement("div",{className:"tools"},t.default.createElement("div",{className:"tools-actions"},t.default.createElement("button",{className:"tool-btn",onClick:()=>Io(!0),title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u672C\u5730\u64AD\u5BA2\u6587\u4EF6\u5939"},t.default.createElement(Q,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u76EE\u5F55")),ys(),Ae!=="xyz"&&Ae!=="live"?t.default.createElement("button",{className:`tool-btn ${wr?"is-on":""}`,onClick:()=>{Ho(e=>!e),to([])},title:"\u6279\u91CF\u9009\u62E9"},t.default.createElement(Q,{name:"check",size:14}),t.default.createElement("span",null,"\u9009\u62E9")):null),Ae!=="xyz"&&Ae!=="live"?t.default.createElement("div",{className:"tools-query"},t.default.createElement("label",{className:"search"},t.default.createElement(Q,{name:"search",size:14}),t.default.createElement("input",{value:Ct,onChange:e=>Eo(e.target.value),placeholder:"\u641C\u7D22\u5355\u96C6\u2026"})),t.default.createElement("select",{className:"sort",value:Po,onChange:e=>pa(e.target.value),"aria-label":"\u6392\u5E8F\u65B9\u5F0F"},t.default.createElement("option",{value:"recent"},"\u6700\u8FD1\u6DFB\u52A0"),t.default.createElement("option",{value:"title"},"\u6807\u9898"),t.default.createElement("option",{value:"duration"},"\u65F6\u957F"))):null)),wr&&!se?t.default.createElement("div",{className:"batch-bar"},t.default.createElement("span",null,"\u5DF2\u9009 ",Ge.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",onClick:()=>to(wt.map(e=>e.id))},"\u5168\u9009\u5F53\u524D"),t.default.createElement(So,{className:"batch-transcribe",buttonClassName:"btn primary",title:"\u6279\u91CF\u8F6C\u5199",placement:"down",disabled:!Zo.length&&!Ge.length,trigger:"\u8F6C\u5199"},({close:e})=>t.default.createElement(t.default.Fragment,null,t.default.createElement(kt,{hint:`${Zo.length} \u96C6`,disabled:!Zo.length,onSelect:()=>{e(),Ft(Zo.map(r=>r.id))}},"\u8F6C\u5199\u672A\u8F6C\u5199\u7684"),t.default.createElement(kt,{hint:`${Ge.length} \u96C6`,disabled:!Ge.length,onSelect:()=>{e(),Ft(Ge)}},"\u8F6C\u5199\u9009\u4E2D\u7684"),t.default.createElement(kt,{hint:`${Ge.length} \u96C6`,disabled:!Ge.length,onSelect:()=>{e(),Ft(Ge,{translate:!0,target:lo,openJobs:!0})}},"\u542C\u5199\u5E76\u7FFB\u8BD1\u9009\u4E2D\u7684"))),t.default.createElement("button",{className:"btn ghost danger",disabled:!Ge.length,onClick:()=>is(Ge)},"\u79FB\u9664\u9009\u4E2D"),t.default.createElement("button",{className:"btn ghost",onClick:()=>{to([]),Ho(!1)}},"\u53D6\u6D88")):null,ua?t.default.createElement("div",{className:"banner error",onClick:()=>nt("")},ua," ",t.default.createElement("span",{className:"banner-dismiss"},"\u77E5\u9053\u4E86")):null,se?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"episode-view",style:Fo?{"--episode-left-w":`${Fo}px`}:void 0},t.default.createElement("div",{className:"episode-left",ref:Fn},t.default.createElement("div",{className:"episode-cover"},t.default.createElement("button",{className:"cover-swap",onClick:ai,disabled:Bo,title:"\u70B9\u51FB\u66F4\u6362\u5C01\u9762","aria-label":"\u66F4\u6362\u5C01\u9762"},t.default.createElement(Tr,{item:se,size:288}),t.default.createElement("span",{className:"cover-swap-hint"},Bo?"\u4E0A\u4F20\u4E2D\u2026":"\u6362\u5C01\u9762")),t.default.createElement("input",{ref:ur,type:"file",accept:"image/*",hidden:!0,onChange:e=>{let r=e.target.files?.[0];e.target.value="",ni(r)}})),t.default.createElement("h2",{className:"episode-title"},se.title),t.default.createElement("p",{className:"episode-sub"},se.artist,se.album?` \xB7 ${se.album}`:""),t.default.createElement("p",{className:"episode-path",title:se.file},se.location||se.file),t.default.createElement("p",{className:"episode-stats"},ra(se.duration)," \xB7 ",Mr(se.mtime)," \xB7 \u5DF2\u542C ",Math.round(xs(se)),"%"),se.shownotes?t.default.createElement("div",{className:`episode-notes ${ie?"is-open":""}`},t.default.createElement("button",{className:"notes-head",onClick:()=>Ce(e=>!e)},"\u5355\u96C6\u4ECB\u7ECD ",ie?"\u6536\u8D77":"\u5C55\u5F00"),t.default.createElement("p",{className:"notes-body"},Ss(se.shownotes))):null,t.default.createElement("div",{className:"episode-actions"},t.default.createElement("button",{className:"btn primary",onClick:zr},It&&oe?.id===se.id?"\u6682\u505C":"\u64AD\u653E"),Be==="queued"||Be==="running"?t.default.createElement("button",{className:"btn ghost",onClick:Ga},"\u53D6\u6D88\u8F6C\u5199"):t.default.createElement("button",{className:"btn ghost",onClick:Qr},se.source==="xyz"?le?"\u91CD\u65B0\u4E0B\u8F7D\u5E76\u8F6C\u5199":"\u4E0B\u8F7D\u5E76\u8F6C\u5199":le?"\u91CD\u65B0\u8F6C\u5199":"\u8F6C\u5199\u5B57\u5E55"),t.default.createElement(So,{className:"detail-more",buttonClassName:"btn ghost",title:"\u66F4\u591A\u64CD\u4F5C",placement:"down",trigger:"\u66F4\u591A"},({close:e})=>t.default.createElement(t.default.Fragment,null,se.source==="xyz"?t.default.createElement(kt,{onSelect:()=>{e(),pi()}},"\u5728\u6D4F\u89C8\u5668\u6253\u5F00"):null,se.hasCover?t.default.createElement(kt,{hint:"\u6362\u56DE\u97F3\u9891\u81EA\u5E26\u7684\u56FE",onSelect:()=>{e(),si()}},"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762"):null,t.default.createElement(kt,{danger:!0,onSelect:()=>{e(),is([se.id])}},"\u4ECE\u64AD\u653E\u5668\u79FB\u9664"))))),vr?t.default.createElement("div",{className:"episode-right"},t.default.createElement("span",{className:"episode-split",onPointerDown:ti,onPointerMove:oi,onPointerUp:jn,onPointerCancel:jn,onDoubleClick:ri,title:"\u5DE6\u53F3\u62D6\u52A8\u8C03\u6574\u5C01\u9762\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}),t.default.createElement(Oa,{inline:!0,transcript:le,status:Be,progress:Gt?.progress,stage:Gt?.stage,chunks:Gt?.chunks,queued:Gt?.queued,elapsed:Fr,editingId:bo,draft:Wo,onDraftChange:oo,onEditLine:Yn,onSaveLine:Zn,onCancelEdit:()=>Vo(null),onSplitLine:Qn,onMergeLine:Rn,onValidate:ts,onResegment:es,issues:Vr,onCancel:Ga,error:Br,position:pt,fontSize:Ao,onFontSize:An,width:Oo.width,height:Oo.height,onResize:On,onSeek:jt,onClose:()=>fr(!1),onStart:Qr,target:J,job:Xt,onChangeTarget:ns,onTranslate:os,onRetranslate:rs,onRetranslateLine:as,onOpenSettings:()=>D("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 Podwave\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")})):null)):Ae==="xyz"?t.default.createElement(mn,{onPlay:fi,currentId:oe?.id}):Ae==="live"?t.default.createElement(hn,{items:At,onRefresh:yo,onFlash:D}):t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"filter-bar"},t.default.createElement("div",{className:"filter-chips"},[["all","\u5168\u90E8"],["unheard","\u672A\u542C"],["transcribed","\u6709\u5B57\u5E55"],["translated","\u6709\u8BD1\u6587"],["favorites","\u6536\u85CF"]].map(([e,r])=>t.default.createElement("button",{key:e,className:`chip ${qt===e?"is-on":""}`,onClick:()=>co(e)},r)),!V&&!Ve&&B.length>0?t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"chip-sep","aria-hidden":"true"}),t.default.createElement("button",{type:"button",className:`chip ${dt?"":"is-on"}`,onClick:()=>Me("")},"\u5168\u90E8\u5DE5\u4F5C\u533A"),B.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.color,className:`chip ${dt===e.id?"is-on":""}`,onClick:()=>Me(r=>r===e.id?"":e.id)},t.default.createElement("span",{className:"chip-dot","aria-hidden":"true"}),t.default.createElement("span",null,e.name))),t.default.createElement("button",{type:"button",className:`chip ${dt==="__ungrouped__"?"is-on":""}`,onClick:()=>Me(e=>e==="__ungrouped__"?"":"__ungrouped__")},"\u672A\u5F52\u7C7B")):null,!V&&ls.length>0?t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"chip-sep","aria-hidden":"true"}),Kt?t.default.createElement("button",{type:"button",className:"chip",onClick:()=>Lt("")},"\u5168\u90E8\u8272\u6807"):null,ls.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.id,className:`chip ${Kt===e.id?"is-on":""}`,onClick:()=>Lt(r=>r===e.id?"":e.id)},t.default.createElement("span",{className:"chip-bar","aria-hidden":"true"}),t.default.createElement("span",null,e.label)))):null),V?null:t.default.createElement("div",{className:"filter-arrange"},t.default.createElement("label",{className:"group-select-wrap"},t.default.createElement("span",null,"\u6392\u5E03"),t.default.createElement("select",{className:"group-select",value:Rr,onChange:e=>ci(e.target.value),"aria-label":"\u5355\u96C6\u6392\u5E03\u65B9\u5F0F"},ds.map(e=>t.default.createElement("option",{key:e.id,value:e.id},e.label)))))),Ae==="all"&&!Ve&&!Ct&&cs.length>0?t.default.createElement("section",{className:"continue"},t.default.createElement("h2",null,"\u63A5\u7740\u542C"),t.default.createElement("div",{className:"continue-row"},cs.map(e=>{let r=xs(e);return t.default.createElement("button",{key:e.id,className:`continue-card ${oe?.id===e.id?"is-current":""}`,onClick:()=>ea(e,!0)},t.default.createElement(Tr,{item:e,size:64}),t.default.createElement("div",{className:"continue-text"},t.default.createElement("div",{className:"continue-title"},e.title),t.default.createElement("div",{className:"continue-meta"},e.artist),t.default.createElement("div",{className:"mini-track"},t.default.createElement("div",{style:{width:`${r}%`}}))))}))):null,Ct.trim().length>=2&&nr.length>0?t.default.createElement("section",{className:"search-hits"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",null,"\u5B57\u5E55\u5339\u914D"),t.default.createElement("span",{className:"col-duration"},nr.length)),nr.map(e=>t.default.createElement("button",{key:`${e.episodeId}-${e.lineId}`,className:"hit-row",onClick:()=>mi(e)},t.default.createElement("span",{className:"hit-time"},at(e.start)),t.default.createElement("span",{className:"hit-text"},e.text),t.default.createElement("span",{className:"hit-title"},e.title)))):null,V?(()=>{let e=ee[V]||"",r=e?B.find(c=>c.id===e):null,a=de[V]||"";return t.default.createElement("div",{className:"folder-bar"},t.default.createElement("div",{className:"folder-bar-left"},t.default.createElement("span",{className:`slot-bar-mini ${a?"is-colored":""}`,"data-tag-color":a||void 0,title:`\u7AD6\u6761\u8272\u6807\uFF1A${yn(a)}`,"aria-hidden":"true"}),t.default.createElement("nav",{className:"crumbs","aria-label":"\u76EE\u5F55"},$r.map((c,M)=>t.default.createElement("span",{key:c.rel||"root",className:"crumb-item"},M>0?t.default.createElement("span",{className:"crumb-sep"},"/"):t.default.createElement(Q,{name:"folder",size:14}),t.default.createElement("button",{className:`crumb ${M===$r.length-1?"is-current":""}`,onClick:()=>Wt(c.rel),disabled:M===$r.length-1},c.label)))),r?t.default.createElement("button",{type:"button",className:"folder-ws-pill","data-tag-color":r.color,title:`\u6253\u5F00\u5DE5\u4F5C\u533A\u300C${r.name}\u300D`,onClick:()=>{eo(""),Wt(""),Lt(""),Vt(r.id)}},t.default.createElement("span",{className:"workspace-pill-dot","aria-hidden":"true"}),t.default.createElement("span",null,r.name)):null),ks("\u6587\u4EF6\u5939"))})():ze?t.default.createElement("div",{className:"workspace-bar"},t.default.createElement("div",{className:"workspace-bar-left"},t.default.createElement("div",{className:"workspace-bar-head"},t.default.createElement("span",{className:"workspace-badge","data-tag-color":ze.color},t.default.createElement(Q,{name:"workspace",size:13}),t.default.createElement("span",null,ze.name)),t.default.createElement("span",{className:"workspace-kind-tag"},"\u903B\u8F91\u5DE5\u4F5C\u533A"),Bt.length===0?t.default.createElement("span",{className:"workspace-empty-hint"},"\u62D6\u52A8\u5DE6\u4FA7\u6587\u4EF6\u5939\u5230\u8FD9\u91CC\u5F52\u7C7B\uFF0C\u672C\u5730\u6587\u4EF6\u5939\u4E0D\u4F1A\u79FB\u52A8"):null),Bt.length>0?t.default.createElement("div",{className:"workspace-folder-pills"},Bt.map(e=>{let r=de[e]||"";return t.default.createElement("button",{key:e,type:"button",className:"workspace-folder-pill",title:`\u8FDB\u5165\u6587\u4EF6\u5939\u300C${Qo(e)}\u300D\uFF08${e}\uFF09`,onClick:()=>{Vt(""),Wt(""),Lt(""),eo(e)}},t.default.createElement("span",{className:`slot-bar-mini ${r?"is-colored":""}`,"data-tag-color":r||void 0,"aria-hidden":"true"}),t.default.createElement("span",{className:"workspace-folder-name"},Qo(e)),t.default.createElement("span",{className:"workspace-folder-count"},fs.get(e)||0))})):null),ks("\u5DE5\u4F5C\u533A")):null,t.default.createElement("section",{className:"list-section"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",{className:"col-index"},"#"),t.default.createElement("span",null,"\u5355\u96C6"),t.default.createElement("span",{className:"col-duration"},"\u65F6\u957F"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress"},"\u8FDB\u5EA6")),!Lo&&V&&Nr.length>0&&!Ct?t.default.createElement("div",{className:"folder-rows"},Nr.map(e=>t.default.createElement("button",{key:e.rel,className:"row folder-row",onClick:()=>Wt(e.rel),title:e.name},t.default.createElement("span",{className:"col-index row-index"},t.default.createElement(Q,{name:"folder",size:16})),t.default.createElement("span",{className:"row-main"},t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},e.name),t.default.createElement("span",{className:"row-meta"},e.count," \u4E2A\u97F3\u9891 \xB7 \u70B9\u8FDB\u53BB\u53EA\u770B\u8FD9\u4E2A\u6587\u4EF6\u5939"))),t.default.createElement("span",{className:"col-duration row-duration"},"\u203A"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress","aria-hidden":"true"})))):null,Lo?t.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u2026"):wt.length===0&&!(V&&Nr.length>0&&!Ct)?t.default.createElement("div",{className:"empty"},t.default.createElement("p",null,s.length===0?"\u5A92\u4F53\u5E93\u8FD8\u662F\u7A7A\u7684":"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u96C6"),t.default.createElement("p",{className:"empty-hint"},s.length===0?"\u6DFB\u52A0\u4E00\u4E2A\u5B58\u653E\u64AD\u5BA2\u97F3\u9891\u7684\u6587\u4EF6\u5939\uFF0CPodwave \u4F1A\u81EA\u52A8\u5217\u51FA\u6240\u6709\u5355\u96C6\u3002":V?`\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u76F4\u63A5\u653E\u5728\u8FD9\u91CC\u7684\u97F3\u9891${Nr.length?"\uFF0C\u70B9\u4E0A\u9762\u7684\u5B50\u6587\u4EF6\u5939\u8FDB\u53BB\u770B\u770B":"\u3002"}`:ze&&Bt.length===0?"\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u8FD8\u6CA1\u6709\u6587\u4EF6\u5939\uFF0C\u53EF\u4EE5\u628A\u5DE6\u4FA7\u7684\u6587\u4EF6\u5939\u62D6\u8FDB\u6765\u6216\u70B9\u51FB\u6587\u4EF6\u5939\u5F69\u8272\u6309\u94AE\u5F52\u7C7B\u3002":"\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u5207\u56DE\u5168\u90E8\u5355\u96C6\u3002"),s.length===0?t.default.createElement("button",{className:"btn primary",onClick:()=>Io(!0)},"\u6DFB\u52A0\u6587\u4EF6\u5939"):null,s.length>0&&V?t.default.createElement("button",{className:"btn",onClick:()=>eo("")},"\u6E05\u9664\u6587\u4EF6\u5939\u7B5B\u9009"):null,s.length>0&&ze?t.default.createElement("button",{className:"btn",onClick:()=>Vt("")},"\u8FD4\u56DE\u5168\u90E8\u5355\u96C6"):null):!V&&Rr!=="none"&&ps.length>0?t.default.createElement("div",{className:"episode-groups"},ps.map(e=>{let r=!!ca[e.key];return t.default.createElement("div",{key:e.key,className:`episode-group ${r?"is-collapsed":""}`},t.default.createElement("button",{type:"button",className:"episode-group-head","data-tag-color":e.color||void 0,onClick:()=>Lr(a=>({...a,[e.key]:!a[e.key]}))},t.default.createElement("span",{className:"episode-group-chevron","aria-hidden":"true"},t.default.createElement(Q,{name:"chevron-right",size:13})),e.color||e.key==="color:__default__"?t.default.createElement("span",{className:`episode-group-bar ${e.key==="color:__default__"?"is-default":""}`,"aria-hidden":"true"}):null,t.default.createElement("span",{className:"episode-group-title"},e.label),t.default.createElement("span",{className:"episode-group-count"},e.items.length," \u96C6")),r?null:t.default.createElement(Ys,{visible:e.items,progress:X,currentId:oe?.id,playing:It,batchMode:wr,selected:Ge,onOpenEpisode:ea,onToggleSelected:Gn,onToggleFavorite:ss}))})):t.default.createElement(Ys,{visible:wt,progress:X,currentId:oe?.id,playing:It,batchMode:wr,selected:Ge,onOpenEpisode:ea,onToggleSelected:Gn,onToggleFavorite:ss})))),Mt&&oe&&!se?t.default.createElement(Oa,{transcript:le,status:Be,progress:Gt?.progress,stage:Gt?.stage,chunks:Gt?.chunks,queued:Gt?.queued,elapsed:Fr,editingId:bo,draft:Wo,onDraftChange:oo,onEditLine:Yn,onSaveLine:Zn,onCancelEdit:()=>Vo(null),onSplitLine:Qn,onMergeLine:Rn,onValidate:ts,onResegment:es,issues:Vr,onCancel:Ga,error:Br,position:pt,fontSize:Ao,onFontSize:An,width:Oo.width,height:Oo.height,onResize:On,onSeek:jt,onClose:()=>vo(!1),onStart:Qr,target:J,job:Xt,onChangeTarget:ns,onTranslate:os,onRetranslate:rs,onRetranslateLine:as,onOpenSettings:()=>D("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 Podwave\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")}):null,br?t.default.createElement("section",{className:"jobs-panel"},t.default.createElement("header",{className:"jobs-head"},t.default.createElement("h3",null,"\u4EFB\u52A1",Wn?` \xB7 ${Wn} \u8FDB\u884C\u4E2D`:"",qn?` \xB7 ${qn} \u6392\u961F`:""),t.default.createElement("button",{className:"mini-link",onClick:()=>ho(!1)},"\u5173\u95ED")),t.default.createElement("div",{className:"jobs-body"},Kn.length===0?t.default.createElement("p",{className:"jobs-empty"},"\u8FD8\u6CA1\u6709\u4EFB\u52A1\u3002\u70B9\u300C\u8F6C\u5199\u5B57\u5E55\u300D\uFF0C\u6216\u5728\u4E0B\u9762\u6279\u91CF\u8F6C\u5199\u672A\u8F6C\u5199\u7684\u5355\u96C6\u3002"):Kn.map(e=>t.default.createElement("div",{key:e.key,className:`job-row job-${e.status}`},t.default.createElement("div",{className:"job-main"},t.default.createElement("span",{className:"job-title"},e.episodeTitle||e.episodeId),t.default.createElement("span",{className:"job-meta"},Gs(e)),e.status==="running"&&e.progress?.percent!=null?t.default.createElement("span",{className:"job-bar"},t.default.createElement("span",{style:{width:`${e.progress.percent}%`}})):null),t.default.createElement("div",{className:"job-actions"},["queued","running","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Ya(e,"cancel")},"\u53D6\u6D88"):null,e.status==="error"||e.status==="interrupted"||e.status==="cancelled"?t.default.createElement("button",{className:"mini-link",onClick:()=>Ya(e,"retry")},"\u91CD\u8BD5"):null,["done","error","cancelled","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>Ya(e,"clear")},"\u6E05\u9664"):null)))),t.default.createElement("footer",{className:"jobs-foot"},t.default.createElement("button",{className:"btn primary",disabled:!Zo.length,onClick:()=>Ft(Zo.map(e=>e.id))},"\u8F6C\u5199\u5F53\u524D\u89C6\u56FE\u672A\u8F6C\u5199\u7684 ",Zo.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",disabled:!Ge.length,onClick:()=>Ft(Ge)},"\u8F6C\u5199\u5DF2\u9009 ",Ge.length," \u96C6"))):null,t.default.createElement("footer",{className:"player"},t.default.createElement("div",{className:"seek-wrap",ref:zn,role:"slider",tabIndex:0,"aria-label":"\u64AD\u653E\u8FDB\u5EA6","aria-valuemin":0,"aria-valuemax":Math.round(mt||0),"aria-valuenow":Math.round(pt||0),"aria-valuetext":`${at(pt)} / ${at(mt)}`,onPointerDown:hi,onPointerMove:bi,onPointerUp:vs,onPointerCancel:vs,onKeyDown:wi},t.default.createElement("div",{className:"seek-ticks","aria-hidden":"true"}),t.default.createElement("div",{className:"seek-track"},t.default.createElement("div",{className:"seek-fill",style:{width:`${mt?Math.min(100,Math.max(0,pt/mt*100)):0}%`}})),t.default.createElement("div",{className:"seek-thumb",style:{left:`${mt?Math.min(100,Math.max(0,pt/mt*100)):0}%`}})),t.default.createElement("div",{className:"player-body"},t.default.createElement("div",{className:"now"},oe?t.default.createElement("button",{className:"now-open",onClick:()=>ft(oe.id),"aria-label":"\u6253\u5F00\u5F53\u524D\u5355\u96C6\u8BE6\u60C5",title:"\u6253\u5F00\u8BE6\u60C5"},t.default.createElement(Tr,{item:oe,size:48}),t.default.createElement("div",{className:"now-text"},t.default.createElement("div",{className:"now-title",title:oe.title},oe.title),t.default.createElement("div",{className:"now-artist"},oe.artist))):t.default.createElement("div",{className:"now-empty"},"\u9009\u62E9\u4E00\u96C6\u5F00\u59CB\u64AD\u653E")),t.default.createElement("div",{className:"transport"},t.default.createElement("button",{className:"icon-btn",title:"\u4E0A\u4E00\u96C6",onClick:()=>Qa(-1)},t.default.createElement(Q,{name:"prev"})),t.default.createElement("button",{className:"skip-btn",title:"\u540E\u9000 15 \u79D2",onClick:()=>ta(-15)},"\u221215"),t.default.createElement("button",{className:"play-btn",onClick:zr,disabled:!oe&&wt.length===0,title:"\u64AD\u653E/\u6682\u505C (\u7A7A\u683C)"},t.default.createElement(Q,{name:It?"pause":"play",size:20})),t.default.createElement("button",{className:"skip-btn",title:"\u524D\u8FDB 15 \u79D2",onClick:()=>ta(15)},"+15"),t.default.createElement("button",{className:"icon-btn",title:"\u4E0B\u4E00\u96C6",onClick:()=>Qa(1)},t.default.createElement(Q,{name:"next"}))),t.default.createElement("div",{className:"player-right"},t.default.createElement("button",{className:`subs-btn ${(se?vr:Mt)?"active":""}`,disabled:!oe,onClick:di,title:(se?vr:Mt)?"\u6536\u8D77\u5B57\u5E55\u9762\u677F":"\u5C55\u5F00\u5B57\u5E55\u9762\u677F"},t.default.createElement(Q,{name:"wave",size:15}),t.default.createElement("span",null,le?"\u5B57\u5E55":Be==="queued"||Be==="running"?"\u8F6C\u5199\u4E2D":"\u8F6C\u5199")),t.default.createElement("span",{className:"time"},at(pt)," / ",at(mt)),t.default.createElement("span",{className:"rate-wrap"},t.default.createElement("button",{className:"rate-btn",onClick:()=>{Do(!1),j(e=>!e)},title:"\u64AD\u653E\u901F\u5EA6","aria-haspopup":"menu","aria-expanded":Le},He.rate,"\xD7"),Le?t.default.createElement("span",{className:"rate-menu",role:"menu"},pl.map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":e===He.rate,className:e===He.rate?"is-on":"",onClick:()=>xi(e)},e,"\xD7"))):null),t.default.createElement("span",{className:"sleep-wrap"},t.default.createElement("button",{className:`rate-btn sleep-btn ${q?"active":""}`,onClick:()=>{j(!1),Do(e=>!e)},title:"\u7761\u7720\u5B9A\u65F6","aria-haspopup":"menu","aria-expanded":To},t.default.createElement(Q,{name:"moon",size:14}),q?t.default.createElement("span",{className:"sleep-left"},at(da)):null),To?t.default.createElement("span",{className:"sleep-menu",role:"menu"},t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":!q&&Fe!==-1,className:!q&&Fe!==-1?"is-on":"",onClick:()=>Ra("off")},"\u5173\u95ED"),[15,30,45,60].map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":Fe===e,className:Fe===e?"is-on":"",onClick:()=>Ra(e)},e," \u5206\u949F")),t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":Fe===-1,className:Fe===-1?"is-on":"",onClick:()=>Ra("end")},"\u672C\u96C6\u7ED3\u675F")):null),t.default.createElement("button",{className:"icon-btn",onClick:yi,title:"\u9759\u97F3"},t.default.createElement(Q,{name:He.volume>0?"volume":"mute"})),t.default.createElement("input",{className:"volume",type:"range",min:0,max:1,step:.05,value:He.volume,onChange:e=>Ta(Number(e.target.value)),"aria-label":"\u97F3\u91CF"})))),Ua?t.default.createElement(sn,{folders:u,folderNames:f,items:s,onClose:()=>Io(!1),onSubmit:zi,onPick:Si,onRemoveFolder:hs,onRescan:Ci,onDropFiles:ms}):null,ga?t.default.createElement("div",{className:"toast"},ga):null,ge!=="idle"&&!d&&!Ze?t.default.createElement(pn,{lines:qr,draft:mr,displayMode:Rs,onDisplayMode:ii,status:ge,error:Kr,device:Va,count:qr.length,elapsed:Jr?Math.max(0,Math.round((ba-Jr)/1e3)):0,fontSize:Ao,level:Wa,hint:Qt,onStop:Hn,onSave:Xo,onClose:()=>Xo(!1)}):null,t.default.createElement(un,null),t.default.createElement("audio",{ref:Qe,preload:"metadata",onPlay:()=>rt(!0),onPause:()=>{rt(!1);let e=Qe.current;ce.current&&e&&e.currentTime>0&&!e.ended&&Yo(ce.current.id,e.currentTime,e.duration||Ot.current,!0)},onTimeUpdate:ki,onLoadedMetadata:Ni,onEnded:$i,onError:()=>{rt(!1),D("\u8FD9\u4E2A\u6587\u4EF6\u65E0\u6CD5\u64AD\u653E")}}))}var o=ct(require("react"),1);var la="0.20.0";var K="/podwave/api";async function De(n){let i=await fetch(n),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return s}async function je(n,i,s){let p=await fetch(n,{method:i,headers:{"content-type":"application/json"},body:JSON.stringify(s??{})}),u=await p.json().catch(()=>({}));if(!p.ok)throw new Error(u.error||`\u8BF7\u6C42\u5931\u8D25 ${p.status}`);return u}function ul(n){let i=Math.max(0,Math.round(Number(n)||0)),s=Math.floor(i/3600),p=Math.floor(i%3600/60);return s>0?`${s} \u5C0F\u65F6 ${p} \u5206`:`${p} \u5206\u949F`}function po(n){let i=Number(n)||0;return i?i<1024**2?`${Math.round(i/1024)} KB`:i<1024**3?`${(i/1024**2).toFixed(1)} MB`:`${(i/1024**3).toFixed(1)} GB`:"0 B"}function gl(n){if(!n)return"";let i=new Date(n),s=p=>String(p).padStart(2,"0");return`${i.getFullYear()}-${s(i.getMonth()+1)}-${s(i.getDate())} ${s(i.getHours())}:${s(i.getMinutes())}`}function vl(n){let i=n?.projectDir;return i?n?.projectKind==="workspace"?`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 models/\uFF08${i}\uFF09`:`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u63D2\u4EF6\u76EE\u5F55\uFF08${i}\uFF09`:"\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u6570\u636E\u76EE\u5F55\u91CC"}function fl(n){return n?.projectKind==="workspace"?"\u7528\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u7528\u9879\u76EE\u6587\u4EF6\u5939"}function ml(n){return n?.custom?"\u81EA\u5B9A\u4E49\u4F4D\u7F6E":n?.projectDir&&n.dir===n.projectDir?n.projectKind==="workspace"?"\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u9879\u76EE\u6587\u4EF6\u5939":n?.legacyDir&&n.dir===n.legacyDir?"\u539F\u6709\u7684 ~/.podwave/models":"\u9ED8\u8BA4\u4F4D\u7F6E"}var Zs=[{id:"cloud",title:"\u7701\u5FC3\u4E91\u7AEF",tag:"\u63A8\u8350",desc:"\u65E0\u9700\u4E0B\u8F7D\u672C\u5730\u6A21\u578B\u3002\u8BF7\u786E\u8BA4\u6240\u9009\u901A\u9053\u652F\u6301\u8BED\u97F3\u8BC6\u522B\u3002"},{id:"offline",title:"\u5B8C\u5168\u79BB\u7EBF\u514D\u8D39",tag:"\u96F6\u8D39\u7528",desc:"\u97F3\u9891\u4E0E\u5B57\u5E55\u4E0D\u51FA\u672C\u673A\uFF0C\u4F7F\u7528\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u4E0E\u672C\u5730\u7FFB\u8BD1\u6A21\u578B\u3002"},{id:"hybrid",title:"\u7701\u94B1\u6DF7\u5408",tag:"\u5747\u8861",desc:"\u672C\u5730\u514D\u8D39\u8F6C\u5199 + DSH \u5F53\u524D\u6A21\u578B\u9AD8\u8D28\u91CF\u7FFB\u8BD1\u3002"}];function Nn(){let{theme:n,mode:i,systemTheme:s,setMode:p}=Er(),[u,g]=(0,o.useState)("api"),[f,N]=(0,o.useState)("auto"),[v,$]=(0,o.useState)("dsh"),[E,z]=(0,o.useState)(""),[w,C]=(0,o.useState)({defaultSelection:null,providers:[]}),[S,F]=(0,o.useState)(!1),[B,Y]=(0,o.useState)("zh"),[ee,H]=(0,o.useState)(!0),[de,ye]=(0,o.useState)(!0),[Oe,fe]=(0,o.useState)(!0),[tt,me]=(0,o.useState)(""),[Se,he]=(0,o.useState)(null),[Ee,_e]=(0,o.useState)("https://api.deepseek.com"),[re,be]=(0,o.useState)("deepseek-chat"),[L,U]=(0,o.useState)(""),[ae,ke]=(0,o.useState)([]),[Ie,$e]=(0,o.useState)(!1),[Ue,Ke]=(0,o.useState)(""),[Pe,Pt]=(0,o.useState)(!1),[Je,te]=(0,o.useState)(""),[ue,x]=(0,o.useState)([]),[X,Ne]=(0,o.useState)(!0),[Xe,vt]=(0,o.useState)("bilingual"),[He,lt]=(0,o.useState)("auto"),[Le,j]=(0,o.useState)(!0),[ie,Ce]=(0,o.useState)(!1),[Fe,h]=(0,o.useState)(.78),[q,$t]=(0,o.useState)(18),[da,Mo]=(0,o.useState)(15),[To,Do]=(0,o.useState)(780),[Ct,Eo]=(0,o.useState)(""),nr=(0,o.useRef)(0),[Ht,Po]=(0,o.useState)(!1),[pa,Ae]=(0,o.useState)(""),[sr,V]=(0,o.useState)(15),[eo,Ve]=(0,o.useState)(!0),[Vt,Pr]=(0,o.useState)(6),[Wt,qt]=(0,o.useState)(6),[co,dt]=(0,o.useState)([]),[Me,Kt]=(0,o.useState)(null),[Lt,ir]=(0,o.useState)(""),[lr,ca]=(0,o.useState)(!1),[Lr,ot]=(0,o.useState)({asrModel:"",translateModel:""}),[ft,oe]=(0,o.useState)(""),[dr,It]=(0,o.useState)(""),[rt,pt]=(0,o.useState)(null),[uo,mt]=(0,o.useState)({showSidebarPanel:!0}),[zt,Lo]=(0,o.useState)({mode:"copy",orphans:0,orphanBytes:0}),[pr,Ua]=(0,o.useState)([]),[Io,ua]=(0,o.useState)(""),[nt,ga]=(0,o.useState)(0),[Ir,le]=(0,o.useState)(0),[St,Be]=(0,o.useState)({files:0,bytes:0}),[go,Ar]=(0,o.useState)(!1),[pe,ht]=(0,o.useState)(null),[va,fa]=(0,o.useState)(null),[Ao,ma]=(0,o.useState)(null),[Oo,Or]=(0,o.useState)(!1),[Fo,cr]=(0,o.useState)("auto"),[ur,Bo]=(0,o.useState)(!1),[Jt,Fr]=(0,o.useState)(null),[gr,Br]=(0,o.useState)(!1),[bt,Mt]=(0,o.useState)(""),[vo,vr]=(0,o.useState)(""),[fr,ne]=(0,o.useState)(""),ha=(0,o.useRef)(0),J=(0,o.useCallback)(l=>{vr(l),window.clearTimeout(ha.current),ha.current=window.setTimeout(()=>vr(""),2400)},[]),jo=(0,o.useCallback)(async()=>{try{let d=(await navigator.mediaDevices.enumerateDevices()).filter(y=>y.kind==="audioinput");return x(d),d}catch{return[]}},[]),fo=(0,o.useCallback)(async()=>{try{let[l,d,y,Z,Ye,ao,Gr,xr,Ka,Ze,no,wa]=await Promise.all([De(`${K}/history`),De(`${K}/live/history`).catch(()=>({items:[]})),De(`${K}/models`),De(`${K}/translate/settings`),De(`${K}/ui-settings`),De(`${K}/transcribe/settings`),De(`${K}/import/settings`),De(`${K}/setup`),De(`${K}/update`),De(`${K}/live`),De(`${K}/xyz/cache`).catch(()=>({files:0,bytes:0})),De(`${K}/dsh/models`).catch(()=>({defaultSelection:null,providers:[]}))]);C({defaultSelection:wa?.defaultSelection||null,providers:Array.isArray(wa?.providers)?wa.providers:[]}),Be({files:Number(no?.files)||0,bytes:Number(no?.bytes)||0}),ht(xr),Fr(Ka),xr?.job?.status==="running"&&Bo(!0),Lo({mode:Gr.mode||"copy",orphans:Gr.orphans||0,orphanBytes:Gr.orphanBytes||0}),mt({showSidebarPanel:Ye?.showSidebarPanel!==!1}),ye(Ye?.autoShowTranslation!==!1),Po(Ye?.advancedOpen===!0),Ae((ao.hotwords||[]).join(" ")),V(ao.chunkMinutes||15),Ve(ao.diarize!==!1),Pr(Number.isFinite(Number(ao.concurrency))?Number(ao.concurrency):6),g(ao.provider||"api"),N(ao.asrChannel||"auto"),fe(ao.realtime!==!1),te(Ze?.deviceId||""),Ne(Ze?.saveOnStop!==!1),vt(["original","bilingual","translation"].includes(Ze?.displayMode)?Ze.displayMode:"bilingual"),lt(Ze?.source||"auto"),j(Ze?.tap?.supported!==!1),Ce(!!Ze?.draft?.available),Number.isFinite(Number(Ze?.opacity))&&h(Number(Ze.opacity)),Number.isFinite(Number(Ze?.fontSize))&&$t(Number(Ze.fontSize)),Number.isFinite(Number(Ze?.translationFontSize))&&Mo(Number(Ze.translationFontSize)),Number.isFinite(Number(Ze?.width))&&Do(Number(Ze.width)),jo(),Ua(l.items||[]),ua(l.dir||""),ga(Number(l.bytes)||0),le(Array.isArray(d?.items)?d.items.length:0),dt(y.models||[]),Kt(y.storage||null),ir(y.storage?.dir||""),ot(y.config||{asrModel:"",translateModel:""}),pt(y.transcribe||null),oe(y.config?.asrModel||""),It(y.config?.translateModel||""),he(Z),$(Z.provider||"dsh"),z(Z.dshRoute||""),Y(Z.target==="en"?"en":"zh"),H(Z.autoAfterTranscribe!==!1),_e(Z.apiBase||"https://api.deepseek.com"),be(Z.apiModel||"deepseek-chat"),U(""),qt(Number.isFinite(Number(Z.concurrency))?Number(Z.concurrency):6),ne(""),Z.provider==="api"&&je(`${K}/translate/models`,"POST",{base:Z.apiBase,key:void 0}).then(Yr=>{let xa=Array.isArray(Yr?.models)?Yr.models:[];ke(xa),Ke(xa.length?`\u5DF2\u53D1\u73B0 ${xa.length} \u4E2A\u6A21\u578B`:"")}).catch(()=>{})}catch(l){ne(l.message)}},[jo]);(0,o.useEffect)(()=>{fo()},[fo]),(0,o.useEffect)(()=>{let l=!1;return De(`${K}/setup/plan?source=${Fo}&mode=${u==="local"||v==="local"?"local":"basic"}`).then(y=>{l||fa(y)}).catch(()=>{}),()=>{l=!0}},[Fo,u,v,pe?.job?.status]),(0,o.useEffect)(()=>{if(!ur&&pe?.job?.status!=="running")return;let l=window.setInterval(async()=>{try{let d=await De(`${K}/setup`);ht(d),d.job?.status!=="running"&&(Bo(!1),fo())}catch{}},2500);return()=>window.clearInterval(l)},[ur,pe?.job?.status,fo]);let Ha=u==="api"&&v==="dsh"?"cloud":u==="local"&&v==="local"?"offline":u==="local"&&v==="dsh"?"hybrid":"custom",Xt=async l=>{if(!tt){me(l),ne("");try{let d=await je(`${K}/preset`,"POST",{preset:l});d.transcribe&&(g(d.transcribe.provider||"api"),d.transcribe.runtime&&pt(d.transcribe.runtime)),d.translate&&(he(d.translate),$(d.translate.provider||"dsh"),H(d.translate.autoAfterTranscribe!==!1)),d.models&&(ot(d.models.config||{asrModel:"",translateModel:""}),oe(d.models.config?.asrModel||""),It(d.models.config?.translateModel||""),dt(d.models.models||[]),Kt(d.models.storage||null));let y=Zs.find(Z=>Z.id===l)?.title||l;J(`\u5DF2\u5207\u6362\u5230\u300C${y}\u300D`)}catch(d){ne(d.message)}finally{me("")}}},st=async(l,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ne("");try{let y=await je(`${K}/transcribe/settings`,"PUT",l);y.provider&&g(y.provider),y.asrChannel&&N(y.asrChannel),typeof y.realtime=="boolean"&&fe(y.realtime),typeof y.diarize=="boolean"&&Ve(y.diarize),Number.isFinite(Number(y.chunkMinutes))&&V(Number(y.chunkMinutes)),Number.isFinite(Number(y.concurrency))&&Pr(Number(y.concurrency)),Array.isArray(y.hotwords)&&Ae(y.hotwords.join(" ")),y.runtime&&pt(y.runtime),d&&J(d)}catch(y){ne(y.message)}},At=async(l,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ne("");try{let y=await je(`${K}/translate/settings`,"PUT",l);return he(y),$(y.provider||"dsh"),typeof y.dshRoute=="string"&&z(y.dshRoute),Y(y.target==="en"?"en":"zh"),H(y.autoAfterTranscribe!==!1),y.apiBase&&_e(y.apiBase),y.apiModel&&be(y.apiModel),Number.isFinite(Number(y.concurrency))&&qt(Number(y.concurrency)),d&&J(d),y}catch(y){return ne(y.message),null}},jr=async(l,d="")=>{try{let y=await je(`${K}/ui-settings`,"PUT",l);typeof y?.showSidebarPanel=="boolean"&&mt({showSidebarPanel:y.showSidebarPanel}),typeof y?.autoShowTranslation=="boolean"&&ye(y.autoShowTranslation),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:y})),d&&J(d)}catch(y){ne(y.message)}},mr=async(l,d="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ne("");try{let y=await je(`${K}/live/settings`,"PUT",l);typeof y.saveOnStop=="boolean"&&Ne(y.saveOnStop),["original","bilingual","translation"].includes(y.displayMode)&&vt(y.displayMode),y.source&&lt(y.source),typeof y.deviceId=="string"&&te(y.deviceId),d&&J(d)}catch(y){ne(y.message)}},_o=async()=>{let l=L.trim();if(!l)return;Mt("key");let d=await At({apiKey:l},"API Key \u5DF2\u4FDD\u5B58");Mt(""),d&&(U(""),De(`${K}/transcribe/settings`).then(y=>{y?.runtime&&pt(y.runtime)}).catch(()=>{}))},hr=async(l=Ee,d=re)=>{let y=String(l||"").trim(),Z=String(d||"").trim(),Ye={};y&&(Ye.apiBase=y),Z&&Z!=="__saved"&&(Ye.apiModel=Z),Object.keys(Ye).length&&await At(Ye,"\u7F51\u5173\u8BBE\u7F6E\u5DF2\u4FDD\u5B58")},_r=async()=>{let l=pa.split(/[\s,，、]+/).map(d=>d.trim()).filter(Boolean).slice(0,500);await st({hotwords:l},"\u70ED\u8BCD\u5DF2\u4FDD\u5B58")},Uo=async l=>{ne("");try{let d=await je(`${K}/models`,"PUT",l);ot(d.config),oe(d.config?.asrModel||""),It(d.config?.translateModel||""),dt(d.models||[]),pt(d.transcribe||null),d.translate&&he(d.translate),J("\u6A21\u578B\u5DF2\u5207\u6362")}catch(d){ne(d.message)}},mo=l=>{Number.isFinite(Number(l.opacity))&&h(Number(l.opacity)),Number.isFinite(Number(l.fontSize))&&$t(Number(l.fontSize)),Number.isFinite(Number(l.translationFontSize))&&Mo(Number(l.translationFontSize)),Number.isFinite(Number(l.width))&&Do(Number(l.width)),window.clearTimeout(nr.current),nr.current=window.setTimeout(()=>{je(`${K}/live/settings`,"PUT",l).catch(d=>ne(d.message))},300)},Gt=async()=>{Eo("\u6B63\u5728\u8BF7\u6C42\u97F3\u9891\u8BBE\u5907\u6743\u9650\u2026");try{let d=await navigator.mediaDevices.getUserMedia({audio:!0});for(let y of d.getTracks())y.stop()}catch(d){Eo(`\u65E0\u6CD5\u8BFB\u53D6\u97F3\u9891\u8BBE\u5907\uFF1A${d.message||d}`);return}let l=await jo();Eo(l.length?`\u627E\u5230 ${l.length} \u4E2A\u97F3\u9891\u8F93\u5165\u8BBE\u5907`:"\u672A\u53D1\u73B0\u97F3\u9891\u8F93\u5165\u8BBE\u5907")},Ur=async(l="basic")=>{ne(""),Bo(!0);try{await je(`${K}/setup/install`,"POST",{source:Fo,mode:l});let d=await De(`${K}/setup`);ht(d),J(l==="local"?"\u5F00\u59CB\u4E0B\u8F7D\u79BB\u7EBF\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u2026":"\u5F00\u59CB\u5B89\u88C5\u57FA\u7840\u7EC4\u4EF6\u2026")}catch(d){Bo(!1),ne(d.message)}},br=async()=>{try{await je(`${K}/setup/cancel`,"POST",{}),J("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u5B89\u88C5")}catch(l){ne(l.message)}},ho=async()=>{Or(!0);try{let l=await De(`${K}/setup/verify`);ma(l),J(l.ok?"\u73AF\u5883\u68C0\u67E5\u5168\u90E8\u901A\u8FC7":"\u90E8\u5206\u68C0\u67E5\u9879\u672A\u901A\u8FC7")}catch(l){J(l.message||"\u68C0\u67E5\u5931\u8D25")}finally{Or(!1)}},Tt=async()=>{try{let l=await De(`${K}/setup/diagnose`),d=JSON.stringify(l,null,2);try{await navigator.clipboard.writeText(d)}catch{let y=document.createElement("textarea");y.value=d,y.style.position="fixed",y.style.opacity="0",document.body.appendChild(y),y.select(),document.execCommand("copy"),y.remove()}J("\u8BCA\u65AD\u4FE1\u606F\u5DF2\u590D\u5236")}catch(l){J(l.message||"\u590D\u5236\u5931\u8D25")}},Hr=async()=>{F(!0);try{let[l,d,y]=await Promise.all([De(`${K}/dsh/models?force=1`),De(`${K}/transcribe/settings`).catch(()=>null),De(`${K}/translate/settings`).catch(()=>null)]);C({defaultSelection:l?.defaultSelection||null,providers:Array.isArray(l?.providers)?l.providers:[]}),d?.runtime&&pt(d.runtime),d?.asrChannel&&N(d.asrChannel),y&&he(y),J("\u5DF2\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868")}catch(l){ne(l.message||"\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{F(!1)}},wr=async()=>{$e(!0),Ke("");try{let l=await je(`${K}/translate/models`,"POST",{base:Ee,key:L.trim()||void 0}),d=Array.isArray(l?.models)?l.models:[];ke(d),Ke(d.length?`\u5DF2\u53D1\u73B0 ${d.length} \u4E2A\u6A21\u578B`:"\u8BE5\u5730\u5740\u672A\u8FD4\u56DE\u6A21\u578B\u5217\u8868\uFF0C\u53EF\u624B\u52A8\u8F93\u5165")}catch(l){Ke(l.message||"\u83B7\u53D6\u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{$e(!1)}},Ho=async(l,d=!0,y=!1)=>{ca(!0),ne("");try{let Z=await je(`${K}/models/dir`,"POST",{dir:l,move:d,shortcut:y,expectedDir:Me?.dir});Kt(Z.storage||null),dt(Z.models||[]),ir(Z.storage?.dir||"");let Ye=(Z.moved||[]).length;J(Ye?`\u5DF2\u8FC1\u79FB ${Ye} \u4E2A\u6A21\u578B`:"\u6A21\u578B\u76EE\u5F55\u5DF2\u66F4\u65B0")}catch(Z){ne(Z.message)}finally{ca(!1)}},Ge=async l=>{Mt(`model:${l}`),ne("");try{let d=await je(`${K}/models/remove`,"POST",{name:l,expectedDir:Me?.dir});Kt(d||null),dt(d.models||[]),J(`\u5DF2\u5220\u9664 ${l}`)}catch(d){ne(d.message)}finally{Mt("")}},to=async l=>{ne("");try{let d=await je(`${K}/import/settings`,"PUT",{mode:l});Lo(y=>({...y,mode:d.mode})),J("\u5BFC\u5165\u65B9\u5F0F\u5DF2\u4FDD\u5B58")}catch(d){ne(d.message)}},bo=async()=>{if(zt.orphans&&await ut({title:"\u6E05\u7406\u5BFC\u5165\u526F\u672C",message:`\u6E05\u7406 ${zt.orphans} \u4E2A\u672A\u5F15\u7528\u7684\u5BFC\u5165\u526F\u672C\uFF1F\u4E0D\u4F1A\u5F71\u54CD\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u6E05\u7406"})){Mt("imports");try{let l=await je(`${K}/imports/orphans`,"DELETE",{});Lo(d=>({...d,orphans:0,orphanBytes:0})),J(`\u5DF2\u6E05\u7406 ${l.removed||0} \u4E2A\u526F\u672C`)}catch(l){ne(l.message)}finally{Mt("")}}},Vo=async()=>{Br(!0);try{Fr(await De(`${K}/update?force=1`))}catch{J("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}finally{Br(!1)}},Wo=()=>{let l=!Ht;Po(l),je(`${K}/ui-settings`,"PUT",{advancedOpen:l}).catch(()=>{})},oo=co.length?co:[{name:Lr.asrModel||"moss-transcribe-diarize",kind:"asr",ready:!!rt?.modelReady},{name:Lr.translateModel||"hy-mt3-1.8b-4bit",kind:"translate",ready:!!Se?.localReady}],Vr=l=>l.kind||(/asr|sensevoice|sherpa|moss/i.test(l.name)?"asr":/^hy-mt/i.test(l.name)?"translate":""),Wr=oo.filter(l=>Vr(l)==="asr"&&l.ready!==!1),ge=oo.filter(l=>Vr(l)==="translate"&&l.ready!==!1),Dt=(l,d)=>{if(!d||l.some(Z=>Z.name===d))return l;let y=oo.find(Z=>Z.name===d);return[{name:d,ready:y?y.ready!==!1:!1,kind:y?.kind||"",missing:!0},...l]},qr=Dt(Wr.length?Wr:oo,ft),ro=Dt(ge.length?ge:oo,dr),Kr=!!(rt?.installed&&rt?.modelReady),Yt=!!Se?.localReady,Va=u==="local"&&!Kr||v==="local"&&!Yt,qo=!!(Se?.hasApiKey||rt?.api?.hasKey),Jr=Array.isArray(rt?.asrChannels)?rt.asrChannels:[],Zt=rt?.activeAsrChannel||null,ba=!!(rt?.api?.hasKey||Zt),Xr=Se?.dshDefaultLabel||(w.defaultSelection?`${w.defaultSelection.provider} / ${w.defaultSelection.model}`:""),Wa=!E||w.providers.some(l=>l.models?.some(d=>d.value===E)),qa=!!(la&&pe?.version&&pe.version!==la),Qt=!!(ur||pe?.job?.status==="running");return o.default.createElement("div",{className:"podwave-root podwave-settings-host","data-pw-theme":n,style:{height:"auto",overflow:"visible"}},o.default.createElement("style",null,Aa),o.default.createElement("div",{className:"podwave-settings"},o.default.createElement("header",{className:"settings-head"},o.default.createElement("h1",null,"Podwave"),o.default.createElement("p",null,"\u6240\u6709\u4FEE\u6539\u81EA\u52A8\u4FDD\u5B58\uFF0C\u7ACB\u5373\u751F\u6548\u3002")),qa?o.default.createElement("div",{className:"settings-stale"},"\u63D2\u4EF6\u5DF2\u66F4\u65B0\u5230 v",la,"\uFF0C\u5F53\u524D\u8FD0\u884C\u7684\u540E\u53F0\u4ECD\u662F v",pe.version,"\u3002",o.default.createElement("strong",null,"\u91CD\u542F DSH")," \u540E\u6240\u6709\u65B0\u4F18\u5316\u5C06\u5B8C\u5168\u751F\u6548\u3002"):null,fr?o.default.createElement("div",{className:"banner error",onClick:()=>ne("")},fr):null,vo?o.default.createElement("div",{className:"settings-message"},vo):null,o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5916\u89C2\u6A21\u5F0F"),o.default.createElement("p",{className:"settings-hint"},"\u5207\u6362\u6D45\u8272\u3001\u6DF1\u8272\u6216\u81EA\u52A8\u8DDF\u968F\u7CFB\u7EDF\u5916\u89C2\uFF0C\u4E3B\u754C\u9762\u4E0E\u8BBE\u7F6E\u9875\u5B9E\u65F6\u540C\u6B65\u3002"),o.default.createElement("div",{className:"theme-cards",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},o.default.createElement("button",{type:"button",className:`theme-card ${i==="light"?"is-active":""}`,"aria-pressed":i==="light",onClick:()=>{p("light"),J("\u5DF2\u5207\u6362\u5230\u6D45\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-l"}),o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"}),o.default.createElement("div",{className:"sw-bar is-c"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6D45\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u62C9\u4E1D\u6696\u7070\u9762\u677F\uFF0C\u65E5\u95F4\u9AD8\u6E05\u6670"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="dark"?"is-active":""}`,"aria-pressed":i==="dark",onClick:()=>{p("dark"),J("\u5DF2\u5207\u6362\u5230\u6DF1\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-dark-l"}),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}),o.default.createElement("div",{className:"sw-bar is-c-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6DF1\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u9633\u6781\u77F3\u58A8\u6697\u9762\uFF0C\u591C\u95F4\u4F4E\u7729\u5149"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="system"?"is-active":""}`,"aria-pressed":i==="system",onClick:()=>{p("system"),J("\u5DF2\u5207\u6362\u4E3A\u8DDF\u968F\u7CFB\u7EDF")}},o.default.createElement("div",{className:"theme-swatch sw-sys","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"})),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u8DDF\u968F\u7CFB\u7EDF"),o.default.createElement("span",null,"\u5F53\u524D\u7CFB\u7EDF\u4E3A",s==="dark"?"\u6DF1\u8272":"\u6D45\u8272"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u4F7F\u7528\u65B9\u5F0F\uFF08\u4E00\u952E\u914D\u7F6E\uFF09"),o.default.createElement("p",{className:"settings-hint"},"\u9009\u4E00\u79CD\u6700\u987A\u624B\u7684\u65B9\u5F0F\uFF0C\u8F6C\u5199\u548C\u7FFB\u8BD1\u4F1A\u81EA\u52A8\u914D\u5408\u597D\u3002"),o.default.createElement("div",{className:"preset-grid"},Zs.map(l=>{let d=Ha===l.id;return o.default.createElement("button",{key:l.id,type:"button",className:`preset-card ${d?"is-active":""}`,disabled:!!tt,onClick:()=>Xt(l.id)},o.default.createElement("div",{className:"preset-head"},o.default.createElement("span",{className:"preset-title"},l.title),o.default.createElement("span",{className:`preset-tag ${d?"is-active":""}`},d?"\u5F53\u524D":l.tag)),o.default.createElement("p",{className:"preset-desc"},l.desc))})),o.default.createElement("div",{className:"preset-summary"},o.default.createElement("span",null,"\u8F6C\u5199\uFF1A",u==="local"?Kr?`\u672C\u5730 ${rt?.modelName||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u6A21\u578B\u672A\u5C31\u7EEA":ba?`${Zt?.label||"DSH \u4E91\u7AEF\u8BC6\u522B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672A\u68C0\u6D4B\u5230 DSH \u8BED\u97F3\u901A\u9053"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u7FFB\u8BD1\uFF1A",v==="dsh"?Se?.dshReady?`DSH\uFF08${Se.dshLabel}\uFF09`:"DSH \u6A21\u578B\uFF08\u5F85\u9009\u62E9\uFF09":v==="local"?Yt?`\u672C\u5730 ${Se?.localModel||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u7FFB\u8BD1\u672A\u5C31\u7EEA":`\u81EA\u5B9A\u4E49 API\uFF08${re}\uFF09`)),Va?o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{className:"settings-btn",disabled:Qt,onClick:()=>Ur("local")},Qt?"\u6B63\u5728\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B\u2026":"\u4E00\u952E\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B"),Qt?o.default.createElement("button",{className:"settings-btn ghost",onClick:br},"\u53D6\u6D88"):o.default.createElement("span",{className:"settings-status"},va?.totalBytes?`\u7EA6\u9700\u4E0B\u8F7D ${po(va.totalBytes)}`:"\u5B89\u88C5 Python \u8FD0\u884C\u73AF\u5883\u4E0E\u63A8\u8350\u672C\u5730\u6A21\u578B")):null,pe?.job&&(Qt||pe.job.error)?o.default.createElement("div",{className:"setup-job"},o.default.createElement("div",{className:"setup-job-line"},o.default.createElement("span",null,pe.job.stage||pe.job.status),o.default.createElement("span",null,pe.job.progress||0,"% \xB7 ",po(pe.job.bytes)," / ",po(pe.job.expected))),o.default.createElement("div",{className:"setup-progress"},o.default.createElement("span",{style:{width:`${pe.job.progress||0}%`}})),pe.job.error?o.default.createElement("p",{className:"settings-empty"},"\u5931\u8D25\uFF1A",pe.job.error):null):null,o.default.createElement("div",{className:"settings-fields",style:{marginTop:14}},o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u8F6C\u5199\u6A21\u578B"),u==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:ft,onChange:l=>Uo({asrModel:l.target.value})},qr.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},Kr?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:f,onChange:l=>{let d=l.target.value;N(d),st({asrChannel:d},"\u8F6C\u5199\u901A\u9053\u5DF2\u5207\u6362")}},o.default.createElement("option",{value:"auto"},"\u8DDF\u968F DSH \u6240\u9009\u8BED\u97F3\u6A21\u578B",f==="auto"&&Zt?`\uFF08${Zt.label}\uFF09`:"\uFF08\u4E0D\u81EA\u52A8\u6362\u901A\u9053\uFF09"),f!=="auto"&&!Jr.some(l=>l.id===f)?o.default.createElement("option",{value:f},f,"\uFF08\u5F53\u524D\u4E0D\u53EF\u7528\uFF09"):null,Jr.map(l=>o.default.createElement("option",{key:l.id,value:l.id},l.label))),o.default.createElement("span",{className:"settings-status",title:rt?.asrError||void 0},ba?"\u5DF2\u5C31\u7EEA":"\u6240\u9009\u901A\u9053\u4E0D\u53EF\u7528"))),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u6A21\u578B"),v==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:dr,onChange:l=>Uo({translateModel:l.target.value})},ro.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},Yt?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):v==="api"?o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"settings-status",style:{flex:1}},"\u81EA\u5B9A\u4E49\u7F51\u5173\uFF08",re,"\uFF09"),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>{Ht||Wo()}},"\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:E,onChange:l=>{let d=l.target.value;z(d),At({provider:"dsh",dshRoute:d},d?"\u5DF2\u56FA\u5B9A DSH \u7FFB\u8BD1\u6A21\u578B":"\u5DF2\u8BBE\u4E3A\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B")}},o.default.createElement("option",{value:""},"\u8DDF\u968F DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B",Xr?`\uFF08${Xr}\uFF09`:""),!Wa&&E?o.default.createElement("option",{value:E},E,"\uFF08\u5DF2\u4FDD\u5B58\uFF09"):null,w.providers.map(l=>o.default.createElement("optgroup",{key:l.id,label:l.name},l.models.map(d=>o.default.createElement("option",{key:d.value,value:d.value},d.name!==d.id?`${d.name} (${d.id})`:d.id))))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",disabled:S,onClick:Hr},S?"\u540C\u6B65\u4E2D\u2026":"\u5237\u65B0\u6A21\u578B"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B57\u5E55\u4E0E\u7FFB\u8BD1"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u76EE\u6807\u8BED\u8A00"),o.default.createElement("select",{value:B,onChange:l=>{let d=l.target.value==="en"?"en":"zh";Y(d),At({target:d},"\u76EE\u6807\u8BED\u8A00\u5DF2\u66F4\u65B0"),jr({translateTarget:d})}},o.default.createElement("option",{value:"zh"},"\u4E2D\u6587\uFF08\u5916\u8BED\u81EA\u52A8\u8BD1\u6210\u4E2D\u6587\uFF09"),o.default.createElement("option",{value:"en"},"English\uFF08\u4E2D\u6587\u81EA\u52A8\u8BD1\u6210\u82F1\u6587\uFF09"))),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:ee,onChange:l=>{let d=l.target.checked;H(d),At({autoAfterTranscribe:d})}}),o.default.createElement("span",null,"\u5916\u8BED\u64AD\u5BA2\u8F6C\u5199\u5B8C\u81EA\u52A8\u7FFB\u8BD1\uFF08\u4E2D\u6587\u64AD\u5BA2\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4E0D\u7528\u518D\u624B\u52A8\u70B9\u7FFB\u8BD1\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:de,onChange:l=>{let d=l.target.checked;ye(d),jr({autoShowTranslation:d},"\u5DF2\u81EA\u52A8\u4FDD\u5B58")}}),o.default.createElement("span",null,"\u6253\u5F00\u5DF2\u6709\u8BD1\u6587\u7684\u5355\u96C6\u65F6\u9ED8\u8BA4\u5C55\u793A\u53CC\u8BED\u5B57\u5E55")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Oe,onChange:l=>{let d=l.target.checked;fe(d),st({realtime:d})}}),o.default.createElement("span",null,"\u8FB9\u64AD\u8FB9\u51FA\u5B57\u5E55\uFF08\u4E91\u7AEF\u8F6C\u5199\u6A21\u5F0F\u4E0B\uFF0C\u64AD\u653E\u65F6\u6309\u8FDB\u5EA6\u6EDA\u52A8\u8BC6\u522B\uFF09")))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B9E\u65F6\u5B57\u5E55\uFF08\u542C\u7535\u8111\u58F0\u97F3\uFF09"),o.default.createElement("p",{className:"settings-hint"},Le?"macOS 14.2+ \u76F4\u63A5\u76D1\u542C\u7CFB\u7EDF\u58F0\u97F3\uFF0C\u65E0\u9700\u865A\u62DF\u58F0\u5361\u3002\u5B57\u5E55\u6846\u53EF\u76F4\u63A5\u62D6\u8FB9\u7F18\u6216\u53F3\u4E0B\u89D2\u6539\u5927\u5C0F\uFF08\u53CC\u51FB\u53F3\u4E0B\u89D2\u6062\u590D\u81EA\u52A8\u9AD8\u5EA6\uFF09\uFF0C\u60AC\u505C\u70B9 \u2699 \u53EF\u968F\u65F6\u5207\u663E\u793A\u5185\u5BB9\u3002":"\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891\u3001\u76F4\u64AD\u6216\u4F1A\u8BAE\uFF0C\u9700\u8981\u914D\u5408\u865A\u62DF\u58F0\u5361\uFF08\u53EF\u5728\u4E0B\u65B9\u9AD8\u7EA7\u8BBE\u7F6E\u4E2D\u9009\u8BBE\u5907\uFF09\u3002"),o.default.createElement("div",{className:"preset-summary",style:{marginBottom:12,alignItems:"center"}},o.default.createElement("span",null,"\u91C7\u96C6\uFF1A",Le?"\u7CFB\u7EDF\u97F3\u9891\u76F4\u91C7\uFF08\u5DF2\u652F\u6301\uFF09":"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u77AC\u65F6\u6EDA\u5B57\u8349\u7A3F\uFF1A",ie?"\u5DF2\u542F\u7528\uFF08\u672C\u5730 SenseVoice\uFF09":"\u672A\u5B89\u88C5 SenseVoice\uFF0C\u4F7F\u7528\u4E91\u7AEF\u76F4\u51FA"),Le?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>je(`${K}/live/open-privacy`,"POST",{}).catch(()=>{}),title:"\u524D\u5F80 macOS \u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u5F55\u5C4F\u4E0E\u7CFB\u7EDF\u5F55\u97F3"},"\u6253\u5F00\u7CFB\u7EDF\u5F55\u97F3\u6743\u9650\u8BBE\u7F6E"):null),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u663E\u793A\u5185\u5BB9"),o.default.createElement("select",{value:Xe,onChange:l=>{let d=l.target.value;vt(d),mr({displayMode:d},"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F\u5DF2\u66F4\u65B0")}},o.default.createElement("option",{value:"bilingual"},"\u539F\u6587 + \u8BD1\u6587\uFF08\u53CC\u8BED\uFF09"),o.default.createElement("option",{value:"original"},"\u4EC5\u663E\u793A\u539F\u6587\uFF08\u66F4\u5FEB\uFF0C\u4E0D\u8C03\u7528\u7FFB\u8BD1\uFF09"),o.default.createElement("option",{value:"translation"},"\u4EC5\u663E\u793A\u8BD1\u6587\uFF08\u65E0\u8BD1\u6587\u65F6\u5E73\u6ED1\u663E\u793A\u539F\u6587\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E95\u677F\u4E0D\u900F\u660E\u5EA6"),o.default.createElement("input",{type:"range",min:"15",max:"100",step:"1",value:Math.round(Fe*100),onChange:l=>mo({opacity:Number(l.target.value)/100})}),o.default.createElement("span",{className:"settings-status"},Math.round(Fe*100),"%")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u539F\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:q,onChange:l=>mo({fontSize:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},q,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u8BD1\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"10",max:"42",step:"1",value:da,onChange:l=>mo({translationFontSize:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},da,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7A97\u53E3\u5BBD\u5EA6"),o.default.createElement("input",{type:"range",min:"380",max:"1200",step:"10",value:To,onChange:l=>mo({width:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},To,"px")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:X,onChange:l=>{let d=l.target.checked;Ne(d),mr({saveOnStop:d})}}),o.default.createElement("span",null,"\u505C\u6B62\u5B9E\u65F6\u5B57\u5E55\u65F6\u81EA\u52A8\u4FDD\u5B58\u8BB0\u5F55\uFF08\u53EF\u5728 Podwave \u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u56DE\u770B\u4E0E\u5BFC\u51FA\uFF09")))),o.default.createElement("section",{className:`settings-card collapsible ${Ht?"is-open":""}`},o.default.createElement("button",{type:"button",className:"card-head",onClick:Wo,"aria-expanded":Ht,title:Ht?"\u6536\u8D77\u9AD8\u7EA7\u8BBE\u7F6E":"\u5C55\u5F00\u9AD8\u7EA7\u8BBE\u7F6E"},o.default.createElement("h2",null,"\u9AD8\u7EA7\u8BBE\u7F6E"),o.default.createElement("span",{className:"card-badge"},"\u6A21\u578B \xB7 \u7F51\u5173 \xB7 \u70ED\u8BCD \xB7 \u8BBE\u5907 \xB7 \u8BCA\u65AD"),o.default.createElement("span",{className:"card-caret","aria-hidden":"true"},"\u25BE")),Ht?o.default.createElement("div",{className:"advanced-body"},o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u7FFB\u8BD1\u5F15\u64CE\u4E0E\u81EA\u5B9A\u4E49\u7F51\u5173"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u5F15\u64CE"),o.default.createElement("select",{value:v,onChange:l=>At({provider:l.target.value})},o.default.createElement("option",{value:"dsh"},"DSH \u5F53\u524D\u6A21\u578B"),o.default.createElement("option",{value:"local"},"\u672C\u5730\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("option",{value:"api"},"\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9 API"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"API \u5730\u5740"),o.default.createElement("input",{value:Ee,onChange:l=>_e(l.target.value),onBlur:()=>hr(Ee,re),placeholder:"https://api.deepseek.com",spellCheck:!1})),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u5BF9\u8BDD\u6A21\u578B"),Pe||!ae.length?o.default.createElement("input",{value:re,onChange:l=>be(l.target.value),onBlur:()=>hr(Ee,re),placeholder:"deepseek-chat",spellCheck:!1}):o.default.createElement("select",{value:(ae.includes(re),re),onChange:l=>{let d=l.target.value;be(d),hr(Ee,d)}},!ae.includes(re)&&re?o.default.createElement("option",{value:re},re,"\uFF08\u5F53\u524D\u5DF2\u4FDD\u5B58\uFF09"):null,ae.map(l=>o.default.createElement("option",{key:l,value:l},l))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:wr,disabled:Ie},Ie?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u5217\u8868"),ae.length?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>Pt(l=>!l)},Pe?"\u9009\u5217\u8868":"\u624B\u586B"):null),Ue?o.default.createElement("p",{className:"settings-status"},Ue):null,o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u81EA\u5B9A\u4E49 API Key"),o.default.createElement("input",{type:"password",value:L,onChange:l=>U(l.target.value),onBlur:_o,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),_o())},placeholder:qo?`\u5DF2\u4FDD\u5B58 ${Se?.apiKeyMasked||"sk-****"}\uFF08\u53EF\u9009\uFF0C\u4EC5\u81EA\u5B9A\u4E49\u7F51\u5173\u7528\uFF09`:"sk-...\uFF08\u53EF\u9009\uFF0C\u4EC5\u4E0D\u4F7F\u7528 DSH \u901A\u9053\u65F6\u586B\u5199\uFF09",spellCheck:!1}),L.trim()?o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:bt==="key",onClick:_o},bt==="key"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"):o.default.createElement("span",{className:"settings-status"},qo?"\u5DF2\u914D\u7F6E":"\u672A\u586B\u5199")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E76\u884C\u7FFB\u8BD1\u6570"),o.default.createElement("input",{type:"number",min:"1",max:"12",value:Wt,onChange:l=>qt(l.target.value),onBlur:()=>At({concurrency:Math.min(12,Math.max(1,Math.round(Number(Wt)||6)))})}),o.default.createElement("span",{className:"settings-status"},"\u4E91\u7AEF / DSH \u751F\u6548\uFF0C\u672C\u5730\u6A21\u578B\u81EA\u52A8\u5355\u4EFB\u52A1")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u8F6C\u5199\u7EC6\u8282"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E13\u6709\u70ED\u8BCD"),o.default.createElement("input",{value:pa,onChange:l=>Ae(l.target.value),onBlur:_r,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),_r())},placeholder:"\u7A7A\u683C\u5206\u9694\uFF0C\u4F8B\u5982\uFF1ADeepSeek \u64AD\u5BA2 \u7845\u8C37"})),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u5206\u5757\uFF08\u5206\uFF09"),o.default.createElement("input",{type:"number",min:"1",max:"60",value:sr,onChange:l=>V(l.target.value),onBlur:()=>st({chunkMinutes:Math.min(60,Math.max(1,Number(sr)||15))})}),o.default.createElement("span",{className:"settings-status"},"\u4EC5\u672C\u5730\u6A21\u578B\u751F\u6548")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E76\u884C\u8F6C\u5199\u6570"),o.default.createElement("input",{type:"number",min:"1",max:"12",value:Vt,onChange:l=>Pr(l.target.value),onBlur:()=>st({concurrency:Math.min(12,Math.max(1,Math.round(Number(Vt)||6)))})}),o.default.createElement("span",{className:"settings-status"},"\u4E91\u7AEF\u901A\u9053\u751F\u6548\uFF0C\u672C\u5730\u6A21\u578B\u81EA\u52A8\u5355\u4EFB\u52A1")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:eo,onChange:l=>{let d=l.target.checked;Ve(d),st({diarize:d})}}),o.default.createElement("span",null,"\u81EA\u52A8\u8BC6\u522B\u8BF4\u8BDD\u4EBA\uFF08MOSS \u81EA\u5E26\uFF1B\u5176\u5B83\u5F15\u64CE\u9700\u672C\u5730\u58F0\u7EB9\u6A21\u578B\uFF09")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u672C\u5730\u6A21\u578B\u4E0E\u5B58\u50A8\u4F4D\u7F6E"),rt?.modelProblem?o.default.createElement("p",{className:"settings-stale"},rt.modelProblem):null,o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u8F6C\u5199\u6A21\u578B"),o.default.createElement("select",{value:ft,onChange:l=>{let d=l.target.value;oe(d),Uo({asrModel:d})}},qr.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":l.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09")))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u7FFB\u8BD1\u6A21\u578B"),o.default.createElement("select",{value:dr,onChange:l=>{let d=l.target.value;It(d),Uo({translateModel:d})}},ro.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":l.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09"))))),Me?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"model-path",style:{marginTop:10}},o.default.createElement("code",{className:"model-path-text",title:Me.dir},Me.dir),o.default.createElement("span",{className:"model-path-size"},ml(Me)," \xB7 \u5171 ",po(Me.totalBytes))),o.default.createElement("p",{className:"settings-hint"},vl(Me)),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u66F4\u6539\u5B58\u653E\u4F4D\u7F6E"),o.default.createElement("input",{value:Lt,onChange:l=>ir(l.target.value),placeholder:"~/Models/podwave",spellCheck:!1}),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:lr||Lt.trim()===Me.dir,onClick:()=>Ho(Lt,!0)},lr?"\u8FC1\u79FB\u4E2D\u2026":"\u8FC1\u79FB"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>je(`${K}/models/open`,"POST",{}).catch(()=>{})},"\u6253\u5F00\u6A21\u578B\u6587\u4EF6\u5939"),Me.projectDir&&Me.dir!==Me.projectDir?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:lr,onClick:()=>Ho(Me.projectDir,!0,!0)},fl(Me)):null,Me.custom?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:lr,onClick:()=>Ho("",!0)},"\u6062\u590D\u9ED8\u8BA4\u4F4D\u7F6E"):null),co.length?o.default.createElement("ul",{className:"model-list"},co.map(l=>o.default.createElement("li",{key:l.name,className:"model-row"},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},l.name),o.default.createElement("span",{className:"model-meta"},l.kindLabel," \xB7 ",po(l.bytes),l.inUse?" \xB7 \u4F7F\u7528\u4E2D":"",l.ready?"":" \xB7 \u672A\u5C31\u7EEA")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:l.inUse||bt===`model:${l.name}`,onClick:()=>Ge(l.name)},bt===`model:${l.name}`?"\u5220\u9664\u4E2D\u2026":"\u5220\u9664")))):null):null,o.default.createElement("div",{className:"model-row",style:{marginTop:12,borderTop:"1px solid var(--line-soft)",paddingTop:12}},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},"\u5C0F\u5B87\u5B99\u79BB\u7EBF\u97F3\u9891\u7F13\u5B58"),o.default.createElement("span",{className:"model-meta"},"\u5171 ",St.files," \u4E2A\u97F3\u9891 \xB7 ",po(St.bytes),"\uFF08\u6E05\u7406\u540E\u4E0D\u5F71\u54CD\u5DF2\u751F\u6210\u7684\u5B57\u5E55\u4E0E\u8BD1\u6587\uFF09")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:!St.bytes||go,onClick:async()=>{Ar(!0),ne("");try{let l=await fetch(`${K}/xyz/cache`,{method:"DELETE"}),d=await l.json().catch(()=>({}));if(!l.ok)throw new Error(d.error||"\u6E05\u7406\u5931\u8D25");Be({files:Number(d.files)||0,bytes:Number(d.bytes)||0}),J(`\u5DF2\u6E05\u7406 ${d.removedFiles||0} \u4E2A\u7F13\u5B58\u97F3\u9891\uFF0C\u91CA\u653E ${po(d.freedBytes||0)}`)}catch(l){ne(l.message)}finally{Ar(!1)}}},go?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u97F3\u9891\u7F13\u5B58"))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5B9E\u65F6\u5B57\u5E55\u97F3\u9891\u6E90"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u91C7\u96C6\u65B9\u5F0F"),o.default.createElement("select",{value:He,onChange:l=>{let d=l.target.value;lt(d),mr({source:d})}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\uFF08\u4F18\u5148\u7CFB\u7EDF\u97F3\u9891\uFF09"),o.default.createElement("option",{value:"tap"},"\u4EC5\u7CFB\u7EDF\u97F3\u9891\uFF08macOS 14.2+\uFF09"),o.default.createElement("option",{value:"browser"},"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE\uFF08BlackHole / VB-Cable\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u865A\u62DF\u58F0\u5361\u8BBE\u5907"),o.default.createElement("select",{value:Je,onChange:l=>{let d=l.target.value,y=ue.find(Z=>Z.deviceId===d)?.label||"";te(d),mr({deviceId:d,deviceLabel:y})}},o.default.createElement("option",{value:""},"\u81EA\u52A8\u9009\u62E9\uFF08\u4F18\u5148\u865A\u62DF\u58F0\u5361\uFF09"),ue.map((l,d)=>o.default.createElement("option",{key:l.deviceId||d,value:l.deviceId},l.label||`\u97F3\u9891\u8F93\u5165 ${d+1}`))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:Gt},"\u68C0\u6D4B\u8BBE\u5907")),Ct?o.default.createElement("p",{className:"settings-status"},Ct):null)),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u73AF\u5883\u68C0\u67E5\u4E0E\u4F9D\u8D56\u5B89\u88C5"),pe?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"setup-platform"},pe.platform?.osLabel," \xB7 ",pe.platform?.arch," \xB7 ",pe.platform?.memoryGB,"GB \u5185\u5B58 \xB7 ",pe.platform?.gpu," \xB7 \u63A8\u8350\uFF1A",pe.engine?.label),o.default.createElement("ul",{className:"setup-components"},(pe.components||[]).map(l=>o.default.createElement("li",{key:l.id,className:l.ready?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},l.label),o.default.createElement("span",{className:"setup-component-detail"},l.detail),!l.ready&&l.bytes?o.default.createElement("span",{className:"setup-component-size"},po(l.bytes)):null))),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E0B\u8F7D\u7EBF\u8DEF"),o.default.createElement("select",{value:Fo,onChange:l=>cr(l.target.value)},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u6D4B\u901F"),o.default.createElement("option",{value:"intl"},"\u56FD\u9645\uFF08Hugging Face / GitHub\uFF09"),o.default.createElement("option",{value:"cn"},"\u56FD\u5185\u955C\u50CF\uFF08hf-mirror / ModelScope\uFF09")))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn",disabled:Qt,onClick:()=>Ur("local")},Qt?"\u5B89\u88C5\u4E2D\u2026":"\u5B89\u88C5/\u8865\u9F50\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:Oo,onClick:ho},Oo?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u5B89\u88C5"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:Tt},"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F")),Ao?o.default.createElement("ul",{className:"setup-components",style:{marginTop:10}},Ao.checks.map(l=>o.default.createElement("li",{key:l.id,className:l.ok?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot"}),o.default.createElement("span",{className:"setup-component-label"},l.label),o.default.createElement("span",{className:"setup-component-detail"},l.detail)))):null):o.default.createElement("p",{className:"settings-empty"},"\u6B63\u5728\u626B\u63CF\u672C\u673A\u73AF\u5883\u2026")),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5BFC\u5165\u7B56\u7565\u4E0E\u5B57\u5E55\u8BB0\u5F55"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:zt.mode==="copy",onChange:()=>to("copy")}),o.default.createElement("span",null,"\u62D6\u5165\u97F3\u9891\u65F6\u590D\u5236\u5230 ~/.podwave/imports/\uFF08\u5220\u6E90\u6587\u4EF6\u4E5F\u4E0D\u5F71\u54CD\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:zt.mode==="reference",onChange:()=>to("reference")}),o.default.createElement("span",null,"\u539F\u5730\u5F15\u7528\uFF08\u4E0D\u590D\u5236\u6587\u4EF6\uFF09"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:bo,disabled:bt==="imports"||!zt.orphans},zt.orphans?`\u6E05\u7406 ${zt.orphans} \u4E2A\u5BFC\u5165\u526F\u672C\uFF08${(zt.orphanBytes/1048576).toFixed(1)} MB\uFF09`:"\u65E0\u672A\u5F15\u7528\u526F\u672C"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>je(`${K}/history/open`,"POST",{}).catch(()=>{}),disabled:!Io},"\u6253\u5F00\u5B57\u5E55\u6587\u4EF6\u5939\uFF08",pr.length," \u96C6 \xB7 ",po(nt),"\uFF09"),Ir>0?o.default.createElement("span",{className:"settings-status"},"\u542B ",Ir," \u6761\u5B9E\u65F6\u5B57\u5E55"):null),pr.length>0?o.default.createElement("ul",{className:"history-list",style:{marginTop:10}},pr.slice(0,8).map(l=>o.default.createElement("li",{key:l.id,className:"history-row"},o.default.createElement("div",{className:"history-main"},o.default.createElement("span",{className:"history-title"},l.title),o.default.createElement("span",{className:"history-meta"},l.duration?`${ul(l.duration)} \xB7 `:"",l.lines," \u884C",l.translations?.length?` \xB7 \u5DF2\u8BD1 ${l.translations.join("/")}`:"")),o.default.createElement("span",{className:"history-date"},gl(l.completedAt))))):null),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u754C\u9762\u4E0E\u7248\u672C"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:uo.showSidebarPanel,onChange:l=>{let d=l.target.checked;mt({showSidebarPanel:d}),jr({showSidebarPanel:d},"\u754C\u9762\u8BBE\u7F6E\u5DF2\u66F4\u65B0")}}),o.default.createElement("span",null,"\u5728 DSH \u4FA7\u8FB9\u680F\u663E\u793A\u300CPodwave\u300D\u5165\u53E3"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:Vo,disabled:gr},gr?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u66F4\u65B0"),o.default.createElement("span",{className:"settings-status"},"\u5F53\u524D v",Jt?.current||la,Jt?.updateAvailable&&Jt?.latest?` \xB7 \u65B0\u7248\u672C v${Jt.latest} \u53EF\u7528`:Jt?.latest?" \xB7 \u5DF2\u662F\u6700\u65B0":"")))):null)))}function Qs({size:n=16}){return gt.default.createElement("svg",{width:n,height:n,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true"},gt.default.createElement("rect",{x:"1.5",y:"6",width:"1.8",height:"4",rx:"0.9",fill:"currentColor",opacity:"0.5"}),gt.default.createElement("rect",{x:"4.4",y:"3.6",width:"1.8",height:"8.8",rx:"0.9",fill:"currentColor",opacity:"0.75"}),gt.default.createElement("rect",{x:"7.3",y:"1.6",width:"1.8",height:"12.8",rx:"0.9",fill:"currentColor"}),gt.default.createElement("rect",{x:"10.2",y:"4.4",width:"1.8",height:"7.2",rx:"0.9",fill:"currentColor",opacity:"0.75"}),gt.default.createElement("rect",{x:"13.1",y:"6.6",width:"1.8",height:"2.8",rx:"0.9",fill:"currentColor",opacity:"0.5"}))}function hl(){let{theme:n}=Er();return gt.default.createElement("div",{className:"podwave-root","data-pw-theme":n},gt.default.createElement("style",null,Aa),gt.default.createElement(kn,null))}function bl({useTheme:n}){return gt.default.createElement(xn,{useTheme:n},gt.default.createElement(hl,null))}function wl({useTheme:n}){return gt.default.createElement(xn,{useTheme:n},gt.default.createElement(Nn,null))}function xl(n){n.slots.inject("main",()=>n.slots.register({name:"main",key:"podwave"},bl)),n.slots.inject("settings.section",()=>n.slots.register({name:"settings.section",id:"podwave",order:40,label:()=>"Podwave"},wl));let i=null,s=!0,p=!1,u=!1,g="podwave-hide-nav",f=v=>{if(typeof document>"u")return;let $=document.getElementById(g);v&&!$?($=document.createElement("style"),$.id=g,$.textContent='button[aria-label="Podwave"]{display:none!important}',document.head.appendChild($)):!v&&$&&$.remove()};n.slots.inject("sidebar.panellist",()=>{if(p=!0,!(!s||i))return i=n.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"Podwave"},Qs),u=!0,()=>{i=null,u=!1}});let N=v=>{if(f(!v),s=v,v&&p&&!i)i=n.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"Podwave"},Qs),u=!0;else if(!v&&i){let $=i;i=null;try{typeof $?.dispose=="function"?$.dispose():typeof $=="function"?$():typeof $?.dispose>"u"&&typeof $?.unregister=="function"&&$.unregister()}catch{}}};fetch("/podwave/api/ui-settings").then(v=>v.ok?v.json():null).then(v=>N(v?.showSidebarPanel!==!1)).catch(()=>N(!0)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("podwave:ui-settings",v=>{N(v?.detail?.showSidebarPanel!==!1)})}var yl=["slots"];

return module.exports}})
