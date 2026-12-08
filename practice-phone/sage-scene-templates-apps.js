/* SAGE scene templates, part 2: Photos, Camera, Safari, Maps, pickers,
   multi-select lists, crop and straighten, checklists, Clock, Mail, Calendar
   and a pair of practice headphones. Same contract as part 1: every action
   ends on a control, leftovers become plain buttons. */
(() => {
'use strict';
const K = window.SageSceneKit, S = window.SageSceneTemplates;
if (!K || !S) return;
const {esc, glyph, avatar, photoArt, row} = K;
const {T, more, nav, navBtn, primary, autoRow, entryField, split, sliderHtml} = S;
const btn = (c, i, cls, inner, label) => i >= 0 ? '<button type="button" class="' + cls + '" data-act="' + i + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '>' + inner + '</button>' : '<span class="' + cls + ' is-static" aria-hidden="true">' + inner + '</span>';
const tools = (c, names, map) => names.map(n => { const i = c.take(n); const text = i >= 0 ? c.label(i) : n; return btn(c, i, 'sk-tool', glyph(map[n] || 'dots') + '<span>' + esc(text) + '</span>'); }).join('');
const topBtns = (c, names = []) => names.map(n => { const i = c.take(n); return i >= 0 ? navBtn(c, i) : ''; }).join('');

/* Multi-select confirmation shared by photo pickers and day lists. */
function selectBind(c, combos, emptyText) {
  const keys = Object.entries(combos).map(([a, set]) => [c.take(a), set]).filter(([i]) => i >= 0);
  c.reach = keys.map(([i]) => i);
  return (root, api) => {
    const picked = () => [...root.querySelectorAll('[data-pick][aria-pressed="true"]')].map(b => b.dataset.pick).sort().join('|');
    root.addEventListener('click', e => {
      const p = e.target.closest('[data-pick]');
      if (p) {
        p.setAttribute('aria-pressed', String(p.getAttribute('aria-pressed') !== 'true'));
        const n = root.querySelectorAll('[data-pick][aria-pressed="true"]').length, out = root.querySelector('.sk-select-count');
        if (out) out.textContent = n ? n + ' selected' : 'None selected';
        return;
      }
      const b = e.target.closest('[data-confirm]');
      if (!b) return;
      const hit = keys.find(([, set]) => set.slice().sort().join('|') === picked());
      if (hit) api.choose(hit[0], b); else api.soft(picked() || !emptyText ? 'That selection isn’t one of the choices here. Check it and try again.' : emptyText);
    });
  };
}

/* ---------- photos: grid, viewer, editor and multi-select ---------- */
const PHOTO_TOOLS = {Share: 'share', Favorite: 'heart', Info: 'info', Delete: 'trash', 'Delete Permanently': 'trash', Edit: 'pencil', Hide: 'eye', 'Play Slideshow': 'play', Crop: 'crop', Adjust: 'dial', 'Adjust Light': 'sun', Filters: 'sun', 'Auto Enhance': 'star', Markup: 'pencil', Recover: 'undo', Rename: 'pencil', Reset: 'undo', Revert: 'undo', Retake: 'camera', 'Add a page': 'plus'};
T.photos = c => {
  const sp = c.spec, mode = sp.mode || 'grid';
  if (mode === 'viewer' || mode === 'edit') {
    const bar = tools(c, sp.tools || [], PHOTO_TOOLS), top = topBtns(c, sp.top), left = sp.left ? topBtns(c, sp.left) : '';
    return {tone: mode === 'edit' ? 'dark' : 'light', html: '<div class="sk-nav">' + (left || '<span class="sk-nav-btn is-back is-static" aria-hidden="true">' + glyph('prev') + '</span>') + '<span class="sk-nav-title">' + esc(sp.heading || c.title) + '</span><span class="sk-nav-right">' + top + '</span></div>' +
      '<div class="sk-viewer' + (sp.tilt ? ' is-tilted' : '') + (sp.cropped ? ' is-cropped' : '') + '">' + photoArt(sp.photo || c.title) + '</div>' + more(c) + '<div class="sk-toolbar">' + bar + '</div>'};
  }
  const items = (sp.items || []).map(it => {
    const o = typeof it === 'string' ? {name: it} : it;
    const i = o.a ? c.take(o.a) : -1;
    const label = o.label || (o.a ? split(o.a).label : o.name);
    const art = photoArt(o.art || o.name) + (o.badge ? '<span class="sk-photo-badge">' + esc(o.badge) + '</span>' : '') + (o.sel ? '<span class="sk-photo-check is-on" aria-hidden="true">' + glyph('check') + '</span>' : '');
    if (mode === 'select') return '<button type="button" class="sk-photo" data-pick="' + esc(o.name) + '" aria-pressed="false">' + art + '<span class="sk-photo-name">' + esc(o.name) + '</span><span class="sk-photo-check" aria-hidden="true">' + glyph('check') + '</span></button>';
    return i >= 0 ? '<button type="button" class="sk-photo" data-act="' + i + '" aria-label="' + esc(c.label(i)) + '">' + art + '<span class="sk-photo-name">' + esc(label) + '</span></button>'
      : '<span class="sk-photo sk-inert">' + art + '<span class="sk-photo-name">' + esc(label) + '</span></span>';
  }).join('');
  const bind = mode === 'select' ? selectBind(c, sp.combos || {}, 'Tap the photos you want first.') : null;
  const confirm = mode === 'select' ? '<div class="sk-select-bar"><span class="sk-select-count" aria-live="polite">None selected</span><button type="button" class="sk-pill-btn is-primary" data-confirm>' + esc(sp.confirm || 'Done') + '</button></div>' : '';
  const segs = (sp.tabs || []).map(n => { const i = c.take(n); return btn(c, i, 'sk-seg' + (n === sp.tab ? ' is-on' : ''), esc(n)); }).join('');
  const search = sp.search ? btn(c, c.take(sp.search), 'sk-search', glyph('search') + '<span>' + esc(sp.search) + '</span>') : '';
  const rows = (sp.rows || []).map(a => { const i = c.take(a); return i >= 0 ? autoRow(c, i, 'settings') : ''; }).join('');
  return {tone: 'light', bind, html: nav(c, {back: sp.back ?? c.crumb, title: sp.heading || c.title, large: true, right: topBtns(c, sp.top), left: sp.left ? topBtns(c, sp.left) : ''}) +
    '<div class="sk-body">' + search + entryField(c, {cls: 'is-top'}) + primary(c, sp.primary) + (items ? '<div class="sk-photo-grid">' + items + '</div>' : '') + confirm + (rows ? '<div class="sk-group">' + rows + '</div>' : '') + more(c) + '</div>' +
    (segs ? '<div class="sk-segbar">' + segs + '</div>' : '')};
};

/* ---------- crop and straighten: a handle you actually drag ---------- */
T.crop = c => {
  const sp = c.spec, straighten = sp.mode === 'straighten';
  const handle = sliderHtml(c, {label: straighten ? 'Straighten' : 'Crop corner', inc: sp.inc, dec: sp.dec, start: straighten ? 30 : 10, preview: straighten ? 'tilt' : 'crop', soft: sp.soft});
  return {tone: 'dark', html: '<div class="sk-nav"><span class="sk-nav-btn is-static" aria-hidden="true">Cancel</span><span class="sk-nav-title">' + esc(straighten ? 'Straighten' : 'Crop') + '</span><span class="sk-nav-btn is-static" aria-hidden="true">Done</span></div>' +
    '<div class="sk-viewer sk-cropper' + (straighten ? ' is-straighten' : '') + '"><div class="sk-crop-photo">' + photoArt(sp.photo || 'garden') + '</div><span class="sk-crop-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' + (straighten ? '<span class="sk-level" aria-hidden="true"></span>' : '') + '</div>' +
    '<div class="sk-crop-control"><p class="sk-caption is-light">' + esc(straighten ? 'Drag to straighten' : 'Drag the corner handle') + '</p>' + handle + '</div>' + more(c)};
};

/* ---------- camera ---------- */
const MODES = ['Time-lapse', 'Slo-mo', 'Video', 'Photo', 'Portrait'];
T.camera = c => {
  const sp = c.spec, mode = sp.mode || 'Photo';
  const shutter = c.pick(/^(Take Photo|Press Shutter|Start Recording|Stop Recording|Take Photo now|Capture another page)$/)[0] ?? -1;
  const flip = c.pick(/^(Switch to (Front|Rear) Camera|Switch Camera)$/)[0] ?? -1;
  const thumb = c.pick(/^(Open last photo|Tap Thumbnail, then Play|Open the thumbnail|Open the selfie|Open Photos|Review captured page)$/)[0] ?? -1;
  const modes = MODES.map(m => btn(c, c.take(m), 'sk-mode' + (m === mode ? ' is-on' : ''), esc(m.toUpperCase()), m)).join('');
  const spots = (sp.spots || []).map(([a, x, y, w, h]) => { const i = c.take(a); return i >= 0 ? '<button type="button" class="sk-spot" data-act="' + i + '" style="left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + h + '%" aria-label="' + esc(c.label(i)) + '"></button>' : ''; }).join('');
  const strip = (sp.strip || []).map(n => { const i = c.take(n); return btn(c, i, 'sk-cam-chip' + ((sp.on || []).includes(n) ? ' is-on' : ''), esc(i >= 0 ? c.label(i) : n)); }).join('');
  const top = (sp.top || []).map(n => { const i = c.take(n); return btn(c, i, 'sk-cam-top', glyph(n === 'Camera Controls' ? 'dots' : n === 'Turn on flash' ? 'flash' : n === 'Cancel scan' ? 'close' : 'dots') + '<span class="sg-sr">' + esc(n) + '</span>', n); }).join('');
  return {tone: 'camera', html: '<div class="sk-camera"><div class="sk-cam-top-bar">' + (sp.recording ? '<span class="sk-rec">' + esc(sp.recording) + '</span>' : '<span class="sk-cam-flash" aria-hidden="true">' + glyph('flash') + '</span>') + (sp.timer ? '<span class="sk-cam-timer">' + glyph('timer') + esc(sp.timer) + '</span>' : '') + top + '</div>' +
    '<div class="sk-viewfinder"><div class="sk-vf-art">' + photoArt(sp.scene || 'plant') + spots + (sp.focus ? '<span class="sk-focus-box" style="left:' + sp.focus[0] + '%;top:' + sp.focus[1] + '%"></span>' : '') + (sp.doc ? '<span class="sk-doc-outline"></span>' : '') + '</div>' + (sp.banner ? '<span class="sk-cam-banner">' + glyph('globe') + esc(sp.banner) + '</span>' : '') + '</div>' +
    (strip ? '<div class="sk-cam-strip">' + strip + '</div>' : '') + (sp.noModes ? '' : '<div class="sk-modes">' + modes + '</div>') + more(c) +
    '<div class="sk-cam-bottom">' + btn(c, thumb, 'sk-thumb-btn', photoArt(sp.last || 'garden'), thumb >= 0 ? c.A[thumb] : '') +
    btn(c, shutter, 'sk-shutter' + (mode === 'Video' ? ' is-video' : '') + (sp.recording ? ' is-recording' : ''), '<span></span>', shutter >= 0 ? c.A[shutter] : '') + btn(c, flip, 'sk-flip', glyph('flip'), flip >= 0 ? c.A[flip] : '') + '</div></div>'};
};

/* ---------- browser: Safari page, toolbar, link preview and tab overview ---------- */
const WEB_TOOLS = {Back: 'prev', Forward: 'next', Share: 'share', Bookmarks: 'book', Tabs: 'tabs', 'Open Page Menu': 'aa', 'Page Menu': 'aa', Reload: 'undo', 'New Tab (+)': 'plus', 'Open Safari Tab Overview': 'tabs'};
T.browser = c => {
  const sp = c.spec;
  const hold = c.take('Touch and Hold Link'), open = c.pick(/^Open (Link|Address Link)$/)[0] ?? -1;
  const link = sp.link ? '<p class="sk-web-link-line"><button type="button" class="sk-web-link"' + (hold >= 0 ? ' data-hold="' + hold + '"' : '') + (open >= 0 ? ' data-act="' + open + '"' : '') + ' aria-label="Link: ' + esc(sp.link) + '">' + esc(sp.link) + '</button></p>' : '';
  const pageBtns = (sp.buttons || []).map(a => { const i = c.take(a); return i >= 0 ? '<button type="button" class="sk-web-btn" data-act="' + i + '">' + esc(c.label(i)) + '</button>' : ''; }).join('');
  const bar = (sp.tools || ['Back', 'Forward', 'Share', 'Bookmarks', 'Tabs']).map(n => { const i = c.take(n); return WEB_TOOLS[n] ? btn(c, i, 'sk-web-tool', glyph(WEB_TOOLS[n]) + '<span class="sg-sr">' + esc(n) + '</span>', n) : btn(c, i, 'sk-web-tool is-text', esc(n)); }).join('');
  const page = sp.tabs ? '<div class="sk-tab-grid">' + sp.tabs.map(t => {
    const o = c.take(t.open || ''), x = c.take(t.close || '');
    return '<div class="sk-tab-card">' + (o >= 0 ? '<button type="button" class="sk-tab-open" data-act="' + o + '" aria-label="' + esc(c.label(o)) + '">' : '<span class="sk-tab-open">') + '<span class="sk-tab-page">' + photoArt(t.art || 'page') + '</span><span class="sk-tab-title">' + esc(t.title) + '</span>' + (o >= 0 ? '</button>' : '</span>') +
      (x >= 0 ? '<button type="button" class="sk-tab-close" data-act="' + x + '" aria-label="' + esc(c.label(x)) + '">' + glyph('close') + '</button>' : '') + '</div>';
  }).join('') + '</div>'
    : '<div class="sk-web-page' + (sp.alarm ? ' is-alarm' : '') + (sp.reader ? ' is-reader' : '') + '"><h3>' + esc(sp.heading || c.title) + '</h3>' + link + pageBtns + (sp.lines || ['', '', '']).map(t => t ? '<p>' + esc(t) + '</p>' : '<p class="sk-skel"></p>').join('') + '</div>';
  return {tone: 'light', html: '<div class="sk-web">' + page + more(c) + '<div class="sk-web-bar">' + (sp.tabs ? '' : '<p class="sk-url">' + glyph(sp.alarm ? 'info' : 'lock') + esc(sp.url || 'library.example') + '</p>') + '<div class="sk-web-tools">' + bar + '</div></div></div>'};
};

/* ---------- map: search, places and routes ---------- */
const MODE_ICON = {Walk: 'walk', Drive: 'car', Transit: 'bus'};
T.map = c => {
  const sp = c.spec;
  const field = c.s.entry ? entryField(c, {cls: 'is-map'}) : sp.search ? btn(c, c.take(sp.search), 'sk-search is-map', glyph('search') + '<span>' + esc(sp.search) + '</span>') : '<div class="sk-search is-map is-static" aria-hidden="true">' + glyph('search') + '<span>Search Maps</span></div>';
  const go = primary(c, sp.primary);
  const modes = c.pick(/^(Walk|Drive|Transit) · /).map(i => { const [m, t] = c.A[i].split(' · '); return '<button type="button" class="sk-route-mode" data-act="' + i + '">' + glyph(MODE_ICON[m]) + '<b>' + esc(t) + '</b><small>' + esc(m) + '</small></button>'; }).join('');
  const big = c.pick(/^(Directions|Go|End Route|Directions · .+)$/).map(i => { const p = c.A[i].split(' · '); return '<button type="button" class="sk-big-btn' + (c.A[i] === 'End Route' ? ' is-red' : '') + (p.length > 1 ? ' is-two' : '') + '" data-act="' + i + '"><span>' + esc(p[0]) + '</span>' + (p.length > 1 ? '<small>' + esc(p.slice(1).join(' · ')) + '</small>' : '') + '</button>'; }).join('');
  const rows = c.left().map(i => autoRow(c, i, sp.style || 'plain')).join('');
  return {tone: 'map', html: '<div class="sk-map"><div class="sk-map-art" aria-hidden="true"><span class="sk-map-pin" style="left:' + (sp.pin?.[0] ?? 58) + '%;top:' + (sp.pin?.[1] ?? 38) + '%">' + glyph('pin') + '</span>' + (sp.route ? '<span class="sk-map-route"></span>' : '') + '</div>' +
    '<div class="sk-map-sheet">' + field + go + (sp.place ? '<div class="sk-place"><b>' + esc(sp.place) + '</b><small>' + esc(sp.sub || '') + '</small></div>' : '') + (sp.nav ? '<p class="sk-nav-banner">' + glyph('walk') + esc(sp.nav) + '</p>' : '') +
    (modes ? '<div class="sk-route-modes">' + modes + '</div>' : '') + big + (rows ? '<div class="sk-group">' + rows + '</div>' : '') + '</div></div>'};
};

/* ---------- picker: wheels for times, dates and durations ---------- */
T.picker = c => {
  const sp = c.spec, cols = sp.cols;
  const combos = Object.entries(sp.combos).map(([a, v]) => [c.take(a), v]).filter(([i]) => i >= 0);
  c.reach = combos.map(([i]) => i);
  const start = sp.start || cols.map(col => col[0]);
  const wheels = cols.map((col, k) => '<div class="sk-wheel' + (col.length <= 3 ? ' is-short' : '') + '" role="radiogroup" aria-label="' + esc(sp.colLabels?.[k] || 'Choice ' + (k + 1)) + '">' + col.map(v =>
    '<button type="button" role="radio" class="sk-wheel-opt" data-col="' + k + '" data-val="' + esc(v) + '" aria-checked="' + (v === start[k]) + '">' + esc(v) + '</button>').join('') + '</div>').join('');
  return {tone: 'gray', html: nav(c, {back: sp.back ?? c.crumb, title: sp.heading || c.title, large: false}) + '<div class="sk-body">' + (sp.lead ? '<p class="sk-caption is-lead">' + esc(sp.lead) + '</p>' : '') +
    '<div class="sk-picker">' + wheels + '</div><button type="button" class="sk-big-btn" data-confirm>' + esc(sp.confirm || 'Set') + '</button>' + more(c) + '</div>',
    bind: (root, api) => {
      root.addEventListener('click', e => {
        const o = e.target.closest('.sk-wheel-opt');
        if (o) { for (const x of root.querySelectorAll('.sk-wheel-opt[data-col="' + o.dataset.col + '"]')) x.setAttribute('aria-checked', String(x === o)); return; }
        const b = e.target.closest('[data-confirm]');
        if (!b) return;
        const now = cols.map((col, k) => root.querySelector('.sk-wheel-opt[data-col="' + k + '"][aria-checked="true"]')?.dataset.val);
        const hit = combos.find(([, v]) => v.every((x, k) => x === now[k]));
        if (hit) api.choose(hit[0], b); else api.soft('That setting isn’t one of the choices here. Change it and try again.');
      });
    }};
};

/* ---------- multi: a list where you tick several items, then confirm ---------- */
T.multi = c => {
  const sp = c.spec;
  const items = (sp.items || []).map(n => '<button type="button" class="' + (sp.chips ? 'sk-day' : 'sk-row sk-row-pick') + '" data-pick="' + esc(n) + '" aria-pressed="false"' + (sp.full?.[n] ? ' aria-label="' + esc(sp.full[n]) + '"' : '') + '><span class="sk-row-text"><span>' + esc(n) + '</span></span><span class="sk-row-check">' + glyph('check') + '</span></button>').join('');
  return {tone: 'gray', bind: selectBind(c, sp.combos || {}, ''), html: nav(c, {back: sp.back ?? c.crumb, title: sp.heading || c.title, large: false}) +
    '<div class="sk-body">' + (sp.lead ? '<p class="sk-caption is-lead">' + esc(sp.lead) + '</p>' : '') + '<div class="' + (sp.chips ? 'sk-days' : 'sk-group') + '">' + items + '</div><div class="sk-select-bar"><span class="sk-select-count" aria-live="polite">None selected</span><button type="button" class="sk-pill-btn is-primary" data-confirm>' + esc(sp.confirm || 'Done') + '</button></div>' + more(c) + '</div>'};
};

/* ---------- checklist: Reminders and Notes lists ---------- */
T.checklist = c => {
  const sp = c.spec;
  const items = (sp.items || []).map(name => {
    const on = (sp.checked || []).includes(name), i = c.take((on ? 'Uncheck ' : 'Check ') + name);
    return '<div class="sk-check-row' + (on ? ' is-on' : '') + '">' + (i >= 0 ? '<button type="button" class="sk-check" role="checkbox" aria-checked="' + on + '" data-act="' + i + '" aria-label="' + esc(name) + '"></button>' : '<span class="sk-check" role="checkbox" aria-checked="' + on + '" aria-disabled="true" aria-label="' + esc(name) + '"></span>') + '<span>' + esc(name) + '</span></div>';
  }).join('');
  const top = topBtns(c, sp.top);
  return {tone: 'light', html: nav(c, {back: sp.back ?? 'Lists', title: sp.heading || c.title, large: true, right: top}) +
    '<div class="sk-body"><div class="sk-checklist is-' + (sp.color || 'orange') + '">' + items + (c.s.entry ? '<div class="sk-check-row is-new"><span class="sk-check" aria-hidden="true"></span>' + entryField(c, {cls: 'is-inline'}) + '</div>' : '') + '</div>' + more(c) + '</div>'};
};

/* ---------- clock: stopwatch, timer, alarms ---------- */
T.clock = c => {
  const sp = c.spec, mode = sp.mode || 'stopwatch';
  const round = (n, cls) => btn(c, c.take(n), 'sk-round-btn ' + cls, '<span>' + esc(n) + '</span>');
  let body = '';
  if (mode === 'stopwatch') body = '<p class="sk-big-time">' + esc(sp.time || '00:00.00') + '</p><div class="sk-round-row">' + (sp.left || []).map(n => round(n, 'is-gray')).join('') + (sp.right || []).map(n => round(n, /Stop/.test(n) ? 'is-red' : 'is-green')).join('') + '</div>' +
    (sp.laps ? '<div class="sk-group is-dark">' + sp.laps.map(([a, b]) => row({label: a, value: b})).join('') + '</div>' : '');
  else if (mode === 'timer') body = '<div class="sk-timer-ring" style="--p:' + (sp.p ?? .7) + '"><b>' + esc(sp.time || '3:42') + '</b></div><div class="sk-round-row">' + (sp.left || []).map(n => round(n, 'is-gray')).join('') + (sp.right || []).map(n => round(n, 'is-orange')).join('') + '</div>';
  else body = '<div class="sk-group is-alarms">' + (sp.alarms || []).map(([time, sub, on, sw, tap]) => {
    const i = sw ? c.take(sw) : -1, t = tap ? c.take(tap) : -1;
    const text = '<span><b>' + esc(time) + '</b><small>' + esc(sub) + '</small></span>';
    return '<div class="sk-alarm' + (on ? ' is-on' : '') + '">' + (t >= 0 ? '<button type="button" class="sk-alarm-main" data-act="' + t + '">' + text + '</button>' : text) +
      (i >= 0 ? '<button type="button" class="sk-switch" role="switch" aria-checked="' + on + '" aria-label="' + esc(time) + ' alarm" data-act="' + i + '"><span></span></button>' : '<span class="sk-switch is-static" role="switch" aria-checked="' + on + '" aria-disabled="true" aria-label="' + esc(time) + ' alarm"><span></span></span>') + '</div>';
  }).join('') + '</div>';
  const tabs = [['World Clock', 'globe'], ['Alarm', 'clock'], ['Stopwatch', 'timer'], ['Timers', 'timer']].map(([n, g]) => {
    let i = c.take(n);
    if (i < 0 && n === 'Timers') i = c.take('Timer');
    if (i < 0 && n === 'Alarm') i = c.take('Return to Alarm');
    return btn(c, i, 'sk-tab' + (n === sp.tab ? ' is-on' : ''), glyph(g) + '<span>' + esc(n) + '</span>');
  }).join('');
  return {tone: 'dark', html: '<div class="sk-nav"><span></span><span class="sk-nav-title">' + esc(sp.heading || '') + '</span><span class="sk-nav-right">' + topBtns(c, sp.top) + '</span></div>' +
    (sp.big ? '<h3 class="sk-large-title">' + esc(sp.big) + '</h3>' : '') + '<div class="sk-body is-clock">' + body + more(c) + '</div><nav class="sk-tabbar is-dark">' + tabs + '</nav>'};
};

/* ---------- mail: inbox, reading and composing ---------- */
const MAIL_TOOLS = {Archive: 'folder', Flag: 'bookmark', 'Reply Arrow': 'undo', 'Mark as Unread': 'mail', Trash: 'trash', 'Attach File': 'doc', 'Photo Library': 'photo', 'Scan Document': 'scan'};
T.mail = c => {
  const sp = c.spec;
  if (sp.mode === 'compose') {
    const fields = ['To', 'Cc/Bcc', 'Subject'].map(f => {
      const val = sp.fields?.[f] ?? '', i = c.take(f);
      const input = c.s.entry && sp.entryAt === f;
      return '<div class="sk-mail-field"><span>' + esc(f) + ':</span>' + (input ? '<input data-entry type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="180"' + (f === 'To' ? ' inputmode="email"' : '') + ' aria-label="' + esc(c.s.entry.label || f) + '">' : i >= 0 ? '<button type="button" class="sk-link-btn" data-act="' + i + '">' + esc(val || f) + '</button>' : '<b>' + esc(val) + '</b>') + '</div>';
    }).join('');
    const body = c.s.entry && sp.entryAt === 'Body' ? '<textarea data-entry class="sk-mail-body" rows="3" aria-label="' + esc(c.s.entry.label || 'Message body') + '"></textarea>' : '<p class="sk-mail-body is-static">' + esc(sp.body || '') + '</p>';
    const attach = (sp.attachments || []).map(a => '<span class="sk-attach">' + glyph('doc') + esc(a) + '</span>').join('');
    const send = c.take('Send'), cancel = c.take('Cancel');
    const bar = sp.tools ? '<div class="sk-toolbar">' + tools(c, sp.tools, MAIL_TOOLS) + '</div>' : '', go = primary(c, sp.primary);
    return {tone: 'light', html: '<div class="sk-nav">' + btn(c, cancel, 'sk-nav-btn', 'Cancel') + '<span class="sk-nav-title">' + esc(sp.heading || 'New Message') + '</span><span class="sk-nav-right">' + btn(c, send, 'sk-send', glyph('send'), 'Send') + '</span></div>' +
      '<div class="sk-body is-mail">' + fields + body + attach + go + more(c) + '</div>' + bar};
  }
  if (sp.mode === 'read') {
    const bar = tools(c, sp.tools || ['Archive', 'Flag', 'Reply Arrow', 'Mark as Unread'], MAIL_TOOLS);
    return {tone: 'light', html: nav(c, {back: 'Inbox', title: '', large: false}) + '<div class="sk-body is-mail"><h3 class="sk-mail-subject">' + esc(sp.subject) + '</h3><p class="sk-mail-from">' + avatar(sp.from) + '<span><b>' + esc(sp.from) + '</b><small>To: ' + esc(sp.to || 'You and 24 others') + '</small></span></p>' +
      '<p class="sk-mail-body is-static">' + esc(sp.body || '') + '</p>' + more(c) + '</div><div class="sk-toolbar">' + bar + '</div>'};
  }
  const compose = c.take('Compose');
  const rows = (sp.rows || []).map(([from, subject, preview, a]) => {
    const i = a ? c.take(a) : -1;
    const inner = avatar(from) + '<span class="sk-mail-text"><b>' + esc(from) + '</b><span>' + esc(subject) + '</span><small>' + esc(preview || '') + '</small></span>';
    return i >= 0 ? '<button type="button" class="sk-mail-row" data-act="' + i + '">' + inner + '</button>' : '<div class="sk-mail-row is-static">' + inner + '</div>';
  }).join('');
  const back = sp.backAct ? c.take(sp.backAct) : -1;
  const search = sp.search ? btn(c, c.take(sp.search), 'sk-search', glyph('search') + '<span>Search</span>') : '';
  return {tone: 'light', html: nav(c, {back: back >= 0 ? c.label(back) : sp.back ?? 'Mailboxes', backAct: back, title: sp.heading || c.title, large: true, right: topBtns(c, sp.top || ['Edit'])}) +
    '<div class="sk-body">' + search + entryField(c, {cls: 'is-top'}) + '<div class="sk-mail-list">' + rows + '</div>' + more(c) + '</div>' +
    '<div class="sk-mail-foot">' + btn(c, compose, 'sk-compose-btn', glyph('compose'), 'Compose') + '</div>'};
};

/* ---------- calendar: a month at a glance ---------- */
T.calendar = c => {
  const sp = c.spec;
  const days = Array.from({length: 35}, (_, k) => k - 6).map(d => '<span class="sk-day' + (d === 21 ? ' is-today' : '') + (d === 24 ? ' has-event' : '') + '">' + (d > 0 && d <= 30 ? d : '') + '</span>').join('');
  const bottom = (sp.bottom || ['Today', 'Calendars', 'Inbox']).map(n => btn(c, c.take(n), 'sk-text-btn', esc(n))).join('');
  return {tone: 'light', html: nav(c, {back: '2026', title: 'November', large: true, right: topBtns(c, sp.top || ['Add Event'])}) +
    '<div class="sk-body"><div class="sk-month"><p class="sk-week" aria-hidden="true"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></p><div class="sk-days" aria-hidden="true">' + days + '</div></div>' + more(c) + '</div><div class="sk-bottom-bar">' + bottom + '</div>'};
};

/* ---------- gadget: practice headphones with a pairing button ---------- */
T.gadget = c => {
  const sp = c.spec;
  const pair = c.take(sp.hold), off = c.take(sp.off || ''), vol = c.take(sp.vol || '');
  return {frame: 'none', tone: 'light', html: '<div class="sk-gadget"><div class="sk-case">' + glyph('headphones', 'sk-case-art') + '<p class="sk-case-name">' + esc(sp.name || 'Harbor Headphones') + '</p><span class="sk-led" aria-hidden="true"></span>' +
    (pair >= 0 ? '<button type="button" class="sk-pair-btn" data-hold="' + pair + '" aria-label="Touch and hold the Pair button"><span>Pair</span></button>' : '') +
    '<div class="sk-case-side">' + (off >= 0 ? '<button type="button" class="sk-case-switch" data-act="' + off + '">' + esc(c.label(off)) + '</button>' : '') + (vol >= 0 ? '<button type="button" class="sk-case-switch" data-act="' + vol + '">' + esc(c.label(vol)) + '</button>' : '') + '</div></div>' + more(c) + '</div>'};
};

window.SageSceneTemplates.ready = true;
})();
