/* SAGE scene kit: original drawings and the shared interaction engine for the
   focused practice scenes in lessons.html.
   Every control a learner can use is bound to one of the step's original
   actions (data-act, data-hold, a slider direction, a gesture zone or a drop
   target), and every route ends in the player's choose(index), so answer
   checking is exactly the original rule. Nothing here stores progress. */
(() => {
'use strict';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const reduced = () => document.documentElement.classList.contains('pp-reduce-motion') || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/* ---------- Glyphs (24px grid, drawn for this project) ---------- */
const F = d => '<path fill="currentColor" stroke="none" d="' + d + '"/>';
const G = {
  phone: F('M6.6 3.2h2.9c.4 0 .8.3.9.7l1 3.3c.1.4 0 .8-.3 1l-1.7 1.3a11.5 11.5 0 0 0 5.3 5.3l1.3-1.7c.3-.3.7-.4 1-.3l3.3 1c.4.1.7.5.7.9v2.9c0 1-.8 1.9-1.9 1.9C10.3 21.4 2.6 13.7 2.6 5.1c0-1 .9-1.9 1.9-1.9z'),
  bubble: F('M12 4c-5 0-9 3.3-9 7.4 0 2.3 1.3 4.4 3.3 5.8L5.5 21l4.4-2.1c.7.1 1.4.2 2.1.2 5 0 9-3.3 9-7.4S17 4 12 4z'),
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.5 8 5.5 8-5.5"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/>' + F('m15.8 8.2-2.6 5-5 2.6 2.6-5z'),
  camera: '<path d="M4 8.5a2 2 0 0 1 2-2h2l1.6-2h4.8l1.6 2h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.6" r="3.4"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  weather: '<circle cx="9" cy="9" r="3.6" fill="#FFD84D" stroke="none"/><path fill="#fff" stroke="none" d="M8 19.5h9.5a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6 1.3A3 3 0 0 0 8 19.5z"/>',
  note: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4.5"/>',
  list: '<path d="M10 7h9M10 12h9M10 17h9"/>' + F('M5 5.5h2.5V8H5zM5 10.8h2.5v2.5H5zM5 16h2.5v2.5H5z'),
  map: '<path d="M9 4.5 4 6.5v13l5-2 6 2 5-2v-13l-5 2z"/><path d="M9 4.5v13M15 6.5v13"/>',
  person: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20c.9-3.7 3.8-5.7 7.2-5.7s6.3 2 7.2 5.7"/>',
  video: '<rect x="3" y="7" width="12" height="10" rx="2.5"/><path d="m15 11 5.5-3.5v9L15 13z"/>',
  folder: '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  calc: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8 7.5h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" stroke-width="2.6"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.7 10.7c.6.5 1 1.2 1.1 2V16h5.2v-.3c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"/>',
  book: '<path d="M4 5.5c2.7-1 5.4-.8 8 .9 2.6-1.7 5.3-1.9 8-.9v13c-2.7-1-5.4-.8-8 .9-2.6-1.7-5.3-1.9-8-.9z"/><path d="M12 6.4v13"/>',
  music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  wallet: '<rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M3.5 10h17M15 14.5h2.5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  puzzle: '<path d="M9 4h3.5v2a1.5 1.5 0 0 0 3 0V4H19v5.5h-2a1.5 1.5 0 0 0 0 3h2V19h-5.5v-2a1.5 1.5 0 0 0-3 0v2H5v-5.5h2a1.5 1.5 0 0 0 0-3H5V4z"/>',
  a11y: '<circle cx="12" cy="4.8" r="1.9" fill="currentColor" stroke="none"/><path d="M4.5 8.4c5 1.3 10 1.3 15 0M12 9.6v4.6m0 0-3.2 6.3m3.2-6.3 3.2 6.3"/>',
  textsize: '<path d="M3 18 7.5 6 12 18M4.6 14h5.8M13.5 18l3.2-8 3.3 8M14.5 15.5h4.4"/>',
  motion: '<circle cx="9" cy="12" r="5"/><path d="M16 7.5a6 6 0 0 1 0 9M19 5a9.5 9.5 0 0 1 0 14"/>',
  hand: '<path d="M8 13V5.8a1.5 1.5 0 0 1 3 0V11m0-1.5V4.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V13a7 7 0 0 1-7 7h-.6a6 6 0 0 1-4.8-2.4L4 16a1.6 1.6 0 0 1 2.4-2.1L8 15.3"/>',
  speaker: F('M4 9.5h3.5L12 6v12l-4.5-3.5H4z') + '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute: F('M4 9.5h3.5L12 6v12l-4.5-3.5H4z') + '<path d="m16 9.5 5 5M21 9.5l-5 5"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.5a5 5 0 0 1 6.8 0"/><circle cx="12" cy="18.8" r="1.3" fill="currentColor" stroke="none"/>',
  bt: '<path d="m7 7.5 10 9-5 4.5V3l5 4.5-10 9"/>',
  cell: '<path d="M5 19v-3M9.5 19v-6M14 19V9.5M18.5 19V5.5" stroke-width="2.8"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  bellOff: '<path d="M6 16.5V11a6 6 0 0 1 9.7-4.7M18 11v5.5l1.5 1.5H8M10 20.5a2 2 0 0 0 4 0M4 4l16 16"/>',
  moon: F('M14.5 3.5A8.5 8.5 0 1 0 20.5 15 7 7 0 0 1 14.5 3.5z'),
  battery: '<rect x="3" y="7.5" width="16" height="9" rx="2.2"/><path d="M21 10.5v3"/>' + F('M5 9.5h7v5H5z'),
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
  cc: '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M10.5 10.2a2.2 2.2 0 1 0 0 3.6M17 10.2a2.2 2.2 0 1 0 0 3.6"/>',
  plane: F('M21 15.5v-1.8l-7.5-4.6V4a1.5 1.5 0 0 0-3 0v5.1L3 13.7v1.8l7.5-2.3v5l-2 1.5V21l3.5-1 3.5 1v-1.3l-2-1.5v-5z'),
  flash: '<path d="M8 3h8v3l-2.5 3.5V20a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V9.5L8 6z"/>',
  mirror: '<rect x="3" y="5" width="14" height="10" rx="2"/><path d="M8 19h8M21 9v8a2 2 0 0 1-2 2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  keypad: F('M5 4h3v3H5zM10.5 4h3v3h-3zM16 4h3v3h-3zM5 9.5h3v3H5zM10.5 9.5h3v3h-3zM16 9.5h3v3h-3zM5 15h3v3H5zM10.5 15h3v3h-3zM16 15h3v3h-3zM10.5 20h3v1.5h-3z'),
  next: '<path d="m9 5.5 6.5 6.5L9 18.5"/>',
  prev: '<path d="M15 5.5 8.5 12l6.5 6.5"/>',
  send: F('M12 4a1 1 0 0 1 .7.3l5.5 5.5a1 1 0 1 1-1.4 1.4L13 7.4V19a1 1 0 0 1-2 0V7.4l-3.8 3.8a1 1 0 1 1-1.4-1.4l5.5-5.5A1 1 0 0 1 12 4z'),
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  dots: F('M4.5 10.5h3v3h-3zM10.5 10.5h3v3h-3zM16.5 10.5h3v3h-3z'),
  share: '<path d="M12 3.5v11M8 7.5l4-4 4 4M6 11v8.5h12V11"/>',
  tabs: '<rect x="4" y="7" width="12" height="12" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10C19.5 15.4 12 20 12 20z"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/>',
  trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',
  crop: '<path d="M7 3v14h14M3 7h14v14"/>',
  dial: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v4M12 16.5v4M8 12h8"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4.5l2.5 1.5M9.5 2.5h5"/>',
  flip: '<path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2"/><path d="M20 4v4h-4M4 20v-4h4"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  walk: '<circle cx="13" cy="4.5" r="1.9" fill="currentColor" stroke="none"/><path d="m10.5 21 2-6.5-3-2.5 1.5-4.5 3 1.5 2 3.5M9 13l-2 2.5M12.5 14.5l2.5 6.5"/>',
  car: '<path d="M4.5 16v-4l2.2-5h10.6l2.2 5v4z"/><circle cx="8" cy="16.5" r="1.7"/><circle cx="16" cy="16.5" r="1.7"/>',
  bus: '<rect x="5.5" y="3.5" width="13" height="15" rx="2.5"/><path d="M5.5 11h13M8 21v-2.5M16 21v-2.5"/>',
  doc: '<path d="M6.5 3h7.5l4.5 4.5V20a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M13.5 3v5h5"/>',
  photo: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="15.5" cy="9" r="1.6"/><path d="m3.5 17 5-5 4 4 3-3 5 4.5"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M4 12h16"/>',
  compose: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M12.5 4H5a1 1 0 0 0-1 1v7.5"/>',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
  qr: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
  bookmark: '<path d="M6.5 4h11v16l-5.5-4-5.5 4z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  voicemail: '<circle cx="7" cy="12" r="3.5"/><circle cx="17" cy="12" r="3.5"/><path d="M7 15.5h10"/>',
  star: F('m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z'),
  assist: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/>',
  aa: '<path d="M3 18 6.5 9 10 18M4 15.2h5M12.5 18l4.5-12 4.5 12M14 14h6"/>',
  play: F('M8 5.5v13l10.5-6.5z'),
  pause: F('M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'),
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  home: '<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.8 9.6V20h12.4V9.6"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z"/>',
  card: '<rect x="3" y="6" width="18" height="12.5" rx="2.5"/><path d="M3 10h18"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
  store: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  leaf: '<path d="M5 19C5 10 10 5 20 4c-.5 10-5.5 15-14 15z"/><path d="M5 19c3-4.5 6-7.5 10-10"/>'
};
const glyph = (name, cls = '') => '<svg class="sk-g' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (G[name] || G.dots) + '</svg>';

/* ---------- App icons: soft gradient tiles with simple original glyphs ---------- */
const APPS = {
  Phone: ['#6EE28B', '#1DA34B', 'phone'], Messages: ['#6FE28C', '#21A84E', 'bubble'], Mail: ['#62B8FF', '#1F6FDB', 'mail'],
  Safari: ['#FFFFFF', '#E6EEF8', 'compass', '#1F78E8'], Camera: ['#E9ECF1', '#A9B0BA', 'camera', '#2B3038'], Photos: ['#FFFFFF', '#F2F2F5', 'flower'],
  Settings: ['#B5BAC2', '#6F7680', 'gear'], Clock: ['#2B2D33', '#121316', 'clock'], Calendar: ['#FFFFFF', '#F3F3F6', 'cal'],
  Weather: ['#58A8F0', '#2462C9', 'weather'], Notes: ['#FFFFFF', '#FFF6D6', 'note', '#C98C00'], Reminders: ['#FFFFFF', '#F3F3F6', 'list', '#2F7BEA'],
  Maps: ['#C9EFC8', '#7BC97E', 'map', '#1E6A35'], Contacts: ['#D9DCE2', '#A5ABB5', 'person', '#59606B'], FaceTime: ['#6EE28B', '#1DA34B', 'video'],
  Files: ['#FFFFFF', '#EEF3FB', 'folder', '#1E7BE6'], Calculator: ['#3A3C42', '#16171A', 'calc', '#FF9F0A'], Tips: ['#FFD54D', '#F2A900', 'bulb'],
  Books: ['#FFA94D', '#F06A00', 'book'], Music: ['#FF6B86', '#F01F4B', 'music'], Wallet: ['#3A3C42', '#16171A', 'wallet'],
  Magnifier: ['#3A3C42', '#16171A', 'search'], 'Puzzle Grove': ['#B98AF0', '#7444C8', 'puzzle'], Store: ['#62B8FF', '#1F6FDB', 'store'],
  'Known Store': ['#FFB65C', '#E9731B', 'store'], 'Known Bank': ['#4A7BD8', '#1D3F94', 'card'], Bank: ['#4A7BD8', '#1D3F94', 'card'],
  Health: ['#FFFFFF', '#F3F3F6', 'heart', '#FF375F'], Translate: ['#62B8FF', '#1F6FDB', 'globe'], 'App Store': ['#62B8FF', '#1F6FDB', 'store']
};
function appIcon(name, opts = {}) {
  const def = APPS[name] || ['#9DB4C9', '#5E7A96', 'dots'];
  const [a, b, g, fg = '#fff'] = def;
  let inner = glyph(g);
  if (g === 'flower') inner = '<svg class="sk-g" viewBox="0 0 24 24" aria-hidden="true">' + ['#FF9F0A', '#FFD60A', '#34C759', '#30B0C7', '#5E5CE6', '#FF375F'].map((c, k) => '<ellipse cx="12" cy="6.6" rx="2.6" ry="4.6" fill="' + c + '" opacity=".88" transform="rotate(' + k * 60 + ' 12 12)"/>').join('') + '</svg>';
  if (g === 'cal') inner = '<span class="sk-cal-ico"><b>SAT</b><span>21</span></span>';
  return '<span class="sk-tile" style="--a1:' + a + ';--a2:' + b + ';--fg:' + fg + '" aria-hidden="true">' + inner + '</span>';
}

/* Settings-style row icons: small colored tiles. */
const SET = {
  'Accessibility': ['#1F7CF0', 'a11y'], 'Display & Text Size': ['#1F7CF0', 'aa'], 'Motion': ['#30B24C', 'motion'], 'VoiceOver': ['#2B2D33', 'eye'],
  'Touch': ['#1F7CF0', 'hand'], 'AssistiveTouch': ['#2B2D33', 'assist'], 'Zoom': ['#2B2D33', 'search'], 'Audio & Visual': ['#1F7CF0', 'speaker'],
  'Subtitles & Captioning': ['#1F7CF0', 'cc'], 'Live Captions': ['#1F7CF0', 'bubble'], 'Sounds & Haptics': ['#F2384E', 'speaker'], 'Music': ['#F2384E', 'music'],
  'Control Center': ['#8A8F98', 'dial'], 'Wi-Fi': ['#1F7CF0', 'wifi'], 'Bluetooth': ['#1F7CF0', 'bt'], 'Cellular': ['#30B24C', 'cell'],
  'Notifications': ['#F2384E', 'bell'], 'Focus': ['#5E5CE6', 'moon'], 'General': ['#8A8F98', 'gear'], 'Battery': ['#30B24C', 'battery'],
  'Privacy & Security': ['#1F7CF0', 'hand'], 'Display & Brightness': ['#1F7CF0', 'sun'], 'Microphone': ['#F2894E', 'mic'], 'Photos': ['#F2A93B', 'photo'],
  'Location Services': ['#1F7CF0', 'pin'], 'iPhone Storage': ['#8A8F98', 'doc'], 'Software Update': ['#8A8F98', 'download'], 'About': ['#8A8F98', 'info'],
  'Messages': ['#30B24C', 'bubble'], 'Calendar': ['#F2384E', 'calendar'], 'Puzzle Grove': ['#7444C8', 'puzzle'], 'Back Tap': ['#1F7CF0', 'hand'],
  'Touch Accommodations': ['#1F7CF0', 'hand'], 'Airplane Mode': ['#F2894E', 'plane'], 'Downloads': ['#1F7CF0', 'download'],
  'Recently Deleted': ['#8A8F98', 'trash'], 'Shared': ['#1F7CF0', 'person'], 'Inbox': ['#1F7CF0', 'mail'], 'Drafts': ['#8A8F98', 'doc'], 'Sent': ['#1F7CF0', 'send'], 'Trash': ['#8A8F98', 'trash'],
  'Hidden': ['#8A8F98', 'eye'], 'Favorites': ['#F2384E', 'heart'], 'Screenshots': ['#5E5CE6', 'photo'], 'Live Photos': ['#F2A93B', 'sun'], 'Videos': ['#5E5CE6', 'video'], 'Shared Albums': ['#1F7CF0', 'person'],
  'Today': ['#1F7CF0', 'calendar'], 'Flagged': ['#F2894E', 'bookmark'], 'Completed': ['#5B6270', 'check'], 'Groceries': ['#30B24C', 'list'], 'Recents': ['#8A8F98', 'clock'], 'History': ['#8A8F98', 'clock'],
  'Library Events': ['#1F7CF0', 'book'], 'Recently Closed Tabs': ['#8A8F98', 'tabs'], 'Bookmarks': ['#1F7CF0', 'book']
};
function setIcon(name) {
  const def = SET[name];
  return def ? '<span class="sk-set-ico" style="--c:' + def[0] + '" aria-hidden="true">' + glyph(def[1]) + '</span>' : '';
}

/* Avatars: initials on a calm color chosen from the name. */
const AV = ['#6C8BD8', '#D8836C', '#5DAF8E', '#B97BD1', '#D8A83E', '#5AA4C8', '#C96F95', '#7C9A4C'];
function avatar(name) {
  const clean = String(name).replace(/[^\p{L}\s]/gu, ' ').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  const initials = ((parts[0]?.[0] || '?') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
  let h = 0;
  for (const ch of clean) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return '<span class="sk-avatar" style="--c:' + AV[h % AV.length] + '" aria-hidden="true">' + esc(initials) + '</span>';
}

/* Photo art: small original scenes, chosen by keyword. */
function photoArt(key = '') {
  const k = String(key).toLowerCase();
  const sky = (a, b) => '<defs><linearGradient id="g' + a.slice(1) + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><rect width="120" height="90" fill="url(#g' + a.slice(1) + ')"/>';
  let body;
  if (/lake|water/.test(k)) body = sky('#9ED3F5', '#E6F4FB') + '<path d="M0 52 28 30l18 14 20-20 26 24 28-12v54H0z" fill="#6F9F86"/><rect y="60" width="120" height="30" fill="#4C8DC4"/><path d="M8 70h30M50 78h40M20 84h22" stroke="#BFE2F7" stroke-width="2"/>';
  else if (/sunflower/.test(k)) body = sky('#8CC8F2', '#DFF1FB') + '<path d="M60 90V48" stroke="#3F8A3A" stroke-width="4"/><g transform="translate(60 38)">' + Array.from({length: 12}, (_, i) => '<ellipse rx="5" ry="13" fill="#FFC92E" transform="rotate(' + i * 30 + ') translate(0 -13)"/>').join('') + '<circle r="10" fill="#6B3E1E"/></g>';
  else if (/seedling/.test(k)) body = sky('#F6E7C8', '#F9F1E0') + '<rect y="60" width="120" height="30" fill="#8A5A36"/>' + [24, 50, 76, 100].map(x => '<path d="M' + x + ' 62v-14" stroke="#3F8A3A" stroke-width="3"/><path d="M' + x + ' 52c-8-2-10-8-8-12 6 0 9 4 8 12zM' + x + ' 50c7-3 10-9 8-13-6 1-9 5-8 13z" fill="#5DB44A"/>').join('');
  else if (/raised|bed|garden/.test(k)) body = sky('#A9DBF5', '#E8F6FC') + '<rect x="10" y="50" width="100" height="26" rx="3" fill="#9A6B43"/><rect x="10" y="50" width="100" height="6" fill="#B98559"/>' + [22, 40, 58, 76, 94].map((x, i) => '<circle cx="' + x + '" cy="44" r="9" fill="' + ['#5DB44A', '#E9615B', '#5DB44A', '#F2B33B', '#5DB44A'][i] + '"/>').join('');
  else if (/picnic|park/.test(k)) body = sky('#9FD4F4', '#E5F4FB') + '<rect y="56" width="120" height="34" fill="#7CC36A"/><path d="M30 60 60 50l30 10-30 12z" fill="#E9615B"/><circle cx="96" cy="34" r="14" fill="#5DB44A"/><rect x="94" y="44" width="4" height="16" fill="#7A5232"/>';
  else if (/group|people|club|workshop/.test(k)) body = sky('#F7E2C8', '#FBF1E4') + [26, 50, 74, 98].map((x, i) => '<circle cx="' + x + '" cy="40" r="9" fill="' + ['#E7B48C', '#B07A54', '#F0C9A3', '#8C5A3C'][i] + '"/><path d="M' + (x - 13) + ' 74c0-14 6-22 13-22s13 8 13 22z" fill="' + ['#4E7FD0', '#E9615B', '#5DB44A', '#8B5CC9'][i] + '"/>').join('');
  else if (/label|plant|package/.test(k)) body = sky('#EFE6D9', '#F8F3EC') + '<rect x="30" y="50" width="60" height="34" rx="3" fill="#C69564"/><path d="M60 50V30" stroke="#3F8A3A" stroke-width="3"/><path d="M60 36c-12-2-16-12-12-18 9 1 13 8 12 18zM60 34c11-4 15-13 12-19-9 2-13 9-12 19z" fill="#5DB44A"/><rect x="42" y="60" width="36" height="14" rx="2" fill="#fff"/><path d="M47 67h26" stroke="#55606A" stroke-width="2"/>';
  else if (/screenshot|details|schedule|document|flyer|page/.test(k)) body = '<rect width="120" height="90" fill="#F4F6FA"/><rect x="14" y="12" width="92" height="12" rx="3" fill="#2F7BEA"/><path d="M16 36h80M16 46h88M16 56h70M16 66h84M16 76h50" stroke="#B8C1CE" stroke-width="4" stroke-linecap="round"/>';
  else if (/selfie|portrait|face/.test(k)) body = sky('#CFE3F7', '#EEF5FC') + '<circle cx="60" cy="40" r="16" fill="#E7B48C"/><path d="M34 90c0-20 12-30 26-30s26 10 26 30z" fill="#5DB44A"/>';
  else body = sky('#BFE0F5', '#EAF5FC') + '<circle cx="90" cy="24" r="10" fill="#FFD54D"/><path d="M0 70 30 44l22 18 24-26 44 34v20H0z" fill="#6FAE7C"/>';
  return '<svg class="sk-photo-art" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + body + '</svg>';
}

const statusBar = (tone = '') => '<div class="sk-status' + (tone ? ' is-' + tone : '') + '" aria-hidden="true"><span>9:41</span><span class="sk-island"></span><span class="sk-sys">' +
  '<svg viewBox="0 0 54 14" fill="currentColor"><path d="M0 12V9h3v3zm4 0V7h3v5zm4 0V4h3v8zm4 0V1h3v11z"/><path d="M21 5q5-5 10 0l-1.4 1.4q-3.6-3.4-7.2 0zm2 3q3-3 6 0l-3 3z"/><rect x="36" y="3" width="15" height="8" rx="2.2" fill="none" stroke="currentColor"/><rect x="38" y="5" width="10" height="4" rx="1"/></svg></span></div>';

/* Rows used by most scenes. o: {i, hold, label, sub, value, lead, kind, on} */
function row(o) {
  const lead = o.lead || '', sub = o.sub ? '<small>' + esc(o.sub) + '</small>' : '';
  const text = '<span class="sk-row-text"><span>' + esc(o.label) + '</span>' + sub + '</span>';
  const value = o.value ? '<span class="sk-row-value">' + esc(o.value) + '</span>' : '';
  if (o.kind === 'switch') {
    return '<div class="sk-row sk-row-switch">' + lead + text + '<button type="button" class="sk-switch" role="switch" aria-checked="' + Boolean(o.on) + '" aria-label="' + esc(o.label) + '" data-act="' + o.i + '"><span></span></button></div>';
  }
  const act = o.hold !== undefined ? ' data-hold="' + o.hold + '" aria-label="Touch and hold ' + esc(o.label) + '"' : o.i !== undefined ? ' data-act="' + o.i + '"' : '';
  const tag = act ? 'button type="button"' : 'div';
  const cls = 'sk-row' + (o.kind ? ' sk-row-' + o.kind : '') + (act ? '' : ' is-static');
  const tail = o.kind === 'button' || o.kind === 'danger' || o.kind === 'plain' || !act ? '' : o.kind === 'check' ? '<span class="sk-row-check">' + glyph('check') + '</span>' : glyph('next', 'sk-chev');
  return '<' + tag + ' class="' + cls + '"' + act + '>' + lead + text + value + tail + '</' + tag.split(' ')[0] + '>';
}

/* ---------- Interaction engine ---------- */
const HOLD_MS = 480;
function bind(root, api) {
  let held = false, holdTimer = 0, holdEl = null;
  const reject = el => { el.classList.remove('sk-wrong'); void el.offsetWidth; el.classList.add('sk-wrong'); setTimeout(() => el.classList.remove('sk-wrong'), 900); };
  const choose = (i, el) => {
    if (!Number.isInteger(i) || i < 0) return false;
    const ok = api.choose(i, el);
    if (!ok && el) reject(el);
    return ok;
  };

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-act],[data-hold],.sk-inert,[data-drag]');
    if (!el || !root.contains(el)) return;
    if (el.hasAttribute('data-hold')) {
      if (held) { held = false; event.preventDefault(); return; }
      if (el.hasAttribute('data-act')) { choose(Number(el.dataset.act), el); return; } // a quick tap does the tap action
      if (event.detail === 0) { choose(Number(el.dataset.hold), el); return; } // keyboard activation
      api.soft('Touch and hold — keep your finger down for a moment.');
      return;
    }
    if (el.hasAttribute('data-drag') && !el.hasAttribute('data-act')) { if (event.detail !== 0 && !el.dataset.justDragged) api.soft('Touch it, then drag it to the right place.'); return; }
    if (el.classList.contains('sk-inert')) { el.classList.remove('sk-nudge'); void el.offsetWidth; el.classList.add('sk-nudge'); return; }
    if (el.getAttribute('role') === 'switch') {
      const was = el.getAttribute('aria-checked') === 'true';
      el.setAttribute('aria-checked', String(!was));
      if (!choose(Number(el.dataset.act), el)) setTimeout(() => el.setAttribute('aria-checked', String(was)), 650);
      return;
    }
    choose(Number(el.dataset.act), el);
  });

  /* Long-press */
  const endHold = () => { clearTimeout(holdTimer); holdEl?.classList.remove('is-pressing'); holdEl = null; };
  root.addEventListener('pointerdown', event => {
    const el = event.target.closest('[data-hold]');
    if (!el || !root.contains(el)) return;
    held = false; holdEl = el; el.classList.add('is-pressing');
    holdTimer = setTimeout(() => { held = true; el.classList.remove('is-pressing'); choose(Number(el.dataset.hold), el); }, HOLD_MS);
  });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) root.addEventListener(type, endHold, true);
  root.addEventListener('contextmenu', event => {
    const el = event.target.closest('[data-hold]');
    if (!el) return;
    event.preventDefault();
    if (!held && !holdEl) { held = true; choose(Number(el.dataset.hold), el); }
  });

  /* Sliders: role="slider" with data-inc / data-dec action indices. */
  for (const s of root.querySelectorAll('[data-slider]')) slider(s, root, api, choose);
  /* Gesture surfaces */
  for (const g of root.querySelectorAll('[data-gestures]')) gestures(g, api, choose);
  /* Drag and drop */
  for (const d of root.querySelectorAll('[data-drag]')) draggable(d, root, api, choose);
}

function setSlider(s, value, root) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  s.style.setProperty('--v', v / 100);
  s.setAttribute('aria-valuenow', String(v));
  s.setAttribute('aria-valuetext', v + ' percent');
  if (s.dataset.preview) root.style.setProperty('--sk-' + s.dataset.preview, String(v / 100));
  return v;
}
function slider(s, root, api, choose) {
  const start = Number(s.dataset.start || 50);
  let value = setSlider(s, start, root), from = start, dragging = false;
  const vertical = s.dataset.axis === 'y';
  const fromPointer = event => {
    const r = s.getBoundingClientRect();
    return vertical ? (r.bottom - event.clientY) / r.height * 100 : (event.clientX - r.left) / r.width * 100;
  };
  const settle = () => {
    const delta = value - from;
    if (Math.abs(delta) < 10) { value = setSlider(s, from, root); return; }
    const key = delta > 0 ? 'inc' : 'dec';
    const i = s.dataset[key];
    if (i === undefined) { api.soft(s.dataset['soft' + key[0].toUpperCase() + key.slice(1)] || 'Try moving it the other way.'); value = setSlider(s, from, root); return; }
    if (choose(Number(i), s)) { from = value; s.dataset.done = '1'; }
    else { s.classList.add('is-returning'); value = setSlider(s, from, root); setTimeout(() => s.classList.remove('is-returning'), 400); }
  };
  s.addEventListener('pointerdown', event => {
    if (s.dataset.done) return;
    dragging = true; s.setPointerCapture?.(event.pointerId); s.classList.add('is-dragging');
    value = setSlider(s, fromPointer(event), root); event.preventDefault();
  });
  s.addEventListener('pointermove', event => { if (dragging) value = setSlider(s, fromPointer(event), root); });
  const up = () => { if (!dragging) return; dragging = false; s.classList.remove('is-dragging'); settle(); };
  s.addEventListener('pointerup', up);
  s.addEventListener('pointercancel', up);
  s.addEventListener('keydown', event => {
    if (s.dataset.done) return;
    const step = {ArrowRight: 30, ArrowUp: 30, PageUp: 30, ArrowLeft: -30, ArrowDown: -30, PageDown: -30}[event.key];
    if (!step) return;
    event.preventDefault();
    value = setSlider(s, from + step, root);
    settle();
  });
}

/* Gesture zones: {i, from: bottom|top-right|top-left|top|middle|left-edge|right-edge|any, dir: up|down|left|right|tap, pause} */
function region(x, y) {
  if (y > .86) return 'bottom';
  if (y < .14) return x > .6 ? 'top-right' : x < .4 ? 'top-left' : 'top';
  if (x < .08) return 'left-edge';
  if (x > .92) return 'right-edge';
  return 'middle';
}
function gestures(surface, api, choose) {
  const zones = JSON.parse(surface.dataset.gestures || '[]');
  let start = null, lastMove = 0, last = null, lastTap = 0, tapTimer = 0;
  const hasDouble = zones.some(z => z.dir === 'double');
  const touch = document.createElement('span');
  touch.className = 'sk-touch';
  touch.hidden = true;
  surface.append(touch);
  const rel = event => { const r = surface.getBoundingClientRect(); return {x: (event.clientX - r.left) / r.width, y: (event.clientY - r.top) / r.height, px: event.clientX - r.left, py: event.clientY - r.top}; };
  surface.addEventListener('pointerdown', event => {
    if (event.target.closest('button,a,input,[data-act],[data-hold],[data-slider],[data-drag],details')) return;
    start = {...rel(event), t: performance.now()}; last = start; lastMove = start.t;
    surface.setPointerCapture?.(event.pointerId);
    touch.hidden = false; touch.style.transform = 'translate(' + start.px + 'px,' + start.py + 'px)';
    event.preventDefault();
  });
  surface.addEventListener('pointermove', event => {
    if (!start) return;
    const p = rel(event);
    if (Math.hypot(p.px - last.px, p.py - last.py) > 6) { lastMove = performance.now(); last = p; }
    touch.style.transform = 'translate(' + p.px + 'px,' + p.py + 'px)';
    surface.style.setProperty('--pull', String(Math.max(-1, Math.min(1, (p.py - start.py) / 220))));
  });
  const finish = event => {
    if (!start) return;
    const p = rel(event), s = start;
    start = null; touch.hidden = true; surface.style.removeProperty('--pull');
    const dx = p.px - s.px, dy = p.py - s.py, dist = Math.hypot(dx, dy);
    const paused = performance.now() - lastMove > 320 && dist > 40;
    let dir = 'tap';
    if (dist >= 28) dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    if (dir === 'tap' && hasDouble) {
      const now = performance.now();
      if (now - lastTap < 380) { clearTimeout(tapTimer); lastTap = 0; const z = zones.find(x => x.dir === 'double'); choose(z.i, surface); return; }
      lastTap = now;
      const single = zones.find(x => x.dir === 'tap');
      tapTimer = setTimeout(() => { if (single) choose(single.i, surface); else api.soft('Tap twice quickly.'); }, 400);
      return;
    }
    const from = region(s.x, s.y);
    const fits = zones.filter(z => z.dir === dir && (z.from === 'any' || z.from === from || (z.from === 'middle' && !['bottom', 'top-right', 'top-left'].includes(from)) || (z.from === 'top' && from.startsWith('top'))));
    let pick = fits.filter(z => z.from === from);
    if (!pick.length) pick = fits;
    if (pick.length > 1) pick = pick.filter(z => Boolean(z.pause) === paused).concat(pick.filter(z => Boolean(z.pause) !== paused));
    if (pick.length) { choose(pick[0].i, surface); return; }
    if (dir === 'tap') { if (zones.length) api.soft('Try a swipe: touch the screen and slide your finger.'); return; }
    const where = {bottom: 'the bottom edge', 'top-right': 'the top-right corner', 'top-left': 'the top-left corner', top: 'the top edge', 'left-edge': 'the left edge', 'right-edge': 'the right edge', middle: 'the middle'}[from];
    api.soft('That was a swipe ' + dir + ' from ' + where + '. Nothing changed — try again.');
  };
  surface.addEventListener('pointerup', finish);
  surface.addEventListener('pointercancel', () => { start = null; touch.hidden = true; });
}

function draggable(src, root, api, choose) {
  let start = null, ghost = null, over = null;
  // Prefer the tile under the finger ("onto"), then any other drop zone.
  const inside = (r, x, y, pad = 0) => x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
  const targetAt = (x, y) => {
    const drops = [...root.querySelectorAll('[data-drop]')];
    const tile = drops.find(d => d.querySelector('.sk-tile') && inside(d.querySelector('.sk-tile').getBoundingClientRect(), x, y, 6));
    return tile || drops.find(d => !d.querySelector('.sk-tile') && inside(d.getBoundingClientRect(), x, y)) || null;
  };
  src.addEventListener('pointerdown', event => {
    if (src.dataset.done || event.target.closest('[data-act]')) return;
    start = {x: event.clientX, y: event.clientY}; src.setPointerCapture?.(event.pointerId); event.preventDefault();
  });
  src.addEventListener('pointermove', event => {
    if (!start) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (!ghost && Math.hypot(dx, dy) < 8) return;
    if (!ghost) {
      const r = src.getBoundingClientRect();
      ghost = src.cloneNode(true); ghost.removeAttribute('data-drag'); ghost.classList.add('sk-ghost');
      Object.assign(ghost.style, {left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px'});
      ghost.style.setProperty('--tile', getComputedStyle(src).getPropertyValue('--tile'));
      document.body.append(ghost); src.classList.add('is-lifted'); root.classList.add('is-dragging');
    }
    ghost.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.08)';
    const t = targetAt(event.clientX, event.clientY);
    if (t !== over) { over?.classList.remove('is-over'); over = t; over?.classList.add('is-over'); }
  });
  const drop = event => {
    if (!start) return;
    start = null;
    const t = ghost ? targetAt(event.clientX, event.clientY) : null;
    over?.classList.remove('is-over'); over = null;
    root.classList.remove('is-dragging');
    const cleanup = () => { ghost?.remove(); ghost = null; src.classList.remove('is-lifted'); };
    if (!ghost) { api.soft('Touch it, then drag it to the right place.'); return; }
    src.dataset.justDragged = '1';
    setTimeout(() => { delete src.dataset.justDragged; }, 400);
    if (t && choose(Number(t.dataset.drop), t)) { src.dataset.done = '1'; t.classList.add('is-folder'); cleanup(); return; }
    if (!t) api.soft('Drop it right on the spot you want.');
    ghost.style.transition = 'transform 240ms ease'; ghost.style.transform = 'translate(0,0)';
    setTimeout(cleanup, reduced() ? 0 : 250);
  };
  src.addEventListener('pointerup', drop);
  src.addEventListener('pointercancel', drop);
}

/* ---------- Show me: highlight the control and demonstrate the motion ---------- */
const ZONE_PATH = {
  bottom: [[.5, .97], [.5, .55]], 'top-right': [[.82, .03], [.82, .4]], 'top-left': [[.18, .03], [.18, .4]], top: [[.5, .03], [.5, .4]],
  middle: [[.5, .35], [.5, .62]], 'left-edge': [[.03, .5], [.45, .5]], 'right-edge': [[.97, .5], [.55, .5]], any: [[.5, .6], [.5, .3]]
};
function targetFor(root, i) {
  const el = root.querySelector('[data-act="' + i + '"]:not(.sk-alt-btn),[data-hold="' + i + '"],[data-drop="' + i + '"]');
  if (el) return {el, kind: el.hasAttribute('data-hold') ? 'hold' : el.hasAttribute('data-drop') ? 'drop' : 'tap'};
  const s = [...root.querySelectorAll('[data-slider]')].find(x => x.dataset.inc === String(i) || x.dataset.dec === String(i));
  if (s) return {el: s, kind: 'slide', dir: s.dataset.inc === String(i) ? 1 : -1};
  for (const g of root.querySelectorAll('[data-gestures]')) {
    const z = JSON.parse(g.dataset.gestures || '[]').find(x => x.i === i);
    if (z) return {el: g, kind: 'swipe', zone: z};
  }
  return null;
}
function clearDemo(root) {
  for (const el of root.querySelectorAll('.sk-target')) el.classList.remove('sk-target');
  for (const el of root.querySelectorAll('.sk-finger,.sk-arrow')) el.remove();
}
function demo(root, i) {
  clearDemo(root);
  const t = targetFor(root, i);
  if (!t) return false;
  const stage = root.querySelector('.sk-screen') || root;
  const box = stage.getBoundingClientRect(), r = t.el.getBoundingClientRect();
  const at = (x, y) => [x - box.left, y - box.top];
  let a = at(r.left + r.width / 2, r.top + r.height / 2), b = a;
  if (t.kind === 'swipe') {
    const [p, q] = ZONE_PATH[t.zone.from] || ZONE_PATH.any;
    const dir = t.zone.dir;
    a = at(r.left + p[0] * r.width, r.top + p[1] * r.height);
    const dist = Math.min(r.width, r.height) * .32;
    b = dir === 'tap' || dir === 'double' ? a : [a[0] + (dir === 'right' ? dist : dir === 'left' ? -dist : 0), a[1] + (dir === 'down' ? dist : dir === 'up' ? -dist : 0)];
    if (t.zone.from === 'bottom' || t.zone.from.startsWith('top')) b = dir === 'up' || dir === 'down' ? at(r.left + q[0] * r.width, r.top + q[1] * r.height) : b;
  } else if (t.kind === 'slide') {
    const th = t.el.querySelector('.sk-thumb')?.getBoundingClientRect() || r;
    a = at(th.left + th.width / 2, th.top + th.height / 2);
    const d = (t.el.dataset.axis === 'y' ? r.height : r.width) * .35 * t.dir;
    b = t.el.dataset.axis === 'y' ? [a[0], a[1] - d] : [a[0] + d, a[1]];
  } else if (t.kind === 'drop') {
    const src = root.querySelector('[data-drag]');
    if (src) { const sr = src.getBoundingClientRect(); src.classList.add('sk-target'); b = a; a = at(sr.left + sr.width / 2, sr.top + sr.height / 2); }
  }
  t.el.classList.add('sk-target');
  if (t.kind === 'tap' && !reduced()) t.el.scrollIntoView?.({block: 'nearest'});
  const f = document.createElement('span');
  f.className = 'sk-finger sk-finger-' + t.kind;
  f.setAttribute('aria-hidden', 'true');
  f.style.cssText = '--x1:' + a[0] + 'px;--y1:' + a[1] + 'px;--x2:' + b[0] + 'px;--y2:' + b[1] + 'px';
  stage.append(f);
  if ((a[0] !== b[0] || a[1] !== b[1])) {
    const arrow = document.createElement('span');
    arrow.className = 'sk-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    arrow.style.cssText = 'left:' + a[0] + 'px;top:' + a[1] + 'px;width:' + len + 'px;transform:rotate(' + ang + 'deg)';
    stage.append(arrow);
  }
  return {kind: t.kind, label: t.el.getAttribute('aria-label') || t.el.textContent.trim()};
}

window.SageSceneKit = {esc, glyph, appIcon, setIcon, avatar, photoArt, statusBar, row, bind, demo, clearDemo, targetFor, reduced, APPS};
})();
