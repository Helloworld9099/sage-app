/* SAGE catalog model: topic metadata, problem search, and progress summaries.
   It reads the existing lesson definitions and progress stores; it never
   writes progress and never changes lesson content. Works in browsers and in
   Node (for tests) because every input is passed in explicitly. */
(function (root) {
  'use strict';

  const TOPICS = [
    {n: 0, title: 'Getting around', icon: 'compass', color: '#2E7D3B', deep: '#1E5A29', tint: '#E6F4E1', blurb: 'Home Screen, Search, switching apps, and going back.'},
    {n: 1, title: 'Make the phone easier to use', icon: 'textSize', color: '#2A66B0', deep: '#1B4A85', tint: '#E3EDFA', blurb: 'Bigger text, brightness, motion, and hearing settings.'},
    {n: 2, title: 'Calls and contacts', icon: 'call', color: '#0F7C78', deep: '#09595A', tint: '#DDF2F0', blurb: 'Answer, return, and block calls. Save the people you know.'},
    {n: 3, title: 'Messages and Mail', icon: 'chat', color: '#4B5FD1', deep: '#3443A0', tint: '#E7EAFB', blurb: 'Write, reply, and find texts and emails.'},
    {n: 4, title: 'Camera and Photos', icon: 'camera', color: '#B3471B', deep: '#863312', tint: '#FCEADF', blurb: 'Take pictures and videos, then fix, find, and organize them.'},
    {n: 5, title: 'Clock, Calendar, and Reminders', icon: 'clock', color: '#C7365A', deep: '#962641', tint: '#FBE4EA', blurb: 'Timers, alarms, appointments, and to-do lists.'},
    {n: 6, title: 'Maps, web, and getting places', icon: 'pin', color: '#8C5B00', deep: '#6A4400', tint: '#FBF0D6', blurb: 'Directions, travel options, and browsing the web.'},
    {n: 7, title: 'Scams, privacy, and safe choices', icon: 'shield', color: '#7451B3', deep: '#573A8C', tint: '#EFE8FA', blurb: 'Spot tricks, protect codes, and decide what to share.'},
    {n: 8, title: 'Files, Notes, and sharing', icon: 'folder', color: '#1A7091', deep: '#11546E', tint: '#DDF0F7', blurb: 'Find downloads, rename documents, and share the right thing.'},
    {n: 9, title: 'Troubleshooting and everyday independence', icon: 'wrench', color: '#4F7019', deep: '#3A5411', tint: '#EEF4DC', blurb: 'Wi-Fi, sound, storage, battery, and quiet times.'}
  ];

  // Android uses the same units; each linked lesson runs in the simulator.
  const ANDROID_UNITS = TOPICS.map((topic,n)=>({...topic,ids:[["find-app","flashlight","install","home-gesture","lock-unlock","switch-recent-apps","settings-back","search-phone","visit-practice-home-page","organize-practice-home-folder","add-practice-home-widget","move-practice-home-icon"],["brightness","large-text","ringtone-volume","compare-practice-bold","compare-practice-motion","compare-practice-display-zoom","use-accessibility-menu-home","read-practice-magnified-label","use-practice-talkback-gesture","read-practice-video-captions"],["save-contact","return-missed-call","end-call","speakerphone","mute-call","share-contact-fields","navigate-phone-menu","find-voicemail-callback","add-calling-favorite","block-repeat-caller","video-call-camera-off"],["send-photo","mail","send-text","search-messages","compose-email","reply-email","resume-draft","quote-group-message","pin-practice-conversation","mute-practice-conversation","dictate-practice-text","attach-practice-final-pdf"],["take-photo","take-selfie","record-video","crop-photo","rotate-photo","find-photo","restore-photo","use-practice-camera-timer","make-practice-photo-album","take-practice-screenshot"],["timer","weekday-alarm","disable-alarm","world-clock","stopwatch-laps","calendar-event","reschedule-event","check-groceries","schedule-practice-task","fix-voice-practice-reminder"],["tabs","directions","find-map-place","compare-travel","stop-directions","chrome-back","save-maps-place","chrome-bookmark","inspect-practice-link","use-practice-reader","inspect-practice-qr"],["verify-package-text","verify-family-money","verify-bank-alert","protect-verification-code","close-fake-support","share-one-practice-photo","limit-location-in-maps","review-microphone-permission","report-suspicious-message","cancel-unexpected-payment"],["file","note","rename-file","make-checklist","search-notes","share-file-copy","send-note-copy","organize-practice-files","scan-paper-pdf","print-web-page-pdf","paste-address-in-maps","undo-note-edit"],["wifi-reconnect","airplane-mode","do-not-disturb","check-storage","battery-saver","library-outing","pair-practice-headphones","route-practice-media","restore-practice-ringing","quiet-practice-game"]][n]})).filter(topic=>topic.ids.length);

  // Full-simulator activities on the iPhone page that predate the library.
  const IPHONE_INTROS = [
    {key: 'intro-photo', mode: 'photo', title: 'Send a photo', app: 'Messages', icon: 'sendPhoto', tag: 'Guided practice',
      goal: 'Follow the steps to attach and send a picture in Messages.', keywords: 'send share photo picture image attach messages text'},
    {key: 'intro-photoSolo', mode: 'photoSolo', title: 'Send a photo on your own', app: 'Messages', icon: 'photoCheck', tag: 'On your own',
      goal: 'Send the lake photo to Luis. A hint appears if you get stuck.', keywords: 'send share photo picture image messages independent'},
    {key: 'intro-flashlight', mode: 'flashlight', title: 'Use the flashlight', app: 'Control Center', icon: 'flashlight', tag: 'Guided practice',
      goal: 'Open Control Center and turn the flashlight on and off.', keywords: 'flashlight torch light control center dark'}
  ];

  const APP_ICONS = {
    'Home Screen': 'home', 'Lock Screen': 'lock', 'Spotlight Search': 'search', 'App Switcher': 'compass', 'App Library': 'search',
    Settings: 'settings', Accessibility: 'textSize', 'Display & Brightness': 'textSize', 'Sounds & Haptics': 'settings', 'Control Center': 'settings',
    Magnifier: 'search', AssistiveTouch: 'hand', VoiceOver: 'textSize', Focus: 'clock', Contacts: 'person', Phone: 'call', FaceTime: 'camera',
    Messages: 'chat', Mail: 'mail', Gmail: 'mail', Camera: 'camera', Photos: 'photo', Clock: 'clock', Calendar: 'clock', Reminders: 'check',
    Maps: 'pin', Safari: 'compass', Chrome: 'compass', Wallet: 'shield', Files: 'folder', Notes: 'doc', Keep: 'doc', 'Quick Settings': 'flashlight',
    'Play Store': 'arrow'
  };
  const appIcon = app => APP_ICONS[app] || (String(app).includes('Safari') ? 'pin' : 'sparkle');

  // Stable objective icons shared by equivalent iPhone and Android lessons.
  const OBJECTIVE_ICONS = ["","home","lock","search","switchApps","settingsBack","pages","appGrid","folderPlus","widget","moveIcon","sun","textSize","bold","motion","resize","magnifier","hand","screenReader","captions","bellVolume","contactAdd","missedCall","callEnd","speaker","micOff","keypad","voicemail","contactStar","callBlock","videoOff","chatSend","mic","chatReply","pushpin","bellOff","chatSearch","mailSend","mailReply","paperclip","mailDraft","camera","selfie","video","cameraTimer","crop","straighten","album","photoSearch","photoRestore","screenshot","timer","alarm","alarmOff","globeClock","stopwatch","calendarAdd","calendarEdit","reminder","checklist","voiceReminder","pinSearch","travel","route","pinStar","link","browserBack","tabs","reader","qr","bookmark","packageCheck","familyMoney","bank","codeLock","shieldClose","photoLock","locationLock","micShield","chatFlag","cardCancel","download","rename","moveFolder","scan","noteChecklist","noteSearch","fileShare","pdfPrint","clipboardPin","undo","wifi","plane","bluetooth","headphones","bellCheck","moon","appBellOff","storage","battery","outing","contactShare","mailSearch","notePin","noteCopy"];
  const ANDROID_EXTRA_ICONS = { 'send-photo':'sendPhoto', flashlight:'flashlight', install:'downloadApp', 'stop-directions':'stopRoute' };
  const lessonIcon = (id, app) => OBJECTIVE_ICONS[id] || appIcon(app);

  /* ---------- Search ---------- */
  const STOP = new Set(('a an and are am as at be been but by can cannot cant could do does doesnt dont for from get got had has have how i im is isnt it its ive just keep keeps me my mine need needs not of off on or our please should so some someone something that the their them there these this to too up very want was way we what whats when where which who why will with wont would you your phone phones iphone android help really still again'.split(' ')));
  const SYNONYMS = [
    [['ring', 'ringing', 'ringer', 'rings', 'ringtone'], ['ringtone', 'ringing', 'ring', 'sounds', 'silent', 'focus', 'disturb', 'calls']],
    [['loud', 'louder', 'volume', 'quiet', 'hear', 'sound', 'sounds', 'silent'], ['volume', 'sounds', 'ringtone', 'louder', 'speaker', 'audio']],
    [['big', 'bigger', 'large', 'larger', 'small', 'smaller', 'tiny', 'enlarge', 'magnify', 'zoom', 'read', 'see', 'vision', 'eyes'], ['larger', 'text', 'size', 'zoom', 'magnifier', 'bold', 'display', 'reader']],
    [['words', 'letters', 'font', 'writing', 'print', 'type'], ['text', 'size', 'larger', 'bold']],
    [['lost', 'missing', 'gone', 'disappeared', 'vanished', 'cant find'], ['find', 'search', 'recover', 'recently', 'deleted', 'library']],
    [['photo', 'photos', 'picture', 'pictures', 'pic', 'pics', 'image', 'images', 'snap', 'snaps'], ['photo', 'photos', 'picture', 'camera']],
    [['notification', 'notifications', 'alert', 'alerts', 'buzz', 'buzzing', 'ding', 'dinging', 'beeping', 'pinging', 'interrupt', 'interrupting', 'noisy'], ['notifications', 'mute', 'focus', 'disturb', 'quiet', 'alerts']],
    [['battery', 'charge', 'charging', 'dying', 'dead', 'drain', 'draining', 'power'], ['battery', 'low', 'power']],
    [['scam', 'scams', 'scammer', 'fraud', 'fake', 'phishing', 'suspicious', 'strange', 'weird', 'spam', 'trick', 'hacked', 'hacker', 'unknown'], ['scam', 'suspicious', 'verify', 'report', 'spam', 'link', 'privacy', 'safe', 'unexpected']],
    [['wifi', 'wi-fi', 'internet', 'online', 'network', 'wireless', 'connect', 'connection'], ['wi-fi', 'network', 'airplane', 'connect', 'reconnect']],
    [['storage', 'space', 'full', 'memory', 'room'], ['storage', 'space']],
    [['app', 'apps', 'application', 'applications', 'icon', 'icons', 'program'], ['app', 'apps', 'library', 'search', 'home']],
    [['text', 'texts', 'texting', 'sms', 'message', 'messages', 'imessage'], ['messages', 'message', 'text']],
    [['email', 'e-mail', 'emails', 'mail', 'inbox', 'gmail'], ['mail', 'email', 'gmail']],
    [['call', 'calls', 'calling', 'dial', 'caller'], ['call', 'calls', 'phone']],
    [['facetime', 'video', 'videocall'], ['facetime', 'video']],
    [['map', 'maps', 'directions', 'route', 'drive', 'driving', 'walk', 'walking', 'navigate', 'navigation', 'address', 'bus'], ['maps', 'directions', 'route', 'travel']],
    [['bluetooth', 'headphones', 'earbuds', 'airpods', 'headset'], ['bluetooth', 'headphones', 'sound']],
    [['alarm', 'wake', 'timer', 'clock', 'reminder', 'remind', 'appointment', 'calendar', 'schedule', 'event'], ['alarm', 'timer', 'clock', 'reminder', 'calendar']],
    [['contact', 'contacts', 'number', 'numbers', 'phonebook'], ['contact', 'contacts']],
    [['website', 'websites', 'browser', 'safari', 'chrome', 'page', 'link', 'links', 'tab', 'tabs'], ['safari', 'chrome', 'page', 'link', 'tab', 'tabs', 'web']],
    [['file', 'files', 'document', 'documents', 'pdf', 'download', 'downloads', 'downloaded'], ['files', 'document', 'pdf', 'downloads', 'downloaded']],
    [['note', 'notes', 'list', 'checklist', 'shopping', 'grocery'], ['notes', 'note', 'checklist', 'keep']],
    [['password', 'passcode', 'unlock', 'locked', 'lock', 'code', 'codes'], ['lock', 'unlock', 'code', 'verification']],
    [['flashlight', 'torch'], ['flashlight']],
    [['brightness', 'bright', 'dim', 'dimmer', 'glare', 'dark', 'darker'], ['brightness', 'display', 'dim']],
    [['money', 'pay', 'payment', 'bank', 'card', 'wallet', 'cash'], ['money', 'payment', 'bank', 'wallet']],
    [['back', 'undo', 'mistake', 'previous', 'stuck'], ['back', 'undo', 'home']],
    [['install', 'store', 'playstore', 'appstore'], ['install', 'store']],
    [['airplane', 'flight', 'plane'], ['airplane']],
    [['voicemail', 'missed'], ['voicemail', 'missed', 'call']],
    [['block', 'blocked', 'robocall', 'nuisance', 'telemarketer'], ['block', 'spam', 'caller']],
    [['hearing', 'deaf', 'captions', 'subtitles'], ['captions', 'sounds']],
    [['blind', 'voiceover', 'reader', 'speak'], ['voiceover']],
    [['shaky', 'tremor', 'hard', 'swipe', 'gesture', 'gestures'], ['assistivetouch', 'home']]
  ];

  // Curated answers for common problems. IDs refer to existing lessons only.
  const PROBLEMS = [
    {id: 'ring', label: 'My phone isn’t ringing', icon: 'call', match: ['ring', 'ringing', 'ringer', 'ringtone', 'silent', 'hear calls', 'miss calls'], iphone: [95, 20, 96, 94], android: ["ringtone-volume","do-not-disturb"]},
    {id: 'app', label: 'I can’t find an app', icon: 'search', match: ['find app', 'find an app', 'missing app', 'lost app', 'app disappeared', 'app is gone', 'apps', 'my app', 'an app'], iphone: [3, 7, 6], android: ['find-app']},
    {id: 'text', label: 'My text is too small', icon: 'textSize', match: ['too small', 'bigger', 'larger', 'tiny', 'hard to read', 'cant read', 'cant see', 'words', 'font', 'letters', 'text size'], iphone: [12, 13, 15, 16, 68], android: ["large-text"]},
    {id: 'photo', label: 'How do I send a photo?', icon: 'photo', match: ['send photo', 'send a photo', 'share photo', 'send picture', 'share picture', 'send pic', 'send image'], iphone: ['intro-photo', 76, 87], android: ['send-photo']},
    {id: 'wifi', label: 'I can’t connect to Wi-Fi', icon: 'help', match: ['wifi', 'wi-fi', 'internet', 'wireless', 'network', 'online'], iphone: [91, 92], android: ["wifi-reconnect","airplane-mode"]},
    {id: 'storage', label: 'My storage is full', icon: 'folder', match: ['storage', 'space', 'memory', 'full'], iphone: [98], android: ["check-storage"]},
    {id: 'notify', label: 'Too many notifications', icon: 'chat', match: ['notification', 'alerts', 'buzz', 'ding', 'noisy', 'interrupt', 'too many', 'mute', 'disturb'], iphone: [35, 96, 97], android: ["do-not-disturb"]},
    {id: 'battery', label: 'My battery is dying', icon: 'flashlight', match: ['battery', 'charge', 'dying', 'drain', 'power'], iphone: [99], android: ["battery-saver"]},
    {id: 'scam', label: 'Someone sent me a suspicious text', icon: 'shield', match: ['suspicious', 'scam', 'fraud', 'fake', 'phishing', 'spam', 'strange text', 'weird text', 'unknown number'], iphone: [71, 79, 72, 73, 74], android: ['verify-package-text', 'report-suspicious-message', 'verify-family-money', 'verify-bank-alert', 'protect-verification-code']},
    {id: 'lostphotos', label: 'I lost my photos', icon: 'photo', match: ['lost photo', 'lost my photo', 'deleted photo', 'missing photo', 'find photo', 'find a photo', 'photos gone', 'recover'], iphone: [49, 48], android: ["restore-photo","find-photo"]},
    {id: 'missed', label: 'I missed a call', icon: 'call', match: ['missed call', 'call back', 'voicemail', 'return a call'], iphone: [22, 27], android: ["return-missed-call"]},
    {id: 'dim', label: 'My screen is too dark', icon: 'textSize', match: ['too dark', 'screen dark', 'screen is dark', 'brightness', 'too bright', 'dim', 'glare'], iphone: [11, 15], android: ["brightness"]},
    {id: 'flashlight', label: 'Turn on the flashlight', icon: 'flashlight', match: ['flashlight', 'torch'], iphone: ['intro-flashlight'], android: ['flashlight']},
    {id: 'timer', label: 'Set a timer or alarm', icon: 'clock', match: ['timer', 'alarm', 'wake me'], iphone: [51, 52], android: ["timer","weekday-alarm"]},
    {id: 'email', label: 'I can’t find an email', icon: 'mail', match: ['find email', 'find an email', 'lost email', 'email', 'inbox'], iphone: [102, 40], android: ["mail","resume-draft"]},
    {id: 'contact', label: 'Save someone’s number', icon: 'person', match: ['save number', 'save contact', 'add contact', 'new contact', 'save a number'], iphone: [21, 28], android: ['save-contact']},
    {id: 'pdf', label: 'Open something I downloaded', icon: 'doc', match: ['download', 'downloaded', 'pdf', 'file'], iphone: [81], android: ['file']},
    {id: 'directions', label: 'Get directions somewhere', icon: 'pin', match: ['directions', 'route', 'get to', 'navigate', 'map'], iphone: [62, 63, 61], android: ["directions","find-map-place","compare-travel"]},
    {id: 'install', label: 'Install a new app', icon: 'arrow', match: ['install', 'download an app', 'get an app', 'play store', 'app store'], iphone: [], android: ['install']}
  ];
  const COMMON = {iphone: ['ring', 'app', 'text', 'storage', 'wifi', 'photo', 'notify', 'battery', 'scam', 'lostphotos'], android: ['ring', 'app', 'text', 'storage', 'wifi', 'photo', 'notify', 'battery', 'scam', 'lostphotos', 'timer', 'email', 'contact', 'pdf', 'install']};

  function normalize(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/'/g, '').replace(/[^\p{L}\p{N}-]+/gu, ' ').replace(/\s+/g, ' ').trim();
  }
  function stem(word) {
    let w = word.replace(/-/g, '');
    if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
    else if (w.length > 4 && w.endsWith('ies')) w = w.slice(0, -3) + 'y';
    else if (w.length > 4 && w.endsWith('ed')) w = w.slice(0, -2);
    else if (w.length > 3 && w.endsWith('es') && /(sh|ch|x|ss)es$/.test(w)) w = w.slice(0, -2);
    else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
    if (w.length > 4 && /([b-df-hj-np-tv-z])\1$/.test(w)) w = w.slice(0, -1);
    return w;
  }
  const words = text => normalize(text).split(' ').filter(Boolean);
  const hasPhrase = (q, phrase) => (' ' + q + ' ').includes(' ' + normalize(phrase) + ' ');

  function indexDoc(doc) {
    const fields = [[doc.title, 8], [doc.keywords, 5], [doc.app, 4], [doc.goal, 3], [doc.topicTitle, 2], [doc.body, 1]];
    const map = new Map();
    for (const [text, weight] of fields) {
      for (const w of words(text)) {
        if (STOP.has(w)) continue;
        const s = stem(w);
        if (!map.has(s) || map.get(s) < weight) map.set(s, weight);
      }
    }
    return map;
  }

  function search(docs, rawQuery, device = 'iphone') {
    const q = normalize(rawQuery);
    if (!q) return {query: q, results: [], exact: false, problems: []};
    const original = [...new Set(words(q).filter(w => !STOP.has(w)).map(stem))];
    const expanded = new Map();
    for (const [triggers, adds] of SYNONYMS) {
      if (triggers.some(t => t.includes(' ') || t.includes('-') ? hasPhrase(q, t) : words(q).some(w => w === t || stem(w) === stem(t)))) {
        for (const a of adds) for (const w of words(a)) if (!original.includes(stem(w))) expanded.set(stem(w), true);
      }
    }
    const matchedProblems = PROBLEMS.filter(p => p.match.some(m => hasPhrase(q, m) || (m.length > 4 && !m.includes(' ') && words(q).some(w => stem(w) === stem(m)))));
    const boosts = new Map();
    matchedProblems.forEach((p, pi) => (p[device] || []).forEach((id, i) => {
      const key = String(id);
      boosts.set(key, Math.max(boosts.get(key) || 0, 40 - pi * 4 - i * 2));
    }));
    const scored = [];
    for (const doc of docs) {
      const map = doc._index || (doc._index = indexDoc(doc));
      let score = 0, hits = 0;
      const look = (token, factor) => {
        let best = map.get(token) || 0;
        if (!best && token.length >= 4) {
          for (const [s, weight] of map) {
            if (s.length >= 4 && (s.startsWith(token) || token.startsWith(s))) best = Math.max(best, weight * 0.7);
          }
        }
        return best * factor;
      };
      for (const t of original) { const v = look(t, 1); if (v) { score += v; hits += 1; } }
      for (const t of expanded.keys()) score += look(t, 0.45);
      const coverage = original.length ? hits / original.length : 0;
      score *= 0.55 + coverage;
      const boost = boosts.get(String(doc.id)) || 0;
      const total = score + boost;
      if (boost || (score >= 4 && (hits || expanded.size))) scored.push({doc, score: total, exact: Boolean(boost) || (original.length > 0 && hits === original.length)});
    }
    scored.sort((a, b) => b.score - a.score || String(a.doc.order).localeCompare(String(b.doc.order), undefined, {numeric: true}));
    return {query: q, results: scored.map(r => r.doc), exact: scored.some(r => r.exact), problems: matchedProblems};
  }

  /* ---------- Catalog builders ---------- */
  function validDrill(l) {
    return l && Number.isInteger(l.id) && l.id >= 1 && l.id <= 100 && Array.isArray(l.steps) && l.steps.length &&
      l.steps.every(s => Array.isArray(s.actions) && s.actions.includes(s.answer));
  }

  function iphoneCatalog(sets = [], rounds = []) {
    const lessons = [];
    for (const l of sets.filter(validDrill)) {
      const topic = Math.floor((l.id - 1) / 10);
      lessons.push({
        key: 'i' + l.id, id: l.id, kind: 'drill', topic, title: l.title, app: l.app, goal: l.goal, steps: l.steps.length,
        takeaway: l.takeaway || '', realPractice: l.realPractice || '', keywords: '', icon: lessonIcon(l.id, l.app),
        topicTitle: TOPICS[topic].title, order: topic * 1000 + l.id,
        body: l.steps.map(s => [s.screen, s.prompt].join(' ')).join(' ') + ' ' + (l.takeaway || '')
      });
    }
    for (const r of rounds) {
      if (!Number.isInteger(r.id) || !TOPICS[r.folder]) continue;
      lessons.push({
        key: 'i' + r.id, id: r.id, kind: 'sim', slug: r.slug, topic: r.folder, title: r.title, app: r.app, goal: r.guided?.goal || '',
        steps: 2, takeaway: r.takeaway || '', realPractice: r.realPractice || '', keywords: r.keywords || '', icon: lessonIcon(r.id, r.app),
        topicTitle: TOPICS[r.folder].title, order: r.folder * 1000 + r.id, body: [r.guided?.steps, r.solo?.goal].join(' ')
      });
    }
    lessons.sort((a, b) => a.order - b.order);
    return lessons;
  }

  function androidCatalog(list = []) {
    return list.map((l, i) => {
      const unit = ANDROID_UNITS.find(u => u.ids.includes(l.id));
      return {
        key: 'a' + l.id, id: l.id, kind: 'android', topic: unit ? unit.n : 0, title: l.title, app: l.app, goal: l.guided,
        steps: 2, takeaway: '', realPractice: l.real || '', keywords: '', icon: ANDROID_EXTRA_ICONS[l.id] || lessonIcon(l.iphoneId, l.app), instruction: l.instruction,
        topicTitle: unit ? unit.title : '', order: (unit ? unit.n : 9) * 1000 + (unit ? unit.ids.indexOf(l.id) : i),
        body: [l.instruction, l.solo, l.real].join(' ')
      };
    }).sort((a, b) => a.order - b.order);
  }

  function introDocs() {
    return IPHONE_INTROS.map((x, i) => ({...x, id: x.key, kind: 'intro', topic: -1, topicTitle: 'Start here', order: -10 + i, body: x.goal, steps: 0}));
  }

  /* ---------- Progress summaries ---------- */
  function iphoneStatus(lessons, progress) {
    const ids = new Set(lessons.map(l => l.id));
    const done = new Set((progress?.completed?.() || []).filter(id => ids.has(id)));
    const saved = new Map();
    for (const item of progress?.list?.() || []) {
      const l = lessons.find(x => x.id === item.id);
      if (!l || done.has(l.id) || item.total !== l.steps) continue;
      saved.set(l.id, item);
    }
    return {done, saved};
  }

  function androidStatus(lessons, read) {
    const done = new Set(), saved = new Map();
    for (const l of lessons) {
      const state = read(l.id);
      if (state === 'completed') done.add(l.id);
      else if (state === 'guided' || state === 'independent') saved.set(l.id, {id: l.id, title: l.title, step: state === 'independent' ? 1 : 0, total: 2, updatedAt: 0});
    }
    return {done, saved};
  }

  function summarize(lessons, status, topics) {
    const byTopic = topics.map(t => {
      const items = lessons.filter(l => l.topic === t.n);
      const done = items.filter(l => status.done.has(l.id)).length;
      const started = items.filter(l => status.saved.has(l.id)).length;
      return {...t, items, done, started, total: items.length};
    });
    const total = lessons.length, done = status.done.size;
    return {total, done, started: status.saved.size, byTopic, topicsDone: byTopic.filter(t => t.total && t.done === t.total).length};
  }

  function lessonState(l, status) {
    if (status.done.has(l.id)) return 'done';
    if (status.saved.has(l.id)) return 'started';
    return 'new';
  }

  // Recommend the next unfinished lesson in the first topic already begun.
  function recommend(lessons, status, topics) {
    if (!lessons.length) return null;
    const begun = topics.find(t => {
      const items = lessons.filter(l => l.topic === t.n);
      return items.some(l => status.done.has(l.id)) && items.some(l => !status.done.has(l.id));
    });
    const pool = begun ? lessons.filter(l => l.topic === begun.n) : lessons;
    return pool.find(l => !status.done.has(l.id) && !status.saved.has(l.id)) || lessons.find(l => !status.done.has(l.id)) || null;
  }

  function milestones(summary, device) {
    const counts = device === 'android' ? [...new Set([1, 3, 6, 11, 25, 50, summary.total])].sort((a,b)=>a-b) : [1, 5, 10, 25, 50, 104];
    const list = counts.filter(n => n <= summary.total).map(n => ({
      key: 'count-' + n, icon: n === 1 ? 'leaf' : n === summary.total ? 'medal' : 'star',
      title: n === 1 ? 'First lesson' : n === summary.total ? 'Every lesson' : n + ' lessons',
      text: n === 1 ? 'Finish any lesson.' : n === summary.total ? 'Finish all ' + n + ' lessons.' : 'Finish ' + n + ' lessons.',
      earned: summary.done >= n, need: Math.max(0, n - summary.done)
    }));
    list.splice(Math.min(2, list.length), 0, {
      key: 'topic', icon: 'flag', title: 'Topic finished', text: 'Finish every lesson in one topic.',
      earned: summary.topicsDone > 0, need: 0
    });
    return list;
  }

  const STREAK_TARGETS = [
    [3, '3 days'], [7, '1 week'], [14, '2 weeks'], [30, '1 month'],
    [60, '2 months'], [90, '3 months'], [180, '6 months'], [365, '1 year'],
    [730, '2 years'], [1095, '3 years'], [1825, '5 years'], [3650, '10 years']
  ];
  function localDay(date = new Date()) {
    // UTC is used only to index dates; the calendar components are local.
    return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5;
  }
  function streakStats(days, today = localDay()) {
    const ordered = [...new Set((Array.isArray(days) ? days : []).filter(d =>
      Number.isSafeInteger(d) && d >= 0 && d <= today
    ))].sort((a, b) => a - b);
    let count = 0, best = 0, last = -Infinity;
    for (const day of ordered) {
      count = day === last + 1 ? count + 1 : 1;
      best = Math.max(best, count);
      last = day;
    }
    return {current: last >= today - 1 ? count : 0, best};
  }
  function streakMilestones({current, best}) {
    return STREAK_TARGETS.map(([days, title]) => ({
      key: 'streak-' + days, title, icon: days >= 365 ? 'medal' : 'leaf',
      earned: best >= days, need: Math.max(0, days - current)
    }));
  }

  function encouragement(summary) {
    const {done, total, started} = summary;
    if (!done && !started) return 'Every expert started with one small step. Pick any lesson to begin.';
    if (!done) return 'You’ve made a start. Finish a lesson whenever you’re ready.';
    if (done === total) return 'You’ve finished every lesson. Practice again any time to keep skills fresh.';
    if (done / total >= 0.5) return 'More than halfway there. Your confidence is growing.';
    if (done >= 5) return 'Steady progress. Each lesson makes the next one easier.';
    return 'Nice start. Keep going at your own pace.';
  }

  /* ---------- Links ---------- */
  function lessonHref(l, resume) {
    if (l.kind === 'drill') return './lessons.html#' + (resume ? 'resume-' : 'lesson-') + l.id;
    if (l.kind === 'sim') return './index.html?practice=' + encodeURIComponent(l.slug) + (resume ? '&resume=1' : '');
    if (l.kind === 'intro') return './index.html?device=iphone&start=' + encodeURIComponent(l.mode);
    return './android.html#start-' + encodeURIComponent(l.id);
  }
  function guideHref(l) {
    if (l.kind === 'drill' || l.kind === 'sim') return './lessons.html#guide-' + l.id;
    if (l.kind === 'android') return './android.html#guide-' + encodeURIComponent(l.id);
    return '';
  }

  const api = {
    TOPICS, ANDROID_UNITS, IPHONE_INTROS, PROBLEMS, COMMON, SYNONYMS,
    normalize, stem, search, iphoneCatalog, androidCatalog, introDocs, iphoneStatus, androidStatus,
    summarize, lessonState, recommend, milestones, localDay, streakStats, streakMilestones, encouragement, lessonHref, guideHref, appIcon
  };
  root.SageCatalog = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
