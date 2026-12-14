/* SAGE interface icons and original illustrations. All artwork is drawn here as
   inline SVG so the app stays offline and needs no external assets. These are
   used only by the SAGE learning layer, never inside the simulated phones. */
(() => {
  'use strict';
  const line = body => '<svg class="sg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  const paths = {
    home: '<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.8 9.6V20h4.4v-5.6h3.6V20h4.4V9.6"/>',
    learn: '<path d="M4 5.5c2.7-1 5.4-.8 8 .9 2.6-1.7 5.3-1.9 8-.9v13c-2.7-1-5.4-.8-8 .9-2.6-1.7-5.3-1.9-8-.9z"/><path d="M12 6.4v13"/>',
    progress: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v4.5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5a2.5 2.5 0 0 0 3 3.6M17 6h2.5a2.5 2.5 0 0 1-3 3.6"/>',
    settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
    help: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6"/><path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
    iphone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 5h3"/>',
    android: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.2"/><circle cx="12" cy="5.2" r=".6" fill="currentColor"/><path d="M10 18.6h4"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="currentColor" stroke-width="1.2"/>',
    hint: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.7 10.7c.6.5 1 1.2 1.1 2V16h5.2v-.3c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"/>',
    again: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>',
    path: '<circle cx="7" cy="5" r="2.5"/><circle cx="17" cy="12" r="2.5"/><circle cx="7" cy="19" r="2.5"/><path d="M9.2 6.2 14.8 10.8M14.8 13.2 9.2 17.8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.3-4.4"/>',
    textSize: '<path d="M3 19 8 5l5 14M4.8 14h6.4"/><path d="M14 19l3.5-9 3.5 9M15.2 16h4.6"/>',
    call: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
    chat: '<path d="M4 5.5h16v10H10l-4.5 4v-4H4z"/>',
    camera: '<path d="M3.5 8.5a2 2 0 0 1 2-2h2.3L9.5 4h5l1.7 2.5h2.3a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.6"/>',
    clock: '<circle cx="12" cy="12.5" r="8"/><path d="M12 8.5v4.3l2.8 1.7M5 4.5 3 6.5M19 4.5l2 2"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    folder: '<path d="M3.5 6.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0 4.9 4.9l-8.6 8.6a2.1 2.1 0 1 1-3-3l8.6-8.6a4 4 0 0 1 4.9-4.9l-2.6 2.6.4 2.2 2.2.4z"/>',
    flashlight: '<path d="M7 3h10v4l-3 4v9a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-9L7 7z"/><path d="M7 7h10M12 13.5v2"/>',
    photo: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="15.5" cy="9" r="1.6"/><path d="m3.5 17 5-5 4 4 3-3 5 4.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    doc: '<path d="M6.5 3h7.5l4.5 4.5V20a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M13.5 3v5h5M9 13h6M9 16.5h6"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    sparkle: '<path d="M12 3.5c.6 3.9 2.5 5.9 6.5 6.5-4 .6-5.9 2.6-6.5 6.5-.6-3.9-2.5-5.9-6.5-6.5 4-.6 5.9-2.6 6.5-6.5z"/><path d="M18.5 15.5c.3 1.7 1 2.4 2.5 2.7-1.5.3-2.2 1-2.5 2.6-.3-1.6-1-2.3-2.5-2.6 1.5-.3 2.2-1 2.5-2.7z"/>',
    flag: '<path d="M5.5 21V4M5.5 4.5h11l-2 4 2 4h-11"/>',
    medal: '<circle cx="12" cy="14.5" r="5.5"/><path d="m8.5 9.8-3-6.3h4l2.5 5M15.5 9.8l3-6.3h-4L12 8.5"/><path d="m12 12 .9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor" stroke-width="1"/>',
    leaf: '<path d="M5 19C5 10 10 5 20 4c-.5 10-5.5 15-14 15z"/><path d="M5 19c3-4.5 6-7.5 10-10"/>',
    hand: '<path d="M8 13V5.8a1.5 1.5 0 0 1 3 0V11m0-1.5V4.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V13a7 7 0 0 1-7 7h-.6a6 6 0 0 1-4.8-2.4L4 16a1.6 1.6 0 0 1 2.4-2.1L8 15.3"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    speaker: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.5a5 5 0 0 1 6.8 0"/><circle cx="12" cy="18.8" r="1.3" fill="currentColor"/>',
    step: '<circle cx="12" cy="12" r="8.5"/><path d="m10 8 4 4-4 4"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>'
  };
  /* Original objective pictograms; same line style as the existing SAGE icons. */
  Object.assign(paths, {
  "switchApps": "<rect x=\"2.5\" y=\"4\" width=\"11\" height=\"14\" rx=\"2\"/><rect x=\"10.5\" y=\"7\" width=\"11\" height=\"14\" rx=\"2\"/>",
  "pages": "<rect x=\"3\" y=\"3.5\" width=\"18\" height=\"13\" rx=\"2\"/><circle cx=\"7\" cy=\"20\" r=\"1\"/><circle cx=\"12\" cy=\"20\" r=\"1\"/><circle cx=\"17\" cy=\"20\" r=\"1\"/>",
  "appGrid": "<rect x=\"3.5\" y=\"3.5\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"3.5\" y=\"14\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"14\" y=\"3.5\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/>",
  "widget": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 11h18M11 11v9M7 7h10\"/>",
  "moveIcon": "<rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" rx=\"1.5\"/><path d=\"M12 2v4m-2-2 2-2 2 2M12 22v-4m-2 2 2 2 2-2M2 12h4m-2-2-2 2 2 2m18-2h-4m2-2 2 2-2 2\"/>",
  "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5\"/>",
  "bold": "<path stroke-width=\"2.8\" d=\"M7 4h6a4 4 0 0 1 0 8H7V4zm0 8h7a4 4 0 0 1 0 8H7z\"/>",
  "motion": "<path d=\"M3 6h10M3 12h5M3 18h10m4-10 6 4-6 4zM20 3 4 21\"/>",
  "resize": "<rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M8 16l8-8m-4 0h4v4\"/>",
  "magnifier": "<circle cx=\"9.5\" cy=\"9.5\" r=\"6.5\"/><path d=\"m14.5 14.5 6 6M6.5 9.5h6m-3-3v6\"/>",
  "screenReader": "<rect x=\"3\" y=\"5\" width=\"12\" height=\"14\" rx=\"2\"/><path d=\"M6 9h6M6 12h4M6 15h6m4-6a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12\"/>",
  "captions": "<rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"2\"/><path d=\"M10 10a2.5 2.5 0 1 0 0 4m7-4a2.5 2.5 0 1 0 0 4\"/>",
  "bell": "<path d=\"M5 16h14l-2-3V9a5 5 0 0 0-10 0v4zM10 20h4\"/>",
  "bellVolume": "<path d=\"M3 16h12l-2-3V9a4 4 0 0 0-8 0v4zM7 20h4m6-13a5 5 0 0 1 0 7m3-9a8 8 0 0 1 0 11\"/>",
  "plus": "<path d=\"M12 5v14M5 12h14\"/>",
  "send": "<path d=\"M3 3l18 9-18 9 4-9zM7 12h14\"/>",
  "reply": "<path d=\"m9 5-6 6 6 6v-4h6a5 5 0 0 1 5 5v-3a6 6 0 0 0-6-6H9z\"/>",
  "missedCall": "<path d=\"M3 17c2.5-3 6-4 9-4s6.5 1 9 4l-2 3-5-2v-2h-4v2l-5 2zM6 4l7 7m-7 0h7V4\"/>",
  "callEnd": "<path d=\"M3 12a13 13 0 0 1 18 0l-2 5-5-2v-3h-4v3l-5 2z\"/>",
  "mic": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"12\" rx=\"3\"/><path d=\"M5.5 10v2a6.5 6.5 0 0 0 13 0v-2M12 18.5V22m-3 0h6\"/>",
  "micOff": "<path d=\"M9 8V6a3 3 0 0 1 6 0v6M5.5 10v2a6.5 6.5 0 0 0 11 4.5M12 18.5V22m-3 0h6M3 3l18 18\"/>",
  "keypad": "<circle cx=\"6\" cy=\"4\" r=\"1.1\"/><circle cx=\"12\" cy=\"4\" r=\"1.1\"/><circle cx=\"18\" cy=\"4\" r=\"1.1\"/><circle cx=\"6\" cy=\"9.3\" r=\"1.1\"/><circle cx=\"12\" cy=\"9.3\" r=\"1.1\"/><circle cx=\"18\" cy=\"9.3\" r=\"1.1\"/><circle cx=\"6\" cy=\"14.6\" r=\"1.1\"/><circle cx=\"12\" cy=\"14.6\" r=\"1.1\"/><circle cx=\"18\" cy=\"14.6\" r=\"1.1\"/><circle cx=\"6\" cy=\"19.9\" r=\"1.1\"/><circle cx=\"12\" cy=\"19.9\" r=\"1.1\"/><circle cx=\"18\" cy=\"19.9\" r=\"1.1\"/>",
  "voicemail": "<circle cx=\"6.5\" cy=\"12\" r=\"4\"/><circle cx=\"17.5\" cy=\"12\" r=\"4\"/><path d=\"M6.5 16h11\"/>",
  "video": "<rect x=\"3\" y=\"5\" width=\"12\" height=\"14\" rx=\"2\"/><path d=\"m15 10 6-4v12l-6-4z\"/>",
  "videoOff": "<path d=\"M3 7v10a2 2 0 0 0 2 2h8m2-7V7a2 2 0 0 0-2-2H8m7 5 6-4v12l-3-2M3 3l18 18\"/>",
  "pushpin": "<path d=\"M9 3h6l-1 6 4 4H6l4-4zM12 13v8\"/>",
  "bellOff": "<path d=\"M4 16h11m2-3V9a5 5 0 0 0-7-4m-3 5v3l-2 3M10 20h4M3 3l18 18\"/>",
  "paperclip": "<path d=\"m9 13 6-6a3 3 0 0 1 4 4l-9 9a5 5 0 0 1-7-7l9-9a6 6 0 0 1 8.5 0\"/>",
  "pencil": "<path d=\"m4 16 11-11 4 4L8 20H4zM13 7l4 4M4 16l4 4\"/>",
  "selfie": "<rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"3\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/><path d=\"M8 16c0-4 8-4 8 0M10 19h4\"/>",
  "crop": "<path d=\"M6 3v15h15M3 6h15v15M18 6l3-3\"/>",
  "straighten": "<path d=\"M3 17 21 13v5H3zM6 15.5v-2m4 1v-2m4 1v-2m4 1v-2M12 3v5m-2-2 2 2 2-2\"/>",
  "album": "<rect x=\"6\" y=\"3\" width=\"15\" height=\"14\" rx=\"2\"/><path d=\"M3 7v13h15m-10-6 4-4 3 3 2-2 3 3\"/><circle cx=\"17\" cy=\"7.5\" r=\"1\"/>",
  "screenshot": "<path d=\"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5\"/><rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>",
  "timer": "<path d=\"M8 3h8M12 3v3\"/><circle cx=\"12\" cy=\"14\" r=\"7.5\"/><path d=\"M12 9v5l3 2\"/>",
  "alarm": "<circle cx=\"12\" cy=\"13\" r=\"7\"/><path d=\"M12 8v5l3 2M3 5l4-3m10 0 4 3M7 19l-2 3m12-3 2 3\"/>",
  "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"9\"/><path d=\"M3 12h18\"/>",
  "stopwatch": "<circle cx=\"12\" cy=\"14\" r=\"8\"/><path d=\"M9 2h6M12 2v4m6 1 2-2M12 14l4-4\"/>",
  "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 3v4m10-4v4M3 10h18M7 14h2m3 0h2m3 0h1M7 17h2m3 0h2\"/>",
  "reminder": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M8 3h8v4H8zM8 12l1 1 2-2m2 1h3M8 17h8\"/>",
  "checklist": "<path d=\"m3 6 2 2 3-4m-5 9 2 2 3-4m-5 9 2 2 3-4M11 6h10m-10 7h10m-10 7h10\"/>",
  "travel": "<path d=\"M3 15v-4l2-5h9l3 5v4zM3 12h14M6 15v3m8-3v3\"/><circle cx=\"20\" cy=\"8\" r=\"2\"/><path d=\"M20 10v7m-2-4h4m-2 4-2 4m2-4 2 4\"/>",
  "route": "<circle cx=\"5\" cy=\"19\" r=\"2\"/><path d=\"M5 17v-6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v5m-3-3 3 3 3-3\"/><circle cx=\"17\" cy=\"5\" r=\"2\"/>",
  "link": "<path d=\"m10 8 3-3a4 4 0 0 1 6 6l-3 3M14 16l-3 3a4 4 0 0 1-6-6l3-3m1 5 6-6\"/>",
  "tabs": "<rect x=\"3\" y=\"3\" width=\"13\" height=\"13\" rx=\"2\"/><rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"2\"/>",
  "reader": "<path d=\"M5 3h14v18H5zM8 7h8m-8 4h8m-8 4h8m-8 3h5\"/>",
  "qr": "<path d=\"M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zM19 19h2v2h-2zM15 20h2m3-5v2M11 11h2\"/>",
  "bookmark": "<path d=\"M6 3h12v18l-6-4-6 4z\"/>",
  "package": "<path d=\"M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7.5 5l9 4\"/>",
  "money": "<rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M6 12h.1m11.9 0h.1\"/>",
  "bank": "<path d=\"m3 8 9-5 9 5zM5 10v7m5-7v7m4-7v7m5-7v7M3 18h18v3H3z\"/>",
  "code": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m8 10-2 2 2 2m8-4 2 2-2 2m-3-5-2 6\"/>",
  "card": "<rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"2\"/><path d=\"M3 9h18M6 15h5\"/>",
  "download": "<path d=\"M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5\"/>",
  "rename": "<path d=\"M4 4h16M4 20h16M12 4v16M8 8h8m-8 8h8\"/>",
  "scan": "<path d=\"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M2 12h20M8 7h8v10H8z\"/>",
  "share": "<circle cx=\"5\" cy=\"12\" r=\"2.5\"/><circle cx=\"19\" cy=\"5\" r=\"2.5\"/><circle cx=\"19\" cy=\"19\" r=\"2.5\"/><path d=\"m7.5 11 9-5m-9 7 9 5\"/>",
  "printer": "<rect x=\"6\" y=\"3\" width=\"12\" height=\"5\" rx=\"2\"/><rect x=\"3\" y=\"8\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M6 14h12v7H6zM17 11h1\"/>",
  "clipboard": "<rect x=\"5\" y=\"5\" width=\"14\" height=\"16\" rx=\"2\"/><rect x=\"9\" y=\"3\" width=\"6\" height=\"4\" rx=\"1\"/><path d=\"M9 11h6m-6 4h6\"/>",
  "undo": "<path d=\"m9 4-6 6 6 6v-4h5a5 5 0 0 1 0 10h-2\"/>",
  "plane": "<path d=\"M12 2l2 8 7 5v2l-7-2v4l3 2v1l-5-1-5 1v-1l3-2v-4l-7 2v-2l7-5z\"/>",
  "bluetooth": "<path d=\"M12 3v18l6-5-12-8m6-5 6 5L6 16\"/>",
  "headphones": "<path d=\"M4 14v-3a8 8 0 0 1 16 0v3\"/><rect x=\"3\" y=\"12\" width=\"5\" height=\"8\" rx=\"2\"/><rect x=\"16\" y=\"12\" width=\"5\" height=\"8\" rx=\"2\"/>",
  "moon": "<path d=\"M20.5 15.5A8.8 8.8 0 0 1 8.5 3.5a9 9 0 1 0 12 12z\"/>",
  "storage": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M3 10h18M6 15h4m3 0h5\"/>",
  "battery": "<rect x=\"2.5\" y=\"7\" width=\"17\" height=\"10\" rx=\"2\"/><path d=\"M20 10h2v4h-2m-9-5-3 4h4l-2 3\"/>",
  "copy": "<rect x=\"3\" y=\"3\" width=\"12\" height=\"14\" rx=\"2\"/><rect x=\"9\" y=\"8\" width=\"12\" height=\"13\" rx=\"2\"/>"
});
  const objectivePairs = {
  "settingsBack": [
    "settings",
    "back"
  ],
  "folderPlus": [
    "folder",
    "plus"
  ],
  "contactAdd": [
    "person",
    "plus"
  ],
  "contactStar": [
    "person",
    "star"
  ],
  "callBlock": [
    "call",
    "lock"
  ],
  "chatSend": [
    "chat",
    "send"
  ],
  "chatReply": [
    "chat",
    "reply"
  ],
  "chatSearch": [
    "chat",
    "search"
  ],
  "mailSend": [
    "mail",
    "send"
  ],
  "mailReply": [
    "mail",
    "reply"
  ],
  "mailDraft": [
    "mail",
    "pencil"
  ],
  "cameraTimer": [
    "camera",
    "timer"
  ],
  "photoSearch": [
    "photo",
    "search"
  ],
  "photoRestore": [
    "photo",
    "again"
  ],
  "alarmOff": [
    "alarm",
    "close"
  ],
  "globeClock": [
    "globe",
    "clock"
  ],
  "calendarAdd": [
    "calendar",
    "plus"
  ],
  "calendarEdit": [
    "calendar",
    "pencil"
  ],
  "voiceReminder": [
    "reminder",
    "mic"
  ],
  "pinSearch": [
    "pin",
    "search"
  ],
  "pinStar": [
    "pin",
    "star"
  ],
  "browserBack": [
    "compass",
    "back"
  ],
  "packageCheck": [
    "package",
    "check"
  ],
  "familyMoney": [
    "person",
    "money"
  ],
  "codeLock": [
    "code",
    "lock"
  ],
  "shieldClose": [
    "shield",
    "close"
  ],
  "photoLock": [
    "photo",
    "lock"
  ],
  "locationLock": [
    "pin",
    "lock"
  ],
  "micShield": [
    "mic",
    "shield"
  ],
  "chatFlag": [
    "chat",
    "flag"
  ],
  "cardCancel": [
    "card",
    "close"
  ],
  "moveFolder": [
    "folder",
    "arrow"
  ],
  "noteChecklist": [
    "doc",
    "checklist"
  ],
  "noteSearch": [
    "doc",
    "search"
  ],
  "fileShare": [
    "doc",
    "share"
  ],
  "pdfPrint": [
    "doc",
    "printer"
  ],
  "clipboardPin": [
    "clipboard",
    "pin"
  ],
  "bellCheck": [
    "bell",
    "check"
  ],
  "appBellOff": [
    "appGrid",
    "bellOff"
  ],
  "outing": [
    "calendar",
    "route"
  ],
  "contactShare": [
    "person",
    "share"
  ],
  "mailSearch": [
    "mail",
    "search"
  ],
  "notePin": [
    "doc",
    "pushpin"
  ],
  "noteCopy": [
    "doc",
    "copy"
  ],
  "sendPhoto": [
    "photo",
    "send"
  ],
  "downloadApp": [
    "appGrid",
    "download"
  ],
  "stopRoute": [
    "route",
    "close"
  ],
  "photoCheck": [
    "photo",
    "check"
  ]
};
  for (const [name,[primary,secondary]] of Object.entries(objectivePairs)) {
    paths[name] = '<g transform="translate(0 0) scale(.69)">' + paths[primary] + '</g><g transform="translate(12.5 12.5) scale(.47)">' + paths[secondary] + '</g>';
  }
  const icon = name => line(paths[name] || paths.sparkle);

  /* The SAGE character now lives in sage-mascot.js; sprout() keeps the old
     call sites (coach avatars, empty states) working with the new artwork. */
  function sprout({mood = 'idle', size = 120, label = ''} = {}) {
    if (window.SageMascot) return window.SageMascot.svg({mood, size, label});
    return '<span class="sg-m-missing" aria-hidden="true"></span>';
  }

  /* Colourful navigation icons: each destination has its own recognisable object. */
  const NAV = {
    learn: '<path d="M7 26C7 15 13 7 26 6c0 13-7 20-19 20z" fill="#3E9F2C" transform="translate(0 1.5)"/><path d="M7 26C7 15 13 7 26 6c0 13-7 20-19 20z" fill="#58BE42"/><path d="M8.5 24.5c4-6 8-10 13.5-14" stroke="#C8EFB7" stroke-width="2.2" stroke-linecap="round" fill="none"/>',
    help: '<circle cx="13.5" cy="13.5" r="9" fill="#BDE6F8"/><circle cx="13.5" cy="13.5" r="9" fill="none" stroke="#1A86C0" stroke-width="3.4"/><path d="M20.5 20.5l6.5 6.5" stroke="#25282B" stroke-width="4.2" stroke-linecap="round"/><path d="M10.6 11a3 3 0 1 1 4.2 2.8c-.9.4-1.3 1-1.3 1.9" stroke="#1A86C0" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="13.5" cy="19" r="1.4" fill="#1A86C0"/>',
    practice: '<rect x="8" y="3" width="16" height="26" rx="4" fill="#2E3338"/><rect x="10" y="5.5" width="12" height="21" rx="2.5" fill="#E8F5FC"/><rect x="11.8" y="8" width="3.6" height="3.6" rx="1" fill="#58BE42"/><rect x="16.6" y="8" width="3.6" height="3.6" rx="1" fill="#27A9E5"/><rect x="11.8" y="12.8" width="3.6" height="3.6" rx="1" fill="#FFC83D"/><rect x="16.6" y="12.8" width="3.6" height="3.6" rx="1" fill="#FF8A65"/><rect x="12.5" y="22.5" width="7" height="1.8" rx=".9" fill="#2E3338"/>',
    progress: '<path d="M10 18 6 30l5-2 3 4 3-11z" fill="#2E7D24"/><path d="M22 18l4 12-5-2-3 4-3-11z" fill="#43A830"/><circle cx="16" cy="13.5" r="10.5" fill="#E8A614"/><circle cx="16" cy="12.5" r="10.5" fill="#FFC83D"/><path d="M16 7l1.7 3.5 3.8.5-2.8 2.6.7 3.8-3.4-1.8-3.4 1.8.7-3.8-2.8-2.6 3.8-.5z" fill="#fff"/>',
    settings: '<path d="M14 3.5h4l.8 3.3 2.4 1 2.9-1.8 2.9 2.9-1.8 2.9 1 2.4 3.3.8v4l-3.3.8-1 2.4 1.8 2.9-2.9 2.9-2.9-1.8-2.4 1-.8 3.3h-4l-.8-3.3-2.4-1-2.9 1.8-2.9-2.9 1.8-2.9-1-2.4-3.3-.8v-4l3.3-.8 1-2.4-1.8-2.9 2.9-2.9 2.9 1.8 2.4-1z" fill="#7B858F"/><circle cx="16" cy="16" r="4.6" fill="#fff"/>',
    list: '<rect x="4" y="6" width="5" height="5" rx="1.6" fill="currentColor"/><rect x="4" y="13.5" width="5" height="5" rx="1.6" fill="currentColor"/><rect x="4" y="21" width="5" height="5" rx="1.6" fill="currentColor"/><path d="M13 8.5h15M13 16h15M13 23.5h15" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    path: '<circle cx="9" cy="7" r="4.5" fill="currentColor"/><circle cx="21" cy="16" r="4.5" fill="currentColor"/><circle cx="11" cy="25.5" r="4.5" fill="currentColor"/><path d="M12 10l6 3M18 19l-5 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 4"/>'
  };
  const nav = name => '<svg class="sg-nav-ico" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' + (NAV[name] || NAV.learn) + '</svg>';

  /* Spot illustrations: original, two- or three-color scenes used on Home,
     topic headers and the learning path. */
  const ART = {
    solve: '<circle cx="28" cy="28" r="16" fill="#E3EEFB"/><circle cx="28" cy="28" r="16" fill="none" stroke="#2F7FE0" stroke-width="5"/><path d="m40 40 12 12" stroke="#1B4A85" stroke-width="7" stroke-linecap="round"/><path d="M23.5 23.5a5 5 0 1 1 6.8 4.6c-1.4.6-2.3 1.6-2.3 3.1v.6" stroke="#2F7FE0" stroke-width="3.6" stroke-linecap="round" fill="none"/><circle cx="28" cy="37.2" r="2.2" fill="#2F7FE0"/>',
    learn: '<path d="M6 16c8-3 16-2 26 3 10-5 18-6 26-3v32c-8-3-16-2-26 3-10-5-18-6-26-3z" fill="#FFF3D6" stroke="#E29A2F" stroke-width="3" stroke-linejoin="round"/><path d="M32 19v32" stroke="#E29A2F" stroke-width="3"/><path d="M32 13V5" stroke="#2E7D3B" stroke-width="3" stroke-linecap="round"/><path d="M31.5 8c-3-5-8-6-12-4 1.5 4.5 6 6.5 12 4zM32.5 8c3-5 8-6 12-4-1.5 4.5-6 6.5-12 4z" fill="#5DB64A"/><path d="M12 26h12M12 32h12M40 26h12M40 32h9" stroke="#E9B949" stroke-width="2.6" stroke-linecap="round"/>',
    explore: '<rect x="15" y="4" width="34" height="56" rx="8" fill="#EFE8FA" stroke="#8B5CD0" stroke-width="3.5"/><rect x="27" y="8.5" width="10" height="3.5" rx="1.75" fill="#8B5CD0"/><circle cx="32" cy="33" r="11" fill="#fff" stroke="#8B5CD0" stroke-width="3"/><path d="m37 28-3.2 7.2L27 38l3.2-7.2z" fill="#EE6F4F"/><path d="M26 52h12" stroke="#8B5CD0" stroke-width="3" stroke-linecap="round"/>',
    compass: '<rect x="12" y="6" width="40" height="52" rx="9" fill="#E6F4E1"/><g fill="#2E7D3B"><rect x="18" y="13" width="9" height="9" rx="2.6"/><rect x="29.5" y="13" width="9" height="9" rx="2.6" fill="#2F7FE0"/><rect x="41" y="13" width="9" height="9" rx="2.6" fill="#F4B63F"/><rect x="18" y="25" width="9" height="9" rx="2.6" fill="#EE6F4F"/><rect x="29.5" y="25" width="9" height="9" rx="2.6" fill="#8B5CD0"/><rect x="41" y="25" width="9" height="9" rx="2.6" fill="#129A94"/></g><rect x="17" y="44" width="30" height="8" rx="4" fill="#BFE0AE"/>',
    textSize: '<rect x="6" y="10" width="52" height="44" rx="10" fill="#E3EDFA"/><path d="M14 44 22 20l8 24M16.8 36h10.4" stroke="#2A66B0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="m34 44 6-15 6 15M36.2 39h7.6" stroke="#2F7FE0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="52" cy="18" r="4" fill="#F4B63F"/>',
    call: '<circle cx="32" cy="32" r="26" fill="#DDF2F0"/><path d="M22 16h6l3 8-4 3a20 20 0 0 0 10 10l3-4 8 3v6a4 4 0 0 1-4 4C29 46 18 35 18 20a4 4 0 0 1 4-4z" fill="#0F7C78"/><path d="M40 16a10 10 0 0 1 8 8M40 9a17 17 0 0 1 15 15" stroke="#129A94" stroke-width="3" stroke-linecap="round" fill="none"/>',
    chat: '<path d="M6 12a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H20l-9 7v-7a6 6 0 0 1-5-6z" fill="#E7EAFB"/><path d="M24 30a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6h-2v7l-9-7H30a6 6 0 0 1-6-6z" fill="#4B5FD1"/><path d="M32 35h18M32 41h11" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    camera: '<rect x="6" y="14" width="52" height="38" rx="9" fill="#FCEADF"/><path d="M22 14l4-6h12l4 6" fill="#FCEADF"/><circle cx="32" cy="33" r="12" fill="#fff" stroke="#B3471B" stroke-width="4"/><circle cx="32" cy="33" r="5" fill="#EE6F4F"/><circle cx="49" cy="22" r="2.6" fill="#B3471B"/>',
    clock: '<rect x="6" y="10" width="40" height="42" rx="7" fill="#FBE4EA"/><path d="M6 20h40" stroke="#C7365A" stroke-width="4"/><path d="M15 6v8M37 6v8" stroke="#C7365A" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="42" r="15" fill="#fff" stroke="#C7365A" stroke-width="4"/><path d="M44 34v8l5 3" stroke="#C7365A" stroke-width="3.4" stroke-linecap="round" fill="none"/>',
    pin: '<path d="M4 50 20 42l14 6 18-8v16l-18 8-14-6-16 8z" fill="#FBF0D6"/><path d="M32 40s-13-12-13-22a13 13 0 0 1 26 0c0 10-13 22-13 22z" fill="#F4B63F"/><circle cx="32" cy="18" r="5" fill="#fff"/>',
    shield: '<path d="M32 4 10 12v15c0 14 9 25 22 29 13-4 22-15 22-29V12z" fill="#EFE8FA"/><path d="M32 10 16 16v11c0 10 6 18 16 21 10-3 16-11 16-21V16z" fill="#8B5CD0"/><path d="m24 29 6 6 11-12" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    folder: '<path d="M6 16a5 5 0 0 1 5-5h12l5 6h25a5 5 0 0 1 5 5v26a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="#BEE3F1"/><path d="M6 24h52v24a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="#1A7091"/><rect x="18" y="31" width="14" height="16" rx="2" fill="#fff"/><path d="M21 36h8M21 41h6" stroke="#1A7091" stroke-width="2.4" stroke-linecap="round"/>',
    wrench: '<circle cx="32" cy="34" r="25" fill="#EEF4DC"/><path d="M12 26a28 28 0 0 1 40 0M19 33a18 18 0 0 1 26 0M26 40a8 8 0 0 1 12 0" stroke="#4F7019" stroke-width="4.5" stroke-linecap="round" fill="none"/><circle cx="32" cy="47" r="3.6" fill="#4F7019"/>',
    sparkle: '<circle cx="32" cy="32" r="26" fill="#EFE8FA"/><path d="M32 12c1.4 9 5.6 13.6 14.6 15-9 1.4-13.2 6-14.6 15-1.4-9-5.6-13.6-14.6-15 9-1.4 13.2-6 14.6-15z" fill="#8B5CD0"/><path d="M47 40c.6 3.6 2.2 5.2 5.8 5.8-3.6.6-5.2 2.2-5.8 5.8-.6-3.6-2.2-5.2-5.8-5.8 3.6-.6 5.2-2.2 5.8-5.8z" fill="#F4B63F"/>'
  };
  const art = (name, size = 56) => window.SageArt ? window.SageArt.unit(name, size) : '<svg class="sg-art" viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true" focusable="false">' + (ART[name] || ART.sparkle) + '</svg>';

  /* Small decorative phone drawings for the device picker and welcome card. */
  function phoneArt(kind) {
    const isAndroid = kind === 'android';
    return '<svg class="sg-phone-art" viewBox="0 0 64 96" aria-hidden="true" focusable="false">' +
      '<rect x="6" y="3" width="52" height="90" rx="' + (isAndroid ? 9 : 12) + '" fill="#24332A"/>' +
      '<rect x="9.5" y="6.5" width="45" height="83" rx="' + (isAndroid ? 6.5 : 9) + '" fill="' + (isAndroid ? '#D9E7F6' : '#E4F3DE') + '"/>' +
      (isAndroid ? '<circle cx="32" cy="12" r="2" fill="#24332A"/>' : '<rect x="24" y="9.5" width="16" height="5" rx="2.5" fill="#24332A"/>') +
      '<rect x="15" y="23" width="9" height="9" rx="' + (isAndroid ? 4.5 : 2.5) + '" fill="#388A45"/><rect x="27.5" y="23" width="9" height="9" rx="' + (isAndroid ? 4.5 : 2.5) + '" fill="#3276C8"/><rect x="40" y="23" width="9" height="9" rx="' + (isAndroid ? 4.5 : 2.5) + '" fill="#E9B949"/>' +
      '<rect x="15" y="36" width="9" height="9" rx="' + (isAndroid ? 4.5 : 2.5) + '" fill="#8761C4"/><rect x="27.5" y="36" width="9" height="9" rx="' + (isAndroid ? 4.5 : 2.5) + '" fill="#65B84E"/>' +
      '<rect x="22" y="83" width="20" height="2.4" rx="1.2" fill="#24332A"/>' +
      '</svg>';
  }

  window.SageIcons = {icon, sprout, nav, phoneArt, art, names: Object.keys(paths), arts: Object.keys(ART)};
  // Fill decorative placeholders in static markup (coach avatars, phone drawings).
  for (const el of document.querySelectorAll('[data-sg-art]')) {
    const art = el.dataset.sgArt;
    el.innerHTML = art === 'sprout' ? sprout({size: 44, mood: 'teach'}) : phoneArt(art);
  }
})();
