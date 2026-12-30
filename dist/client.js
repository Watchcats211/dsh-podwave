window.__ModuleLoader__.load({id:"dsh-podwave",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Yi=Object.create;var Xa=Object.defineProperty;var Zi=Object.getOwnPropertyDescriptor;var Qi=Object.getOwnPropertyNames;var Ri=Object.getPrototypeOf,el=Object.prototype.hasOwnProperty;var tl=(a,i)=>{for(var n in i)Xa(a,n,{get:i[n],enumerable:!0})},Ss=(a,i,n,d)=>{if(i&&typeof i=="object"||typeof i=="function")for(let u of Qi(i))!el.call(a,u)&&u!==n&&Xa(a,u,{get:()=>i[u],enumerable:!(d=Zi(i,u))||d.enumerable});return a};var vt=(a,i,n)=>(n=a!=null?Yi(Ri(a)):{},Ss(i||!a||!a.__esModule?Xa(n,"default",{value:a,enumerable:!0}):n,a)),ol=a=>Ss(Xa({},"__esModule",{value:!0}),a);var Al={};tl(Al,{apply:()=>Ll,inject:()=>Il});module.exports=ol(Al);var mt=vt(require("react"),1);var Ga=`/* Podwave \xB7 Direction 1: \u58F0\u97F3\u5DE5\u4F5C\u53F0\uFF08Studio Deck\uFF09\u5168\u91CF\u8BBE\u8BA1\u7CFB\u7EDF */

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
`;var t=vt(require("react"),1);var B=vt(require("react"),1);function R({name:a,size:i=18}){let n={width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"};switch(a){case"play":return B.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},B.default.createElement("path",{d:"M8 5.5c0-.8.9-1.3 1.6-.9l9 5.9c.6.4.6 1.4 0 1.8l-9 5.9c-.7.4-1.6-.1-1.6-.9V5.5Z"}));case"pause":return B.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},B.default.createElement("rect",{x:"7",y:"5",width:"3.4",height:"14",rx:"1"}),B.default.createElement("rect",{x:"13.6",y:"5",width:"3.4",height:"14",rx:"1"}));case"prev":return B.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},B.default.createElement("path",{d:"M7 5.5a1 1 0 0 1 2 0v13a1 1 0 0 1-2 0v-13Z"}),B.default.createElement("path",{d:"M18.4 6c.6-.4 1.6.1 1.6.9v10.2c0 .8-1 1.3-1.6.9l-7.6-5.1a1.1 1.1 0 0 1 0-1.8L18.4 6Z"}));case"next":return B.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},B.default.createElement("path",{d:"M17 5.5a1 1 0 0 0-2 0v13a1 1 0 0 0 2 0v-13Z"}),B.default.createElement("path",{d:"M5.6 6c-.6-.4-1.6.1-1.6.9v10.2c0 .8 1 1.3 1.6.9l7.6-5.1a1.1 1.1 0 0 0 0-1.8L5.6 6Z"}));case"plus":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M12 5v14M5 12h14"}));case"search":return B.default.createElement("svg",{...n},B.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"6"}),B.default.createElement("path",{d:"m15 15 4 4"}));case"folder":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}));case"volume":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),B.default.createElement("path",{d:"M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"}));case"mute":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M4 9.5h3.2L12 6v12L7.2 14.5H4v-5Z",fill:"currentColor",stroke:"none"}),B.default.createElement("path",{d:"m16 9.5 5 5M21 9.5l-5 5"}));case"tasks":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h12M8 18h12"}));case"check":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"m5 12.5 4.5 4.5L19 7"}));case"wave":return B.default.createElement("svg",{...n,fill:"currentColor",stroke:"none"},B.default.createElement("rect",{x:"4",y:"10",width:"2",height:"4",rx:"1"}),B.default.createElement("rect",{x:"8",y:"7",width:"2",height:"10",rx:"1"}),B.default.createElement("rect",{x:"12",y:"4",width:"2",height:"16",rx:"1"}),B.default.createElement("rect",{x:"16",y:"8",width:"2",height:"8",rx:"1"}),B.default.createElement("rect",{x:"20",y:"11",width:"2",height:"2",rx:"1"}));case"chevron-left":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"m14.5 6-6 6 6 6"}));case"chevron-right":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"m9.5 6 6 6-6 6"}));case"close":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));case"sun":return B.default.createElement("svg",{...n},B.default.createElement("circle",{cx:"12",cy:"12",r:"4"}),B.default.createElement("path",{d:"M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"}));case"moon":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"}));case"monitor":return B.default.createElement("svg",{...n},B.default.createElement("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),B.default.createElement("path",{d:"M8 20h8M12 16v4"}));case"folder-plus":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M3.5 7.5c0-1 .8-1.8 1.8-1.8h4l2 2h7.4c1 0 1.8.8 1.8 1.8v7.7c0 1-.8 1.8-1.8 1.8H5.3c-1 0-1.8-.8-1.8-1.8V7.5Z"}),B.default.createElement("path",{d:"M12 10.5v4.5M9.75 12.75h4.5"}));case"refresh":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M20 11a8 8 0 0 0-14.5-4.5M4 4v3.5h3.5"}),B.default.createElement("path",{d:"M4 13a8 8 0 0 0 14.5 4.5M20 20v-3.5h-3.5"}));case"trash":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M4 7h16M9.5 4h5M10 11v6M14 11v6"}),B.default.createElement("path",{d:"M6.5 7l.8 11.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7"}));case"edit":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M12 20h9"}),B.default.createElement("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"}));case"tag":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M20.59 13.41 13.42 20.58a2.12 2.12 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"}),B.default.createElement("circle",{cx:"7.5",cy:"7.5",r:"1.2",fill:"currentColor",stroke:"none"}));case"workspace":return B.default.createElement("svg",{...n},B.default.createElement("rect",{x:"3.5",y:"4",width:"7",height:"7",rx:"1.5"}),B.default.createElement("rect",{x:"13.5",y:"4",width:"7",height:"7",rx:"1.5"}),B.default.createElement("rect",{x:"3.5",y:"13.5",width:"7",height:"6.5",rx:"1.5"}),B.default.createElement("rect",{x:"13.5",y:"13.5",width:"7",height:"6.5",rx:"1.5"}));case"translate":return B.default.createElement("svg",{...n},B.default.createElement("path",{d:"M5 8h10M10 5v3M7 8c0 4 2.5 7 6 8.5M12.5 8c-.8 3-3 5.8-6.5 7.5"}),B.default.createElement("path",{d:"M14 19l3.2-8 3.2 8M15.1 16.5h4.2"}));default:return null}}var hn=vt(require("react"),1);function nt(a){if(!Number.isFinite(a)||a<0)return"0:00";let i=Math.floor(a),n=Math.floor(i/3600),d=Math.floor(i%3600/60),u=i%60;return n>0?`${n}:${String(d).padStart(2,"0")}:${String(u).padStart(2,"0")}`:`${d}:${String(u).padStart(2,"0")}`}function ga(a){if(!a)return"\u2014";let i=Math.floor(a/3600),n=Math.round(a%3600/60);return i>0?`${i} \u5C0F\u65F6 ${n} \u5206`:`${Math.max(1,n)} \u5206\u949F`}function Vr(a){if(!a)return"";let i=new Date(a),n=Date.now()-a;return n<60*1e3?"\u521A\u521A":n<3600*1e3?`${Math.floor(n/6e4)} \u5206\u949F\u524D`:n<1440*60*1e3?`${Math.floor(n/36e5)} \u5C0F\u65F6\u524D`:n<10080*60*1e3?`${Math.floor(n/864e5)} \u5929\u524D`:`${i.getMonth()+1} \u6708 ${i.getDate()} \u65E5`}function Ms(a){let n=String(a||"").trim().match(/[A-Za-z\u3400-\u9fff]/);return n?n[0].toUpperCase():"\u266B"}function dr(a){let i=String(a).split("/").filter(Boolean);return i.length<=2?`/${i.join("/")}`:`${i.slice(-2).join("/")}`}var al="/podwave/api";function qr({item:a,size:i=44,className:n=""}){let d={width:i,height:i};if(a&&a.hasCover){let u=a.coverAt?`?v=${a.coverAt}`:"";return hn.default.createElement("img",{className:`cover ${n}`,style:d,src:`${al}/episodes/${a.id}/cover${u}`,alt:"",loading:"lazy",draggable:!1})}return hn.default.createElement("div",{className:`cover cover-fallback ${n}`,style:d,"aria-hidden":!0},Ms(a&&a.title))}var E=vt(require("react"),1);var Ts="/podwave/api";async function nl(a){let i=await fetch(a),n=await i.json().catch(()=>({}));if(!i.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return n}async function sl(a,i){let n=await fetch(a,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i??{})}),d=await n.json().catch(()=>({}));if(!n.ok)throw new Error(d.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${n.status}\uFF09`);return d}var il=a=>["~/Downloads","~/Desktop","~/Documents"].includes(String(a||"").replace(/\/+$/,""));function bn({folders:a=[],folderNames:i={},items:n=[],onSubmit:d,onPick:u,onRemoveFolder:g,onRescan:v,onDropFiles:k,onClose:f}){let x=(0,E.useRef)(null),z=(0,E.useRef)(null),M=(0,E.useRef)(f);M.current=f;let[w,O]=(0,E.useState)(""),[$,I]=(0,E.useState)(!1),[F,q]=(0,E.useState)(!1),[Y,U]=(0,E.useState)(!1),[Z,he]=(0,E.useState)(""),[Ie,ve]=(0,E.useState)(!1),[He,W]=(0,E.useState)(""),[we,ye]=(0,E.useState)([]),[Be,Ke]=(0,E.useState)([]),[re,ke]=(0,E.useState)(!0),[P,H]=(0,E.useState)(null),[se,Se]=(0,E.useState)(!1),_e=(0,E.useMemo)(()=>{let y=new Map;for(let G of n)G?.root&&y.set(G.root,(y.get(G.root)||0)+1);return y},[n]),De=(0,E.useCallback)(async()=>{ke(!0);try{let y=await nl(`${Ts}/folders/suggestions`);ye(Array.isArray(y?.suggestions)?y.suggestions:[]),Ke(Array.isArray(y?.folders)?y.folders:[])}catch{ye([])}finally{ke(!1)}},[]);(0,E.useEffect)(()=>{De()},[De,a.length,i]),(0,E.useEffect)(()=>{let y=x.current;if(!y)return;y.open||y.showModal?.();let G=()=>{y.returnValue="",M.current?.()};y.addEventListener("close",G);let Me=null;if(!("closedBy"in HTMLDialogElement.prototype)){let Re=Ae=>{let j=y.getBoundingClientRect();return Ae.clientX<j.left||Ae.clientX>j.right||Ae.clientY<j.top||Ae.clientY>j.bottom},ht=!1,Xe=Ae=>{ht=Re(Ae)},pt=Ae=>{ht&&Re(Ae)&&y.close()};y.addEventListener("pointerdown",Xe),y.addEventListener("pointerup",pt),Me=()=>{y.removeEventListener("pointerdown",Xe),y.removeEventListener("pointerup",pt)}}return()=>{y.removeEventListener("close",G),Me?.(),y.open&&y.close()}},[]),(0,E.useEffect)(()=>{let y=w.trim();if(!y){H(null),Se(!1);return}let G=!1;Se(!0);let Me=window.setTimeout(async()=>{try{let Re=await sl(`${Ts}/folders/preview`,{path:y});G||H(Re)}catch(Re){G||H({ok:!1,error:Re.message})}finally{G||Se(!1)}},250);return()=>{G=!0,window.clearTimeout(Me)}},[w]);let Je=()=>{let y=x.current;y?.open?y.close():f?.()},Ze=async()=>{if(!F){q(!0),W("");try{let y=await u();if(y?.canceled)return;if(y?.error)throw new Error(y.error);y?.path&&(await d(y.path),await De())}catch(y){W(y.message)}finally{q(!1)}}},Fe=async y=>{if(!Z){W(""),he(y.path);try{if(y.alreadyAdded)await g?.(y.path,{skipConfirm:!0});else{if(y.overlap)throw new Error(`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${y.overlap}`);await d(y.path)}await De()}catch(G){W(G.message)}finally{he("")}}},Bt=async y=>{y.preventDefault();let G=w.trim();if(!(!G||$)){I(!0),W("");try{await d(G),O(""),H(null),await De()}catch(Me){W(Me.message)}finally{I(!1)}}},Qe=async()=>{if(!(!v||Y)){U(!0);try{await v(),await De()}catch(y){W(y.message)}finally{U(!1)}}},ee=async y=>{if(y.preventDefault(),y.stopPropagation(),ve(!1),!!k)try{await k(y.dataTransfer),await De()}catch(G){W(G.message)}},be=Be.length?Be:a.map(y=>({path:y,displayPath:y,name:i[y]||dr(y),count:_e.get(y)||0}));return E.default.createElement("dialog",{ref:x,className:"folder-dialog",closedby:"any","aria-labelledby":"pw-folder-dialog-title"},E.default.createElement("div",{className:"dlg-head"},E.default.createElement("div",{className:"dlg-head-title"},E.default.createElement("span",{className:"dlg-head-dot","aria-hidden":"true"}),E.default.createElement("h1",{id:"pw-folder-dialog-title"},"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u64AD\u5BA2\u6587\u4EF6\u5939")),E.default.createElement("button",{type:"button",className:"dlg-close",onClick:Je,"aria-label":"\u5173\u95ED\u5F39\u7A97",title:"\u5173\u95ED (Esc)"},E.default.createElement(R,{name:"close",size:16}))),E.default.createElement("div",{className:"dlg-body"},E.default.createElement("div",{className:`drop-zone ${Ie?"is-over":""}`,onDragOver:y=>{[...y.dataTransfer?.types||[]].includes("Files")&&(y.preventDefault(),y.stopPropagation(),Ie||ve(!0))},onDragLeave:y=>{y.currentTarget.contains(y.relatedTarget)||ve(!1)},onDrop:ee},E.default.createElement("div",{className:"drop-left"},E.default.createElement("div",{className:"drop-icon","aria-hidden":"true"},E.default.createElement(R,{name:"folder-plus",size:22})),E.default.createElement("div",null,E.default.createElement("strong",null,Ie?"\u677E\u5F00\u4EE5\u6DFB\u52A0\u76EE\u5F55\u6216\u97F3\u9891":"\u4ECE\u7CFB\u7EDF\u9009\u62E9\u5668\u6D4F\u89C8\u6587\u4EF6\u5939"),E.default.createElement("span",null,"\u6216\u76F4\u63A5\u628A\u672C\u5730\u6587\u4EF6\u5939 / \u97F3\u9891\u62D6\u5230\u8FD9\u91CC\uFF0C\u81EA\u52A8\u76D1\u6D4B\u65B0\u589E\u5355\u96C6"))),E.default.createElement("button",{type:"button",className:"btn primary",onClick:Ze,disabled:F,autoFocus:!0},F?"\u6253\u5F00\u4E2D\u2026":"\u9009\u62E9\u6587\u4EF6\u5939")),E.default.createElement("div",null,E.default.createElement("div",{className:"dlg-sec-head"},E.default.createElement("span",{className:"dlg-sec-label"},"\u672C\u673A\u5E38\u7528\u76EE\u5F55\uFF08\u70B9\u51FB\u4E00\u952E\u6302\u8F7D / \u53D6\u6D88\uFF09"),re?E.default.createElement("span",{className:"dlg-sec-meta"},"\u63A2\u6D4B\u4E2D\u2026"):null),we.length?E.default.createElement("div",{className:"suggest-grid"},we.map(y=>{let Me=Z===y.path?"\u5904\u7406\u4E2D\u2026":y.alreadyAdded?`\u5DF2\u6302\u8F7D${y.audioCount?` \xB7 ${y.audioCount}${y.truncated?"+":""}`:""}`:y.overlap?"\u8DEF\u5F84\u91CD\u53E0":y.audioCount>0?`\u53D1\u73B0 ${y.audioCount}${y.truncated?"+":""} \u97F3\u9891`:"\u70B9\u51FB\u6302\u8F7D";return E.default.createElement("button",{key:y.path,type:"button",className:`suggest-item ${y.alreadyAdded?"is-added":""} ${y.overlap?"is-overlap":""}`,disabled:!!Z||!!y.overlap,onClick:()=>Fe(y),title:y.overlap?`\u4E0E\u5DF2\u6302\u8F7D\u76EE\u5F55\u91CD\u53E0\uFF1A${y.overlap}`:y.path},E.default.createElement("span",{className:"suggest-info"},E.default.createElement("span",{className:"suggest-name"},y.label),E.default.createElement("span",{className:"suggest-path"},y.displayPath)),E.default.createElement("span",{className:"suggest-badge"},Me))})):re?null:E.default.createElement("p",{className:"dlg-muted"},"\u672A\u63A2\u6D4B\u5230\u5E38\u89C1\u672C\u5730\u76EE\u5F55\uFF0C\u8BF7\u4F7F\u7528\u4E0A\u65B9\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u6216\u4E0B\u65B9\u624B\u52A8\u8F93\u5165\u8DEF\u5F84\u3002")),be.length>0?E.default.createElement("div",null,E.default.createElement("div",{className:"dlg-sec-head"},E.default.createElement("span",{className:"dlg-sec-label"},"\u5DF2\u6302\u8F7D\u76EE\u5F55\uFF08",be.length,"\uFF09"),v?E.default.createElement("button",{type:"button",className:"dlg-rescan-btn",onClick:Qe,disabled:Y},E.default.createElement(R,{name:"refresh",size:13}),E.default.createElement("span",null,Y?"\u626B\u63CF\u4E2D\u2026":"\u91CD\u65B0\u626B\u63CF\u5168\u90E8")):null),E.default.createElement("ul",{className:"mounted-list"},be.map(y=>E.default.createElement("li",{key:y.path,className:"mounted-row",title:y.path},E.default.createElement("span",{className:"slot-dot","aria-hidden":"true"}),E.default.createElement("span",{className:"mounted-info"},E.default.createElement("span",{className:"mounted-name"},y.name),E.default.createElement("span",{className:"mounted-path"},y.displayPath)),E.default.createElement("span",{className:"mounted-count"},y.count," \u96C6"),E.default.createElement("button",{type:"button",className:"mounted-del",onClick:async()=>{await g?.(y.path),await De()},title:"\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8BE5\u6587\u4EF6\u5939\uFF08\u4E0D\u5220\u9664\u672C\u5730\u6587\u4EF6\uFF09"},"\u79FB\u9664"))))):null,E.default.createElement("form",{onSubmit:Bt},E.default.createElement("div",{className:"dlg-sec-head"},E.default.createElement("span",{className:"dlg-sec-label"},"\u624B\u52A8\u8DEF\u5F84\u6302\u8F7D\u4E0E\u5B9E\u65F6\u68C0\u6D4B")),E.default.createElement("div",{className:"path-row"},E.default.createElement("input",{ref:z,value:w,onChange:y=>{O(y.target.value),W("")},placeholder:"\u8F93\u5165\u6216\u7C98\u8D34\u6587\u4EF6\u5939\u8DEF\u5F84\uFF0C\u4F8B\u5982 ~/Music/Podcasts",spellCheck:!1,"aria-label":"\u6587\u4EF6\u5939\u8DEF\u5F84"}),E.default.createElement("button",{type:"submit",className:"btn primary",disabled:$||!w.trim()||P&&P.ok===!1},$?"\u6302\u8F7D\u4E2D\u2026":"\u6302\u8F7D\u76EE\u5F55")),se&&w.trim()?E.default.createElement("div",{className:"preview-strip is-pending"},"\u6B63\u5728\u68C0\u67E5\u76EE\u5F55\u8DEF\u5F84\u4E0E\u97F3\u9891\u6570\u91CF\u2026"):P&&w.trim()?P.ok?E.default.createElement("div",{className:"preview-strip is-ok"},E.default.createElement("span",null,P.alreadyAdded?`\u8BE5\u76EE\u5F55\u5DF2\u5728\u5A92\u4F53\u5E93\u4E2D\uFF1A${P.displayPath}\uFF08\u7EA6 ${P.audioCount}${P.truncated?"+":""} \u4E2A\u97F3\u9891\uFF09`:`\u76EE\u5F55\u6709\u6548\uFF1A\u68C0\u6D4B\u5230 ${P.audioCount}${P.truncated?"+":""} \u4E2A\u97F3\u9891\u6587\u4EF6\uFF0C\u53EF\u76F4\u63A5\u6302\u8F7D`),E.default.createElement("span",{className:"preview-code"},"READY")):E.default.createElement("div",{className:"preview-strip is-err"},E.default.createElement("span",null,P.error||"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u76EE\u5F55"),E.default.createElement("span",{className:"preview-code"},"ERR")):null,P?.ok&&il(P.displayPath)?E.default.createElement("p",{className:"dlg-muted",style:{marginTop:6}},"\u63D0\u793A\uFF1A\u6302\u8F7D\u300C\u4E0B\u8F7D / \u684C\u9762 / \u6587\u7A3F\u300D\u6839\u76EE\u5F55\u4F1A\u5728\u65E5\u5E38\u4FDD\u5B58\u6587\u4EF6\u65F6\u89E6\u53D1\u626B\u63CF\uFF0C\u66F4\u63A8\u8350\u4E13\u95E8\u5EFA\u4E00\u4E2A\u64AD\u5BA2\u5B50\u6587\u4EF6\u5939\u3002"):null),He?E.default.createElement("div",{className:"dialog-error"},He):null),E.default.createElement("div",{className:"dlg-foot"},E.default.createElement("span",null,"Podwave \u4EC5\u8BFB\u53D6\u97F3\u9891\u5143\u6570\u636E\uFF0C\u7EDD\u4E0D\u79FB\u52A8\u3001\u6539\u540D\u6216\u4E0A\u4F20\u539F\u59CB\u6587\u4EF6"),E.default.createElement("button",{type:"button",className:"btn ghost",onClick:Je},"\u5B8C\u6210")))}var S=vt(require("react"),1);var tt=vt(require("react"),1);function jo({trigger:a,title:i,align:n="end",placement:d="down",className:u="",buttonClassName:g="",disabled:v=!1,children:k}){let[f,x]=(0,tt.useState)(!1),z=(0,tt.useRef)(null);(0,tt.useEffect)(()=>{if(!f)return;let w=$=>{z.current?.contains($.target)||x(!1)},O=$=>{$.key==="Escape"&&x(!1)};return document.addEventListener("pointerdown",w),document.addEventListener("keydown",O),()=>{document.removeEventListener("pointerdown",w),document.removeEventListener("keydown",O)}},[f]),(0,tt.useEffect)(()=>{v&&f&&x(!1)},[v,f]);let M=["pop-panel",n==="start"?"is-start":"",d==="up"?"is-up":""].filter(Boolean).join(" ");return tt.default.createElement("span",{className:`pop-wrap ${u}`,ref:z},tt.default.createElement("button",{type:"button",className:g||"pop-btn",onClick:()=>x(w=>!w),title:i,disabled:v,"aria-haspopup":"menu","aria-expanded":f},a),f?tt.default.createElement("span",{className:M,role:"menu"},k({close:()=>x(!1)})):null)}function $t({children:a,hint:i,checked:n=!1,danger:d=!1,disabled:u=!1,onSelect:g}){let v=["pop-item",n?"is-on":"",d?"is-danger":""].filter(Boolean).join(" ");return tt.default.createElement("button",{type:"button",className:v,role:n?"menuitemcheckbox":"menuitem","aria-checked":n||void 0,disabled:u,onClick:g},tt.default.createElement("span",null,a),i?tt.default.createElement("span",{className:"pop-hint"},i):null)}function wn({children:a,hint:i,href:n,onSelect:d}){return tt.default.createElement("a",{className:"pop-item",role:"menuitem",href:n,download:!0,onClick:d},tt.default.createElement("span",null,a),i?tt.default.createElement("span",{className:"pop-hint"},i):null)}var fa=vt(require("react"),1);function xn({value:a,onChange:i,compact:n=!1}){let d=Number.isFinite(Number(a))?Number(a):15;return fa.default.createElement("label",{className:`sub-size ${n?"compact":""}`,title:"\u8C03\u6574\u5B57\u5E55\u5B57\u53F7\uFF08\u9762\u677F\u548C\u60AC\u6D6E\u5B57\u5E55\u5171\u7528\uFF09"},fa.default.createElement("span",{className:"sub-size-label"},"\u5B57\u53F7"),fa.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:d,"aria-label":"\u5B57\u5E55\u5B57\u53F7",onChange:u=>i(Number(u.target.value))}),fa.default.createElement("span",{className:"sub-size-value"},d))}function Ds(a,i=[]){if(a==null||a==="")return null;if(typeof a=="number"&&Number.isFinite(a)){let g=Math.max(0,Math.floor(a)),v=Array.isArray(i)?i[g]||i.find(f=>f&&f.id===g):null,k=v&&typeof v=="object"&&v.label?v.label:`\u8BF4\u8BDD\u4EBA ${g+1}`;return{index:g,label:k}}let n=String(a).trim();if(!n)return null;if(Array.isArray(i)){let g=i.findIndex(v=>v&&typeof v=="object"&&(String(v.id)===n||String(v.raw)===n));if(g>=0){let v=i[g];return{index:Number.isFinite(Number(v.id))?Number(v.id):g,label:v.label||`\u8BF4\u8BDD\u4EBA ${g+1}`}}}let d=/^S0*(\d+)$/i.exec(n);if(d){let g=Math.max(1,Number(d[1]));return{index:g-1,label:`\u8BF4\u8BDD\u4EBA ${g}`}}if(/^\d+$/.test(n)){let g=Number(n);return{index:g,label:`\u8BF4\u8BDD\u4EBA ${g+1}`}}let u=Array.isArray(i)?i.indexOf(n):-1;return{index:u>=0?u:Math.abs(n.charCodeAt(0))%5,label:n}}function Es(a){let i=String(a||"");return i?i.replace(/<\s*br\s*\/?>/gi,`
`).replace(/<\/\s*(p|div|li|h[1-6]|blockquote)\s*>/gi,`
`).replace(/<\s*li[^>]*>/gi,"\u2022 ").replace(/<[^>]+>/g,"").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&quot;/gi,'"').replace(/&#39;|&#x27;/gi,"'").replace(/\n{3,}/g,`

`).trim():""}var Ps="/podwave/api",ll=S.default.memo(function({line:i,index:n,isActive:d,isEditing:u,isLast:g,draft:v,target:k,speakers:f,editRef:x,onSeek:z,onDraftChange:M,onSaveLine:w,onCancelEdit:O,onSplitLine:$,onMergeLine:I,onEditLine:F,onRetranslateLine:q}){let Y=Ds(i.speaker,f);return S.default.createElement("div",{"data-seg":n,className:`seg-row ${d?"active":""} ${u?"is-editing":""}`,role:"button",tabIndex:0,title:`\u8DF3\u8F6C\u5230 ${nt(i.start)}`,onClick:()=>z(i.start),onKeyDown:U=>{(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),z(i.start))}},S.default.createElement("span",{className:"seg-time"},nt(i.start)),u?S.default.createElement("span",{className:"seg-edit",onClick:U=>U.stopPropagation()},S.default.createElement("textarea",{ref:x,value:v,rows:Math.min(4,Math.max(2,Math.ceil((v.length||1)/40))),onChange:U=>M(U.target.value),onKeyDown:U=>{U.key==="Enter"&&(U.metaKey||U.ctrlKey)&&w(i.id),U.key==="Escape"&&O()}}),S.default.createElement("span",{className:"seg-edit-actions"},S.default.createElement("button",{className:"seg-tool",onClick:()=>w(i.id)},"\u4FDD\u5B58"),S.default.createElement("button",{className:"seg-tool",onClick:()=>$(i.id,x.current?.selectionStart??Math.floor(v.length/2))},"\u62C6\u5206"),k&&q?S.default.createElement("button",{className:"seg-tool",title:"\u53EA\u91CD\u7FFB\u8FD9\u4E00\u884C\u7684\u8BD1\u6587",onClick:()=>q(i)},"\u91CD\u7FFB"):null,S.default.createElement("button",{className:"seg-tool",onClick:O},"\u53D6\u6D88"))):S.default.createElement(S.default.Fragment,null,Y?S.default.createElement("span",{className:`seg-speaker spk-${Y.index%5}`},Y.label):null,S.default.createElement("span",{className:"seg-text"},i.text,i.translations?.[k]?S.default.createElement("span",{className:"seg-trans"},i.translations[k]):null),S.default.createElement("span",{className:"seg-tools"},S.default.createElement("button",{className:"seg-tool",title:"\u7F16\u8F91\u8FD9\u4E00\u884C",onClick:U=>{U.stopPropagation(),F(i)}},"\u270E"),g?null:S.default.createElement("button",{className:"seg-tool",title:"\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76",onClick:U=>{U.stopPropagation(),I(i.id)}},"\u21E3"))))});function Ya({transcript:a,status:i,progress:n,stage:d,chunks:u,queued:g,elapsed:v,error:k,position:f,onSeek:x,onClose:z,onStart:M,onCancel:w,target:O,job:$,onChangeTarget:I,onTranslate:F,onRetranslate:q=null,onRetranslateLine:Y=null,onOpenSettings:U,inline:Z=!1,editingId:he=null,draft:Ie="",onDraftChange:ve,onEditLine:He,onSaveLine:W,onCancelEdit:we,onSplitLine:ye,onMergeLine:Be,onValidate:Ke,onResegment:re,issues:ke=[],fontSize:P=15,onFontSize:H=null,width:se=null,height:Se=null,onResize:_e=null}){let De=(0,S.useRef)(null),Je=(0,S.useRef)(null),Ze=(0,S.useRef)(null),Fe=(0,S.useRef)(null),[Bt,Qe]=(0,S.useState)(!1),ee=a?.lines?.findIndex(j=>f>=j.start&&f<j.end)??-1;(0,S.useEffect)(()=>{if(ee<0||!De.current)return;De.current.querySelector(`[data-seg="${ee}"]`)?.scrollIntoView({block:"nearest"})},[ee]);let be=j=>{let pe=Fe.current;if(!pe)return null;let Ee=j.clientX-pe.startX,Ve=j.clientY-pe.startY,b=Math.max(320,window.innerWidth-60),X=Math.max(220,window.innerHeight-(Z?160:140));return Z?{width:null,height:Math.round(Math.min(X,Math.max(240,pe.height+Ve)))}:{width:Math.round(Math.min(b,Math.max(320,pe.width-Ee))),height:Math.round(Math.min(X,Math.max(200,pe.height-Ve)))}},y=j=>{if(j.button!==void 0&&j.button!==0)return;let pe=Ze.current;if(!pe||!_e)return;j.preventDefault();let Ee=pe.getBoundingClientRect();Fe.current={startX:j.clientX,startY:j.clientY,width:Ee.width,height:Ee.height},j.currentTarget.setPointerCapture?.(j.pointerId)},G=j=>{if(!Fe.current)return;let pe=be(j);pe&&_e(pe.width,pe.height,!1)},Me=j=>{if(!Fe.current)return;let pe=be(j);Fe.current=null,j.currentTarget.releasePointerCapture?.(j.pointerId),pe&&_e(pe.width,pe.height,!0)},Re=i==="queued"||i==="running",ht=$?.status==="running"||$?.status==="queued",Xe=$?.missing??0,pt=ht?`\u7FFB\u8BD1\u4E2D${$?.progress?.total?` ${$.progress.done||0}/${$.progress.total}`:""}`:$?.status==="partial"?"\u7EED\u7FFB":$?.status==="error"?"\u91CD\u8BD5\u7FFB\u8BD1":"\u7FFB\u8BD1",Ae=async()=>{let pe=(a?.lines||[]).map(Ee=>{let Ve=nt(Ee.start),b=O?Ee.translations?.[O]:"";return b?`${Ve} ${Ee.text}
${" ".repeat(Ve.length+1)}${b}`:`${Ve} ${Ee.text}`}).join(`
`);try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(pe);else{let Ee=document.createElement("textarea");Ee.value=pe,Ee.style.position="fixed",Ee.style.opacity="0",document.body.appendChild(Ee),Ee.select(),document.execCommand("copy"),document.body.removeChild(Ee)}Qe(!0),setTimeout(()=>Qe(!1),1600)}catch{Qe(!1)}};return S.default.createElement("section",{ref:Ze,className:`transcript-panel ${Z?"inline":""} ${Se?"is-sized":""}`,style:{"--sub-size":`${P}px`,width:!Z&&se?`${se}px`:void 0,height:Se?`${Se}px`:void 0,maxHeight:Se?"none":void 0}},S.default.createElement("header",{className:"transcript-head"},S.default.createElement("h3",null,"\u5B57\u5E55"),a?S.default.createElement("span",{className:"transcript-meta"},a.language||"\u672A\u77E5\u8BED\u8A00"," \xB7 ",a.lines.length," \u884C",a.speakers?.length?` \xB7 ${a.speakers.length} \u4F4D\u8BF4\u8BDD\u4EBA`:""):null,S.default.createElement("div",{className:"transcript-actions"},S.default.createElement("select",{className:"tr-select",value:O,onChange:j=>I(j.target.value),title:"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F"},S.default.createElement("option",{value:""},"\u4EC5\u539F\u6587"),S.default.createElement("option",{value:"zh"},"\u4E2D\u6587\u53CC\u8BED"),S.default.createElement("option",{value:"en"},"English")),H?S.default.createElement(jo,{className:"tr-fs",trigger:"Aa",title:`\u5B57\u5E55\u5B57\u53F7 ${P}px`,align:"end"},()=>S.default.createElement("span",{className:"pop-fs"},S.default.createElement(xn,{value:P,onChange:H}))):null,a&&O&&F?ht?S.default.createElement("span",{className:"mini-link tr-translate is-busy",title:"\u6B63\u5728\u7FFB\u8BD1\u5B57\u5E55"},pt):Xe>0?S.default.createElement("button",{className:"mini-link tr-translate is-primary",onClick:F,title:`\u8FD8\u6709 ${Xe} \u884C\u6CA1\u6709\u8BD1\u6587\uFF0C\u70B9\u8FD9\u91CC\u7FFB\u8BD1`},pt):null:null,S.default.createElement(jo,{className:"tr-more",trigger:"\u22EF",title:"\u66F4\u591A"},({close:j})=>S.default.createElement(S.default.Fragment,null,a?S.default.createElement($t,{hint:"\u67E5\u7A7A\u884C\u4E0E\u65F6\u95F4\u8F74",onSelect:()=>{j(),Ke()}},"\u6821\u9A8C\u5B57\u5E55"):null,a&&re?S.default.createElement($t,{hint:"\u788E\u7247\u884C\u62FC\u56DE\u6574\u53E5",onSelect:()=>{j(),re()}},"\u6574\u7406\u65AD\u53E5"):null,a&&O&&q?S.default.createElement($t,{hint:"\u6574\u7BC7\u8986\u76D6\u91CD\u7FFB\uFF0C\u4F1A\u95EE\u4E00\u53E5",onSelect:()=>{j(),q()}},"\u91CD\u65B0\u7FFB\u8BD1"):null,U?S.default.createElement($t,{hint:"\u5728 DSH \u8BBE\u7F6E\u4E2D\u8C03\u6574",onSelect:()=>{j(),U()}},"\u8BBE\u7F6E"):null)),a?S.default.createElement(jo,{className:"tr-export",trigger:"\u5BFC\u51FA",title:"\u5BFC\u51FA\u5B57\u5E55"},({close:j})=>S.default.createElement(S.default.Fragment,null,S.default.createElement(wn,{hint:O?"\u542B\u65F6\u95F4\u8F74\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u8F74\uFF0C\u526A\u8F91\u8F6F\u4EF6\u7528",href:`${Ps}/episodes/${a.id}/transcript/export?format=srt&target=${O||"none"}`,onSelect:j},"\u5B57\u5E55\u6587\u4EF6 .srt"),S.default.createElement(wn,{hint:O?"\u542B\u65F6\u95F4\u6233\u4E0E\u53CC\u8BED\u8BD1\u6587":"\u5E26\u65F6\u95F4\u6233\u7684\u6587\u7A3F",href:`${Ps}/episodes/${a.id}/transcript/export?format=md&target=${O||"none"}`,onSelect:j},"\u6587\u7A3F .md"),S.default.createElement($t,{hint:"\u7EAF\u6587\u672C\uFF0C\u8FDE\u8BD1\u6587\u4E00\u8D77",onSelect:Ae},Bt?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"))):null,z?S.default.createElement("button",{className:"transcript-close",onClick:z,title:"\u6536\u8D77\u5B57\u5E55\u9762\u677F"},"\xD7"):null)),S.default.createElement("div",{className:"transcript-body",ref:De},a&&Re?S.default.createElement("div",{className:"tr-strip"},S.default.createElement("span",null,i==="queued"?"\u6392\u961F\u4E2D\u2026":d==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":d==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":d==="diarizing"?"\u6B63\u5728\u5206\u79BB\u8BF4\u8BDD\u4EBA\u2026":d==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",n?.percent!=null?` ${n.percent}%`:"",d==="translating"&&n?.total?` \xB7 ${n.done||0}/${n.total} \u884C`:u?.total?` \xB7 \u7B2C ${Math.min((u.done||0)+1,u.total)}/${u.total} \u5757`:"",` \xB7 \u5DF2\u51FA ${a.lines.length} \u884C`),w?S.default.createElement("button",{className:"seg-tool",onClick:w},"\u53D6\u6D88"):null):null,a&&ke?.length?S.default.createElement("div",{className:"tr-issues"},ke.slice(0,5).map(j=>S.default.createElement("div",{key:j},"\xB7 ",j)),ke.length>5?S.default.createElement("div",null,"\u2026\u5171 ",ke.length," \u6761"):null):null,$?.status==="running"||$?.status==="queued"?S.default.createElement("div",{className:"tr-running"},"\u7FFB\u8BD1\u4E2D\u2026",$.progress?.total?` ${$.progress.done||0}/${$.progress.total}`:""):null,$?.status==="error"?S.default.createElement("div",{className:"tr-running err"},$.error,"\u5F85\u7FFB ",$.missing??0," \u884C\uFF0C\u70B9\u5DE5\u5177\u680F\u7684\u300C\u91CD\u8BD5\u7FFB\u8BD1\u300D\u518D\u8BD5\u4E00\u6B21"):null,$?.status==="partial"?S.default.createElement("div",{className:"tr-running"},"\u5DF2\u7FFB ",$.translated??0,"/",$.total??0," \u884C\uFF0C\u8FD8\u7F3A ",$.missing??0," \u884C \u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7EED\u7FFB\u300D\u63A5\u7740\u7FFB"):null,$?.status==="none"&&O&&a&&($.missing??0)>0?S.default.createElement("div",{className:"tr-running"},"\u8FD8\u6CA1\u6709\u8BD1\u6587\uFF08\u5171 ",$.missing," \u884C\u5F85\u7FFB\uFF09\u2014\u2014 \u70B9\u5DE5\u5177\u680F\u7684\u300C\u7FFB\u8BD1\u300D\u5F00\u59CB"):null,a?a.lines.map((j,pe)=>S.default.createElement(ll,{key:j.id,line:j,index:pe,isActive:pe===ee,isEditing:he===j.id,isLast:pe===a.lines.length-1,draft:he===j.id?Ie:"",target:O,speakers:a.speakers,editRef:Je,onSeek:x,onDraftChange:ve,onSaveLine:W,onCancelEdit:we,onSplitLine:ye,onMergeLine:Be,onEditLine:He,onRetranslateLine:Y})):Re?S.default.createElement("div",{className:"transcript-status"},i==="queued"?"\u6392\u961F\u4E2D\u2026":d==="translating"?"\u6B63\u5728\u81EA\u52A8\u7FFB\u8BD1\u2026":d==="merging"?"\u6B63\u5728\u5408\u5E76\u5B57\u5E55\u2026":d==="preparing"?"\u6B63\u5728\u51C6\u5907\u97F3\u9891\u2026":d==="downloading"?"\u6B63\u5728\u4E0B\u8F7D\u97F3\u9891\u2026":"\u6B63\u5728\u8F6C\u5199\u2026",n?.percent!=null?` ${n.percent}%`:"",u?.total?` \xB7 \u7B2C ${Math.min(u.done+1,u.total)}/${u.total} \u5757`:""," \xB7 \u5DF2\u7528 "+Math.round((v||0)/1e3)+" \u79D2",n?.percent!=null?S.default.createElement("span",{className:"tx-progress"},S.default.createElement("span",{style:{width:`${n.percent}%`}})):null,S.default.createElement("br",null),S.default.createElement("span",{className:"tx-hint"},"\u957F\u64AD\u5BA2\u4F1A\u81EA\u52A8\u5207\u5757\u8F6C\u5199\uFF1B\u5173\u6389\u9762\u677F\u4E5F\u4F1A\u7EE7\u7EED\u8DD1\uFF0C\u53EF\u5728\u300C\u4EFB\u52A1\u300D\u91CC\u770B\u8FDB\u5EA6\u3002"),S.default.createElement("br",null),w?S.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:w},"\u53D6\u6D88\u8F6C\u5199"):null):k?S.default.createElement("div",{className:"transcript-status"},S.default.createElement("span",{className:"err"},k),S.default.createElement("br",null),S.default.createElement("button",{className:"btn ghost",style:{marginTop:10},onClick:M},"\u91CD\u8BD5")):S.default.createElement("div",{className:"transcript-status"},"\u8FD8\u6CA1\u6709\u8F6C\u5199\u8FD9\u4E00\u96C6\u3002",S.default.createElement("br",null),S.default.createElement("button",{className:"btn primary",style:{marginTop:10},onClick:M},"\u5F00\u59CB\u8F6C\u5199"))),_e?S.default.createElement(S.default.Fragment,null,Z?null:S.default.createElement(S.default.Fragment,null,S.default.createElement("span",{className:"transcript-grip is-left",onPointerDown:y,onPointerMove:G,onPointerUp:Me,onPointerCancel:Me,title:"\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6"}),S.default.createElement("span",{className:"transcript-grip is-top",onPointerDown:y,onPointerMove:G,onPointerUp:Me,onPointerCancel:Me,title:"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6"})),S.default.createElement("span",{className:`transcript-resize ${Z?"is-inline":""}`,onPointerDown:y,onPointerMove:G,onPointerUp:Me,onPointerCancel:Me,onDoubleClick:()=>_e(null,null,!0),title:Z?"\u62D6\u52A8\u8C03\u6574\u9AD8\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09":"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"})):null)}var J=vt(require("react"),1);var dl=[["original","\u4EC5\u539F\u6587"],["bilingual","\u539F\u6587 + \u8BD1\u6587"],["translation","\u4EC5\u8BD1\u6587"]];function yn({lines:a=[],draft:i="",displayMode:n="bilingual",onDisplayMode:d,status:u="listening",error:g="",device:v="",count:k=0,elapsed:f=0,fontSize:x=15,level:z=0,hint:M="",onStop:w,onSave:O,onClose:$}){let I=(0,J.useRef)(null),F=(0,J.useRef)(null),q=(0,J.useRef)(null),Y=(0,J.useRef)(null),[U,Z]=(0,J.useState)(null),[he,Ie]=(0,J.useState)(null),ve=a.slice(-6);(0,J.useEffect)(()=>{let P=I.current;P&&(P.scrollTop=P.scrollHeight)},[a.length,i,n]);let He=(P,H)=>{let se=F.current,Se=se?.offsetWidth||520,_e=se?.offsetHeight||160;return{x:Math.min(Math.max(8,P),Math.max(8,window.innerWidth-Se-8)),y:Math.min(Math.max(8,H),Math.max(8,window.innerHeight-_e-8))}},W=P=>{if(P.button!==void 0&&P.button!==0||P.target instanceof Element&&P.target.closest('button, input, select, a, [role="button"]'))return;let H=F.current;if(!H)return;let se=H.getBoundingClientRect();q.current={dx:P.clientX-se.left,dy:P.clientY-se.top},P.currentTarget.setPointerCapture?.(P.pointerId)},we=P=>{let H=q.current;H&&Z(He(P.clientX-H.dx,P.clientY-H.dy))},ye=P=>{q.current&&(q.current=null,P.currentTarget.releasePointerCapture?.(P.pointerId))},Be=P=>{if(P.button!==void 0&&P.button!==0)return;P.stopPropagation();let H=F.current;if(!H)return;let se=H.getBoundingClientRect();Y.current={startX:P.clientX,startY:P.clientY,width:se.width,height:se.height},P.currentTarget.setPointerCapture?.(P.pointerId)},Ke=P=>{let H=Y.current;if(!H)return;P.stopPropagation();let se=Math.round(Math.min(window.innerWidth-24,Math.max(360,H.width+(P.clientX-H.startX)))),Se=Math.round(Math.min(window.innerHeight-24,Math.max(140,H.height+(P.clientY-H.startY))));Ie({width:se,height:Se})},re=P=>{Y.current&&(P.stopPropagation(),Y.current=null,P.currentTarget.releasePointerCapture?.(P.pointerId))},ke=u==="asking";return J.default.createElement("div",{ref:F,className:"live-caption",style:{...U?{left:U.x,top:U.y,bottom:"auto",transform:"none"}:{},...he?{width:`${he.width}px`,height:`${he.height}px`,maxHeight:"none"}:{}}},J.default.createElement("div",{className:"live-caption-head",onPointerDown:W,onPointerMove:we,onPointerUp:ye,title:"\u62D6\u52A8\u6807\u9898\u680F\u53EF\u4EE5\u632A\u4F4D\u7F6E"},J.default.createElement("span",{className:"live-caption-dot","data-live":u==="listening"?"on":"off","aria-hidden":"true"}),J.default.createElement("span",{className:"live-caption-title"},"\u5B9E\u65F6\u5B57\u5E55"),J.default.createElement("span",{className:"live-caption-meta"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u8BBE\u5907\u2026":null,u==="listening"?`${v||"\u7CFB\u7EDF\u58F0\u97F3"} \xB7 ${k} \u53E5 \xB7 ${nt(f)}`:null,u==="saving"?"\u6B63\u5728\u4FDD\u5B58\u2026":null,ke?`\u5DF2\u505C\u6B62 \xB7 \u5171 ${k} \u53E5`:null),J.default.createElement("button",{type:"button",className:"icon-btn live-caption-close",title:ke?"\u5173\u6389":"\u505C\u6B62\u5E76\u5173\u95ED",onPointerDown:P=>P.stopPropagation(),onClick:ke?$:w},J.default.createElement(R,{name:"close",size:14}))),J.default.createElement("div",{className:`live-meter ${z>.004?"is-live":""}`,title:"\u8F93\u5165\u7535\u5E73\uFF08\u8BF4\u8BDD\u65F6\u4F1A\u8DF3\uFF09"},J.default.createElement("span",{style:{width:`${Math.min(100,Math.max(2,z*400))}%`}})),J.default.createElement("div",{className:"live-caption-body",ref:I},ve.length||i?J.default.createElement(J.default.Fragment,null,ve.map(P=>{let H=P.translations?.zh||P.translations?.en||"",se=n!=="translation"||!H,Se=n!=="original"&&!!H,_e=n==="translation"&&H?H:P.text;return J.default.createElement("div",{key:P.id,className:"live-line"},J.default.createElement("p",{className:"live-line-text",style:{fontSize:x}},_e),se&&Se?J.default.createElement("p",{className:"live-line-tr",style:{fontSize:Math.round(x*.84)}},H):null)}),i?J.default.createElement("div",{className:"live-line is-draft"},J.default.createElement("p",{className:"live-line-text",style:{fontSize:x,opacity:.72}},i," \u2026")):null):J.default.createElement("p",{className:"live-caption-empty"},u==="starting"?"\u6B63\u5728\u6253\u5F00\u97F3\u9891\u8BBE\u5907\u2026":"\u7B49\u7740\u542C\u2026",u==="listening"?" \u64AD\u653E\u4EFB\u4F55\u58F0\u97F3\uFF0C\u5B57\u5E55\u4F1A\u4E00\u53E5\u4E00\u53E5\u51FA\u73B0\u3002":"")),M&&!g?J.default.createElement("p",{className:"live-caption-note"},M):null,g?J.default.createElement("p",{className:"live-caption-error"},g):null,J.default.createElement("div",{className:"live-caption-foot"},ke?J.default.createElement(J.default.Fragment,null,J.default.createElement("span",{className:"live-caption-ask"},"\u4FDD\u5B58\u8FD9\u6B21\u5B57\u5E55\uFF1F"),J.default.createElement("button",{className:"btn ghost",onClick:()=>O(!1)},"\u4E0D\u7528"),J.default.createElement("button",{className:"btn primary",onClick:()=>O(!0)},"\u4FDD\u5B58")):J.default.createElement(J.default.Fragment,null,J.default.createElement("span",{className:"live-mode-switch",role:"group","aria-label":"\u663E\u793A\u5185\u5BB9"},dl.map(([P,H])=>J.default.createElement("button",{key:P,type:"button",className:n===P?"is-on":"",onClick:()=>d?.(P)},H))),J.default.createElement("button",{className:"btn ghost",onClick:w,disabled:u==="saving"},"\u505C\u6B62"))),J.default.createElement("span",{className:"caption-resize",onPointerDown:Be,onPointerMove:Ke,onPointerUp:re,onPointerCancel:re,onDoubleClick:()=>Ie(null),title:"\u62D6\u52A8\u8C03\u6574\u5927\u5C0F\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}))}var Ct=vt(require("react"),1);var pr={open:!1,options:null,resolve:null},kn=new Set;function Ls(){for(let a of kn)a(pr)}function lt(a){pr.resolve&&pr.resolve(!1);let i=typeof a=="string"?{message:a}:a||{};return new Promise(n=>{pr={open:!0,options:i,resolve:n},Ls()})}function Is(a){return kn.add(a),a(pr),()=>kn.delete(a)}function va(a){let i=pr.resolve;pr={open:!1,options:null,resolve:null},Ls(),i&&i(!!a)}function ma(){let[a,i]=(0,Ct.useState)({open:!1,options:null});if((0,Ct.useEffect)(()=>Is(i),[]),(0,Ct.useEffect)(()=>{if(!a.open)return;let k=f=>{f.key==="Escape"&&va(!1),f.key==="Enter"&&va(!0)};return document.addEventListener("keydown",k),()=>document.removeEventListener("keydown",k)},[a.open]),!a.open)return null;let n=a.options||{},d=n.title||"",u=String(n.message||""),g=n.confirmLabel||"\u786E\u5B9A",v=n.cancelLabel||"\u53D6\u6D88";return Ct.default.createElement("div",{className:"confirm-overlay",role:"dialog","aria-modal":"true","aria-label":d||"\u786E\u8BA4"},Ct.default.createElement("div",{className:"confirm-card"},d?Ct.default.createElement("h3",{className:"confirm-title"},d):null,Ct.default.createElement("p",{className:"confirm-message"},u),Ct.default.createElement("div",{className:"confirm-actions"},Ct.default.createElement("button",{type:"button",className:"confirm-btn",onClick:()=>va(!1)},v),Ct.default.createElement("button",{type:"button",className:`confirm-btn is-primary ${n.danger?"is-danger":""}`,onClick:()=>va(!0)},g))))}function $n(a){if(!a||!a.length)return 0;let i=0;for(let n=0;n<a.length;n+=1)i+=a[n]*a[n];return Math.sqrt(i/a.length)}function Nn(a){return Math.round((Number(a)||0)*1e3)/1e3}var pl=/blackhole|loopback|vb-?audio|vb-?cable|stereo ?mix|立体声混音|soundflower|virtual|existential|parrot|oray/i,cl=/microphone|麦克风|mic\b/i;function As(a){let i=String(a?.label||""),n=String(a?.deviceId||""),d=0;return pl.test(i)&&(d+=100),cl.test(i)&&(d-=10),i||(d-=5),(n==="default"||n==="communications")&&(d-=30),d}function Os(a){let i=(a||[]).filter(n=>n&&n.kind==="audioinput"&&n.deviceId);return i.length?[...i].sort((n,d)=>As(d)-As(n))[0]:null}var Za=class{constructor({sampleRate:i=16e3,silenceMs:n=450,maxMs:d=6e3,minMs:u=400,prerollMs:g=300}={}){this.sampleRate=i,this.silenceMs=n,this.maxMs=d,this.minMs=u,this.prerollMs=g,this.total=0,this.noise=null,this.inSpeech=!1,this.preroll=[],this.segment=[],this.segmentStart=0,this.silence=0,this.lastVoiced=0,this.firstVoiced=0}get threshold(){let i=this.noise===null?.005:this.noise;return Math.max(.005,Math.min(.05,i*2.5))}get seconds(){return this.total/this.sampleRate}push(i){let n=[];if(!i||!i.length)return n;let d=this.total;this.total+=i.length;let u=$n(i);this.noise===null&&(this.noise=u);let g=u>=this.threshold;if(!this.inSpeech)return g?(this.segment=this.preroll.slice(),this.segmentStart=this.segment.length?this.segment[0].at:d,this.preroll=[],this.segment.push({at:d,data:i}),this.inSpeech=!0,this.silence=0,this.firstVoiced=d,this.lastVoiced=this.total,n):(this.noise=this.noise*.9+u*.1,this.preroll.push({at:d,data:i}),this.trimPreroll(),n);this.segment.push({at:d,data:i}),g?(this.silence=0,this.lastVoiced=this.total):this.silence+=i.length;let v=(this.total-this.segmentStart)/this.sampleRate*1e3;if(this.silence/this.sampleRate*1e3>=this.silenceMs){let f=this.cut("silence");return f&&n.push(f),n}if(v>=this.maxMs){let f=this.cut("max");f&&n.push(f)}return n}flush(){if(!this.inSpeech)return[];let i=this.cut("flush");return i?[i]:[]}peekSamples(i=6){if(!this.inSpeech||!this.segment.length||(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3<350)return null;let d=this.segment.reduce((z,M)=>z+M.data.length,0),u=Math.round(i*this.sampleRate),g=Math.min(d,u),v=d-g,k=new Float32Array(g),f=0,x=0;for(let z of this.segment){let M=z.data.length;if(f+M<=v){f+=M;continue}let w=Math.max(0,v-f),O=w>0?z.data.subarray(w):z.data;k.set(O,x),x+=O.length,f+=M}return k}cut(i){let n=this.segmentStart/this.sampleRate,d=(this.lastVoiced-this.segmentStart)/this.sampleRate,u=this.segment.reduce((x,z)=>x+z.data.length,0),g=new Float32Array(u),v=0;for(let x of this.segment)g.set(x.data,v),v+=x.data.length;let k=Math.max(n+.2,n+Math.min(d+.12,u/this.sampleRate)),f=(this.lastVoiced-this.firstVoiced)/this.sampleRate*1e3;return this.inSpeech=!1,this.segment=[],this.silence=0,i==="silence"&&f<this.minMs?null:{samples:g,start:Nn(n),end:Nn(k),seconds:Nn(k-n),reason:i}}trimPreroll(){let i=Math.round(this.prerollMs/1e3*this.sampleRate),n=0;for(let d=this.preroll.length-1;d>=0;d-=1)if(n+=this.preroll[d].data.length,n>i){this.preroll=this.preroll.slice(d);return}}};function Bs(a,i=16e3){let n=a instanceof Float32Array?a:Float32Array.from(a||[]),d=new ArrayBuffer(44+n.length*2),u=new DataView(d),g=(k,f)=>{for(let x=0;x<f.length;x+=1)u.setUint8(k+x,f.charCodeAt(x))};g(0,"RIFF"),u.setUint32(4,36+n.length*2,!0),g(8,"WAVE"),g(12,"fmt "),u.setUint32(16,16,!0),u.setUint16(20,1,!0),u.setUint16(22,1,!0),u.setUint32(24,i,!0),u.setUint32(28,i*2,!0),u.setUint16(32,2,!0),u.setUint16(34,16,!0),g(36,"data"),u.setUint32(40,n.length*2,!0);let v=44;for(let k=0;k<n.length;k+=1){let f=Math.max(-1,Math.min(1,n[k]));u.setInt16(v,f<0?f*32768:f*32767,!0),v+=2}return new Uint8Array(d)}var ul=`
class PodwaveTap extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0]
    const channel = input && input[0]
    if (channel && channel.length) this.port.postMessage(channel.slice(0))
    return true
  }
}
registerProcessor('podwave-tap', PodwaveTap)
`;async function gl(a=globalThis.navigator?.mediaDevices){if(!a?.enumerateDevices)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u8BFB\u4E0D\u5230\u97F3\u9891\u8BBE\u5907\u5217\u8868\uFF08\u9700\u8981\u5B89\u5168\u4E0A\u4E0B\u6587\uFF09");return(await a.enumerateDevices()).filter(n=>n.kind==="audioinput")}async function _s({deviceId:a="",signal:i,onSegment:n,onLevel:d,onEnded:u,segmenterOptions:g={}}={},v=globalThis){i?.throwIfAborted();let k=v.navigator?.mediaDevices;if(!k?.getUserMedia)throw new Error("\u8FD9\u4E2A\u73AF\u5883\u62FF\u4E0D\u5230\u97F3\u9891\u8F93\u5165\u63A5\u53E3");let f=a?null:Os(await gl(k).catch(()=>[])),x=a||f?.deviceId||"";i?.throwIfAborted();let z;try{z=await k.getUserMedia({audio:{...x?{deviceId:{exact:x}}:{},channelCount:1,echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1})}catch(Z){throw new Error(js(Z))}let M,w,O,$,I,F,q=!1,Y=()=>{q||(U(),u?.())};async function U(){if(!q){q=!0,i?.removeEventListener("abort",U),M?.removeEventListener?.("ended",Y),$?.port?$.port.onmessage=null:$&&($.onaudioprocess=null);for(let Z of[O,$,I])try{Z?.disconnect()}catch{}for(let Z of z.getTracks())try{Z.stop()}catch{}try{F?.()}catch{}try{await w?.close()}catch{}}}try{i?.throwIfAborted(),i?.addEventListener("abort",U,{once:!0}),M=z.getAudioTracks()[0];let Z=M?.getSettings?.().deviceId;if(!M||M.readyState==="ended"||x&&Z&&x!==Z&&!["default","communications"].includes(x))throw new Error("\u6240\u9009\u97F3\u9891\u8BBE\u5907\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u91CC\u91CD\u65B0\u9009\u62E9\u8F93\u5165\u8BBE\u5907");try{w=new v.AudioContext({sampleRate:16e3})}catch{w=new v.AudioContext}let he=w.sampleRate||16e3,Ie=new Za({...g,sampleRate:he}),ve=W=>{n?.({wav:Bs(W.samples,he),start:W.start,end:W.end,seconds:W.seconds,reason:W.reason})},He=W=>{if(!(!W||!F||q)){d?.($n(W));for(let we of Ie.push(W))ve(we)}};O=w.createMediaStreamSource(z);try{let W=v.URL.createObjectURL(new Blob([ul],{type:"application/javascript"}));try{await w.audioWorklet.addModule(W)}finally{v.URL.revokeObjectURL(W)}i?.throwIfAborted(),$=new v.AudioWorkletNode(w,"podwave-tap",{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:"explicit"}),$.port.onmessage=we=>He(we.data)}catch{i?.throwIfAborted(),$=w.createScriptProcessor(2048,1,1),$.onaudioprocess=W=>He(new Float32Array(W.inputBuffer.getChannelData(0)))}if(I=w.createGain(),I.gain.value=0,O.connect($),$.connect(I),I.connect(w.destination),await w.resume(),i?.throwIfAborted(),M.readyState==="ended")throw new Error("\u97F3\u9891\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u8F93\u5165\u8BBE\u5907");if(w.state&&w.state!=="running")throw new Error("\u97F3\u9891\u91C7\u96C6\u672A\u80FD\u542F\u52A8\uFF0C\u8BF7\u91CD\u8BD5");return M.addEventListener?.("ended",Y),F=()=>{for(let W of Ie.flush())ve(W)},{label:M.label||f?.label||"",sampleRate:he,stop:U}}catch(Z){throw await U(),new Error(js(Z))}}function js(a){let i=String(a?.name||"");return i==="NotAllowedError"||i==="SecurityError"?"\u6CA1\u6709\u97F3\u9891\u6743\u9650\u3002\u5728\u7CFB\u7EDF\u91CC\u5141\u8BB8 DSH \u4F7F\u7528\u9EA6\u514B\u98CE/\u97F3\u9891\u8F93\u5165\u4E4B\u540E\u518D\u8BD5":i==="NotFoundError"||i==="DevicesNotFoundError"||i==="OverconstrainedError"?"\u6240\u9009\u97F3\u9891\u8BBE\u5907\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u91CC\u91CD\u65B0\u68C0\u6D4B\u5E76\u9009\u62E9\u8F93\u5165\u8BBE\u5907\uFF08\u5982 VB-Cable\u3001\u7ACB\u4F53\u58F0\u6DF7\u97F3\u6216 BlackHole\uFF09":i==="NotReadableError"?"\u8FD9\u4E2A\u8BBE\u5907\u88AB\u522B\u7684\u7A0B\u5E8F\u5360\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A\u8F93\u5165\u8BBE\u5907\u8BD5\u8BD5":a?.message||"\u6253\u4E0D\u5F00\u97F3\u9891\u8BBE\u5907"}async function Us(a,{startTap:i,startBrowser:n,startCapture:d,closeEmpty:u,onFallback:g}){if(a.session?.id)return{kind:"existing",session:a.session};if(!a.ready)throw new Error(a.error||"\u6240\u9009\u8BED\u97F3\u8BC6\u522B\u901A\u9053\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5 Podwave \u8BBE\u7F6E");let v=a.source||"auto";if(v==="tap"&&a.tap?.supported===!1)throw new Error(a.tap.reason||"\u5F53\u524D\u7CFB\u7EDF\u4E0D\u652F\u6301\u76F4\u63A5\u91C7\u96C6\u7CFB\u7EDF\u97F3\u9891\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u91CC\u9009\u62E9\u865A\u62DF\u58F0\u5361");if(v!=="browser"&&a.tap?.supported!==!1){let x;try{if(x=await i(),!x?.ok&&!x?.existing)throw new Error(x?.error||"\u65E0\u6CD5\u542F\u52A8\u7CFB\u7EDF\u97F3\u9891\u91C7\u96C6")}catch(z){if(v!=="auto")throw z;g?.(z)}if(x?.ok||x?.existing){if(!x.session?.id)throw new Error("\u5BBF\u4E3B\u6CA1\u7ED9\u51FA\u4F1A\u8BDD id");return{kind:x.existing?"existing":"tap",session:x.session}}}let k=await n(),f=k?.session;if(!f?.id)throw new Error("\u5BBF\u4E3B\u6CA1\u7ED9\u51FA\u4F1A\u8BDD id");if(k.existing||f.count>0)return{kind:"existing",session:f};try{let x=await d(f.id);return{kind:"browser",session:f,capture:x}}catch(x){try{await u(f.id)}catch{}throw x}}function Hs(a,i=""){let n=a?.session;if(!a?.alive||!n?.id||n.closed||i&&i!==n.id)return null;let d=Array.isArray(a.lines)?a.lines:[],u=a.running===!0;return{id:n.id,startedAt:n.startedAt,displayMode:n.displayMode||a.displayMode||"bilingual",lines:d,lastLineId:d.at(-1)?.id||0,tap:u,native:u&&!!a.windowOpen,status:u?"listening":"asking",saveOnStop:a.saveOnStop!==!1}}function Vs(a,i,n){let d=typeof n=="string"&&n.trim()?Number(n):n;if(Number.isFinite(d)&&d>=0)return d;let u=Number(a);return Number.isFinite(u)&&u>5&&(!i||u<i-10)?u:0}var m=vt(require("react"),1),ot="/podwave/api";async function Wt(a){let i=await fetch(a),n=await i.json().catch(()=>({}));if(!i.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${i.status}\uFF09`);return n}async function Wr(a,i){let n=await fetch(a,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i||{})}),d=await n.json().catch(()=>({}));if(!n.ok)throw new Error(d.error||`\u8BF7\u6C42\u5931\u8D25\uFF08${n.status}\uFF09`);return d}function qs(a){let i=Math.max(0,Math.round(Number(a)||0)),n=Math.floor(i/3600),d=Math.floor(i%3600/60);return n?`${n} \u5C0F\u65F6 ${d} \u5206`:`${d} \u5206\u949F`}function Ws(a){if(!a)return"";let i=new Date(a);return Number.isNaN(i.getTime())?"":`${i.getFullYear()}/${i.getMonth()+1}/${i.getDate()}`}function Cn({onPlay:a,currentId:i}){let[n,d]=(0,m.useState)(null),[u,g]=(0,m.useState)(""),[v,k]=(0,m.useState)(""),[f,x]=(0,m.useState)(""),[z,M]=(0,m.useState)(""),[w,O]=(0,m.useState)(0),[$,I]=(0,m.useState)(!1),[F,q]=(0,m.useState)(""),[Y,U]=(0,m.useState)(""),[Z,he]=(0,m.useState)([]),[Ie,ve]=(0,m.useState)(!1),[He,W]=(0,m.useState)(null),[we,ye]=(0,m.useState)([]),[Be,Ke]=(0,m.useState)(null),[re,ke]=(0,m.useState)(!1),[P,H]=(0,m.useState)(""),[se,Se]=(0,m.useState)(null),[_e,De]=(0,m.useState)(!1),[Je,Ze]=(0,m.useState)(null),[Fe,Bt]=(0,m.useState)(!1),Qe=(0,m.useCallback)(async(b=!1)=>{ve(!0);try{let X=await Wt(`${ot}/xyz/subscriptions${b?"?refresh=1":""}`);he(X.items||[])}catch(X){ee(X)}finally{ve(!1)}},[]);function ee(b){let X=String(b?.message||"");if(X.includes("\u767B\u5F55\u5DF2\u8FC7\u671F")||X.includes("\u767B\u5F55\u5DF2\u5931\u6548")){d(zt=>({...zt||{},loggedIn:!1})),he([]),W(null),ye([]),q(""),g("\u5C0F\u5B87\u5B99\u767B\u5F55\u5DF2\u8FC7\u671F\u3002\u6253\u5F00\u5C0F\u5B87\u5B99 App \u786E\u8BA4\u5DF2\u767B\u5F55\uFF0C\u518D\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u91CD\u65B0\u8FDE\u63A5\u3002");return}g(be(X))}function be(b){return b?b.includes("\u8BF7\u5347\u7EA7")?"\u5C0F\u5B87\u5B99\u7684\u77ED\u4FE1\u63A5\u53E3\u8981\u6C42\u65B0\u7248\u5BA2\u6237\u7AEF\u9A8C\u8BC1\uFF0C\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8BFB\u53D6 App \u7684\u767B\u5F55\u6001\u3002":b:"\u767B\u5F55\u5931\u8D25"}async function y(){try{await Wr(`${ot}/xyz/open-web`,{})}catch(b){ee(b)}}(0,m.useEffect)(()=>{Wt(`${ot}/xyz/status`).then(b=>{d(b),b.loggedIn&&Qe()}).catch(b=>ee(b)),Wt(`${ot}/xyz/local-app`).then(b=>Ze(b)).catch(()=>Ze({available:!1}))},[Qe]),(0,m.useEffect)(()=>{if(!w)return;let b=setInterval(()=>O(X=>Math.max(0,X-1)),1e3);return()=>clearInterval(b)},[w]);async function G(){if(g(""),!/^1\d{10}$/.test(f.trim())){g("\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7");return}k("send");try{let b=await Wr(`${ot}/xyz/auth/send-code`,{phone:f.trim(),areaCode:"+86"});O(60),b.devCode&&g(`\u5F00\u53D1\u6A21\u5F0F\u9A8C\u8BC1\u7801\uFF1A${b.devCode}`)}catch(b){ee(b)}finally{k("")}}async function Me(){if(g(""),!f.trim()||!z.trim()){g("\u8BF7\u586B\u5199\u624B\u673A\u53F7\u548C\u9A8C\u8BC1\u7801");return}k("login");try{await Wr(`${ot}/xyz/auth/login`,{phone:f.trim(),code:z.trim(),areaCode:"+86"});let b=await Wt(`${ot}/xyz/status`);d(b),await Qe()}catch(b){ee(b)}finally{k("")}}async function Re(){if(g(""),!F.trim()){g("\u8BF7\u7C98\u8D34 refresh token \u6216 access token");return}k("token");try{await Wr(`${ot}/xyz/auth/token`,{refreshToken:F.trim(),deviceId:Y.trim()});let b=await Wt(`${ot}/xyz/status`);d(b),q(""),await Qe()}catch(b){ee(b)}finally{k("")}}async function ht(){g("");try{if(!navigator.clipboard?.readText)throw new Error("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34");let b=await navigator.clipboard.readText();if(!b.trim())throw new Error("\u526A\u8D34\u677F\u662F\u7A7A\u7684");q(b.trim())}catch(b){g(b?.message||"\u8BFB\u53D6\u526A\u8D34\u677F\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34")}}async function Xe(){g(""),k("app");try{await Wr(`${ot}/xyz/auth/from-app`,{});let b=await Wt(`${ot}/xyz/status`);d(b),await Qe(!0)}catch(b){ee(b)}finally{Wt(`${ot}/xyz/local-app`).then(b=>Ze(b)).catch(()=>{}),k("")}}async function pt(){k("logout");try{await Wr(`${ot}/xyz/auth/logout`,{}),d({loggedIn:!1}),he([]),W(null),ye([])}catch(b){ee(b)}finally{k("")}}async function Ae(b){W(b),ye([]),Ke(null),ke(!0),g("");try{let X=await Wt(`${ot}/xyz/podcast/${encodeURIComponent(b.pid)}/episodes?limit=30`);ye(X.items||[]),Ke(X.loadMoreKey||null)}catch(X){ee(X)}finally{ke(!1)}}async function j(){if(!(!He||!Be||re)){ke(!0);try{let b=new URLSearchParams({limit:"30",loadMoreKey:Be}),X=await Wt(`${ot}/xyz/podcast/${encodeURIComponent(He.pid)}/episodes?${b}`);ye(zt=>[...zt,...X.items||[]]),Ke(X.loadMoreKey||null)}catch(b){ee(b)}finally{ke(!1)}}}async function pe(b){k(`play:${b.eid}`),g("");try{await a(b)}catch(X){ee(X)}finally{k("")}}async function Ee(){if(g(""),!P.trim()){g("\u8BF7\u7C98\u8D34\u64AD\u5BA2\u94FE\u63A5\u6216 24 \u4F4D pid");return}De(!0);try{let b=P.trim();if(/\/episode\//i.test(b)){let X=await Wt(`${ot}/xyz/public/episode?url=${encodeURIComponent(b)}`);Se({pid:X.podcast.pid,title:X.podcast.title,author:X.podcast.author,episodes:[X.episode]})}else{let X=await Wt(`${ot}/xyz/public/podcast?url=${encodeURIComponent(b)}`);Se(X.podcast)}}catch(b){ee(b)}finally{De(!1)}}async function Ve(b){k(`pplay:${b.eid}`),g("");try{await a({...b,public:!0})}catch(X){ee(X)}finally{k("")}}return n?n.loggedIn?He?m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-head"},m.default.createElement("button",{className:"btn ghost",onClick:()=>{W(null),ye([])}},"\u2190 \u8FD4\u56DE\u8BA2\u9605"),m.default.createElement("div",{className:"xyz-podcast-title"},He.title)),re&&we.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u5355\u96C6\u2026"):null,m.default.createElement("div",{className:"xyz-eps"},we.map(b=>m.default.createElement("div",{key:b.eid,className:`xyz-ep ${i===`xyz${b.eid}`?"is-current":""}`},m.default.createElement("div",{className:"xyz-ep-main"},m.default.createElement("div",{className:"xyz-ep-title"},b.title),m.default.createElement("div",{className:"xyz-ep-meta"},Ws(b.pubDate)," \xB7 ",qs(b.duration),b.hasTranscript?m.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,b.hasTranslation?m.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),m.default.createElement("button",{className:"btn primary",disabled:v===`play:${b.eid}`,onClick:()=>pe(b)},v===`play:${b.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E"))),!re&&we.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u8FD9\u4E2A\u64AD\u5BA2\u6682\u65F6\u6CA1\u6709\u53EF\u64AD\u653E\u7684\u5355\u96C6\u3002"):null,Be?m.default.createElement("button",{className:"btn ghost xyz-more",disabled:re,onClick:j},re?"\u52A0\u8F7D\u4E2D\u2026":"\u52A0\u8F7D\u66F4\u591A"):null),u?m.default.createElement("p",{className:"xyz-error"},u):null):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-head"},m.default.createElement("div",null,m.default.createElement("div",{className:"xyz-podcast-title"},"\u5C0F\u5B87\u5B99"),m.default.createElement("div",{className:"xyz-hint"},n.profile?.nickname?`\u5DF2\u767B\u5F55\uFF1A${n.profile.nickname}`:"\u5DF2\u767B\u5F55",(n.profile?.avatar,""))),m.default.createElement("div",{className:"xyz-head-actions"},m.default.createElement("button",{className:"btn ghost",disabled:Ie,onClick:()=>Qe(!0)},Ie?"\u5237\u65B0\u4E2D\u2026":"\u5237\u65B0\u8BA2\u9605"),m.default.createElement("button",{className:"btn ghost",disabled:v==="logout",onClick:pt},"\u9000\u51FA\u767B\u5F55"))),Ie?m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u52A0\u8F7D\u8BA2\u9605\u2026"):null,m.default.createElement("div",{className:"xyz-subs"},Z.map(b=>m.default.createElement("button",{key:b.pid,className:"xyz-sub-card",onClick:()=>Ae(b)},b.cover?m.default.createElement("img",{className:"xyz-cover",src:b.cover,alt:"",loading:"lazy"}):m.default.createElement("div",{className:"xyz-cover xyz-cover-empty"}),m.default.createElement("div",{className:"xyz-sub-text"},m.default.createElement("div",{className:"xyz-sub-title"},b.title),m.default.createElement("div",{className:"xyz-sub-meta"},b.author||""))))),!Ie&&Z.length===0?m.default.createElement("p",{className:"xyz-hint"},"\u8FD8\u6CA1\u6709\u8BA2\u9605\u64AD\u5BA2\uFF0C\u5148\u53BB\u5C0F\u5B87\u5B99 App \u8BA2\u9605\u51E0\u4E2A\u5427\u3002"):null,u?m.default.createElement("p",{className:"xyz-error"},u):null):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("div",{className:"xyz-login"},m.default.createElement("h2",null,"\u8FDE\u63A5\u5C0F\u5B87\u5B99"),m.default.createElement("p",{className:"xyz-notice"},"\u5C0F\u5B87\u5B99\u6CA1\u6709\u5F00\u653E API\u3002\u63D2\u4EF6\u8BFB\u53D6\u4F60\u8D26\u53F7\u7684\u767B\u5F55\u6001\u6765\u540C\u6B65\u8BA2\u9605\u5E76\u5728\u7EBF\u64AD\u653E\uFF0Ctoken \u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002 \u7B2C\u4E09\u65B9\u63A5\u53E3\u6709\u6781\u5C0F\u6982\u7387\u89E6\u53D1\u98CE\u63A7\uFF0C\u8BF7\u81EA\u884C\u5224\u65AD\u662F\u5426\u4F7F\u7528\u3002"),m.default.createElement("div",{className:"xyz-actions"},m.default.createElement("button",{className:"btn primary",disabled:v==="app",onClick:Xe},v==="app"?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u53D6\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6001")),m.default.createElement("p",{className:"xyz-hint"},Je===null?"\u6B63\u5728\u68C0\u67E5\u672C\u673A\u5C0F\u5B87\u5B99 App\u2026":Je.available?`\u5DF2\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99 App \u7684\u767B\u5F55\u6570\u636E${Je.deviceId?`\uFF08\u8BBE\u5907 ${Je.deviceId.slice(0,8)}\u2026\uFF09`:""}\uFF0C\u70B9\u4E0A\u9762\u6309\u94AE\u5373\u53EF\u8FDE\u63A5\uFF0C\u4E0D\u7528\u518D\u5F00\u7F51\u9875\u6216\u6309 F12\u3002`:`${Je.reason||"\u6CA1\u6709\u627E\u5230\u672C\u673A\u5C0F\u5B87\u5B99\u767B\u5F55\u6001"}\u3002\u5728\u5C0F\u5B87\u5B99 App \u91CC\u767B\u5F55\u540E\u56DE\u5230\u8FD9\u91CC\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002`),m.default.createElement("button",{className:"xyz-link",onClick:()=>Bt(b=>!b)},Fe?"\u6536\u8D77\u624B\u52A8\u8FDE\u63A5":"\u624B\u52A8\u8FDE\u63A5\uFF08\u7F51\u9875\u7248\u590D\u5236 token / \u9A8C\u8BC1\u7801\u767B\u5F55\uFF09"),Fe?m.default.createElement(m.default.Fragment,null,m.default.createElement("ol",{className:"xyz-steps"},m.default.createElement("li",null,"\u70B9\u4E0B\u9762\u6309\u94AE\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875\u7248\uFF0C\u767B\u5F55\u3002"),m.default.createElement("li",null,"\u6309 F12 \u6253\u5F00\u5F00\u53D1\u8005\u5DE5\u5177\uFF0C\u5207\u5230 Network \u9762\u677F\uFF0C\u5237\u65B0\u9875\u9762\u3002"),m.default.createElement("li",null,"\u70B9\u4EFB\u610F\u4E00\u4E2A web-api.xiaoyuzhoufm.com \u7684\u8BF7\u6C42\uFF0C\u5728 Request Headers \u91CC\u590D\u5236 ",m.default.createElement("code",null,"x-jike-refresh-token"),"\uFF08\u62FF\u4E0D\u5230\u5C31\u590D\u5236 ",m.default.createElement("code",null,"x-jike-access-token"),"\uFF0C\u4E5F\u80FD\u4E34\u65F6\u7528\uFF09\u3002"),m.default.createElement("li",null,"\u7C98\u8D34\u5230\u4E0B\u9762\uFF0C\u70B9\u300C\u8FDE\u63A5\u300D\u3002")),m.default.createElement("div",{className:"xyz-actions"},m.default.createElement("button",{className:"btn ghost",onClick:y},"\u6253\u5F00\u5C0F\u5B87\u5B99\u7F51\u9875")),m.default.createElement("div",{className:"xyz-advanced"},m.default.createElement("label",null,m.default.createElement("span",null,"refresh token \u6216 access token"),m.default.createElement("input",{value:F,onChange:b=>q(b.target.value),placeholder:"x-jike-refresh-token / x-jike-access-token"}),m.default.createElement("button",{className:"xyz-link",type:"button",onClick:ht},"\u4ECE\u526A\u8D34\u677F\u7C98\u8D34")),m.default.createElement("label",null,m.default.createElement("span",null,"device id\uFF08\u53EF\u9009\uFF0C\u6362\u8BBE\u5907\u65F6\u586B\uFF09"),m.default.createElement("input",{value:Y,onChange:b=>U(b.target.value),placeholder:"x-jike-device-id"})),m.default.createElement("button",{className:"btn primary",disabled:v==="token",onClick:Re},v==="token"?"\u9A8C\u8BC1\u4E2D\u2026":"\u8FDE\u63A5")),m.default.createElement("button",{className:"xyz-link",onClick:()=>I(b=>!b)},$?"\u6536\u8D77":"\u624B\u673A\u9A8C\u8BC1\u7801\u767B\u5F55\uFF08\u5C0F\u5B87\u5B99\u53EF\u80FD\u5DF2\u9650\u5236\uFF0C\u6210\u529F\u7387\u4F4E\uFF09"),$?m.default.createElement(m.default.Fragment,null,m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u624B\u673A\u53F7"),m.default.createElement("input",{value:f,onChange:b=>x(b.target.value),placeholder:"11 \u4F4D\u624B\u673A\u53F7",inputMode:"numeric"})),m.default.createElement("button",{className:"btn ghost",disabled:v==="send"||w>0,onClick:G},w>0?`${w}s \u540E\u91CD\u53D1`:v==="send"?"\u53D1\u9001\u4E2D\u2026":"\u53D1\u9001\u9A8C\u8BC1\u7801")),m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u9A8C\u8BC1\u7801"),m.default.createElement("input",{value:z,onChange:b=>M(b.target.value),placeholder:"\u77ED\u4FE1\u9A8C\u8BC1\u7801",inputMode:"numeric"})),m.default.createElement("button",{className:"btn primary",disabled:v==="login",onClick:Me},v==="login"?"\u767B\u5F55\u4E2D\u2026":"\u767B\u5F55"))):null):null,m.default.createElement("div",{className:"xyz-public"},m.default.createElement("h3",null,"\u4E0D\u767B\u5F55\u4E5F\u80FD\u542C\uFF1A\u516C\u5F00\u64AD\u5BA2"),m.default.createElement("p",{className:"xyz-hint"},"\u7C98\u8D34\u5C0F\u5B87\u5B99\u64AD\u5BA2\u94FE\u63A5\uFF08/podcast/\u2026\uFF09\u6216\u5355\u96C6\u94FE\u63A5\uFF08/episode/\u2026\uFF09\uFF0C\u53EF\u76F4\u63A5\u5728\u7EBF\u64AD\u653E\u5E76\u4E0B\u8F7D\u8F6C\u5199\u516C\u5F00\u5355\u96C6\u3002"),m.default.createElement("div",{className:"xyz-fields"},m.default.createElement("label",null,m.default.createElement("span",null,"\u64AD\u5BA2\u94FE\u63A5 / pid"),m.default.createElement("input",{value:P,onChange:b=>H(b.target.value),placeholder:"https://www.xiaoyuzhoufm.com/podcast/\u2026"})),m.default.createElement("button",{className:"btn ghost",disabled:_e,onClick:Ee},_e?"\u52A0\u8F7D\u4E2D\u2026":"\u6D4F\u89C8")),se?m.default.createElement("div",{className:"xyz-eps"},m.default.createElement("div",{className:"xyz-ep-title"},se.title,m.default.createElement("span",{className:"xyz-hint"}," \xB7 ",se.author)),se.episodes.map(b=>m.default.createElement("div",{key:b.eid,className:`xyz-ep ${i===`xyz${b.eid}`?"is-current":""}`},m.default.createElement("div",{className:"xyz-ep-main"},m.default.createElement("div",{className:"xyz-ep-title"},b.title),m.default.createElement("div",{className:"xyz-ep-meta"},Ws(b.pubDate)," \xB7 ",qs(b.duration),b.hasTranscript?m.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,b.hasTranslation?m.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null)),m.default.createElement("button",{className:"btn primary",disabled:v===`pplay:${b.eid}`,onClick:()=>Ve(b)},v===`pplay:${b.eid}`?"\u6253\u5F00\u4E2D\u2026":"\u64AD\u653E")))):null),u?m.default.createElement("p",{className:"xyz-error"},u):null)):m.default.createElement("div",{className:"xyz-panel"},m.default.createElement("p",{className:"xyz-hint"},"\u6B63\u5728\u8BFB\u53D6\u5C0F\u5B87\u5B99\u767B\u5F55\u72B6\u6001\u2026"))}var Q=vt(require("react"),1);var ha="/podwave/api";async function fl(a){let i=await fetch(a),n=await i.json().catch(()=>({}));if(!i.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return n}function zn({items:a=[],onRefresh:i,onFlash:n}){let[d,u]=(0,Q.useState)(""),[g,v]=(0,Q.useState)(null),[k,f]=(0,Q.useState)(!1),[x,z]=(0,Q.useState)(!1),M=(0,Q.useCallback)(async $=>{u($),f(!0);try{let I=await fl(`${ha}/live/history/${encodeURIComponent($)}`);v(I.item||null)}catch(I){n?.(I.message||"\u8BFB\u53D6\u5931\u8D25"),v(null)}finally{f(!1)}},[n]);(0,Q.useEffect)(()=>{d&&!a.some($=>$.id===d)&&(u(""),v(null))},[a,d]);let w=async $=>{if(await lt({title:"\u5220\u9664\u8BB0\u5F55",message:"\u5220\u9664\u8FD9\u6761\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55\uFF1F\u4F1A\u540C\u65F6\u5220\u9664\u5BF9\u5E94\u7684 JSON / SRT / MD \u6587\u4EF6\u3002",confirmLabel:"\u5220\u9664"}))try{if(!(await fetch(`${ha}/live/history/${encodeURIComponent($)}`,{method:"DELETE"})).ok)throw new Error("\u5220\u9664\u5931\u8D25");d===$&&(u(""),v(null)),await i?.(),n?.("\u5DF2\u5220\u9664\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55")}catch(I){n?.(I.message||"\u5220\u9664\u5931\u8D25")}},O=async()=>{if(!g?.lines?.length)return;let $=g.target||"zh",I=g.lines.map(F=>{let q=nt(F.start),Y=F.translations?.[$]||F.translations?.zh||F.translations?.en||"";return Y?`${q} ${F.text}
${" ".repeat(q.length+1)}${Y}`:`${q} ${F.text}`}).join(`
`);try{await navigator.clipboard.writeText(I),z(!0),setTimeout(()=>z(!1),1600)}catch{n?.("\u590D\u5236\u5931\u8D25")}};if(g){let $=g.target||"zh";return Q.default.createElement("section",{className:"live-history-detail"},Q.default.createElement("div",{className:"detail-top"},Q.default.createElement("button",{className:"back-link",onClick:()=>{u(""),v(null)}},"\u2190 \u8FD4\u56DE\u5B9E\u65F6\u8BB0\u5F55"),Q.default.createElement("div",{className:"live-history-actions"},Q.default.createElement("a",{className:"btn ghost",href:`${ha}/live/history/${encodeURIComponent(g.id)}/export?format=srt`},"\u5BFC\u51FA .srt"),Q.default.createElement("a",{className:"btn ghost",href:`${ha}/live/history/${encodeURIComponent(g.id)}/export?format=md`},"\u5BFC\u51FA .md"),Q.default.createElement("button",{className:"btn ghost",onClick:O},x?"\u5DF2\u590D\u5236":"\u590D\u5236\u5168\u6587"),Q.default.createElement("button",{className:"btn ghost danger",onClick:()=>w(g.id)},"\u5220\u9664"))),Q.default.createElement("h2",{className:"live-history-title"},g.title),Q.default.createElement("p",{className:"live-history-sub"},"\u5171 ",g.lines?.length||0," \u53E5 \xB7 ",Vr(g.createdAt)),Q.default.createElement("div",{className:"live-history-lines"},(g.lines||[]).map(I=>{let F=I.translations?.[$]||I.translations?.zh||I.translations?.en||"";return Q.default.createElement("div",{key:I.id,className:"live-history-line"},Q.default.createElement("span",{className:"seg-time"},nt(I.start)),Q.default.createElement("span",{className:"seg-text"},I.text,F?Q.default.createElement("span",{className:"seg-trans"},F):null))})))}return Q.default.createElement("section",{className:"live-history-panel"},k?Q.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u8BB0\u5F55\u2026"):null,!k&&a.length===0?Q.default.createElement("div",{className:"empty"},Q.default.createElement("p",null,"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55\u8BB0\u5F55"),Q.default.createElement("p",{className:"empty-hint"},"\u70B9\u53F3\u4E0A\u89D2\u300C\u5B9E\u65F6\u5B57\u5E55\u300D\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF1B\u5F00\u542F\u300C\u505C\u6B62\u65F6\u81EA\u52A8\u4FDD\u5B58\u300D\u540E\uFF0C\u6BCF\u6B21\u7ED3\u675F\u90FD\u4F1A\u7559\u5728\u8FD9\u91CC\uFF0C\u65B9\u4FBF\u56DE\u770B\u548C\u5BFC\u51FA\u3002")):null,!k&&a.length>0?Q.default.createElement("div",{className:"live-history-list"},a.map($=>Q.default.createElement("div",{key:$.id,className:"live-history-card",role:"button",tabIndex:0,onClick:()=>M($.id),onKeyDown:I=>{(I.key==="Enter"||I.key===" ")&&(I.preventDefault(),M($.id))}},Q.default.createElement("div",{className:"live-history-card-main"},Q.default.createElement("div",{className:"live-history-card-title"},$.title),Q.default.createElement("div",{className:"live-history-card-meta"},Vr($.createdAt)," \xB7 ",$.lines," \u53E5",$.durationSec?` \xB7 ${ga($.durationSec)}`:""),$.preview?Q.default.createElement("div",{className:"live-history-card-preview"},$.preview):null),Q.default.createElement("div",{className:"live-history-card-ops",onClick:I=>I.stopPropagation()},Q.default.createElement("a",{className:"mini-link",href:`${ha}/live/history/${encodeURIComponent($.id)}/export?format=md`},"\u5BFC\u51FA MD"),Q.default.createElement("button",{className:"mini-link",onClick:()=>w($.id)},"\u5220\u9664"))))):null)}var dt=vt(require("react"),1),Ra="podwave:themeMode",Qa=new Set(["system","light","dark"]),Mn=(0,dt.createContext)(null);function vl(a){if(a?.active)return a.active.colorScheme==="light"?"light":a.active.colorScheme==="dark"?"dark":void 0}function ml({useTheme:a,children:i}){let n=a(vl);return dt.default.createElement(Mn.Provider,{value:n==="light"||n==="dark"?n:null},i)}function Tn({useTheme:a,children:i}){return typeof a=="function"?dt.default.createElement(ml,{useTheme:a},i):dt.default.createElement(Mn.Provider,{value:null},i)}function Xs(a){return Qa.has(a)?a:"system"}function Ks(){try{let a=window.localStorage?.getItem(Ra);return a?Xs(a):"system"}catch{return"system"}}function Sn(a){try{if(!window.localStorage)return;a==="system"?window.localStorage.removeItem(Ra):window.localStorage.setItem(Ra,a)}catch{}}function hl(a){let i=String(a||"").match(/rgba?\(([^)]+)\)/);if(!i)return null;let n=i[1].split(",").map(u=>Number.parseFloat(u));if(n.length<3||n.length>3&&n[3]===0)return null;let d=u=>{let g=u/255;return g<=.03928?g/12.92:((g+.055)/1.055)**2.4};return .2126*d(n[0])+.7152*d(n[1])+.0722*d(n[2])}function bl(){if(typeof document>"u")return null;for(let a of[document.body,document.documentElement]){if(!a)continue;let i=getComputedStyle(a).backgroundColor,n=hl(i);if(n!==null)return n}return null}function Js(){if(typeof document>"u")return"dark";let a=bl();if(a!==null)return a>.5?"light":"dark";let i=[document.documentElement.className,document.documentElement.dataset.theme,document.body?.className].filter(Boolean).join(" ").toLowerCase();return/\blight\b/.test(i)?"light":/\bdark\b/.test(i)?"dark":window.matchMedia?.("(prefers-color-scheme: light)")?.matches?"light":"dark"}function wl(a,{persistRemote:i=!0}={}){let n=Xs(a);return Sn(n),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:theme-mode",{detail:{mode:n}})),i&&typeof fetch=="function"&&fetch("/podwave/api/ui-settings",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({themeMode:n})}).then(d=>d.ok?d.json():null).then(d=>{d&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:d}))}).catch(()=>{}),n}function Kr(){let a=(0,dt.useContext)(Mn),[i,n]=(0,dt.useState)(Js),[d,u]=(0,dt.useState)(Ks);(0,dt.useEffect)(()=>{let k=()=>n(Js());k();let f=new MutationObserver(k);f.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.body&&f.observe(document.body,{attributes:!0,attributeFilter:["class","style","data-theme"]});let x=window.matchMedia?.("(prefers-color-scheme: light)"),z=window.matchMedia?.("(prefers-color-scheme: dark)");x?.addEventListener?.("change",k),z?.addEventListener?.("change",k);let M=I=>{let F=I?.detail?.mode;Qa.has(F)&&u(F)},w=I=>{let F=I?.detail?.themeMode;Qa.has(F)&&(Sn(F),u(F))},O=I=>{I.key===Ra&&u(Ks())};window.addEventListener("podwave:theme-mode",M),window.addEventListener("podwave:ui-settings",w),window.addEventListener("storage",O);let $=!1;return fetch("/podwave/api/ui-settings").then(I=>I.ok?I.json():null).then(I=>{$||!I||Qa.has(I.themeMode)&&(Sn(I.themeMode),u(I.themeMode))}).catch(()=>{}),()=>{$=!0,f.disconnect(),x?.removeEventListener?.("change",k),z?.removeEventListener?.("change",k),window.removeEventListener("podwave:theme-mode",M),window.removeEventListener("podwave:ui-settings",w),window.removeEventListener("storage",O)}},[]);let g=(0,dt.useCallback)(k=>{let f=wl(k);u(f)},[]);return{theme:d==="system"?a||i:d,mode:d,systemTheme:i,setMode:g}}function Gs(a){let i=[...a?.files||[]].map(d=>d.path).filter(d=>typeof d=="string"&&/^(?:\/|[a-z]:[\\/]|\\\\)/i.test(d));if(i.length)return[...new Set(i)];let n=String(a?.getData?.("text/uri-list")||"").split(/\r?\n/).map(d=>d.trim()).filter(d=>/^file:/i.test(d));return[...new Set(n)]}var xl=new Map([["invalid-path","\u8DEF\u5F84\u65E0\u6548"],["not-found","\u627E\u4E0D\u5230\u6587\u4EF6\u6216\u6587\u4EF6\u5939"],["duplicate","\u5DF2\u5728\u5A92\u4F53\u5E93\u4E2D"],["overlap","\u4E0E\u5DF2\u6DFB\u52A0\u7684\u6587\u4EF6\u5939\u91CD\u53E0"],["unsupported","\u4E0D\u652F\u6301\u7684\u97F3\u9891\u683C\u5F0F"]]);function Ys({added:a=0,skipped:i=[]}){let n=a?[`\u5DF2\u5BFC\u5165 ${a} \u9879`]:[];if(i.length){let d=new Set(i.map(({reason:u})=>xl.get(u)||"\u5BFC\u5165\u5931\u8D25"));n.push(`\u8DF3\u8FC7 ${i.length} \u9879\uFF1A${[...d].join("\u3001")}`)}return n.join("\uFF1B")||"\u672A\u5BFC\u5165\u4EFB\u4F55\u9879\u76EE"}function ba(a){return String(a||"").replace(/\\/g,"/").replace(/^\/+|\/+$/g,"")}function Zs(a,i){let n=ba(i),d=n?`${n}/`:"",u=new Map;for(let g of a){let v=ba(g?.rel);if(!v||d&&!v.startsWith(d))continue;let f=v.slice(d.length).split("/")[0];if(!f)continue;let x=d?`${d}${f}`:f,z=u.get(x)||{rel:x,name:f,count:0};z.count+=1,u.set(x,z)}return[...u.values()].sort((g,v)=>g.name.localeCompare(v.name,"zh-Hans-CN"))}function Qs(a,i){let n=[{rel:"",label:a}],d=ba(i);if(!d)return n;let u="";for(let g of d.split("/").filter(Boolean))u=u?`${u}/${g}`:g,n.push({rel:u,label:g});return n}function Rs(a,i){let n=ba(i);if(!n)return[...a];let d=`${n}/`;return a.filter(u=>{let g=ba(u?.rel);return g===n||g.startsWith(d)})}var Kt=[{id:"coral",label:"\u6731\u7EA2"},{id:"amber",label:"\u7425\u73C0"},{id:"emerald",label:"\u7FE0\u7EFF"},{id:"teal",label:"\u9752\u84DD"},{id:"blue",label:"\u94B4\u84DD"},{id:"purple",label:"\u7D2B\u7F57\u5170"},{id:"pink",label:"\u73AB\u7C89"},{id:"slate",label:"\u77F3\u677F\u7070"}];function Dn(a){return a&&Kt.find(i=>i.id===a)?.label||"\u9ED8\u8BA4\u7EFF"}function ei(a=[],i=[],n={}){let d=new Set(i.map(v=>v.id)),u=new Map(i.map(v=>[v.id,[]])),g=[];for(let v of a){let k=n?.[v];k&&d.has(k)?u.get(k).push(v):g.push(v)}return{groups:i.map(v=>({tag:v,folders:u.get(v.id)||[]})),ungrouped:g}}function ti(a=[],i={},{folder:n,targetFolder:d="",position:u="after",targetTagId:g}={}){let v=i?.[n]||"";if(!n||!a.includes(n))return{folders:[...a],folderTagMap:{...i},tagId:v,changed:!1};let k=[...a],f=v;if(d){if(d===n||!a.includes(d))return{folders:[...a],folderTagMap:{...i},tagId:v,changed:!1};f=i?.[d]||"";let w=a.filter(I=>I!==n),O=w.indexOf(d),$=u==="before"?O:O+1;w.splice($,0,n),k=w}else if(g!==void 0){if(f=String(g||""),f===v)return{folders:[...a],folderTagMap:{...i},tagId:v,changed:!1};let w=a.filter(I=>I!==n),O=-1;for(let I=0;I<w.length;I+=1)(i?.[w[I]]||"")===f&&(O=I);let $=O>=0?O+1:w.length;w.splice($,0,n),k=w}else return{folders:[...a],folderTagMap:{...i},tagId:v,changed:!1};let x={...i};f?x[n]=f:delete x[n];let M=k.length!==a.length||k.some((w,O)=>w!==a[O])||f!==v;return{folders:k,folderTagMap:x,tagId:f,changed:M}}var en=[{id:"none",label:"\u5E73\u94FA\u5217\u8868"},{id:"workspace",label:"\u6309\u5DE5\u4F5C\u533A\u6392\u5E03"},{id:"color",label:"\u6309\u8272\u6807\u6392\u5E03"},{id:"folder",label:"\u6309\u6587\u4EF6\u5939\u6392\u5E03"},{id:"transcript",label:"\u6309\u542C\u5199\u72B6\u6001\u6392\u5E03"}];function oi(a=[],i="",n={}){return i?i==="__default__"?a.filter(d=>!d?.root||!n?.[d.root]):a.filter(d=>d?.root&&n?.[d.root]===i):a}function ri(a=[],i="",n=[],d={}){if(!i)return a;let u=new Set(n.map(g=>g.id));return i==="__ungrouped__"?a.filter(g=>!g?.root||!u.has(d?.[g.root])):u.has(i)?a.filter(g=>g?.root&&d?.[g.root]===i):[]}function ai(a=[],{groupBy:i="none",folders:n=[],folderTags:d=[],folderTagMap:u={},folderColors:g={},folderNames:v={},fallbackFolderLabel:k=f=>f}={}){if(i==="none"||!a.length)return[{key:"all",label:"",color:"",kind:"none",items:a}];if(i==="workspace"||i==="tag"){let f=new Set(d.map(w=>w.id)),x=new Map(d.map(w=>[w.id,[]])),z=[];for(let w of a){let O=w?.root?u?.[w.root]:"";O&&f.has(O)?x.get(O).push(w):z.push(w)}let M=[];for(let w of d){let O=x.get(w.id)||[];O.length&&M.push({key:`tag:${w.id}`,label:w.name,color:w.color,kind:"workspace",items:O})}return z.length&&M.push({key:"tag:__ungrouped__",label:"\u672A\u5F52\u7C7B",color:"",kind:"workspace",items:z}),M}if(i==="color"){let f=new Map(Kt.map(M=>[M.id,[]])),x=[];for(let M of a){let w=M?.root?g?.[M.root]:"";w&&f.has(w)?f.get(w).push(M):x.push(M)}let z=[];for(let M of Kt){let w=f.get(M.id)||[];w.length&&z.push({key:`color:${M.id}`,label:M.label,color:M.id,kind:"color",items:w})}return x.length&&z.push({key:"color:__default__",label:"\u9ED8\u8BA4\u7EFF",color:"",kind:"color",items:x}),z}if(i==="folder"){let f=new Map;for(let M of a){let w=M?.root||"__other__",O=f.get(w)||[];O.push(M),f.set(w,O)}let x=[],z=new Set;for(let M of n){let w=f.get(M);w?.length&&(z.add(M),x.push({key:`folder:${M}`,label:v?.[M]||k(M),color:g?.[M]||"",kind:"folder",items:w}))}for(let[M,w]of f.entries())z.has(M)||!w.length||x.push({key:`folder:${M}`,label:M==="__other__"?"\u5176\u4ED6\u6765\u6E90":v?.[M]||k(M),color:M==="__other__"?"":g?.[M]||"",kind:"folder",items:w});return x}if(i==="transcript"){let f=[],x=[],z=[];for(let w of a)w?.hasTranscript&&!w?.partialTranscript&&w?.hasTranslation?f.push(w):w?.hasTranscript&&!w?.partialTranscript?x.push(w):z.push(w);let M=[];return f.length&&M.push({key:"tx:bilingual",label:"\u53CC\u8BED\u5B57\u5E55",color:"teal",kind:"transcript",items:f}),x.length&&M.push({key:"tx:transcribed",label:"\u4EC5\u6709\u5B57\u5E55",color:"emerald",kind:"transcript",items:x}),z.length&&M.push({key:"tx:pending",label:"\u672A\u542C\u5199",color:"slate",kind:"transcript",items:z}),M}return[{key:"all",label:"",color:"",kind:"none",items:a}]}function ni(a){if(a.type==="download")return a.status==="done"?"\u5DF2\u4E0B\u8F7D":a.status==="error"||a.status==="interrupted"?a.error||"\u4E0B\u8F7D\u5931\u8D25":`\u4E0B\u8F7D\u4E2D${a.progress?` ${a.progress}%`:""}`;let i=a.progress?.percent,n=a.chunks?.total?` \xB7 ${a.chunks.done}/${a.chunks.total} \u5757`:"";return a.status==="done"?a.type==="translate"?`\u7FFB\u8BD1\u5B8C\u6210${a.progress?.total?` \xB7 ${a.progress.total} \u884C`:""}`:`\u5B8C\u6210${a.lineCount?` \xB7 ${a.lineCount} \u884C`:""}${a.language?` \xB7 ${a.language}`:""}`:a.status==="error"||a.status==="interrupted"?a.error||"\u5931\u8D25":a.status==="cancelled"?a.error||"\u5DF2\u53D6\u6D88":a.status==="queued"?"\u6392\u961F\u4E2D":`${a.stage==="translating"||a.type==="translate"?"\u7FFB\u8BD1\u4E2D":a.stage==="diarizing"?"\u8BC6\u522B\u8BF4\u8BDD\u4EBA":a.stage==="merging"?"\u5408\u5E76\u5B57\u5E55":a.stage==="preparing"?"\u51C6\u5907\u97F3\u9891":a.stage==="cancelling"?"\u6B63\u5728\u53D6\u6D88":"\u8F6C\u5199\u4E2D"}${i!=null?` ${i}%`:""}${n}`}var A="/podwave/api",cr="application/x-podwave-folder",yl=[.5,.75,1,1.25,1.5,1.75,2],si=t.default.memo(function({visible:i,progress:n,currentId:d,playing:u,batchMode:g,selected:v,onOpenEpisode:k,onToggleSelected:f,onToggleFavorite:x}){return t.default.createElement("div",{className:"episode-list"},i.map((z,M)=>{let w=n[z.id],O=w&&z.duration?w.position/z.duration:0,$=O>=.97,I=Math.min(100,Math.max(0,O*100)),F=d===z.id;return t.default.createElement("button",{key:z.id,className:`row ${F?"is-current":""} ${$?"is-finished":""} ${g&&v.includes(z.id)?"is-selected":""}`,onClick:()=>g?f(z.id):k(z,!0)},t.default.createElement("span",{className:"col-index row-index"},g?v.includes(z.id)?t.default.createElement("span",{className:"row-check"},t.default.createElement(R,{name:"check",size:14})):null:F&&u?t.default.createElement("span",{className:"playing-bars"},t.default.createElement("i",null),t.default.createElement("i",null),t.default.createElement("i",null)):M+1),t.default.createElement("span",{className:"row-main"},t.default.createElement(qr,{item:z,size:40}),t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},z.title),t.default.createElement("span",{className:"row-meta"},t.default.createElement("span",{className:"row-meta-text"},z.artist,z.album?` \xB7 ${z.album}`:""," \xB7 ",Vr(z.mtime)),z.hasTranscript?t.default.createElement("span",{className:"row-badge"},"\u5B57\u5E55"):null,z.hasTranslation?t.default.createElement("span",{className:"row-badge is-bilingual"},"\u53CC\u8BED"):null))),t.default.createElement("span",{className:"col-duration row-duration"},ga(z.duration)),t.default.createElement("span",{className:`row-star ${z.favorite?"is-on":""}`,role:"button",title:z.favorite?"\u53D6\u6D88\u6536\u85CF":"\u6536\u85CF",onClick:q=>{q.stopPropagation(),x(z)}},"\u2605"),t.default.createElement("span",{className:"col-progress row-progress"},$?t.default.createElement("span",{className:"finished-mark"},t.default.createElement(R,{name:"check",size:14})," \u5DF2\u64AD\u5B8C"):I>0?t.default.createElement("span",{className:"mini-track"},t.default.createElement("span",{style:{width:`${I}%`}})):null))}))});async function Le(a){let i=await fetch(a);if(!i.ok){let n=await i.json().catch(()=>({}));throw new Error(n.error||i.statusText)}return i.json()}async function oe(a,i,n){let d=await fetch(a,{method:i,headers:n?{"Content-Type":"application/json"}:void 0,body:n?JSON.stringify(n):void 0});if(!d.ok){let u=await d.json().catch(()=>({}));throw new Error(u.error||d.statusText)}return d.json()}async function kl(a,i=1200){let n=await createImageBitmap(a),d=Math.min(1,i/Math.max(n.width,n.height)),u=Math.max(1,Math.round(n.width*d)),g=Math.max(1,Math.round(n.height*d)),v=document.createElement("canvas");v.width=u,v.height=g;let k=v.getContext("2d");k.fillStyle="#16161a",k.fillRect(0,0,u,g),k.drawImage(n,0,0,u,g),typeof n.close=="function"&&n.close();let f=await new Promise(x=>v.toBlob(x,"image/jpeg",.9));if(!f)throw new Error("\u8FD9\u5F20\u56FE\u8BFB\u4E0D\u51FA\u6765\uFF0C\u6362\u4E00\u5F20\u8BD5\u8BD5");return f}function En(){let{mode:a,setMode:i}=Kr(),[n,d]=(0,t.useState)([]),[u,g]=(0,t.useState)([]),[v,k]=(0,t.useState)({}),[f,x]=(0,t.useState)(""),[z,M]=(0,t.useState)(""),w=(0,t.useRef)(!1),[O,$]=(0,t.useState)(!1),I=(0,t.useRef)(null),[F,q]=(0,t.useState)([]),[Y,U]=(0,t.useState)({}),[Z,he]=(0,t.useState)({}),[Ie,ve]=(0,t.useState)(""),[He,W]=(0,t.useState)({}),[we,ye]=(0,t.useState)(!1),[Be,Ke]=(0,t.useState)(""),[re,ke]=(0,t.useState)("coral"),[P,H]=(0,t.useState)(""),[se,Se]=(0,t.useState)(""),[_e,De]=(0,t.useState)(""),Je=(0,t.useRef)(!1),[Ze,Fe]=(0,t.useState)(""),[Bt,Qe]=(0,t.useState)(""),ee=(0,t.useRef)(""),[be,y]=(0,t.useState)(null),[G,Me]=(0,t.useState)({}),[Re,ht]=(0,t.useState)({running:!1}),[Xe,pt]=(0,t.useState)({rate:1,volume:.9,lastEpisodeId:null}),[Ae,j]=(0,t.useState)(!1),[pe,Ee]=(0,t.useState)(!1),[Ve,b]=(0,t.useState)(0),[X,zt]=(0,t.useState)(0),[xa,_o]=(0,t.useState)(0),[Uo,Ho]=(0,t.useState)(!1),[St,Vo]=(0,t.useState)(""),[ur,Jt]=(0,t.useState)([]),[qo,ya]=(0,t.useState)("recent"),[Ue,gr]=(0,t.useState)("all"),[K,co]=(0,t.useState)(""),[Ge,Xt]=(0,t.useState)(""),[Jr,Gt]=(0,t.useState)(""),[Yt,wo]=(0,t.useState)("all"),[ct,Te]=(0,t.useState)(""),[Zt,Ft]=(0,t.useState)(""),[fr,vr]=(0,t.useState)(()=>{try{let e=window.localStorage.getItem("podwave:groupBy"),r=e==="tag"?"workspace":e;return en.some(s=>s.id===r)?r:"none"}catch{return"none"}}),[ka,Xr]=(0,t.useState)({}),[rt,ut]=(0,t.useState)(null),[te,Wo]=(0,t.useState)(null),[jt,at]=(0,t.useState)(!1),[gt,Qt]=(0,t.useState)(0),[bt,Mt]=(0,t.useState)(0),[Ko,mr]=(0,t.useState)(!0),[tn,Jo]=(0,t.useState)(!1),[Na,Ye]=(0,t.useState)(""),[$a,Gr]=(0,t.useState)(""),[me,Tt]=(0,t.useState)(null),[qe,xo]=(0,t.useState)("none"),[Yr,fe]=(0,t.useState)(null),[st,hr]=(0,t.useState)(null),Zr=(0,t.useRef)(new Set),[br,Qr]=(0,t.useState)(15),[yo,Rr]=(0,t.useState)({width:null,height:null}),[ea,uo]=(0,t.useState)(null),Ca=(0,t.useRef)(null),[Rt,Xo]=(0,t.useState)(!1),[wr,Go]=(0,t.useState)(0),[ko,eo]=(0,t.useState)(""),[No,$o]=(0,t.useState)(!1),[go,to]=(0,t.useState)(!0),[xr,za]=(0,t.useState)(null),[je,ie]=(0,t.useState)("zh"),[yr,Ne]=(0,t.useState)(!0),[Dt,wt]=(0,t.useState)({status:"none"}),[kr,on]=(0,t.useState)([]),[rn,oo]=(0,t.useState)(""),[ro,Nr]=(0,t.useState)(!1),[Yo,Zo]=(0,t.useState)(!1),[Et,ta]=(0,t.useState)(null),[fo,_t]=(0,t.useState)(!1),[Pt,Co]=(0,t.useState)([]),[$r,oa]=(0,t.useState)(!1),[et,zo]=(0,t.useState)([]),[So,vo]=(0,t.useState)(null),[Cr,zr]=(0,t.useState)(""),[Sa,Ma]=(0,t.useState)([]),[ae,it]=(0,t.useState)("idle"),[ra,Mo]=(0,t.useState)([]),[Ta,ao]=(0,t.useState)(""),[Da,Sr]=(0,t.useState)(""),[Mr,Qo]=(0,t.useState)(0),[Ea,Tr]=(0,t.useState)(0),[aa,Dr]=(0,t.useState)(0),[Er,Lt]=(0,t.useState)(""),[To,no]=(0,t.useState)(!1),[It,Pr]=(0,t.useState)(!1),[xt,l]=(0,t.useState)(!1),[c,N]=(0,t.useState)(.78),[ce,ft]=(0,t.useState)(18),[mo,Lr]=(0,t.useState)(780),[Pa,Ro]=(0,t.useState)("bilingual"),ne=(0,t.useRef)(null),so=(0,t.useRef)(""),Ir=(0,t.useRef)(null),ue=(0,t.useRef)(null),Ar=(0,t.useRef)(null),Ut=(0,t.useRef)(0),Or=(0,t.useRef)(Xe),er=(0,t.useRef)(0),Ln=(0,t.useRef)(0),In=(0,t.useRef)(0),An=(0,t.useRef)(0),ci=(0,t.useRef)(!1),an=(0,t.useRef)(!1),Do=(0,t.useRef)(null),ho=(0,t.useRef)(null),tr=(0,t.useRef)([]),na=(0,t.useRef)(""),xe=(0,t.useRef)(""),At=(0,t.useRef)([]),sa=(0,t.useRef)(0),La=(0,t.useRef)(0),Eo=(0,t.useRef)(0),Br=(0,t.useRef)(!0),On=(0,t.useRef)(0),Bn=(0,t.useRef)(je),Fn=(0,t.useRef)(yr);(0,t.useEffect)(()=>{Ee(!1),rt&&to(!0)},[rt]),(0,t.useEffect)(()=>{Or.current=Xe},[Xe]),(0,t.useEffect)(()=>{ue.current=te},[te]),(0,t.useEffect)(()=>{Ar.current=me},[me]),(0,t.useEffect)(()=>{Ut.current=bt},[bt]),(0,t.useEffect)(()=>{Bn.current=je},[je]),(0,t.useEffect)(()=>{Fn.current=yr},[yr]);let Po=(0,t.useCallback)(async()=>{try{let e=await Le(`${A}/live/history`);on(Array.isArray(e?.items)?e.items:[])}catch{}},[]);(0,t.useEffect)(()=>{Po()},[Po]),(0,t.useEffect)(()=>{let e=!1;return Le(`${A}/transcribe/settings`).then(r=>{e||hr(r||null)}).catch(()=>{}),()=>{e=!0}},[]),(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let r=await Le(`${A}/ui-settings`);!e&&r&&(Nr(!!r.sidebarCollapsed),Number.isFinite(Number(r.subtitleSize))&&Qr(Number(r.subtitleSize)),Rr({width:Number.isFinite(Number(r.transcriptW))&&r.transcriptW!==null?Number(r.transcriptW):null,height:Number.isFinite(Number(r.transcriptH))&&r.transcriptH!==null?Number(r.transcriptH):null}),Number.isFinite(Number(r.episodeLeftW))&&r.episodeLeftW!==null&&uo(Number(r.episodeLeftW)),typeof r.autoShowTranslation=="boolean"&&Ne(r.autoShowTranslation),(r.translateTarget===""||r.translateTarget==="zh"||r.translateTarget==="en")&&ie(r.translateTarget))}catch{}})(),()=>{e=!0}},[]);let Lo=(0,t.useCallback)(e=>{fetch(`${A}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})},[]),jn=(0,t.useCallback)(e=>{let r=Math.max(12,Math.min(42,Math.round(Number(e)||15)));Qr(r),Lo({subtitleSize:r})},[Lo]),_n=(0,t.useCallback)((e,r,s)=>{let p={width:e??null,height:r??null};Rr(p),s&&Lo({transcriptW:p.width,transcriptH:p.height})},[Lo]),Ia=(0,t.useRef)(null),Un=(0,t.useRef)(null),Hn=e=>{let r=Ia.current;return r?Math.round(Math.min(460,Math.max(140,r.width+(e.clientX-r.startX)))):null},ui=e=>{if(e.button!==void 0&&e.button!==0)return;let r=Un.current;r&&(e.preventDefault(),Ia.current={startX:e.clientX,width:r.getBoundingClientRect().width},e.currentTarget.setPointerCapture?.(e.pointerId))},gi=e=>{let r=Hn(e);r!=null&&uo(r)},Vn=e=>{if(!Ia.current)return;let r=Hn(e);Ia.current=null,e.currentTarget.releasePointerCapture?.(e.pointerId),r!=null&&(uo(r),Lo({episodeLeftW:r}))},fi=()=>{uo(null),Lo({episodeLeftW:null})},vi=()=>Ca.current?.click(),mi=async e=>{if(!(!e||!rt)){Xo(!0);try{let r=await kl(e),s=await fetch(`${A}/episodes/${encodeURIComponent(rt)}/cover`,{method:"POST",headers:{"content-type":"image/jpeg"},body:r});if(!s.ok){let p=await s.json().catch(()=>({}));throw new Error(p.error||"\u6362\u5C01\u9762\u5931\u8D25")}await $e(),T("\u5C01\u9762\u5DF2\u66F4\u65B0")}catch(r){T(String(r.message||r))}finally{Xo(!1)}}},hi=async()=>{if(rt){Xo(!0);try{let e=await fetch(`${A}/episodes/${encodeURIComponent(rt)}/cover`,{method:"DELETE"});if(!e.ok){let r=await e.json().catch(()=>({}));throw new Error(r.error||"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762\u5931\u8D25")}await $e(),T("\u5DF2\u6062\u590D\u9ED8\u8BA4\u5C01\u9762")}catch(e){T(String(e.message||e))}finally{Xo(!1)}}},qn=(0,t.useCallback)(()=>{Nr(e=>{let r=!e;return fetch(`${A}/ui-settings`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({sidebarCollapsed:r})}).catch(()=>{}),r})},[]),T=(0,t.useCallback)(e=>{Gr(e),window.clearTimeout(An.current),An.current=window.setTimeout(()=>Gr(""),2600)},[]);(0,t.useEffect)(()=>{if(ae!=="listening"&&ae!=="asking")return;Tr(Date.now());let e=window.setInterval(()=>Tr(Date.now()),1e3);return()=>window.clearInterval(e)},[ae]),(0,t.useEffect)(()=>{if(ae!=="listening")return;let e=window.setInterval(()=>Dr(sa.current),200);return()=>window.clearInterval(e)},[ae]),(0,t.useEffect)(()=>{if(ae!=="listening"||It)return;let e=window.setInterval(()=>{let r=Date.now()-(La.current||0);r>6e3&&At.current.length===0?Lt("\u6CA1\u6536\u5230\u58F0\u97F3\u3002\u8BF7\u786E\u8BA4\u6B63\u5728\u64AD\u653E\u58F0\u97F3\uFF0C\u5E76\u5DF2\u628A\u7CFB\u7EDF\u97F3\u9891\u9001\u5230\u6240\u9009\u8F93\u5165\u8BBE\u5907\uFF08\u5982 VB-Cable\u3001\u7ACB\u4F53\u58F0\u6DF7\u97F3\u6216 BlackHole\uFF09"):r<1500&&Lt("")},1200);return()=>window.clearInterval(e)},[ae,It]);let Io=(0,t.useCallback)(e=>{let r=xe.current;r&&fetch(`${A}/live/window`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"update",session:r,payload:e})}).catch(()=>{})},[]),Wn=(0,t.useCallback)(async()=>{let e=xe.current;if(!(!e||na.current===e)){na.current=e;try{for(;xe.current===e&&tr.current.length;){let r=tr.current.shift();try{let s=await fetch(`${A}/live/segment?session=${encodeURIComponent(e)}&start=${r.start}&end=${r.end}`,{method:"POST",headers:{"content-type":"audio/wav"},body:r.wav}),p=await s.json().catch(()=>({}));if(xe.current!==e)return;if(!s.ok)throw new Error(p.error||s.statusText);if(p.lines?.length){let C=p.lines.filter(de=>de.id>Eo.current);At.current=[...At.current,...C],Eo.current=At.current.at(-1)?.id||0,Mo(At.current);let L=At.current,h=L[L.length-1],_=L[L.length-2];Io({text:h?.text||"",translation:h?.translations?.zh||h?.translations?.en||"",previous:_?.text||"",previousTranslation:_?.translations?.zh||_?.translations?.en||"",status:"listening",hint:""})}ao(p.lastError||"")}catch(s){xe.current===e&&ao(s.message||String(s))}}}finally{na.current===e&&(na.current="")}}},[Io]),Ol=(0,t.useCallback)(e=>{Number.isFinite(Number(e.opacity))&&N(Number(e.opacity)),Number.isFinite(Number(e.fontSize))&&ft(Number(e.fontSize)),Number.isFinite(Number(e.width))&&Lr(Number(e.width)),Io(e),window.clearTimeout(On.current),On.current=window.setTimeout(()=>{oe(`${A}/live/settings`,"PUT",e).catch(()=>{})},600)},[Io]),Aa=(0,t.useCallback)(()=>{xe.current="",ho.current?.abort(),ho.current=null,tr.current=[];let e=Do.current;Do.current=null,e?.stop().catch(()=>{})},[]);(0,t.useEffect)(()=>Aa,[Aa]);let io=(0,t.useCallback)(()=>{Aa(),Eo.current=0,At.current=[],sa.current=0,Dr(0),no(!1),Pr(!1),l(!1),it("idle"),Mo([]),oo(""),ao(""),Lt(""),Sr(""),Qo(0)},[Aa]),Oa=(0,t.useCallback)((e,r)=>{let s=Hs(e,r);return s?(xe.current=s.id,At.current=s.lines,Eo.current=s.lastLineId,Br.current=s.saveOnStop,Mo(s.lines),Pr(s.tap),no(s.native),l(!1),Qo(s.startedAt||Date.now()),Ro(s.displayMode),Sr(s.tap?"\u7CFB\u7EDF\u97F3\u9891":""),Lt(s.tap?e.hint||"":"\u672C\u9875\u672A\u91C7\u96C6\u58F0\u97F3\u3002\u4FDD\u5B58\u6216\u653E\u5F03\u4F1A\u7ED3\u675F\u539F\u4F1A\u8BDD\uFF08\u5305\u62EC\u5176\u4ED6\u7A97\u53E3\uFF09\uFF1B\u70B9 \xD7 \u4EC5\u6536\u8D77\u3002"),it(s.status),!0):!1},[]),Ba=(0,t.useCallback)((e,r)=>{xe.current===e&&(ho.current?.abort(),Do.current=null,sa.current=0,Dr(0),Pr(!1),no(!1),l(!1),oo(""),ao(""),Lt(r),it("asking"))},[]),ia=(0,t.useCallback)(async e=>{let r=xe.current;if(r){it("saving");try{let s=await oe(`${A}/live/stop`,"POST",{session:r,save:!!e});if(xe.current!==r)return;io(),s.saved?(Po(),T("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u5728\u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u67E5\u770B")):T("\u5B9E\u65F6\u5B57\u5E55\u5DF2\u7ED3\u675F")}catch(s){if(xe.current!==r)return;no(!1),l(!1),ao(`\u7ED3\u675F\u5B9E\u65F6\u5B57\u5E55\u5931\u8D25\uFF1A${s.message||s}`),it(It?"listening":"asking")}}},[T,It,Po,io]),Kn=(0,t.useCallback)(async()=>{if(ae==="starting")return io();let e=xe.current;if(!e||ae!=="listening")return;it("saving");let r=Do.current;Do.current=null,r&&await r.stop().catch(()=>{});let s=Date.now()+5e3,p=()=>tr.current.length||na.current===e;for(;xe.current===e&&p()&&Date.now()<s;)await new Promise(C=>setTimeout(C,150));if(xe.current===e){if(It||To)return ia(Br.current);if(!At.current.length&&!p()){let C=await Le(`${A}/live/lines?since=0&session=${encodeURIComponent(e)}`).catch(()=>null);if(xe.current!==e)return;if(C?.alive===!1)return io();if(C?.session?.id===e&&C.count===0)return ia(Br.current);C?.session?.id===e&&C.lines?.length&&(At.current=C.lines,Eo.current=C.lines.at(-1).id,Mo(C.lines))}Lt(""),it("asking")}},[ia,ae,To,It,io]);(0,t.useEffect)(()=>{let e=xe.current;if(!e||ae!=="listening"&&ae!=="asking")return;let r=!1,s=window.setInterval(async()=>{try{let p=await Le(`${A}/live/lines?since=${Eo.current}&session=${encodeURIComponent(e)}`);if(r||xe.current!==e)return;if(p?.alive===!1||p?.session?.id&&p.session.id!==e){io(),Po();return}if(typeof p?.saveOnStop=="boolean"&&(Br.current=p.saveOnStop),It||ae==="asking"){let C=!1,L=[...At.current];if(Array.isArray(p?.lines)&&p.lines.length){for(let h of p.lines)L.some(_=>_.id===h.id)||L.push(h);C=!0}if(Array.isArray(p?.recent)&&p.recent.length)for(let h of p.recent){let _=L.findIndex(de=>de.id===h.id);_>=0&&h.translations&&JSON.stringify(L[_].translations)!==JSON.stringify(h.translations)&&(L[_]={...L[_],translations:h.translations},C=!0)}C&&(At.current=L,Mo(L),Eo.current=L[L.length-1]?.id||Eo.current)}if(It){if(p?.running===!1){Ba(e,p.lastError||"\u7CFB\u7EDF\u97F3\u9891\u91C7\u96C6\u5DF2\u4E2D\u65AD\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u97F3\u9891\u6743\u9650\u3002");return}oo(typeof p?.draft=="string"?p.draft:""),["original","bilingual","translation"].includes(p?.displayMode)&&Ro(p.displayMode),Number.isFinite(Number(p?.level))&&(sa.current=Number(p.level),Number(p.level)>.004&&(La.current=Date.now())),typeof p?.hint=="string"&&p.hint!==Er&&Lt(p.hint),p?.lastError&&ao(String(p.lastError))}}catch{}},It||To?500:2e3);return()=>{r=!0,window.clearInterval(s)}},[It,To,ae,Er,Ba,Po,io]);let bi=(0,t.useCallback)(e=>{["original","bilingual","translation"].includes(e)&&(Ro(e),Io({displayMode:e}),oe(`${A}/live/settings`,"PUT",{displayMode:e}).catch(()=>{}))},[Io]),Jn=(0,t.useCallback)(async(e={})=>{let r=xe.current,s=ho.current?.signal,p=Do.current;if(!r||e.tap?.supported===!1)return!1;try{let C=Number.isFinite(Number(e.opacity))?Number(e.opacity):.78,L=Number.isFinite(Number(e.fontSize))?Number(e.fontSize):18,h=Number.isFinite(Number(e.width))?Number(e.width):780,_=Number.isFinite(Number(e.height))&&Number(e.height)>=88?Number(e.height):0,de=["original","bilingual","translation"].includes(e.displayMode)?e.displayMode:"bilingual";N(C),ft(L),Lr(h),Ro(de);let D=await oe(`${A}/live/window`,"POST",{action:"open",session:r});if(s?.aborted||xe.current!==r||Do.current!==p)return!1;if(D?.ok)return no(!0),Io({text:"",status:"listening",hint:"\u542C\u7740\u5462\uFF0C\u64AD\u653E\u58F0\u97F3\u5C31\u4F1A\u51FA\u5B57\u5E55",opacity:C,fontSize:L,width:h,height:_,displayMode:de,saveOnStop:Br.current}),!0;no(!1),D?.error&&T(`\u72EC\u7ACB\u5B57\u5E55\u7A97\u6CA1\u6253\u5F00\uFF0C\u5B57\u5E55\u663E\u793A\u5728\u5361\u7247\u91CC\uFF1A${D.error}`)}catch{xe.current===r&&no(!1)}return!1},[T,Io]),wi=(0,t.useCallback)(async()=>{if(ae!=="idle"||xe.current||ho.current)return;let e=new AbortController;ho.current=e;let{signal:r}=e;ao(""),it("starting");try{let s=await Le(`${A}/live`);if(r.aborted)return;Br.current=s.saveOnStop!==!1;let p=["original","bilingual","translation"].includes(s.displayMode)?s.displayMode:"bilingual";Ro(p);let C={target:s.target||"zh",displayMode:p},L=await Us(s,{startTap:()=>(l(!0),oe(`${A}/live/tap`,"POST",{...C,chunkMs:200})),onFallback:ge=>{r.throwIfAborted(),l(!1),T(`\u7CFB\u7EDF\u97F3\u9891\u6CA1\u8D77\u6765\uFF0C\u6539\u7528\u6D4F\u89C8\u5668\u8F93\u5165\u8BBE\u5907\uFF1A${ge.message||ge}`)},startBrowser:()=>oe(`${A}/live/start`,"POST",C),closeEmpty:ge=>oe(`${A}/live/stop`,"POST",{session:ge,save:!1}),startCapture:ge=>_s({signal:r,deviceId:s.deviceId,onLevel:Oe=>{xe.current===ge&&(sa.current=Oe,Oe>.004&&(La.current=Date.now()))},onSegment:Oe=>{xe.current===ge&&(tr.current.length>8&&tr.current.shift(),tr.current.push(Oe),Wn())},onEnded:()=>Ba(ge,"\u97F3\u9891\u8BBE\u5907\u5DF2\u65AD\u5F00\uFF0C\u5DF2\u505C\u6B62\u91C7\u96C6\u3002\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u68C0\u67E5\u8F93\u5165\u8BBE\u5907\u3002")})});if(r.aborted){await L.capture?.stop();return}let{kind:h,session:_,capture:de}=L;if(h==="existing"){let ge=await Le(`${A}/live/lines?since=0&session=${encodeURIComponent(_.id)}`);if(r.aborted)return;if(!Oa(ge,_.id))throw new Error("\u8FD9\u6B21\u5B9E\u65F6\u5B57\u5E55\u5DF2\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5");return}xe.current=_.id,Do.current=de||null,Pr(h==="tap"),Sr(h==="tap"?"\u7CFB\u7EDF\u97F3\u9891":de.label||s.deviceLabel||"\u97F3\u9891\u8F93\u5165"),Qo(_.startedAt||Date.now()),it("listening"),La.current=Date.now(),!await Jn(s)&&xe.current===_.id&&l(!1)}catch(s){if(r.aborted)return;io();let p=s.message||String(s);T(`\u5B9E\u65F6\u5B57\u5E55\u6CA1\u8D77\u6765\uFF1A${p}`)}finally{ho.current===e&&(ho.current=null)}},[T,Ba,ae,Jn,Wn,io,Oa]),$e=(0,t.useCallback)(async()=>{let e=await Le(`${A}/episodes`);return d(e.items||[]),g(e.folders||[]),k(e.folderNames||{}),q(e.folderTags||[]),U(e.folderTagMap||{}),he(e.folderColors||{}),Me(e.progress||{}),ht(e.scan||{running:!1}),e},[]);(0,t.useEffect)(()=>{let e=!1;return(async()=>{try{let r=await Le(`${A}/health`).catch(()=>({}));r.mediaBase&&(so.current=r.mediaBase);let s=await Le(`${A}/state`);if(e)return;pt(s.settings),g(s.folders||[]),k(s.folderNames||{}),q(s.folderTags||[]),U(s.folderTagMap||{}),he(s.folderColors||{});let p=await Le(`${A}/live/lines?since=0`).catch(()=>null);!e&&!ho.current&&!xe.current&&Oa(p);let C=await $e();if(e)return;let L=s.settings?.lastEpisodeId,h=L?(C.items||[]).find(_=>_.id===L):null;if(h){Wo(h),Mt(h.duration||0);let _=C.progress?.[h.id]?.position||0;er.current=_>5?_:0,Qt(er.current);let de=ne.current;de&&(de.src=so.current?`${so.current}/episodes/${h.id}/audio`:`${A}/episodes/${h.id}/audio`,de.load(),de.playbackRate=s.settings?.rate||1,de.volume=s.settings?.volume??.9)}mr(!1),ci.current=!0}catch(r){e||(Ye(r.message),mr(!1))}})(),()=>{e=!0}},[$e,Oa]),(0,t.useEffect)(()=>{if(!Re.running)return;let e=setInterval(()=>{$e().catch(()=>{})},1500);return()=>clearInterval(e)},[Re.running,$e]),(0,t.useEffect)(()=>{let e=!1;if(Tt(null),fe(null),eo(""),Go(0),!te?.id)return xo("none"),()=>{e=!0};let r=te.id;return(async()=>{try{let s=await Le(`${A}/episodes/${r}/transcript`);if(e)return;if(xo(s.status),ta(s.status==="queued"||s.status==="running"?s:null),s.status==="done"&&s.transcript){if(Tt(s.transcript),Fn.current&&!Bn.current){let p=Object.keys(s.transcript.providers||{}).filter(C=>C&&C!=="_provider")[0]||(s.transcript.lines?.some(C=>C.translations?.zh)?"zh":s.transcript.lines?.some(C=>C.translations?.en)?"en":"");p&&ie(p)}}else s.status==="queued"||s.status==="running"?(Go(s.elapsedMs||0),s.transcript&&Tt(s.transcript)):s.status==="error"&&eo(s.error||"\u8F6C\u5199\u5931\u8D25");fe(r)}catch(s){e||(eo(s.message),fe(r))}})(),()=>{e=!0}},[te?.id]),(0,t.useEffect)(()=>{Le(`${A}/translate/settings`).then(za).catch(()=>{})},[]),(0,t.useEffect)(()=>{let e=!1,r=te?.id;return!r||!je?(wt({status:"none"}),()=>{e=!0}):((async()=>{try{let s=await Le(`${A}/episodes/${r}/translate?target=${je}`);e||wt(s)}catch{e||wt({status:"none"})}})(),()=>{e=!0})},[te?.id,je]),(0,t.useEffect)(()=>{if(qe!=="queued"&&qe!=="running")return;let e=!1,r=setInterval(async()=>{let s=ue.current?.id;if(s)try{let p=await Le(`${A}/episodes/${s}/transcript`);if(e)return;xo(p.status),ta(p.status==="queued"||p.status==="running"?p:null),Go(p.elapsedMs||0),(p.status==="queued"||p.status==="running")&&p.transcript?Tt(p.transcript):p.status==="done"&&p.transcript?(Tt(p.transcript),$o(!0),$e().catch(()=>{}),T("\u8F6C\u5199\u5B8C\u6210")):p.status==="error"&&eo(p.error||"\u8F6C\u5199\u5931\u8D25")}catch{}},2e3);return()=>{e=!0,clearInterval(r)}},[qe,T]),(0,t.useEffect)(()=>{if(Dt.status!=="running"&&Dt.status!=="queued")return;let e=!1,r=async p=>{let C=await Le(`${A}/episodes/${p}/translate?target=${je}`);if(!e){wt(C),C.status==="done"&&($e().catch(()=>{}),T("\u7FFB\u8BD1\u5B8C\u6210"));try{let L=await Le(`${A}/episodes/${p}/transcript`);!e&&L.transcript&&Tt(L.transcript)}catch{}}},s=setInterval(()=>{let p=ue.current?.id;p&&r(p).catch(()=>{})},2e3);return()=>{e=!0,clearInterval(s)}},[Dt.status,je,T]);let or=(0,t.useMemo)(()=>Pt.filter(e=>e.status==="queued"||e.status==="running"),[Pt]),Xn=(0,t.useMemo)(()=>Pt.filter(e=>e.status==="running").length,[Pt]),Gn=(0,t.useMemo)(()=>Pt.filter(e=>e.status==="queued").length,[Pt]),Yn=(0,t.useMemo)(()=>{let e=r=>r==="running"?0:r==="queued"?1:2;return[...Pt].sort((r,s)=>{let p=e(r.status),C=e(s.status);if(p!==C)return p-C;if(p<=1){let L=(r.queuedAt||r.startedAt||0)-(s.queuedAt||s.startedAt||0);return L!==0?L:String(r.key||"").localeCompare(String(s.key||""))}return(s.updatedAt||0)-(r.updatedAt||0)})},[Pt]),Zn=or.length>0,Qn=(0,t.useCallback)(async()=>{let e=await Le(`${A}/jobs`);return Co(e.items||[]),e.items||[]},[]);(0,t.useEffect)(()=>{let e=!1,r=async()=>{try{let p=await Le(`${A}/jobs`);e||Co(p.items||[])}catch{}};r();let s=setInterval(r,fo||Zn?2500:2e4);return()=>{e=!0,clearInterval(s)}},[fo,Zn]),(0,t.useEffect)(()=>{let e=new Set(Pt.filter(s=>(s.type==="transcribe"||s.type==="translate")&&s.status==="done").map(s=>`${s.key}:${s.finishedAt||""}`));if(I.current===null){I.current=e;return}let r=!1;for(let s of e)if(!I.current.has(s)){r=!0;break}I.current=e,r&&$e().catch(()=>{})},[Pt,$e]);let rr=(0,t.useCallback)((e,r,s,p=!1)=>{if(!e)return;let C=Date.now();!p&&C-In.current<4e3||(In.current=C,oe(`${A}/progress/${e}`,"PUT",{position:r,duration:s}).catch(()=>{}),Me(L=>({...L,[e]:{position:r,duration:s,updatedAt:C}})))},[]),Ao=(0,t.useCallback)(e=>{pt(r=>({...r,...e})),oe(`${A}/settings`,"PATCH",e).catch(()=>{})},[]);(0,t.useEffect)(()=>{if(!jt||!te||Yr!==te.id||st?.realtime===!1||st?.provider==="local"||qe==="done"||qe==="queued"||qe==="running"||me&&!me.partial)return;let e=te.id;Zr.current.has(e)||(Zr.current.add(e),oe(`${A}/episodes/${e}/transcribe`,"POST",{realtime:!0}).then(r=>{r?.status==="queued"&&xo("queued")}).catch(()=>{}))},[jt,te,Yr,me,qe,st]);let la=(0,t.useCallback)(async()=>{let e=ue.current;if(!e)return;eo(""),$o(!0);let r=Ar.current,s=!!r&&!r.partial;if(s){let p=Array.isArray(r.lines)?r.lines.length:0,C=(st?.provider||"api")==="api",L=[`\u91CD\u65B0\u8F6C\u5199\u8FD9\u4E00\u96C6\uFF1F\u73B0\u6709\u5B57\u5E55\uFF08${p} \u884C\uFF09\u4F1A\u88AB\u8986\u76D6\u3002`,"",C?"\u8D70\u4E91\u7AEF\u8F6C\u5199\uFF0C\u4F1A\u91CD\u65B0\u8BA1\u8D39\u4E00\u6B21\u3002":"\u8D70\u672C\u5730\u6A21\u578B\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u82B1\u94B1\uFF0C\u4F46\u4F1A\u5360 CPU/GPU\u3002"].join(`
`);if(!await lt({title:"\u91CD\u65B0\u8F6C\u5199",message:L,confirmLabel:"\u91CD\u65B0\u8F6C\u5199"}))return}try{let p=await oe(`${A}/episodes/${e.id}/transcribe`,"POST",s?{force:!0}:{});xo(p.status||"queued"),s&&T("\u91CD\u65B0\u8F6C\u5199\u5DF2\u5F00\u59CB")}catch(p){eo(p.message)}},[T,st]),xi=(0,t.useCallback)(()=>{if(rt){to(e=>!e);return}if(No){$o(!1);return}if(me||qe==="queued"||qe==="running"){$o(!0);return}la()},[rt,No,me,qe,la]),nn=(0,t.useCallback)(async()=>{if(ue.current)try{await oe(`${A}/episodes/${ue.current.id}/transcribe/cancel`,"POST",{}),T("\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026")}catch(e){eo(e.message)}},[T]),sn=(0,t.useCallback)(async(e,r)=>{try{if(r==="cancel")if(e.type==="translate")(await oe(`${A}/episodes/${e.episodeId}/translate/cancel`,"POST",{target:e.target||"zh"}))?.status==="none"?T("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):T("\u5DF2\u53D6\u6D88\u7FFB\u8BD1");else{let p=await oe(`${A}/episodes/${e.episodeId}/transcribe/cancel`,"POST",{});p?.status==="none"?T("\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u4E0D\u5728\u961F\u5217\u91CC\u4E86"):T(p?.status==="cancelling"?"\u6B63\u5728\u53D6\u6D88\u8F6C\u5199\u2026":"\u5DF2\u53D6\u6D88\u8F6C\u5199")}else r==="retry"?e.type==="translate"?await oe(`${A}/episodes/${e.episodeId}/translate`,"POST",{target:e.target||"zh"}):await oe(`${A}/episodes/${e.episodeId}/transcribe`,"POST",{resume:!0,...typeof e.translate=="boolean"?{translate:e.translate}:{},...e.translateTarget?{target:e.translateTarget}:{}}):r==="clear"&&await oe(`${A}/jobs`,"DELETE",{key:e.key})}catch(p){T(`\u64CD\u4F5C\u5931\u8D25\uFF1A${p.message}`)}let s=await Le(`${A}/jobs`).catch(()=>({items:[]}));Co(s.items||[])},[T]),Ht=(0,t.useCallback)(async(e,{force:r=!1,translate:s,target:p="",openJobs:C=!1}={})=>{let L=[...new Set(e)];if(!L.length)return null;try{let h={ids:L,...r?{force:!0}:{},...typeof s=="boolean"?{translate:s}:{},...p?{target:p}:{}},_=await oe(`${A}/transcribe/batch`,"POST",h);if(await Qn().catch(()=>{}),_.queued>0&&C&&_t(!0),_.queued===0&&_.errors?.length){let de=_.errors[0]?.error||"\u8F6C\u5199\u542F\u52A8\u5931\u8D25";Ye(de),T(de)}else T(`\u5DF2\u542F\u52A8 ${_.queued} \u96C6\u4EFB\u52A1${_.skipped?`\uFF0C\u8DF3\u8FC7 ${_.skipped} \u96C6`:""}${_.errors?.length?`\uFF0C\u5931\u8D25 ${_.errors.length} \u96C6`:""}`);return zo([]),oa(!1),_}catch(h){return T(h.message),null}},[T,Qn]),Rn=(0,t.useCallback)(e=>{zo(r=>r.includes(e)?r.filter(s=>s!==e):[...r,e])},[]),Oo=(0,t.useCallback)(async(e,r,s)=>{try{let p=await oe(`${A}${e}`,r,s||{});return p?.transcript&&Tt(p.transcript),p}catch(p){return T(p.message),null}},[T]),es=(0,t.useCallback)(e=>{vo(e.id),zr(e.text),Ma([])},[]),ts=(0,t.useCallback)(async e=>{if(!me)return;await Oo(`/episodes/${me.id}/transcript/lines/${e??So}`,"PUT",{text:Cr})&&(vo(null),T("\u8FD9\u4E00\u884C\u5DF2\u4FDD\u5B58"))},[me,So,Cr,Oo,T]),os=(0,t.useCallback)(async(e,r)=>{if(!me)return;await Oo(`/episodes/${me.id}/transcript/lines/${e??So}/split`,"POST",{offset:r})&&(vo(null),T("\u5DF2\u62C6\u6210\u4E24\u884C"))},[me,So,Oo,T]),rs=(0,t.useCallback)(async e=>{if(!me)return;await Oo(`/episodes/${me.id}/transcript/lines/${e}/merge`,"POST",{})&&T("\u5DF2\u4E0E\u4E0B\u4E00\u884C\u5408\u5E76")},[me,Oo,T]),as=(0,t.useCallback)(async()=>{if(!me)return;let e=await Oo(`/episodes/${me.id}/transcript/resegment`,"POST",{});e&&(e.cleared?(wt({status:"none",missing:e.after}),T(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C\uFF0C\u65E7\u8BD1\u6587\u5DF2\u5907\u4EFD\uFF0C\u9700\u8981\u91CD\u65B0\u7FFB\u8BD1`)):T(`\u65AD\u53E5\u5DF2\u6574\u7406\uFF1A${e.before} \u884C \u2192 ${e.after} \u884C`))},[me,Oo,T]),ns=(0,t.useCallback)(async()=>{if(me)try{let e=await Le(`${A}/episodes/${me.id}/transcript/validate`);Ma(e.issues||[]),T(e.ok?"\u5B57\u5E55\u6821\u9A8C\u901A\u8FC7":`\u53D1\u73B0 ${(e.issues||[]).length} \u4E2A\u95EE\u9898`)}catch(e){T(e.message)}},[me,T]),Fa=(0,t.useCallback)(async()=>{let e=ue.current?.id;if(!e)return;let r=await Le(`${A}/episodes/${e}/transcript`);r.transcript&&Tt(r.transcript)},[]),ja=(0,t.useCallback)(async(e=!1)=>{let r=ue.current?.id,s=je;if(!(!r||!s)&&!(!e&&(Dt.status==="running"||Dt.status==="queued"))){wt({status:"running"});try{let p=await oe(`${A}/episodes/${r}/translate`,"POST",{target:s,force:e});wt(p),p.skipped?T(p.reason||"\u8FD9\u4E00\u96C6\u4E0D\u9700\u8981\u7FFB\u8BD1"):p.status==="done"&&(await Fa(),T(e?"\u91CD\u65B0\u7FFB\u8BD1\u5B8C\u6210":"\u7FFB\u8BD1\u5B8C\u6210"))}catch(p){wt(C=>({...C,status:"error",error:p.message}))}}},[je,Dt.status,Fa,T]),ss=(0,t.useCallback)(()=>ja(!1),[ja]),is=(0,t.useCallback)(async()=>{await lt({title:"\u91CD\u65B0\u7FFB\u8BD1\u6574\u7BC7",message:`\u73B0\u6709\u7684 ${je==="en"?"English":"\u4E2D\u6587"} \u8BD1\u6587\u4F1A\u88AB\u5168\u90E8\u8986\u76D6\u91CD\u7FFB\u4E00\u904D\uFF0C\u6309\u6574\u7BC7\u8BA1\u8D39\u3002
\u53EA\u60F3\u6539\u67D0\u4E00\u884C\u7684\u8BDD\uFF0C\u70B9\u90A3\u4E00\u884C\u7684 \u270E\uFF0C\u91CC\u9762\u6709\u300C\u91CD\u7FFB\u300D\u3002`,confirmLabel:"\u8986\u76D6\u91CD\u7FFB"})&&ja(!0)},[ja,je]),ls=(0,t.useCallback)(async e=>{let r=ue.current?.id;if(!(!r||!je||!e?.id))try{await oe(`${A}/episodes/${r}/translate/line`,"POST",{lineId:e.id,target:je}),await Fa(),T("\u8FD9\u4E00\u884C\u5DF2\u91CD\u7FFB")}catch(s){T(s.message||"\u91CD\u7FFB\u5931\u8D25")}},[je,Fa,T]),ds=(0,t.useCallback)(e=>{let r=e||"";ie(r),Lo({translateTarget:r})},[Lo]),yi=async()=>{if(le?.eid)try{await fetch(`${A}/xyz/open-web`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:`https://www.xiaoyuzhoufm.com/episode/${le.eid}`})})}catch{T("\u65E0\u6CD5\u6253\u5F00\u6D4F\u89C8\u5668")}},ps=(0,t.useCallback)(e=>{let r=!e.favorite;d(s=>s.map(p=>p.id===e.id?{...p,favorite:r}:p)),oe(`${A}/episodes/${e.id}/favorite`,"PUT",{favorite:r}).catch(s=>T(s.message))},[T]),cs=async e=>{if(e.length&&await lt({title:"\u79FB\u9664\u5355\u96C6",message:`\u4ECE\u64AD\u653E\u5668\u79FB\u9664 ${e.length} \u96C6\uFF1F\u53EA\u5220\u7D22\u5F15\uFF0C\u4E0D\u4F1A\u52A8\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})){for(let r of e)try{await fetch(`${A}/episodes/${r}`,{method:"DELETE"})}catch{}d(r=>r.filter(s=>!e.includes(s.id))),zo([]),e.includes(rt)&&ut(null),T(`\u5DF2\u79FB\u9664 ${e.length} \u96C6\uFF0C\u6E90\u6587\u4EF6\u672A\u52A8`)}},Ot=(0,t.useMemo)(()=>{let e=[...n];return qo==="title"?e.sort((r,s)=>r.title.localeCompare(s.title,"zh-Hans-CN")):qo==="duration"?e.sort((r,s)=>(s.duration||0)-(r.duration||0)):e.sort((r,s)=>s.mtime-r.mtime),e},[n,qo]),Bo=K?Jr:"",_a=(0,t.useMemo)(()=>K?n.filter(e=>e.root===K):[],[n,K]),Fr=(0,t.useMemo)(()=>K?Zs(_a,Bo):[],[_a,K,Bo]),Pe=(0,t.useMemo)(()=>Ge&&F.find(e=>e.id===Ge)||null,[Ge,F]),Vt=(0,t.useMemo)(()=>Pe?u.filter(e=>Y[e]===Pe.id):[],[Pe,u,Y]),Ua=(0,t.useMemo)(()=>new Set(Vt),[Vt]),us=(0,t.useMemo)(()=>{let e=Pe?Vt:u,r=new Set(e.map(s=>Z[s]).filter(Boolean));return Kt.filter(s=>r.has(s.id))},[Pe,Vt,u,Z]),gs=(0,t.useMemo)(()=>Ge?en.filter(e=>e.id!=="workspace"):en,[Ge]),da=gs.some(e=>e.id===fr)?fr:"none",ki=(0,t.useCallback)(e=>{vr(e),Xr({});try{window.localStorage.setItem("podwave:groupBy",e)}catch{}},[]),yt=(0,t.useMemo)(()=>{let e=St.trim().toLowerCase(),r=Ot.filter(s=>{if(K&&s.root!==K)return!1;if(K){if((s.rel||"")!==Bo)return!1}else if(Ge&&(!s.root||!Ua.has(s.root)))return!1;if(e&&!`${s.title} ${s.artist} ${s.album}`.toLowerCase().includes(e))return!1;let C=G[s.id]?.position||0,L=s.duration||0,h=L?C/L:0;return Ue==="inprogress"?C>5&&h<.97:Ue==="finished"?h>=.97:Yt==="unheard"?C<=5:Yt==="transcribed"?!!s.hasTranscript:Yt==="translated"?!!s.hasTranslation:Yt==="favorites"?!!s.favorite:!0});return!K&&!Ge&&ct&&(r=ri(r,ct,F,Y)),!K&&Zt&&(r=oi(r,Zt,Z)),r},[Ot,St,Ue,Yt,G,K,Ge,Ua,Bo,ct,Zt,F,Y,Z]),fs=(0,t.useMemo)(()=>!K&&da!=="none"?ai(yt,{groupBy:da,folders:Pe?Vt:u,folderTags:F,folderTagMap:Y,folderColors:Z,folderNames:v,fallbackFolderLabel:dr}):[],[K,da,yt,Pe,Vt,u,F,Y,Z,v]),ar=(0,t.useMemo)(()=>yt.filter(e=>!e.hasTranscript||e.partialTranscript),[yt]),ln=(0,t.useMemo)(()=>n.filter(e=>{let r=G[e.id];return!r||!r.position||r.position<5?!1:e.duration?r.position/e.duration<.97:!0}).sort((e,r)=>(G[r.id]?.updatedAt||0)-(G[e.id]?.updatedAt||0)),[n,G]),vs=(0,t.useMemo)(()=>ln.slice(0,4),[ln]),Ni=(0,t.useMemo)(()=>n.reduce((e,r)=>e+(r.duration||0),0),[n]),$i=Math.round(Ni/3600*10)/10,nr=(0,t.useCallback)(e=>e&&v[e]||dr(e),[v]),jr=(0,t.useMemo)(()=>K?Qs(nr(K),Bo):[],[K,nr,Bo]),Fo=K?jr.length>1?jr[jr.length-1].label:nr(K):Pe?Pe.name:Ue==="inprogress"?"\u7EE7\u7EED\u6536\u542C":Ue==="finished"?"\u5DF2\u64AD\u5B8C":Ue==="xyz"?"\u5C0F\u5B87\u5B99":Ue==="live"?"\u5B9E\u65F6\u8BB0\u5F55":"\u5168\u90E8\u5355\u96C6",_r=(0,t.useMemo)(()=>new Set(or.filter(e=>e.type==="transcribe").map(e=>e.episodeId)),[or]),Ce=(0,t.useMemo)(()=>K?Rs(_a,Bo):Pe?n.filter(e=>e.root&&Ua.has(e.root)):[],[K,_a,Bo,Pe,n,Ua]),lo=(0,t.useMemo)(()=>Ce.filter(e=>_r.has(e.id)),[Ce,_r]),kt=(0,t.useMemo)(()=>Ce.filter(e=>(!e.hasTranscript||e.partialTranscript)&&!_r.has(e.id)),[Ce,_r]),bo=je==="en"||xr?.target==="en"?"en":"zh",sr=bo==="en"?"\u82F1\u6587":"\u4E2D\u6587",ms=(0,t.useMemo)(()=>new Set(or.filter(e=>e.type==="translate"&&(e.target||"zh")===bo).map(e=>e.episodeId)),[or,bo]),Nt=(0,t.useMemo)(()=>Ce.filter(e=>_r.has(e.id)||ms.has(e.id)?!1:!e.hasTranscript||e.partialTranscript?!0:!(e.translations||[]).includes(bo)),[Ce,_r,ms,bo]),le=rt?n.find(e=>e.id===rt)||(te?.id===rt?te:null):null,Ci=Ko?"\u6B63\u5728\u8BFB\u53D6\u5A92\u4F53\u5E93\u2026":Ue==="live"?`${kr.length} \u6761\u5DF2\u4FDD\u5B58\u7684\u5B9E\u65F6\u5B57\u5E55`:Re.running?"\u6B63\u5728\u626B\u63CF\u6587\u4EF6\u5939\u2026":K?`${yt.length} \u96C6${Fr.length?` \xB7 ${Fr.length} \u4E2A\u5B50\u6587\u4EF6\u5939`:""} \xB7 \u53EA\u770B\u8FD9\u4E00\u5C42`:Pe?`${yt.length} \u96C6 \xB7 ${Vt.length} \u4E2A\u6587\u4EF6\u5939 \xB7 \u903B\u8F91\u5DE5\u4F5C\u533A\uFF08\u4E0D\u6539\u53D8\u672C\u5730\u8DEF\u5F84\uFF09`:`${yt.length} \u96C6 \xB7 \u5171 ${$i} \u5C0F\u65F6 \xB7 ${u.length} \u4E2A\u6587\u4EF6\u5939`,Bl=(0,t.useMemo)(()=>te?Ot.findIndex(e=>e.id===te.id):-1,[Ot,te]),Ur=(0,t.useCallback)(()=>{let e=ne.current;if(e){if(!ue.current){let r=yt[0]||Ot[0];r&&ir(r,!0);return}e.paused?e.play().catch(()=>{}):e.pause()}},[yt,Ot]),ir=(0,t.useCallback)((e,r=!0,s)=>{let p=ne.current;if(!p||!e)return;if(ue.current&&ue.current.id===e.id){r&&Ur();return}ue.current&&!p.ended&&p.currentTime>1&&rr(ue.current.id,p.currentTime,p.duration||Ut.current,!0),ue.current=e,Wo(e),ut(L=>L&&e.id),Mt(e.duration||0);let C=Vs(G[e.id]?.position,e.duration,s);er.current=C,Qt(C),e.source==="xyz"?p.src=so.current?`${so.current}/xyz/${e.id.slice(3)}/audio`:`${A}/episodes/${e.id}/audio`:p.src=so.current?`${so.current}/episodes/${e.id}/audio`:`${A}/episodes/${e.id}/audio`,p.load(),p.playbackRate=Or.current.rate||1,p.volume=Or.current.volume??.9,r&&p.play().catch(()=>{}),Ao({lastEpisodeId:e.id})},[G,rr,Ao,Ur]),zi=(0,t.useCallback)(async e=>{let r=e.public?`${A}/xyz/public/play`:`${A}/xyz/episodes/${encodeURIComponent(e.eid)}/play`,s=e.public?{pid:e.pid,eid:e.eid}:{},p=await fetch(r,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s)}),C=await p.json().catch(()=>({}));if(!p.ok)throw new Error(C.error||"\u6253\u5F00\u5355\u96C6\u5931\u8D25");await $e(),ir(C.item,!0)},[$e,ir]);(0,t.useEffect)(()=>{let e=St.trim();if(e.length<2){Jt([]);return}let r=window.setTimeout(()=>{Le(`${A}/search?q=${encodeURIComponent(e)}`).then(s=>Jt(Array.isArray(s.items)?s.items:[])).catch(()=>Jt([]))},250);return()=>window.clearTimeout(r)},[St]);let pa=(0,t.useCallback)((e,r=!0,s)=>{e&&(ir(e,r,s),ut(e.id))},[ir]),qt=(0,t.useCallback)(e=>{let r=ne.current;if(!r||!ue.current)return;let s=Number(e);if(!Number.isFinite(s))return;let p=Number(Ut.current)||0,C=Number.isFinite(r.duration)&&r.duration>0?r.duration:p,L=Math.max(0,C>0?Math.min(s,C):s);if(r.readyState===0){er.current=L,Qt(L);return}try{r.currentTime=L}catch{er.current=L,Qt(L);return}Qt(L),rr(ue.current.id,L,C||p,!0)},[rr]),Si=(0,t.useCallback)(e=>{let r=n.find(s=>s.id===e.episodeId);if(r){if(ue.current?.id===e.episodeId){qt(e.start),ut(r.id);return}pa(r,!1,e.start)}},[n,pa,qt]),hs=(0,t.useCallback)(e=>{let r=Ir.current;if(!r)return null;let s=r.getBoundingClientRect();return s.width?Math.min(1,Math.max(0,(e.clientX-s.left)/s.width)):null},[]),Ha=(0,t.useCallback)(e=>{let r=hs(e),s=Number.isFinite(Ut.current)&&Ut.current>0?Ut.current:Number.isFinite(ne.current?.duration)?ne.current.duration:0;r==null||!s||qt(r*s)},[hs,qt]),Mi=(0,t.useCallback)(e=>{e.preventDefault(),an.current=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}Ha(e)},[Ha]),Ti=(0,t.useCallback)(e=>{an.current&&Ha(e)},[Ha]),bs=(0,t.useCallback)(e=>{an.current=!1;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}},[]),Di=(0,t.useCallback)(e=>{let r=ne.current;if(!r)return;let s=e.shiftKey?30:5;e.key==="ArrowLeft"&&(e.preventDefault(),qt((r.currentTime||0)-s)),e.key==="ArrowRight"&&(e.preventDefault(),qt((r.currentTime||0)+s)),e.key==="Home"&&(e.preventDefault(),qt(0)),e.key==="End"&&(e.preventDefault(),qt(Number.isFinite(r.duration)?r.duration:0))},[qt]),ca=(0,t.useCallback)(e=>{let r=ne.current;if(!r||!ue.current)return;let s=Math.max(0,Math.min((r.currentTime||0)+e,(r.duration||Ut.current||0)-1));r.currentTime=s,Qt(s)},[]),dn=(0,t.useCallback)(e=>{if(!Ot.length)return;let s=((ue.current?Ot.findIndex(p=>p.id===ue.current.id):-1)+e+Ot.length)%Ot.length;ir(Ot[s],!0)},[Ot,ir]),Ei=(0,t.useCallback)(e=>{let r=ne.current;r&&(r.playbackRate=e),Ao({rate:e}),j(!1)},[Ao]);(0,t.useEffect)(()=>{if(!Ae)return;let e=r=>{r.type==="keydown"&&r.key!=="Escape"||r.type==="pointerdown"&&r.target.closest?.(".rate-wrap")||j(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Ae]),(0,t.useEffect)(()=>{if(!X)return;let e=()=>{let s=Math.max(0,Math.round((X-Date.now())/1e3));if(_o(s),s<=0){let p=ne.current;p&&!p.paused&&p.pause(),zt(0),b(0),T("\u7761\u7720\u5B9A\u65F6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C")}};e();let r=window.setInterval(e,1e3);return()=>window.clearInterval(r)},[X,T]),(0,t.useEffect)(()=>{if(!Uo)return;let e=r=>{r.type==="keydown"&&r.key!=="Escape"||r.type==="pointerdown"&&r.target.closest?.(".sleep-wrap")||Ho(!1)};return document.addEventListener("pointerdown",e),document.addEventListener("keydown",e),()=>{document.removeEventListener("pointerdown",e),document.removeEventListener("keydown",e)}},[Uo]);let pn=(0,t.useCallback)(e=>{if(Ho(!1),e==="off"){zt(0),b(0),_o(0);return}if(e==="end"){zt(0),b(-1),_o(0),T("\u672C\u96C6\u64AD\u5B8C\u81EA\u52A8\u6682\u505C");return}b(e),zt(Date.now()+e*6e4),T(`\u5C06\u5728 ${e} \u5206\u949F\u540E\u6682\u505C`)},[T]),Va=(0,t.useCallback)(e=>{let r=Math.max(0,Math.min(1,e)),s=ne.current;s&&(s.volume=r),Ao({volume:r})},[Ao]),Pi=(0,t.useCallback)(()=>{let e=ne.current,r=Or.current.volume>0?0:.9;e&&(e.volume=r),Ao({volume:r})},[Ao]),Li=()=>{let e=ne.current;if(!e||!ue.current)return;let r=performance.now();r-(Ln.current||0)<400||(Ln.current=r,Qt(e.currentTime),rr(ue.current.id,e.currentTime,e.duration||Ut.current))},Ii=()=>{let e=ne.current,r=ue.current;if(!e||!r)return;let s=Number.isFinite(e.duration)?e.duration:r.duration||0;Mt(s);let p=er.current;er.current=0,p>0&&p<s&&(e.currentTime=p,Qt(p))},Ai=()=>{let e=ne.current;if(ue.current&&rr(ue.current.id,e?.duration||Ut.current||0,e?.duration||Ut.current||0,!0),Ve===-1){b(0),zt(0),_o(0),T("\u672C\u96C6\u7ED3\u675F\uFF0C\u5DF2\u6682\u505C");return}dn(1)},ws=(0,t.useMemo)(()=>{let e=new Map;for(let r of n)r?.root&&e.set(r.root,(e.get(r.root)||0)+1);return e},[n]),Oi=async()=>{await oe(`${A}/scan`,"POST",{}),await $e(),T("\u6B63\u5728\u91CD\u65B0\u626B\u63CF\u5A92\u4F53\u5E93")},Bi=async e=>{await oe(`${A}/folders`,"POST",{path:e}),await $e(),T("\u5DF2\u6DFB\u52A0\u6587\u4EF6\u5939\uFF0C\u6B63\u5728\u626B\u63CF")},Fi=async()=>{let e=await fetch(`${A}/pick-folder`,{method:"POST",headers:{"content-type":"application/json"},body:"{}"}),r=await e.json().catch(()=>({}));if(!e.ok)throw new Error(r.error||"\u6253\u5F00\u7CFB\u7EDF\u9009\u62E9\u5668\u5931\u8D25");return r},ji=e=>{if(ee.current)return;let r=[...e.dataTransfer?.types||[]];r.includes(cr)||!r.includes("Files")||(e.preventDefault(),Yo||Zo(!0))},_i=e=>{e.currentTarget.contains(e.relatedTarget)||Zo(!1)},xs=async e=>{let r=Gs(e);if(r.length){try{let Oe=await oe(`${A}/import/paths`,"POST",{paths:r});await $e(),T(Ys(Oe))}catch(Oe){Ye(Oe.message)}return}let s=[...e?.files||[]],p=s.filter(Oe=>Oe.size>0);if(!p.length){T("\u6CA1\u6709\u53EF\u4E0A\u4F20\u7684\u6587\u4EF6\u3002\u5982\u679C\u662F\u6587\u4EF6\u5939\uFF0C\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D");return}let C=`drop-${Date.now()}`,L="",h=0,_="";for(let Oe of p)try{let Hr=await fetch(`${A}/import/upload?name=${encodeURIComponent(Oe.name)}&batch=${C}`,{method:"POST",body:Oe}),mn=await Hr.json().catch(()=>({}));if(!Hr.ok||!mn?.folder)throw new Error(mn?.error||"\u4E0A\u4F20\u5931\u8D25");L=mn.folder,h+=1}catch(Hr){_||=Hr.message||"\u4E0A\u4F20\u5931\u8D25"}let de=s.length-h,D=_&&de>1?`\u9996\u4E2A\u9519\u8BEF\uFF1A${_}`:_||"\u7A7A\u6587\u4EF6\u6216\u6587\u4EF6\u5939",ge=de?`\uFF1B\u8DF3\u8FC7 ${de} \u9879\uFF08${D}\uFF09`:"";if(!h){Ye(`\u5BFC\u5165\u5931\u8D25${ge}`);return}try{await oe(`${A}/folders`,"POST",{path:L})}catch(Oe){Ye(`\u5DF2\u4E0A\u4F20 ${h} \u4E2A\u97F3\u9891\uFF0C\u4F46\u6DFB\u52A0\u5230\u5A92\u4F53\u5E93\u5931\u8D25\uFF1A${Oe.message}${ge}`);return}try{await $e(),T(`\u5DF2\u5BFC\u5165 ${h} \u4E2A\u97F3\u9891${ge}`)}catch(Oe){Ye(`\u5DF2\u6DFB\u52A0\u6587\u4EF6\u5939\uFF0C\u4F46\u5237\u65B0\u5A92\u4F53\u5E93\u5931\u8D25\uFF1A${Oe.message}${ge}`)}},Ui=async e=>{if(e.preventDefault(),Zo(!1),ee.current)return;let r=[...e.dataTransfer?.types||[]];r.includes(cr)||!r.includes("Files")||await xs(e.dataTransfer)},Hi=(0,t.useCallback)(e=>{w.current=!1,x(e),M(v[e]||dr(e))},[v]),cn=(0,t.useCallback)(()=>{w.current=!0,x(""),M("")},[]),un=(0,t.useCallback)(async(e,r)=>{if(w.current)return;w.current=!0,x(""),M("");let s=String(r||"").trim().slice(0,80),p=v[e]||"",C=dr(e);if(!p&&s===C||p&&s===p||!p&&!s)return;let L=s===C?"":s;try{let h=await oe(`${A}/folders`,"PATCH",{path:e,name:L});k(h.folderNames||{}),T(L?`\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${L}\u300D`:"\u5DF2\u6062\u590D\u9ED8\u8BA4\u6587\u4EF6\u5939\u540D\u79F0")}catch(h){Ye(h.message)}},[v,T]),ys=async(e,r={})=>{if(!(!r?.skipConfirm&&!await lt({title:"\u79FB\u9664\u6587\u4EF6\u5939",message:`\u4ECE\u5A92\u4F53\u5E93\u79FB\u9664\u8FD9\u4E2A\u6587\u4EF6\u5939\uFF1F
${e}

\u4E0D\u4F1A\u5220\u9664\u4F60\u7684\u6587\u4EF6\u3002`,confirmLabel:"\u79FB\u9664"})))try{let s=await oe(`${A}/folders`,"DELETE",{path:e});co(p=>p===e?"":p),ve(p=>p===e?"":p),f===e&&cn(),s?.folderNames&&k(s.folderNames),s?.folderTags&&q(s.folderTags),s?.folderTagMap&&U(s.folderTagMap),s?.folderColors&&he(s.folderColors),await $e(),T("\u5DF2\u79FB\u9664\u6587\u4EF6\u5939")}catch(s){Ye(s.message)}};(0,t.useEffect)(()=>{if(!Ie)return;let e=s=>{s.target?.closest?.(".folder-meta-popover, .slot-bar, .folder-tag-btn")||ve("")},r=s=>{s.key==="Escape"&&ve("")};return window.addEventListener("pointerdown",e),window.addEventListener("keydown",r),()=>{window.removeEventListener("pointerdown",e),window.removeEventListener("keydown",r)}},[Ie]);let ua=(0,t.useMemo)(()=>ei(u,F,Y),[u,F,Y]),ks=(0,t.useCallback)(async(e,r)=>{he(s=>{let p={...s};return r?p[e]=r:delete p[e],p});try{let s=await oe(`${A}/folders`,"PATCH",{path:e,color:r});s?.folderColors&&he(s.folderColors)}catch(s){await $e().catch(()=>{}),Ye(s.message)}},[$e]),qa=(0,t.useCallback)(async(e,r)=>{U(s=>{let p={...s};return r?p[e]=r:delete p[e],p}),r&&W(s=>s[r]?{...s,[r]:!1}:s);try{let s=await oe(`${A}/folders`,"PATCH",{path:e,tagId:r});s?.folderTagMap&&U(s.folderTagMap)}catch(s){await $e().catch(()=>{}),Ye(s.message)}},[$e]),Vi=(0,t.useCallback)(async e=>{e?.preventDefault?.();let r=Be.trim().slice(0,40);if(!r){T("\u8BF7\u8F93\u5165\u5DE5\u4F5C\u533A\u540D\u79F0");return}try{let s=await oe(`${A}/folder-tags`,"POST",{name:r,color:re});q(s.folderTags||[]),U(s.folderTagMap||{}),Ke(""),ye(!1);let p=Kt.findIndex(L=>L.id===re);ke(Kt[(p+1)%Kt.length].id);let C=P;H(""),C&&s.tag?.id?(await qa(C,s.tag.id),T(`\u5DF2\u521B\u5EFA\u5DE5\u4F5C\u533A\u300C${r}\u300D\u5E76\u5F52\u5165\u6587\u4EF6\u5939`)):T(`\u5DF2\u521B\u5EFA\u5DE5\u4F5C\u533A\u300C${r}\u300D`)}catch(s){Ye(s.message)}},[Be,re,P,qa,T]),qi=(0,t.useCallback)(e=>{Je.current=!1,Se(e.id),De(e.name),Fe("")},[]),Wa=(0,t.useCallback)(()=>{Je.current=!0,Se(""),De("")},[]),gn=(0,t.useCallback)(async(e,r)=>{if(Je.current)return;Je.current=!0,Se(""),De("");let s=String(r||"").trim().slice(0,40);if(!(!s||s===e.name))try{let p=await oe(`${A}/folder-tags/${encodeURIComponent(e.id)}`,"PATCH",{name:s});q(p.folderTags||[]),U(p.folderTagMap||{}),T(`\u5DE5\u4F5C\u533A\u5DF2\u91CD\u547D\u540D\u4E3A\u300C${s}\u300D`)}catch(p){Ye(p.message)}},[T]),Wi=(0,t.useCallback)(async(e,r)=>{Fe(""),q(s=>s.map(p=>p.id===e?{...p,color:r}:p));try{let s=await oe(`${A}/folder-tags/${encodeURIComponent(e)}`,"PATCH",{color:r});q(s.folderTags||[])}catch(s){await $e().catch(()=>{}),Ye(s.message)}},[$e]),Ki=(0,t.useCallback)(async(e,r)=>{if(!(r>0&&!await lt({title:"\u5220\u9664\u5DE5\u4F5C\u533A",message:`\u5220\u9664\u5DE5\u4F5C\u533A\u300C${e.name}\u300D\uFF1F
\u91CC\u9762\u7684 ${r} \u4E2A\u6587\u4EF6\u5939\u4F1A\u56DE\u5230\u300C\u672A\u5F52\u7C7B\u300D\uFF0C\u672C\u5730\u6587\u4EF6\u4E0D\u4F1A\u88AB\u79FB\u52A8\u6216\u5220\u9664\u3002`,confirmLabel:"\u5220\u9664\u5DE5\u4F5C\u533A",danger:!0})))try{let s=await oe(`${A}/folder-tags/${encodeURIComponent(e.id)}`,"DELETE");q(s.folderTags||[]),U(s.folderTagMap||{}),Ze===e.id&&Fe(""),se===e.id&&Wa(),ct===e.id&&Te(""),Ge===e.id&&Xt(""),T(`\u5DF2\u5220\u9664\u5DE5\u4F5C\u533A\u300C${e.name}\u300D`)}catch(s){Ye(s.message)}},[Ze,se,ct,Ge,Wa,T]),lr=(0,t.useCallback)(e=>{y(r=>r===e||r&&e&&r.type===e.type&&r.folder===e.folder&&r.position===e.position&&r.tagId===e.tagId?r:e)},[]),fn=(0,t.useCallback)(()=>{ee.current="",Qe(""),y(null)},[]),Ns=(0,t.useCallback)(async e=>{let r=ti(u,Y,e);if(r.changed){g(r.folders),U(r.folderTagMap),r.tagId&&W(s=>s[r.tagId]?{...s,[r.tagId]:!1}:s);try{let s=await oe(`${A}/folders/order`,"PUT",{folders:r.folders,move:{path:e.folder,tagId:r.tagId}});Array.isArray(s.folders)&&g(s.folders),s.folderTagMap&&U(s.folderTagMap),Array.isArray(s.folderTags)&&q(s.folderTags),s.folderColors&&he(s.folderColors)}catch(s){await $e().catch(()=>{}),Ye(s.message)}}},[u,Y,$e]),Ka=(e,r)=>{ee.current&&(e.preventDefault(),e.stopPropagation(),e.dataTransfer.dropEffect="move",lr(r))},Ja=(e,r)=>{if(!ee.current&&![...e.dataTransfer?.types||[]].includes(cr))return;e.preventDefault(),e.stopPropagation();let s=ee.current||e.dataTransfer.getData(cr);fn(),s&&Ns({folder:s,targetTagId:r})},vn=e=>{let r=ws.get(e)||0,s=f===e,p=Ie===e,C=Z[e]||"",L=Y[e]||"",h=nr(e),_=be?.type==="folder"&&be.folder===e,de=()=>{ut(null),gr("all"),wo("all"),Te(""),Ft(""),Xt(""),Vo(""),Gt(""),co(D=>D===e?"":e)};return t.default.createElement("li",{key:e,title:e,draggable:!s&&!p,className:[K===e?"is-active":"",s?"is-editing":"",p?"is-menu-open":"",Bt===e?"is-dragging":"",_?`is-drop-${be.position}`:""].filter(Boolean).join(" "),role:"button",tabIndex:0,onDragStart:D=>{if(s||p){D.preventDefault();return}ee.current=e,Qe(e),D.dataTransfer.effectAllowed="move",D.dataTransfer.setData(cr,e),D.dataTransfer.setData("text/plain",e)},onDragOver:D=>{if(!ee.current||ee.current===e)return;D.preventDefault(),D.stopPropagation(),D.dataTransfer.dropEffect="move";let ge=D.currentTarget.getBoundingClientRect(),Oe=D.clientY<ge.top+ge.height/2?"before":"after";lr({type:"folder",folder:e,position:Oe})},onDragLeave:D=>{D.currentTarget.contains(D.relatedTarget)||be?.type==="folder"&&be.folder===e&&lr(null)},onDrop:D=>{if(!ee.current&&![...D.dataTransfer?.types||[]].includes(cr))return;D.preventDefault(),D.stopPropagation();let ge=ee.current||D.dataTransfer.getData(cr),Oe=D.currentTarget.getBoundingClientRect(),Hr=D.clientY<Oe.top+Oe.height/2?"before":"after";fn(),ge&&ge!==e&&Ns({folder:ge,targetFolder:e,position:Hr})},onDragEnd:fn,onClick:()=>{s||de()},onKeyDown:D=>{s||D.key!=="Enter"&&D.key!==" "||(D.preventDefault(),de())}},t.default.createElement("div",{className:"folder-item-row"},t.default.createElement("button",{type:"button",className:`slot-bar ${C?"is-colored":""}`,"data-tag-color":C||void 0,title:`\u989C\u8272\u6807\u7B7E\uFF1A${Dn(C)}\uFF08\u70B9\u51FB\u8BBE\u7F6E\u8272\u6807\u4E0E\u5DE5\u4F5C\u533A\uFF09`,"aria-label":`\u8BBE\u7F6E ${h} \u989C\u8272\u6807\u7B7E`,onClick:D=>{D.stopPropagation(),Fe(""),ve(ge=>ge===e?"":e)}}),t.default.createElement("span",{className:"slot-info"},s?t.default.createElement("input",{className:"folder-rename-input",type:"text",value:z,autoFocus:!0,maxLength:80,"aria-label":"\u91CD\u547D\u540D\u6587\u4EF6\u5939",onFocus:D=>D.target.select(),onClick:D=>D.stopPropagation(),onChange:D=>M(D.target.value),onKeyDown:D=>{D.stopPropagation(),!(D.nativeEvent?.isComposing||D.keyCode===229)&&(D.key==="Enter"?(D.preventDefault(),un(e,D.currentTarget.value)):D.key==="Escape"&&(D.preventDefault(),cn()))},onBlur:D=>un(e,D.currentTarget.value)}):t.default.createElement("span",{className:"folder-name"},h),t.default.createElement("span",{className:"slot-path"},r," \u96C6")),s?t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u6587\u4EF6\u5939\u540D\u79F0",onMouseDown:D=>D.preventDefault(),onClick:D=>{D.stopPropagation(),un(e,z)}},t.default.createElement(R,{name:"check",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D",onMouseDown:D=>D.preventDefault(),onClick:D=>{D.stopPropagation(),cn()}},"\xD7")):t.default.createElement("span",{className:"folder-actions"},t.default.createElement("button",{type:"button",className:`folder-tag-btn ${p?"is-on":""}`,"data-tag-color":C||void 0,title:"\u8272\u6807\u4E0E\u5DE5\u4F5C\u533A","aria-label":`\u8BBE\u7F6E ${h} \u8272\u6807\u4E0E\u5DE5\u4F5C\u533A`,onClick:D=>{D.stopPropagation(),Fe(""),ve(ge=>ge===e?"":e)}},t.default.createElement(R,{name:"tag",size:13})),t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D","aria-label":`\u91CD\u547D\u540D ${h}`,onClick:D=>{D.stopPropagation(),ve(""),Hi(e)}},t.default.createElement(R,{name:"edit",size:13})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u79FB\u9664","aria-label":`\u79FB\u9664 ${h}`,onClick:D=>{D.stopPropagation(),ys(e)}},"\xD7"))),p?t.default.createElement("div",{className:"folder-meta-popover",onClick:D=>D.stopPropagation(),onKeyDown:D=>{D.stopPropagation(),D.key==="Escape"&&ve("")}},t.default.createElement("div",{className:"folder-meta-head"},t.default.createElement("span",{className:"folder-meta-label"},"\u7AD6\u6761\u8272\u6807"),t.default.createElement("button",{type:"button",className:"folder-meta-close","aria-label":"\u5173\u95ED\u989C\u8272\u4E0E\u5DE5\u4F5C\u533A\u9762\u677F",onClick:()=>ve("")},"\xD7")),t.default.createElement("div",{className:"color-bar-row",role:"radiogroup","aria-label":`\u9009\u62E9\u300C${h}\u300D\u7AD6\u6761\u989C\u8272`},t.default.createElement("button",{type:"button",className:`color-bar-swatch is-default ${C?"":"is-selected"}`,title:"\u9ED8\u8BA4\u7EFF","aria-label":"\u9ED8\u8BA4\u7EFF","aria-checked":!C,role:"radio",onClick:()=>ks(e,"")}),Kt.map(D=>t.default.createElement("button",{key:D.id,type:"button","data-tag-color":D.id,className:`color-bar-swatch ${C===D.id?"is-selected":""}`,title:D.label,"aria-label":D.label,"aria-checked":C===D.id,role:"radio",onClick:()=>ks(e,D.id)}))),t.default.createElement("div",{className:"folder-meta-label"},"\u903B\u8F91\u5DE5\u4F5C\u533A"),t.default.createElement("div",{className:"workspace-assign-row"},t.default.createElement("button",{type:"button",className:`workspace-pill ${L?"":"is-selected"}`,onClick:()=>qa(e,"")},"\u672A\u5F52\u7C7B"),F.map(D=>t.default.createElement("button",{key:D.id,type:"button","data-tag-color":D.color,className:`workspace-pill ${L===D.id?"is-selected":""}`,onClick:()=>qa(e,D.id)},t.default.createElement("span",{className:"workspace-pill-dot","aria-hidden":"true"}),t.default.createElement("span",null,D.name))),t.default.createElement("button",{type:"button",className:"workspace-pill is-add",onClick:()=>{H(e),ye(!0),ve("")}},"+ \u65B0\u5EFA\u5DE5\u4F5C\u533A"))):null)},Ji=(0,t.useCallback)(async()=>{if(!K&&!Pe||O)return;let e=Pe?"\u5DE5\u4F5C\u533A":"\u6587\u4EF6\u5939";if(!Ce.length){T(`\u8FD9\u4E2A${e}\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891`);return}let r=(st?.provider||"api")==="api",s=r?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B\uFF0C\u6309\u97F3\u9891\u65F6\u957F\u8BA1\u8D39\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002";if(kt.length>0){let C=Ce.length-kt.length,L=[`\u5C06\u300C${Fo}\u300D\u4E0B\u8FD8\u6CA1\u542C\u5199\u7684 ${kt.length} \u96C6${r?"\u5E76\u884C\u542C\u5199":"\u52A0\u5165\u8F6C\u5199\u961F\u5217"}\uFF1F`];if(C>0&&L.push(`\u5DF2\u6709\u5B57\u5E55\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${C} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),L.push("",s),!await lt({title:"\u5168\u90E8\u542C\u5199",message:L.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199\uFF08${kt.length} \u96C6\uFF09`}))return;$(!0);try{await Ht(kt.map(_=>_.id),{translate:!1,openJobs:!0})}finally{$(!1)}return}if(lo.length>0){_t(!0),T(`\u8FD9\u4E2A${e}\u6709 ${lo.length} \u96C6\u6B63\u5728\u542C\u5199\u961F\u5217\u4E2D`);return}if(await lt({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199",message:[`\u300C${Fo}\u300D\u4E0B\u7684 ${Ce.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5417\uFF1F`,"",s].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C\uFF08${Ce.length} \u96C6\uFF09`})){$(!0);try{await Ht(Ce.map(C=>C.id),{force:!0,translate:!1,openJobs:!0})}finally{$(!1)}}},[K,Pe,O,Ce,kt,lo,Fo,st,Ht,T]),Xi=(0,t.useCallback)(async()=>{if(!K&&!Pe||O)return;let e=Pe?"\u5DE5\u4F5C\u533A":"\u6587\u4EF6\u5939";if(!Ce.length){T(`\u8FD9\u4E2A${e}\u91CC\u8FD8\u6CA1\u6709\u53EF\u542C\u5199\u7684\u97F3\u9891`);return}let r=(st?.provider||"api")==="api",s=(xr?.provider||"dsh")==="local",p=r?"\u8D70\u4E91\u7AEF\u8BED\u97F3\u8BC6\u522B + \u7FFB\u8BD1\uFF0C\u4F1A\u6D88\u8017\u8BC6\u522B\u4E0E\u6A21\u578B\u8C03\u7528\u989D\u5EA6\u3002":s?"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199\u4E0E\u7FFB\u8BD1\uFF0C\u4E0D\u82B1\u94B1\u4F46\u4F1A\u5360\u7528 CPU/GPU\u3002":"\u8D70\u672C\u5730\u6A21\u578B\u8F6C\u5199 + \u4E91\u7AEF\u6A21\u578B\u7FFB\u8BD1\u3002";if(Nt.length>0){let L=Nt.filter(ge=>!ge.hasTranscript||ge.partialTranscript).length,h=Nt.length-L,_=Ce.length-Nt.length,de=[`\u5C06\u300C${Fo}\u300D\u4E0B\u5F85\u5904\u7406\u7684 ${Nt.length} \u96C6\u52A0\u5165${r||!s?"\u5E76\u884C":""}\u961F\u5217\uFF08\u76EE\u6807\u8BED\u8A00\uFF1A${sr}\uFF09\uFF1F`];if(L>0&&h>0?de.push(`\u5176\u4E2D ${L} \u96C6\u542C\u5199\u5E76\u81EA\u52A8\u7FFB\u8BD1\uFF0C${h} \u96C6\u5DF2\u6709\u5B57\u5E55\u5C06\u76F4\u63A5${s?"\u4F9D\u6B21":"\u5E76\u884C"}\u8865\u7FFB\u3002`):L>0?de.push(`\u5171 ${L} \u96C6\u5C06${r?"\u5E76\u884C":"\u4F9D\u6B21"}\u5B8C\u6210\u542C\u5199\u5E76\u81EA\u52A8\u7FFB\u8BD1\u6210${sr}\u3002`):de.push(`\u8FD9 ${h} \u96C6\u5DF2\u6709\u5B57\u5E55\uFF0C\u5C06\u53EA${s?"\u4F9D\u6B21":"\u5E76\u884C"}\u8865\u7FFB\u6210${sr}\uFF0C\u4E0D\u91CD\u590D\u542C\u5199\u3002`),_>0&&de.push(`\u5DF2\u6709\u5B57\u5E55\u548C\u8BD1\u6587\u6216\u5DF2\u5728\u961F\u5217\u4E2D\u7684 ${_} \u96C6\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002`),de.push("",p),!await lt({title:"\u5168\u90E8\u542C\u5199\u52A0\u7FFB\u8BD1",message:de.join(`
`),confirmLabel:`\u5F00\u59CB\u542C\u5199+\u7FFB\u8BD1\uFF08${Nt.length} \u96C6\uFF09`}))return;$(!0);try{await Ht(Nt.map(ge=>ge.id),{translate:!0,target:bo,openJobs:!0})}finally{$(!1)}return}if(lo.length>0){_t(!0),T(`\u8FD9\u4E2A${e}\u6709 ${lo.length} \u96C6\u6B63\u5728\u5904\u7406\u961F\u5217\u4E2D`);return}if(await lt({title:"\u5168\u90E8\u91CD\u65B0\u542C\u5199\u52A0\u7FFB\u8BD1",message:[`\u300C${Fo}\u300D\u4E0B\u7684 ${Ce.length} \u96C6\u90FD\u5DF2\u7ECF\u6709\u5B57\u5E55\u548C${sr}\u8BD1\u6587\u4E86\u3002\u8981\u5168\u90E8\u8986\u76D6\u91CD\u65B0\u542C\u5199\u5E76\u91CD\u7FFB\u5417\uFF1F`,"",p].join(`
`),confirmLabel:`\u5168\u90E8\u91CD\u542C+\u91CD\u7FFB\uFF08${Ce.length} \u96C6\uFF09`})){$(!0);try{await Ht(Ce.map(L=>L.id),{force:!0,translate:!0,target:bo,openJobs:!0})}finally{$(!1)}}},[K,Pe,O,Ce,Nt,lo,bo,sr,Fo,st,xr,Ht,T]);(0,t.useEffect)(()=>{let e=r=>{let s=r.target?.tagName;s==="INPUT"||s==="TEXTAREA"||s==="SELECT"||r.metaKey||r.ctrlKey||r.altKey||(r.code==="Space"?(r.preventDefault(),Ur()):r.key==="ArrowRight"?(r.preventDefault(),ca(15)):r.key==="ArrowLeft"?(r.preventDefault(),ca(-15)):r.key==="ArrowUp"?(r.preventDefault(),Va(Or.current.volume+.05)):r.key==="ArrowDown"?(r.preventDefault(),Va(Or.current.volume-.05)):r.key==="/"&&(r.preventDefault(),document.querySelector(".search input")?.focus()))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[Ur,ca,Va]);let Gi=e=>{let r=G[e.id];return!r||!e.duration?!1:r.position/e.duration>=.97},$s=e=>{let r=G[e.id];return!r||!e.duration?0:Math.min(100,Math.max(0,r.position/e.duration*100))},Cs=()=>t.default.createElement(t.default.Fragment,null,t.default.createElement("button",{className:`tool-btn ${ae!=="idle"?"is-on is-live":""}`,onClick:()=>{ae==="idle"?wi():ae==="listening"?Kn():ae==="asking"&&ia(!0)},disabled:ae==="starting"||ae==="saving",title:ae==="idle"?"\u5B9E\u65F6\u5B57\u5E55\uFF1A\u542C\u7CFB\u7EDF\u6B63\u5728\u64AD\u653E\u7684\u58F0\u97F3\uFF08YouTube\u3001\u76F4\u64AD\u3001\u4F1A\u8BAE\u90FD\u80FD\u7528\uFF09":ae==="asking"?"\u7ED3\u675F\u5E76\u4FDD\u5B58\u8FD9\u6B21\u5B57\u5E55":"\u505C\u6B62\u5E76\u5173\u95ED\u5B9E\u65F6\u5B57\u5E55"},t.default.createElement("span",{className:"live-dot","aria-hidden":"true"}),t.default.createElement("span",null,ae==="starting"?"\u6253\u5F00\u5B57\u5E55\u7A97\u2026":ae==="saving"?"\u6B63\u5728\u505C\u6B62\u2026":ae==="asking"?"\u4FDD\u5B58\u5B57\u5E55":ae!=="idle"?"\u505C\u6B62\u5B57\u5E55":"\u5B9E\u65F6\u5B57\u5E55")),t.default.createElement("button",{className:`tool-btn ${fo?"is-on":""}`,onClick:()=>_t(e=>!e),title:"\u8F6C\u5199\u4EFB\u52A1"},t.default.createElement(R,{name:"tasks",size:14}),t.default.createElement("span",null,"\u4EFB\u52A1",or.length?` ${or.length}`:""))),zs=e=>t.default.createElement("div",{className:"folder-bar-actions"},Ce.length>0?lo.length>0?t.default.createElement("button",{type:"button",className:"folder-bar-status is-running",onClick:()=>_t(!0),title:"\u70B9\u51FB\u67E5\u770B\u8F6C\u5199\u4EFB\u52A1\u961F\u5217"},"\u961F\u5217\u4E2D ",lo.length," \u96C6"):kt.length>0?t.default.createElement("span",{className:"folder-bar-status"},"\u672A\u542C\u5199 ",kt.length," / ",Ce.length," \u96C6"):t.default.createElement("span",{className:"folder-bar-status"},"\u5DF2\u5168\u90E8\u542C\u5199\uFF08",Ce.length," \u96C6\uFF09"):null,t.default.createElement("button",{type:"button",className:`btn ${kt.length>0?"primary":""} folder-transcribe-btn`,onClick:Ji,disabled:O||Ce.length===0,title:Ce.length===0?`\u8FD9\u4E2A${e}\u91CC\u6CA1\u6709\u97F3\u9891`:kt.length>0?`\u6279\u91CF\u542C\u5199\u5F53\u524D${e}\u4E0B\u672A\u8F6C\u5199\u7684 ${kt.length} \u96C6`:lo.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4EFB\u52A1":"\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199"},t.default.createElement(R,{name:"wave",size:14}),t.default.createElement("span",null,O?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199"),kt.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},kt.length):null),t.default.createElement("button",{type:"button",className:`btn ${Nt.length>0?"is-translate":""} folder-transcribe-btn`,onClick:Xi,disabled:O||Ce.length===0,title:Ce.length===0?`\u8FD9\u4E2A${e}\u91CC\u6CA1\u6709\u97F3\u9891`:Nt.length>0?`\u4E00\u952E\u5B8C\u6210\u5F53\u524D${e}\u7684\u542C\u5199\u4E0E${sr}\u7FFB\u8BD1\uFF0C\u5F85\u5904\u7406 ${Nt.length} \u96C6`:lo.length>0?"\u67E5\u770B\u6B63\u5728\u8FDB\u884C\u7684\u542C\u5199\u4E0E\u7FFB\u8BD1\u4EFB\u52A1":`\u6240\u6709\u5355\u96C6\u90FD\u5DF2\u6709\u5B57\u5E55\u548C${sr}\u8BD1\u6587\uFF0C\u70B9\u51FB\u53EF\u5168\u90E8\u91CD\u65B0\u542C\u5199\u52A0\u7FFB\u8BD1`},t.default.createElement(R,{name:"translate",size:14}),t.default.createElement("span",null,O?"\u6392\u961F\u4E2D\u2026":"\u5168\u90E8\u542C\u5199\u52A0\u7FFB\u8BD1"),Nt.length>0?t.default.createElement("span",{className:"folder-transcribe-badge"},Nt.length):null));return t.default.createElement("div",{className:`shell ${ro?"nav-collapsed":""}`,onDragOver:ji,onDragLeave:_i,onDrop:Ui},Yo?t.default.createElement("div",{className:"drop-hint"},t.default.createElement("span",null,"\u677E\u5F00\u4EE5\u6DFB\u52A0\u97F3\u9891"),t.default.createElement("span",null,"\u6587\u4EF6\u5939\u8BF7\u7528\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D")):null,ro?t.default.createElement("div",{className:"nav-rail"},t.default.createElement("button",{className:"nav-reopen",title:"\u5C55\u5F00\u4FA7\u8FB9\u680F",onClick:qn},t.default.createElement(R,{name:"chevron-right",size:16}))):null,t.default.createElement("aside",{className:"sidebar"},t.default.createElement("div",{className:"brand"},t.default.createElement("span",{className:"brand-mark"},t.default.createElement(R,{name:"wave",size:16})),t.default.createElement("span",{className:"brand-name"},"Podwave"),t.default.createElement("span",{className:"brand-version"},"0.20"),t.default.createElement("button",{className:"icon-btn brand-collapse",title:"\u6536\u8D77\u4FA7\u8FB9\u680F",onClick:qn},t.default.createElement(R,{name:"chevron-left",size:16}))),t.default.createElement("nav",{className:"nav"},[["all","\u5168\u90E8\u5355\u96C6",n.length],["inprogress","\u7EE7\u7EED\u6536\u542C",ln.length],["finished","\u5DF2\u64AD\u5B8C",n.filter(Gi).length],["xyz","\u5C0F\u5B87\u5B99",""],["live","\u5B9E\u65F6\u8BB0\u5F55",kr.length]].map(([e,r,s])=>t.default.createElement("button",{key:e,className:`nav-item ${Ue===e&&!K&&!Ge?"active":""}`,onClick:()=>{ut(null),co(""),Xt(""),Ft(""),ve(""),Gt(""),gr(e),e==="live"&&Po()}},t.default.createElement("span",{className:"nav-label"},t.default.createElement("span",{className:"nav-led","aria-hidden":"true"}),t.default.createElement("span",null,r)),t.default.createElement("span",{className:"nav-count"},s||"")))),t.default.createElement("div",{className:"side-section"},t.default.createElement("div",{className:"side-head"},t.default.createElement("span",null,"\u97F3\u9891\u76EE\u5F55"),t.default.createElement("div",{className:"side-head-actions"},t.default.createElement("button",{type:"button",className:`rack-tag-btn ${we?"is-on":""}`,title:"\u65B0\u5EFA\u903B\u8F91\u5DE5\u4F5C\u533A\uFF08\u4EC5\u5F52\u7C7B\uFF0C\u4E0D\u79FB\u52A8\u672C\u5730\u6587\u4EF6\u5939\uFF09",onClick:()=>{ye(e=>(e&&H(""),!e)),Fe("")}},t.default.createElement(R,{name:"workspace",size:12}),t.default.createElement("span",null,"\u5DE5\u4F5C\u533A")),t.default.createElement("button",{className:"rack-add-btn",title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u6587\u4EF6\u5939",onClick:()=>Jo(!0)},t.default.createElement(R,{name:"plus",size:13}),t.default.createElement("span",null,"\u6DFB\u52A0")))),we?t.default.createElement("form",{className:"tag-editor-card",onSubmit:Vi},t.default.createElement("input",{className:"tag-editor-input",type:"text",value:Be,autoFocus:!0,maxLength:40,placeholder:"\u5DE5\u4F5C\u533A\u540D\u79F0\uFF0C\u5982 \u82F1\u8BED\u7CBE\u542C / \u79D1\u6280","aria-label":"\u65B0\u5DE5\u4F5C\u533A\u540D\u79F0",onChange:e=>Ke(e.target.value),onKeyDown:e=>{e.nativeEvent?.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),ye(!1),H(""),Ke(""))}}),t.default.createElement("div",{className:"tag-editor-hint"},P?`\u903B\u8F91\u5F52\u7C7B\u300C${nr(P)}\u300D\uFF0C\u4E0D\u6539\u52A8\u672C\u5730\u8DEF\u5F84`:"\u903B\u8F91\u5F52\u7C7B\uFF0C\u4E0D\u6539\u53D8\u78C1\u76D8\u4E0A\u7684\u771F\u5B9E\u76EE\u5F55\u4F4D\u7F6E"),t.default.createElement("div",{className:"tag-color-row",role:"radiogroup","aria-label":"\u5DE5\u4F5C\u533A\u989C\u8272"},Kt.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.id,className:`tag-swatch ${re===e.id?"is-selected":""}`,title:e.label,"aria-label":e.label,"aria-checked":re===e.id,role:"radio",onClick:()=>ke(e.id)}))),t.default.createElement("div",{className:"tag-editor-actions"},t.default.createElement("button",{type:"button",className:"mini-link",onClick:()=>{ye(!1),H(""),Ke("")}},"\u53D6\u6D88"),t.default.createElement("button",{type:"submit",className:"btn primary tag-create-btn"},"\u521B\u5EFA"))):null,u.length===0&&F.length===0?t.default.createElement("div",{className:"side-empty-card"},t.default.createElement("p",{className:"side-empty"},"\u8FD8\u6CA1\u6709\u6DFB\u52A0\u64AD\u5BA2\u76EE\u5F55"),t.default.createElement("button",{type:"button",className:"btn primary side-empty-cta",onClick:()=>Jo(!0)},t.default.createElement(R,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u9009\u62E9\u6587\u4EF6\u5939"))):t.default.createElement("div",{className:"folder-groups"},ua.groups.map(({tag:e,folders:r})=>{let s=!!He[e.id],p=se===e.id,C=be?.type==="tag"&&be.tagId===e.id,L=()=>{ut(null),co(""),Gt(""),gr("all"),wo("all"),Te(""),Ft(""),Vo(""),Xt(h=>h===e.id?"":e.id),W(h=>h[e.id]?{...h,[e.id]:!1}:h)};return t.default.createElement("section",{key:e.id,"data-tag-color":e.color,className:`tag-group ${s?"is-collapsed":""} ${C?"is-drop-target":""}`},t.default.createElement("div",{className:`tag-head ${Ge===e.id?"is-active":""}`,role:"button",tabIndex:0,title:`\u6253\u5F00\u300C${e.name}\u300D\u5DE5\u4F5C\u533A\uFF08\u5171 ${r.length} \u4E2A\u6587\u4EF6\u5939\uFF09`,onClick:()=>{p||L()},onKeyDown:h=>{p||h.key!=="Enter"&&h.key!==" "||(h.preventDefault(),L())},onDragOver:h=>Ka(h,{type:"tag",tagId:e.id}),onDragLeave:h=>{h.currentTarget.contains(h.relatedTarget)||be?.type==="tag"&&be.tagId===e.id&&lr(null)},onDrop:h=>Ja(h,e.id)},t.default.createElement("button",{type:"button",className:"tag-chevron-btn","aria-label":s?`\u5C55\u5F00\u5DE5\u4F5C\u533A ${e.name}`:`\u6298\u53E0\u5DE5\u4F5C\u533A ${e.name}`,title:s?"\u5C55\u5F00":"\u6298\u53E0",onClick:h=>{h.stopPropagation(),W(_=>({..._,[e.id]:!_[e.id]}))}},t.default.createElement(R,{name:"chevron-right",size:12})),t.default.createElement("span",{className:"tag-dot","aria-hidden":"true"}),p?t.default.createElement("input",{className:"tag-rename-input",type:"text",value:_e,autoFocus:!0,maxLength:40,"aria-label":"\u91CD\u547D\u540D\u5DE5\u4F5C\u533A",onFocus:h=>h.target.select(),onClick:h=>h.stopPropagation(),onChange:h=>De(h.target.value),onKeyDown:h=>{h.stopPropagation(),!(h.nativeEvent?.isComposing||h.keyCode===229)&&(h.key==="Enter"?(h.preventDefault(),gn(e,h.currentTarget.value)):h.key==="Escape"&&(h.preventDefault(),Wa()))},onBlur:h=>gn(e,h.currentTarget.value)}):t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"tag-title"},e.name),t.default.createElement("span",{className:"tag-count"},r.length)),p?t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u4FDD\u5B58","aria-label":"\u4FDD\u5B58\u5DE5\u4F5C\u533A\u540D\u79F0",onMouseDown:h=>h.preventDefault(),onClick:h=>{h.stopPropagation(),gn(e,_e)}},t.default.createElement(R,{name:"check",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u53D6\u6D88","aria-label":"\u53D6\u6D88\u91CD\u547D\u540D\u5DE5\u4F5C\u533A",onMouseDown:h=>h.preventDefault(),onClick:h=>{h.stopPropagation(),Wa()}},"\xD7")):t.default.createElement("span",{className:"tag-actions"},t.default.createElement("button",{type:"button",className:"tag-color-btn",title:"\u66F4\u6362\u989C\u8272","aria-label":`\u66F4\u6362\u300C${e.name}\u300D\u5DE5\u4F5C\u533A\u989C\u8272`,onClick:h=>{h.stopPropagation(),Fe(_=>_===e.id?"":e.id)}}),t.default.createElement("button",{type:"button",className:"folder-rename",title:"\u91CD\u547D\u540D\u5DE5\u4F5C\u533A","aria-label":`\u91CD\u547D\u540D\u5DE5\u4F5C\u533A ${e.name}`,onClick:h=>{h.stopPropagation(),qi(e)}},t.default.createElement(R,{name:"edit",size:12})),t.default.createElement("button",{type:"button",className:"folder-remove",title:"\u5220\u9664\u5DE5\u4F5C\u533A","aria-label":`\u5220\u9664\u5DE5\u4F5C\u533A ${e.name}`,onClick:h=>{h.stopPropagation(),Ki(e,r.length)}},"\xD7"))),Ze===e.id?t.default.createElement("div",{className:"tag-color-popover",role:"radiogroup","aria-label":`\u9009\u62E9\u300C${e.name}\u300D\u989C\u8272`},Kt.map(h=>t.default.createElement("button",{key:h.id,type:"button","data-tag-color":h.id,className:`tag-swatch ${e.color===h.id?"is-selected":""}`,title:h.label,"aria-label":h.label,"aria-checked":e.color===h.id,role:"radio",onClick:_=>{_.stopPropagation(),Wi(e.id,h.id)}}))):null,s?null:r.length>0?t.default.createElement("ul",{className:"folder-list"},r.map(h=>vn(h))):t.default.createElement("div",{className:`tag-empty-drop ${C?"is-drop-target":""}`,onDragOver:h=>Ka(h,{type:"tag",tagId:e.id}),onDragLeave:h=>{h.currentTarget.contains(h.relatedTarget)||be?.type==="tag"&&be.tagId===e.id&&lr(null)},onDrop:h=>Ja(h,e.id)},"\u62D6\u52A8\u6587\u4EF6\u5939\u5230\u8FD9\u91CC\u5F52\u5165\u5DE5\u4F5C\u533A"))}),F.length===0?t.default.createElement("ul",{className:"folder-list"},ua.ungrouped.map(e=>vn(e))):ua.ungrouped.length>0?t.default.createElement("section",{className:"ungrouped-section"},t.default.createElement("div",{className:`ungrouped-head ${be?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>Ka(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||be?.type==="ungrouped"&&lr(null)},onDrop:e=>Ja(e,"")},t.default.createElement("span",null,"\u672A\u5F52\u7C7B"),t.default.createElement("span",{className:"tag-count"},ua.ungrouped.length)),t.default.createElement("ul",{className:"folder-list"},ua.ungrouped.map(e=>vn(e)))):Bt&&Y[Bt]?t.default.createElement("div",{className:`ungrouped-drop-zone ${be?.type==="ungrouped"?"is-drop-target":""}`,onDragOver:e=>Ka(e,{type:"ungrouped"}),onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||be?.type==="ungrouped"&&lr(null)},onDrop:e=>Ja(e,"")},"\u62D6\u5230\u8FD9\u91CC\u79FB\u51FA\u5DE5\u4F5C\u533A\uFF08\u672A\u5F52\u7C7B\uFF09"):null)),t.default.createElement("div",{className:"side-foot"},t.default.createElement("div",{className:"theme-switch",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},[["light","\u6D45\u8272"],["dark","\u6DF1\u8272"],["system","\u7CFB\u7EDF"]].map(([e,r])=>t.default.createElement("button",{key:e,type:"button",className:`theme-seg ${a===e?"is-on":""}`,"aria-pressed":a===e,onClick:()=>i(e)},r))),t.default.createElement("strong",null,"\u672C\u5730\u53EA\u8BFB\u64AD\u653E"),t.default.createElement("span",null,"\u97F3\u9891\u4EC5\u4ECE\u786C\u76D8\u8BFB\u53D6\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"))),t.default.createElement("main",{className:"main"},le?t.default.createElement("header",{className:"topbar is-detail"},t.default.createElement("div",{className:"topbar-detail-left"},t.default.createElement("button",{type:"button",className:"back-link",onClick:()=>ut(null)},"\u2190 ",Fo),t.default.createElement("span",{className:"topbar-sep","aria-hidden":"true"},"/"),t.default.createElement("span",{className:"detail-count",title:`${le.artist}${le.album?` \xB7 ${le.album}`:""}`},le.artist,le.album?` \xB7 ${le.album}`:"")),t.default.createElement("div",{className:"tools is-detail"},Cs())):t.default.createElement("header",{className:"topbar"},t.default.createElement("div",{className:"topbar-title"},t.default.createElement("h1",null,Fo),t.default.createElement("span",{className:"subline"},Ci)),t.default.createElement("div",{className:"tools"},t.default.createElement("div",{className:"tools-actions"},t.default.createElement("button",{className:"tool-btn",onClick:()=>Jo(!0),title:"\u6DFB\u52A0\u4E0E\u7BA1\u7406\u672C\u5730\u64AD\u5BA2\u6587\u4EF6\u5939"},t.default.createElement(R,{name:"folder-plus",size:14}),t.default.createElement("span",null,"\u76EE\u5F55")),Cs(),Ue!=="xyz"&&Ue!=="live"?t.default.createElement("button",{className:`tool-btn ${$r?"is-on":""}`,onClick:()=>{oa(e=>!e),zo([])},title:"\u6279\u91CF\u9009\u62E9"},t.default.createElement(R,{name:"check",size:14}),t.default.createElement("span",null,"\u9009\u62E9")):null),Ue!=="xyz"&&Ue!=="live"?t.default.createElement("div",{className:"tools-query"},t.default.createElement("label",{className:"search"},t.default.createElement(R,{name:"search",size:14}),t.default.createElement("input",{value:St,onChange:e=>Vo(e.target.value),placeholder:"\u641C\u7D22\u5355\u96C6\u2026"})),t.default.createElement("select",{className:"sort",value:qo,onChange:e=>ya(e.target.value),"aria-label":"\u6392\u5E8F\u65B9\u5F0F"},t.default.createElement("option",{value:"recent"},"\u6700\u8FD1\u6DFB\u52A0"),t.default.createElement("option",{value:"title"},"\u6807\u9898"),t.default.createElement("option",{value:"duration"},"\u65F6\u957F"))):null)),$r&&!le?t.default.createElement("div",{className:"batch-bar"},t.default.createElement("span",null,"\u5DF2\u9009 ",et.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",onClick:()=>zo(yt.map(e=>e.id))},"\u5168\u9009\u5F53\u524D"),t.default.createElement(jo,{className:"batch-transcribe",buttonClassName:"btn primary",title:"\u6279\u91CF\u8F6C\u5199",placement:"down",disabled:!ar.length&&!et.length,trigger:"\u8F6C\u5199"},({close:e})=>t.default.createElement(t.default.Fragment,null,t.default.createElement($t,{hint:`${ar.length} \u96C6`,disabled:!ar.length,onSelect:()=>{e(),Ht(ar.map(r=>r.id))}},"\u8F6C\u5199\u672A\u8F6C\u5199\u7684"),t.default.createElement($t,{hint:`${et.length} \u96C6`,disabled:!et.length,onSelect:()=>{e(),Ht(et)}},"\u8F6C\u5199\u9009\u4E2D\u7684"),t.default.createElement($t,{hint:`${et.length} \u96C6`,disabled:!et.length,onSelect:()=>{e(),Ht(et,{translate:!0,target:bo,openJobs:!0})}},"\u542C\u5199\u5E76\u7FFB\u8BD1\u9009\u4E2D\u7684"))),t.default.createElement("button",{className:"btn ghost danger",disabled:!et.length,onClick:()=>cs(et)},"\u79FB\u9664\u9009\u4E2D"),t.default.createElement("button",{className:"btn ghost",onClick:()=>{zo([]),oa(!1)}},"\u53D6\u6D88")):null,Na?t.default.createElement("div",{className:"banner error",onClick:()=>Ye("")},Na," ",t.default.createElement("span",{className:"banner-dismiss"},"\u77E5\u9053\u4E86")):null,le?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"episode-view",style:ea?{"--episode-left-w":`${ea}px`}:void 0},t.default.createElement("div",{className:"episode-left",ref:Un},t.default.createElement("div",{className:"episode-cover"},t.default.createElement("button",{className:"cover-swap",onClick:vi,disabled:Rt,title:"\u70B9\u51FB\u66F4\u6362\u5C01\u9762","aria-label":"\u66F4\u6362\u5C01\u9762"},t.default.createElement(qr,{item:le,size:288}),t.default.createElement("span",{className:"cover-swap-hint"},Rt?"\u4E0A\u4F20\u4E2D\u2026":"\u6362\u5C01\u9762")),t.default.createElement("input",{ref:Ca,type:"file",accept:"image/*",hidden:!0,onChange:e=>{let r=e.target.files?.[0];e.target.value="",mi(r)}})),t.default.createElement("h2",{className:"episode-title"},le.title),t.default.createElement("p",{className:"episode-sub"},le.artist,le.album?` \xB7 ${le.album}`:""),t.default.createElement("p",{className:"episode-path",title:le.file},le.location||le.file),t.default.createElement("p",{className:"episode-stats"},ga(le.duration)," \xB7 ",Vr(le.mtime)," \xB7 \u5DF2\u542C ",Math.round($s(le)),"%"),le.shownotes?t.default.createElement("div",{className:`episode-notes ${pe?"is-open":""}`},t.default.createElement("button",{className:"notes-head",onClick:()=>Ee(e=>!e)},"\u5355\u96C6\u4ECB\u7ECD ",pe?"\u6536\u8D77":"\u5C55\u5F00"),t.default.createElement("p",{className:"notes-body"},Es(le.shownotes))):null,t.default.createElement("div",{className:"episode-actions"},t.default.createElement("button",{className:"btn primary",onClick:Ur},jt&&te?.id===le.id?"\u6682\u505C":"\u64AD\u653E"),qe==="queued"||qe==="running"?t.default.createElement("button",{className:"btn ghost",onClick:nn},"\u53D6\u6D88\u8F6C\u5199"):t.default.createElement("button",{className:"btn ghost",onClick:la},le.source==="xyz"?me?"\u91CD\u65B0\u4E0B\u8F7D\u5E76\u8F6C\u5199":"\u4E0B\u8F7D\u5E76\u8F6C\u5199":me?"\u91CD\u65B0\u8F6C\u5199":"\u8F6C\u5199\u5B57\u5E55"),t.default.createElement(jo,{className:"detail-more",buttonClassName:"btn ghost",title:"\u66F4\u591A\u64CD\u4F5C",placement:"down",trigger:"\u66F4\u591A"},({close:e})=>t.default.createElement(t.default.Fragment,null,le.source==="xyz"?t.default.createElement($t,{onSelect:()=>{e(),yi()}},"\u5728\u6D4F\u89C8\u5668\u6253\u5F00"):null,le.hasCover?t.default.createElement($t,{hint:"\u6362\u56DE\u97F3\u9891\u81EA\u5E26\u7684\u56FE",onSelect:()=>{e(),hi()}},"\u6062\u590D\u9ED8\u8BA4\u5C01\u9762"):null,t.default.createElement($t,{danger:!0,onSelect:()=>{e(),cs([le.id])}},"\u4ECE\u64AD\u653E\u5668\u79FB\u9664"))))),go?t.default.createElement("div",{className:"episode-right"},t.default.createElement("span",{className:"episode-split",onPointerDown:ui,onPointerMove:gi,onPointerUp:Vn,onPointerCancel:Vn,onDoubleClick:fi,title:"\u5DE6\u53F3\u62D6\u52A8\u8C03\u6574\u5C01\u9762\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4\uFF09"}),t.default.createElement(Ya,{inline:!0,transcript:me,status:qe,progress:Et?.progress,stage:Et?.stage,chunks:Et?.chunks,queued:Et?.queued,elapsed:wr,editingId:So,draft:Cr,onDraftChange:zr,onEditLine:es,onSaveLine:ts,onCancelEdit:()=>vo(null),onSplitLine:os,onMergeLine:rs,onValidate:ns,onResegment:as,issues:Sa,onCancel:nn,error:ko,position:gt,fontSize:br,onFontSize:jn,width:yo.width,height:yo.height,onResize:_n,onSeek:qt,onClose:()=>to(!1),onStart:la,target:je,job:Dt,onChangeTarget:ds,onTranslate:ss,onRetranslate:is,onRetranslateLine:ls,onOpenSettings:()=>T("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 Podwave\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")})):null)):Ue==="xyz"?t.default.createElement(Cn,{onPlay:zi,currentId:te?.id}):Ue==="live"?t.default.createElement(zn,{items:kr,onRefresh:Po,onFlash:T}):t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"filter-bar"},t.default.createElement("div",{className:"filter-chips"},[["all","\u5168\u90E8"],["unheard","\u672A\u542C"],["transcribed","\u6709\u5B57\u5E55"],["translated","\u6709\u8BD1\u6587"],["favorites","\u6536\u85CF"]].map(([e,r])=>t.default.createElement("button",{key:e,className:`chip ${Yt===e?"is-on":""}`,onClick:()=>wo(e)},r)),!K&&!Ge&&F.length>0?t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"chip-sep","aria-hidden":"true"}),t.default.createElement("button",{type:"button",className:`chip ${ct?"":"is-on"}`,onClick:()=>Te("")},"\u5168\u90E8\u5DE5\u4F5C\u533A"),F.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.color,className:`chip ${ct===e.id?"is-on":""}`,onClick:()=>Te(r=>r===e.id?"":e.id)},t.default.createElement("span",{className:"chip-dot","aria-hidden":"true"}),t.default.createElement("span",null,e.name))),t.default.createElement("button",{type:"button",className:`chip ${ct==="__ungrouped__"?"is-on":""}`,onClick:()=>Te(e=>e==="__ungrouped__"?"":"__ungrouped__")},"\u672A\u5F52\u7C7B")):null,!K&&us.length>0?t.default.createElement(t.default.Fragment,null,t.default.createElement("span",{className:"chip-sep","aria-hidden":"true"}),Zt?t.default.createElement("button",{type:"button",className:"chip",onClick:()=>Ft("")},"\u5168\u90E8\u8272\u6807"):null,us.map(e=>t.default.createElement("button",{key:e.id,type:"button","data-tag-color":e.id,className:`chip ${Zt===e.id?"is-on":""}`,onClick:()=>Ft(r=>r===e.id?"":e.id)},t.default.createElement("span",{className:"chip-bar","aria-hidden":"true"}),t.default.createElement("span",null,e.label)))):null),K?null:t.default.createElement("div",{className:"filter-arrange"},t.default.createElement("label",{className:"group-select-wrap"},t.default.createElement("span",null,"\u6392\u5E03"),t.default.createElement("select",{className:"group-select",value:da,onChange:e=>ki(e.target.value),"aria-label":"\u5355\u96C6\u6392\u5E03\u65B9\u5F0F"},gs.map(e=>t.default.createElement("option",{key:e.id,value:e.id},e.label)))))),Ue==="all"&&!Ge&&!St&&vs.length>0?t.default.createElement("section",{className:"continue"},t.default.createElement("h2",null,"\u63A5\u7740\u542C"),t.default.createElement("div",{className:"continue-row"},vs.map(e=>{let r=$s(e);return t.default.createElement("button",{key:e.id,className:`continue-card ${te?.id===e.id?"is-current":""}`,onClick:()=>pa(e,!0)},t.default.createElement(qr,{item:e,size:64}),t.default.createElement("div",{className:"continue-text"},t.default.createElement("div",{className:"continue-title"},e.title),t.default.createElement("div",{className:"continue-meta"},e.artist),t.default.createElement("div",{className:"mini-track"},t.default.createElement("div",{style:{width:`${r}%`}}))))}))):null,St.trim().length>=2&&ur.length>0?t.default.createElement("section",{className:"search-hits"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",null,"\u5B57\u5E55\u5339\u914D"),t.default.createElement("span",{className:"col-duration"},ur.length)),ur.map(e=>t.default.createElement("button",{key:`${e.episodeId}-${e.lineId}`,className:"hit-row",onClick:()=>Si(e)},t.default.createElement("span",{className:"hit-time"},nt(e.start)),t.default.createElement("span",{className:"hit-text"},e.text),t.default.createElement("span",{className:"hit-title"},e.title)))):null,K?(()=>{let e=Y[K]||"",r=e?F.find(p=>p.id===e):null,s=Z[K]||"";return t.default.createElement("div",{className:"folder-bar"},t.default.createElement("div",{className:"folder-bar-left"},t.default.createElement("span",{className:`slot-bar-mini ${s?"is-colored":""}`,"data-tag-color":s||void 0,title:`\u7AD6\u6761\u8272\u6807\uFF1A${Dn(s)}`,"aria-hidden":"true"}),t.default.createElement("nav",{className:"crumbs","aria-label":"\u76EE\u5F55"},jr.map((p,C)=>t.default.createElement("span",{key:p.rel||"root",className:"crumb-item"},C>0?t.default.createElement("span",{className:"crumb-sep"},"/"):t.default.createElement(R,{name:"folder",size:14}),t.default.createElement("button",{className:`crumb ${C===jr.length-1?"is-current":""}`,onClick:()=>Gt(p.rel),disabled:C===jr.length-1},p.label)))),r?t.default.createElement("button",{type:"button",className:"folder-ws-pill","data-tag-color":r.color,title:`\u6253\u5F00\u5DE5\u4F5C\u533A\u300C${r.name}\u300D`,onClick:()=>{co(""),Gt(""),Ft(""),Xt(r.id)}},t.default.createElement("span",{className:"workspace-pill-dot","aria-hidden":"true"}),t.default.createElement("span",null,r.name)):null),zs("\u6587\u4EF6\u5939"))})():Pe?t.default.createElement("div",{className:"workspace-bar"},t.default.createElement("div",{className:"workspace-bar-left"},t.default.createElement("div",{className:"workspace-bar-head"},t.default.createElement("span",{className:"workspace-badge","data-tag-color":Pe.color},t.default.createElement(R,{name:"workspace",size:13}),t.default.createElement("span",null,Pe.name)),t.default.createElement("span",{className:"workspace-kind-tag"},"\u903B\u8F91\u5DE5\u4F5C\u533A"),Vt.length===0?t.default.createElement("span",{className:"workspace-empty-hint"},"\u62D6\u52A8\u5DE6\u4FA7\u6587\u4EF6\u5939\u5230\u8FD9\u91CC\u5F52\u7C7B\uFF0C\u672C\u5730\u6587\u4EF6\u5939\u4E0D\u4F1A\u79FB\u52A8"):null),Vt.length>0?t.default.createElement("div",{className:"workspace-folder-pills"},Vt.map(e=>{let r=Z[e]||"";return t.default.createElement("button",{key:e,type:"button",className:"workspace-folder-pill",title:`\u8FDB\u5165\u6587\u4EF6\u5939\u300C${nr(e)}\u300D\uFF08${e}\uFF09`,onClick:()=>{Xt(""),Gt(""),Ft(""),co(e)}},t.default.createElement("span",{className:`slot-bar-mini ${r?"is-colored":""}`,"data-tag-color":r||void 0,"aria-hidden":"true"}),t.default.createElement("span",{className:"workspace-folder-name"},nr(e)),t.default.createElement("span",{className:"workspace-folder-count"},ws.get(e)||0))})):null),zs("\u5DE5\u4F5C\u533A")):null,t.default.createElement("section",{className:"list-section"},t.default.createElement("div",{className:"list-head"},t.default.createElement("span",{className:"col-index"},"#"),t.default.createElement("span",null,"\u5355\u96C6"),t.default.createElement("span",{className:"col-duration"},"\u65F6\u957F"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress"},"\u8FDB\u5EA6")),!Ko&&K&&Fr.length>0&&!St?t.default.createElement("div",{className:"folder-rows"},Fr.map(e=>t.default.createElement("button",{key:e.rel,className:"row folder-row",onClick:()=>Gt(e.rel),title:e.name},t.default.createElement("span",{className:"col-index row-index"},t.default.createElement(R,{name:"folder",size:16})),t.default.createElement("span",{className:"row-main"},t.default.createElement("span",{className:"row-text"},t.default.createElement("span",{className:"row-title"},e.name),t.default.createElement("span",{className:"row-meta"},e.count," \u4E2A\u97F3\u9891 \xB7 \u70B9\u8FDB\u53BB\u53EA\u770B\u8FD9\u4E2A\u6587\u4EF6\u5939"))),t.default.createElement("span",{className:"col-duration row-duration"},"\u203A"),t.default.createElement("span",{className:"col-star","aria-hidden":"true"}),t.default.createElement("span",{className:"col-progress","aria-hidden":"true"})))):null,Ko?t.default.createElement("div",{className:"empty"},"\u6B63\u5728\u8BFB\u53D6\u2026"):yt.length===0&&!(K&&Fr.length>0&&!St)?t.default.createElement("div",{className:"empty"},t.default.createElement("p",null,n.length===0?"\u5A92\u4F53\u5E93\u8FD8\u662F\u7A7A\u7684":"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u96C6"),t.default.createElement("p",{className:"empty-hint"},n.length===0?"\u6DFB\u52A0\u4E00\u4E2A\u5B58\u653E\u64AD\u5BA2\u97F3\u9891\u7684\u6587\u4EF6\u5939\uFF0CPodwave \u4F1A\u81EA\u52A8\u5217\u51FA\u6240\u6709\u5355\u96C6\u3002":K?`\u8FD9\u4E2A\u6587\u4EF6\u5939\u91CC\u6CA1\u6709\u76F4\u63A5\u653E\u5728\u8FD9\u91CC\u7684\u97F3\u9891${Fr.length?"\uFF0C\u70B9\u4E0A\u9762\u7684\u5B50\u6587\u4EF6\u5939\u8FDB\u53BB\u770B\u770B":"\u3002"}`:Pe&&Vt.length===0?"\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u8FD8\u6CA1\u6709\u6587\u4EF6\u5939\uFF0C\u53EF\u4EE5\u628A\u5DE6\u4FA7\u7684\u6587\u4EF6\u5939\u62D6\u8FDB\u6765\u6216\u70B9\u51FB\u6587\u4EF6\u5939\u5F69\u8272\u6309\u94AE\u5F52\u7C7B\u3002":"\u6362\u4E2A\u5173\u952E\u8BCD\u6216\u5207\u56DE\u5168\u90E8\u5355\u96C6\u3002"),n.length===0?t.default.createElement("button",{className:"btn primary",onClick:()=>Jo(!0)},"\u6DFB\u52A0\u6587\u4EF6\u5939"):null,n.length>0&&K?t.default.createElement("button",{className:"btn",onClick:()=>co("")},"\u6E05\u9664\u6587\u4EF6\u5939\u7B5B\u9009"):null,n.length>0&&Pe?t.default.createElement("button",{className:"btn",onClick:()=>Xt("")},"\u8FD4\u56DE\u5168\u90E8\u5355\u96C6"):null):!K&&da!=="none"&&fs.length>0?t.default.createElement("div",{className:"episode-groups"},fs.map(e=>{let r=!!ka[e.key];return t.default.createElement("div",{key:e.key,className:`episode-group ${r?"is-collapsed":""}`},t.default.createElement("button",{type:"button",className:"episode-group-head","data-tag-color":e.color||void 0,onClick:()=>Xr(s=>({...s,[e.key]:!s[e.key]}))},t.default.createElement("span",{className:"episode-group-chevron","aria-hidden":"true"},t.default.createElement(R,{name:"chevron-right",size:13})),e.color||e.key==="color:__default__"?t.default.createElement("span",{className:`episode-group-bar ${e.key==="color:__default__"?"is-default":""}`,"aria-hidden":"true"}):null,t.default.createElement("span",{className:"episode-group-title"},e.label),t.default.createElement("span",{className:"episode-group-count"},e.items.length," \u96C6")),r?null:t.default.createElement(si,{visible:e.items,progress:G,currentId:te?.id,playing:jt,batchMode:$r,selected:et,onOpenEpisode:pa,onToggleSelected:Rn,onToggleFavorite:ps}))})):t.default.createElement(si,{visible:yt,progress:G,currentId:te?.id,playing:jt,batchMode:$r,selected:et,onOpenEpisode:pa,onToggleSelected:Rn,onToggleFavorite:ps})))),No&&te&&!le?t.default.createElement(Ya,{transcript:me,status:qe,progress:Et?.progress,stage:Et?.stage,chunks:Et?.chunks,queued:Et?.queued,elapsed:wr,editingId:So,draft:Cr,onDraftChange:zr,onEditLine:es,onSaveLine:ts,onCancelEdit:()=>vo(null),onSplitLine:os,onMergeLine:rs,onValidate:ns,onResegment:as,issues:Sa,onCancel:nn,error:ko,position:gt,fontSize:br,onFontSize:jn,width:yo.width,height:yo.height,onResize:_n,onSeek:qt,onClose:()=>$o(!1),onStart:la,target:je,job:Dt,onChangeTarget:ds,onTranslate:ss,onRetranslate:is,onRetranslateLine:ls,onOpenSettings:()=>T("\u8BF7\u5728 DSH \u5DE6\u4FA7\u300C\u8BBE\u7F6E \u2192 Podwave\u300D\u4E2D\u4E00\u952E\u8C03\u6574\u65B9\u6848\u4E0E\u9009\u9879")}):null,fo?t.default.createElement("section",{className:"jobs-panel"},t.default.createElement("header",{className:"jobs-head"},t.default.createElement("h3",null,"\u4EFB\u52A1",Xn?` \xB7 ${Xn} \u8FDB\u884C\u4E2D`:"",Gn?` \xB7 ${Gn} \u6392\u961F`:""),t.default.createElement("button",{className:"mini-link",onClick:()=>_t(!1)},"\u5173\u95ED")),t.default.createElement("div",{className:"jobs-body"},Yn.length===0?t.default.createElement("p",{className:"jobs-empty"},"\u8FD8\u6CA1\u6709\u4EFB\u52A1\u3002\u70B9\u300C\u8F6C\u5199\u5B57\u5E55\u300D\uFF0C\u6216\u5728\u4E0B\u9762\u6279\u91CF\u8F6C\u5199\u672A\u8F6C\u5199\u7684\u5355\u96C6\u3002"):Yn.map(e=>t.default.createElement("div",{key:e.key,className:`job-row job-${e.status}`},t.default.createElement("div",{className:"job-main"},t.default.createElement("span",{className:"job-title"},e.episodeTitle||e.episodeId),t.default.createElement("span",{className:"job-meta"},ni(e)),e.status==="running"&&e.progress?.percent!=null?t.default.createElement("span",{className:"job-bar"},t.default.createElement("span",{style:{width:`${e.progress.percent}%`}})):null),t.default.createElement("div",{className:"job-actions"},["queued","running","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>sn(e,"cancel")},"\u53D6\u6D88"):null,e.status==="error"||e.status==="interrupted"||e.status==="cancelled"?t.default.createElement("button",{className:"mini-link",onClick:()=>sn(e,"retry")},"\u91CD\u8BD5"):null,["done","error","cancelled","interrupted"].includes(e.status)?t.default.createElement("button",{className:"mini-link",onClick:()=>sn(e,"clear")},"\u6E05\u9664"):null)))),t.default.createElement("footer",{className:"jobs-foot"},t.default.createElement("button",{className:"btn primary",disabled:!ar.length,onClick:()=>Ht(ar.map(e=>e.id))},"\u8F6C\u5199\u5F53\u524D\u89C6\u56FE\u672A\u8F6C\u5199\u7684 ",ar.length," \u96C6"),t.default.createElement("button",{className:"btn ghost",disabled:!et.length,onClick:()=>Ht(et)},"\u8F6C\u5199\u5DF2\u9009 ",et.length," \u96C6"))):null,t.default.createElement("footer",{className:"player"},t.default.createElement("div",{className:"seek-wrap",ref:Ir,role:"slider",tabIndex:0,"aria-label":"\u64AD\u653E\u8FDB\u5EA6","aria-valuemin":0,"aria-valuemax":Math.round(bt||0),"aria-valuenow":Math.round(gt||0),"aria-valuetext":`${nt(gt)} / ${nt(bt)}`,onPointerDown:Mi,onPointerMove:Ti,onPointerUp:bs,onPointerCancel:bs,onKeyDown:Di},t.default.createElement("div",{className:"seek-ticks","aria-hidden":"true"}),t.default.createElement("div",{className:"seek-track"},t.default.createElement("div",{className:"seek-fill",style:{width:`${bt?Math.min(100,Math.max(0,gt/bt*100)):0}%`}})),t.default.createElement("div",{className:"seek-thumb",style:{left:`${bt?Math.min(100,Math.max(0,gt/bt*100)):0}%`}})),t.default.createElement("div",{className:"player-body"},t.default.createElement("div",{className:"now"},te?t.default.createElement("button",{className:"now-open",onClick:()=>ut(te.id),"aria-label":"\u6253\u5F00\u5F53\u524D\u5355\u96C6\u8BE6\u60C5",title:"\u6253\u5F00\u8BE6\u60C5"},t.default.createElement(qr,{item:te,size:48}),t.default.createElement("div",{className:"now-text"},t.default.createElement("div",{className:"now-title",title:te.title},te.title),t.default.createElement("div",{className:"now-artist"},te.artist))):t.default.createElement("div",{className:"now-empty"},"\u9009\u62E9\u4E00\u96C6\u5F00\u59CB\u64AD\u653E")),t.default.createElement("div",{className:"transport"},t.default.createElement("button",{className:"icon-btn",title:"\u4E0A\u4E00\u96C6",onClick:()=>dn(-1)},t.default.createElement(R,{name:"prev"})),t.default.createElement("button",{className:"skip-btn",title:"\u540E\u9000 15 \u79D2",onClick:()=>ca(-15)},"\u221215"),t.default.createElement("button",{className:"play-btn",onClick:Ur,disabled:!te&&yt.length===0,title:"\u64AD\u653E/\u6682\u505C (\u7A7A\u683C)"},t.default.createElement(R,{name:jt?"pause":"play",size:20})),t.default.createElement("button",{className:"skip-btn",title:"\u524D\u8FDB 15 \u79D2",onClick:()=>ca(15)},"+15"),t.default.createElement("button",{className:"icon-btn",title:"\u4E0B\u4E00\u96C6",onClick:()=>dn(1)},t.default.createElement(R,{name:"next"}))),t.default.createElement("div",{className:"player-right"},t.default.createElement("button",{className:`subs-btn ${(le?go:No)?"active":""}`,disabled:!te,onClick:xi,title:(le?go:No)?"\u6536\u8D77\u5B57\u5E55\u9762\u677F":"\u5C55\u5F00\u5B57\u5E55\u9762\u677F"},t.default.createElement(R,{name:"wave",size:15}),t.default.createElement("span",null,me?"\u5B57\u5E55":qe==="queued"||qe==="running"?"\u8F6C\u5199\u4E2D":"\u8F6C\u5199")),t.default.createElement("span",{className:"time"},nt(gt)," / ",nt(bt)),t.default.createElement("span",{className:"rate-wrap"},t.default.createElement("button",{className:"rate-btn",onClick:()=>{Ho(!1),j(e=>!e)},title:"\u64AD\u653E\u901F\u5EA6","aria-haspopup":"menu","aria-expanded":Ae},Xe.rate,"\xD7"),Ae?t.default.createElement("span",{className:"rate-menu",role:"menu"},yl.map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":e===Xe.rate,className:e===Xe.rate?"is-on":"",onClick:()=>Ei(e)},e,"\xD7"))):null),t.default.createElement("span",{className:"sleep-wrap"},t.default.createElement("button",{className:`rate-btn sleep-btn ${X?"active":""}`,onClick:()=>{j(!1),Ho(e=>!e)},title:"\u7761\u7720\u5B9A\u65F6","aria-haspopup":"menu","aria-expanded":Uo},t.default.createElement(R,{name:"moon",size:14}),X?t.default.createElement("span",{className:"sleep-left"},nt(xa)):null),Uo?t.default.createElement("span",{className:"sleep-menu",role:"menu"},t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":!X&&Ve!==-1,className:!X&&Ve!==-1?"is-on":"",onClick:()=>pn("off")},"\u5173\u95ED"),[15,30,45,60].map(e=>t.default.createElement("button",{key:e,type:"button",role:"menuitemradio","aria-checked":Ve===e,className:Ve===e?"is-on":"",onClick:()=>pn(e)},e," \u5206\u949F")),t.default.createElement("button",{type:"button",role:"menuitemradio","aria-checked":Ve===-1,className:Ve===-1?"is-on":"",onClick:()=>pn("end")},"\u672C\u96C6\u7ED3\u675F")):null),t.default.createElement("button",{className:"icon-btn",onClick:Pi,title:"\u9759\u97F3"},t.default.createElement(R,{name:Xe.volume>0?"volume":"mute"})),t.default.createElement("input",{className:"volume",type:"range",min:0,max:1,step:.05,value:Xe.volume,onChange:e=>Va(Number(e.target.value)),"aria-label":"\u97F3\u91CF"})))),tn?t.default.createElement(bn,{folders:u,folderNames:v,items:n,onClose:()=>Jo(!1),onSubmit:Bi,onPick:Fi,onRemoveFolder:ys,onRescan:Oi,onDropFiles:xs}):null,$a?t.default.createElement("div",{className:"toast"},$a):null,ae!=="idle"&&!To&&!xt?t.default.createElement(yn,{lines:ra,draft:rn,displayMode:Pa,onDisplayMode:bi,status:ae,error:Ta,device:Da,count:ra.length,elapsed:Mr?Math.max(0,Math.round((Ea-Mr)/1e3)):0,fontSize:br,level:aa,hint:Er,onStop:Kn,onSave:ia,onClose:io}):null,t.default.createElement(ma,null),t.default.createElement("audio",{ref:ne,preload:"metadata",onPlay:()=>at(!0),onPause:()=>{at(!1);let e=ne.current;ue.current&&e&&e.currentTime>0&&!e.ended&&rr(ue.current.id,e.currentTime,e.duration||Ut.current,!0)},onTimeUpdate:Li,onLoadedMetadata:Ii,onEnded:Ai,onError:()=>{at(!1),T("\u8FD9\u4E2A\u6587\u4EF6\u65E0\u6CD5\u64AD\u653E")}}))}var o=vt(require("react"),1);var wa="0.20.0";var V="/podwave/api";async function ze(a){let i=await fetch(a),n=await i.json().catch(()=>({}));if(!i.ok)throw new Error(n.error||`\u8BF7\u6C42\u5931\u8D25 ${i.status}`);return n}async function We(a,i,n){let d=await fetch(a,{method:i,headers:{"content-type":"application/json"},body:JSON.stringify(n??{})}),u=await d.json().catch(()=>({}));if(!d.ok)throw new Error(u.error||`\u8BF7\u6C42\u5931\u8D25 ${d.status}`);return u}function Nl(a){let i=Math.max(0,Math.round(Number(a)||0)),n=Math.floor(i/3600),d=Math.floor(i%3600/60);return n>0?`${n} \u5C0F\u65F6 ${d} \u5206`:`${d} \u5206\u949F`}function po(a){let i=Number(a)||0;return i?i<1024**2?`${Math.round(i/1024)} KB`:i<1024**3?`${(i/1024**2).toFixed(1)} MB`:`${(i/1024**3).toFixed(1)} GB`:"0 B"}function di(a){return a?.totalBytes?`${a.items?.some(n=>!n.bytes)?"\u5DF2\u77E5\u5927\u5C0F\u7EA6":"\u7EA6\u9700\u4E0B\u8F7D"} ${po(a.totalBytes)}`:""}function $l(a){let i=a.mode==="local",n=a.items.map(d=>`\xB7 ${d.label}\uFF1A${d.bytes?po(d.bytes):d.note||"\u5927\u5C0F\u672A\u77E5"}`);return{title:i?"\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B\uFF1F":"\u5B89\u88C5\u57FA\u7840\u5DE5\u5177\uFF1F",message:[...n,di(a),i?"\u5B89\u88C5\u5B8C\u6210\u540E\u5C06\u9009\u7528\u672C\u673A\u63A8\u8350\u7684\u8F6C\u5199\u548C\u7FFB\u8BD1\u6A21\u578B\u3002":"\u4E0D\u5B89\u88C5 Python \u6216\u79BB\u7EBF\u6A21\u578B\u3002"].filter(Boolean).join(`
`),confirmLabel:"\u786E\u8BA4\u5B89\u88C5"}}async function Cl(a,i){let n=await ze(`${V}/setup/plan?source=${i}&mode=${a}`);if(n.mode!==a||n.source!==i||!Array.isArray(n.items)||a==="basic"&&n.items.some(d=>d.id!=="ffmpeg"))throw new Error("\u5B89\u88C5\u8BA1\u5212\u4E0D\u5339\u914D\uFF0C\u8BF7\u5237\u65B0\u8BBE\u7F6E\u9875\u540E\u91CD\u8BD5\u3002");if(n.blocked)throw new Error(n.blocked);return n.items.length?await lt($l(n))?(await We(`${V}/setup/install`,"POST",{source:i,mode:a}),"started"):"cancelled":"ready"}function ii({ok:a,optional:i,label:n,detail:d,bytes:u}){return o.default.createElement("li",{className:a?"setup-component ready":"setup-component"},o.default.createElement("span",{className:"setup-dot",style:!a&&i?{background:"var(--dim)"}:void 0}),o.default.createElement("span",{className:"setup-component-label"},n,i?"\uFF08\u53EF\u9009\uFF09":""),o.default.createElement("span",{className:"setup-component-detail",title:d},d),!a&&!i&&u?o.default.createElement("span",{className:"setup-component-size"},po(u)):null)}function zl(a){if(!a)return"";let i=new Date(a),n=d=>String(d).padStart(2,"0");return`${i.getFullYear()}-${n(i.getMonth()+1)}-${n(i.getDate())} ${n(i.getHours())}:${n(i.getMinutes())}`}function Sl(a){let i=a?.projectDir;return i?a?.projectKind==="workspace"?`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 models/\uFF08${i}\uFF09`:`\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u63D2\u4EF6\u76EE\u5F55\uFF08${i}\uFF09`:"\u6A21\u578B\u9ED8\u8BA4\u653E\u5728\u6570\u636E\u76EE\u5F55\u91CC"}function Ml(a){return a?.projectKind==="workspace"?"\u7528\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u7528\u9879\u76EE\u6587\u4EF6\u5939"}function Tl(a){return a?.custom?"\u81EA\u5B9A\u4E49\u4F4D\u7F6E":a?.projectDir&&a.dir===a.projectDir?a.projectKind==="workspace"?"\u5DE5\u4F5C\u533A\u6587\u4EF6\u5939":"\u9879\u76EE\u6587\u4EF6\u5939":a?.legacyDir&&a.dir===a.legacyDir?"\u539F\u6709\u7684 ~/.podwave/models":"\u9ED8\u8BA4\u4F4D\u7F6E"}var li=[{id:"cloud",title:"\u7701\u5FC3\u4E91\u7AEF",tag:"\u63A8\u8350",desc:"\u65E0\u9700\u4E0B\u8F7D\u672C\u5730\u6A21\u578B\u3002\u8BF7\u786E\u8BA4\u6240\u9009\u901A\u9053\u652F\u6301\u8BED\u97F3\u8BC6\u522B\u3002"},{id:"offline",title:"\u5B8C\u5168\u79BB\u7EBF\u514D\u8D39",tag:"\u96F6\u8D39\u7528",desc:"\u97F3\u9891\u4E0E\u5B57\u5E55\u4E0D\u51FA\u672C\u673A\uFF0C\u4F7F\u7528\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u4E0E\u672C\u5730\u7FFB\u8BD1\u6A21\u578B\u3002"},{id:"hybrid",title:"\u7701\u94B1\u6DF7\u5408",tag:"\u5747\u8861",desc:"\u672C\u5730\u514D\u8D39\u8F6C\u5199 + DSH \u5F53\u524D\u6A21\u578B\u9AD8\u8D28\u91CF\u7FFB\u8BD1\u3002"}];function Pn(){let{theme:a,mode:i,systemTheme:n,setMode:d}=Kr(),[u,g]=(0,o.useState)("api"),[v,k]=(0,o.useState)("auto"),[f,x]=(0,o.useState)("dsh"),[z,M]=(0,o.useState)(""),[w,O]=(0,o.useState)({defaultSelection:null,providers:[]}),[$,I]=(0,o.useState)(!1),[F,q]=(0,o.useState)("zh"),[Y,U]=(0,o.useState)(!0),[Z,he]=(0,o.useState)(!0),[Ie,ve]=(0,o.useState)(!0),[He,W]=(0,o.useState)(""),[we,ye]=(0,o.useState)(null),[Be,Ke]=(0,o.useState)("https://api.deepseek.com"),[re,ke]=(0,o.useState)("deepseek-chat"),[P,H]=(0,o.useState)(""),[se,Se]=(0,o.useState)([]),[_e,De]=(0,o.useState)(!1),[Je,Ze]=(0,o.useState)(""),[Fe,Bt]=(0,o.useState)(!1),[Qe,ee]=(0,o.useState)(""),[be,y]=(0,o.useState)([]),[G,Me]=(0,o.useState)(!0),[Re,ht]=(0,o.useState)("bilingual"),[Xe,pt]=(0,o.useState)("auto"),[Ae,j]=(0,o.useState)(!0),[pe,Ee]=(0,o.useState)(!1),[Ve,b]=(0,o.useState)(.78),[X,zt]=(0,o.useState)(18),[xa,_o]=(0,o.useState)(15),[Uo,Ho]=(0,o.useState)(780),[St,Vo]=(0,o.useState)(""),ur=(0,o.useRef)(0),[Jt,qo]=(0,o.useState)(!1),[ya,Ue]=(0,o.useState)(""),[gr,K]=(0,o.useState)(15),[co,Ge]=(0,o.useState)(!0),[Xt,Jr]=(0,o.useState)(6),[Gt,Yt]=(0,o.useState)(6),[wo,ct]=(0,o.useState)([]),[Te,Zt]=(0,o.useState)(null),[Ft,fr]=(0,o.useState)(""),[vr,ka]=(0,o.useState)(!1),[Xr,rt]=(0,o.useState)({asrModel:"",translateModel:""}),[ut,te]=(0,o.useState)(""),[Wo,jt]=(0,o.useState)(""),[at,gt]=(0,o.useState)(null),[Qt,bt]=(0,o.useState)({showSidebarPanel:!0}),[Mt,Ko]=(0,o.useState)({mode:"copy",orphans:0,orphanBytes:0}),[mr,tn]=(0,o.useState)([]),[Jo,Na]=(0,o.useState)(""),[Ye,$a]=(0,o.useState)(0),[Gr,me]=(0,o.useState)(0),[Tt,qe]=(0,o.useState)({files:0,bytes:0}),[xo,Yr]=(0,o.useState)(!1),[fe,st]=(0,o.useState)(null),hr=(0,o.useRef)(0),[Zr,br]=(0,o.useState)(null),[Qr,yo]=(0,o.useState)(null),[Rr,ea]=(0,o.useState)(!1),[uo,Ca]=(0,o.useState)("auto"),[Rt,Xo]=(0,o.useState)(!1),[wr,Go]=(0,o.useState)(!1),[ko,eo]=(0,o.useState)(null),[No,$o]=(0,o.useState)(!1),[go,to]=(0,o.useState)(""),[xr,za]=(0,o.useState)(""),[je,ie]=(0,o.useState)(""),yr=(0,o.useRef)(0),Ne=(0,o.useCallback)(l=>{za(l),window.clearTimeout(yr.current),yr.current=window.setTimeout(()=>za(""),2400)},[]),Dt=(0,o.useCallback)(async()=>{try{let c=(await navigator.mediaDevices.enumerateDevices()).filter(N=>N.kind==="audioinput");return y(c),c}catch{return[]}},[]),wt=(0,o.useCallback)(async()=>{try{let[l,c,N,ce,ft,mo,Lr,Pa,Ro,ne,so,Ir]=await Promise.all([ze(`${V}/history`),ze(`${V}/live/history`).catch(()=>({items:[]})),ze(`${V}/models`),ze(`${V}/translate/settings`),ze(`${V}/ui-settings`),ze(`${V}/transcribe/settings`),ze(`${V}/import/settings`),ze(`${V}/setup`),ze(`${V}/update`),ze(`${V}/live`),ze(`${V}/xyz/cache`).catch(()=>({files:0,bytes:0})),ze(`${V}/dsh/models`).catch(()=>({defaultSelection:null,providers:[]}))]);O({defaultSelection:Ir?.defaultSelection||null,providers:Array.isArray(Ir?.providers)?Ir.providers:[]}),qe({files:Number(so?.files)||0,bytes:Number(so?.bytes)||0}),st(Pa),eo(Ro),Pa?.job?.status==="running"&&Go(!0),Ko({mode:Lr.mode||"copy",orphans:Lr.orphans||0,orphanBytes:Lr.orphanBytes||0}),bt({showSidebarPanel:ft?.showSidebarPanel!==!1}),he(ft?.autoShowTranslation!==!1),qo(ft?.advancedOpen===!0),Ue((mo.hotwords||[]).join(" ")),K(mo.chunkMinutes||15),Ge(mo.diarize!==!1),Jr(Number.isFinite(Number(mo.concurrency))?Number(mo.concurrency):6),g(mo.provider||"api"),k(mo.asrChannel||"auto"),ve(mo.realtime!==!1),ee(ne?.deviceId||""),Me(ne?.saveOnStop!==!1),ht(["original","bilingual","translation"].includes(ne?.displayMode)?ne.displayMode:"bilingual"),pt(ne?.source||"auto"),j(ne?.tap?.supported!==!1),Ee(!!ne?.draft?.available),Number.isFinite(Number(ne?.opacity))&&b(Number(ne.opacity)),Number.isFinite(Number(ne?.fontSize))&&zt(Number(ne.fontSize)),Number.isFinite(Number(ne?.translationFontSize))&&_o(Number(ne.translationFontSize)),Number.isFinite(Number(ne?.width))&&Ho(Number(ne.width)),Dt(),tn(l.items||[]),Na(l.dir||""),$a(Number(l.bytes)||0),me(Array.isArray(c?.items)?c.items.length:0),ct(N.models||[]),Zt(N.storage||null),fr(N.storage?.dir||""),rt(N.config||{asrModel:"",translateModel:""}),gt(N.transcribe||null),te(N.config?.asrModel||""),jt(N.config?.translateModel||""),ye(ce),x(ce.provider||"dsh"),M(ce.dshRoute||""),q(ce.target==="en"?"en":"zh"),U(ce.autoAfterTranscribe!==!1),Ke(ce.apiBase||"https://api.deepseek.com"),ke(ce.apiModel||"deepseek-chat"),H(""),Yt(Number.isFinite(Number(ce.concurrency))?Number(ce.concurrency):6),ie(""),ce.provider==="api"&&We(`${V}/translate/models`,"POST",{base:ce.apiBase,key:void 0}).then(ue=>{let Ar=Array.isArray(ue?.models)?ue.models:[];Se(Ar),Ze(Ar.length?`\u5DF2\u53D1\u73B0 ${Ar.length} \u4E2A\u6A21\u578B`:"")}).catch(()=>{})}catch(l){ie(l.message)}},[Dt]);(0,o.useEffect)(()=>{wt()},[wt]);let kr=!!fe;(0,o.useEffect)(()=>{if(!kr)return;let l=++hr.current;l!==1&&(yo(null),ze(`${V}/setup`).then(c=>{l===hr.current&&st(c)}).catch(()=>{}))},[kr,u,f,ut,Wo,Te?.dir]),(0,o.useEffect)(()=>{let l=!1,c=u==="local"||f==="local";if(br(null),!!c)return ze(`${V}/setup/plan?source=${uo}&mode=local`).then(N=>{l||br(N)}).catch(()=>{}),()=>{l=!0}},[uo,u,f,fe?.job?.status,Te?.dir]),(0,o.useEffect)(()=>{if(!wr&&fe?.job?.status!=="running")return;let l=window.setInterval(async()=>{try{let c=await ze(`${V}/setup`);st(c),c.job?.status!=="running"&&(Go(!1),wt())}catch{}},2500);return()=>window.clearInterval(l)},[wr,fe?.job?.status,wt]);let on=u==="api"&&f==="dsh"?"cloud":u==="local"&&f==="local"?"offline":u==="local"&&f==="dsh"?"hybrid":"custom",rn=async l=>{if(!He){W(l),ie("");try{let c=await We(`${V}/preset`,"POST",{preset:l});c.transcribe&&(g(c.transcribe.provider||"api"),c.transcribe.runtime&&gt(c.transcribe.runtime)),c.translate&&(ye(c.translate),x(c.translate.provider||"dsh"),U(c.translate.autoAfterTranscribe!==!1)),c.models&&(rt(c.models.config||{asrModel:"",translateModel:""}),te(c.models.config?.asrModel||""),jt(c.models.config?.translateModel||""),ct(c.models.models||[]),Zt(c.models.storage||null));let N=li.find(ce=>ce.id===l)?.title||l;Ne(`\u5DF2\u5207\u6362\u5230\u300C${N}\u300D`)}catch(c){ie(c.message)}finally{W("")}}},oo=async(l,c="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ie("");try{let N=await We(`${V}/transcribe/settings`,"PUT",l);N.provider&&g(N.provider),N.asrChannel&&k(N.asrChannel),typeof N.realtime=="boolean"&&ve(N.realtime),typeof N.diarize=="boolean"&&Ge(N.diarize),Number.isFinite(Number(N.chunkMinutes))&&K(Number(N.chunkMinutes)),Number.isFinite(Number(N.concurrency))&&Jr(Number(N.concurrency)),Array.isArray(N.hotwords)&&Ue(N.hotwords.join(" ")),N.runtime&&gt(N.runtime),c&&Ne(c)}catch(N){ie(N.message)}},ro=async(l,c="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ie("");try{let N=await We(`${V}/translate/settings`,"PUT",l);return ye(N),x(N.provider||"dsh"),typeof N.dshRoute=="string"&&M(N.dshRoute),q(N.target==="en"?"en":"zh"),U(N.autoAfterTranscribe!==!1),N.apiBase&&Ke(N.apiBase),N.apiModel&&ke(N.apiModel),Number.isFinite(Number(N.concurrency))&&Yt(Number(N.concurrency)),c&&Ne(c),N}catch(N){return ie(N.message),null}},Nr=async(l,c="")=>{try{let N=await We(`${V}/ui-settings`,"PUT",l);typeof N?.showSidebarPanel=="boolean"&&bt({showSidebarPanel:N.showSidebarPanel}),typeof N?.autoShowTranslation=="boolean"&&he(N.autoShowTranslation),typeof window<"u"&&window.dispatchEvent(new CustomEvent("podwave:ui-settings",{detail:N})),c&&Ne(c)}catch(N){ie(N.message)}},Yo=async(l,c="\u5DF2\u81EA\u52A8\u4FDD\u5B58")=>{ie("");try{let N=await We(`${V}/live/settings`,"PUT",l);typeof N.saveOnStop=="boolean"&&Me(N.saveOnStop),["original","bilingual","translation"].includes(N.displayMode)&&ht(N.displayMode),N.source&&pt(N.source),typeof N.deviceId=="string"&&ee(N.deviceId),c&&Ne(c)}catch(N){ie(N.message)}},Zo=async()=>{let l=P.trim();if(!l)return;to("key");let c=await ro({apiKey:l},"API Key \u5DF2\u4FDD\u5B58");to(""),c&&(H(""),ze(`${V}/transcribe/settings`).then(N=>{N?.runtime&&gt(N.runtime)}).catch(()=>{}))},Et=async(l=Be,c=re)=>{let N=String(l||"").trim(),ce=String(c||"").trim(),ft={};N&&(ft.apiBase=N),ce&&ce!=="__saved"&&(ft.apiModel=ce),Object.keys(ft).length&&await ro(ft,"\u7F51\u5173\u8BBE\u7F6E\u5DF2\u4FDD\u5B58")},ta=async()=>{let l=ya.split(/[\s,，、]+/).map(c=>c.trim()).filter(Boolean).slice(0,500);await oo({hotwords:l},"\u70ED\u8BCD\u5DF2\u4FDD\u5B58")},fo=async l=>{ie("");try{let c=await We(`${V}/models`,"PUT",l);rt(c.config),te(c.config?.asrModel||""),jt(c.config?.translateModel||""),ct(c.models||[]),gt(c.transcribe||null),c.translate&&ye(c.translate),Ne("\u6A21\u578B\u5DF2\u5207\u6362")}catch(c){ie(c.message)}},_t=l=>{Number.isFinite(Number(l.opacity))&&b(Number(l.opacity)),Number.isFinite(Number(l.fontSize))&&zt(Number(l.fontSize)),Number.isFinite(Number(l.translationFontSize))&&_o(Number(l.translationFontSize)),Number.isFinite(Number(l.width))&&Ho(Number(l.width)),window.clearTimeout(ur.current),ur.current=window.setTimeout(()=>{We(`${V}/live/settings`,"PUT",l).catch(c=>ie(c.message))},300)},Pt=async()=>{Vo("\u6B63\u5728\u8BF7\u6C42\u97F3\u9891\u8BBE\u5907\u6743\u9650\u2026");try{let c=await navigator.mediaDevices.getUserMedia({audio:!0});for(let N of c.getTracks())N.stop()}catch(c){Vo(`\u65E0\u6CD5\u8BFB\u53D6\u97F3\u9891\u8BBE\u5907\uFF1A${c.message||c}`);return}let l=await Dt();Vo(l.length?`\u627E\u5230 ${l.length} \u4E2A\u97F3\u9891\u8F93\u5165\u8BBE\u5907`:"\u672A\u53D1\u73B0\u97F3\u9891\u8F93\u5165\u8BBE\u5907")},Co=async(l="basic")=>{if(!(xt||Rt)){ie(""),Xo(!0);try{let c=await Cl(l,uo);if(c==="cancelled")return;if(c==="ready"){st(await ze(`${V}/setup`)),Ne(l==="local"?"\u79BB\u7EBF\u7EC4\u4EF6\u5DF2\u9F50\u5168\uFF0C\u65E0\u9700\u4E0B\u8F7D":"\u57FA\u7840\u5DE5\u5177\u5DF2\u9F50\u5168\uFF0C\u65E0\u9700\u4E0B\u8F7D");return}Go(!0),yo(null);let N=await ze(`${V}/setup`);st(N),N.job?.status==="running"&&Ne(l==="local"?"\u5F00\u59CB\u4E0B\u8F7D\u79BB\u7EBF\u8FD0\u884C\u73AF\u5883\u4E0E\u6A21\u578B\u2026":"\u5F00\u59CB\u5B89\u88C5\u57FA\u7840\u5DE5\u5177\u2026")}catch(c){ie(c.message)}finally{Xo(!1)}}},$r=async()=>{try{await We(`${V}/setup/cancel`,"POST",{}),Ne("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u5B89\u88C5")}catch(l){ie(l.message)}},oa=async()=>{let l=hr.current;ea(!0);try{let c=await ze(`${V}/setup/verify`);if(l!==hr.current)return;yo(c),Ne(c.ok?"\u5FC5\u9700\u9879\u68C0\u67E5\u901A\u8FC7":"\u90E8\u5206\u5FC5\u9700\u9879\u672A\u901A\u8FC7")}catch(c){Ne(c.message||"\u68C0\u67E5\u5931\u8D25")}finally{ea(!1)}},et=async()=>{try{let l=await ze(`${V}/setup/diagnose`),c=JSON.stringify(l,null,2);try{await navigator.clipboard.writeText(c)}catch{let N=document.createElement("textarea");N.value=c,N.style.position="fixed",N.style.opacity="0",document.body.appendChild(N),N.select(),document.execCommand("copy"),N.remove()}Ne("\u8BCA\u65AD\u4FE1\u606F\u5DF2\u590D\u5236")}catch(l){Ne(l.message||"\u590D\u5236\u5931\u8D25")}},zo=async()=>{I(!0);try{let[l,c,N]=await Promise.all([ze(`${V}/dsh/models?force=1`),ze(`${V}/transcribe/settings`).catch(()=>null),ze(`${V}/translate/settings`).catch(()=>null)]);O({defaultSelection:l?.defaultSelection||null,providers:Array.isArray(l?.providers)?l.providers:[]}),c?.runtime&&gt(c.runtime),c?.asrChannel&&k(c.asrChannel),N&&ye(N),Ne("\u5DF2\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868")}catch(l){ie(l.message||"\u540C\u6B65 DSH \u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{I(!1)}},So=async()=>{De(!0),Ze("");try{let l=await We(`${V}/translate/models`,"POST",{base:Be,key:P.trim()||void 0}),c=Array.isArray(l?.models)?l.models:[];Se(c),Ze(c.length?`\u5DF2\u53D1\u73B0 ${c.length} \u4E2A\u6A21\u578B`:"\u8BE5\u5730\u5740\u672A\u8FD4\u56DE\u6A21\u578B\u5217\u8868\uFF0C\u53EF\u624B\u52A8\u8F93\u5165")}catch(l){Ze(l.message||"\u83B7\u53D6\u6A21\u578B\u5217\u8868\u5931\u8D25")}finally{De(!1)}},vo=async(l,c=!0,N=!1)=>{ka(!0),ie("");try{let ce=await We(`${V}/models/dir`,"POST",{dir:l,move:c,shortcut:N,expectedDir:Te?.dir});Zt(ce.storage||null),ct(ce.models||[]),fr(ce.storage?.dir||"");let ft=(ce.moved||[]).length;Ne(ft?`\u5DF2\u8FC1\u79FB ${ft} \u4E2A\u6A21\u578B`:"\u6A21\u578B\u76EE\u5F55\u5DF2\u66F4\u65B0")}catch(ce){ie(ce.message)}finally{ka(!1)}},Cr=async l=>{to(`model:${l}`),ie("");try{let c=await We(`${V}/models/remove`,"POST",{name:l,expectedDir:Te?.dir});Zt(c||null),ct(c.models||[]),Ne(`\u5DF2\u5220\u9664 ${l}`)}catch(c){ie(c.message)}finally{to("")}},zr=async l=>{ie("");try{let c=await We(`${V}/import/settings`,"PUT",{mode:l});Ko(N=>({...N,mode:c.mode})),Ne("\u5BFC\u5165\u65B9\u5F0F\u5DF2\u4FDD\u5B58")}catch(c){ie(c.message)}},Sa=async()=>{if(Mt.orphans&&await lt({title:"\u6E05\u7406\u5BFC\u5165\u526F\u672C",message:`\u6E05\u7406 ${Mt.orphans} \u4E2A\u672A\u5F15\u7528\u7684\u5BFC\u5165\u526F\u672C\uFF1F\u4E0D\u4F1A\u5F71\u54CD\u6E90\u6587\u4EF6\u3002`,confirmLabel:"\u6E05\u7406"})){to("imports");try{let l=await We(`${V}/imports/orphans`,"DELETE",{});Ko(c=>({...c,orphans:0,orphanBytes:0})),Ne(`\u5DF2\u6E05\u7406 ${l.removed||0} \u4E2A\u526F\u672C`)}catch(l){ie(l.message)}finally{to("")}}},Ma=async()=>{$o(!0);try{eo(await ze(`${V}/update?force=1`))}catch{Ne("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5")}finally{$o(!1)}},ae=()=>{let l=!Jt;qo(l),We(`${V}/ui-settings`,"PUT",{advancedOpen:l}).catch(()=>{})},it=wo.length?wo:[{name:Xr.asrModel||"moss-transcribe-diarize",kind:"asr",ready:!!at?.modelReady},{name:Xr.translateModel||"hy-mt3-1.8b-4bit",kind:"translate",ready:!!we?.localReady}],ra=l=>l.kind||(/asr|sensevoice|sherpa|moss/i.test(l.name)?"asr":/^hy-mt/i.test(l.name)?"translate":""),Mo=it.filter(l=>ra(l)==="asr"&&l.ready!==!1),Ta=it.filter(l=>ra(l)==="translate"&&l.ready!==!1),ao=(l,c)=>{if(!c||l.some(ce=>ce.name===c))return l;let N=it.find(ce=>ce.name===c);return[{name:c,ready:N?N.ready!==!1:!1,kind:N?.kind||"",missing:!0},...l]},Da=ao(Mo.length?Mo:it,ut),Sr=ao(Ta.length?Ta:it,Wo),Mr=!!(at?.installed&&at?.modelReady),Qo=!!we?.localReady,Ea=fe?.components?.find(l=>l.id==="ffmpeg"),Tr=Ea?.ready===!1,aa=u==="local"&&!Mr||f==="local"&&!Qo,Dr=!!(we?.hasApiKey||at?.api?.hasKey),Er=Array.isArray(at?.asrChannels)?at.asrChannels:[],Lt=at?.activeAsrChannel||null,To=!!(at?.api?.hasKey||Lt),no=we?.dshDefaultLabel||(w.defaultSelection?`${w.defaultSelection.provider} / ${w.defaultSelection.model}`:""),It=!z||w.providers.some(l=>l.models?.some(c=>c.value===z)),Pr=!!(wa&&fe?.version&&fe.version!==wa),xt=!!(wr||fe?.job?.status==="running");return o.default.createElement("div",{className:"podwave-root podwave-settings-host","data-pw-theme":a,style:{height:"auto",overflow:"visible"}},o.default.createElement("style",null,Ga),o.default.createElement(ma,null),o.default.createElement("div",{className:"podwave-settings"},o.default.createElement("header",{className:"settings-head"},o.default.createElement("h1",null,"Podwave"),o.default.createElement("p",null,"\u6240\u6709\u4FEE\u6539\u81EA\u52A8\u4FDD\u5B58\uFF0C\u7ACB\u5373\u751F\u6548\u3002")),Pr?o.default.createElement("div",{className:"settings-stale"},"\u63D2\u4EF6\u5DF2\u66F4\u65B0\u5230 v",wa,"\uFF0C\u5F53\u524D\u8FD0\u884C\u7684\u540E\u53F0\u4ECD\u662F v",fe.version,"\u3002",o.default.createElement("strong",null,"\u91CD\u542F DSH")," \u540E\u6240\u6709\u65B0\u4F18\u5316\u5C06\u5B8C\u5168\u751F\u6548\u3002"):null,je?o.default.createElement("div",{className:"banner error",onClick:()=>ie("")},je):null,xr?o.default.createElement("div",{className:"settings-message"},xr):null,o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5916\u89C2\u6A21\u5F0F"),o.default.createElement("p",{className:"settings-hint"},"\u5207\u6362\u6D45\u8272\u3001\u6DF1\u8272\u6216\u81EA\u52A8\u8DDF\u968F\u7CFB\u7EDF\u5916\u89C2\uFF0C\u4E3B\u754C\u9762\u4E0E\u8BBE\u7F6E\u9875\u5B9E\u65F6\u540C\u6B65\u3002"),o.default.createElement("div",{className:"theme-cards",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F"},o.default.createElement("button",{type:"button",className:`theme-card ${i==="light"?"is-active":""}`,"aria-pressed":i==="light",onClick:()=>{d("light"),Ne("\u5DF2\u5207\u6362\u5230\u6D45\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-l"}),o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"}),o.default.createElement("div",{className:"sw-bar is-c"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6D45\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u62C9\u4E1D\u6696\u7070\u9762\u677F\uFF0C\u65E5\u95F4\u9AD8\u6E05\u6670"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="dark"?"is-active":""}`,"aria-pressed":i==="dark",onClick:()=>{d("dark"),Ne("\u5DF2\u5207\u6362\u5230\u6DF1\u8272\u6A21\u5F0F")}},o.default.createElement("div",{className:"theme-swatch","aria-hidden":"true"},o.default.createElement("div",{className:"sw-dark-l"}),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}),o.default.createElement("div",{className:"sw-bar is-c-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u6DF1\u8272\u6A21\u5F0F"),o.default.createElement("span",null,"\u9633\u6781\u77F3\u58A8\u6697\u9762\uFF0C\u591C\u95F4\u4F4E\u7729\u5149"))),o.default.createElement("button",{type:"button",className:`theme-card ${i==="system"?"is-active":""}`,"aria-pressed":i==="system",onClick:()=>{d("system"),Ne("\u5DF2\u5207\u6362\u4E3A\u8DDF\u968F\u7CFB\u7EDF")}},o.default.createElement("div",{className:"theme-swatch sw-sys","aria-hidden":"true"},o.default.createElement("div",{className:"sw-light-r"},o.default.createElement("div",{className:"sw-bar is-a"}),o.default.createElement("div",{className:"sw-bar is-b"})),o.default.createElement("div",{className:"sw-dark-r"},o.default.createElement("div",{className:"sw-bar is-a-dark"}),o.default.createElement("div",{className:"sw-bar is-b-dark"}))),o.default.createElement("div",{className:"theme-card-txt"},o.default.createElement("strong",null,"\u8DDF\u968F\u7CFB\u7EDF"),o.default.createElement("span",null,"\u5F53\u524D\u7CFB\u7EDF\u4E3A",n==="dark"?"\u6DF1\u8272":"\u6D45\u8272"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u4F7F\u7528\u65B9\u5F0F\uFF08\u4E00\u952E\u914D\u7F6E\uFF09"),o.default.createElement("p",{className:"settings-hint"},"\u9009\u4E00\u79CD\u6700\u987A\u624B\u7684\u65B9\u5F0F\uFF0C\u8F6C\u5199\u548C\u7FFB\u8BD1\u4F1A\u81EA\u52A8\u914D\u5408\u597D\u3002"),o.default.createElement("div",{className:"preset-grid"},li.map(l=>{let c=on===l.id;return o.default.createElement("button",{key:l.id,type:"button",className:`preset-card ${c?"is-active":""}`,disabled:!!He,onClick:()=>rn(l.id)},o.default.createElement("div",{className:"preset-head"},o.default.createElement("span",{className:"preset-title"},l.title),o.default.createElement("span",{className:`preset-tag ${c?"is-active":""}`},c?"\u5F53\u524D":l.tag)),o.default.createElement("p",{className:"preset-desc"},l.desc))})),o.default.createElement("div",{className:"preset-summary"},o.default.createElement("span",null,"\u8F6C\u5199\uFF1A",u==="local"?Mr?`\u672C\u5730 ${at?.modelName||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u6A21\u578B\u672A\u5C31\u7EEA":To?`${Lt?.label||"DSH \u4E91\u7AEF\u8BC6\u522B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672A\u68C0\u6D4B\u5230 DSH \u8BED\u97F3\u901A\u9053"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u7FFB\u8BD1\uFF1A",f==="dsh"?we?.dshReady?`DSH\uFF08${we.dshLabel}\uFF09`:"DSH \u6A21\u578B\uFF08\u5F85\u9009\u62E9\uFF09":f==="local"?Qo?`\u672C\u5730 ${we?.localModel||"\u6A21\u578B"}\uFF08\u5DF2\u5C31\u7EEA\uFF09`:"\u672C\u5730\u7FFB\u8BD1\u672A\u5C31\u7EEA":`\u81EA\u5B9A\u4E49 API\uFF08${re}\uFF09`)),Tr||aa||xt?o.default.createElement("div",{className:"settings-actions"},Tr&&!xt?o.default.createElement("button",{type:"button",className:"settings-btn",disabled:Rt,onClick:()=>Co("basic")},"\u4EC5\u5B89\u88C5 ffmpeg / ffprobe"):null,aa&&!xt?o.default.createElement("button",{type:"button",className:"settings-btn",disabled:Rt,onClick:()=>Co("local")},"\u4E00\u952E\u5B89\u88C5\u79BB\u7EBF\u80FD\u529B"):null,xt?o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:$r},"\u53D6\u6D88\u5B89\u88C5"):o.default.createElement("span",{className:"settings-status"},aa?`\u79BB\u7EBF\u5B89\u88C5\uFF1A${Zr?.mode==="local"&&di(Zr)||"\u5B89\u88C5 Python \u8FD0\u884C\u73AF\u5883\u4E0E\u63A8\u8350\u672C\u5730\u6A21\u578B"}`:`${Ea.detail}\uFF0C\u4E0D\u4E0B\u8F7D\u79BB\u7EBF\u6A21\u578B`)):null,fe?.job&&(xt||fe.job.error)?o.default.createElement("div",{className:"setup-job"},o.default.createElement("div",{className:"setup-job-line"},o.default.createElement("span",null,fe.job.stage||fe.job.status),o.default.createElement("span",null,fe.job.progress||0,"% \xB7 ",po(fe.job.bytes)," / ",po(fe.job.expected))),o.default.createElement("div",{className:"setup-progress"},o.default.createElement("span",{style:{width:`${fe.job.progress||0}%`}})),fe.job.error?o.default.createElement("p",{className:"settings-empty"},"\u5931\u8D25\uFF1A",fe.job.error):null):null,o.default.createElement("div",{className:"settings-fields",style:{marginTop:14}},o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u8F6C\u5199\u6A21\u578B"),u==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:ut,onChange:l=>fo({asrModel:l.target.value})},Da.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},Mr?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:v,onChange:l=>{let c=l.target.value;k(c),oo({asrChannel:c},"\u8F6C\u5199\u901A\u9053\u5DF2\u5207\u6362")}},o.default.createElement("option",{value:"auto"},"\u8DDF\u968F DSH \u6240\u9009\u8BED\u97F3\u6A21\u578B",v==="auto"&&Lt?`\uFF08${Lt.label}\uFF09`:"\uFF08\u4E0D\u81EA\u52A8\u6362\u901A\u9053\uFF09"),v!=="auto"&&!Er.some(l=>l.id===v)?o.default.createElement("option",{value:v},v,"\uFF08\u5F53\u524D\u4E0D\u53EF\u7528\uFF09"):null,Er.map(l=>o.default.createElement("option",{key:l.id,value:l.id},l.label))),o.default.createElement("span",{className:"settings-status",title:at?.asrError||void 0},To?"\u5DF2\u5C31\u7EEA":"\u6240\u9009\u901A\u9053\u4E0D\u53EF\u7528"))),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u6A21\u578B"),f==="local"?o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:Wo,onChange:l=>fo({translateModel:l.target.value})},Sr.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u672A\u5C31\u7EEA\uFF09":""))),o.default.createElement("span",{className:"settings-status"},Qo?"\u672C\u5730\u5C31\u7EEA":"\u9700\u5B89\u88C5")):f==="api"?o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"settings-status",style:{flex:1}},"\u81EA\u5B9A\u4E49\u7F51\u5173\uFF08",re,"\uFF09"),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>{Jt||ae()}},"\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539")):o.default.createElement(o.default.Fragment,null,o.default.createElement("select",{value:z,onChange:l=>{let c=l.target.value;M(c),ro({provider:"dsh",dshRoute:c},c?"\u5DF2\u56FA\u5B9A DSH \u7FFB\u8BD1\u6A21\u578B":"\u5DF2\u8BBE\u4E3A\u8DDF\u968F DSH \u9ED8\u8BA4\u6A21\u578B")}},o.default.createElement("option",{value:""},"\u8DDF\u968F DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B",no?`\uFF08${no}\uFF09`:""),!It&&z?o.default.createElement("option",{value:z},z,"\uFF08\u5DF2\u4FDD\u5B58\uFF09"):null,w.providers.map(l=>o.default.createElement("optgroup",{key:l.id,label:l.name},l.models.map(c=>o.default.createElement("option",{key:c.value,value:c.value},c.name!==c.id?`${c.name} (${c.id})`:c.id))))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",disabled:$,onClick:zo},$?"\u540C\u6B65\u4E2D\u2026":"\u5237\u65B0\u6A21\u578B"))))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B57\u5E55\u4E0E\u7FFB\u8BD1"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u76EE\u6807\u8BED\u8A00"),o.default.createElement("select",{value:F,onChange:l=>{let c=l.target.value==="en"?"en":"zh";q(c),ro({target:c},"\u76EE\u6807\u8BED\u8A00\u5DF2\u66F4\u65B0"),Nr({translateTarget:c})}},o.default.createElement("option",{value:"zh"},"\u4E2D\u6587\uFF08\u5916\u8BED\u81EA\u52A8\u8BD1\u6210\u4E2D\u6587\uFF09"),o.default.createElement("option",{value:"en"},"English\uFF08\u4E2D\u6587\u81EA\u52A8\u8BD1\u6210\u82F1\u6587\uFF09"))),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Y,onChange:l=>{let c=l.target.checked;U(c),ro({autoAfterTranscribe:c})}}),o.default.createElement("span",null,"\u5916\u8BED\u64AD\u5BA2\u8F6C\u5199\u5B8C\u81EA\u52A8\u7FFB\u8BD1\uFF08\u4E2D\u6587\u64AD\u5BA2\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u4E0D\u7528\u518D\u624B\u52A8\u70B9\u7FFB\u8BD1\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Z,onChange:l=>{let c=l.target.checked;he(c),Nr({autoShowTranslation:c},"\u5DF2\u81EA\u52A8\u4FDD\u5B58")}}),o.default.createElement("span",null,"\u6253\u5F00\u5DF2\u6709\u8BD1\u6587\u7684\u5355\u96C6\u65F6\u9ED8\u8BA4\u5C55\u793A\u53CC\u8BED\u5B57\u5E55")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Ie,onChange:l=>{let c=l.target.checked;ve(c),oo({realtime:c})}}),o.default.createElement("span",null,"\u8FB9\u64AD\u8FB9\u51FA\u5B57\u5E55\uFF08\u4E91\u7AEF\u8F6C\u5199\u6A21\u5F0F\u4E0B\uFF0C\u64AD\u653E\u65F6\u6309\u8FDB\u5EA6\u6EDA\u52A8\u8BC6\u522B\uFF09")))),o.default.createElement("section",{className:"settings-card"},o.default.createElement("h2",null,"\u5B9E\u65F6\u5B57\u5E55\uFF08\u542C\u7535\u8111\u58F0\u97F3\uFF09"),o.default.createElement("p",{className:"settings-hint"},Ae?"macOS 14.2+ \u76F4\u63A5\u76D1\u542C\u7CFB\u7EDF\u58F0\u97F3\uFF0C\u65E0\u9700\u865A\u62DF\u58F0\u5361\u3002\u5B57\u5E55\u6846\u53EF\u76F4\u63A5\u62D6\u8FB9\u7F18\u6216\u53F3\u4E0B\u89D2\u6539\u5927\u5C0F\uFF08\u53CC\u51FB\u53F3\u4E0B\u89D2\u6062\u590D\u81EA\u52A8\u9AD8\u5EA6\uFF09\uFF0C\u60AC\u505C\u70B9 \u2699 \u53EF\u968F\u65F6\u5207\u663E\u793A\u5185\u5BB9\u3002":"\u542C\u7535\u8111\u6B63\u5728\u64AD\u653E\u7684\u89C6\u9891\u3001\u76F4\u64AD\u6216\u4F1A\u8BAE\uFF0C\u9700\u8981\u914D\u5408\u865A\u62DF\u58F0\u5361\uFF08\u53EF\u5728\u4E0B\u65B9\u9AD8\u7EA7\u8BBE\u7F6E\u4E2D\u9009\u8BBE\u5907\uFF09\u3002"),o.default.createElement("div",{className:"preset-summary",style:{marginBottom:12,alignItems:"center"}},o.default.createElement("span",null,"\u91C7\u96C6\uFF1A",Ae?"\u7CFB\u7EDF\u97F3\u9891\u76F4\u91C7\uFF08\u5DF2\u652F\u6301\uFF09":"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE"),o.default.createElement("span",null,"\xB7"),o.default.createElement("span",null,"\u77AC\u65F6\u6EDA\u5B57\u8349\u7A3F\uFF1A",pe?"\u5DF2\u542F\u7528\uFF08\u672C\u5730 SenseVoice\uFF09":"\u672A\u5B89\u88C5 SenseVoice\uFF0C\u4F7F\u7528\u4E91\u7AEF\u76F4\u51FA"),Ae?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>We(`${V}/live/open-privacy`,"POST",{}).catch(()=>{}),title:"\u524D\u5F80 macOS \u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u5F55\u5C4F\u4E0E\u7CFB\u7EDF\u5F55\u97F3"},"\u6253\u5F00\u7CFB\u7EDF\u5F55\u97F3\u6743\u9650\u8BBE\u7F6E"):null),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u663E\u793A\u5185\u5BB9"),o.default.createElement("select",{value:Re,onChange:l=>{let c=l.target.value;ht(c),Yo({displayMode:c},"\u5B57\u5E55\u663E\u793A\u6A21\u5F0F\u5DF2\u66F4\u65B0")}},o.default.createElement("option",{value:"bilingual"},"\u539F\u6587 + \u8BD1\u6587\uFF08\u53CC\u8BED\uFF09"),o.default.createElement("option",{value:"original"},"\u4EC5\u663E\u793A\u539F\u6587\uFF08\u66F4\u5FEB\uFF0C\u4E0D\u8C03\u7528\u7FFB\u8BD1\uFF09"),o.default.createElement("option",{value:"translation"},"\u4EC5\u663E\u793A\u8BD1\u6587\uFF08\u65E0\u8BD1\u6587\u65F6\u5E73\u6ED1\u663E\u793A\u539F\u6587\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E95\u677F\u4E0D\u900F\u660E\u5EA6"),o.default.createElement("input",{type:"range",min:"15",max:"100",step:"1",value:Math.round(Ve*100),onChange:l=>_t({opacity:Number(l.target.value)/100})}),o.default.createElement("span",{className:"settings-status"},Math.round(Ve*100),"%")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u539F\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"12",max:"42",step:"1",value:X,onChange:l=>_t({fontSize:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},X,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u8BD1\u6587\u5B57\u53F7"),o.default.createElement("input",{type:"range",min:"10",max:"42",step:"1",value:xa,onChange:l=>_t({translationFontSize:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},xa,"px")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7A97\u53E3\u5BBD\u5EA6"),o.default.createElement("input",{type:"range",min:"380",max:"1200",step:"10",value:Uo,onChange:l=>_t({width:Number(l.target.value)})}),o.default.createElement("span",{className:"settings-status"},Uo,"px")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:G,onChange:l=>{let c=l.target.checked;Me(c),Yo({saveOnStop:c})}}),o.default.createElement("span",null,"\u505C\u6B62\u5B9E\u65F6\u5B57\u5E55\u65F6\u81EA\u52A8\u4FDD\u5B58\u8BB0\u5F55\uFF08\u53EF\u5728 Podwave \u5DE6\u4FA7\u300C\u5B9E\u65F6\u8BB0\u5F55\u300D\u56DE\u770B\u4E0E\u5BFC\u51FA\uFF09")))),o.default.createElement("section",{className:`settings-card collapsible ${Jt?"is-open":""}`},o.default.createElement("button",{type:"button",className:"card-head",onClick:ae,"aria-expanded":Jt,title:Jt?"\u6536\u8D77\u9AD8\u7EA7\u8BBE\u7F6E":"\u5C55\u5F00\u9AD8\u7EA7\u8BBE\u7F6E"},o.default.createElement("h2",null,"\u9AD8\u7EA7\u8BBE\u7F6E"),o.default.createElement("span",{className:"card-badge"},"\u6A21\u578B \xB7 \u7F51\u5173 \xB7 \u70ED\u8BCD \xB7 \u8BBE\u5907 \xB7 \u8BCA\u65AD"),o.default.createElement("span",{className:"card-caret","aria-hidden":"true"},"\u25BE")),Jt?o.default.createElement("div",{className:"advanced-body"},o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u7FFB\u8BD1\u5F15\u64CE\u4E0E\u81EA\u5B9A\u4E49\u7F51\u5173"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u7FFB\u8BD1\u5F15\u64CE"),o.default.createElement("select",{value:f,onChange:l=>ro({provider:l.target.value})},o.default.createElement("option",{value:"dsh"},"DSH \u5F53\u524D\u6A21\u578B"),o.default.createElement("option",{value:"local"},"\u672C\u5730\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("option",{value:"api"},"\u81EA\u5B9A\u4E49 OpenAI \u517C\u5BB9 API"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"API \u5730\u5740"),o.default.createElement("input",{value:Be,onChange:l=>Ke(l.target.value),onBlur:()=>Et(Be,re),placeholder:"https://api.deepseek.com",spellCheck:!1})),o.default.createElement("div",{className:"field-row"},o.default.createElement("span",null,"\u5BF9\u8BDD\u6A21\u578B"),Fe||!se.length?o.default.createElement("input",{value:re,onChange:l=>ke(l.target.value),onBlur:()=>Et(Be,re),placeholder:"deepseek-chat",spellCheck:!1}):o.default.createElement("select",{value:(se.includes(re),re),onChange:l=>{let c=l.target.value;ke(c),Et(Be,c)}},!se.includes(re)&&re?o.default.createElement("option",{value:re},re,"\uFF08\u5F53\u524D\u5DF2\u4FDD\u5B58\uFF09"):null,se.map(l=>o.default.createElement("option",{key:l,value:l},l))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:So,disabled:_e},_e?"\u8BFB\u53D6\u4E2D\u2026":"\u8BFB\u5217\u8868"),se.length?o.default.createElement("button",{type:"button",className:"settings-btn is-mini ghost",onClick:()=>Bt(l=>!l)},Fe?"\u9009\u5217\u8868":"\u624B\u586B"):null),Je?o.default.createElement("p",{className:"settings-status"},Je):null,o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u81EA\u5B9A\u4E49 API Key"),o.default.createElement("input",{type:"password",value:P,onChange:l=>H(l.target.value),onBlur:Zo,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),Zo())},placeholder:Dr?`\u5DF2\u4FDD\u5B58 ${we?.apiKeyMasked||"sk-****"}\uFF08\u53EF\u9009\uFF0C\u4EC5\u81EA\u5B9A\u4E49\u7F51\u5173\u7528\uFF09`:"sk-...\uFF08\u53EF\u9009\uFF0C\u4EC5\u4E0D\u4F7F\u7528 DSH \u901A\u9053\u65F6\u586B\u5199\uFF09",spellCheck:!1}),P.trim()?o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:go==="key",onClick:Zo},go==="key"?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"):o.default.createElement("span",{className:"settings-status"},Dr?"\u5DF2\u914D\u7F6E":"\u672A\u586B\u5199")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E76\u884C\u7FFB\u8BD1\u6570"),o.default.createElement("input",{type:"number",min:"1",max:"12",value:Gt,onChange:l=>Yt(l.target.value),onBlur:()=>ro({concurrency:Math.min(12,Math.max(1,Math.round(Number(Gt)||6)))})}),o.default.createElement("span",{className:"settings-status"},"\u4E91\u7AEF / DSH \u751F\u6548\uFF0C\u672C\u5730\u6A21\u578B\u81EA\u52A8\u5355\u4EFB\u52A1")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u8F6C\u5199\u7EC6\u8282"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E13\u6709\u70ED\u8BCD"),o.default.createElement("input",{value:ya,onChange:l=>Ue(l.target.value),onBlur:ta,onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),ta())},placeholder:"\u7A7A\u683C\u5206\u9694\uFF0C\u4F8B\u5982\uFF1ADeepSeek \u64AD\u5BA2 \u7845\u8C37"})),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u5206\u5757\uFF08\u5206\uFF09"),o.default.createElement("input",{type:"number",min:"1",max:"60",value:gr,onChange:l=>K(l.target.value),onBlur:()=>oo({chunkMinutes:Math.min(60,Math.max(1,Number(gr)||15))})}),o.default.createElement("span",{className:"settings-status"},"\u4EC5\u672C\u5730\u6A21\u578B\u751F\u6548")),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u5E76\u884C\u8F6C\u5199\u6570"),o.default.createElement("input",{type:"number",min:"1",max:"12",value:Xt,onChange:l=>Jr(l.target.value),onBlur:()=>oo({concurrency:Math.min(12,Math.max(1,Math.round(Number(Xt)||6)))})}),o.default.createElement("span",{className:"settings-status"},"\u4E91\u7AEF\u901A\u9053\u751F\u6548\uFF0C\u672C\u5730\u6A21\u578B\u81EA\u52A8\u5355\u4EFB\u52A1")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:co,onChange:l=>{let c=l.target.checked;Ge(c),oo({diarize:c})}}),o.default.createElement("span",null,"\u81EA\u52A8\u8BC6\u522B\u8BF4\u8BDD\u4EBA\uFF08MOSS \u81EA\u5E26\uFF1B\u5176\u5B83\u5F15\u64CE\u9700\u672C\u5730\u58F0\u7EB9\u6A21\u578B\uFF09")))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u672C\u5730\u6A21\u578B\u4E0E\u5B58\u50A8\u4F4D\u7F6E"),at?.modelProblem?o.default.createElement("p",{className:"settings-stale"},at.modelProblem):null,o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u8F6C\u5199\u6A21\u578B"),o.default.createElement("select",{value:ut,onChange:l=>{let c=l.target.value;te(c),fo({asrModel:c})}},Da.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":l.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09")))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u672C\u5730\u7FFB\u8BD1\u6A21\u578B"),o.default.createElement("select",{value:Wo,onChange:l=>{let c=l.target.value;jt(c),fo({translateModel:c})}},Sr.map(l=>o.default.createElement("option",{key:l.name,value:l.name},l.name,l.missing?"\uFF08\u4E0D\u53EF\u7528\uFF09":l.ready?"":"\uFF08\u672A\u5C31\u7EEA\uFF09"))))),Te?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"model-path",style:{marginTop:10}},o.default.createElement("code",{className:"model-path-text",title:Te.dir},Te.dir),o.default.createElement("span",{className:"model-path-size"},Tl(Te)," \xB7 \u5171 ",po(Te.totalBytes))),o.default.createElement("p",{className:"settings-hint"},Sl(Te)),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u66F4\u6539\u5B58\u653E\u4F4D\u7F6E"),o.default.createElement("input",{value:Ft,onChange:l=>fr(l.target.value),placeholder:"~/Models/podwave",spellCheck:!1}),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",disabled:vr||Ft.trim()===Te.dir,onClick:()=>vo(Ft,!0)},vr?"\u8FC1\u79FB\u4E2D\u2026":"\u8FC1\u79FB"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>We(`${V}/models/open`,"POST",{}).catch(()=>{})},"\u6253\u5F00\u6A21\u578B\u6587\u4EF6\u5939"),Te.projectDir&&Te.dir!==Te.projectDir?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:vr,onClick:()=>vo(Te.projectDir,!0,!0)},Ml(Te)):null,Te.custom?o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:vr,onClick:()=>vo("",!0)},"\u6062\u590D\u9ED8\u8BA4\u4F4D\u7F6E"):null),wo.length?o.default.createElement("ul",{className:"model-list"},wo.map(l=>o.default.createElement("li",{key:l.name,className:"model-row"},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},l.name),o.default.createElement("span",{className:"model-meta"},l.kindLabel," \xB7 ",po(l.bytes),l.inUse?" \xB7 \u4F7F\u7528\u4E2D":"",l.ready?"":" \xB7 \u672A\u5C31\u7EEA")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:l.inUse||go===`model:${l.name}`,onClick:()=>Cr(l.name)},go===`model:${l.name}`?"\u5220\u9664\u4E2D\u2026":"\u5220\u9664")))):null):null,o.default.createElement("div",{className:"model-row",style:{marginTop:12,borderTop:"1px solid var(--line-soft)",paddingTop:12}},o.default.createElement("div",{className:"model-main"},o.default.createElement("span",{className:"model-name"},"\u5C0F\u5B87\u5B99\u79BB\u7EBF\u97F3\u9891\u7F13\u5B58"),o.default.createElement("span",{className:"model-meta"},"\u5171 ",Tt.files," \u4E2A\u97F3\u9891 \xB7 ",po(Tt.bytes),"\uFF08\u6E05\u7406\u540E\u4E0D\u5F71\u54CD\u5DF2\u751F\u6210\u7684\u5B57\u5E55\u4E0E\u8BD1\u6587\uFF09")),o.default.createElement("button",{type:"button",className:"settings-btn ghost model-remove",disabled:!Tt.bytes||xo,onClick:async()=>{Yr(!0),ie("");try{let l=await fetch(`${V}/xyz/cache`,{method:"DELETE"}),c=await l.json().catch(()=>({}));if(!l.ok)throw new Error(c.error||"\u6E05\u7406\u5931\u8D25");qe({files:Number(c.files)||0,bytes:Number(c.bytes)||0}),Ne(`\u5DF2\u6E05\u7406 ${c.removedFiles||0} \u4E2A\u7F13\u5B58\u97F3\u9891\uFF0C\u91CA\u653E ${po(c.freedBytes||0)}`)}catch(l){ie(l.message)}finally{Yr(!1)}}},xo?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u97F3\u9891\u7F13\u5B58"))),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5B9E\u65F6\u5B57\u5E55\u97F3\u9891\u6E90"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u91C7\u96C6\u65B9\u5F0F"),o.default.createElement("select",{value:Xe,onChange:l=>{let c=l.target.value;pt(c),Yo({source:c})}},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\uFF08\u4F18\u5148\u7CFB\u7EDF\u97F3\u9891\uFF09"),o.default.createElement("option",{value:"tap",disabled:!Ae},"\u4EC5\u7CFB\u7EDF\u97F3\u9891\uFF08macOS 14.2+\uFF09"),o.default.createElement("option",{value:"browser"},"\u865A\u62DF\u58F0\u5361 / \u9EA6\u514B\u98CE\uFF08BlackHole / VB-Cable\uFF09"))),o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u865A\u62DF\u58F0\u5361\u8BBE\u5907"),o.default.createElement("select",{value:Qe,onChange:l=>{let c=l.target.value,N=be.find(ce=>ce.deviceId===c)?.label||"";ee(c),Yo({deviceId:c,deviceLabel:N})}},o.default.createElement("option",{value:""},"\u81EA\u52A8\u9009\u62E9\uFF08\u4F18\u5148\u865A\u62DF\u58F0\u5361\uFF09"),be.map((l,c)=>o.default.createElement("option",{key:l.deviceId||c,value:l.deviceId},l.label||`\u97F3\u9891\u8F93\u5165 ${c+1}`))),o.default.createElement("button",{type:"button",className:"settings-btn is-mini",onClick:Pt},"\u68C0\u6D4B\u8BBE\u5907")),St?o.default.createElement("p",{className:"settings-status"},St):null)),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u73AF\u5883\u68C0\u67E5\u4E0E\u4F9D\u8D56\u5B89\u88C5"),fe?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",{className:"setup-platform"},fe.platform?.osLabel," \xB7 ",fe.platform?.arch," \xB7 ",fe.platform?.memoryGB,"GB \u5185\u5B58 \xB7 ",fe.platform?.gpu," \xB7 \u63A8\u8350\uFF1A",fe.engine?.label),o.default.createElement("ul",{className:"setup-components"},(fe.components||[]).map(l=>o.default.createElement(ii,{key:l.id,ok:l.ready,optional:!l.required,label:l.label,detail:l.detail,bytes:l.bytes}))),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"field-row"},o.default.createElement("span",null,"\u4E0B\u8F7D\u7EBF\u8DEF"),o.default.createElement("select",{value:uo,disabled:xt||Rt,onChange:l=>Ca(l.target.value)},o.default.createElement("option",{value:"auto"},"\u81EA\u52A8\u6D4B\u901F"),o.default.createElement("option",{value:"intl"},"\u56FD\u9645\uFF08Hugging Face / GitHub\uFF09"),o.default.createElement("option",{value:"cn"},"\u56FD\u5185\u955C\u50CF\uFF08hf-mirror / ModelScope\uFF09")))),o.default.createElement("div",{className:"settings-actions"},Tr?o.default.createElement("button",{type:"button",className:"settings-btn",disabled:xt||Rt,onClick:()=>Co("basic")},"\u4EC5\u5B89\u88C5 ffmpeg / ffprobe"):null,o.default.createElement("button",{type:"button",className:"settings-btn",disabled:xt||Rt,onClick:()=>Co("local")},xt?"\u5B89\u88C5\u4E2D\u2026":"\u5B89\u88C5/\u8865\u9F50\u79BB\u7EBF\u6A21\u578B"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",disabled:Rr||xt||Rt,onClick:oa},Rr?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u5B89\u88C5"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:et},"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F")),Qr?o.default.createElement("ul",{className:"setup-components",style:{marginTop:10}},Qr.checks.map(l=>o.default.createElement(ii,{key:l.id,...l}))):null):o.default.createElement("p",{className:"settings-empty"},"\u6B63\u5728\u626B\u63CF\u672C\u673A\u73AF\u5883\u2026")),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u5BFC\u5165\u7B56\u7565\u4E0E\u5B57\u5E55\u8BB0\u5F55"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:Mt.mode==="copy",onChange:()=>zr("copy")}),o.default.createElement("span",null,"\u62D6\u5165\u97F3\u9891\u65F6\u590D\u5236\u5230 ~/.podwave/imports/\uFF08\u5220\u6E90\u6587\u4EF6\u4E5F\u4E0D\u5F71\u54CD\uFF09")),o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"radio",name:"import-mode",checked:Mt.mode==="reference",onChange:()=>zr("reference")}),o.default.createElement("span",null,"\u539F\u5730\u5F15\u7528\uFF08\u4E0D\u590D\u5236\u6587\u4EF6\uFF09"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:Sa,disabled:go==="imports"||!Mt.orphans},Mt.orphans?`\u6E05\u7406 ${Mt.orphans} \u4E2A\u5BFC\u5165\u526F\u672C\uFF08${(Mt.orphanBytes/1048576).toFixed(1)} MB\uFF09`:"\u65E0\u672A\u5F15\u7528\u526F\u672C"),o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:()=>We(`${V}/history/open`,"POST",{}).catch(()=>{}),disabled:!Jo},"\u6253\u5F00\u5B57\u5E55\u6587\u4EF6\u5939\uFF08",mr.length," \u96C6 \xB7 ",po(Ye),"\uFF09"),Gr>0?o.default.createElement("span",{className:"settings-status"},"\u542B ",Gr," \u6761\u5B9E\u65F6\u5B57\u5E55"):null),mr.length>0?o.default.createElement("ul",{className:"history-list",style:{marginTop:10}},mr.slice(0,8).map(l=>o.default.createElement("li",{key:l.id,className:"history-row"},o.default.createElement("div",{className:"history-main"},o.default.createElement("span",{className:"history-title"},l.title),o.default.createElement("span",{className:"history-meta"},l.duration?`${Nl(l.duration)} \xB7 `:"",l.lines," \u884C",l.translations?.length?` \xB7 \u5DF2\u8BD1 ${l.translations.join("/")}`:"")),o.default.createElement("span",{className:"history-date"},zl(l.completedAt))))):null),o.default.createElement("div",{className:"adv-group"},o.default.createElement("h3",null,"\u754C\u9762\u4E0E\u7248\u672C"),o.default.createElement("div",{className:"settings-fields"},o.default.createElement("label",{className:"check-row"},o.default.createElement("input",{type:"checkbox",checked:Qt.showSidebarPanel,onChange:l=>{let c=l.target.checked;bt({showSidebarPanel:c}),Nr({showSidebarPanel:c},"\u754C\u9762\u8BBE\u7F6E\u5DF2\u66F4\u65B0")}}),o.default.createElement("span",null,"\u5728 DSH \u4FA7\u8FB9\u680F\u663E\u793A\u300CPodwave\u300D\u5165\u53E3"))),o.default.createElement("div",{className:"settings-actions"},o.default.createElement("button",{type:"button",className:"settings-btn ghost",onClick:Ma,disabled:No},No?"\u68C0\u67E5\u4E2D\u2026":"\u68C0\u67E5\u66F4\u65B0"),o.default.createElement("span",{className:"settings-status"},"\u5F53\u524D v",ko?.current||wa,ko?.updateAvailable&&ko?.latest?` \xB7 \u65B0\u7248\u672C v${ko.latest} \u53EF\u7528`:ko?.latest?" \xB7 \u5DF2\u662F\u6700\u65B0":"")))):null)))}function pi({size:a=16}){return mt.default.createElement("svg",{width:a,height:a,viewBox:"0 0 16 16",fill:"none","aria-hidden":"true"},mt.default.createElement("rect",{x:"1.5",y:"6",width:"1.8",height:"4",rx:"0.9",fill:"currentColor",opacity:"0.5"}),mt.default.createElement("rect",{x:"4.4",y:"3.6",width:"1.8",height:"8.8",rx:"0.9",fill:"currentColor",opacity:"0.75"}),mt.default.createElement("rect",{x:"7.3",y:"1.6",width:"1.8",height:"12.8",rx:"0.9",fill:"currentColor"}),mt.default.createElement("rect",{x:"10.2",y:"4.4",width:"1.8",height:"7.2",rx:"0.9",fill:"currentColor",opacity:"0.75"}),mt.default.createElement("rect",{x:"13.1",y:"6.6",width:"1.8",height:"2.8",rx:"0.9",fill:"currentColor",opacity:"0.5"}))}function Dl(){let{theme:a}=Kr();return mt.default.createElement("div",{className:"podwave-root","data-pw-theme":a},mt.default.createElement("style",null,Ga),mt.default.createElement(En,null))}function El({useTheme:a}){return mt.default.createElement(Tn,{useTheme:a},mt.default.createElement(Dl,null))}function Pl({useTheme:a}){return mt.default.createElement(Tn,{useTheme:a},mt.default.createElement(Pn,null))}function Ll(a){a.slots.inject("main",()=>a.slots.register({name:"main",key:"podwave"},El)),a.slots.inject("settings.section",()=>a.slots.register({name:"settings.section",id:"podwave",order:40,label:()=>"Podwave"},Pl));let i=null,n=!0,d=!1,u=!1,g="podwave-hide-nav",v=f=>{if(typeof document>"u")return;let x=document.getElementById(g);f&&!x?(x=document.createElement("style"),x.id=g,x.textContent='button[aria-label="Podwave"]{display:none!important}',document.head.appendChild(x)):!f&&x&&x.remove()};a.slots.inject("sidebar.panellist",()=>{if(d=!0,!(!n||i))return i=a.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"Podwave"},pi),u=!0,()=>{i=null,u=!1}});let k=f=>{if(v(!f),n=f,f&&d&&!i)i=a.slots.register({name:"sidebar.panellist",id:"podwave",order:8,label:()=>"Podwave"},pi),u=!0;else if(!f&&i){let x=i;i=null;try{typeof x?.dispose=="function"?x.dispose():typeof x=="function"?x():typeof x?.dispose>"u"&&typeof x?.unregister=="function"&&x.unregister()}catch{}}};fetch("/podwave/api/ui-settings").then(f=>f.ok?f.json():null).then(f=>k(f?.showSidebarPanel!==!1)).catch(()=>k(!0)),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("podwave:ui-settings",f=>{k(f?.detail?.showSidebarPanel!==!1)})}var Il=["slots"];

return module.exports}})
