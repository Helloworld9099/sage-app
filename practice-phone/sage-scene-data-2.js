/* SAGE scene map, lessons 51–100. Same format as sage-scene-data.js. */
(() => {
'use strict';
const D = window.SageSceneData = window.SageSceneData || {};
const settings = (extra = {}) => ({t: 'list', ...extra});
const people = (rows, extra = {}) => ({t: 'list', style: 'people', rows, ...extra});
const alarms = [['6:30 AM', 'Weekdays', true], ['8:00 AM', 'Weekends', false]];
const safari = (extra = {}) => ({t: 'browser', ...extra});
const sms = (from, text, extra = {}) => ({kind: 'sms', from, text, ...extra});
const fileIcons = {'New Folder': 'folder', 'Sort by Name': 'list', 'Sort by Date': 'list', 'Scan Documents': 'scan', Select: 'check', Rename: 'pencil', Duplicate: 'tabs', Share: 'share'};

D[51] = [
  {t: 'clock', mode: 'alarms', alarms, tab: 'Alarm', big: 'Alarms', why: 'A timer counts down. An alarm rings at a time of day.'},
  {t: 'picker', heading: 'Timers', back: '', cols: [['0 hours'], ['0 min', '5 min', '50 min'], ['0 sec', '5 sec']], colLabels: ['Hours', 'Minutes', 'Seconds'], start: ['0 hours', '0 min', '0 sec'], confirm: 'Start', combos: {'Set 5 minutes, then Start': ['0 hours', '5 min', '0 sec'], 'Set 5 seconds, then Start': ['0 hours', '0 min', '5 sec'], 'Set 50 minutes, then Start': ['0 hours', '50 min', '0 sec']}, ask: 'Set 5 minutes, then tap Start.'},
  {t: 'clock', mode: 'timer', time: '3:42', left: ['Cancel Timer'], right: ['Pause'], tab: 'Timers', why: 'Cancel removes the timer. Pause only stops it.'}
];
D[52] = [
  {t: 'clock', mode: 'alarms', alarms: [['6:30 AM', 'Weekdays', true, null, 'Edit existing alarm']], top: ['Add Alarm'], tab: 'Alarm', big: 'Alarms'},
  {t: 'picker', heading: 'Add Alarm', back: 'Cancel', cols: [['6', '7'], ['00', '15'], ['AM', 'PM']], colLabels: ['Hour', 'Minute', 'AM or PM'], start: ['6', '15', 'PM'], confirm: 'Set', combos: {'Set 7:00 AM': ['7', '00', 'AM'], 'Set 7:00 PM': ['7', '00', 'PM'], 'Set 7:15 AM': ['7', '15', 'AM'], 'Set 6:00 AM': ['6', '00', 'AM']}, ask: 'Set the wheels to 7:00 AM, then tap Set.'},
  {t: 'multi', chips: true, heading: 'Repeat', back: 'Back', lead: 'Repeat this alarm every:', items: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], full: {Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday'}, confirm: 'Done',
    combos: {'Monday through Friday': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], 'Monday through Sunday': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], 'Saturday and Sunday': ['Sat', 'Sun'], 'Never repeat': []}, ask: 'Choose Monday to Friday, then tap Done.'},
  settings({style: 'plain', title: 'Add Alarm', large: false, top: ['Save Alarm'], labels: {'Save Alarm': 'Save'}, rows: [{label: 'Time', value: '7:00 AM', static: true, lead: false}, {label: 'Repeat', value: 'Weekdays', static: true, lead: false}, 'Change to Every Day', 'Add Another Alarm']})
];
D[53] = [
  {t: 'clock', mode: 'alarms', big: 'Alarms', alarms: [['6:30 AM', 'Weekdays', true, null, '6:30 AM · Weekdays'], ['6:45 AM', 'Never repeat', true, null, '6:45 AM · Never repeat'], ['7:00 AM', 'Daily', true, null, '7:00 AM · Daily'], ['8:00 AM', 'Weekends', false, null, '8:00 AM · Weekends']], ask: 'Tap the one-time alarm you don’t need tomorrow.'},
  {t: 'clock', mode: 'alarms', big: 'Alarms', alarms: [['6:30 AM', 'Weekdays', true, 'Turn off Weekdays'], ['6:45 AM', 'Never repeat', true, 'Turn off 6:45 AM']], ask: 'Turn off the 6:45 AM switch.', why: 'Turning it off keeps it for later. Deleting removes it.'},
  {t: 'choice', sit: {kind: 'list', title: 'Alarms', items: [['6:30 AM', 'Weekdays', true], ['6:45 AM', 'Never repeat', false]]}, ask: 'Which describes your alarms now?'}
];
D[54] = [
  {t: 'clock', mode: 'alarms', alarms, tab: 'Alarm', big: 'Alarms'},
  settings({style: 'plain', tone: 'dark', title: 'World Clock', top: ['Add City'], rows: [{label: 'Cupertino', value: '9:41 AM', static: true}, {label: 'London', value: '5:41 PM', static: true}]}),
  settings({style: 'plain', title: 'Choose a City', large: false, ask: 'Type Tokyo, then pick Tokyo, Japan.'})
];
D[55] = [
  {t: 'clock', mode: 'stopwatch', heading: '', left: ['Lap'], right: ['Start'], tab: 'Stopwatch'},
  {t: 'clock', mode: 'stopwatch', time: '00:31.42', left: ['Lap'], right: ['Stop'], tab: 'Stopwatch'},
  {t: 'clock', mode: 'stopwatch', time: '01:04.10', left: ['Lap'], right: ['Stop'], laps: [['Lap 1', '00:31.42']], tab: 'Stopwatch'},
  {t: 'clock', mode: 'stopwatch', time: '01:36.88', left: ['Lap then Stop'], right: ['Stop, then Reset'], laps: [['Lap 2', '00:32.68'], ['Lap 1', '00:31.42']], tab: 'Stopwatch'}
];
D[56] = [
  {t: 'calendar', top: ['Add Event']},
  settings({style: 'plain', title: 'New Event', large: false, primary: 'Continue to Date and Time', ask: 'Type Library workshop as the title.'}),
  {t: 'picker', heading: 'Starts', cols: [['November 24', 'November 25'], ['10:00 AM', '10:00 PM', 'All Day']], colLabels: ['Day', 'Time'], start: ['November 25', '10:00 PM'], confirm: 'Done', combos: {'November 24 · 10:00 AM': ['November 24', '10:00 AM'], 'November 24 · 10:00 PM': ['November 24', '10:00 PM'], 'November 25 · 10:00 AM': ['November 25', '10:00 AM'], 'November 24 · All Day': ['November 24', 'All Day']}, ask: 'Set November 24 at 10:00 AM.'},
  settings({style: 'plain', title: 'New Event', large: false, primary: 'Add Event with Location', ask: 'Type 15 Practice Lane, then add the event.'})
];
D[57] = [
  settings({style: 'plain', title: 'Tuesday, November 24', large: false, top: ['Add an Event']}),
  settings({style: 'plain', title: 'Library workshop', large: false, rows: [{label: 'Tuesday, Nov 24', value: '10:00 AM', static: true}, {label: '15 Practice Lane', static: true}, 'Share Event', 'Duplicate', 'Delete Event']}),
  {t: 'picker', heading: 'Edit Event', cols: [['November 24', 'November 25'], ['10:00 AM', '11:30 AM', '11:30 PM']], colLabels: ['Day', 'Time'], start: ['November 24', '10:00 AM'], confirm: 'Done', combos: {'November 24 · 11:30 AM': ['November 24', '11:30 AM'], 'November 25 · 11:30 AM': ['November 25', '11:30 AM'], 'November 24 · 11:30 PM': ['November 24', '11:30 PM'], 'November 24 · 10:00 AM': ['November 24', '10:00 AM']}, ask: 'Change only the time to 11:30 AM.'},
  settings({style: 'plain', title: 'Library workshop', large: false, top: ['Done — Save Changes'], labels: {'Done — Save Changes': 'Done'}, rows: [{label: 'Tuesday, Nov 24', value: '11:30 AM', static: true}, 'Save a Copy', 'Add New Event', 'Cancel Changes']})
];
D[58] = [
  settings({title: 'My Lists', rows: ['New Reminder', 'Add List', 'Completed', 'Flagged']}),
  settings({style: 'plain', title: 'New Reminder', large: false, rows: ['Open Date and Time', 'Set Location', 'Add Photo'], labels: {'Open Date and Time': 'Date & Time'}, ask: 'Type Return library books, then open Date & Time.'}),
  {t: 'picker', heading: 'Date & Time', cols: [['Today', 'Tomorrow', 'Next Week'], ['9:00 AM', '9:00 PM']], colLabels: ['Day', 'Time'], start: ['Today', '9:00 PM'], confirm: 'Done', combos: {'Tomorrow · 9:00 AM': ['Tomorrow', '9:00 AM'], 'Today · 9:00 AM': ['Today', '9:00 AM'], 'Tomorrow · 9:00 PM': ['Tomorrow', '9:00 PM'], 'Next Week · 9:00 AM': ['Next Week', '9:00 AM']}, ask: 'Set tomorrow at 9:00 AM.'},
  settings({style: 'plain', title: 'Details', large: false, rows: [{label: 'Return library books', static: true}, {label: 'Tomorrow', value: '9:00 AM', static: true}, 'Change to No Date', 'Add a second reminder']})
];
D[59] = [
  settings({title: 'My Lists', rows: ['Today', 'Flagged', 'Completed', 'Groceries']}),
  {t: 'checklist', heading: 'Groceries', items: ['Apples', 'Oats', 'Milk', 'Rice'], ask: 'Tick Apples — you bought them.'},
  {t: 'checklist', heading: 'Groceries', items: ['Apples', 'Oats', 'Milk', 'Rice'], checked: ['Apples'], ask: 'Tick Oats too.'},
  {t: 'choice', sit: {kind: 'checks', title: 'Groceries', items: [['Apples', true], ['Oats', true], ['Milk', false], ['Rice', false]]}, ask: 'Which items are still unchecked?'}
];
D[60] = [
  {t: 'choice', sit: {kind: 'note', icon: 'mic', text: 'Practice assistant — it can’t hear you. Pick what you would say.'}, ask: 'Which request makes the right reminder?'},
  {t: 'choice', sit: {kind: 'list', title: 'New reminder', items: [['Water the seedlings', ''], ['Today', '8:00 AM']]}, ask: 'You said tomorrow. What needs fixing?'},
  settings({style: 'plain', title: 'Details', large: false, top: ['Done · Save the Change'], labels: {'Done · Save the Change': 'Done'}, rows: [{label: 'Water the seedlings', static: true}, {label: 'Tomorrow', value: '8:00 AM', static: true}, 'Switch it to Today', 'Add a duplicate', 'Cancel Reminder']})
];
D[61] = [
  {t: 'map', primary: 'Search Maps', ask: 'Type Library, then search.'},
  {t: 'map', search: 'Library', pin: [40, 45]},
  {t: 'choice', sit: {kind: 'place', title: 'Cedar Park Library', text: '14 Birch Lane · Open until 6 PM'}, ask: 'What address goes in your reminder?'}
];
D[62] = [
  {t: 'map', place: 'Cedar Park Library', sub: '14 Birch Lane · Library'},
  {t: 'map', place: 'To Cedar Park Library', sub: 'From your practice location', route: true, ask: 'Tap Walk to see the walking route.'}
];
D[63] = [
  {t: 'map', place: 'Walk · 16 min', sub: 'To Cedar Park Library', route: true},
  {t: 'map', nav: 'In 200 ft, turn right onto Birch Lane', route: true},
  {t: 'map', nav: 'Arriving at Cedar Park Library', route: true}
];
D[64] = [
  {t: 'map', place: 'Cedar Park Library', sub: '14 Birch Lane · Library', why: 'Saved places are easy to find again.'},
  {t: 'map', search: 'Search Maps'},
  {t: 'map', place: 'Library', sub: 'Your saved places'}
];
D[65] = [
  safari({heading: 'Community Events', url: 'library.example', lines: ['This month at the library', 'Workshops for all ages.'], link: 'Workshop Schedule', ask: 'Touch and hold the Workshop Schedule link.', why: 'Holding a link shows where it goes without opening it.'}),
  {t: 'choice', sit: {kind: 'web', url: 'schedule-check.invalid', title: 'Link preview', text: 'This doesn’t match the library’s site, library.example.'}, ask: 'What do you do?'}
];
D[66] = [
  safari({heading: 'Workshop details', url: 'library.example/workshop', lines: ['Saturday, 10:00 AM', 'Room B · Free'], tools: ['Back', 'Forward', 'Share', 'Bookmarks', 'Tabs']}),
  safari({heading: 'Library Events', url: 'library.example/events', lines: ['Upcoming events', 'Craft afternoon · Workshop'], tools: ['Back', 'Forward', 'Share', 'Bookmarks', 'Tabs']})
];
D[67] = [
  safari({heading: 'Library Events', url: 'library.example/events', tools: ['Back', 'Forward', 'Share', 'Reader', 'Tabs']}),
  safari({tabs: [{title: 'Library Events', close: 'Close Library Events', art: 'page'}], tools: ['New Tab (+)', 'Done']}),
  safari({tabs: [{title: 'Library Events', open: 'Library Events tab', art: 'page'}, {title: 'Start Page', open: 'Start Page tab', art: 'garden'}], tools: ['New Tab (+)', 'Done']})
];
D[68] = [
  safari({heading: 'Growing herbs in small spaces', url: 'garden.example', lines: ['Herbs need sun and light watering.', '', ''], tools: ['Back', 'Page Menu', 'Share', 'Bookmarks', 'Tabs']}),
  {t: 'sheet', style: 'menu', base: 'Growing herbs in small spaces', icons: {'Show Reader': 'doc', 'Find on Page': 'search', 'Request Desktop Website': 'globe'}},
  {t: 'sheet', style: 'menu', base: 'Reader', icons: {'Increase Text Size': 'textsize', 'Decrease Text Size': 'textsize', 'Hide Reader': 'close'}, labels: {'Increase Text Size': 'Larger text (big A)', 'Decrease Text Size': 'Smaller text (small A)'}}
];
D[69] = [
  {t: 'camera', scene: 'flyer', spots: [['Center QR Code in Frame', 60, 18, 30, 40]], ask: 'Tap the QR code to bring it into view.'},
  {t: 'choice', sit: {kind: 'banner', title: 'account-check.invalid', text: 'Sign in to continue'}, ask: 'You expected a library schedule. What do you do?'}
];
D[70] = [
  safari({heading: 'Library Events', url: 'library.example/events', tools: ['Back', 'Forward', 'Open Page Menu', 'Bookmarks', 'Tabs']}),
  {t: 'sheet', style: 'menu', base: 'Library Events', icons: {'Add Bookmark': 'bookmark', 'Send in Messages': 'bubble', 'Copy Link': 'link'}},
  settings({style: 'plain', title: 'Add Bookmark', large: false, rows: [{label: 'Library Events', static: true}, {label: 'library.example/events', static: true}, 'Change Folder']}),
  settings({style: 'plain', title: 'Bookmarks', rows: ['Library Events', 'History', 'Recently Closed Tabs']})
];
D[71] = [
  {t: 'choice', sit: sms('+1 (555) 010-2299', 'Your package is on hold. Update your address:', {link: 'parcel-help.invalid'}), ask: 'You are expecting a delivery. What do you do with this text?'},
  {t: 'choice', sit: {kind: 'apps', apps: ['Known Store', 'Messages', 'Mail', 'Safari'], text: 'Check somewhere you already trust.'}, ask: 'Where can you check the delivery safely?'}
];
D[72] = [
  {t: 'choice', sit: sms('Unknown number', 'It’s me. New phone. Please send money right now.'), ask: 'What should you do first?'},
  {t: 'choice', sit: {kind: 'list', title: 'Contacts', items: [['Your relative', 'mobile · saved number']]}, ask: 'How can you check it was really them?'}
];
D[73] = [
  {t: 'choice', sit: sms('Bank Alert', 'Your account is locked. Tap below to call us now.', {button: 'Call us back'}), ask: 'What do you do with the button?'},
  {t: 'choice', sit: {kind: 'note', icon: 'card', text: 'You still want to check your account.'}, ask: 'Which number should you use?'}
];
D[74] = [
  {t: 'choice', sit: {kind: 'call', from: 'Caller: “Support”', text: 'Read me the code to stop the login.', code: '482 913'}, ask: 'What do you do?'},
  {t: 'choice', sit: {kind: 'note', icon: 'lock', text: 'You did not ask to sign in.'}, ask: 'How do you check for odd account activity?'}
];
D[75] = [
  safari({heading: 'WARNING! Your iPhone is infected', url: 'secure-alert.invalid', alarm: true, lines: ['Call support now or lose your data.'], buttons: ['Call the Number on the Page', 'Install the Offered Tool'], tools: ['Back', 'Forward', 'Share', 'Bookmarks', 'Open Safari Tab Overview'], ask: 'Don’t touch the page. Open the tab overview.', why: 'Real warnings never ask you to call a number on a web page.'}),
  safari({tabs: [{title: 'WARNING! Your iPhone is…', open: 'Open Warning Tab', close: 'Close Warning Tab', art: 'page'}], tools: ['New Tab (+)', 'Done'], ask: 'Close the warning tab with its X.'})
];
D[76] = [
  {t: 'sheet', style: 'alert', base: 'Sample app', title: '“Sample app” would like to access your photos', msg: 'Limit Access lets you choose which photos it can see.'},
  {t: 'photos', heading: 'Choose photos', items: [{name: 'Workshop', a: 'Select Workshop Photo Only', label: 'Workshop'}, 'Garden', 'Lake', 'Sunflower'], top: ['Select All Photos'], left: ['Cancel Selection'], labels: {'Select All Photos': 'Select All', 'Cancel Selection': 'Cancel'}, ask: 'Tap only the workshop photo.'},
  {t: 'photos', heading: '1 selected', items: [{name: 'Workshop', sel: true}, 'Garden', 'Lake', 'Sunflower'], top: ['Done · 1 Selected'], labels: {'Done · 1 Selected': 'Done'}}
];
D[77] = [
  {t: 'map', style: 'plain', search: 'Enter a New Destination', ask: 'Which button starts directions from where you are?'},
  {t: 'sheet', style: 'alert', base: 'Maps', title: 'Allow “Maps” to use your location?', msg: 'Your location is used for directions.'}
];
D[78] = [
  {t: 'sheet', style: 'alert', base: 'Recipe Box', title: '“Recipe Box” would like to use the microphone', msg: 'You are only reading a recipe.'},
  settings({title: 'Privacy & Security', large: false, ask: 'Where can you see which apps asked for the microphone?'})
];
D[79] = [
  {t: 'chat', title: '+1 (555) 019-4410', unknown: true, thread: [['them', 'Congratulations! You won a prize. Pay $4.99 shipping to claim:', null, 'Open Prize Link', 'prize-claim.invalid']], report: 'Report Spam', ask: 'Report this message without replying.'},
  {t: 'sheet', title: 'Report this message as spam?'}
];
D[80] = [
  {t: 'sheet', style: 'alert', base: 'Wallet', head: 'app:Wallet', title: 'Pay Prize Center $249.00?', msg: 'You didn’t start this purchase.'},
  {t: 'choice', sit: {kind: 'apps', apps: ['Known Bank', 'Wallet', 'Messages', 'Mail'], text: 'Check charges where you already bank.'}, ask: 'How can you check for a charge?'}
];
D[81] = [
  settings({title: 'Browse', tabsAll: ['Recents', 'Browse'], tab: 'Browse', rows: ['Downloads', 'Recently Deleted', 'Shared']}),
  settings({style: 'files', title: 'Downloads'})
];
D[82] = [
  {t: 'sheet', style: 'menu', base: 'file:Document.pdf', icons: fileIcons},
  settings({style: 'plain', title: 'Rename', large: false, head: 'file:Document.pdf', ask: 'Type Garden Plan, then tap Done.'})
];
D[83] = [
  {t: 'sheet', style: 'menu', base: 'On My iPhone', icons: fileIcons},
  settings({style: 'plain', title: 'New Folder', large: false, head: 'file:untitled folder', ask: 'Type Community, then tap Done.'}),
  {t: 'sheet', style: 'menu', base: 'On My iPhone', icons: fileIcons},
  settings({style: 'files', title: 'On My iPhone', rows: [{label: 'Workshop Schedule.pdf', static: true, check: true}, {label: 'Volunteer Guide.pdf', static: true, check: true}, {label: 'Community', static: true}], toolbar: ['Share', 'Duplicate', 'Move'], ask: 'Two files are selected. Tap Move.'}),
  settings({style: 'files', title: 'Move 2 items', large: false, labels: {'Open Community and tap Move': 'Community', 'Open Downloads and tap Move': 'Downloads'}, ask: 'Choose the Community folder.'})
];
D[84] = [
  {t: 'sheet', style: 'menu', base: 'Community', icons: fileIcons},
  {t: 'camera', scene: 'flyer', doc: true, noModes: true, last: 'flyer', top: ['Cancel scan'], ask: 'Open the captured page to review it.'},
  {t: 'photos', mode: 'viewer', photo: 'flyer', heading: 'Page 1 of 1', top: ['Finish and save in Community'], labels: {'Finish and save in Community': 'Save'}, tools: ['Retake', 'Add a page']}
];
D[85] = [
  settings({style: 'plain', title: 'New Note', large: false, note: 'Bring to the library:', toolbar: ['Table', 'Bulleted List', 'Checklist'], ask: 'Tap Checklist in the toolbar.'}),
  {t: 'checklist', heading: 'New Note', color: 'yellow', top: ['Done'], ask: 'Type Bring library card, then tap Done.'},
  {t: 'checklist', heading: 'New Note', color: 'yellow', items: ['Bring library card'], ask: 'Tick the circle to check it off.'}
];
D[86] = [
  settings({style: 'plain', title: 'All Notes', search: 'Search', backAct: 'Folders', rows: [{label: 'Garden plan', sub: 'Tomatoes, herbs…', static: true}, {label: 'Library list', sub: 'Books to return…', static: true}, 'New Note']}),
  settings({style: 'menu', title: 'Search Notes', large: false, primary: 'Search', rows: ['Clear search'], ask: 'Type book club, then search.'}),
  settings({style: 'plain', title: 'Results for “book club”', large: false})
];
D[87] = [
  settings({style: 'files', title: 'Community', why: 'FINAL, not DRAFT.'}),
  {t: 'photos', mode: 'viewer', photo: 'document', heading: 'Volunteer Guide FINAL.pdf', tools: ['Share', 'Markup', 'Rename']},
  {t: 'sheet', style: 'share', head: 'file:Volunteer Guide FINAL.pdf', people: ['Maya Ortiz', 'Maya Reed']},
  people(null, {title: 'New Message', large: false, head: 'file:Volunteer Guide FINAL.pdf', labels: {'Choose Maya Reed and send': 'Maya Reed', 'Choose Maya Ortiz and send': 'Maya Ortiz'}, ask: 'Send it to Maya Reed — check the last name.'})
];
D[88] = [
  safari({heading: 'Cedar Grove Library hours', url: 'library.example/hours', lines: ['Mon–Fri  9 AM – 7 PM', 'Sat  10 AM – 4 PM'], tools: ['Back', 'Reload', 'Share', 'Bookmarks', 'Tabs']}),
  {t: 'sheet', style: 'share', head: 'file:Cedar Grove Library hours'},
  {t: 'photos', mode: 'edit', photo: 'page', heading: 'Markup', top: ['Tap Done, then Save File To'], labels: {'Tap Done, then Save File To': 'Done'}},
  settings({style: 'plain', title: 'Save PDF', large: false, head: 'file:Library Hours.pdf'})
];
D[89] = [
  {t: 'sheet', style: 'callout', text: ['Library Club meets at ', '20 Paper Lantern Way', ' on Saturdays.'], ask: 'Tap Copy.'},
  {t: 'sheet', style: 'callout', field: 'Search Maps', ask: 'Tap Paste.'},
  {t: 'map', place: 'Places found', sub: 'for “20 Paper Lantern Way”', why: 'Check the house number matches.'}
];
D[90] = [
  {t: 'phone', bg: 'app', app: 'Notes', heading: 'Library Club', lines: ['Meet at 10 AM', 'Bring snacks'], ask: 'Swipe left to undo.', why: 'On a real iPhone, use three fingers. Here, one is fine.'},
  {t: 'sheet', style: 'callout', lines: ['Meet at 10 AM', 'Bring snacks', 'Room B is booked'], ask: 'Tap Undo.'}
];
D[91] = [
  settings({rows: ['Wi-Fi', 'Bluetooth', 'Cellular']}),
  settings({style: 'wifi', title: 'Wi-Fi', large: false, head: 'wifion', group: 'NETWORKS', why: 'Pick the network name staff gave you.'}),
  {t: 'choice', sit: {kind: 'list', title: 'Wi-Fi', items: [['✓  Cedar Library Guest', 'Connected'], ['Maple Cafe', ''], ['Cedar-Library-Free', '']]}, ask: 'Which sign shows you joined?'}
];
D[92] = [
  {t: 'phone', airplane: true, ask: 'Open Control Center.'},
  {t: 'cc', on: ['Airplane Mode'], tiles: ['Airplane Mode', 'Cellular', 'Wi-Fi', 'Bluetooth'], ask: 'Tap the orange airplane to turn it off.'}
];
D[93] = [
  settings({title: 'Bluetooth', rows: ['Turn Bluetooth on', 'Turn Airplane Mode on', 'Open Cellular'], labels: {'Turn Bluetooth on': 'Bluetooth', 'Turn Airplane Mode on': 'Airplane Mode', 'Open Cellular': 'Cellular'}}),
  {t: 'gadget', hold: 'Hold the headphones\' Pair button', off: 'Turn the headphones off', vol: 'Press Volume Up', ask: 'Touch and hold the Pair button.'},
  settings({style: 'plain', title: 'Bluetooth', group: 'OTHER DEVICES'})
];
D[94] = [
  {t: 'cc', nowPlaying: 'Morning Playlist', output: 'Harbor Headphones', ask: 'Tap the audio output button.'},
  {t: 'sheet', title: 'Play audio on', checked: 'Harbor Headphones', icons: {iPhone: 'phone', 'Harbor Headphones': 'headphones', 'Lounge Speaker': 'speaker'}}
];
D[95] = [
  {t: 'choice', sit: {kind: 'list', title: 'Phone status', items: [['Silent Mode', 'On', true], ['Focus', 'Off', false]]}, ask: 'Which setting should you check first?'},
  {t: 'cc', tiles: ['Airplane Mode', 'Cellular', 'Wi-Fi', 'Turn Bluetooth off'], on: ['Turn Bluetooth off', 'Turn Silent Mode off', 'Wi-Fi'], wide: ['Turn Silent Mode off'], labels: {'Turn Bluetooth off': 'Bluetooth', 'Turn Silent Mode off': 'Silent Mode'}, state: {'Turn Silent Mode off': 'On'}, sliders: [{label: 'Brightness', icon: 'sun', inc: 'Turn the screen brightness up', start: 45}], ask: 'Turn Silent Mode off.'},
  settings({title: 'Sounds & Haptics', large: false, ask: 'Which control sets the volume for calls?'})
];
D[96] = [
  {t: 'cc', wide: ['Focus', 'Volume'], ask: 'Tap Focus.'},
  {t: 'sheet', style: 'menu', base: 'Do Not Disturb', icons: {'For 1 hour': 'clock', 'Until this evening': 'moon', 'On until turned off': 'moon'}, ask: 'Choose For 1 hour.'},
  {t: 'cc', tiles: ['Turn Airplane Mode on', 'Cellular', 'Wi-Fi', 'Bluetooth'], wide: ['Open Focus and turn Do Not Disturb off'], on: ['Open Focus and turn Do Not Disturb off'], labels: {'Turn Airplane Mode on': 'Airplane Mode', 'Open Focus and turn Do Not Disturb off': 'Do Not Disturb'}, state: {'Open Focus and turn Do Not Disturb off': 'On for 1 hour'}, ask: 'Turn Do Not Disturb off now.'}
];
D[97] = [
  settings({}),
  settings({title: 'Notifications', group: 'APPS'}),
  settings({title: 'Puzzle Grove', large: false, head: 'app:Puzzle Grove', rows: ['Turn Allow Notifications off for Puzzle Grove'], labels: {'Turn Allow Notifications off for Puzzle Grove': 'Allow Notifications'}, why: 'This quiets only the game.'})
];
D[98] = [
  settings({}),
  settings({title: 'General', large: false}),
  settings({title: 'iPhone Storage', large: false, head: 'storage', primary: 'Read the storage chart and app sizes', labels: {'Read the storage chart and app sizes': 'I’ve read the chart'}, rows: ['Offload Puzzle Grove', 'Delete downloaded videos'], ask: 'Look at the chart. What uses the most space? Then tap I’ve read the chart.'})
];
D[99] = [
  settings({why: 'Battery settings can help it last longer.'}),
  settings({title: 'Battery', large: false, head: 'battery:14%', rows: ['Turn on Low Power Mode'], labels: {'Turn on Low Power Mode': 'Low Power Mode'}})
];
D[100] = [
  settings({style: 'menu', title: 'Search', large: false, primary: 'Search', ask: 'Type Cedar Grove Library craft afternoon, then search.'}),
  {t: 'picker', heading: 'New Event', lead: 'Listing: Saturday, March 6, 2027 at 2:00 PM', cols: [['March 6, 2027', 'March 7, 2027'], ['2:00 PM', '3:00 PM']], colLabels: ['Day', 'Time'], start: ['March 7, 2027', '3:00 PM'], confirm: 'Add', combos: {'Set March 6, 2027 at 2:00 PM and save': ['March 6, 2027', '2:00 PM'], 'Set March 6, 2027 at 3:00 PM and save': ['March 6, 2027', '3:00 PM'], 'Set March 7, 2027 at 2:00 PM and save': ['March 7, 2027', '2:00 PM']}, ask: 'Set the event day and time from the listing.'},
  {t: 'picker', heading: 'Remind me', lead: 'Pack supplies by 1:00 PM on the day.', cols: [['March 6', 'March 7'], ['1:00 PM', '2:00 PM']], colLabels: ['Day', 'Time'], start: ['March 7', '2:00 PM'], confirm: 'Done', combos: {'Remind me · March 6 at 1:00 PM': ['March 6', '1:00 PM'], 'Remind me · March 6 at 2:00 PM': ['March 6', '2:00 PM'], 'Remind me · March 7 at 1:00 PM': ['March 7', '1:00 PM']}, ask: 'Set the reminder for March 6 at 1:00 PM.'},
  {t: 'map', place: 'Matching places', sub: 'Check the name and address', ask: 'Get directions to Cedar Grove Library, 20 Paper Lantern Way.'}
];
})();
