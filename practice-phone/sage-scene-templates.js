/* SAGE scene templates, part 1: Settings-style lists, the phone surface
   (Home Screen, Lock Screen, App Library, gestures, hardware buttons), Home
   Screen editing, Messages, calls, keypad, sheets and menus, decisions,
   sliders and Control Center.
   A template receives a context for one lesson step and returns
   {html, frame, tone, bind?}. Every action of the step must end up on a
   control; anything a template doesn't place is shown as a plain button. */
(() => {
'use strict';
const K = window.SageSceneKit;
if (!K) return;
const {esc, glyph, appIcon, setIcon, avatar, photoArt, row} = K;

function context(l, s, spec) {
  const A = s.actions, used = new Set();
  const take = text => { const i = A.indexOf(text); if (i >= 0) used.add(i); return i; };
  const pick = re => A.map((a, i) => i).filter(i => !used.has(i) && re.test(A[i])).map(i => { used.add(i); return i; });
  const left = () => A.map((a, i) => i).filter(i => !used.has(i)).map(i => { used.add(i); return i; });
  const label = i => spec.labels?.[A[i]] ?? A[i];
  const parts = String(s.screen).split(' · ');
  return {l, s, spec, A, take, pick, left, used, label, crumb: parts.length > 1 ? parts[0] : '', title: spec.title ?? parts.slice(parts.length > 1 ? 1 : 0).join(' · ')};
}
const split = text => { const [a, ...b] = String(text).split(' · '); return {label: a, sub: b.join(' · ')}; };
const chip = (c, i, cls = '') => '<button type="button" class="sk-chip' + (cls ? ' ' + cls : '') + '" data-act="' + i + '">' + esc(c.label(i)) + '</button>';
const more = (c, title = '') => { const rest = c.left(); return rest.length ? '<div class="sk-more">' + (title ? '<p class="sk-more-title">' + esc(title) + '</p>' : '') + rest.map(i => chip(c, i)).join('') + '</div>' : ''; };
const primary = (c, a) => { const i = a ? c.take(a) : -1; return i >= 0 ? '<button type="button" class="sk-big-btn" data-act="' + i + '">' + esc(c.label(i)) + '</button>' : ''; };
const PLUS = /\(\+\)|^Add$|^Add (an )?Event$|^Add Alarm$|^Add City$/;
const navBtn = (c, i, side = '') => {
  const a = c.A[i], text = c.label(i);
  const inner = PLUS.test(a) ? glyph('plus') + '<span class="sg-sr">' + esc(text) + '</span>' : a === 'Compose' ? glyph('compose') + '<span class="sg-sr">Compose</span>' : esc(text);
  return '<button type="button" class="sk-nav-btn' + side + '" data-act="' + i + '">' + inner + '</button>';
};
function nav(c, {back, backAct, title, right = '', large = true, small = '', left = ''} = {}) {
  const l = left || (backAct >= 0 ? '<button type="button" class="sk-nav-btn is-back" data-act="' + backAct + '">' + glyph('prev') + '<span>' + esc(back) + '</span></button>'
    : back ? '<span class="sk-nav-btn is-back is-static" aria-hidden="true">' + glyph('prev') + '<span>' + esc(back) + '</span></span>' : '<span></span>');
  return '<div class="sk-nav">' + l + '<span class="sk-nav-title">' + esc(large ? small : title) + '</span><span class="sk-nav-right">' + right + '</span></div>' +
    (large && title ? '<h3 class="sk-large-title">' + esc(title) + '</h3>' : '');
}
function entryField(c, opts = {}) {
  const e = c.s.entry;
  if (!e) return '';
  const mode = /^[\d\s()+-]+$/.test(e.expected) ? ' inputmode="tel"' : /@/.test(e.expected) ? ' inputmode="email"' : '';
  return '<label class="sk-field' + (opts.cls ? ' ' + opts.cls : '') + '"><span>' + esc(e.label) + '</span><input data-entry type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="180" enterkeyhint="done"' + mode +
    (opts.value ? ' value="' + esc(opts.value) + '"' : '') + ' placeholder="' + esc(opts.placeholder || '') + '"></label>';
}

/* Lead art for a row label. */
function lead(c, label, style) {
  if (style === 'people') return avatar(label);
  if (style === 'files' || /\.(pdf|png|jpe?g|txt|docx?)$/i.test(label)) {
    const kind = /\.(png|jpe?g)$/i.test(label) ? 'photo' : /\.(pdf|txt|docx?)$/i.test(label) ? 'doc' : 'folder';
    return '<span class="sk-file-ico is-' + kind + '" aria-hidden="true">' + glyph(kind) + '</span>';
  }
  if (style === 'apps') return K.APPS[label] ? appIcon(label) : '<span class="sk-file-ico" aria-hidden="true">' + glyph('globe') + '</span>';
  if (style === 'wifi') return '';
  return style === 'plain' || style === 'menu' ? '' : setIcon(label);
}

/* Interpret common action wording as a row. */
function autoRow(c, i, style) {
  const a = c.A[i], text = c.label(i);
  let m;
  if ((m = /^Turn (on|off) (.+?)( for .+)?$/.exec(a)) && !/ and /.test(a)) return row({i, kind: 'switch', label: text === a ? m[2] : text, on: m[1] === 'off', lead: lead(c, m[2], style)});
  if ((m = /^Turn (.+?) (on|off)( for .+)?$/.exec(a)) && !/ and /.test(a)) return row({i, kind: 'switch', label: text === a ? m[1] : text, on: m[2] === 'off', lead: lead(c, m[1], style)});
  if ((m = /^(.+?) → (On|Off)$/.exec(a))) return row({i, kind: 'switch', label: m[1], on: m[2] === 'Off', lead: lead(c, m[1], style)});
  if ((m = /^Hold (.+)$/.exec(a))) return row({hold: i, label: m[1], lead: lead(c, m[1], style)});
  if (style === 'voicemail' && (m = /^Play (.+)$/.exec(text))) { const p = split(m[1]); return row({i, label: p.label, sub: p.sub, lead: '<span class="sk-play-dot" aria-hidden="true">' + glyph('play') + '</span>', kind: 'plain'}); }
  if (/^(Add |New |Create )/.test(a) && style !== 'people' && !/ · /.test(a)) return '<button type="button" class="sk-row sk-row-button" data-act="' + i + '"><span class="sk-row-plus" aria-hidden="true">' + glyph('plus') + '</span><span class="sk-row-text"><span>' + esc(text) + '</span></span></button>';
  if (/^(Delete|Remove|Block|Report|Discard|Leave)\b/.test(a)) return row({i, kind: 'danger', label: text});
  const {label, sub} = split(text);
  const wifi = style === 'wifi' ? '<span class="sk-wifi-tail" aria-hidden="true">' + glyph('lock') + glyph('wifi') + '</span>' : '';
  const r = row({i, label, sub, lead: lead(c, label, style), kind: style === 'check' ? 'check' : style === 'menu' || style === 'wifi' ? 'plain' : ''});
  return wifi ? r.replace('</button>', wifi + '</button>') : r;
}

/* Gestures that can be made on a screen. */
const GESTURES = [
  [/^Swipe up and pause|Swipe up and pause/, {from: 'bottom', dir: 'up', pause: true}],
  [/^Swipe up (to Home|from bottom|quickly)|^Swipe up from the bottom/, {from: 'bottom', dir: 'up'}],
  [/^Swipe up from (center|the middle)/, {from: 'middle', dir: 'up'}],
  [/^Swipe down from upper right|^Open Control Center$/, {from: 'top-right', dir: 'down'}],
  [/^Open Notification Center$/, {from: 'top-left', dir: 'down'}],
  [/^Swipe down (from middle|for Search)|^Open Spotlight$/, {from: 'middle', dir: 'down'}],
  [/^Swipe left( with three fingers| to next page| past last page| to App Library| · Previous item)?$/, {from: 'middle', dir: 'left'}],
  [/^Swipe right( with three fingers| to previous page| · Next item)?$/, {from: 'middle', dir: 'right'}],
  [/^Tap screen to wake/, {from: 'any', dir: 'tap'}],
  [/^Double-tap/, {from: 'any', dir: 'double'}],
  [/^Single-tap/, {from: 'any', dir: 'tap'}]
];
function zonesOf(c) {
  const zones = [];
  for (const [re, z] of GESTURES) for (const i of c.pick(re)) zones.push({i, ...z});
  return zones;
}
const surface = (zones, inner, cls = '') => '<div class="sk-surface' + (cls ? ' ' + cls : '') + '" data-gestures="' + esc(JSON.stringify(zones)) + '">' + inner + (zones.length ? '<span class="sk-home-bar" aria-hidden="true"></span>' : '') + '</div>';

const T = {};

/* ---------- list: Settings, menus, contacts, files, inbox ---------- */
const TOOL_GLYPH = {Share: 'share', Duplicate: 'tabs', Move: 'folder', Delete: 'trash', Checklist: 'check', 'Bulleted List': 'list', Table: 'keypad', Markup: 'pencil', Rename: 'pencil'};
const TAB_ICONS = {Calls: 'phone', Recents: 'clock', Contacts: 'person', Keypad: 'keypad', Voicemail: 'voicemail', Favorites: 'star', Browse: 'folder', Shared: 'person', Library: 'photo', Collections: 'folder', Search: 'search'};
T.list = c => {
  const sp = c.spec, style = sp.style || 'settings';
  const zones = zonesOf(c);
  const back = sp.backAct ? c.take(sp.backAct) : c.pick(/^Back( to (.+))?$/)[0] ?? -1;
  const backLabel = back >= 0 ? (sp.backAct ? c.label(back) : c.A[back].replace(/^Back( to )?/, '') || c.crumb || 'Back') : '';
  const top = (sp.top || []).map(a => c.take(a)).filter(i => i >= 0);
  const autoNav = sp.navAuto !== false;
  const cancel = autoNav ? c.take('Cancel') : -1;
  const right = autoNav ? ['Done', 'Save', 'Edit'].map(w => c.take(w)).filter(i => i >= 0) : [];
  const tabs = (sp.tabs || []).map(a => c.take(a));
  const search = sp.search ? c.take(sp.search) : -1;
  const recents = (sp.recents || []).map(r => {
    const call = c.take(r.call), info = r.info ? c.take(r.info) : -1, {label, sub} = split(r.call.replace(/^Call /, ''));
    return '<div class="sk-row sk-row-recent' + (/Missed/.test(sub) ? ' is-missed' : '') + '">' + '<button type="button" class="sk-recent-main" data-act="' + call + '">' + avatar(label) + '<span class="sk-row-text"><span>' + esc(label) + '</span><small>' + esc(sub) + '</small></span></button>' +
      (info >= 0 ? '<button type="button" class="sk-info" data-act="' + info + '" aria-label="Details for ' + esc(label) + '">' + glyph('info') + '</button>' : '') + '</div>';
  });
  const toolbar = (sp.toolbar || []).map(n => { const i = c.take(n); return i >= 0 ? '<button type="button" class="sk-tool" data-act="' + i + '">' + glyph(TOOL_GLYPH[n] || 'dots') + '<span>' + esc(c.label(i)) + '</span></button>' : '<span class="sk-tool is-static" aria-hidden="true">' + glyph(TOOL_GLYPH[n] || 'dots') + '<span>' + esc(n) + '</span></span>'; }).join('');
  const rows = recents.concat((sp.rows || c.A.map((a, i) => i).filter(i => !c.used.has(i)).map(i => c.A[i])).map(r => {
    if (typeof r === 'object') return r.static ? row({label: r.label, sub: r.sub, value: r.value, lead: r.lead === false ? '' : lead(c, r.label, r.style || style)}).replace('</div>', r.check ? '<span class="sk-row-check" role="img" aria-label="Selected">' + glyph('check') + '</span></div>' : '</div>') : '';
    const i = c.take(r);
    return i >= 0 ? autoRow(c, i, style) : '';
  }));
  const searchHtml = search >= 0 ? '<button type="button" class="sk-search" data-act="' + search + '">' + glyph('search') + '<span>' + esc(c.label(search)) + '</span></button>' : sp.searchBox ? '<div class="sk-search is-static" aria-hidden="true">' + glyph('search') + '<span>' + esc(sp.searchBox) + '</span></div>' : '';
  const tabsHtml = tabs.length || sp.tabsAll ? '<nav class="sk-tabbar">' + (sp.tabsAll || tabs.map(i => c.A[i])).map(name => {
    const i = c.A.indexOf(name);
    return '<' + (i >= 0 ? 'button type="button" data-act="' + i + '"' : 'span aria-hidden="true"') + ' class="sk-tab' + (name === sp.tab ? ' is-on' : '') + '">' + glyph(TAB_ICONS[name] || 'dots') + '<span>' + esc(name) + '</span></' + (i >= 0 ? 'button' : 'span') + '>';
  }).join('') + '</nav>' : '';
  const rightHtml = [...top, ...right].map(i => navBtn(c, i)).join('');
  const body = nav(c, {back: backLabel || (cancel >= 0 ? '' : sp.back ?? c.crumb), backAct: back, title: c.title, large: sp.large !== false, small: sp.small || '', right: rightHtml, left: cancel >= 0 ? navBtn(c, cancel) : ''}) +
    '<div class="sk-body">' + searchHtml + (sp.head ? headCard(sp.head) : '') + (sp.sample ? '<div class="sk-sample-card"><p class="sk-sample">' + esc(sp.sample) + '</p></div>' : '') + entryField(c, {cls: 'is-top', value: sp.value}) +
    primary(c, sp.primary) + (sp.group ? '<p class="sk-group-title">' + esc(sp.group) + '</p>' : '') + (rows.length ? '<div class="sk-group sk-style-' + style + '">' + rows.join('') + '</div>' : '') +
    (sp.note ? '<p class="sk-caption">' + esc(sp.note) + '</p>' : '') + more(c) + '</div>' + (toolbar ? '<div class="sk-toolbar">' + toolbar + '</div>' : '') + tabsHtml;
  return {tone: sp.tone || (['settings', 'check', 'wifi'].includes(style) ? 'gray' : 'light'), html: zones.length ? surface(zones, body, 'is-flat') : body};
};
function headCard(h) {
  const i = String(h).indexOf(':'), kind = i > 0 ? h.slice(0, i) : h, value = i > 0 ? h.slice(i + 1) : '';
  if (kind === 'person') return '<div class="sk-head-card">' + avatar(value) + '<strong>' + esc(value) + '</strong></div>';
  if (kind === 'photo') return '<div class="sk-head-photo">' + photoArt(value) + '</div>';
  if (kind === 'file') return '<div class="sk-head-card is-file"><span class="sk-file-ico is-' + (/\.(png|jpe?g)$/i.test(value) ? 'photo' : /\./.test(value) ? 'doc' : 'folder') + '" aria-hidden="true">' + glyph(/\./.test(value) ? 'doc' : 'folder') + '</span><strong>' + esc(value) + '</strong></div>';
  if (kind === 'app') return '<div class="sk-head-card">' + appIcon(value) + '<strong>' + esc(value) + '</strong></div>';
  if (kind === 'wifion') return '<div class="sk-group"><div class="sk-row"><span class="sk-row-text"><span>Wi-Fi</span></span><span class="sk-switch is-static" role="switch" aria-checked="true" aria-disabled="true" aria-label="Wi-Fi"><span></span></span></div></div>';
  if (kind === 'storage') return '<div class="sk-storage"><p><b>iPhone</b><span>48.2 GB of 64 GB used</span></p><span class="sk-storage-bar" aria-hidden="true"><i style="--w:38%;--c:#F2894E"></i><i style="--w:22%;--c:#5E5CE6"></i><i style="--w:14%;--c:#30B24C"></i><i style="--w:6%;--c:#8A8F98"></i></span><p class="sk-storage-key"><i style="--c:#F2894E"></i>Videos<i style="--c:#5E5CE6"></i>Apps<i style="--c:#30B24C"></i>Photos</p></div>';
  if (kind === 'battery') return '<div class="sk-storage"><p><b>Battery</b><span>' + esc(value || '14%') + '</span></p><span class="sk-storage-bar is-battery" aria-hidden="true"><i style="--w:' + esc(value || '14%') + ';--c:#F2384E"></i></span></div>';
  return '<p class="sk-caption">' + esc(value || kind) + '</p>';
}

/* ---------- phone: Home Screen, Lock Screen, App Library, app screens ---------- */
const HOME_APPS = ['Calendar', 'Photos', 'Camera', 'Mail', 'Clock', 'Weather', 'Notes', 'Reminders', 'Maps', 'Settings', 'Contacts', 'Files'];
T.phone = c => {
  const sp = c.spec, bg = sp.bg || 'home';
  const zones = zonesOf(c);
  const appIndex = name => { for (const a of [name, name + ' · App', 'Open ' + name, 'Open ' + name + ' preview']) { const i = c.A.indexOf(a); if (i >= 0 && !c.used.has(i)) { c.used.add(i); return i; } } return -1; };
  const tile = name => {
    const i = appIndex(name), vo = sp.vo === name ? ' is-vo' : '';
    return '<' + (i >= 0 ? 'button type="button" data-act="' + i + '" aria-label="' + esc(c.label(i)) + '"' : 'span aria-hidden="true"') + ' class="sk-app' + (i >= 0 ? '' : ' sk-inert') + vo + '">' + appIcon(name) + '<span class="sk-app-name">' + esc(name) + '</span></' + (i >= 0 ? 'button' : 'span') + '>';
  };
  /* Hardware buttons: a press, or two presses close together for a combination. */
  const combos = Object.entries(sp.combo || {}).map(([a, keys]) => [c.take(a), keys]).filter(([i]) => i >= 0);
  const hw = {up: c.take('Volume up'), down: c.take('Volume down')};
  let screen = '';
  if (bg === 'home') {
    const widget = c.pick(/widget$/i)[0];
    screen = '<div class="sk-home">' + (widget !== undefined ? '<button type="button" class="sk-widget" data-act="' + widget + '">' + glyph('weather') + '<span><b>Cupertino</b> 72° Sunny</span></button>' : '') +
      '<div class="sk-grid">' + (sp.apps || HOME_APPS).map(tile).join('') + '</div>' +
      (sp.dots ? '<div class="sk-dots" aria-hidden="true">' + Array.from({length: sp.dots[1]}, (_, k) => '<i' + (k === sp.dots[0] ? ' class="on"' : '') + '></i>').join('') + '</div>' : '') +
      '<div class="sk-dock">' + (sp.dock || ['Phone', 'Safari', 'Messages', 'Mail']).map(tile).join('') + '</div></div>';
  } else if (bg === 'library') {
    const s = c.take(sp.search || 'App Library search');
    screen = '<div class="sk-home is-library">' + (s >= 0 ? '<button type="button" class="sk-lib-search" data-act="' + s + '">' + glyph('search') + '<span>App Library</span></button>' : '') + '<div class="sk-lib-grid">' +
      (sp.folders || []).map(([name, apps]) => { const i = c.take(name); return '<' + (i >= 0 ? 'button type="button" data-act="' + i + '"' : 'span aria-hidden="true"') + ' class="sk-lib-folder' + (i >= 0 ? '' : ' sk-inert') + '"><span class="sk-lib-apps">' + apps.map(a => appIcon(a)).join('') + '</span><span class="sk-app-name">' + esc(name) + '</span></' + (i >= 0 ? 'button' : 'span') + '>'; }).join('') + '</div></div>';
  } else if (bg === 'lock' || bg === 'asleep') {
    const cam = c.take('Open Camera');
    screen = '<div class="sk-lock' + (bg === 'asleep' ? ' is-asleep' : '') + '"><span class="sk-lock-icon">' + glyph('lock') + '</span><p class="sk-lock-date">Saturday, November 21</p><p class="sk-lock-time">9:41</p>' +
      '<div class="sk-lock-shortcuts"><span class="sk-round" aria-hidden="true">' + glyph('flash') + '</span>' + (cam >= 0 ? '<button type="button" class="sk-round" data-act="' + cam + '" aria-label="Open Camera">' + glyph('camera') + '</button>' : '<span class="sk-round" aria-hidden="true">' + glyph('camera') + '</span>') + '</div></div>';
  } else {
    const app = sp.app || c.crumb || c.title;
    const float = sp.float ? c.take(sp.float) : -1;
    const buttons = c.left().map(i => chip(c, i, 'is-in-app')).join('');
    screen = '<div class="sk-appscreen"><div class="sk-app-head">' + appIcon(app) + '<h3>' + esc(sp.heading || c.title || app) + '</h3></div>' +
      '<div class="sk-app-lines">' + (sp.lines ? sp.lines.map(t => '<p>' + esc(t) + '</p>').join('') : '<p class="sk-skel"></p><p class="sk-skel is-short"></p><p class="sk-skel"></p>') + '</div>' +
      (buttons ? '<div class="sk-more is-in-app">' + buttons + '</div>' : '') + (float >= 0 ? '<button type="button" class="sk-assist" data-act="' + float + '" aria-label="AssistiveTouch button">' + glyph('assist') + '</button>' : '') + '</div>';
  }
  const side = (key, cls, label) => {
    const i = hw[key] ?? -1;
    if (i >= 0) return '<button type="button" class="sk-hw ' + cls + '" data-act="' + i + '" aria-label="' + esc(label) + '"><span></span></button>';
    if (combos.length) return '<button type="button" class="sk-hw ' + cls + '" data-hw="' + key + '" aria-label="' + esc(label) + '"><span></span></button>';
    return '<span class="sk-hw ' + cls + '" aria-hidden="true"><span></span></span>';
  };
  const bind = combos.length ? (root, api) => {
    let first = null, timer = 0, holdTimer = 0, holding = false;
    root.addEventListener('pointerdown', e => { const b = e.target.closest('[data-hw="side"]'); if (!b) return; holding = false; holdTimer = setTimeout(() => { holding = true; const h = combos.find(([, k]) => k[0] === 'side-hold'); if (h) api.choose(h[0], b); }, 850); });
    root.addEventListener('pointerup', () => clearTimeout(holdTimer));
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-hw]');
      if (!b || holding) { holding = false; return; }
      b.classList.add('is-pressed'); setTimeout(() => b.classList.remove('is-pressed'), 1300);
      if (first && first !== b.dataset.hw) {
        clearTimeout(timer);
        const pair = [first, b.dataset.hw].sort().join('+');
        const hit = combos.find(([, k]) => k.slice().sort().join('+') === pair);
        first = null;
        if (hit) api.choose(hit[0], b); else api.soft('Those two buttons don’t make a shortcut here.');
        return;
      }
      first = b.dataset.hw;
      clearTimeout(timer);
      timer = setTimeout(() => { first = null; api.soft('Press both buttons at the same time — here, press one and then the other quickly.'); }, 1300);
    });
  } : null;
  return {frame: 'phone', tone: bg === 'home' || bg === 'library' ? 'wall' : bg === 'app' ? 'light' : 'dark', bind, below: more(c),
    hw: side('up', 'is-vol-up', 'Volume up') + side('down', 'is-vol-down', 'Volume down') + side('side', 'is-side', 'Side button'),
    html: surface(zones, (sp.airplane ? '<span class="sk-airplane-flag" aria-hidden="true">' + glyph('plane') + '</span>' : '') + screen, bg === 'app' ? '' : 'is-tall')};
};

/* ---------- edit: Home Screen editing with real dragging ---------- */
T.edit = c => {
  const sp = c.spec, src = sp.src || '';
  const targets = {};
  for (const [a, where] of Object.entries(sp.map || {})) { const i = c.take(a); if (i >= 0) targets[where] = i; }
  const done = c.take('Done');
  const remove = c.pick(/^(Tap )?Remove (on )?(Notes|App)?/).filter(i => !/widget/i.test(c.A[i]))[0];
  const rmWidget = c.take('Remove widget');
  const apps = sp.apps || ['Calendar', 'Photos', 'Camera', 'Clock', '·', 'Weather', 'Maps', 'Reminders'];
  const cell = name => {
    if (name === '·') return '<span class="sk-slot"' + (targets.empty !== undefined ? ' data-drop="' + targets.empty + '"' : '') + ' aria-label="Empty spot"></span>';
    if (name === '◦') return '<span class="sk-slot is-origin"' + (targets.origin !== undefined ? ' data-drop="' + targets.origin + '"' : '') + ' aria-label="Original spot"></span>';
    if (name === src) return '<span class="sk-app is-jiggle is-src" data-drag="1" role="img" aria-label="' + esc(src) + ' icon">' + appIcon(src) +
      (remove !== undefined ? '<button type="button" class="sk-minus" data-act="' + remove + '" aria-label="Remove ' + esc(src) + '">' + glyph('minus') + '</button>' : '<span class="sk-minus" aria-hidden="true">' + glyph('minus') + '</span>') + '<span class="sk-app-name">' + esc(src) + '</span></span>';
    const onto = targets['onto:' + name], beside = targets['beside:' + name];
    return '<span class="sk-app is-jiggle"' + (onto !== undefined ? ' data-drop="' + onto + '"' : '') + '>' + appIcon(name) + '<span class="sk-minus" aria-hidden="true">' + glyph('minus') + '</span><span class="sk-app-name">' + esc(name) + '</span>' +
      (beside !== undefined ? '<span class="sk-beside" data-drop="' + beside + '" aria-label="Beside ' + esc(name) + '"></span>' : '') + '</span>';
  };
  const widget = sp.widget ? '<div class="sk-widget is-cal is-jiggle">' + (rmWidget >= 0 ? '<button type="button" class="sk-minus" data-act="' + rmWidget + '" aria-label="Remove widget">' + glyph('minus') + '</button>' : '') + '<b>UPCOMING</b><span>Library workshop</span><small>10:00 AM</small></div>' : '';
  const page = targets.page !== undefined ? '<span class="sk-page-edge" data-drop="' + targets.page + '" aria-label="Next page">' + glyph('next') + '</span>' : '';
  return {frame: 'phone', tone: 'wall', html: '<div class="sk-surface sk-editing is-tall"><div class="sk-edit-bar"><span class="sk-pill-btn is-static" aria-hidden="true">Edit</span>' + (done >= 0 ? '<button type="button" class="sk-pill-btn is-primary" data-act="' + done + '">Done</button>' : '') + '</div>' +
    '<div class="sk-home">' + widget + '<div class="sk-grid">' + apps.map(cell).join('') + '</div>' + page + '</div><span class="sk-home-bar" aria-hidden="true"></span></div>', below: more(c)};
};

/* ---------- chat: a Messages conversation with a working composer ---------- */
T.chat = c => {
  const sp = c.spec;
  const send = c.pick(/^Send$/)[0];
  const plus = c.pick(/^(Add Attachment|Add Photo|Add attachment)$/)[0];
  const mic = c.pick(/^(Dictate|Keyboard Microphone|Start Dictation|Stop Dictation|Dictate Again)$/)[0];
  const audio = c.pick(/^Audio Message$/)[0];
  const report = sp.report ? c.take(sp.report) : -1;
  const thread = (sp.thread || []).map(([who, text, hold, linkAct, linkText]) => {
    const i = hold ? c.take(hold) : -1, li = linkAct ? c.take(linkAct) : -1;
    const me = who === 'me';
    const link = li >= 0 ? ' <button type="button" class="sk-inline-link" data-act="' + li + '">' + esc(linkText || c.A[li]) + '</button>' : linkText ? ' <u>' + esc(linkText) + '</u>' : '';
    const body = (who !== 'me' && who !== 'them' ? '<span class="sk-from">' + esc(who) + '</span>' : '') + esc(text);
    return i >= 0 ? '<button type="button" class="sk-bubble' + (me ? ' is-me' : '') + '" data-hold="' + i + '" aria-label="Touch and hold message: ' + esc(text) + '">' + body + '</button>'
      : '<p class="sk-bubble' + (me ? ' is-me' : '') + '">' + body + link + '</p>';
  }).join('');
  const field = c.s.entry ? '<input data-entry class="sk-compose-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="180" enterkeyhint="send" aria-label="' + esc(c.s.entry.label || 'Message') + '" placeholder="Message"' + (sp.draft ? ' value="' + esc(sp.draft) + '"' : '') + '>'
    : '<span class="sk-compose-input is-static">' + esc(sp.draft || 'Message') + '</span>';
  const micBtn = mic !== undefined ? '<button type="button" class="sk-mic' + (/Stop/.test(c.A[mic]) ? ' is-stop' : '') + '" data-act="' + mic + '" aria-label="' + esc(c.A[mic]) + '">' + glyph(/Stop/.test(c.A[mic]) ? 'pause' : 'mic') + '</button>' : '';
  const composer = '<div class="sk-composer">' + (plus !== undefined ? '<button type="button" class="sk-icon-btn" data-act="' + plus + '" aria-label="' + esc(c.A[plus]) + '">' + glyph('plus') + '</button>' : '<span class="sk-icon-btn is-static" aria-hidden="true">' + glyph('plus') + '</span>') +
    '<span class="sk-compose-box">' + field + micBtn + (audio !== undefined ? '<button type="button" class="sk-mic" data-act="' + audio + '" aria-label="Audio Message">' + glyph('voicemail') + '</button>' : '') + '</span>' +
    (send !== undefined ? '<button type="button" class="sk-send" data-act="' + send + '" aria-label="Send">' + glyph('send') + '</button>' : '') + '</div>';
  const name = sp.title || c.title;
  return {tone: 'light', html: '<div class="sk-chat-head">' + glyph('prev', 'sk-chat-back') + avatar(name) + '<strong>' + esc(name) + '</strong></div>' +
    (sp.to ? '<div class="sk-to"><span>To:</span><span class="sk-to-chip">' + esc(sp.to) + '</span></div>' : '') +
    '<div class="sk-thread">' + (sp.unknown ? '<p class="sk-thread-note">This sender is not in your contacts.</p>' : '') + thread + (report >= 0 ? '<button type="button" class="sk-report-link" data-act="' + report + '">' + esc(c.label(report)) + '</button>' : '') +
    (sp.dictation ? '<p class="sk-dictation">' + glyph('mic') + '<span>' + esc(sp.dictation) + '</span></p>' : '') + '</div>' + more(c) +
    (sp.replyTo ? '<p class="sk-replying">Replying to <b>' + esc(sp.replyTo) + '</b></p>' : '') + composer};
};

/* ---------- call: incoming, active and FaceTime calls ---------- */
const CALL_BTNS = {Mute: 'mute', Unmute: 'mute', Keypad: 'keypad', Audio: 'speaker', Speaker: 'speaker', 'Add Call': 'plus', FaceTime: 'video', Contacts: 'person', 'Camera Off': 'video', 'Camera On': 'video', Effects: 'sun', 'Share Screen': 'mirror', Message: 'bubble', 'Remind Me': 'clock'};
T.call = c => {
  const sp = c.spec, incoming = sp.mode === 'incoming', ft = sp.mode === 'facetime';
  const end = c.pick(/^(End Call|End|Decline)$/);
  const accept = c.take('Accept');
  const grid = (sp.grid || (incoming ? ['Remind Me', 'Message'] : ft ? ['Mute', 'Camera Off', 'Effects', 'Share Screen'] : ['Mute', 'Keypad', 'Audio', 'Add Call', 'FaceTime', 'Contacts'])).map(name => {
    const i = c.take(name), on = (sp.on || []).includes(name);
    return '<' + (i >= 0 ? 'button type="button" data-act="' + i + '"' : 'span aria-hidden="true"') + ' class="sk-call-btn' + (on ? ' is-on' : '') + (i >= 0 ? '' : ' is-static') + '"' + (on && i >= 0 ? ' aria-pressed="true"' : '') + '><span class="sk-call-circle">' + glyph(CALL_BTNS[name] || 'dots') + '</span><span>' + esc(name) + '</span></' + (i >= 0 ? 'button' : 'span') + '>';
  }).join('');
  const red = end.map(i => '<button type="button" class="sk-call-end" data-act="' + i + '">' + glyph('phone') + '<span>' + esc(c.A[i]) + '</span></button>').join('');
  const green = accept >= 0 ? '<button type="button" class="sk-call-accept" data-act="' + accept + '">' + glyph('phone') + '<span>Accept</span></button>' : '';
  const name = sp.name || c.title;
  return {tone: ft ? 'video' : 'call', html: '<div class="sk-call' + (ft ? ' is-facetime' : '') + '">' + (ft ? '<div class="sk-ft-video' + (sp.cameraOff ? ' is-off' : '') + '">' + photoArt('selfie') + '</div>' : '') +
    '<div class="sk-call-who">' + avatar(name) + '<strong>' + esc(name) + '</strong><span>' + esc(sp.status || (incoming ? 'Incoming call · mobile' : '04:12')) + '</span></div>' +
    (sp.say ? '<p class="sk-call-say">“' + esc(sp.say) + '”</p>' : '') + '<div class="sk-call-grid' + (incoming ? ' is-incoming' : '') + '">' + grid + '</div>' + more(c) + '<div class="sk-call-ends">' + red + green + '</div></div>'};
};

/* ---------- keypad ---------- */
T.keypad = c => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  const sub = {2: 'ABC', 3: 'DEF', 4: 'GHI', 5: 'JKL', 6: 'MNO', 7: 'PQRS', 8: 'TUV', 9: 'WXYZ', 0: '+'};
  return {tone: 'call', html: '<div class="sk-call"><div class="sk-call-who is-compact"><strong>' + esc(c.spec.name || c.crumb) + '</strong><span>' + esc(c.spec.status || '00:38') + '</span></div>' +
    (c.spec.say ? '<p class="sk-call-say">“' + esc(c.spec.say) + '”</p>' : '') + '<div class="sk-keypad">' + keys.map(k => {
      const i = c.take(k);
      return '<' + (i >= 0 ? 'button type="button" data-act="' + i + '"' : 'span aria-hidden="true"') + ' class="sk-key' + (i >= 0 ? '' : ' sk-inert') + '"><b>' + k + '</b><small>' + (sub[k] || '') + '</small></' + (i >= 0 ? 'button' : 'span') + '>';
    }).join('') + '</div>' + more(c) + '</div>'};
};

/* ---------- sheet: action sheets, menus, alerts, share sheets, edit callouts ---------- */
T.sheet = c => {
  const sp = c.spec, style = sp.style || 'action';
  const cancel = c.pick(/^Cancel$/)[0];
  const opts = c.left().filter(i => i !== cancel);
  const danger = i => /^(Delete|Remove|Block|Report|Discard|Leave)/.test(c.A[i]) || (sp.danger || []).includes(c.A[i]);
  const btn = i => '<button type="button" class="sk-sheet-btn' + (danger(i) ? ' is-danger' : '') + (sp.bold === c.A[i] ? ' is-bold' : '') + (sp.checked === c.A[i] ? ' is-checked' : '') + '" data-act="' + i + '">' + (sp.icons?.[c.A[i]] ? glyph(sp.icons[c.A[i]]) : '') + '<span>' + esc(c.label(i)) + '</span>' + (sp.checked === c.A[i] ? glyph('check', 'sk-check-mark') : '') + '</button>';
  const cancelBtn = cancel !== undefined ? '<button type="button" class="sk-sheet-btn is-cancel" data-act="' + cancel + '">Cancel</button>' : '';
  const base = sp.base || c.crumb || c.title;
  const b = String(base), at = b.indexOf(':'), kind = at > 0 ? b.slice(0, at) : '', val = at > 0 ? b.slice(at + 1) : b;
  const backdrop = '<div class="sk-backdrop">' + (kind === 'photo' ? photoArt(val) : kind === 'app' ? '<div class="sk-menu-preview">' + appIcon(val) + '</div>' : kind === 'bubble' ? '<p class="sk-bubble sk-menu-bubble">' + esc(val) + '</p>' : kind === 'file' ? headCard('file:' + val) : '<p class="sk-backdrop-title">' + esc(val) + '</p>') + '</div>';
  const head = sp.head ? headCard(sp.head) : '';
  if (style === 'alert') return {tone: 'dim', html: backdrop + '<div class="sk-alert" role="group" aria-label="' + esc(sp.title || c.title) + '">' + head + '<h3>' + esc(sp.title || c.title) + '</h3>' + (sp.msg ? '<p>' + esc(sp.msg) + '</p>' : '') + entryField(c) +
    '<div class="sk-alert-btns">' + opts.map(btn).join('') + cancelBtn + '</div></div>'};
  if (style === 'menu') return {tone: 'dim', html: backdrop + '<div class="sk-menu">' + (sp.title ? '<p class="sk-sheet-title">' + esc(sp.title) + '</p>' : '') + opts.map(btn).join('') + (cancel !== undefined ? btn(cancel) : '') + '</div>'};
  if (style === 'assist') return {tone: 'dim', html: backdrop + '<div class="sk-assist-menu">' + opts.map(i => '<button type="button" class="sk-assist-item" data-act="' + i + '">' + glyph(sp.icons?.[c.A[i]] || 'dots') + '<span>' + esc(c.label(i)) + '</span></button>').join('') + '</div>'};
  if (style === 'callout') return {tone: 'light', html: '<div class="sk-callout-wrap">' + (sp.field ? '<p class="sk-search is-static is-selected">' + glyph('search') + '<span>' + esc(sp.field) + '</span></p>' : '') +
    '<div class="sk-callout" role="group" aria-label="Edit menu">' + opts.map(i => '<button type="button" class="sk-callout-btn" data-act="' + i + '">' + esc(c.label(i)) + '</button>').join('') + '</div>' +
    (sp.text ? '<p class="sk-note-text">' + esc(sp.text[0]) + '<mark>' + esc(sp.text[1]) + '</mark>' + esc(sp.text[2] || '') + '</p>' : '') + (sp.lines ? '<div class="sk-app-lines">' + sp.lines.map(t => '<p>' + esc(t) + '</p>').join('') + '</div>' : '') + '</div>'};
  if (style === 'share') {
    const people = (sp.people || []).map(p => '<span class="sk-share-person" aria-hidden="true">' + avatar(p) + '<small>' + esc(p) + '</small></span>').join('');
    const appsRow = opts.filter(i => K.APPS[c.A[i]] || /^(AirDrop|Save to Files)$/.test(c.A[i]));
    const actions = opts.filter(i => !appsRow.includes(i));
    return {tone: 'dim', html: backdrop + '<div class="sk-sheet is-share">' + head + (people ? '<div class="sk-share-people">' + people + '</div>' : '') +
      (appsRow.length ? '<div class="sk-share-apps">' + appsRow.map(i => '<button type="button" class="sk-share-app" data-act="' + i + '">' + (K.APPS[c.A[i]] ? appIcon(c.A[i]) : '<span class="sk-tile" style="--a1:#5AC8FA;--a2:#1F7CF0;--fg:#fff">' + glyph(c.A[i] === 'Save to Files' ? 'folder' : 'wifi') + '</span>') + '<span>' + esc(c.A[i]) + '</span></button>').join('') + '</div>' : '') +
      '<div class="sk-sheet-list">' + actions.map(btn).join('') + '</div>' + cancelBtn + '</div>'};
  }
  return {tone: 'dim', html: backdrop + '<div class="sk-sheet">' + head + (sp.title !== '' ? '<p class="sk-sheet-title">' + esc(sp.title || c.title) + '</p>' : '') + entryField(c) + '<div class="sk-sheet-list">' + opts.map(btn).join('') + '</div>' + cancelBtn + '</div>'};
};

/* ---------- choice: a realistic situation, then a decision ---------- */
function situation(x = {}) {
  const k = x.kind || 'note';
  if (k === 'sms') return '<div class="sk-sit is-sms"><p class="sk-sit-from">' + avatar(x.from || '?') + '<span><b>' + esc(x.from || 'Unknown sender') + '</b><small>' + esc(x.sub || 'Text message · now') + '</small></span></p><p class="sk-bubble">' + esc(x.text) + (x.link ? ' <u>' + esc(x.link) + '</u>' : '') + '</p>' + (x.button ? '<span class="sk-fake-btn">' + esc(x.button) + '</span>' : '') + '</div>';
  if (k === 'call') return '<div class="sk-sit is-call">' + avatar(x.from || 'Support') + '<p><b>' + esc(x.from) + '</b><small>' + esc(x.sub || 'On a call') + '</small></p><p class="sk-sit-quote">“' + esc(x.text) + '”</p>' + (x.code ? '<p class="sk-code-note">' + glyph('bubble') + 'Text: Your code is <b>' + esc(x.code) + '</b>. Don’t share it.</p>' : '') + '</div>';
  if (k === 'web') return '<div class="sk-sit is-web"><p class="sk-url">' + glyph(x.alarm ? 'info' : 'lock') + esc(x.url || 'example.invalid') + '</p><div class="sk-sit-page' + (x.alarm ? ' is-alarm' : '') + '"><b>' + esc(x.title || '') + '</b><p>' + esc(x.text || '') + '</p></div></div>';
  if (k === 'banner') return '<div class="sk-sit is-banner"><div class="sk-banner-card">' + glyph(x.icon || 'qr') + '<span><b>' + esc(x.title) + '</b><small>' + esc(x.text) + '</small></span></div></div>';
  if (k === 'caption') return '<div class="sk-sit is-video">' + photoArt(x.art || 'workshop') + '<span class="sk-play" aria-hidden="true">' + glyph('play') + '</span><p class="sk-caption-line">' + esc(x.text) + '</p></div>';
  if (k === 'voicemail') return '<div class="sk-sit is-vm"><p><b>' + esc(x.from) + '</b><small>' + esc(x.sub || 'Voicemail') + '</small></p><span class="sk-wave" aria-hidden="true">' + '<i></i>'.repeat(16) + '</span><p class="sk-sit-quote">“' + esc(x.text) + '”</p></div>';
  if (k === 'label') return '<div class="sk-sit is-magnify">' + photoArt('label') + '<p class="sk-big-label">' + esc(x.text) + '</p></div>';
  if (k === 'list') return '<div class="sk-sit is-list"><p class="sk-sit-title">' + esc(x.title) + '</p>' + (x.items || []).map(([a, b, on]) => '<p class="sk-sit-row"><span>' + esc(a) + '</span><small>' + esc(b || '') + '</small>' + (on === undefined ? '' : '<i class="sk-mini-switch' + (on ? ' is-on' : '') + '" role="img" aria-label="' + (on ? 'On' : 'Off') + '"></i>') + '</p>').join('') + '</div>';
  if (k === 'checks') return '<div class="sk-sit is-list"><p class="sk-sit-title">' + esc(x.title) + '</p>' + (x.items || []).map(([a, on]) => '<p class="sk-sit-row"><i class="sk-mini-check' + (on ? ' is-on' : '') + '" role="img" aria-label="' + (on ? 'Checked' : 'Not checked') + '"></i><span' + (on ? ' class="is-done"' : '') + '>' + esc(a) + '</span></p>').join('') + '</div>';
  if (k === 'chat') return '<div class="sk-sit is-chat">' + (x.items || []).map(([who, t]) => '<p class="sk-bubble' + (who === 'me' ? ' is-me' : '') + '">' + (who !== 'me' && who !== 'them' ? '<span class="sk-from">' + esc(who) + '</span>' : '') + esc(t) + '</p>').join('') + '</div>';
  if (k === 'place') return '<div class="sk-sit is-place"><div class="sk-map-art" aria-hidden="true"><span class="sk-map-pin" style="left:55%;top:40%">' + glyph('pin') + '</span></div><div class="sk-place-card"><b>' + esc(x.title) + '</b><p>' + esc(x.text) + '</p></div></div>';
  if (k === 'apps') return '<div class="sk-sit is-apps">' + (x.apps || []).map(a => '<span class="sk-app">' + appIcon(a) + '<span class="sk-app-name">' + esc(a) + '</span></span>').join('') + (x.text ? '<p>' + esc(x.text) + '</p>' : '') + '</div>';
  return '<div class="sk-sit is-note">' + (x.icon ? glyph(x.icon) : '') + '<p>' + esc(x.text || '') + '</p></div>';
}
T.choice = c => {
  const opts = c.left().map(i => '<button type="button" class="sk-option" data-act="' + i + '"><span>' + esc(c.label(i)) + '</span></button>').join('');
  return {frame: 'none', tone: 'light', html: '<div class="sk-choice">' + situation(c.spec.sit) + '<div class="sk-options" role="group" aria-label="Choose one">' + opts + '</div></div>'};
};

/* ---------- slider: settings sliders with a live preview ---------- */
const sliderHtml = (c, d, cls = 'sk-slider') => {
  const inc = d.inc ? c.take(d.inc) : -1, dec = d.dec ? c.take(d.dec) : -1;
  return '<div class="' + cls + '" data-slider role="slider" tabindex="0" aria-label="' + esc(d.label) + '" aria-valuemin="0" aria-valuemax="100" data-start="' + (d.start ?? 40) + '"' + (d.vertical ? ' data-axis="y" aria-orientation="vertical"' : '') +
    (inc >= 0 ? ' data-inc="' + inc + '"' : '') + (dec >= 0 ? ' data-dec="' + dec + '"' : '') + (d.preview ? ' data-preview="' + d.preview + '"' : '') + (d.soft ? ' data-soft-dec="' + esc(d.soft) + '" data-soft-inc="' + esc(d.soft) + '"' : '') +
    '><span class="sk-fill"></span><span class="sk-thumb"></span>' + (d.mark ? '<span class="sk-mark" style="--m:' + d.mark / 100 + '"></span>' : '') + (d.icon && cls !== 'sk-slider' ? glyph(d.icon) : '') + '</div>';
};
T.slider = c => {
  const sp = c.spec;
  const sliders = (sp.sliders || []).map(d => '<div class="sk-slider-row">' + (d.title ? '<p class="sk-slider-title">' + esc(d.title) + '</p>' : '') + '<div class="sk-slider-line"><span class="sk-end is-min" aria-hidden="true">' + (d.icon ? glyph(d.icon) : '<small>A</small>') + '</span>' +
    sliderHtml(c, d) + '<span class="sk-end is-max" aria-hidden="true">' + (d.icon ? glyph(d.iconMax || d.icon) : '<b>A</b>') + '</span></div></div>').join('');
  const back = c.pick(/^Back to /)[0];
  const rows = (sp.rows || []).map(a => { const i = c.take(a); return i >= 0 ? autoRow(c, i, 'settings') : ''; }).join('');
  return {tone: sp.tone || 'gray', html: (sp.nav === false ? '' : nav(c, {back: back !== undefined ? c.A[back].replace(/^Back to /, '') : c.crumb, backAct: back ?? -1, title: c.title, large: false})) +
    '<div class="sk-body">' + (sp.magnify ? '<div class="sk-magnify">' + photoArt('label') + '<p class="sk-magnify-text">' + esc(sp.magnify) + '</p></div>' : '') +
    '<div class="sk-group is-sliders">' + sliders + '</div>' + (sp.sample ? '<div class="sk-sample-card"><p class="sk-sample">' + esc(sp.sample) + '</p></div>' : '') + (sp.note ? '<p class="sk-caption">' + esc(sp.note) + '</p>' : '') + (rows ? '<div class="sk-group">' + rows + '</div>' : '') + more(c) + '</div>'};
};

/* ---------- cc: Control Center ---------- */
const CC_GLYPH = {'Airplane Mode': 'plane', 'Wi-Fi': 'wifi', Bluetooth: 'bt', Cellular: 'cell', Focus: 'moon', Flashlight: 'flash', 'Screen Mirroring': 'mirror', 'Do Not Disturb': 'moon', 'Silent Mode': 'bellOff', Volume: 'speaker'};
T.cc = c => {
  const sp = c.spec, on = sp.on || [];
  const g = name => CC_GLYPH[sp.labels?.[name] || name] || CC_GLYPH[name] || 'dots';
  const sliders = (sp.sliders || []).map(d => sliderHtml(c, {...d, vertical: true}, 'sk-cc-slider')).join('');
  const tiles = (sp.tiles || ['Airplane Mode', 'Cellular', 'Wi-Fi', 'Bluetooth']).map(name => {
    const i = c.take(name), label = sp.labels?.[name] || name;
    return '<' + (i >= 0 ? 'button type="button" data-act="' + i + '"' : 'span role="img"') + ' class="sk-cc-tile' + (on.includes(name) ? ' is-on' : '') + (i >= 0 ? '' : ' sk-inert') + '" aria-label="' + esc(label) + (on.includes(name) ? ', on' : '') + '">' + glyph(g(name)) + '</' + (i >= 0 ? 'button' : 'span') + '>';
  }).join('');
  const wide = (sp.wide || []).map(name => {
    const i = c.take(name);
    return '<' + (i >= 0 ? 'button type="button" data-act="' + i + '"' : 'span aria-hidden="true"') + ' class="sk-cc-wide' + (on.includes(name) ? ' is-on' : '') + '">' + glyph(g(name)) + '<span>' + esc(sp.labels?.[name] || name) + (on.includes(name) && sp.state?.[name] ? '<small>' + esc(sp.state[name]) + '</small>' : '') + '</span></' + (i >= 0 ? 'button' : 'span') + '>';
  }).join('');
  const np = sp.nowPlaying ? '<div class="sk-cc-np"><p><b>' + esc(sp.nowPlaying) + '</b><small>' + esc(sp.output || '') + '</small></p><div class="sk-cc-np-btns">' + ['Audio Output', 'Skip Track', 'Screen Mirroring'].map(name => {
    const i = c.take(name);
    return i >= 0 ? '<button type="button" class="sk-cc-mini" data-act="' + i + '" aria-label="' + esc(name) + '">' + glyph(name === 'Skip Track' ? 'next' : name === 'Audio Output' ? 'headphones' : 'mirror') + '</button>' : '';
  }).join('') + '</div></div>' : '';
  return {frame: 'phone', tone: 'cc', below: more(c), html: '<div class="sk-surface sk-cc is-tall"><div class="sk-cc-grid"><div class="sk-cc-block">' + tiles + '</div>' + np + wide + (sliders ? '<div class="sk-cc-sliders">' + sliders + '</div>' : '') + '</div></div>'};
};

window.SageSceneTemplates = {T, context, more, chip, nav, navBtn, primary, row, autoRow, entryField, headCard, situation, split, zonesOf, surface, sliderHtml};
})();
