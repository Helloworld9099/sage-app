/* SAGE scene map, lessons 1–50. One entry per original step, in order.
   t: the scene template. Other keys configure it. Optional: ask (shorter
   instruction when the scene already shows the quoted content), why (one
   short sentence on why it matters). Actions are referenced by their exact
   original text, so answers and checking stay the same. */
(() => {
'use strict';
const D = window.SageSceneData = window.SageSceneData || {};
const PAGE2 = ['Tips', 'Books', 'Music', 'Calculator', 'Wallet', 'Magnifier', 'Translate', 'Health'];
const menuIcons = {'Edit Home Screen': 'pencil', 'Remove App': 'trash', 'New Note': 'compose', 'Cancel': 'close', 'Edit → Add Widget': 'plus', 'Edit → Edit Pages': 'dots', 'Done': 'check'};
const settings = (extra = {}) => ({t: 'list', ...extra});
const calls = {tabsAll: ['Favorites', 'Calls', 'Contacts', 'Keypad', 'Voicemail']};
const people = (rows, extra = {}) => ({t: 'list', style: 'people', rows, ...extra});

D[1] = [
  {t: 'phone', why: 'Apps live on the Home Screen.'},
  {t: 'phone', bg: 'app', app: 'Weather', heading: 'Cupertino', lines: ['72°  Sunny', 'High 75°  ·  Low 58°'], why: 'Going Home leaves Weather open in the background.'}
];
D[2] = [
  {t: 'phone', bg: 'asleep'},
  {t: 'phone', bg: 'lock', why: 'Start right at the bottom edge.'}
];
D[3] = [
  {t: 'phone', why: 'Search finds any app without hunting through pages.'},
  settings({style: 'menu', title: 'Search', large: false, rows: ['Clear search'], primary: 'Search'}),
  settings({style: 'apps', title: 'Top Hit', large: false, searchBox: 'Clock'})
];
D[4] = [
  {t: 'phone'},
  {t: 'phone', bg: 'app', app: 'Notes', heading: 'Folders', lines: ['All iCloud · 12 notes', 'Recently Deleted']},
  {t: 'phone'},
  {t: 'phone', bg: 'app', app: 'Maps', heading: 'Maps', lines: ['Search Maps'], ask: 'Swipe up from the bottom and pause to bring back Notes.', why: 'Pausing shows your open apps.'}
];
D[5] = [
  settings({backAct: 'Settings', group: 'VISION', rows: ['Display & Text Size', 'Motion', 'Audio & Visual']}),
  settings({rows: ['Larger Text', 'Bold Text'], why: 'The name at the top left shows where Back goes.'})
];
D[6] = [
  {t: 'phone', dots: [0, 2], why: 'The dots show which page you are on.'},
  {t: 'phone', apps: PAGE2, dots: [1, 2]},
  {t: 'phone', bg: 'app', app: 'Tips', heading: 'iPhone Essentials', lines: ['Tip 1 of 8', 'Go Home with a quick swipe.']},
  {t: 'phone', apps: PAGE2, dots: [1, 2]}
];
D[7] = [
  {t: 'phone', apps: PAGE2, dots: [1, 2]},
  {t: 'phone', bg: 'library', folders: [['Suggestions', ['Clock', 'Notes', 'Maps', 'Photos']], ['Recently Added', ['Calculator', 'Tips', 'Books', 'Music']], ['Utilities', ['Files', 'Settings', 'Contacts', 'Magnifier']], ['Productivity', ['Calendar', 'Reminders', 'Mail', 'Weather']]]},
  settings({style: 'apps', title: 'App Library', large: false})
];
D[8] = [
  {t: 'sheet', style: 'menu', base: 'app:Notes', icons: menuIcons, why: 'Touching and holding an icon shows its quick actions.'},
  {t: 'edit', src: 'Notes', apps: ['Calendar', 'Photos', 'Camera', 'Clock', 'Notes', 'Weather', 'Maps', 'Reminders'], map: {'Drag Notes onto Calendar': 'onto:Calendar', 'Drag Notes beside Calendar': 'beside:Calendar'}, ask: 'Drag Notes right on top of Calendar.', why: 'Dropping one app on another makes a folder.'},
  {t: 'sheet', style: 'alert', title: 'Rename Folder', msg: 'Notes and Calendar are in this folder.', labels: {'Rename → Done': 'Rename'}, ask: 'Type Daily as the folder name, then tap Rename.'}
];
D[9] = [
  {t: 'sheet', style: 'menu', base: 'Edit Home Screen', icons: menuIcons, labels: {'Edit → Add Widget': 'Add Widget', 'Edit → Edit Pages': 'Edit Pages'}},
  settings({style: 'apps', title: 'Widgets', large: false, searchBox: 'Search Widgets'}),
  {t: 'sheet', head: 'app:Calendar', title: 'Choose a Calendar widget', labels: {'Small Upcoming → Add Widget': 'Small “Upcoming” — shows your next events', 'Date only → Add Widget': 'Small “Date” — shows only today’s date'}},
  {t: 'edit', widget: true, apps: ['Calendar', 'Photos', 'Camera', 'Clock', 'Notes', 'Weather', 'Maps', 'Reminders']}
];
D[10] = [
  {t: 'sheet', style: 'menu', base: 'app:Notes', icons: menuIcons},
  {t: 'edit', src: 'Notes', apps: ['Calendar', 'Photos', 'Camera', 'Clock', 'Notes', 'Weather', '·', 'Reminders'], map: {'Drag Notes to empty spot': 'empty', 'Drag Notes onto Calendar': 'onto:Calendar'}, ask: 'Drag Notes into the empty spot.'},
  {t: 'edit', src: 'Notes', apps: ['Calendar', 'Photos', 'Camera', 'Clock', '◦', 'Weather', 'Notes', 'Reminders'], map: {'Drag Notes back to original spot': 'origin', 'Move Notes to next page': 'page'}, ask: 'Drag Notes back to its first spot.'},
  {t: 'edit', apps: ['Calendar', 'Photos', 'Camera', 'Clock', 'Notes', 'Weather', 'Maps', 'Reminders']}
];
D[11] = [
  {t: 'phone', why: 'Control Center holds quick settings like brightness.'},
  {t: 'cc', sliders: [{label: 'Brightness', icon: 'sun', dec: 'Drag sun slider down', start: 80, preview: 'dim'}, {label: 'Volume', icon: 'speaker', dec: 'Drag speaker slider down', start: 60}], wide: ['Turn on Focus'], labels: {'Turn on Focus': 'Focus'}, ask: 'Drag the sun slider down.', why: 'The sun is brightness. The speaker is sound.'},
  {t: 'cc', sliders: [{label: 'Brightness', icon: 'sun', inc: 'Drag sun slider back up', start: 30, mark: 80, preview: 'dim'}, {label: 'Volume', icon: 'speaker', inc: 'Drag speaker slider up', start: 60}], ask: 'Drag the sun slider back up.'}
];
D[12] = [
  settings({group: 'VISION', why: 'Display & Text Size controls how words look.'}),
  settings({}),
  {t: 'slider', sliders: [{label: 'Text size', inc: 'Move text-size slider right', dec: 'Move text-size slider left', start: 35, preview: 'text'}], sample: 'Apps that support Dynamic Type will adjust to your preferred reading size.', ask: 'Drag the slider toward the big A.', why: 'Watch the sample text grow.'},
  {t: 'choice', sit: {kind: 'chat', items: [['Maya', 'See you at noon.']]}, ask: 'When is the meetup?'}
];
D[13] = [
  settings({group: 'VISION'}),
  settings({title: 'Display & Text Size', back: 'Accessibility', large: false, sample: 'Readable text', why: 'Bold makes letters heavier without making them bigger.'}),
  settings({title: 'Display & Text Size', back: 'Accessibility', large: false, sample: 'Readable text'})
];
D[14] = [
  {t: 'phone', labels: {'Open Weather preview': 'Weather'}, ask: 'Open Weather and watch how it appears.'},
  settings({group: 'VISION'}),
  settings({}),
  {t: 'phone', labels: {'Open Weather preview': 'Weather', 'Open Camera preview': 'Camera'}, ask: 'Open Weather again and compare.'}
];
D[15] = [
  settings({rows: ['Brightness', 'Text Size', 'Display Zoom', 'Auto-Lock'], why: 'Display Zoom enlarges buttons and icons too.'}),
  {t: 'picker', heading: 'Display Zoom', lead: 'Choose a view, then tap Done.', cols: [['Default', 'Larger Text']], colLabels: ['View'], start: ['Default'], confirm: 'Done', combos: {'Larger Text → Done → Use Zoomed': ['Larger Text'], 'Default → Done': ['Default']}, ask: 'Choose Larger Text, then tap Done.'},
  {t: 'picker', heading: 'Display Zoom', lead: 'Larger Text is in use.', cols: [['Default', 'Larger Text']], colLabels: ['View'], start: ['Larger Text'], confirm: 'Done', combos: {'Default → Done → Confirm': ['Default'], 'Larger Text → Done': ['Larger Text']}, ask: 'Choose Default, then tap Done.'}
];
D[16] = [
  settings({style: 'apps', title: 'Search', large: false, searchBox: 'Magnifier'}),
  {t: 'slider', tone: 'dark', nav: false, magnify: 'RETURN TO DESK B', sliders: [{label: 'Magnification', icon: 'minus', iconMax: 'plus', inc: 'Drag magnification slider right', dec: 'Drag magnification slider left', start: 15, preview: 'zoom'}], ask: 'Drag the zoom slider toward plus.'},
  {t: 'choice', sit: {kind: 'label', text: 'RETURN TO DESK B'}, ask: 'Which desk does the label say?'}
];
D[17] = [
  settings({group: 'PHYSICAL AND MOTOR'}),
  settings({rows: ['AssistiveTouch → On', 'Touch Accommodations', 'Back Tap']}),
  {t: 'phone', bg: 'app', app: 'Settings', heading: 'Touch', float: 'Tap floating AssistiveTouch button', ask: 'Tap the floating AssistiveTouch button.'},
  {t: 'sheet', style: 'assist', base: 'Settings', icons: {Home: 'home', Device: 'phone', Gestures: 'hand', Notifications: 'bell'}}
];
D[18] = [
  {t: 'phone', vo: 'Photos', ask: 'Swipe right to move from Photos to Camera.', why: 'With VoiceOver, swiping moves the focus box.'},
  {t: 'phone', vo: 'Camera', ask: 'Double-tap to open the selected item.'}
];
D[19] = [
  settings({group: 'HEARING'}),
  settings({rows: ['Turn on Closed Captions + SDH', 'Style']}),
  {t: 'choice', sit: {kind: 'caption', text: 'The workshop starts at ten.'}, ask: 'When does the workshop begin?'}
];
D[20] = [
  settings({}),
  {t: 'slider', sliders: [{title: 'RINGTONE AND ALERTS', label: 'Ringtone and Alerts volume', icon: 'speaker', inc: 'Drag Ringtone and Alerts right', start: 25}], rows: ['Turn on Change with Buttons', 'Choose a different ringtone'], ask: 'Drag Ringtone and Alerts to the right.', why: 'This changes calls and alerts, not music.'}
];
D[21] = [
  people(['Maya Patel', {label: 'Noor Bell', static: true}, {label: 'Sam Rivera', static: true}], {top: ['Add (+)'], search: 'Search', backAct: 'Lists'}),
  settings({style: 'plain', title: 'New Contact', large: false, head: 'person:New Contact', ask: 'Type Mina Park, then tap Add Phone.'}),
  settings({style: 'plain', title: 'New Contact', large: false, head: 'person:Mina Park', ask: 'Type 202-555-0147, then tap Done.'})
];
D[22] = [
  people([{label: 'Maya Patel', sub: 'mobile', static: true}, {label: 'Noor Bell', sub: 'mobile', static: true}], {title: 'Favorites', tabs: ['Calls', 'Contacts', 'Keypad'], ...calls, tab: 'Favorites', search: 'Search'}),
  people([], {title: 'Calls', recents: [{call: 'Call Ivy Chen · Missed', info: 'Ivy Chen · Missed · Details'}, {call: 'Call Noor Bell · Outgoing'}, {call: 'Call Casey Lin · Missed'}], ...calls, tab: 'Calls', why: 'Missed calls show in red.'})
];
D[23] = [
  {t: 'call', mode: 'incoming', name: 'Mina Park'},
  {t: 'call', name: 'Mina Park'}
];
D[24] = [
  {t: 'call', name: 'Ivy Chen'},
  {t: 'sheet', base: 'On call · Ivy Chen', title: 'Audio output', icons: {Speaker: 'speaker', iPhone: 'phone', 'Practice Headphones': 'headphones'}},
  {t: 'call', name: 'Ivy Chen', on: ['Audio'], status: 'Speaker · 01:05'},
  {t: 'sheet', base: 'On call · Ivy Chen', title: 'Audio output', checked: 'Speaker', icons: {Speaker: 'speaker', iPhone: 'phone', 'Practice Headphones': 'headphones'}}
];
D[25] = [
  {t: 'call', name: 'Noor Bell'},
  {t: 'call', name: 'Noor Bell', grid: ['Unmute', 'Keypad', 'Audio', 'Add Call', 'FaceTime', 'Contacts'], on: ['Unmute'], status: 'Muted · 02:20'}
];
D[26] = [
  {t: 'call', name: 'Practice Clinic', say: 'For hours, press 1. For appointments, press 2. For billing, press 3.', ask: 'Open the keypad so you can press a number.'},
  {t: 'keypad', name: 'Practice Clinic', say: 'For appointments, press 2.', ask: 'Press 2 for appointments.'}
];
D[27] = [
  people([{label: 'Practice Clinic', sub: 'Voicemail · Today', static: true}, {label: 'Ivy Chen', sub: 'Missed · Yesterday', static: true}], {title: 'Calls', top: ['Filter'], tabs: ['Contacts', 'Keypad'], ...calls, tab: 'Calls', search: 'Search'}),
  {t: 'sheet', style: 'menu', base: 'Calls', title: 'Show', icons: {Voicemails: 'voicemail', 'All Calls': 'phone', Missed: 'phone', 'Unknown Callers': 'person'}},
  settings({style: 'voicemail', title: 'Voicemails', top: ['Greeting']}),
  {t: 'choice', sit: {kind: 'voicemail', from: 'Practice Clinic', sub: 'Voicemail · Today, 9:18 AM', text: 'Please call us back tomorrow after 2:30 PM.'}, ask: 'When should you call back?'}
];
D[28] = [
  people([{label: 'Maya Patel', sub: 'mobile', static: true}], {title: 'Favorites', top: ['Edit → Edit Favorites → Add (+)'], labels: {'Edit → Edit Favorites → Add (+)': 'Add a favorite'}, tabs: ['Keypad'], ...calls, tab: 'Favorites', rows: ['Call a favorite', {label: 'Maya Patel', sub: 'mobile', static: true}]}),
  people(null, {title: 'Contacts', large: false}),
  {t: 'sheet', head: 'person:Maya Patel', title: 'Add to Favorites', icons: {'Call · mobile': 'phone', 'Message · mobile': 'bubble', 'Video · FaceTime': 'video', 'Mail · work': 'mail'}}
];
D[29] = [
  people(['Practice Clinic', 'Mina Park'], {title: 'Calls', recents: [{call: 'Call Repeat Spam', info: 'Repeat Spam · Details'}], ...calls, tab: 'Calls'}),
  settings({style: 'plain', title: '', large: false, head: 'person:Repeat Spam', rows: ['Share Contact', 'Add to Favorites', 'Block Caller']}),
  {t: 'sheet', title: 'You will not get calls, messages or FaceTime from this number.'},
  people(null, {title: 'Blocked Contacts', large: false, ask: 'Tap the line that shows Repeat Spam is blocked.'})
];
D[30] = [
  people(['New FaceTime', 'Create Link', 'Recent · Ivy Chen', 'Missed Calls'], {title: 'FaceTime', labels: {'Recent · Ivy Chen': 'Ivy Chen · FaceTime Video'}}),
  people(null, {title: 'New FaceTime', large: false, searchBox: 'To: Noor'}),
  {t: 'call', mode: 'facetime', name: 'Noor Bell', status: 'FaceTime · 00:45'},
  {t: 'call', mode: 'facetime', name: 'Noor Bell', grid: ['Mute', 'Camera On', 'Effects', 'Share Screen'], status: 'Your camera is off', cameraOff: true}
];
D[31] = [
  people([{label: 'Maya Patel', sub: 'See you Saturday!', static: true}, {label: 'Family Chat', sub: 'Photos from the trip', static: true}], {title: 'Messages', top: ['Compose'], search: 'Search', backAct: 'Filters'}),
  people(null, {title: 'New Message', large: false, searchBox: 'To: Sam', why: 'Check the last name before you pick.'}),
  {t: 'chat', title: 'Sam Rivera', to: 'Sam Rivera', ask: 'Type “See you at the library”, then tap Send.'}
];
D[32] = [
  {t: 'chat', title: 'Mina Park', to: 'Mina Park', ask: 'Tap the microphone to dictate.'},
  {t: 'chat', title: 'Mina Park', to: 'Mina Park', dictation: 'Meet at the café at five.', ask: 'Stop dictation so you can check the words.'},
  {t: 'chat', title: 'Mina Park', to: 'Mina Park', draft: 'Meet at the café at five.', ask: 'Change it to “Meet at the library at four.”, then send.', why: 'Always read dictated text before sending.'}
];
D[33] = [
  people([{label: 'Maya Patel', sub: 'See you Saturday!', static: true}, {label: 'Family Chat', sub: 'Photos from the trip', static: true}, 'Photo Club'], {title: 'Messages', top: ['Compose']}),
  {t: 'chat', title: 'Photo Club', thread: [['Casey', 'Photo: the new garden beds', 'Hold Casey’s photo'], ['Ivy', 'We moved to 3:00.', 'Hold Ivy’s time update'], ['Maya', 'Can someone bring tape?', 'Hold Maya’s tape question']], ask: 'Touch and hold Maya’s question about tape.'},
  {t: 'sheet', style: 'menu', base: 'bubble:Can someone bring tape?', icons: {Reply: 'undo', Copy: 'tabs', More: 'dots', React: 'heart'}},
  {t: 'chat', title: 'Photo Club', thread: [['Maya', 'Can someone bring tape?']], replyTo: 'Maya', ask: 'Type “I can bring tape”, then send.'}
];
D[34] = [
  people([{label: 'Ivy Chen', static: true}, 'Hold Family Chat', 'Hold Photo Club', 'Open Ivy Chen'], {title: 'Messages', top: ['Compose'], labels: {'Open Ivy Chen': 'Ivy Chen'}, ask: 'Touch and hold Family Chat.'}),
  {t: 'sheet', style: 'menu', base: 'bubble:Family Chat', icons: {Pin: 'star', 'Hide Alerts': 'bellOff', 'Mark as Unread': 'bubble', Delete: 'trash'}}
];
D[35] = [
  people(null, {title: 'Messages', top: ['Compose'], ask: 'Open the info for Neighborhood Updates.'}),
  settings({style: 'plain', title: 'Neighborhood Updates', large: false, head: 'person:Neighborhood Updates', why: 'Hide Alerts quiets one conversation only.'}),
  people(null, {title: 'Messages', ask: 'Tap the sign that shows the group is quiet.'})
];
D[36] = [
  people([{label: 'Photo Club', sub: 'Updated library plan', static: true}, {label: 'Family Chat', sub: 'Books due Friday', static: true}], {title: 'Messages', search: 'Search', top: ['Compose'], backAct: 'Filters'}),
  people(null, {title: 'Search', large: false, ask: 'Type library, then open the updated plan.'}),
  {t: 'choice', sit: {kind: 'chat', items: [['Maya', 'Old plan: Friday, June 12.'], ['Maya', 'New plan: Saturday, June 13 at 2 PM.']]}, ask: 'What is the new date?'}
];
const inbox = [['Workshop Organizer', 'June Workshop', 'Details for Saturday morning…'], ['Photo Club', 'Newsletter', 'This month in the garden…'], ['Mina Park', 'Photo question', 'Which lens did you use?']];
D[37] = [
  {t: 'mail', heading: 'Inbox', rows: inbox, search: 'Search', backAct: 'Mailboxes'},
  people(null, {title: 'New Message', large: false, ask: 'Type workshop@example.com, then pick it.'}),
  {t: 'mail', mode: 'compose', fields: {To: 'workshop@example.com'}, entryAt: 'Subject', primary: 'Continue to Message Body', ask: 'Type Workshop RSVP as the subject.'},
  {t: 'mail', mode: 'compose', fields: {To: 'workshop@example.com', Subject: 'Workshop RSVP'}, entryAt: 'Body', tools: ['Attach File', 'Save Draft'], ask: 'Type “I can attend.”, check, then send.'}
];
D[38] = [
  {t: 'mail', heading: 'Inbox', rows: [['Workshop Organizer', 'June Workshop', 'Details for Saturday…', 'Workshop Organizer · June Workshop'], ['Photo Club', 'Newsletter', 'This month…', 'Photo Club · Newsletter'], ['Mina Park', 'Photo Question', 'Which lens…', 'Mina Park · Photo Question'], ['Workshops Team', 'Flyer Draft', 'Please review…', 'Workshops Team · Flyer Draft']]},
  {t: 'mail', mode: 'read', subject: 'June Workshop', from: 'Workshop Organizer', body: 'Hello all, the June workshop starts at 10 AM on Saturday. Reply to let me know if you can come.', tools: ['Archive', 'Flag', 'Reply Arrow', 'Mark as Unread']},
  {t: 'sheet', title: '', icons: {Reply: 'undo', Forward: 'next', 'Reply All': 'undo', Print: 'doc'}},
  settings({style: 'plain', title: 'Check who gets the reply', large: false, ask: 'Tap the To line that sends only to the organizer.'})
];
D[39] = [
  {t: 'mail', mode: 'compose', heading: 'Workshop Flyer', fields: {To: 'photoclub@example.com', Subject: 'Workshop flyer'}, body: 'Here is the final flyer.', tools: ['Photo Library', 'Attach File', 'Scan Document']},
  settings({style: 'files', title: 'Browse', large: false}),
  settings({style: 'files', title: 'Workshops', large: false, why: 'Check the end of the name: final, and .pdf.'}),
  {t: 'choice', sit: {kind: 'list', title: 'Workshop Flyer · Attachments', items: [['Workshop-Flyer-Final.pdf', 'PDF · 240 KB']]}, ask: 'Which file is attached?'}
];
D[40] = [
  {t: 'mail', heading: 'Inbox', rows: inbox, search: 'Search', backAct: 'Mailboxes'},
  settings({title: 'Mailboxes', rows: ['Inbox', 'Drafts', 'Sent', 'Trash']}),
  settings({style: 'plain', title: 'Drafts'}),
  {t: 'mail', mode: 'compose', heading: 'Volunteer shift', fields: {Subject: 'Volunteer shift'}, entryAt: 'To', body: 'I can help on Saturday morning.', ask: 'Type shifts@example.com in To, then send.'}
];
D[41] = [
  {t: 'camera', mode: 'Video', scene: 'plant'},
  {t: 'camera', scene: 'plant', top: ['Turn on flash'], spots: [['Tap the printed label', 33, 64, 34, 20], ['Tap the leaves', 38, 12, 28, 34], ['Tap the background', 4, 4, 24, 40]], ask: 'Tap the label to focus on it.'},
  {t: 'camera', scene: 'plant', focus: [36, 64], strip: ['Change Zoom'], labels: {'Change Zoom': '1×'}}
];
D[42] = [
  {t: 'camera', scene: 'plant', strip: ['Zoom in', 'Turn on Live Photo'], labels: {'Zoom in': '2×', 'Turn on Live Photo': 'Live'}},
  {t: 'camera', scene: 'selfie', strip: ['Open timer'], labels: {'Open timer': 'Timer'}},
  {t: 'camera', scene: 'selfie', last: 'selfie'}
];
D[43] = [
  {t: 'camera', scene: 'garden'},
  {t: 'camera', mode: 'Video', scene: 'garden', strip: ['Change Zoom'], labels: {'Change Zoom': '1×'}},
  {t: 'camera', mode: 'Video', scene: 'garden', recording: '00:05'},
  {t: 'camera', scene: 'garden', last: 'garden'}
];
D[44] = [
  {t: 'camera', scene: 'group', top: ['Camera Controls'], spots: [['Tap the group to focus', 15, 30, 70, 55]], why: 'The timer lives in the extra camera controls.'},
  {t: 'camera', scene: 'group', strip: ['Flash', 'Live Photo', 'Timer', 'Aspect']},
  {t: 'camera', scene: 'group', strip: ['Off', '3 seconds', '5 seconds', '10 seconds'], on: ['Off']},
  {t: 'camera', scene: 'group', timer: '10s', strip: ['Turn off Timer']}
];
D[45] = [
  {t: 'photos', mode: 'viewer', photo: 'garden', heading: 'Garden', top: ['Edit'], tools: ['Share', 'Favorite', 'Info', 'Delete']},
  {t: 'photos', mode: 'edit', photo: 'garden', heading: 'Edit', tools: ['Auto Enhance', 'Adjust', 'Filters', 'Crop']},
  {t: 'crop', photo: 'garden', inc: 'Drag crop corners inward', dec: 'Make the frame larger', ask: 'Drag the corner handle inward.', soft: 'That makes the frame bigger. Drag it inward.'},
  {t: 'photos', mode: 'edit', photo: 'garden', cropped: true, heading: 'Crop', left: ['Cancel'], top: ['Done'], tools: ['Reset', 'Share']}
];
D[46] = [
  {t: 'photos', mode: 'viewer', photo: 'lake', tilt: true, heading: 'Lake', top: ['Edit'], tools: ['Info', 'Play Slideshow', 'Hide']},
  {t: 'photos', mode: 'edit', photo: 'lake', tilt: true, heading: 'Edit', tools: ['Adjust Light', 'Filters', 'Crop', 'Markup']},
  {t: 'crop', mode: 'straighten', photo: 'lake', inc: 'Adjust Straighten until level', ask: 'Drag the straighten slider until the lake is level.', soft: 'That tilts it more. Drag the other way.'},
  {t: 'photos', mode: 'edit', photo: 'lake', heading: 'Edit', left: ['Cancel'], top: ['Done'], tools: ['Revert', 'Reset']}
];
D[47] = [
  {t: 'photos', heading: 'Library', items: ['Garden', 'Lake', 'Sunflower', 'Seedlings'], tabs: ['Library', 'Collections'], tab: 'Library', search: 'Search', rows: ['Recently Deleted']},
  {t: 'sheet', style: 'menu', base: 'Albums', icons: {'New Album': 'photo', 'New Shared Album': 'person', 'New Folder': 'folder', 'View Favorites': 'heart'}},
  {t: 'sheet', style: 'alert', title: 'New Album', msg: 'Enter a name for this album.', ask: 'Type Garden Club, then continue.'},
  {t: 'photos', mode: 'select', heading: 'Add to “Garden Club”', items: ['Seedlings', 'Raised Bed', 'Lake', 'Garden', 'Sunflower', 'Park'], confirm: 'Create', combos: {'Select Seedlings + Raised Bed, then Create': ['Seedlings', 'Raised Bed'], 'Add Seedlings + Lake': ['Seedlings', 'Lake'], 'Add only Raised Bed': ['Raised Bed']}, ask: 'Select Seedlings and Raised Bed, then tap Create.'}
];
D[48] = [
  {t: 'photos', heading: 'Library', items: ['Lake', 'Garden', 'Park', 'Sunflower'], search: 'Search', rows: ['Favorites', 'Recently Deleted', 'Shared Albums']},
  settings({style: 'menu', title: 'Search Photos', large: false, primary: 'Search for the date', ask: 'Type November 14, then search.'}),
  {t: 'photos', heading: 'November 14', items: [{name: 'Lake', a: 'Lake · November 14', badge: 'Nov 14'}, {name: 'Garden', a: 'Garden · November 14', badge: 'Nov 14'}, {name: 'Lake', a: 'Lake · November 21', badge: 'Nov 21'}, {name: 'Park', a: 'Park · November 13', badge: 'Nov 13'}]}
];
D[49] = [
  settings({title: 'Collections', rows: ['Recently Deleted', 'Hidden', 'Favorites', 'Screenshots']}),
  {t: 'photos', heading: 'Recently Deleted', items: [{name: 'Sunflower', a: 'View Album, then open Sunflower', label: 'Sunflower', badge: '29 days'}, {name: 'Picnic', a: 'Choose Picnic instead', label: 'Picnic', badge: '12 days'}], top: ['Select all deleted photos'], labels: {'Select all deleted photos': 'Select All'}},
  {t: 'photos', mode: 'viewer', photo: 'sunflower', heading: 'Sunflower', tools: ['Delete Permanently', 'Recover']},
  {t: 'sheet', base: 'photo:sunflower', title: 'This photo will go back to your library.'}
];
D[50] = [
  {t: 'phone', bg: 'app', app: 'Calendar', heading: 'Workshop details', lines: ['Saturday · 10:00 AM', 'Cedar Grove Library, Room B'], combo: {'Press Side + Volume Up together': ['side', 'up'], 'Press Side + Volume Down together': ['side', 'down'], 'Hold Side Button only': ['side-hold']}, ask: 'Press the side button and volume up together.', why: 'A screenshot saves a picture of the screen.'},
  {t: 'sheet', base: 'photo:screenshot', title: ''},
  settings({title: 'Collections', rows: ['Screenshots', 'Live Photos', 'Videos', 'Recently Deleted']}),
  {t: 'photos', heading: 'Screenshots', items: [{name: 'Workshop details', a: 'Workshop details · just now', art: 'details', badge: 'just now'}, {name: 'Old route', a: 'Old route · yesterday', art: 'page', badge: 'yesterday'}, {name: 'Garden photo', a: 'Garden photo · last week', art: 'garden', badge: 'last week'}, {name: 'Screen recording', a: 'Screen recording · yesterday', art: 'page', badge: 'yesterday'}]}
];
})();
