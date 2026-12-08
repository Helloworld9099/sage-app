window.SageLessonSets ??= [];
window.SageLessonSets.push(...[
  {
    id: 81, title: "Find something you downloaded", app: "Files",
    goal: "Open the sample workshop schedule you downloaded earlier.",
    takeaway: "Downloads is a folder, not a separate app. In Files, tap Browse and look under iCloud Drive. If Safari saves to On My iPhone or a custom folder, check there instead.",
    realPractice: "Open a file you recognize from your most recent downloads. Check the filename in its preview. If you have no downloads, find the Downloads folder without opening an unfamiliar file.",
    steps: [
      {screen: "Files · Browse", prompt: "Find where Safari saves files. In this sample, Downloads is already visible in Browse.", hint: "Tap Downloads. If you do not see it on your iPhone, look in iCloud Drive first.", actions: ["Recently Deleted", "Downloads", "Shared"], answer: "Downloads"},
      {screen: "Files · Downloads", prompt: "Open the workshop schedule, not the registration form.", hint: "Find the file with Schedule in its name.", actions: ["Registration Form.pdf", "Workshop Photo.jpg", "Workshop Schedule.pdf"], answer: "Workshop Schedule.pdf", feedback: "The schedule opens as a PDF preview."}
    ]
  },
  {
    id: 82, title: "Rename a document", app: "Files",
    goal: "Give a sample document a name you can recognize later.",
    takeaway: "In the Files list, touch and hold a file to find Rename. A clear name says what the document is. Leave the ending, such as .pdf, unchanged.",
    realPractice: "Make a duplicate of a harmless PDF, give the duplicate a descriptive name, and open both files. The original name should be unchanged and both versions should show the same page.",
    steps: [
      {screen: "Files · Menu for Document.pdf", prompt: "The file menu is open. Which action changes the name without creating a new copy?", hint: "Rename edits the name of the existing file.", actions: ["Duplicate", "Share", "Rename"], answer: "Rename"},
      {screen: "Files · Rename Document.pdf", prompt: "Enter Garden Plan as the name. The practice file is still a PDF, so leave its extension alone if it is shown.", hint: "Type Garden Plan in the name box, then tap Done.", actions: ["Done", "Cancel", "Clear name"], answer: "Done", entry: {label: "New document name", expected: "Garden Plan"}, feedback: "You renamed the file Garden Plan.pdf without changing its contents."}
    ]
  },
  {
    id: 83, title: "Make a folder and move files into it", app: "Files",
    goal: "Keep two practice documents together in a folder called Community.",
    takeaway: "Open a writable location in Files first. Use More (three dots) to create a folder, then More, Select, and Move to file several items at once. A move changes the files' location; it doesn't make copies.",
    realPractice: "Make a folder called Practice. Move two practice copies into it and open the folder to verify that both are there. Leave your originals where they are.",
    steps: [
      {screen: "Files · On My iPhone · More", prompt: "Create a place for files about community activities.", hint: "A folder holds several files together.", actions: ["Sort by Name", "New Folder", "Scan Documents"], answer: "New Folder"},
      {screen: "Files · Name this folder", prompt: "Name the folder Community, then finish creating it.", hint: "Type Community, then tap Done.", actions: ["Cancel", "Done", "Clear name"], answer: "Done", entry: {label: "Folder name", expected: "Community"}},
      {screen: "Files · On My iPhone · More", prompt: "Choose the control that lets you pick several documents at once.", hint: "Tap Select, then tap the two files you want.", actions: ["Select", "New Folder", "Sort by Date"], answer: "Select"},
      {screen: "Files · On My iPhone · 2 items selected", prompt: "Workshop Schedule.pdf and Volunteer Guide.pdf are selected. Which action lets you put both in the new folder?", hint: "Move relocates the files without making extra copies.", actions: ["Share", "Duplicate", "Move"], answer: "Move"},
      {screen: "Files · Choose where to move 2 items", prompt: "Put the two files inside the Community folder.", hint: "Open the destination folder, then confirm the move.", actions: ["Open Community and tap Move", "Open Downloads and tap Move", "Cancel move"], answer: "Open Community and tap Move", feedback: "Both documents are now in Community."}
    ]
  },
  {
    id: 84, title: "Scan a paper as a PDF", app: "Files",
    goal: "Scan the fictional book-club flyer and review the PDF before keeping it. This uses no real camera.",
    takeaway: "In a Files folder, look for Scan Documents in More (three dots). A scan is a PDF you can reopen and check. Good light, a flat page, and visible page edges make it easier to read.",
    realPractice: "Scan a single page that has no private details. Reopen the saved PDF in Files and check all four corners and the smallest words. If your Files menu lacks Scan Documents, try the Preview app if installed.",
    steps: [
      {screen: "Files · Community · More", prompt: "Start making a digital copy of the sample paper flyer.", hint: "Scan Documents is for capturing paper pages.", actions: ["New Folder", "Select", "Scan Documents"], answer: "Scan Documents"},
      {screen: "Files · Practice scanner · One page captured", prompt: "Check that the title and all four edges of the flyer are visible.", hint: "Open the scan preview to inspect the page before saving.", actions: ["Review captured page", "Capture another page", "Cancel scan"], answer: "Review captured page"},
      {screen: "Files · Scan preview · Page 1 of 1", prompt: "The flyer is complete and readable. Finish scanning, then choose Community if the phone asks for a save location.", hint: "The final control may be called Save or Done. Keep a readable scan; retake one with a missing edge.", actions: ["Retake", "Finish and save in Community", "Add a page"], answer: "Finish and save in Community", feedback: "The sample flyer is saved as a one-page PDF."}
    ]
  },
  {
    id: 85, title: "Make a checklist in Notes", app: "Notes",
    goal: "Add a checklist item to a practice note and mark it finished.",
    takeaway: "Tap the Checklist button above the keyboard, rather than typing bullets. Return starts another checkable item. Tapping a circle records progress without removing the words.",
    realPractice: "Start a practice shopping note with two items. Mark one complete and return to the note. Verify one circle is checked and the other is still empty.",
    steps: [
      {screen: "Notes · New note · Formatting toolbar", prompt: "Choose a list format where you can check off items.", hint: "Checklist adds a circle you can tap when a task is done.", actions: ["Bulleted List", "Checklist", "Table"], answer: "Checklist"},
      {screen: "Notes · First checklist item", prompt: "Write Bring library card as your first item, then finish typing.", hint: "Type Bring library card. Done dismisses the keyboard.", actions: ["Done", "Add Photo", "Hide Formatting"], answer: "Done", entry: {label: "Checklist item", expected: "Bring library card"}},
      {screen: "Notes · Bring library card", prompt: "Your card is packed. Mark this item as complete without deleting it.", hint: "Tap the empty circle beside the task.", actions: ["Edit text", "New note", "Check Bring library card"], answer: "Check Bring library card", feedback: "A checked circle means the item is complete."}
    ]
  },
  {
    id: 86, title: "Search your notes", app: "Notes",
    goal: "Find a note with the fictional library book-club date.",
    takeaway: "Notes searches for words inside notes, not just their titles. For a locked note, use words from its title. If you have many results, add another distinctive word.",
    realPractice: "Create a note titled Practice with the words blue umbrella in its body. Return to the Notes list and search for umbrella. Open the matching note to confirm the phrase.",
    steps: [
      {screen: "Notes · All Notes", prompt: "You don't know the title. Where can you look by a word inside the note?", hint: "Search can look through note text as well as titles.", actions: ["New Note", "Folders", "Search"], answer: "Search"},
      {screen: "Notes · Search field", prompt: "Search your notes for book club.", hint: "Type book club in the search box, then run the search.", actions: ["Cancel", "Search", "Clear search"], answer: "Search", entry: {label: "Words to find in Notes", expected: "book club"}},
      {screen: "Notes · Results for book club", prompt: "Open the result that contains meeting dates, not the reading list.", hint: "Use the title to tell which note holds dates.", actions: ["Book Club Dates", "Book Club Reading List", "Book Club Snack Ideas"], answer: "Book Club Dates"}
    ]
  },
  {
    id: 87, title: "Share the right file with the right person", app: "Files",
    goal: "Send the final sample guide to Maya Reed in a mock message. Nothing leaves the practice phone.",
    takeaway: "Check the full filename before opening Share, then check the full recipient and the attachment before sending. If Files offers Collaborate and Send a Copy, choose Send a Copy when you mean to send a standalone file.",
    realPractice: "Use a harmless practice file to prepare a Messages attachment for yourself or a trusted contact. Read the To field and verify the entire filename, then cancel without sending.",
    steps: [
      {screen: "Files · Community", prompt: "Choose the finished Volunteer Guide to share.", hint: "Avoid the draft. Check the full file name.", actions: ["Volunteer Guide FINAL.pdf", "Volunteer Guide DRAFT.pdf", "Volunteer Sign-in.pdf"], answer: "Volunteer Guide FINAL.pdf"},
      {screen: "Files · Preview · Volunteer Guide FINAL.pdf", prompt: "Open the menu for sending a copy to a contact.", hint: "Tap Share. If asked whether to collaborate or send a copy, choose Send a Copy.", actions: ["Markup", "Share", "Rename"], answer: "Share"},
      {screen: "Share sheet · Suggested contacts", prompt: "Open Messages to choose the recipient. Suggested contacts are not always shown and may include people with similar names.", hint: "You can open Messages instead of choosing a suggested contact.", actions: ["Messages", "AirDrop", "Save to Files"], answer: "Messages"},
      {screen: "Messages · Volunteer Guide FINAL.pdf attached", prompt: "Choose Maya Reed by full name, double-check the attachment, then send the practice message.", hint: "Check the To line and the attachment before you tap Send.", actions: ["Choose Maya Ortiz and send", "Remove attachment and send", "Choose Maya Reed and send"], answer: "Choose Maya Reed and send", feedback: "The simulated message went to Maya Reed with the final guide. No real message was sent."}
    ]
  },
  {
    id: 88, title: "Save a web page as a PDF", app: "Safari",
    goal: "Save the fictional library hours page as a PDF in Files instead of saving a link.",
    takeaway: "A PDF is a saved snapshot, not a link. In Safari, share the page and choose Markup, then Done and Save File To. With compact tabs, Share may be inside the Page Menu first.",
    realPractice: "Save an ordinary public webpage as a PDF. Open it from Files and find a heading you saw on the webpage without reopening Safari.",
    steps: [
      {screen: "Safari · Cedar Grove Library hours", prompt: "Open the sharing options for this page.", hint: "Tap Share, or open the Page Menu (three dots) first if you use compact tabs.", actions: ["Reload", "Share", "Bookmarks"], answer: "Share"},
      {screen: "Safari · Share sheet", prompt: "Open the tool that turns the page into a PDF preview. You don't need to draw on it.", hint: "Choose Markup rather than Copy Link or Add to Reading List.", actions: ["Markup", "Copy Link", "Add to Reading List"], answer: "Markup"},
      {screen: "Safari · PDF in Markup", prompt: "The page looks right. Finish the preview and choose where to keep the file.", hint: "Tap Done. If Done is inside the More menu, open that menu first. Then choose Save File To.", actions: ["Tap Done, then Save File To", "Close without saving", "Copy the page link"], answer: "Tap Done, then Save File To"},
      {screen: "Files · Save PDF", prompt: "Keep the PDF in the practice phone's Downloads folder as Library Hours.pdf.", hint: "Choose Downloads, give the PDF a useful name, then tap Save.", actions: ["Save to Photos", "Save to Files · Downloads", "Save another website link"], answer: "Save to Files · Downloads", feedback: "You saved a PDF copy instead of a bookmark or link."}
    ]
  },
  {
    id: 89, title: "Copy an address into Maps", app: "Maps",
    goal: "Find a fictional event address on the practice map without retyping it.",
    takeaway: "Use Copy and Paste to keep a street name or number from changing as you re-enter it. In Maps, compare the full street address and city; a similar-looking result can send you to the wrong place.",
    realPractice: "Copy the address of a public library from a practice note. Paste it into Maps and verify the street number, city, and library name. No need to start navigation.",
    steps: [
      {screen: "Notes · Library Club · Address selected", prompt: "The full address 20 Paper Lantern Way is selected in the note. Copy it without changing the note.", hint: "Drag the selection handles if needed. Copy keeps the original text and makes it available to paste.", actions: ["Cut", "Copy", "Replace"], answer: "Copy"},
      {screen: "Maps · Search field selected", prompt: "Put the copied address in the Maps search box.", hint: "Choose Paste to use the address you just copied.", actions: ["Start Dictation", "Clear", "Paste"], answer: "Paste"},
      {screen: "Maps · Places found", prompt: "Choose the address that matches the event message exactly.", hint: "Check both the house number and the street name.", actions: ["20 Paper Lantern Way", "200 Paper Lantern Way", "20 Lantern Plaza"], answer: "20 Paper Lantern Way"}
    ]
  },
  {
    id: 90, title: "Undo a typing mistake", app: "Notes",
    goal: "Bring back text you erased by mistake without closing the note.",
    takeaway: "Undo reverses the most recent edit, not every edit in the note. Try a left swipe with three fingers while editing and confirm Undo if the phone asks. Stop as soon as the missing text comes back.",
    realPractice: "Type a disposable line in a new note. Erase its last word, then use Undo. The word should return without affecting the rest of the line.",
    steps: [
      {screen: "Notes · Editing · The last line was erased", prompt: "Use the Undo gesture before making another edit.", hint: "While still editing, swipe left using three fingers together.", actions: ["Swipe left with three fingers", "Swipe right with three fingers", "Tap Done"], answer: "Swipe left with three fingers"},
      {screen: "Notes · Undo control shown", prompt: "On this example screen, confirm the undo and check that the erased line comes back.", hint: "Undo reverses the last change. If the gesture already restored your text on a real phone, don't undo again.", actions: ["Paste", "Redo", "Undo"], answer: "Undo", feedback: "The erased line is back in the note."}
    ]
  },
  {
    id: 91, title: "Reconnect to a known Wi-Fi network", app: "Settings",
    goal: "Reconnect to the saved practice network at the fictional Cedar Library.",
    takeaway: "Use Settings to see the names of nearby Wi-Fi networks. Confirm a public network's exact name with staff. A checkmark confirms you joined that network, but it doesn't promise internet access.",
    realPractice: "Open Wi-Fi settings and read the name next to the checkmark. If you're not connected, identify a network you recognize and leave unfamiliar ones untouched.",
    steps: [
      {screen: "Settings", prompt: "Open the section that lists available Wi-Fi networks.", hint: "Wi-Fi is separate from Cellular and Bluetooth.", actions: ["Cellular", "Bluetooth", "Wi-Fi"], answer: "Wi-Fi"},
      {screen: "Settings · Wi-Fi · On · Not connected", prompt: "Join the library network you already recognize. Staff told you its name is Cedar Library Guest.", hint: "Match the exact network name. Avoid similar names.", actions: ["Cedar Library Guest", "Cedar-Library-Free", "Maple Cafe"], answer: "Cedar Library Guest"},
      {screen: "Settings · Wi-Fi · Network list", prompt: "Which sign confirms you joined Cedar Library Guest?", hint: "An iPhone puts a checkmark beside the Wi-Fi network it joined.", actions: ["A stronger signal next to Maple Cafe", "A checkmark beside Cedar Library Guest", "The words Wi-Fi: On with no selected network"], answer: "A checkmark beside Cedar Library Guest", feedback: "The checkmark shows which network is connected."}
    ]
  },
  {
    id: 92, title: "Turn off Airplane Mode", app: "Control Center",
    goal: "Restore normal cellular operation after a fictional flight.",
    takeaway: "The airplane icon in the status bar tells you Airplane Mode is on. Wi-Fi can be on at the same time, so check the airplane icon itself when diagnosing a missing cellular connection.",
    realPractice: "Find Airplane Mode in Control Center and confirm whether it's on. Identify the matching status icon if it's on. Don't switch it on just to practice if you're expecting a call or in flight.",
    steps: [
      {screen: "Home Screen · Airplane symbol showing", prompt: "Open the panel with quick controls for Airplane Mode.", hint: "On this practice phone, swipe down from the top right. On an iPhone with a Home button, swipe up from the bottom instead.", actions: ["Open Notification Center", "Open Control Center", "Open Spotlight"], answer: "Open Control Center"},
      {screen: "Control Center · Airplane Mode on", prompt: "The flight is over. Turn off the highlighted airplane icon.", hint: "Tap Airplane Mode itself, not the Wi-Fi or Bluetooth buttons beside it.", actions: ["Bluetooth", "Wi-Fi", "Airplane Mode"], answer: "Airplane Mode", feedback: "Airplane Mode is off. Cellular service can reconnect if a signal is available."}
    ]
  },
  {
    id: 93, title: "Pair Bluetooth headphones", app: "Settings",
    goal: "Connect a fictional pair of headphones for the first time.",
    takeaway: "A Bluetooth accessory must be discoverable before it appears under Other Devices. Pairing controls vary: follow the accessory instructions rather than assuming every model has a Pair button.",
    realPractice: "If you have headphones you own, follow their pairing instructions and match their name in Bluetooth settings. Play a short clip at low volume to check the connection. If they're already paired, check Connected without forgetting the device.",
    steps: [
      {screen: "Settings · Bluetooth · Off", prompt: "Enable the phone setting that lets it find nearby headphones.", hint: "Wireless headphones use Bluetooth.", actions: ["Turn Bluetooth on", "Turn Airplane Mode on", "Open Cellular"], answer: "Turn Bluetooth on"},
      {screen: "Headphones · Ready to pair", prompt: "The headphones are on. Put them in pairing mode so the phone can discover them.", hint: "On this sample pair, hold the marked Pair button until the light flashes.", actions: ["Turn the headphones off", "Hold the headphones' Pair button", "Press Volume Up"], answer: "Hold the headphones' Pair button"},
      {screen: "Settings · Bluetooth · Other Devices", prompt: "The label on your practice headphones says Harbor Headphones. Select that device.", hint: "Check the device name before you pair.", actions: ["Conference Speaker", "Harbor Keyboard", "Harbor Headphones"], answer: "Harbor Headphones", feedback: "Harbor Headphones now shows Connected in the practice device list."}
    ]
  },
  {
    id: 94, title: "Switch sound back to the phone", app: "Control Center",
    goal: "Play a sample audio track through the phone speaker without unpairing your practice headphones.",
    takeaway: "The Playback Destination control changes where current audio plays. Choosing iPhone uses its speaker without removing your Bluetooth pairing. Keep the volume low when switching to the speaker.",
    realPractice: "With your own headphones connected, play a short clip at low volume, switch to iPhone and pause. Then check that the headphones are still listed under My Devices in Settings.",
    steps: [
      {screen: "Control Center · Now Playing · Harbor Headphones", prompt: "Open the list of places where this audio can play.", hint: "Tap the audio output button in Now Playing.", actions: ["Skip Track", "Audio Output", "Screen Mirroring"], answer: "Audio Output"},
      {screen: "Now Playing · Choose an audio output", prompt: "Use the phone speaker rather than the headphones or a nearby speaker.", hint: "iPhone means play audio through this device.", actions: ["Harbor Headphones", "Lounge Speaker", "iPhone"], answer: "iPhone", feedback: "Sound plays through the phone. The headphones remain paired."}
    ]
  },
  {
    id: 95, title: "Find out why calls aren't ringing", app: "Settings",
    goal: "Check the likely causes of quiet calls without resetting the phone.",
    takeaway: "Silent Mode and Ringtone and Alerts are separate from media volume. If both look right but calls stay quiet, check whether Focus is on before changing other settings.",
    realPractice: "Find your Silent Mode status and the Ringtone and Alerts slider. Ask a trusted person to make a test call only if convenient. Leave your usual ringtone and alert settings as you found them.",
    steps: [
      {screen: "Phone · Silent Mode on · Focus off", prompt: "Calls show on the screen but you don't hear a ring. Which setting should you check first in this example?", hint: "The phone says Silent Mode is on.", actions: ["Check Silent Mode", "Reset Network Settings", "Turn on Airplane Mode"], answer: "Check Silent Mode"},
      {screen: "Phone · Silent Mode on", prompt: "Make your phone ring for incoming calls again.", hint: "On a phone with a Ring/Silent switch, flip it toward the screen. On an Action button model, check Silent Mode in Settings under Sounds & Haptics.", actions: ["Turn the screen brightness up", "Turn Silent Mode off", "Turn Bluetooth off"], answer: "Turn Silent Mode off"},
      {screen: "Settings · Sounds & Haptics", prompt: "The ringtone is still too quiet. Which control changes the volume for incoming calls?", hint: "Ringtone and Alerts is different from the volume of a song or video.", actions: ["Keyboard Feedback", "Media Volume", "Ringtone and Alerts"], answer: "Ringtone and Alerts", feedback: "You've checked Silent Mode and the ringtone volume without resetting the phone."}
    ]
  },
  {
    id: 96, title: "Use Do Not Disturb for a meeting", app: "Focus",
    goal: "Limit interruptions for a one-hour practice meeting, then turn Do Not Disturb off if the meeting ends early.",
    takeaway: "A timed Focus quiets interruptions without turning off your connection. A crescent moon shows Do Not Disturb is active; callers and apps you've allowed can still come through.",
    realPractice: "At a time when you can miss routine notifications, set Do Not Disturb for one hour. Verify the moon appears, then turn it off right away and check that the moon disappears. If another Focus is active, just find the menu without changing it.",
    steps: [
      {screen: "Control Center", prompt: "Open the control that manages temporary quiet modes.", hint: "Do Not Disturb is a type of Focus.", actions: ["Volume", "Focus", "Airplane Mode"], answer: "Focus"},
      {screen: "Focus · Do Not Disturb options", prompt: "Open the duration options beside Do Not Disturb. The meeting lasts an hour, so choose a timed option.", hint: "Look for the button beside Do Not Disturb. Set a time limit rather than leaving Focus on indefinitely.", actions: ["Until this evening", "On until turned off", "For 1 hour"], answer: "For 1 hour"},
      {screen: "Control Center · Meeting ended early · Do Not Disturb active", prompt: "Return to normal notifications now rather than waiting for the hour to end.", hint: "Open Focus and tap the active Do Not Disturb mode to turn it off.", actions: ["Open Focus and turn Do Not Disturb off", "Extend Do Not Disturb for 1 hour", "Turn Airplane Mode on"], answer: "Open Focus and turn Do Not Disturb off", feedback: "Do Not Disturb is off and your usual notifications can come through."}
    ]
  },
  {
    id: 97, title: "Quiet a game without muting Messages", app: "Settings",
    goal: "Stop alerts from the fictional Puzzle Grove game while keeping Messages notifications.",
    takeaway: "Settings lets you control one app at a time. Allow Notifications off stops that app's alerts. Focus is different because it can affect many apps at once.",
    realPractice: "Find notification settings for a game or another low-priority app and the separate screen for Messages. Check which app's name is at the top before touching a switch; you can finish without changing either setting.",
    steps: [
      {screen: "Settings", prompt: "Open the settings that let you control alerts one app at a time.", hint: "Notifications lists apps and their alert settings.", actions: ["Focus", "Notifications", "Sounds & Haptics"], answer: "Notifications"},
      {screen: "Settings · Notifications · App list", prompt: "Select only the app whose alerts you want to stop.", hint: "Pick the game, not Messages.", actions: ["Messages", "Calendar", "Puzzle Grove"], answer: "Puzzle Grove"},
      {screen: "Settings · Puzzle Grove · Allow Notifications on", prompt: "Disable the game's notifications without changing any other app.", hint: "This switch applies only to Puzzle Grove.", actions: ["Turn Allow Notifications off for Puzzle Grove", "Turn Do Not Disturb on", "Turn Messages notifications off"], answer: "Turn Allow Notifications off for Puzzle Grove", feedback: "Only the game's notifications were disabled. Messages stays unchanged."}
    ]
  },
  {
    id: 98, title: "Check what is using storage", app: "Settings",
    goal: "Inspect the practice phone's space without removing an app, photo, or file.",
    takeaway: "iPhone Storage measures the space on your device, not your iCloud storage. Start by reading the bar and sizes. Offload and Delete change what is stored; neither is needed to inspect it.",
    realPractice: "Find your device's iPhone Storage chart and name one app that is taking up space. Open its details if you like, but don't tap Offload or Delete.",
    steps: [
      {screen: "Settings", prompt: "Open the section that contains device storage tools.", hint: "iPhone Storage is under General.", actions: ["General", "Battery", "Accessibility"], answer: "General"},
      {screen: "Settings · General", prompt: "Open the built-in storage report.", hint: "iPhone Storage shows space used by apps and system files.", actions: ["Software Update", "iPhone Storage", "About"], answer: "iPhone Storage"},
      {screen: "Settings · iPhone Storage · App size list", prompt: "Inspect the storage breakdown safely, without freeing any space yet.", hint: "Reading the chart and app sizes does not remove anything.", actions: ["Offload Puzzle Grove", "Delete downloaded videos", "Read the storage chart and app sizes"], answer: "Read the storage chart and app sizes", feedback: "You checked storage without deleting or offloading anything."}
    ]
  },
  {
    id: 99, title: "Stretch a low battery", app: "Settings",
    goal: "Turn on Low Power Mode on the practice phone.",
    takeaway: "Low Power Mode reduces some background work; it does not charge the battery. On iPhone 15 or later, look for Power Mode under Battery; the switch usually appears directly under Battery on earlier models.",
    realPractice: "Locate the Low Power Mode switch. If you turn it on in a safe moment, look for the yellow battery icon, then return the switch to its previous setting.",
    steps: [
      {screen: "Settings · Battery at 14%", prompt: "Find the setting for reducing power use.", hint: "Look under Battery.", actions: ["Display & Brightness", "Battery", "Sounds & Haptics"], answer: "Battery"},
      {screen: "Settings · Battery · Low Power Mode off", prompt: "Turn on Low Power Mode. On your own iPhone, open Power Mode first if you see that row.", hint: "Choose Low Power Mode, not a mode that silences notifications or radios. Check for a yellow battery icon after turning it on.", actions: ["Turn on Low Power Mode", "Turn on Airplane Mode", "Turn on Do Not Disturb"], answer: "Turn on Low Power Mode", feedback: "The battery icon is yellow. Some background updates may wait; Low Power Mode has not charged the battery."}
    ]
  },
  {
    id: 100, title: "Plan a library outing from start to finish", app: "Safari, Calendar, Reminders & Maps",
    goal: "Find a fictional library event, save the right date, set a reminder, and get directions. All four apps are simulated.",
    takeaway: "Treat the event time, preparation reminder, and route as separate decisions. Copy details from the organizer's page, add the event in Calendar yourself, and verify the street address in Maps.",
    realPractice: "Find a real public event. Add it to your personal Calendar with the listed time and address, set a separate preparation reminder, and preview the route in Maps. Check the time and address against the listing. If you're only practicing, cancel the new event and reminder instead of saving.",
    steps: [
      {screen: "Safari · Practice search", prompt: "Search for Cedar Grove Library craft afternoon to find the fictional event.", hint: "Use the library name and event name together.", actions: ["Show History", "Search", "Add Bookmark"], answer: "Search", entry: {label: "What to search for", expected: "Cedar Grove Library craft afternoon"}},
      {screen: "Calendar · New Event · Craft Afternoon · Library listing: Saturday, March 6, 2027 at 2:00 PM · 20 Paper Lantern Way", prompt: "Add the event in Calendar with its listed day and start time. A website may not have an Add to Calendar button, so this example uses Calendar’s New Event form.", hint: "Start at 2:00 PM on March 6, 2027. Don’t enter the earlier time meant for your reminder.", actions: ["Set March 6, 2027 at 2:00 PM and save", "Set March 6, 2027 at 3:00 PM and save", "Set March 7, 2027 at 2:00 PM and save"], answer: "Set March 6, 2027 at 2:00 PM and save"},
      {screen: "Reminders · New reminder for Craft Afternoon", prompt: "Use the reminder’s date and time control to be reminded to pack supplies by 1:00 PM on the day of the event.", hint: "Select March 6, 2027 at 1:00 PM, an hour before the event.", actions: ["Remind me · March 6 at 2:00 PM", "Remind me · March 7 at 1:00 PM", "Remind me · March 6 at 1:00 PM"], answer: "Remind me · March 6 at 1:00 PM"},
      {screen: "Maps · Matching places", prompt: "Get directions to the library address shown on the event page.", hint: "The event page listed 20 Paper Lantern Way.", actions: ["Directions · Cedar Grove Annex · 200 Paper Lantern Way", "Directions · Cedar Grove Library · 20 Paper Lantern Way", "Directions · Maple Library · 20 Lantern Plaza"], answer: "Directions · Cedar Grove Library · 20 Paper Lantern Way", feedback: "You found the event, saved it, set a reminder, and opened directions without leaving the practice phone."}
    ]
  }
]);
