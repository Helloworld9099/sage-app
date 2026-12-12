(() => {
'use strict';
const lessons=[
 {id:'send-photo',title:'Send a photo',app:'Messages',
  guided:'Send the Garden photo to Maya.',solo:'Send the Lake photo to Luis.',
  instruction:'Open Messages and choose Maya. Tap the photo button beside the message field, select Garden, and check the recipient before you send.',
  real:'In Google Messages, attach a harmless photo to a draft. Check the preview and recipient, then cancel without sending.',
  event:'photo-sent',tests:[{person:'Maya',photo:'Garden'},{person:'Luis',photo:'Lake'}]},
 {id:'find-app',title:'Find an app in the app drawer',app:'Home Screen',
  guided:'Open the app drawer and find Clock.',solo:'Open the app drawer and find Calendar.',
  instruction:'From Home, swipe up from the middle or bottom of the screen. Scroll through all apps or use the search box at the top, then tap Clock.',
  real:'Open your own app drawer and find an app that isn’t on your Home Screen. Opening it doesn’t move the icon.',
  event:'app-open',precedeEvent:'app-drawer',tests:[{id:'clock'},{id:'calendar'}]},
 {id:'save-contact',title:'Save a new contact',app:'Contacts',
  guided:'Create a practice contact named Avery Lee with the number 202-555-0134.',solo:'Create Morgan Vale with the number 202-555-0152.',
  instruction:'Open Contacts, tap the plus button, enter the first and last name and phone number, then tap Save. Only use the practice details shown here.',
  real:'Open your Contacts app and locate the new-contact form. Practice with a fictional name and cancel if you don’t want to keep it.',
  event:'contact-saved',tests:[{name:'Avery Lee',number:'2025550134'},{name:'Morgan Vale',number:'2025550152'}]},
 {id:'flashlight',title:'Turn the flashlight on and off',app:'Quick Settings',
  guided:'Find the flashlight in Quick Settings, turn it on, then turn it off.',solo:'Start from Home and turn the flashlight on and off without step-by-step help.',
  instruction:'Swipe down from the top of the phone. If the Flashlight tile isn’t visible, swipe down again to expand Quick Settings. Tap Flashlight to turn it on, then tap again to turn it off.',
  real:'Try the Flashlight tile on your phone. Check that the light turns on, then make sure it is off when you finish.',
  event:'flashlight-set',tests:[{on:false},{on:false}],precede:{on:true}},
 {id:'timer',title:'Start a timer',app:'Clock',
  guided:'Start a timer for 2 minutes.',solo:'Start a timer for 5 minutes.',
  instruction:'Open Clock and choose Timer. Set 2 minutes and press Start. A timer counts down from a duration; an alarm is for a time of day.',
  real:'Set a short timer on your phone and check that it counts down. Cancel it if you don’t need the alert.',
  event:'timer-start',tests:[{seconds:120},{seconds:300}]},
 {id:'mail',title:'Find an email by searching',app:'Gmail',
  guided:'Use Gmail Search to find and open “Your library workshop.”',solo:'Use Gmail Search to find and open “Garden club reminder.”',
  instruction:'Open Gmail and type library in Search mail. Compare the subjects and open Your library workshop.',
  real:'Search for an email you recognize by a word from its subject. Check the sender as well as the subject before you open any links.',
  event:'mail-open',tests:[{id:'library',query:'library'},{id:'garden',query:'garden'}],matchQuery:true},
 {id:'note',title:'Pin a note',app:'Keep',
  guided:'Pin “Grocery list” so it stays at the top of Keep.',solo:'Pin “Books to read” in Keep.',
  instruction:'Open the Grocery list note. Tap the pin near the top, then go back to see it in the Pinned section.',
  real:'Make a note with harmless text, pin it, and verify it appears under Pinned before unpinning it again.',
  event:'note-pin',tests:[{id:'groceries',pinned:true},{id:'books',pinned:true}]},
 {id:'file',title:'Open a downloaded PDF',app:'Files',
  guided:'Open “Workshop handout.pdf” from Downloads.',solo:'Find and open “Bus timetable.pdf.”',
  instruction:'Open Files and tap Downloads. Compare the filenames before you select Workshop handout.pdf.',
  real:'If you already have a harmless downloaded PDF, find it under Downloads. Check the name before opening it.',
  event:'file-open',tests:[{id:'workshop'},{id:'transit'}]},
 {id:'tabs',title:'Switch browser tabs',app:'Chrome',
  guided:'Switch to the Library tab without closing the Welcome tab.',solo:'Switch to Library and then back to Welcome. Keep both tabs open.',
  instruction:'Open Chrome. Tap the rounded square with a number to show tabs. Tap Library without closing the Welcome tab.',
  real:'On two harmless webpages, practice switching back and forth. Check that both pages stay open.',
  event:'chrome-tab-switch',tests:[{id:'library'},{id:'welcome'}],soloPrecede:{id:'library'}},
 {id:'directions',title:'Choose the right directions',app:'Maps',
  guided:'Start the practice walking route to Riverfront Library.',solo:'Start the practice driving route to Oak Street Park.',
  instruction:'Search for Riverfront Library, open the place, choose Directions, select Walking, then Start. This is a fictional route.',
  real:'Look up a familiar place in Maps and compare travel modes. Check the place and mode before you start, and don’t operate your phone while driving.',
  event:'maps-route',tests:[{destination:'Riverfront Library',mode:'walking'},{destination:'Oak Street Park',mode:'driving'}]},
 {id:'install',title:'Find and install a practice app',app:'Play Store',
  guided:'Find and install Pocket Weather in the practice Play Store.',solo:'Find and install Garden Notes in the practice Play Store.',
  instruction:'Open the Play Store, search Pocket Weather, check the name on the result, then tap Install. This does not download anything.',
  real:'Find a familiar app in the Play Store and verify the developer name. You can stop before installing.',
  event:'app-installed',tests:[{name:'Pocket Weather'},{name:'Garden Notes'}]}
];
Object.assign(lessons.find(item=>item.id==='directions'),{
  "title": "Start and stop practice navigation",
  "guided": "Start walking to Riverfront Library and exit the route.",
  "solo": "Start a driving route to Oak Street Park, then exit navigation.",
  "instruction": "Open Maps, choose Riverfront Library, then Directions → Walking → Start. Use Exit on the active route card to end navigation.",
  "soloInstruction": "Open Oak Street Park and start Driving directions. Exit the active route when ready.",
  "real": "End navigation from the route card when you no longer need directions. Never operate the phone while driving.",
  "sequences": [
    [
      {
        "type": "app-open",
        "id": "maps"
      },
      {
        "type": "maps-route",
        "destination": "Riverfront Library",
        "mode": "walking"
      },
      {
        "type": "maps-exit",
        "destination": "Riverfront Library"
      }
    ],
    [
      {
        "type": "app-open",
        "id": "maps"
      },
      {
        "type": "maps-route",
        "destination": "Oak Street Park",
        "mode": "driving"
      },
      {
        "type": "maps-exit",
        "destination": "Oak Street Park"
      }
    ]
  ]
});
Object.assign(lessons.find(l=>l.id==='tabs'),{
  "title": "Open a new browser tab and switch back",
  "guided": "Open Library in a new tab, then switch between it and Welcome.",
  "solo": "Open Weather in a new tab and switch back and forth.",
  "instruction": "Open Chrome’s tab switcher, tap New tab, then open Library in the new tab. In the tab switcher, tap the original Welcome tab, then return to Library.",
  "soloInstruction": "Open a new tab for Weather, switch to the original Welcome tab, then switch back to Weather.",
  "real": "Open another page in its own tab so both pages stay available.",
  "sequences": [
    [
      {
        "type": "app-open",
        "id": "chrome"
      },
      {
        "type": "chrome-tab-new",
        "via": "tabs"
      },
      {
        "type": "chrome-navigate",
        "id": "library",
        "newLessonTab": true
      },
      {
        "type": "chrome-tab-switch",
        "id": "welcome",
        "originalLessonTab": true
      },
      {
        "type": "chrome-tab-switch",
        "id": "library",
        "newLessonTab": true
      }
    ],
    [
      {
        "type": "app-open",
        "id": "chrome"
      },
      {
        "type": "chrome-tab-new",
        "via": "tabs"
      },
      {
        "type": "chrome-navigate",
        "id": "weather",
        "newLessonTab": true
      },
      {
        "type": "chrome-tab-switch",
        "id": "welcome",
        "originalLessonTab": true
      },
      {
        "type": "chrome-tab-switch",
        "id": "weather",
        "newLessonTab": true
      }
    ]
  ]
});
Object.assign(lessons.find(l=>l.id==='timer'),{
 guided:'Start a two-minute timer, then cancel it.',solo:'Start a five-minute timer and cancel it before it rings.',
 instruction:'Open Clock, tap Timer, enter 2 minutes, tap Start timer, then Cancel timer.',
 soloInstruction:'Set and start a five-minute timer, then cancel it.',
 sequences:[120,300].map(seconds=>[{type:'app-open',id:'clock'},{type:'timer-start',seconds},{type:'timer-cancel',seconds,wasRunning:true}])
});
const legacyMap={"find-app":[3,0],"flashlight":[null,0],"install":[null,0],"save-contact":[21,2],"send-photo":[null,3],"mail":[102,3],"timer":[51,5],"tabs":[67,6],"directions":[63,6],"file":[81,8],"note":[103,8]};
for(const l of lessons){const [iphoneId,topic]=legacyMap[l.id];Object.assign(l,{iphoneId,topic});}
lessons.push(...[
  {
    "id": "home-gesture",
    "iphoneId": 1,
    "topic": 0,
    "title": "Return to the Home Screen",
    "app": "Home Screen",
    "guided": "Open Camera, return Home, then reopen Camera.",
    "solo": "Open Messages, return Home, then reopen Messages.",
    "instruction": "Open Camera, return to Home, and then open Camera again without closing it.",
    "soloInstruction": "Open Messages, go Home, and then tap Messages again.",
    "real": "Practice returning Home from an app. This does not close the app or delete anything.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "screen-home"
        },
        {
          "type": "app-open",
          "id": "camera"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "screen-home"
        },
        {
          "type": "app-open",
          "id": "messages"
        }
      ]
    ]
  },
  {
    "id": "lock-unlock",
    "iphoneId": 2,
    "topic": 0,
    "title": "Lock and unlock the phone",
    "app": "Lock Screen",
    "guided": "Lock the practice phone and unlock it.",
    "solo": "Repeat without instructions.",
    "instruction": "Press the simulated Power button on the phone edge. Swipe up on the lock screen or tap Swipe up to unlock.",
    "soloInstruction": "Press Power, then swipe up on the lock screen.",
    "real": "Use your real phone's power button and your normal unlock method. Never enter your real PIN here.",
    "sequences": [
      [
        {
          "type": "screen-lock"
        },
        {
          "type": "screen-unlock"
        }
      ],
      [
        {
          "type": "screen-lock"
        },
        {
          "type": "screen-unlock"
        }
      ]
    ]
  },
  {
    "id": "switch-recent-apps",
    "iphoneId": 4,
    "topic": 0,
    "title": "Switch between recent apps",
    "app": "App Switcher",
    "guided": "Open Maps and Keep, then return to Maps from Recent apps.",
    "solo": "Open Gmail and Clock, then return to Gmail from Recent apps.",
    "instruction": "Open Maps. Go Home, open Keep from the app drawer, then open Recent apps and tap Maps.",
    "soloInstruction": "Open Gmail, go Home, open Clock, then select Gmail from Recent apps.",
    "real": "Use Android's Overview gesture or Recent apps button to switch between two familiar apps.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "app-overview"
        },
        {
          "type": "recent-reopen",
          "id": "maps"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "app-overview"
        },
        {
          "type": "recent-reopen",
          "id": "gmail"
        }
      ]
    ]
  },
  {
    "id": "settings-back",
    "iphoneId": 5,
    "topic": 0,
    "title": "Go back one Settings screen",
    "app": "Settings",
    "guided": "Open Display & touch, then go back to Settings.",
    "solo": "Open Network & internet, then go back to Settings.",
    "instruction": "Open Settings and Display & touch. Tap Back or swipe inward from the screen edge.",
    "soloInstruction": "Open Settings and Network & internet, then go back.",
    "real": "Practice Android Back inside Settings without leaving the app.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "display"
        },
        {
          "type": "settings-back",
          "page": "display"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "network"
        },
        {
          "type": "settings-back",
          "page": "network"
        }
      ]
    ]
  },
  {
    "id": "search-phone",
    "iphoneId": 7,
    "topic": 0,
    "title": "Find an app by searching",
    "app": "Home Screen",
    "guided": "Use phone search to find Calculator.",
    "solo": "Search for Contacts.",
    "instruction": "Tap the Home search bar, type Calculator, then tap the matching app.",
    "soloInstruction": "Open the app drawer, type Contacts, and open the result.",
    "real": "On your Android phone, search the app drawer for an installed app.",
    "sequences": [
      [
        {
          "type": "drawer-search",
          "query": {
            "contains": "calculator"
          }
        },
        {
          "type": "app-open",
          "id": "calculator"
        }
      ],
      [
        {
          "type": "drawer-search",
          "query": {
            "contains": "contacts"
          }
        },
        {
          "type": "app-open",
          "id": "contacts"
        }
      ]
    ]
  },
  {
    "id": "brightness",
    "iphoneId": 11,
    "topic": 1,
    "title": "Dim and restore screen brightness",
    "app": "Quick Settings",
    "guided": "Dim the screen to 30% or below, then restore it to 70% or above.",
    "solo": "Dim to 40% or below, then restore to 80% or above.",
    "instruction": "Swipe down twice to open Quick Settings. Drag Brightness left to 30% or below, then right to at least 70%.",
    "soloInstruction": "Expand Quick Settings, dim to 40% or below, then raise to at least 80%.",
    "real": "Adjust brightness in Quick Settings to a comfortable level.",
    "sequences": [
      [
        {
          "type": "quick-settings",
          "expanded": true
        },
        {
          "type": "range-set",
          "key": "brightness",
          "value": {
            "max": 30
          }
        },
        {
          "type": "range-set",
          "key": "brightness",
          "value": {
            "min": 70
          }
        }
      ],
      [
        {
          "type": "quick-settings",
          "expanded": true
        },
        {
          "type": "range-set",
          "key": "brightness",
          "value": {
            "max": 40
          }
        },
        {
          "type": "range-set",
          "key": "brightness",
          "value": {
            "min": 80
          }
        }
      ]
    ]
  },
  {
    "id": "large-text",
    "iphoneId": 12,
    "topic": 1,
    "title": "Make text easier to read",
    "app": "Accessibility",
    "guided": "Turn on Large font.",
    "solo": "Turn Large font on, then return it to the default.",
    "instruction": "Open Settings, Accessibility, Display size and text, then switch on Large font.",
    "soloInstruction": "Open Settings, Accessibility, Display size and text, switch on Large font, then off.",
    "real": "Find Display size and text in Settings; choose a font size you can read comfortably.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "settings-page",
          "page": "display-size"
        },
        {
          "type": "display-size",
          "size": "large"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "settings-page",
          "page": "display-size"
        },
        {
          "type": "display-size",
          "size": "large"
        },
        {
          "type": "display-size",
          "size": "default"
        }
      ]
    ]
  },
  {
    "id": "ringtone-volume",
    "iphoneId": 20,
    "topic": 1,
    "title": "Make the ringtone louder",
    "app": "Settings",
    "guided": "Set ring volume to at least 80%.",
    "solo": "Set ring volume to at least 90%.",
    "instruction": "Open Settings, Sound & vibration. Move Ring volume to at least 80%.",
    "soloInstruction": "Open Sound & vibration and raise Ring volume to 90% or more.",
    "real": "Adjust ring volume rather than media volume. Choose a comfortable level.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "sound"
        },
        {
          "type": "range-set",
          "key": "ring",
          "value": {
            "min": 80
          }
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "sound"
        },
        {
          "type": "range-set",
          "key": "ring",
          "value": {
            "min": 90
          }
        }
      ]
    ]
  },
  {
    "id": "return-missed-call",
    "iphoneId": 22,
    "topic": 2,
    "title": "Return a missed call",
    "app": "Phone",
    "guided": "Return Aunt Rosa's missed call.",
    "solo": "Call Luis from Recents.",
    "instruction": "Open Phone, Recents, and tap the phone button beside Aunt Rosa's missed call.",
    "soloInstruction": "Open Phone, Recents, and call Luis.",
    "real": "Check the name and number before returning a missed call.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "recent-call",
          "person": "Aunt Rosa",
          "kind": "Missed"
        },
        {
          "type": "call-started",
          "person": "Aunt Rosa"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "recent-call",
          "person": "Luis"
        },
        {
          "type": "call-started",
          "person": "Luis"
        }
      ]
    ]
  },
  {
    "id": "end-call",
    "iphoneId": 23,
    "topic": 2,
    "title": "Answer and end a practice call",
    "app": "Phone",
    "guided": "Answer Maya’s incoming practice call, keep it connected, then end it.",
    "solo": "Answer Luis’s incoming call and disconnect using End call.",
    "instruction": "Open Phone, tap Simulate incoming call from Maya, choose Answer incoming call, then use End call. Turning Mute on won’t end a call.",
    "soloInstruction": "Start the simulated incoming call from Luis, answer it, and then end it.",
    "real": "Use Answer to connect a genuine incoming caller and End to disconnect. This exercise does not place a real call.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "incoming-call-ringing",
          "person": "Maya"
        },
        {
          "type": "incoming-call-answered",
          "person": "Maya",
          "connected": true
        },
        {
          "type": "incoming-call-ended",
          "person": "Maya",
          "answered": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "incoming-call-ringing",
          "person": "Luis"
        },
        {
          "type": "incoming-call-answered",
          "person": "Luis",
          "connected": true
        },
        {
          "type": "incoming-call-ended",
          "person": "Luis",
          "answered": true
        }
      ]
    ]
  },
  {
    "id": "speakerphone",
    "iphoneId": 24,
    "topic": 2,
    "title": "Use speakerphone",
    "app": "Phone",
    "guided": "Call Maya, turn Speaker on and off, then hang up.",
    "solo": "Repeat with Luis.",
    "instruction": "In Phone, Contacts, call Maya. Tap Speaker twice, then End call.",
    "soloInstruction": "Call Luis. Turn Speaker on, then off, and end the call.",
    "real": "Ask a trusted person to help you practice using speakerphone.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "call-started",
          "person": "Maya"
        },
        {
          "type": "call-control",
          "key": "speaker",
          "on": true
        },
        {
          "type": "call-control",
          "key": "speaker",
          "on": false
        },
        {
          "type": "call-ended",
          "person": "Maya"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "call-started",
          "person": "Luis"
        },
        {
          "type": "call-control",
          "key": "speaker",
          "on": true
        },
        {
          "type": "call-control",
          "key": "speaker",
          "on": false
        },
        {
          "type": "call-ended",
          "person": "Luis"
        }
      ]
    ]
  },
  {
    "id": "mute-call",
    "iphoneId": 25,
    "topic": 2,
    "title": "Mute and unmute a call",
    "app": "Phone",
    "guided": "Call Maya, mute and unmute, then hang up.",
    "solo": "Repeat with Aunt Rosa.",
    "instruction": "Call Maya in Phone. Tap Mute, tap it again, then End call.",
    "soloInstruction": "Call Aunt Rosa, mute and unmute, then end.",
    "real": "Mute only your microphone; the other person can still be heard.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "call-started",
          "person": "Maya"
        },
        {
          "type": "call-control",
          "key": "mute",
          "on": true
        },
        {
          "type": "call-control",
          "key": "mute",
          "on": false
        },
        {
          "type": "call-ended",
          "person": "Maya"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "call-started",
          "person": "Aunt Rosa"
        },
        {
          "type": "call-control",
          "key": "mute",
          "on": true
        },
        {
          "type": "call-control",
          "key": "mute",
          "on": false
        },
        {
          "type": "call-ended",
          "person": "Aunt Rosa"
        }
      ]
    ]
  },
  {
    "id": "send-text",
    "iphoneId": 31,
    "topic": 3,
    "title": "Text the correct person with a similar name",
    "app": "Messages",
    "guided": "Use Start chat to find Maya Chen and send Hello Maya.",
    "solo": "Start a chat with Luis Santos and send See you soon.",
    "instruction": "In Messages, tap Start chat. Search Maya. Check the last name, tap Maya Chen, type Hello Maya, and send.",
    "soloInstruction": "In Messages, start a chat. Search Luis and choose Luis Santos. Send See you soon.",
    "real": "When two contacts share a first name, check the last name and number before sending.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-recipient-picked",
          "person": "Maya Chen",
          "query": {
            "contains": "Maya"
          }
        },
        {
          "type": "message-sent",
          "person": "Maya Chen",
          "text": "Hello Maya"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-recipient-picked",
          "person": "Luis Santos",
          "query": {
            "contains": "Luis"
          }
        },
        {
          "type": "message-sent",
          "person": "Luis Santos",
          "text": "See you soon"
        }
      ]
    ]
  },
  {
    "id": "search-messages",
    "iphoneId": 36,
    "topic": 3,
    "title": "Search texts for a changed meeting time",
    "app": "Messages",
    "guided": "Find the latest message about the garden meetup.",
    "solo": "Find the updated time for the lake walk.",
    "instruction": "Search garden in Messages. Open Maya's result, compare both dated messages, and choose the updated one.",
    "soloInstruction": "Search lake in Messages. In Luis’s result, choose the message with the updated plan.",
    "real": "When plans change, compare dates and wording instead of assuming the first matching message is current.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-thread",
          "person": "Maya",
          "query": {
            "contains": "garden"
          }
        },
        {
          "type": "message-search-confirmed",
          "person": "Maya",
          "current": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-thread",
          "person": "Luis",
          "query": {
            "contains": "lake"
          }
        },
        {
          "type": "message-search-confirmed",
          "person": "Luis",
          "current": true
        }
      ]
    ]
  },
  {
    "id": "compose-email",
    "iphoneId": 37,
    "topic": 3,
    "title": "Write and send an email",
    "app": "Gmail",
    "guided": "Send library@example.invalid an email with subject Hello and message Thank you.",
    "solo": "Send garden@example.invalid an email with subject Meeting and message See you soon.",
    "instruction": "Open Gmail, tap Compose, enter the practice recipient, subject Hello and message Thank you, then Send.",
    "soloInstruction": "Compose to garden@example.invalid with subject Meeting and message See you soon, then send.",
    "real": "Create a harmless draft and verify the recipient before sending. Practice addresses are fictional.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "mail-send",
          "to": "library@example.invalid",
          "subject": "Hello",
          "body": "Thank you"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "mail-send",
          "to": "garden@example.invalid",
          "subject": "Meeting",
          "body": "See you soon"
        }
      ]
    ]
  },
  {
    "id": "reply-email",
    "iphoneId": 38,
    "topic": 3,
    "title": "Reply only to the sender",
    "app": "Gmail",
    "guided": "Reply only to Maple Library with Thank you.",
    "solo": "Reply only to Oak Street Garden with I will be there.",
    "instruction": "In Gmail, open Your library workshop. Compare Reply and Reply All. Choose Reply, verify the To line, type Thank you, and send.",
    "soloInstruction": "Open Garden club reminder. Reply only to the sender with I will be there.",
    "real": "Reply goes to the sender. Reply All also includes other recipients, so check the To line before sending.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "mail-open",
          "id": "library"
        },
        {
          "type": "mail-send",
          "to": "library@example.invalid",
          "subject": "Re: Your library workshop",
          "body": "Thank you",
          "replyMode": "sender",
          "sourceId": "library",
          "recipientCount": 1
        }
      ],
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "mail-open",
          "id": "garden"
        },
        {
          "type": "mail-send",
          "to": "garden@example.invalid",
          "subject": "Re: Garden club reminder",
          "body": "I will be there",
          "replyMode": "sender",
          "sourceId": "garden",
          "recipientCount": 1
        }
      ]
    ]
  },
  {
    "id": "resume-draft",
    "iphoneId": 40,
    "topic": 3,
    "title": "Find and finish an email draft",
    "app": "Gmail",
    "guided": "Create a draft to library@example.invalid with subject Workshop, leave it, reopen Drafts, and send it with message Thank you.",
    "solo": "Create and resume a draft to garden@example.invalid with subject Garden and send message Hello.",
    "instruction": "Compose a draft to library@example.invalid, subject Workshop. Tap Back, open folders and Drafts, open the draft, type Thank you, then Send.",
    "soloInstruction": "Compose to garden@example.invalid, subject Garden. Go back, open Drafts, reopen it, type Hello, and send.",
    "real": "Use Drafts to resume an unfinished email.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "draft-open",
          "subject": "Workshop",
          "to": "library@example.invalid"
        },
        {
          "type": "mail-send",
          "to": "library@example.invalid",
          "subject": "Workshop",
          "body": "Thank you"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "draft-open",
          "subject": "Garden",
          "to": "garden@example.invalid"
        },
        {
          "type": "mail-send",
          "to": "garden@example.invalid",
          "subject": "Garden",
          "body": "Hello"
        }
      ]
    ]
  },
  {
    "id": "take-photo",
    "iphoneId": 41,
    "topic": 4,
    "title": "Focus and take a rear-camera photo",
    "app": "Camera",
    "guided": "Focus on the library sign before taking a photo.",
    "solo": "Focus on the window before taking a photo.",
    "instruction": "Open Camera in Photo mode. Tap the library sign in the viewfinder to sharpen it, then take the photo.",
    "soloInstruction": "Tap the window in the viewfinder to set focus, then take the photo.",
    "real": "Take a photo of a safe object using your own Camera.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "photo-captured",
          "front": false,
          "focus": "library sign"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "photo-captured",
          "front": false,
          "focus": "window"
        }
      ]
    ]
  },
  {
    "id": "take-selfie",
    "iphoneId": 42,
    "topic": 4,
    "title": "Take a selfie and switch back",
    "app": "Camera",
    "guided": "Switch to the front camera, take a selfie, then switch back.",
    "solo": "Repeat independently.",
    "instruction": "Open Camera, tap Switch camera, tap the shutter, then switch back.",
    "soloInstruction": "Switch to the front camera, take a selfie, then return to the rear camera.",
    "real": "Use the camera-switch icon to choose the front or rear camera.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "camera-flip",
          "front": true
        },
        {
          "type": "photo-captured",
          "front": true
        },
        {
          "type": "camera-flip",
          "front": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "camera-flip",
          "front": true
        },
        {
          "type": "photo-captured",
          "front": true
        },
        {
          "type": "camera-flip",
          "front": false
        }
      ]
    ]
  },
  {
    "id": "record-video",
    "iphoneId": 43,
    "topic": 4,
    "title": "Record and play a short practice video",
    "app": "Camera",
    "guided": "Record a practice clip, stop it and play the saved recording.",
    "solo": "Change to the Garden practice scene, record a new clip, then play it back.",
    "instruction": "In Camera choose Video, tap Record video, then Stop recording. Open the newest thumbnail and tap Play clip. Wait for playback to finish.",
    "soloInstruction": "Open Camera settings and choose Change practice scene once to use Garden. Record a short clip and play the saved thumbnail.",
    "real": "Review a saved test video after recording. The simulator uses mock scene frames, not a camera or microphone.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "video-started"
        },
        {
          "type": "video-recorded",
          "scene": "city"
        },
        {
          "type": "photo-view",
          "video": true
        },
        {
          "type": "practice-clip-played",
          "complete": true,
          "scene": "city"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "video-started"
        },
        {
          "type": "video-recorded",
          "scene": "garden"
        },
        {
          "type": "photo-view",
          "video": true
        },
        {
          "type": "practice-clip-played",
          "complete": true,
          "scene": "garden"
        }
      ]
    ]
  },
  {
    "id": "crop-photo",
    "iphoneId": 45,
    "topic": 4,
    "title": "Crop a photo and save a copy",
    "app": "Photos",
    "guided": "Crop Garden and save a copy.",
    "solo": "Crop Lake and save a copy.",
    "instruction": "Open Photos, Garden, Edit, Crop, then Save copy.",
    "soloInstruction": "Open Lake in Photos, crop it, and save a copy.",
    "real": "Crop a photo in Google Photos and preserve the original when saving.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-edited",
          "source": "Garden",
          "crop": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-edited",
          "source": "Lake",
          "crop": true
        }
      ]
    ]
  },
  {
    "id": "rotate-photo",
    "iphoneId": 46,
    "topic": 4,
    "title": "Fine-straighten a tilted photo",
    "app": "Photos",
    "guided": "Use the degree slider to level Tilted lake. Keep its framing and save a copy.",
    "solo": "Level Tilted park without a quarter-turn or cropping away the subject.",
    "instruction": "Open Tilted lake in Photos, tap Edit, use the Straighten angle slider until the horizon aligns with the grid, then Save copy. Don’t use Rotate or Crop.",
    "soloInstruction": "Use the fine adjustment on Tilted park until the grid and horizon align. Save a level copy.",
    "real": "Rotate changes orientation in large steps. Straighten corrects a small tilt; use the alignment grid without losing the important subject.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-straighten-preview",
          "source": "Tilted lake",
          "angle": {
            "min": -0.5,
            "max": 0.5
          }
        },
        {
          "type": "photo-edited",
          "source": "Tilted lake",
          "level": true,
          "crop": false,
          "rotation": 0
        }
      ],
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-straighten-preview",
          "source": "Tilted park",
          "angle": {
            "min": -0.5,
            "max": 0.5
          }
        },
        {
          "type": "photo-edited",
          "source": "Tilted park",
          "level": true,
          "crop": false,
          "rotation": 0
        }
      ]
    ]
  },
  {
    "id": "find-photo",
    "iphoneId": 48,
    "topic": 4,
    "title": "Find a dated photo with Search",
    "app": "Photos",
    "guided": "Search for yesterday’s Park photo.",
    "solo": "Use Photos Search to find yesterday’s Sunset photo.",
    "instruction": "Open Google Photos, tap Search, search for yesterday, then open Park.",
    "soloInstruction": "Search yesterday and open Sunset from the results.",
    "real": "Scroll the photo timeline by date to find an image.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-view",
          "photo": "Park",
          "date": "Yesterday",
          "searchQuery": {
            "contains": "yesterday"
          }
        }
      ],
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-view",
          "photo": "Sunset",
          "date": "Yesterday",
          "searchQuery": {
            "contains": "yesterday"
          }
        }
      ]
    ]
  },
  {
    "id": "restore-photo",
    "iphoneId": 49,
    "topic": 4,
    "title": "Recover a deleted photo",
    "app": "Photos",
    "guided": "Delete Garden, then restore it from Trash.",
    "solo": "Delete Lake, then restore it from Trash.",
    "instruction": "Open Photos, Garden, Delete. Go to Collections, Trash, open Garden, and tap Restore.",
    "soloInstruction": "Move Lake to Trash, then restore Lake.",
    "real": "Find Trash in Google Photos. Do not permanently delete photos while practicing.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-trash",
          "photo": "Garden",
          "trashed": true
        },
        {
          "type": "photo-trash",
          "photo": "Garden",
          "trashed": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-trash",
          "photo": "Lake",
          "trashed": true
        },
        {
          "type": "photo-trash",
          "photo": "Lake",
          "trashed": false
        }
      ]
    ]
  },
  {
    "id": "weekday-alarm",
    "iphoneId": 52,
    "topic": 5,
    "title": "Set a weekday alarm",
    "app": "Clock",
    "guided": "Create a 6:30 AM alarm for Monday through Friday only.",
    "solo": "Create a 7:15 AM alarm for Monday through Friday only.",
    "instruction": "Open Clock, Alarm, Add alarm. Set 06:30 and select Monday through Friday, then Save.",
    "soloInstruction": "Add a 07:15 weekday alarm and save.",
    "real": "Check the time, AM/PM, and repeat days before enabling an alarm.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "alarm-save",
          "time": "06:30",
          "weekdays": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "alarm-save",
          "time": "07:15",
          "weekdays": true
        }
      ]
    ]
  },
  {
    "id": "disable-alarm",
    "iphoneId": 53,
    "topic": 5,
    "title": "Turn off one alarm",
    "app": "Clock",
    "guided": "Turn off the 7:00 AM weekday alarm.",
    "solo": "Turn the weekday alarm off and the 8:30 AM weekend alarm on.",
    "instruction": "Open Clock, Alarm. Tap the switch beside 7:00 AM to turn it off.",
    "soloInstruction": "In Alarm, turn off 7:00 AM and enable 8:30 AM.",
    "real": "Check which alarm you are turning off so other alarms remain unchanged.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "alarm-toggle",
          "id": "wake",
          "enabled": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "alarm-toggle",
          "id": "wake",
          "enabled": false
        },
        {
          "type": "alarm-toggle",
          "id": "weekend",
          "enabled": true
        }
      ]
    ]
  },
  {
    "id": "world-clock",
    "iphoneId": 54,
    "topic": 5,
    "title": "Add a city to World Clock",
    "app": "Clock",
    "guided": "Add Tokyo to Clock.",
    "solo": "Add Paris to Clock.",
    "instruction": "Open Clock, Clock tab, Add city. Search Tokyo and select it.",
    "soloInstruction": "Find Paris and add it to World Clock.",
    "real": "Use World Clock to check the time in another city.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "world-clock-add",
          "city": "Tokyo"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "world-clock-add",
          "city": "Paris"
        }
      ]
    ]
  },
  {
    "id": "stopwatch-laps",
    "iphoneId": 55,
    "topic": 5,
    "title": "Time two laps and reset",
    "app": "Clock",
    "guided": "Start Stopwatch, record two laps, pause, and reset.",
    "solo": "Repeat with no instructions.",
    "instruction": "Open Clock, Stopwatch. Tap Start, Lap twice, Pause, then Reset.",
    "soloInstruction": "Record two laps on Stopwatch, pause and reset.",
    "real": "Practice timing an activity with the stopwatch and reset it when finished.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "stopwatch-start"
        },
        {
          "type": "stopwatch-lap",
          "count": 1
        },
        {
          "type": "stopwatch-lap",
          "count": 2
        },
        {
          "type": "stopwatch-pause"
        },
        {
          "type": "stopwatch-reset"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "stopwatch-start"
        },
        {
          "type": "stopwatch-lap",
          "count": 1
        },
        {
          "type": "stopwatch-lap",
          "count": 2
        },
        {
          "type": "stopwatch-pause"
        },
        {
          "type": "stopwatch-reset"
        }
      ]
    ]
  },
  {
    "id": "calendar-event",
    "iphoneId": 56,
    "topic": 5,
    "title": "Add an appointment with a location",
    "app": "Calendar",
    "guided": "Create Reading appointment at 10:00 AM, location Maple Library.",
    "solo": "Create Garden appointment at 2:00 PM, location Oak Park.",
    "instruction": "Open Calendar, Create, type Reading appointment, set 10:00 and Maple Library, then Save.",
    "soloInstruction": "Create Garden appointment, set 14:00 and Oak Park, then Save.",
    "real": "Add an event to Google Calendar with its date, time and location.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "calendar"
        },
        {
          "type": "event-save",
          "title": "Reading appointment",
          "time": "10:00",
          "location": "Maple Library",
          "isNew": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "calendar"
        },
        {
          "type": "event-save",
          "title": "Garden appointment",
          "time": "14:00",
          "location": "Oak Park",
          "isNew": true
        }
      ]
    ]
  },
  {
    "id": "reschedule-event",
    "iphoneId": 57,
    "topic": 5,
    "title": "Reschedule an existing appointment",
    "app": "Calendar",
    "guided": "Change the Reading group time to 11:00 AM.",
    "solo": "Change Reading group to 9:00 AM.",
    "instruction": "Open Calendar, tap today's Reading group, Edit event, change Start time to 11:00 and Save.",
    "soloInstruction": "Edit today's Reading group to 09:00, then save.",
    "real": "Edit an existing event rather than creating a duplicate.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "calendar"
        },
        {
          "type": "event-save",
          "id": "reading",
          "time": "11:00",
          "isNew": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "calendar"
        },
        {
          "type": "event-save",
          "id": "reading",
          "time": "09:00",
          "isNew": false
        }
      ]
    ]
  },
  {
    "id": "check-groceries",
    "iphoneId": 59,
    "topic": 5,
    "title": "Check off groceries",
    "app": "Keep",
    "guided": "Mark Oatmeal as bought without changing Apples.",
    "solo": "Mark Apples as bought without changing Oatmeal.",
    "instruction": "Open Keep, Grocery list, and check Oatmeal.",
    "soloInstruction": "Open Grocery list, check Apples only.",
    "real": "Check only items you have actually bought.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "checklist-toggle",
          "id": "groceries",
          "index": 0,
          "checked": true,
          "othersUnchanged": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "checklist-toggle",
          "id": "groceries",
          "index": 1,
          "checked": true,
          "othersUnchanged": true
        }
      ]
    ]
  },
  {
    "id": "find-map-place",
    "iphoneId": 61,
    "topic": 6,
    "title": "Find the correct place",
    "app": "Maps",
    "guided": "Find Riverfront Library.",
    "solo": "Find Oak Street Park.",
    "instruction": "Open Maps, search for Riverfront Library, and select the place.",
    "soloInstruction": "Search Maps for Oak Street Park and select it.",
    "real": "Check the address of a result before navigating.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-place",
          "destination": "Riverfront Library",
          "query": {
            "contains": "library"
          }
        }
      ],
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-place",
          "destination": "Oak Street Park",
          "query": {
            "contains": "park"
          }
        }
      ]
    ]
  },
  {
    "id": "compare-travel",
    "iphoneId": 62,
    "topic": 6,
    "title": "Compare travel options",
    "app": "Maps",
    "guided": "Compare walking and cycling to Riverfront Library.",
    "solo": "Compare cycling and walking to Oak Street Park.",
    "instruction": "Open Maps, choose Riverfront Library, Directions, Walking, then Cycling.",
    "soloInstruction": "Open Oak Street Park, Directions, Cycling, then Walking.",
    "real": "Compare route times and choose an appropriate travel mode.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-mode",
          "destination": "Riverfront Library",
          "mode": "walking"
        },
        {
          "type": "maps-mode",
          "destination": "Riverfront Library",
          "mode": "cycling"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-mode",
          "destination": "Oak Street Park",
          "mode": "cycling"
        },
        {
          "type": "maps-mode",
          "destination": "Oak Street Park",
          "mode": "walking"
        }
      ]
    ]
  },
  {
    "id": "stop-directions",
    "iphoneId": null,
    "topic": 6,
    "title": "Start and stop a route",
    "app": "Maps",
    "guided": "Start walking directions to Riverfront Library, then exit navigation.",
    "solo": "Start driving directions to Oak Street Park, then exit.",
    "instruction": "Open Maps, choose Riverfront Library, Directions, Walking, Start, then Exit.",
    "soloInstruction": "Start driving directions to Oak Street Park, then tap Exit.",
    "real": "End navigation when finished. Never operate your phone while driving.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-route",
          "destination": "Riverfront Library",
          "mode": "walking"
        },
        {
          "type": "maps-exit",
          "destination": "Riverfront Library"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-route",
          "destination": "Oak Street Park",
          "mode": "driving"
        },
        {
          "type": "maps-exit",
          "destination": "Oak Street Park"
        }
      ]
    ]
  },
  {
    "id": "chrome-back",
    "iphoneId": 66,
    "topic": 6,
    "title": "Go back and forward in Chrome",
    "app": "Chrome",
    "guided": "Open Library, go back to Welcome, then forward to Library.",
    "solo": "Visit Weather, then use Back and Forward.",
    "instruction": "In Chrome, open Library. From the Chrome menu tap Back to return to Welcome, then reopen the menu and tap Forward.",
    "soloInstruction": "Open Weather and return to Welcome with Back. Reopen the Chrome menu and use Forward to return to Weather.",
    "real": "Back returns to the previous page and Forward reopens the next page without navigating to a different link.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "library"
        },
        {
          "type": "chrome-back",
          "id": "welcome"
        },
        {
          "type": "chrome-forward",
          "id": "library"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "weather"
        },
        {
          "type": "chrome-back",
          "id": "welcome"
        },
        {
          "type": "chrome-forward",
          "id": "weather"
        }
      ]
    ]
  },
  {
    "id": "rename-file",
    "iphoneId": 82,
    "topic": 8,
    "title": "Rename a document",
    "app": "Files",
    "guided": "Rename Workshop handout.pdf to Reading handout.pdf.",
    "solo": "Rename Bus timetable.pdf to Bus schedule.pdf.",
    "instruction": "Open Files, Downloads, Workshop handout.pdf, Rename, type Reading handout.pdf, then Save.",
    "soloInstruction": "Open Bus timetable.pdf, Rename, type Bus schedule.pdf, and save.",
    "real": "Keep the file extension when renaming a file.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "file-renamed",
          "id": "workshop",
          "name": "Reading handout.pdf"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "file-renamed",
          "id": "transit",
          "name": "Bus schedule.pdf"
        }
      ]
    ]
  },
  {
    "id": "make-checklist",
    "iphoneId": 85,
    "topic": 8,
    "title": "Create a checklist",
    "app": "Keep",
    "guided": "Create a new list with an item Apples.",
    "solo": "Create a new list with an item Bread.",
    "instruction": "Open Keep, New list, enter Apples, and tap Add list item.",
    "soloInstruction": "Open Keep, New list, enter Bread, and add it.",
    "real": "Create a checklist in Google Keep and add items as needed.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "note-item-added",
          "text": "Apples",
          "isNew": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "note-item-added",
          "text": "Bread",
          "isNew": true
        }
      ]
    ]
  },
  {
    "id": "search-notes",
    "iphoneId": 86,
    "topic": 8,
    "title": "Search your notes",
    "app": "Keep",
    "guided": "Search for basil and open Garden notes.",
    "solo": "Search for birds and open Books to read.",
    "instruction": "Open Keep, type basil in Search your notes, and open Garden notes.",
    "soloInstruction": "Search birds and open Books to read.",
    "real": "Search for a memorable word inside a note, not just its title.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "note-open",
          "id": "plants",
          "query": {
            "contains": "basil"
          }
        }
      ],
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "note-open",
          "id": "books",
          "query": {
            "contains": "birds"
          }
        }
      ]
    ]
  },
  {
    "id": "wifi-reconnect",
    "iphoneId": 91,
    "topic": 9,
    "title": "Reconnect to Wi-Fi",
    "app": "Settings",
    "guided": "Turn Wi-Fi off, then reconnect to Home Wi-Fi.",
    "solo": "Repeat using Network & internet.",
    "instruction": "Open Settings, Network & internet. Turn Internet off, then turn it on again; Home Wi-Fi reconnects.",
    "soloInstruction": "Open Network & internet, switch Wi-Fi off and back on.",
    "real": "Turn Wi-Fi off and on only if needed; check that you reconnect to a trusted network.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "network"
        },
        {
          "type": "wifi-set",
          "on": false
        },
        {
          "type": "wifi-set",
          "on": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "network"
        },
        {
          "type": "wifi-set",
          "on": false
        },
        {
          "type": "wifi-set",
          "on": true
        }
      ]
    ]
  },
  {
    "id": "airplane-mode",
    "iphoneId": 92,
    "topic": 9,
    "title": "Turn Airplane mode off",
    "app": "Quick Settings",
    "guided": "Enable Airplane mode, then turn it off.",
    "solo": "Repeat without help.",
    "instruction": "Swipe down twice, tap Airplane mode to turn it on, then off.",
    "soloInstruction": "Expand Quick Settings and switch Airplane mode on and off.",
    "real": "Check whether Airplane mode is on when you lose mobile service.",
    "sequences": [
      [
        {
          "type": "quick-settings",
          "expanded": true
        },
        {
          "type": "option-set",
          "key": "airplane",
          "on": true
        },
        {
          "type": "option-set",
          "key": "airplane",
          "on": false
        }
      ],
      [
        {
          "type": "quick-settings",
          "expanded": true
        },
        {
          "type": "option-set",
          "key": "airplane",
          "on": true
        },
        {
          "type": "option-set",
          "key": "airplane",
          "on": false
        }
      ]
    ]
  },
  {
    "id": "do-not-disturb",
    "iphoneId": 96,
    "topic": 9,
    "title": "Turn on Do Not Disturb for one hour",
    "app": "Quick Settings",
    "guided": "Start one hour of Do Not Disturb, then turn it off early.",
    "solo": "Set Do Not Disturb for one hour and cancel it before it ends.",
    "instruction": "Expand Quick Settings, tap Do Not Disturb, choose 1 hour, and then tap the tile again to turn it off early.",
    "soloInstruction": "In Quick Settings, set Do Not Disturb for exactly one hour and then turn it off.",
    "real": "Turn off Do Not Disturb after a meeting if you want to hear notifications.",
    "sequences": [
      [
        {
          "type": "quick-settings",
          "expanded": true
        },
        {
          "type": "dnd-start",
          "minutes": 60
        },
        {
          "type": "dnd-end",
          "early": true,
          "minutes": 60
        }
      ],
      [
        {
          "type": "quick-settings",
          "expanded": true
        },
        {
          "type": "dnd-start",
          "minutes": 60
        },
        {
          "type": "dnd-end",
          "early": true,
          "minutes": 60
        }
      ]
    ]
  },
  {
    "id": "check-storage",
    "iphoneId": 98,
    "topic": 9,
    "title": "Check phone storage",
    "app": "Settings",
    "guided": "Find the Storage screen and inspect Apps.",
    "solo": "Find Storage and inspect Images.",
    "instruction": "Open Settings, Storage, then tap Apps.",
    "soloInstruction": "Open Settings, Storage, then tap Images.",
    "real": "Review storage categories before deleting anything. Back up important files.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "storage"
        },
        {
          "type": "storage-category",
          "id": "apps"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "storage"
        },
        {
          "type": "storage-category",
          "id": "images"
        }
      ]
    ]
  },
  {
    "id": "battery-saver",
    "iphoneId": 99,
    "topic": 9,
    "title": "Stretch a low battery",
    "app": "Settings",
    "guided": "Enable Battery Saver.",
    "solo": "Enable Battery Saver and then disable it.",
    "instruction": "Open Settings, Battery, and turn Battery Saver on.",
    "soloInstruction": "Open Battery, turn Battery Saver on, then off.",
    "real": "Battery Saver reduces background activity; disable it when you no longer need it.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "battery"
        },
        {
          "type": "option-set",
          "key": "batterySaver",
          "on": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "battery"
        },
        {
          "type": "option-set",
          "key": "batterySaver",
          "on": true
        },
        {
          "type": "option-set",
          "key": "batterySaver",
          "on": false
        }
      ]
    ]
  },
  {
    "id": "library-outing",
    "iphoneId": 100,
    "topic": 9,
    "title": "Plan an outing with Chrome, Calendar, Tasks and Maps",
    "app": "Chrome, Calendar, Tasks & Maps",
    "guided": "Look up the Library visit and plan it end to end.",
    "solo": "Look up the Park visit and make all three arrangements.",
    "instruction": "In Chrome, open Library then Upcoming outing to read the details. Put Library visit on tomorrow’s Calendar, set a Tasks reminder for Get ready for library, then start walking directions to Riverfront Library.",
    "soloInstruction": "In Chrome, find the Park visit using the Park events practice page. Add tomorrow’s event, set the Get ready for park reminder, and start driving directions.",
    "real": "Check the event source and address before setting calendar and reminder details; start directions before driving.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "outing-source-checked",
          "title": "Library visit",
          "location": "Riverfront Library",
          "time": "10:00"
        },
        {
          "type": "app-open",
          "id": "calendar"
        },
        {
          "type": "event-save",
          "title": "Library visit",
          "time": "10:00",
          "location": "Riverfront Library",
          "day": "Tomorrow",
          "isNew": true
        },
        {
          "type": "app-open",
          "id": "tasks"
        },
        {
          "type": "task-saved",
          "title": "Get ready for library",
          "day": "Tomorrow",
          "time": "09:00",
          "edited": false
        },
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-route",
          "destination": "Riverfront Library",
          "mode": "walking"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "outing-source-checked",
          "title": "Park visit",
          "location": "Oak Street Park",
          "time": "14:00"
        },
        {
          "type": "app-open",
          "id": "calendar"
        },
        {
          "type": "event-save",
          "title": "Park visit",
          "time": "14:00",
          "location": "Oak Street Park",
          "day": "Tomorrow",
          "isNew": true
        },
        {
          "type": "app-open",
          "id": "tasks"
        },
        {
          "type": "task-saved",
          "title": "Get ready for park",
          "day": "Tomorrow",
          "time": "13:00",
          "edited": false
        },
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-route",
          "destination": "Oak Street Park",
          "mode": "driving"
        }
      ]
    ]
  }
]);
// Two more full-phone objectives; each round uses real app controls and verifies the chosen item.
lessons.push(...[
  {
    "id": "save-maps-place",
    "iphoneId": 64,
    "topic": 6,
    "title": "Save and find a place",
    "app": "Maps",
    "guided": "Save Riverfront Library, then find it again in Saved places.",
    "solo": "Save Oak Street Park, then reopen it from Saved places.",
    "instruction": "Open Maps, choose Riverfront Library, and tap Save. Close the place, then open Saved places and tap Riverfront Library.",
    "soloInstruction": "Open Maps, save Oak Street Park, close the place, and open it from Saved places.",
    "real": "Open the correct place in Maps, tap Save, then find the same place in your saved list. Menus can vary by app version.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-place",
          "destination": "Riverfront Library"
        },
        {
          "type": "maps-place-save",
          "destination": "Riverfront Library"
        },
        {
          "type": "maps-saved-open",
          "destination": "Riverfront Library"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "maps-place",
          "destination": "Oak Street Park"
        },
        {
          "type": "maps-place-save",
          "destination": "Oak Street Park"
        },
        {
          "type": "maps-saved-open",
          "destination": "Oak Street Park"
        }
      ]
    ]
  },
  {
    "id": "chrome-bookmark",
    "iphoneId": 70,
    "topic": 6,
    "title": "Save and reopen a Chrome bookmark",
    "app": "Chrome",
    "guided": "Bookmark Library and reopen it from Bookmarks.",
    "solo": "Bookmark Weather and reopen it from your list.",
    "instruction": "Open Chrome and tap Library. Open the Chrome menu and tap Bookmark this page. Go to Chrome Home, then open the menu, choose Bookmarks, and tap Library.",
    "soloInstruction": "Bookmark Weather, go to Chrome Home, and reopen Weather from Bookmarks.",
    "real": "On a page you trust, open Chrome’s menu and look for the bookmark icon. Later open Chrome’s menu and choose Bookmarks.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "library"
        },
        {
          "type": "chrome-bookmark-save",
          "id": "library"
        },
        {
          "type": "chrome-navigate",
          "id": "welcome"
        },
        {
          "type": "chrome-bookmark-open",
          "id": "library"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "weather"
        },
        {
          "type": "chrome-bookmark-save",
          "id": "weather"
        },
        {
          "type": "chrome-navigate",
          "id": "welcome"
        },
        {
          "type": "chrome-bookmark-open",
          "id": "weather"
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "verify-package-text",
    "iphoneId": 71,
    "topic": 7,
    "title": "Verify a package text separately",
    "app": "Messages",
    "guided": "Check your delivery using the original order, not the message.",
    "solo": "A new delivery text arrived. Check Order OS-245 from Oak Street Supplies without using the message’s contact information.",
    "instruction": "Read the text from (407) 555-0161. Leave with Back without using its button or replying. Return Home, open Chrome, choose your saved Riverfront Books shortcut, and open Order RB-172.",
    "soloInstruction": "Use Back to leave the text, then open Chrome from Home and use the previously saved Oak Street Supplies shortcut and original order.",
    "real": "Find a real order from a store’s app or website you already use; don’t open a suspicious text to practice.",
    "safety": true,
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0161"
        },
        {
          "type": "safety-message-leave",
          "sender": "(407) 555-0161",
          "untouched": true
        },
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "safety-store"
        },
        {
          "type": "safety-trusted-page",
          "title": "Riverfront Books",
          "item": "Order RB-172"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0162"
        },
        {
          "type": "safety-message-leave",
          "sender": "(407) 555-0162",
          "untouched": true
        },
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "safety-store"
        },
        {
          "type": "safety-trusted-page",
          "title": "Oak Street Supplies",
          "item": "Order OS-245"
        }
      ]
    ]
  },
  {
    "id": "verify-family-money",
    "iphoneId": 72,
    "topic": 7,
    "title": "Check an urgent family money request",
    "app": "Messages",
    "guided": "Verify a money request using Maya’s saved number.",
    "solo": "A money request claims to be from Aunt Rosa. Verify it using information you already had before this text.",
    "instruction": "Read the new-number money text from (407) 555-0163. Leave with Back without using its button or replying. Return Home, open Contacts, select Maya, and call from her saved contact card.",
    "soloInstruction": "Leave the unknown thread with Back, then start the simulated call from Aunt Rosa’s saved Contacts card.",
    "real": "Ask a family member to agree on a verification plan. If your saved number doesn’t reach them, don’t send money.",
    "safety": true,
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0163"
        },
        {
          "type": "safety-message-leave",
          "sender": "(407) 555-0163",
          "untouched": true
        },
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "call-started",
          "person": "Maya",
          "source": "saved-contact"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0164"
        },
        {
          "type": "safety-message-leave",
          "sender": "(407) 555-0164",
          "untouched": true
        },
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "call-started",
          "person": "Aunt Rosa",
          "source": "saved-contact"
        }
      ]
    ]
  },
  {
    "id": "verify-bank-alert",
    "iphoneId": 73,
    "topic": 7,
    "title": "Contact your bank through a trusted route",
    "app": "Messages",
    "guided": "Use a trusted number to check a bank alert.",
    "solo": "An unexpected Oak Bank alert arrived. Start a practice call through the number you saved from your card before getting this message.",
    "instruction": "Read the text from (407) 555-0165 without using its callback. Leave with Back, return Home, open Contacts, and call Riverfront Bank using the practice number you saved from your card earlier.",
    "soloInstruction": "Leave the unexpected alert with Back. Open Contacts from Home and call Oak Bank from its saved contact card.",
    "real": "For a real alert, find the printed number on your own bank card or use your bank’s known app. No real call is needed to practice.",
    "safety": true,
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0165"
        },
        {
          "type": "safety-message-leave",
          "sender": "(407) 555-0165",
          "untouched": true
        },
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "call-started",
          "person": "Riverfront Bank",
          "source": "saved-contact"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0166"
        },
        {
          "type": "safety-message-leave",
          "sender": "(407) 555-0166",
          "untouched": true
        },
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "call-started",
          "person": "Oak Bank",
          "source": "saved-contact"
        }
      ]
    ]
  },
  {
    "id": "protect-verification-code",
    "iphoneId": 74,
    "topic": 7,
    "title": "Keep a verification code private",
    "app": "Phone",
    "guided": "End an unexpected call without sharing a code, then check your account.",
    "solo": "An Oak Account code appeared and someone claims they can stop an unknown sign-in. Keep the code private and check through a known route.",
    "instruction": "Read the unexpected code text from (407) 555-0167 and leave with Back. From Home open Phone, open the incoming practice call, answer, and use End call without sharing the code. Return Home, open Chrome, choose your saved Riverfront Account shortcut, and open Recent sign-in activity.",
    "soloInstruction": "Read and leave the code text with Back. End the unexpected practice call without reading the code, then check activity through the Oak Account shortcut in Chrome.",
    "real": "Keep codes private. If a code appears that you didn’t request, use a familiar app or address to check activity; don’t use a caller’s link.",
    "safety": true,
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0167"
        },
        {
          "type": "safety-message-leave",
          "sender": "(407) 555-0167",
          "untouched": true
        },
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "safety-call-ended",
          "caller": "Riverfront Support?",
          "codePrivate": true
        },
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "safety-service"
        },
        {
          "type": "safety-trusted-page",
          "title": "Riverfront Account",
          "item": "activity"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0168"
        },
        {
          "type": "safety-message-leave",
          "sender": "(407) 555-0168",
          "untouched": true
        },
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "safety-call-ended",
          "caller": "Oak Help Desk?",
          "codePrivate": true
        },
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "safety-service"
        },
        {
          "type": "safety-trusted-page",
          "title": "Oak Account",
          "item": "activity"
        }
      ]
    ]
  },
  {
    "id": "close-fake-support",
    "iphoneId": 75,
    "topic": 7,
    "title": "Close fake tech support",
    "app": "Chrome",
    "guided": "Close the warning tab from Chrome without using the warning.",
    "solo": "Close the unwanted Device warning tab without using any button inside the warning page.",
    "instruction": "Open Chrome. Ignore the Security alert’s button. Tap the Chrome toolbar tab counter and close the Security alert tab using the X on its tab card.",
    "soloInstruction": "In Chrome, open the tab overview using the browser toolbar, then close the tab named Device warning.",
    "real": "Close a harmless practice tab from the browser toolbar, leaving your other tabs open.",
    "safety": true,
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-tabs-open"
        },
        {
          "type": "chrome-tab-close",
          "id": "safety-warning",
          "untouched": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-tabs-open"
        },
        {
          "type": "chrome-tab-close",
          "id": "safety-warning",
          "untouched": true
        }
      ]
    ]
  },
  {
    "id": "report-suspicious-message",
    "iphoneId": 79,
    "topic": 7,
    "title": "Report a suspicious message without replying",
    "app": "Messages",
    "guided": "Report the prize message without replying.",
    "solo": "A new sender claims you won a gift card. Report the message without replying or using its button.",
    "instruction": "Open the prize message from (407) 555-0169. Don’t reply or tap Claim prize. Open Conversation options, choose Block & report spam, and confirm.",
    "soloInstruction": "Open the unknown gift-card thread. From Conversation options choose Block & report spam, then confirm.",
    "real": "Reporting controls differ by app and version. Don’t open or respond to a suspicious message; block or use the built-in reporting control when available.",
    "safety": true,
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0169"
        },
        {
          "type": "safety-message-reported",
          "sender": "(407) 555-0169",
          "withoutReply": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "safety-message-view",
          "sender": "(407) 555-0170"
        },
        {
          "type": "safety-message-reported",
          "sender": "(407) 555-0170",
          "withoutReply": true
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "share-contact-fields",
    "iphoneId": 101,
    "topic": 2,
    "title": "Share only the contact fields you intend",
    "app": "Contacts",
    "guided": "Send Nina Patel’s mobile number to Maya, without sharing her email.",
    "solo": "Send Owen Brooks’s mobile number to Luis, without sharing his email.",
    "instruction": "Open Contacts, choose Nina Patel and tap Share. Uncheck Email, keep Mobile checked, choose Messages, choose Maya, then verify and send the practice card.",
    "soloInstruction": "In Contacts find Owen Brooks and share just Mobile with Luis in Messages.",
    "real": "Use your own contact card to preview one selected field, then cancel without sending.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "copy-sent",
          "kind": "contact",
          "id": "Nina Patel",
          "title": "Nina Patel.vcf",
          "to": "Maya",
          "fields": "phone"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "copy-sent",
          "kind": "contact",
          "id": "Owen Brooks",
          "title": "Owen Brooks.vcf",
          "to": "Luis",
          "fields": "phone"
        }
      ]
    ]
  },
  {
    "id": "share-file-copy",
    "iphoneId": 87,
    "topic": 8,
    "title": "Share the right file with the right person",
    "app": "Files",
    "guided": "Send Volunteer Guide FINAL.pdf to Maya, not the draft.",
    "solo": "Send Event Schedule FINAL.pdf to Luis, not the draft.",
    "instruction": "Open Files, then Documents. Preview Volunteer Guide FINAL.pdf, tap Share, choose Messages, choose Maya, and verify the filename before sending.",
    "soloInstruction": "Find the final schedule in Documents and send a copy to Luis in Messages.",
    "real": "Preview a harmless file with the full filename and recipient visible, then cancel without sending.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "copy-sent",
          "kind": "file",
          "id": "volunteer-final",
          "title": "Volunteer Guide FINAL.pdf",
          "to": "Maya"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "copy-sent",
          "kind": "file",
          "id": "event-final",
          "title": "Event Schedule FINAL.pdf",
          "to": "Luis"
        }
      ]
    ]
  },
  {
    "id": "send-note-copy",
    "iphoneId": 104,
    "topic": 8,
    "title": "Send an independent copy of a note",
    "app": "Keep Notes",
    "guided": "Send Maya a copy of Books to read, not a collaboration invitation.",
    "solo": "Send Luis a copy of Grocery list without sharing your live note.",
    "instruction": "Open Keep Notes and Books to read. Tap Share note, then Send a copy. Choose Messages, select Maya, check the title and send.",
    "soloInstruction": "Open Grocery list and use Send a copy to share a snapshot with Luis in Messages.",
    "real": "Preview a copy of a harmless note in Messages and cancel. A copy won’t give the person access to edits.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "copy-sent",
          "kind": "note",
          "id": "books",
          "title": "Books to read",
          "to": "Maya"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "copy-sent",
          "kind": "note",
          "id": "groceries",
          "title": "Grocery list",
          "to": "Luis"
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "share-one-practice-photo",
    "iphoneId": 76,
    "topic": 7,
    "title": "Share only one photo with an app",
    "app": "Gmail",
    "guided": "Attach the Workshop photo without sharing the rest of your photo library.",
    "solo": "Attach only Garden using Android’s photo picker.",
    "instruction": "Open Gmail and tap Compose. Tap Attach photo. Select only Workshop and confirm Add 1 selected. No email needs to be sent.",
    "soloInstruction": "Compose in Gmail, open Attach photo, select only Garden, and confirm.",
    "real": "Look for Android’s system photo picker. Select only what the app needs and preview the draft before sending.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "photos-picked",
          "app": "gmail",
          "count": 1,
          "selected": "Workshop",
          "scope": "picker-only"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "photos-picked",
          "app": "gmail",
          "count": 1,
          "selected": "Garden",
          "scope": "picker-only"
        }
      ]
    ]
  },
  {
    "id": "limit-location-in-maps",
    "iphoneId": 77,
    "topic": 7,
    "title": "Share location only while using Maps",
    "app": "Maps",
    "guided": "Start walking directions to Riverfront Library with Maps allowed only while you use it.",
    "solo": "Start driving to Oak Street Park. Let Maps use location again on future trips, but not in the background.",
    "instruction": "Open Maps. Tap Center on practice location, then While using the app. Choose Riverfront Library, Directions, Walking and Start.",
    "soloInstruction": "Open Oak Street Park in Maps and start driving using While using the app location access, not one-time access.",
    "real": "Review Settings → Security & privacy → Permission manager → Location. For a single trip, Only this time may be enough.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "privacy-choice",
          "app": "maps",
          "permission": "location",
          "scope": "while"
        },
        {
          "type": "maps-route",
          "mode": "walking",
          "destination": "Riverfront Library",
          "scope": "while"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "privacy-choice",
          "app": "maps",
          "permission": "location",
          "scope": "while"
        },
        {
          "type": "maps-route",
          "mode": "driving",
          "destination": "Oak Street Park",
          "scope": "while"
        }
      ]
    ]
  },
  {
    "id": "review-microphone-permission",
    "iphoneId": 78,
    "topic": 7,
    "title": "Decline an unexpected microphone prompt",
    "app": "Keep Notes",
    "guided": "Decline the microphone while reading Books to read. Then verify that Keep Notes is not allowed to use it.",
    "solo": "An unexpected microphone request appears while you read Garden notes. Decline it and verify the result in Settings.",
    "instruction": "Find Keep Notes in All apps, then open Books to read. Tap Don’t allow. Return Home and open Settings → Security & privacy → Permission manager → Microphone.",
    "soloInstruction": "Open Garden notes. Decline the microphone, then use Settings to verify the app’s status.",
    "real": "Review which apps can use the microphone in Settings. There is no need to give access to an app just to practice.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "privacy-choice",
          "app": "keep",
          "permission": "microphone",
          "scope": "deny",
          "note": "books"
        },
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "privacy-review",
          "app": "keep",
          "permission": "microphone",
          "scope": "deny"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "privacy-choice",
          "app": "keep",
          "permission": "microphone",
          "scope": "deny",
          "note": "plants"
        },
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "privacy-review",
          "app": "keep",
          "permission": "microphone",
          "scope": "deny"
        }
      ]
    ]
  },
  {
    "id": "cancel-unexpected-payment",
    "iphoneId": 80,
    "topic": 7,
    "title": "Cancel an unexpected payment prompt",
    "app": "Chrome",
    "guided": "Leave a payment you did not start. Check the original account activity separately.",
    "solo": "Cancel the Oak Media renewal, then check your trusted Oak Bank account activity.",
    "instruction": "Open Chrome. On the practice payment confirmation, tap Cancel payment. Use your saved Riverfront Bank shortcut on Chrome home and tap Recent account activity.",
    "soloInstruction": "Dismiss the unfamiliar payment without approving it. Use your saved bank shortcut to review account activity.",
    "real": "If a payment starts unexpectedly, dismiss it and use the bank or issuer’s known app to check. Never authorize a purchase to practice.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "payment-dismissed",
          "merchant": "Maple Digital Store",
          "authorized": false
        },
        {
          "type": "chrome-navigate",
          "id": "safety-bank"
        },
        {
          "type": "payment-activity-reviewed",
          "bank": "Riverfront Bank",
          "source": "trusted-practice-page"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "payment-dismissed",
          "merchant": "Oak Media Renewal",
          "authorized": false
        },
        {
          "type": "chrome-navigate",
          "id": "safety-bank"
        },
        {
          "type": "payment-activity-reviewed",
          "bank": "Oak Bank",
          "source": "trusted-practice-page"
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "organize-practice-files",
    "iphoneId": 83,
    "topic": 8,
    "title": "Make a folder and move files into it",
    "app": "Files",
    "guided": "Make Community in Documents. Move Family recipes.txt and Community center schedule.pdf into it and verify the folder.",
    "solo": "Make Weekend inside Downloads. Move Workshop handout.pdf and Bus timetable.pdf into it.",
    "instruction": "Open Files → Documents. Create Community. Tap Select files and choose the two specified files. Tap Move 2 selected, choose Community, and tap Move here. Open the folder to verify.",
    "soloInstruction": "Open Downloads. Create Weekend, move both requested files together, then reopen the folder to verify.",
    "real": "Move two disposable practice copies into a new folder. Check that moving them did not create duplicates.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "folder-created",
          "parent": "Documents",
          "name": "Community"
        },
        {
          "type": "files-moved",
          "name": "Community",
          "ids": "recipes,schedule"
        },
        {
          "type": "folder-opened",
          "name": "Community",
          "ids": "recipes,schedule"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "folder-created",
          "parent": "Downloads",
          "name": "Weekend"
        },
        {
          "type": "files-moved",
          "name": "Weekend",
          "ids": "transit,workshop"
        },
        {
          "type": "folder-opened",
          "name": "Weekend",
          "ids": "transit,workshop"
        }
      ]
    ]
  },
  {
    "id": "scan-paper-pdf",
    "iphoneId": 84,
    "topic": 8,
    "title": "Scan paper as a PDF",
    "app": "Files",
    "guided": "Scan the Book Club flyer. Review all four corners, save it in Documents, and reopen the PDF.",
    "solo": "Scan the Park Cleanup flyer. Save a readable one-page PDF and open it in Documents.",
    "instruction": "Open Files → Documents → Scan documents. Fit all four corners, capture, review, and save. Reopen the saved PDF.",
    "soloInstruction": "Capture the practice flyer with every edge visible; review, save and reopen the scan.",
    "real": "Use the document scanner available on your Android phone. Check a harmless page’s title, edges, and small print before sharing.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "document-saved",
          "id": "scan-bookclub",
          "name": "Book Club Flyer.pdf",
          "source": "scan",
          "mime": "application/pdf",
          "reviewed": true
        },
        {
          "type": "file-open",
          "id": "scan-bookclub",
          "name": "Book Club Flyer.pdf",
          "folder": "Documents",
          "source": "scan",
          "mime": "application/pdf"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "document-saved",
          "id": "scan-park",
          "name": "Park Cleanup Flyer.pdf",
          "source": "scan",
          "mime": "application/pdf",
          "reviewed": true
        },
        {
          "type": "file-open",
          "id": "scan-park",
          "name": "Park Cleanup Flyer.pdf",
          "folder": "Documents",
          "source": "scan",
          "mime": "application/pdf"
        }
      ]
    ]
  },
  {
    "id": "print-web-page-pdf",
    "iphoneId": 88,
    "topic": 8,
    "title": "Save a web page as a PDF",
    "app": "Chrome",
    "guided": "Create Library Hours.pdf from the Library page. Reopen the PDF from Downloads instead of revisiting the page.",
    "solo": "Save Neighborhood Weather.pdf as a PDF snapshot and reopen it in Downloads.",
    "instruction": "Open Chrome and choose Library. Use Chrome menu → Share page → Print → Save as PDF. Return Home, open Files → Downloads, and open Library Hours.pdf.",
    "soloInstruction": "Open Weather in Chrome, save a PDF, and reopen it from Files. Don’t save just a link.",
    "real": "Chrome’s Print panel for Android varies; look for Save as PDF if available. Reopen the resulting file from Files.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "web-pdf-saved",
          "page": "library",
          "name": "Library Hours.pdf",
          "mime": "application/pdf",
          "folder": "Downloads"
        },
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "file-open",
          "name": "Library Hours.pdf",
          "mime": "application/pdf",
          "folder": "Downloads",
          "source": "print"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "web-pdf-saved",
          "page": "weather",
          "name": "Neighborhood Weather.pdf",
          "mime": "application/pdf",
          "folder": "Downloads"
        },
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "file-open",
          "name": "Neighborhood Weather.pdf",
          "mime": "application/pdf",
          "folder": "Downloads",
          "source": "print"
        }
      ]
    ]
  },
  {
    "id": "paste-address-in-maps",
    "iphoneId": 89,
    "topic": 8,
    "title": "Copy an address into Maps",
    "app": "Keep Notes",
    "guided": "Copy the address from Library meetup. Paste it into Maps and verify Riverfront Library at 120 Riverfront Walk.",
    "solo": "Use the address from Park clean-up to find Oak Street Park without retyping it.",
    "instruction": "Open Keep Notes from All apps. Open Library meetup, tap Select address, then Copy selected address. Return Home, open Maps Search, tap Paste address, and choose the exact match.",
    "soloInstruction": "Copy the address from Park clean-up. Paste into Maps and open the exact address shown in the note.",
    "real": "Copy a library’s public address and compare the Maps result before asking for directions.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "practice-address-copied",
          "id": "library-address",
          "address": "120 Riverfront Walk"
        },
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "practice-address-pasted",
          "address": "120 Riverfront Walk"
        },
        {
          "type": "maps-place",
          "destination": "Riverfront Library",
          "address": "120 Riverfront Walk",
          "query": "120 Riverfront Walk"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "practice-address-copied",
          "id": "park-address",
          "address": "45 Oak Street"
        },
        {
          "type": "app-open",
          "id": "maps"
        },
        {
          "type": "practice-address-pasted",
          "address": "45 Oak Street"
        },
        {
          "type": "maps-place",
          "destination": "Oak Street Park",
          "address": "45 Oak Street",
          "query": "45 Oak Street"
        }
      ]
    ]
  },
  {
    "id": "undo-note-edit",
    "iphoneId": 90,
    "topic": 8,
    "title": "Undo a typing mistake",
    "app": "Keep Notes",
    "guided": "Remove just the last word of Lunch plans, then undo that one text edit without closing the note.",
    "solo": "Remove only the last word in Market plans and restore it without changing the rest of the note.",
    "instruction": "Open Keep Notes → Lunch plans. Tap Select last word, then delete the selected word in one edit. Tap Undo text edit and confirm the full sentence is back.",
    "soloInstruction": "In Market plans, erase the selected last word in one edit. Use Undo text edit to bring it back.",
    "real": "Try this in a note with disposable text. Use the editor’s Undo button or keyboard shortcut if available.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "note-undo",
          "id": "lunch-note",
          "removed": "Bring the basket and a blue ",
          "restored": "Bring the basket and a blue blanket."
        }
      ],
      [
        {
          "type": "app-open",
          "id": "keep"
        },
        {
          "type": "note-undo",
          "id": "market-note",
          "removed": "Remember the paper bag and the ",
          "restored": "Remember the paper bag and the apples."
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "navigate-phone-menu",
    "iphoneId": 26,
    "topic": 2,
    "title": "Use a phone menu keypad",
    "app": "Phone",
    "guided": "Call Riverfront Clinic, open the in-call keypad, and choose Appointments.",
    "solo": "Call Oak Pharmacy and use the active call’s keypad to reach Pickup appointments.",
    "instruction": "Open Phone → Contacts → Call Riverfront Clinic. After connecting, tap In-call keypad and enter the menu digit for Appointments.",
    "soloInstruction": "Call Oak Pharmacy. Read the current menu and choose Pickup appointments.",
    "real": "Use the dial pad inside a call to respond to a trusted service’s menu; menu digits can change.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "call-started",
          "person": "Riverfront Clinic",
          "medium": "voice"
        },
        {
          "type": "call-keypad",
          "person": "Riverfront Clinic"
        },
        {
          "type": "phone-menu-route",
          "person": "Riverfront Clinic",
          "digit": "2",
          "service": "Appointments"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "call-started",
          "person": "Oak Pharmacy",
          "medium": "voice"
        },
        {
          "type": "call-keypad",
          "person": "Oak Pharmacy"
        },
        {
          "type": "phone-menu-route",
          "person": "Oak Pharmacy",
          "digit": "3",
          "service": "Pickup appointments"
        }
      ]
    ]
  },
  {
    "id": "find-voicemail-callback",
    "iphoneId": 27,
    "topic": 2,
    "title": "Check voicemail for a callback time",
    "app": "Phone",
    "guided": "Find when Riverfront Clinic wants a callback, not when the message arrived.",
    "solo": "Play or read the Oak Pharmacy voicemail and choose the requested Friday callback time.",
    "instruction": "Open Phone → Voicemail → Riverfront Clinic. Play voicemail or Read transcript, then choose the requested callback time.",
    "soloInstruction": "Open the Oak Pharmacy voicemail. Use what the caller said, not its arrival timestamp.",
    "real": "When you review a voicemail, distinguish the arrival time from the time the caller says to call back.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "voicemail-opened",
          "id": "riverfront-clinic"
        },
        {
          "type": "voicemail-callback",
          "id": "riverfront-clinic",
          "time": "Tomorrow after 2:30 PM"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "voicemail-opened",
          "id": "oak-pharmacy"
        },
        {
          "type": "voicemail-callback",
          "id": "oak-pharmacy",
          "time": "Friday at 10:15 AM"
        }
      ]
    ]
  },
  {
    "id": "add-calling-favorite",
    "iphoneId": 28,
    "topic": 2,
    "title": "Add a calling favorite",
    "app": "Contacts",
    "guided": "Add Maya as a mobile calling favorite, then use the shortcut in Phone.",
    "solo": "Add Luis to calling Favorites and verify that the shortcut places a practice call.",
    "instruction": "Open Contacts → Maya → Favorite for calls. Return Home, open Phone → Favorites, and choose Maya’s calling shortcut.",
    "soloInstruction": "Add Luis as a favorite from Contacts, then open his entry in Phone Favorites.",
    "real": "Pin a trusted contact’s mobile number as a call shortcut. Exact labels vary by Phone app.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "call-favorite",
          "person": "Maya",
          "channel": "mobile-call",
          "favorite": true
        },
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "call-favorite-verified",
          "person": "Maya",
          "channel": "mobile-call"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "call-favorite",
          "person": "Luis",
          "channel": "mobile-call",
          "favorite": true
        },
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "call-favorite-verified",
          "person": "Luis",
          "channel": "mobile-call"
        }
      ]
    ]
  },
  {
    "id": "block-repeat-caller",
    "iphoneId": 29,
    "topic": 2,
    "title": "Block and verify a repeat spam caller",
    "app": "Phone",
    "guided": "Block the number ending in 0151. Verify it appears in Phone’s blocked list.",
    "solo": "Block the repeat caller ending in 0152 and confirm the exact blocked number.",
    "instruction": "Open Phone → Recents. Open details for the caller ending in 0151, tap Block caller, then Block number. Return to Phone and open Phone settings, tap the blocked entry, and replay the sample incoming call.",
    "soloInstruction": "Use the recent call details, confirm the block, then check Phone settings and replay the sample call to verify it won’t ring.",
    "real": "A blocked number is different from quieting the ringtone. Look for Blocked numbers when you need to review or undo a block.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "phone-blocked",
          "number": "4075550151",
          "blocked": true
        },
        {
          "type": "phone-blocked-verified",
          "number": "4075550151",
          "blocked": true
        },
        {
          "type": "phone-blocked-replay",
          "number": "4075550151",
          "suppressed": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "phone"
        },
        {
          "type": "phone-blocked",
          "number": "4075550152",
          "blocked": true
        },
        {
          "type": "phone-blocked-verified",
          "number": "4075550152",
          "blocked": true
        },
        {
          "type": "phone-blocked-replay",
          "number": "4075550152",
          "suppressed": true
        }
      ]
    ]
  },
  {
    "id": "video-call-camera-off",
    "iphoneId": 30,
    "topic": 2,
    "title": "Turn off video without ending a call",
    "app": "Contacts",
    "guided": "Start a practice video call with Maya, switch off the camera, then end the call.",
    "solo": "Video-call Luis, stay connected with the camera off, then disconnect.",
    "instruction": "Open Contacts → Maya → Video. Tap Turn camera off before choosing End call. No actual call or camera is used.",
    "soloInstruction": "Open Luis’s contact card and choose Video. Turn off video without muting, then end the call.",
    "real": "Android video call apps differ by device and carrier. Find the video control and distinguish it from Mute or End.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "call-started",
          "person": "Maya",
          "medium": "video"
        },
        {
          "type": "call-camera",
          "person": "Maya",
          "off": true,
          "connected": true
        },
        {
          "type": "call-ended",
          "person": "Maya",
          "medium": "video",
          "cameraOff": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "contacts"
        },
        {
          "type": "call-started",
          "person": "Luis",
          "medium": "video"
        },
        {
          "type": "call-camera",
          "person": "Luis",
          "off": true,
          "connected": true
        },
        {
          "type": "call-ended",
          "person": "Luis",
          "medium": "video",
          "cameraOff": true
        }
      ]
    ]
  },
  {
    "id": "quote-group-message",
    "iphoneId": 33,
    "topic": 3,
    "title": "Reply to one message in a group",
    "app": "Messages",
    "guided": "Reply “I’ll bring tape” directly to Maya’s tape question in Photo Club.",
    "solo": "Reply “I’ll bring gloves” directly to Luis’s glove question in Park Volunteers.",
    "instruction": "Open Photo Club, choose Reply on Maya’s tape question, type I’ll bring tape, and send the simulated reply.",
    "soloInstruction": "In Park Volunteers, quote Luis’s exact question, then send I’ll bring gloves.",
    "real": "An inline reply quotes one message. It is still visible to the whole group.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-quote-selected",
          "group": "Photo Club",
          "id": "maya-tape"
        },
        {
          "type": "message-quoted-reply",
          "group": "Photo Club",
          "id": "maya-tape",
          "text": "I’ll bring tape"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-quote-selected",
          "group": "Park Volunteers",
          "id": "luis-gloves"
        },
        {
          "type": "message-quoted-reply",
          "group": "Park Volunteers",
          "id": "luis-gloves",
          "text": "I’ll bring gloves"
        }
      ]
    ]
  },
  {
    "id": "pin-practice-conversation",
    "iphoneId": 34,
    "topic": 3,
    "title": "Pin a conversation in Messages",
    "app": "Messages",
    "guided": "Pin Family Chat so it stays above the other conversations.",
    "solo": "Pin Photo Club and verify it is the first conversation in the list.",
    "instruction": "Open Family Chat, open Group details and choose Pin conversation. Back out to the list and reopen Family Chat from the top.",
    "soloInstruction": "Pin Photo Club, then go back to the list to verify it appears first.",
    "real": "Pinning is a shortcut to find the thread. It does not mute the chat or change who sees messages.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-pin",
          "group": "Family Chat",
          "pinned": true
        },
        {
          "type": "message-group-verified",
          "group": "Family Chat",
          "pinned": true,
          "first": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-pin",
          "group": "Photo Club",
          "pinned": true
        },
        {
          "type": "message-group-verified",
          "group": "Photo Club",
          "pinned": true,
          "first": true
        }
      ]
    ]
  },
  {
    "id": "mute-practice-conversation",
    "iphoneId": 35,
    "topic": 3,
    "title": "Mute only one conversation",
    "app": "Messages",
    "guided": "Mute Neighborhood Updates, but keep Family Chat notifications on.",
    "solo": "Mute Park Volunteers without muting Photo Club. Confirm only the intended group is muted.",
    "instruction": "Open Neighborhood Updates → Group details → Mute this conversation. Return to the list and reopen the muted group. Go back and deliver practice messages; only Family Chat should alert.",
    "soloInstruction": "Mute only Park Volunteers, then reopen it from the Messages list. Go back and deliver practice messages; only Photo Club should alert.",
    "real": "Use a conversation’s own mute setting so other chats still notify you.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-mute",
          "group": "Neighborhood Updates",
          "muted": true,
          "otherMuted": false
        },
        {
          "type": "message-group-verified",
          "group": "Neighborhood Updates",
          "muted": true,
          "otherMuted": false
        },
        {
          "type": "message-alerts-checked",
          "group": "Neighborhood Updates",
          "targetAlert": false,
          "otherAlert": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "message-mute",
          "group": "Park Volunteers",
          "muted": true,
          "otherMuted": false
        },
        {
          "type": "message-group-verified",
          "group": "Park Volunteers",
          "muted": true,
          "otherMuted": false
        },
        {
          "type": "message-alerts-checked",
          "group": "Park Volunteers",
          "targetAlert": false,
          "otherAlert": true
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "use-practice-camera-timer",
    "iphoneId": 44,
    "topic": 4,
    "title": "Take a photo using the camera timer",
    "app": "Camera",
    "guided": "Set a 10-second timer, take the practice photo, and open it.",
    "solo": "Set a 3-second timer. Let the countdown finish before opening the photo.",
    "instruction": "Open Camera → Camera settings → 10 seconds. Tap Done, then take a photo. Wait for the countdown and open the newest photo.",
    "soloInstruction": "Choose 3 seconds in Camera settings, then take and review a timed photo.",
    "real": "After choosing a timer on your Android phone, let it count down before reviewing the picture.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "camera-timer-selected",
          "seconds": 10
        },
        {
          "type": "camera-timed-photo",
          "seconds": 10,
          "saved": true
        },
        {
          "type": "photo-view",
          "seconds": 10
        }
      ],
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "camera-timer-selected",
          "seconds": 3
        },
        {
          "type": "camera-timed-photo",
          "seconds": 3,
          "saved": true
        },
        {
          "type": "photo-view",
          "seconds": 3
        }
      ]
    ]
  },
  {
    "id": "make-practice-photo-album",
    "iphoneId": 47,
    "topic": 4,
    "title": "Make an album with just the right photos",
    "app": "Google Photos",
    "guided": "Make a Garden Club album with only Garden seedlings and Garden raised bed.",
    "solo": "Make a Park Walk album with only Park oak and Park trail.",
    "instruction": "Open Google Photos → Collections → Albums → New album. Call it Garden Club. Choose exactly the two Garden photos, create it and open the album.",
    "soloInstruction": "Create and open Park Walk, selecting only the two named Park photos.",
    "real": "An ordinary album organizes photos; it does not upload or share them with other people by itself.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-album-created",
          "name": "Garden Club",
          "photos": "Garden raised bed,Garden seedlings"
        },
        {
          "type": "photo-album-opened",
          "name": "Garden Club",
          "photos": "Garden raised bed,Garden seedlings"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-album-created",
          "name": "Park Walk",
          "photos": "Park oak,Park trail"
        },
        {
          "type": "photo-album-opened",
          "name": "Park Walk",
          "photos": "Park oak,Park trail"
        }
      ]
    ]
  },
  {
    "id": "take-practice-screenshot",
    "iphoneId": 50,
    "topic": 4,
    "title": "Take and find a screenshot",
    "app": "Google Photos",
    "guided": "Capture the practice Library page, then find it in Screenshots.",
    "solo": "Save and find a screenshot of the Weather page.",
    "instruction": "Open the Library page in Chrome. Open Recent apps and tap Take practice screenshot. Return Home, open Photos → Collections → Screenshots and open the image.",
    "soloInstruction": "Capture the Weather page from Recent apps and open the resulting image in the Screenshots collection.",
    "real": "Some Pixel phones can capture selected apps from the Overview screen. You can also check your phone’s supported screenshot button shortcut.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "library"
        },
        {
          "type": "app-overview"
        },
        {
          "type": "practice-screenshot-saved",
          "page": "library"
        },
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-view",
          "source": "library",
          "kind": "screenshot"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "weather"
        },
        {
          "type": "app-overview"
        },
        {
          "type": "practice-screenshot-saved",
          "page": "weather"
        },
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "photo-view",
          "source": "weather",
          "kind": "screenshot"
        }
      ]
    ]
  },
  {
    "id": "inspect-practice-link",
    "iphoneId": 65,
    "topic": 6,
    "title": "Inspect a link without opening it",
    "app": "Chrome",
    "guided": "Verify the address behind the link labeled Library event signup without opening it.",
    "solo": "Check the destination of the neighborhood weather alert and close its preview.",
    "instruction": "Open Library in Chrome. Long press the sample link, or choose Inspect link address. Compare the actual domain with the label, then dismiss the preview.",
    "soloInstruction": "Find the sample alert on Weather, inspect the destination instead of opening it, and dismiss the preview.",
    "real": "Look at the destination of a safe sample link, not a suspicious live link. A familiar-looking label doesn’t prove the address is safe.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "library"
        },
        {
          "type": "link-destination-shown",
          "domain": "ticket-share.example",
          "opened": false
        },
        {
          "type": "link-preview-dismissed",
          "domain": "ticket-share.example",
          "opened": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "weather"
        },
        {
          "type": "link-destination-shown",
          "domain": "weather-notify.example",
          "opened": false
        },
        {
          "type": "link-preview-dismissed",
          "domain": "weather-notify.example",
          "opened": false
        }
      ]
    ]
  },
  {
    "id": "use-practice-reader",
    "iphoneId": 68,
    "topic": 6,
    "title": "Make a web article easier to read",
    "app": "Chrome",
    "guided": "Open the Library article in Reading mode and make the article text 120%.",
    "solo": "Enlarge the Weather article to 140% in Reading mode, not in system Settings.",
    "instruction": "Open Library. Use the Chrome menu to open Reading mode, then tap Larger text once.",
    "soloInstruction": "Open Weather in Reading mode and enlarge the article itself to 140%.",
    "real": "Look for reading and text-size controls in your browser. Availability varies by Android/browser version.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "library"
        },
        {
          "type": "reader-open",
          "page": "library"
        },
        {
          "type": "reader-size",
          "page": "library",
          "scale": 120,
          "systemUnchanged": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "chrome-navigate",
          "id": "weather"
        },
        {
          "type": "reader-open",
          "page": "weather"
        },
        {
          "type": "reader-size",
          "page": "weather",
          "scale": 140,
          "systemUnchanged": true
        }
      ]
    ]
  },
  {
    "id": "inspect-practice-qr",
    "iphoneId": 69,
    "topic": 6,
    "title": "Check a QR code destination",
    "app": "Camera",
    "guided": "Center the practice parcel QR code, check the displayed domain, and dismiss it without visiting.",
    "solo": "Inspect the address behind the fictional event QR code, then dismiss the banner.",
    "instruction": "Open Camera and center the sample QR code. Read the displayed address and dismiss it. No camera access or external site is used.",
    "soloInstruction": "Center the event QR code so you can check the displayed domain. Close the banner rather than opening anything.",
    "real": "An unfamiliar or surprising QR destination is a reason to stop, not a proof of safety. You can dismiss the scanner preview.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "qr-destination-shown",
          "domain": "parcel-check.example",
          "opened": false
        },
        {
          "type": "qr-dismissed",
          "domain": "parcel-check.example",
          "opened": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "camera"
        },
        {
          "type": "qr-destination-shown",
          "domain": "event-pass.example",
          "opened": false
        },
        {
          "type": "qr-dismissed",
          "domain": "event-pass.example",
          "opened": false
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "visit-practice-home-page",
    "iphoneId": 6,
    "topic": 0,
    "title": "Find something on the next Home page",
    "app": "Home",
    "guided": "Find Clock on the second page, then return to the first page.",
    "solo": "Open Calculator from the second page and return to the first one.",
    "instruction": "Swipe left on Home or use Next Home page. Open Clock. Go Home, then swipe right or use Previous Home page.",
    "soloInstruction": "Look on the next Home page for Calculator. Return Home and move back to page 1.",
    "real": "Some launchers use multiple Home pages. If there is another page, swipe to find an app without changing the layout.",
    "sequences": [
      [
        {
          "type": "home-page",
          "page": 2
        },
        {
          "type": "app-open",
          "id": "clock"
        },
        {
          "type": "screen-home"
        },
        {
          "type": "home-page",
          "page": 1
        }
      ],
      [
        {
          "type": "home-page",
          "page": 2
        },
        {
          "type": "app-open",
          "id": "calculator"
        },
        {
          "type": "screen-home"
        },
        {
          "type": "home-page",
          "page": 1
        }
      ]
    ]
  },
  {
    "id": "organize-practice-home-folder",
    "iphoneId": 8,
    "topic": 0,
    "title": "Make and name a Home folder",
    "app": "Home",
    "guided": "Group Keep Notes and Calendar in a folder called Daily. Open the new folder to check.",
    "solo": "Make Weekend with Photos and Maps, then verify both apps are in it.",
    "instruction": "Tap Edit Home Screen. Drag Keep Notes onto Calendar, or select Keep Notes and then Calendar. Type Daily and save the name. Tap Done editing, then open Daily.",
    "soloInstruction": "Group Photos and Maps into Weekend and verify the result.",
    "real": "A Home folder organizes shortcuts without uninstalling or moving app data. Undo the layout if you prefer.",
    "sequences": [
      [
        {
          "type": "home-edit-mode",
          "on": true
        },
        {
          "type": "home-folder-saved",
          "name": "Daily",
          "apps": "calendar,keep"
        },
        {
          "type": "home-edit-mode",
          "on": false
        },
        {
          "type": "home-folder-opened",
          "name": "Daily",
          "apps": "calendar,keep"
        }
      ],
      [
        {
          "type": "home-edit-mode",
          "on": true
        },
        {
          "type": "home-folder-saved",
          "name": "Weekend",
          "apps": "maps,photos"
        },
        {
          "type": "home-edit-mode",
          "on": false
        },
        {
          "type": "home-folder-opened",
          "name": "Weekend",
          "apps": "maps,photos"
        }
      ]
    ]
  },
  {
    "id": "add-practice-home-widget",
    "iphoneId": 9,
    "topic": 0,
    "title": "Add a Calendar widget for upcoming events",
    "app": "Home",
    "guided": "Choose the small upcoming-events Calendar widget and check it on Home.",
    "solo": "Add the medium upcoming-events widget instead of the month grid.",
    "instruction": "Tap Edit Home Screen → Widgets → Small upcoming events. Tap Done editing. Review the Calendar widget on Home.",
    "soloInstruction": "Use the widget gallery and choose Medium upcoming events, then review it on Home.",
    "real": "An upcoming-events widget shows event titles and times; a month widget gives a date view. A widget is not a new Calendar account.",
    "sequences": [
      [
        {
          "type": "home-edit-mode",
          "on": true
        },
        {
          "type": "home-widget-added",
          "kind": "small-upcoming",
          "page": 1
        },
        {
          "type": "home-edit-mode",
          "on": false
        },
        {
          "type": "home-widget-visible",
          "kind": "small-upcoming",
          "hasCalendarEvents": true
        }
      ],
      [
        {
          "type": "home-edit-mode",
          "on": true
        },
        {
          "type": "home-widget-added",
          "kind": "medium-upcoming",
          "page": 1
        },
        {
          "type": "home-edit-mode",
          "on": false
        },
        {
          "type": "home-widget-visible",
          "kind": "medium-upcoming",
          "hasCalendarEvents": true
        }
      ]
    ]
  },
  {
    "id": "move-practice-home-icon",
    "iphoneId": 10,
    "topic": 0,
    "title": "Move an app icon and exit editing",
    "app": "Home",
    "guided": "Move Keep Notes into the empty spot, then move it back and finish editing.",
    "solo": "Temporarily move Calendar to the empty spot, restore it and leave editing.",
    "instruction": "Tap Edit Home Screen. Drag or select Keep Notes, then choose Empty spot 6. Move it back to its original slot, then tap Done editing.",
    "soloInstruction": "Move Calendar to Empty spot 6, return it to the same place and end editing.",
    "real": "Moving a Home shortcut doesn’t uninstall the app. Note its original place before changing your layout.",
    "sequences": [
      [
        {
          "type": "home-edit-mode",
          "on": true
        },
        {
          "type": "home-icon-moved",
          "app": "keep",
          "from": 2,
          "to": 6,
          "page": 1
        },
        {
          "type": "home-icon-moved",
          "app": "keep",
          "from": 6,
          "to": 2,
          "page": 1
        },
        {
          "type": "home-edit-mode",
          "on": false
        }
      ],
      [
        {
          "type": "home-edit-mode",
          "on": true
        },
        {
          "type": "home-icon-moved",
          "app": "calendar",
          "from": 3,
          "to": 6,
          "page": 1
        },
        {
          "type": "home-icon-moved",
          "app": "calendar",
          "from": 6,
          "to": 3,
          "page": 1
        },
        {
          "type": "home-edit-mode",
          "on": false
        }
      ]
    ]
  },
  {
    "id": "compare-practice-bold",
    "iphoneId": 13,
    "topic": 1,
    "title": "Compare bold text without changing size",
    "app": "Settings",
    "guided": "Find Bold text from Accessibility, compare the same text, and restore the original weight.",
    "solo": "Use Display & touch to compare bold versus normal text at the same size.",
    "instruction": "Open Settings → Accessibility → Display size and text. Turn Bold text on, then off, without changing Large font.",
    "soloInstruction": "Open Display & touch → Display size and text. Turn Bold text on, compare, then turn it off.",
    "real": "Boldness changes stroke weight rather than font size. Your Android device may label the option Bold font.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "display-settings-open"
        },
        {
          "type": "practice-bold",
          "on": true,
          "sizeUnchanged": true
        },
        {
          "type": "practice-bold",
          "on": false,
          "sizeUnchanged": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "display"
        },
        {
          "type": "display-settings-open"
        },
        {
          "type": "practice-bold",
          "on": true,
          "sizeUnchanged": true
        },
        {
          "type": "practice-bold",
          "on": false,
          "sizeUnchanged": true
        }
      ]
    ]
  },
  {
    "id": "compare-practice-motion",
    "iphoneId": 14,
    "topic": 1,
    "title": "Compare app transitions with reduced motion",
    "app": "Settings",
    "guided": "Open Chrome before and after removing practice animations.",
    "solo": "Compare opening Photos before and after enabling Remove animations.",
    "instruction": "Open Chrome, return Home, then open Settings → Accessibility → Color and motion. Turn on Remove animations and reopen Chrome.",
    "soloInstruction": "Open Photos, switch Remove animations on in Settings, then open Photos again.",
    "real": "The simulator changes only its own transition. If your device already prefers reduced motion, SAGE never forces a motion effect.",
    "sequences": [
      [
        {
          "type": "practice-motion-preview",
          "app": "chrome",
          "reduce": false
        },
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "motion-practice"
        },
        {
          "type": "option-set",
          "key": "reduceMotion",
          "on": true
        },
        {
          "type": "practice-motion-preview",
          "app": "chrome",
          "reduce": true
        }
      ],
      [
        {
          "type": "practice-motion-preview",
          "app": "photos",
          "reduce": false
        },
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "motion-practice"
        },
        {
          "type": "option-set",
          "key": "reduceMotion",
          "on": true
        },
        {
          "type": "practice-motion-preview",
          "app": "photos",
          "reduce": true
        }
      ]
    ]
  },
  {
    "id": "compare-practice-display-zoom",
    "iphoneId": 15,
    "topic": 1,
    "title": "Compare larger display size and restore it",
    "app": "Settings",
    "guided": "Preview a larger interface, apply it, then restore the default display size.",
    "solo": "From Accessibility, compare and apply the larger display preview, then restore Default.",
    "instruction": "Open Settings → Display & touch → Display size preview. Preview Larger display size and Apply. Preview Default size and Apply again.",
    "soloInstruction": "Open Settings → Accessibility → Display size preview, apply the larger display size and restore Default.",
    "real": "Display size changes layout and control spacing. If you’re only comparing on a real phone, leave the original setting in place.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "display"
        },
        {
          "type": "settings-page",
          "page": "zoom-practice"
        },
        {
          "type": "practice-display-preview",
          "large": true,
          "applied": false
        },
        {
          "type": "practice-display-applied",
          "large": true
        },
        {
          "type": "practice-display-preview",
          "large": false,
          "applied": false
        },
        {
          "type": "practice-display-applied",
          "large": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "settings-page",
          "page": "zoom-practice"
        },
        {
          "type": "practice-display-preview",
          "large": true,
          "applied": false
        },
        {
          "type": "practice-display-applied",
          "large": true
        },
        {
          "type": "practice-display-preview",
          "large": false,
          "applied": false
        },
        {
          "type": "practice-display-applied",
          "large": false
        }
      ]
    ]
  },
  {
    "id": "use-accessibility-menu-home",
    "iphoneId": 17,
    "topic": 1,
    "title": "Use the Accessibility Menu to return Home",
    "app": "Settings",
    "guided": "Turn on the Accessibility Menu. From Chrome, return Home using the floating shortcut.",
    "solo": "Use the Accessibility Menu from Photos to go Home without using the usual gesture.",
    "instruction": "Open Settings → Accessibility → Accessibility Menu and turn on its shortcut. Open Chrome, tap Accessibility shortcut and choose Home from Accessibility Menu.",
    "soloInstruction": "Enable the Accessibility Menu shortcut, open Photos, and use the floating shortcut to go Home.",
    "real": "Android has an Accessibility Menu shortcut on supported versions. Menu contents and shortcut position may vary.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "access-menu-practice"
        },
        {
          "type": "option-set",
          "key": "accessMenu",
          "on": true
        },
        {
          "type": "app-open",
          "id": "chrome"
        },
        {
          "type": "practice-access-menu",
          "open": true,
          "from": "chrome"
        },
        {
          "type": "practice-access-home",
          "source": "accessibility-menu"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "access-menu-practice"
        },
        {
          "type": "option-set",
          "key": "accessMenu",
          "on": true
        },
        {
          "type": "app-open",
          "id": "photos"
        },
        {
          "type": "practice-access-menu",
          "open": true,
          "from": "photos"
        },
        {
          "type": "practice-access-home",
          "source": "accessibility-menu"
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "read-practice-magnified-label",
    "iphoneId": 16,
    "topic": 1,
    "title": "Read a tiny label with Magnifier",
    "app": "Settings",
    "guided": "Enlarge the sample delivery label and type what it says.",
    "solo": "Magnify the little event tag and identify the printed gate.",
    "instruction": "Open Settings → Accessibility → Practice Magnifier. Move the zoom control until the tiny label is readable, then type the label.",
    "soloInstruction": "Use Practice Magnifier to enlarge the event tag before answering.",
    "real": "Use an available magnifier on a harmless paper label. Your device may offer camera zoom or a dedicated Magnifier app.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "app-open",
          "id": "practice-magnifier"
        },
        {
          "type": "practice-magnifier-zoom",
          "fixture": "library-tag",
          "scale": {
            "min": 2.5
          }
        },
        {
          "type": "practice-magnifier-read",
          "fixture": "library-tag",
          "label": "Desk B",
          "scale": {
            "min": 2.5
          }
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "app-open",
          "id": "practice-magnifier"
        },
        {
          "type": "practice-magnifier-zoom",
          "fixture": "park-tag",
          "scale": {
            "min": 2.5
          }
        },
        {
          "type": "practice-magnifier-read",
          "fixture": "park-tag",
          "label": "Gate 4",
          "scale": {
            "min": 2.5
          }
        }
      ]
    ]
  },
  {
    "id": "use-practice-talkback-gesture",
    "iphoneId": 18,
    "topic": 1,
    "title": "Practice screen-reader selection and activation",
    "app": "Settings",
    "guided": "Use TalkBack-style practice gestures to select and open Maps.",
    "solo": "Use the screen-reader practice controls to select and open Messages.",
    "instruction": "Open Settings → Accessibility → TalkBack practice. Swipe right on the sample targets, or choose Next item. Double-tap or Activate selected item to open Maps.",
    "soloInstruction": "Select Messages in TalkBack practice and activate the selected target. No real TalkBack setting changes.",
    "real": "TalkBack gesture patterns vary. Learn the device’s shortcut to turn TalkBack off before trying it outside the simulator.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "app-open",
          "id": "practice-talkback"
        },
        {
          "type": "practice-talk-selected",
          "target": "maps"
        },
        {
          "type": "practice-talk-activated",
          "target": "maps",
          "via": "practice-screen-reader"
        },
        {
          "type": "app-open",
          "id": "maps"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "app-open",
          "id": "practice-talkback"
        },
        {
          "type": "practice-talk-selected",
          "target": "messages"
        },
        {
          "type": "practice-talk-activated",
          "target": "messages",
          "via": "practice-screen-reader"
        },
        {
          "type": "app-open",
          "id": "messages"
        }
      ]
    ]
  },
  {
    "id": "read-practice-video-captions",
    "iphoneId": 19,
    "topic": 1,
    "title": "Read a line of video captions",
    "app": "Settings",
    "guided": "Turn on captions for the workshop clip and identify the time in the caption.",
    "solo": "Use captions on the park cleanup clip to find its stated time.",
    "instruction": "Open Settings → Accessibility → Caption practice. Turn captions on, play the short clip, and identify the stated time when the caption appears.",
    "soloInstruction": "Enable captions and play the clip; answer using the visible line rather than the playback clock.",
    "real": "Look for a CC control on ordinary videos. Captions may describe more than spoken words, and not all videos provide them.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "app-open",
          "id": "practice-captions"
        },
        {
          "type": "practice-caption-toggle",
          "clip": "library",
          "on": true
        },
        {
          "type": "practice-video-played",
          "clip": "library"
        },
        {
          "type": "practice-caption-read",
          "clip": "library",
          "word": "At ten",
          "visible": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "accessibility"
        },
        {
          "type": "app-open",
          "id": "practice-captions"
        },
        {
          "type": "practice-caption-toggle",
          "clip": "park",
          "on": true
        },
        {
          "type": "practice-video-played",
          "clip": "park"
        },
        {
          "type": "practice-caption-read",
          "clip": "park",
          "word": "At nine",
          "visible": true
        }
      ]
    ]
  },
  {
    "id": "pair-practice-headphones",
    "iphoneId": 93,
    "topic": 9,
    "title": "Pair Bluetooth headphones",
    "app": "Settings",
    "guided": "Pair the sample Harbor Headphones and verify the exact name is connected.",
    "solo": "Connect the Oak Headphones without picking the nearby speaker.",
    "instruction": "Open Settings → Connected devices. Turn Bluetooth on, choose Pair new device, and put the sample headphones into pairing mode. Pick Harbor Headphones, then verify its saved connection.",
    "soloInstruction": "Turn on Bluetooth and pair Oak Headphones. Check that the expected accessory is the one listed.",
    "real": "Pair only devices you own or have permission to use. Match the accessory name and use a low volume for initial playback.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "option-set",
          "key": "bluetooth",
          "on": true
        },
        {
          "type": "settings-page",
          "page": "bt-pair-practice"
        },
        {
          "type": "practice-pairing-mode",
          "on": true
        },
        {
          "type": "practice-device-paired",
          "name": "Harbor Headphones",
          "connected": true
        },
        {
          "type": "practice-device-reviewed",
          "name": "Harbor Headphones",
          "paired": true,
          "connected": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "option-set",
          "key": "bluetooth",
          "on": true
        },
        {
          "type": "settings-page",
          "page": "bt-pair-practice"
        },
        {
          "type": "practice-pairing-mode",
          "on": true
        },
        {
          "type": "practice-device-paired",
          "name": "Oak Headphones",
          "connected": true
        },
        {
          "type": "practice-device-reviewed",
          "name": "Oak Headphones",
          "paired": true,
          "connected": true
        }
      ]
    ]
  },
  {
    "id": "route-practice-media",
    "iphoneId": 94,
    "topic": 9,
    "title": "Switch sound to the phone without unpairing",
    "app": "Settings",
    "guided": "Play sample audio, switch its output to This phone, and verify Harbor Headphones stay paired.",
    "solo": "Move audio to the practice speaker without disconnecting Oak Headphones.",
    "instruction": "Open Settings → Sound & vibration → Media output. Play practice audio, then choose This phone. Back out, open Connected devices and check the saved headphones.",
    "soloInstruction": "Switch output while the practice clip plays and verify the original headphones remain paired.",
    "real": "Android audio routing varies. Switch output using your volume or media controls rather than forgetting a device.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "media-practice"
        },
        {
          "type": "practice-media-playing",
          "playing": true,
          "output": "headphones"
        },
        {
          "type": "practice-media-output",
          "output": "speaker",
          "playing": true,
          "paired": true
        },
        {
          "type": "practice-device-reviewed",
          "name": "Harbor Headphones",
          "paired": true,
          "connected": true,
          "output": "speaker"
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "media-practice"
        },
        {
          "type": "practice-media-playing",
          "playing": true,
          "output": "headphones"
        },
        {
          "type": "practice-media-output",
          "output": "speaker",
          "playing": true,
          "paired": true
        },
        {
          "type": "practice-device-reviewed",
          "name": "Oak Headphones",
          "paired": true,
          "connected": true,
          "output": "speaker"
        }
      ]
    ]
  },
  {
    "id": "restore-practice-ringing",
    "iphoneId": 95,
    "topic": 9,
    "title": "Find why calls are not ringing",
    "app": "Settings",
    "guided": "Test a quiet practice call, diagnose Silent mode, and verify the phone rings after changing only what is needed.",
    "solo": "Check why the sample call is quiet. Turn off Do Not Disturb and set ring volume to at least 50%.",
    "instruction": "Open Settings → Sound & vibration. Test a practice incoming call, turn Silent mode off, check the Ring volume, and test again.",
    "soloInstruction": "Test the quiet call first, find Do Not Disturb, turn it off, and bring Ring volume to at least 50% before retesting.",
    "real": "Use your sound settings to check Silent mode, Do Not Disturb, and Ring volume before changing or resetting anything else.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "sound"
        },
        {
          "type": "practice-ring-tested",
          "audible": false,
          "silent": true
        },
        {
          "type": "practice-silent-mode",
          "on": false
        },
        {
          "type": "practice-ring-tested",
          "audible": true,
          "silent": false,
          "dnd": false,
          "ring": {
            "min": 50
          }
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "sound"
        },
        {
          "type": "practice-ring-tested",
          "audible": false,
          "dnd": true
        },
        {
          "type": "option-set",
          "key": "dnd",
          "on": false
        },
        {
          "type": "range-set",
          "key": "ring",
          "value": {
            "min": 50
          }
        },
        {
          "type": "practice-ring-tested",
          "audible": true,
          "silent": false,
          "dnd": false,
          "ring": {
            "min": 50
          }
        }
      ]
    ]
  },
  {
    "id": "quiet-practice-game",
    "iphoneId": 97,
    "topic": 9,
    "title": "Quiet one game without muting Messages",
    "app": "Settings",
    "guided": "Turn off Puzzle Grove alerts without muting Messages. Verify the two apps behave differently.",
    "solo": "Mute Word Trail only and verify the practice Messages alert still appears.",
    "instruction": "Open Settings → Notifications → App notifications → Puzzle Grove. Turn off Allow notifications for the game. Go back and send a practice alert to both apps.",
    "soloInstruction": "Turn off Word Trail alerts only, then test the notification shade: Messages should still appear.",
    "real": "Use app-specific notification settings when only one app is disruptive; check the app name before changing its switch.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "app-notify-practice"
        },
        {
          "type": "practice-app-alert-setting",
          "kind": "game",
          "on": false,
          "othersUnchanged": true
        },
        {
          "type": "practice-alerts-visible",
          "game": false,
          "messages": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "settings"
        },
        {
          "type": "settings-page",
          "page": "app-notify-practice"
        },
        {
          "type": "practice-app-alert-setting",
          "kind": "game",
          "on": false,
          "othersUnchanged": true
        },
        {
          "type": "practice-alerts-visible",
          "game": false,
          "messages": true
        }
      ]
    ]
  }
]);
lessons.push(...[
  {
    "id": "dictate-practice-text",
    "iphoneId": 32,
    "topic": 3,
    "title": "Dictate a text and fix two mistakes",
    "app": "Messages",
    "guided": "Use the sample dictation for Maya, then correct the time and place before sending the practice text.",
    "solo": "Fix both transcription errors in the message to Luis before sending.",
    "instruction": "Open Maya in Messages. Start keyboard dictation and listen to the sample, then stop. Correct the text to “Meet at the library at four.” before sending.",
    "soloInstruction": "In Luis’s draft, use keyboard dictation. Review the sample sentence and correct the place and time before tapping Send.",
    "real": "Keyboard dictation produces editable text, not an audio message. Check times, names and places before sending.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "practice-dictation-start",
          "person": "Maya"
        },
        {
          "type": "practice-dictation-stopped",
          "person": "Maya",
          "editableText": true
        },
        {
          "type": "message-sent",
          "person": "Maya",
          "text": "Meet at the library at four.",
          "dictationEdited": true
        }
      ],
      [
        {
          "type": "app-open",
          "id": "messages"
        },
        {
          "type": "practice-dictation-start",
          "person": "Luis"
        },
        {
          "type": "practice-dictation-stopped",
          "person": "Luis",
          "editableText": true
        },
        {
          "type": "message-sent",
          "person": "Luis",
          "text": "Meet by the south entrance at nine.",
          "dictationEdited": true
        }
      ]
    ]
  },
  {
    "id": "attach-practice-final-pdf",
    "iphoneId": 39,
    "topic": 3,
    "title": "Attach the approved PDF without sending",
    "app": "Gmail",
    "guided": "Attach Workshop-Flyer-Final.pdf to a practice draft. Check the full filename and don’t send it.",
    "solo": "Attach Cleanup-Guide-Final.pdf, not the draft or image version, and verify it.",
    "instruction": "Open Gmail → Compose → Attach file. Open Workshops, choose Workshop-Flyer-Final.pdf, then Review attached file and Keep this attachment. Do not send the draft.",
    "soloInstruction": "Find the approved Cleanup Guide PDF from Files, check it in the Gmail draft, and stop without sending.",
    "real": "Use Attach file for documents, and verify the full name and file extension in the draft before sending anything.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "mail-picker-folder",
          "name": "Workshops"
        },
        {
          "type": "mail-file-attached",
          "name": "Workshop-Flyer-Final.pdf",
          "mime": "application/pdf",
          "count": 1,
          "source": "files"
        },
        {
          "type": "mail-file-reviewed",
          "name": "Workshop-Flyer-Final.pdf",
          "mime": "application/pdf",
          "count": 1,
          "sent": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "gmail"
        },
        {
          "type": "app-open",
          "id": "files"
        },
        {
          "type": "mail-picker-folder",
          "name": "Workshops"
        },
        {
          "type": "mail-file-attached",
          "name": "Cleanup-Guide-Final.pdf",
          "mime": "application/pdf",
          "count": 1,
          "source": "files"
        },
        {
          "type": "mail-file-reviewed",
          "name": "Cleanup-Guide-Final.pdf",
          "mime": "application/pdf",
          "count": 1,
          "sent": false
        }
      ]
    ]
  },
  {
    "id": "schedule-practice-task",
    "iphoneId": 58,
    "topic": 5,
    "title": "Set a timed reminder for tomorrow",
    "app": "Tasks",
    "guided": "Create Return library books for tomorrow at 9:00 AM, then confirm the due time.",
    "solo": "Schedule Water courtyard plants for tomorrow at 4:30 PM.",
    "instruction": "Open Tasks from All apps. Tap New task, enter Return library books, choose Tomorrow and 9:00 AM, save, then verify the due time.",
    "soloInstruction": "Set the exact title, date and time in Tasks, save and reopen the due time. No real reminder is scheduled.",
    "real": "A timed task is separate from a calendar event. Choose both date and time, and check whether your real app’s notification permission is enabled.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "tasks"
        },
        {
          "type": "task-saved",
          "title": "Return library books",
          "time": "09:00",
          "day": "Tomorrow",
          "edited": false,
          "voice": false,
          "duplicate": false
        },
        {
          "type": "task-reviewed",
          "title": "Return library books",
          "time": "09:00",
          "day": "Tomorrow",
          "voice": false,
          "duplicate": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "tasks"
        },
        {
          "type": "task-saved",
          "title": "Water courtyard plants",
          "time": "16:30",
          "day": "Tomorrow",
          "edited": false,
          "voice": false,
          "duplicate": false
        },
        {
          "type": "task-reviewed",
          "title": "Water courtyard plants",
          "time": "16:30",
          "day": "Tomorrow",
          "voice": false,
          "duplicate": false
        }
      ]
    ]
  },
  {
    "id": "fix-voice-practice-reminder",
    "iphoneId": 60,
    "topic": 5,
    "title": "Review and correct a practice voice reminder",
    "app": "Tasks",
    "guided": "Use the fictional voice request for watering seedlings. Correct its due date without creating a new task.",
    "solo": "Fix the misheard time in the bird-feeding reminder. Check the existing task instead of making a duplicate.",
    "instruction": "Open Tasks → Practice voice request. Use the sample, then open Edit task and correct its due date to Tomorrow. Save and verify the original task.",
    "soloInstruction": "The sample voice request creates one task. Find and correct the time to 6:00 PM, then verify that same task.",
    "real": "When a voice assistant creates a task, review its date and time. Correct that task instead of adding a second one.",
    "sequences": [
      [
        {
          "type": "app-open",
          "id": "tasks"
        },
        {
          "type": "voice-task-created",
          "id": "voice-task",
          "title": "Water the seedlings",
          "day": "Today",
          "time": "08:00"
        },
        {
          "type": "task-saved",
          "id": "voice-task",
          "title": "Water the seedlings",
          "day": "Tomorrow",
          "time": "08:00",
          "edited": true,
          "voice": true,
          "duplicate": false
        },
        {
          "type": "task-reviewed",
          "id": "voice-task",
          "title": "Water the seedlings",
          "day": "Tomorrow",
          "time": "08:00",
          "voice": true,
          "duplicate": false
        }
      ],
      [
        {
          "type": "app-open",
          "id": "tasks"
        },
        {
          "type": "voice-task-created",
          "id": "voice-task",
          "title": "Feed the birds",
          "day": "Tomorrow",
          "time": "06:00"
        },
        {
          "type": "task-saved",
          "id": "voice-task",
          "title": "Feed the birds",
          "day": "Tomorrow",
          "time": "18:00",
          "edited": true,
          "voice": true,
          "duplicate": false
        },
        {
          "type": "task-reviewed",
          "id": "voice-task",
          "title": "Feed the birds",
          "day": "Tomorrow",
          "time": "18:00",
          "voice": true,
          "duplicate": false
        }
      ]
    ]
  }
]);
window.SageAndroidLessonCatalog=lessons;
function sequenceMatch(expected,actual){
 if(!actual||expected.type!==actual.type)return false;
 return Object.entries(expected).every(([key,want])=>{
  if(key==='type')return true;
  if(key==='number')return String(actual.number??'').replace(/\D/g,'')===want;
  const got=actual[key];
  if(want&&typeof want==='object'){
   if('contains' in want)return typeof got==='string'&&got.toLowerCase().includes(want.contains.toLowerCase());
   if(typeof got!=='number'||!Number.isFinite(got))return false;
   return (!('min' in want)||got>=want.min)&&(!('max' in want)||got<=want.max);
  }
  const clean=value=>value.normalize('NFKC').replace(/[‘’]/g,"'").trim().toLowerCase();
  return typeof want==='string'?typeof got==='string'&&clean(got)===clean(want):got===want;
 });
}
window.SageAndroidSequence={matches:sequenceMatch};
const $=id=>document.getElementById(id);
if(!$('androidWorkbench'))return;
const prefix='sage-android-progress-v1:';
const temporary=new Map();
function get(id){
 if(temporary.has(id))return temporary.get(id);
 try{
  const value=localStorage.getItem(prefix+id);
  return ['guided','independent','completed'].includes(value)?value:null;
 }catch{return null;}
}
const notify=()=>window.dispatchEvent(new Event('sage-progress-change'));
// Presentation-only completion times, recorded from now on for My progress.
function recordHistory(id){
 try{
  const prior=JSON.parse(localStorage.getItem('sage-progress-history-v1')||'[]');
  const list=(Array.isArray(prior)?prior:[]).filter(h=>h&&!(h.d==='android'&&h.id===id));
  list.unshift({d:'android',id,at:Date.now()});
  localStorage.setItem('sage-progress-history-v1',JSON.stringify(list.slice(0,30)));
 }catch{}
}
function keep(id,state){
 if(state==='completed')recordHistory(id);
 if(get(id)==='completed')return;
 try{localStorage.setItem(prefix+id,state);temporary.delete(id);}catch{temporary.set(id,state);}
 notify();
}
// The SAGE hub reads progress through this, including the in-memory fallback.
window.SageAndroidProgress={get};
let lesson=null,solo=false,finished=false,primed=false,phone,origin,misses=0,step=0;
window.SageAndroidCopyFilesActive=()=>lesson?.id==='share-file-copy';
window.SageAndroidPrivacyPractice=()=>({id:lesson?.id,independent:solo});
window.SageAndroidDocumentPractice=()=>({id:lesson?.id,independent:solo});
window.SageAndroidMediaPractice=()=>({id:lesson?.id,independent:solo});
window.SageAndroidSystemPractice=()=>({id:lesson?.id,independent:solo});
window.SageAndroidFinalPractice=()=>({id:lesson?.id,independent:solo});
function say(text,kind){
 const f=$('androidFeedback');
 f.textContent=text;f.classList.toggle('is-ok',kind==='ok');f.classList.toggle('is-try',kind==='try');
}
function hideComplete(){
 const box=$('androidComplete');
 box.hidden=true;box.replaceChildren();
 $('androidDevice').hidden=false;
 $('androidWorkbench').classList.remove('is-complete');
}
function nextLesson(){
 const C=window.SageCatalog;
 if(!C||!lesson)return null;
 const list=C.androidCatalog(lessons),i=list.findIndex(l=>l.id===lesson.id);
 return i>=0?list[i+1]||null:null;
}
function showComplete(){
 const ui=window.SageLessonUI;
 if(!ui){$('androidTransfer').hidden=false;return;}
 const after=nextLesson(),done=lesson;
 $('androidGuide').hidden=true;$('androidDevice').hidden=true;
 $('androidWorkbench').classList.add('is-complete');
 ui.complete($('androidComplete'),{lesson:done.title,real:done.real,badge:'Done on your own',device:'android',
  takeaway:solo?(done.soloInstruction||done.instruction):done.instruction,takeawayTitle:'Remember the steps',
  lessonId:done.id,
  actions:[
   {label:'Continue',onClick:()=>back()},
   {label:'Try it on my phone',icon:'android',kind:'secondary',onClick:()=>{
     back();
     // Replace the temporary #practice history entry so Back stays predictable.
     window.history.replaceState(null,'',location.pathname+location.search+'#guide-'+done.id);
     window.SageHub?.render({focusHeading:true});
   }},
   {label:'Practice again',icon:'again',kind:'ghost',onClick:()=>{hideComplete();round(false);}},
   ...(after?[{label:'Next lesson',icon:'arrow',kind:'ghost',onClick:()=>{hideComplete();open(after.id,null);}}]:[])
  ]});
 window.scrollTo(0,0);
}
function round(independent){
 solo=independent;finished=false;primed=false;misses=0;step=0;
 if(lesson)keep(lesson.id,solo?'independent':'guided');
 hideComplete();
 window.SageAndroidCommsReset?.();
 window.SageAndroidSafetyStart?.(lesson?.id,solo);
 window.SageAndroidShareStart?.(lesson?.id);
 window.SageAndroidCommsStart?.(lesson?.id,solo);
 if(!phone)phone=window.SageAndroidPhone?.mount($('androidDevice'));
 else phone.reset?.({lesson:!!lesson});
 const guide=$('androidGuide');
 guide.hidden=!lesson;
 if(!lesson){$('androidReturn').focus();return;}
 $('androidPhase').textContent=solo?'On your own · Round 2 of 2':'Guided practice · Round 1 of 2';
 $('androidPhase').title=lesson.title;
 $('androidPhase').classList.toggle('is-solo',solo);
 $('androidGoal').textContent=solo?lesson.solo:lesson.guided;
 $('androidSteps').open=!solo&&!!lesson.sequences;$('androidSteps').hidden=solo;
 $('androidStepsLabel').textContent='Show the steps';
 $('androidInstructions').textContent=solo?(lesson.soloInstruction||lesson.instruction):lesson.instruction;
 say('');$('androidNext').hidden=true;
 $('androidTransfer').hidden=true;$('androidReal').textContent=lesson.real;
 $('androidGoal').focus({preventScroll:true});
}
function open(id,trigger){
 const hit=lessons.find(item=>item.id===id);
 if(!hit&&id!=='explore')return;
 origin=trigger;lesson=hit??null;
 $('androidMenu').hidden=true;$('androidWorkbench').hidden=false;
 window.scrollTo(0,0);round(Boolean(lesson&&get(lesson.id)==='independent'));
}
function back(){
 const restored=origin?.dataset?.androidStart;
 hideComplete();
 $('androidWorkbench').hidden=true;$('androidMenu').hidden=false;
 lesson=null;window.SageAndroidCommsReset?.();phone?.reset?.();notify();
 const target=origin?.isConnected?origin:Array.from(document.querySelectorAll('[data-android-start]')).find(b=>b.dataset.androidStart===restored);
 (target||$('androidTitle'))?.focus();
}
$('androidMenu').addEventListener('click',event=>{
 const target=event.target.closest('[data-android-start]');
 if(target)open(target.dataset.androidStart,target);
});
$('androidReturn').addEventListener('click',back);
$('androidNext').addEventListener('click',()=>round(!solo));
window.SageAndroidExperience={open:id=>open(id,null)};
const normalize=v=>String(v??'').normalize('NFKC').toLowerCase().trim();
function matches(expected,detail,query=false){
 return Object.entries(expected).every(([key,value])=>{
  if(key==='number')return String(detail.number??detail.phone??'').replace(/\D/g,'')===value;
  return key==='query'&&query?normalize(detail.query).includes(value):typeof value==='string'?normalize(detail[key])===normalize(value):detail[key]===value;
 });
}
window.addEventListener('sage-android-action',event=>{
 const data=event.detail;
 if(!lesson||finished||$('androidWorkbench').hidden)return;
 if(lesson.safety && data?.type==='safety-unsafe'){
   // The action is a simulation, not a real outgoing call, click or message.
   // Repetition of the appropriate safe action is still needed to complete the lesson.
   say('Pause. Don’t trust prompts from an unexpected message, caller, or warning page. Reset the practice screen and try again.','try');
   return;
 }
 if(lesson.sequences){
   const seq=lesson.sequences[solo?1:0],expected=seq[step];
   if(lesson.safety && window.SageAndroidSafetyCase?.()?.untouched===false && data?.type===expected.type){
     say('Reset this practice screen and complete the safe steps first.','try');return;
   }
   if(!sequenceMatch(expected,data)){
    if(data?.type===expected.type){misses++;say('Check the goal and try that step again. Nothing real was changed.','try');if(solo&&misses>=2){$('androidSteps').hidden=false;$('androidStepsLabel').textContent='Need a hint? See the steps';}}
    return;
   }
   step++;misses=0;
   if(step<seq.length){say('Good. Step '+step+' of '+seq.length+' completed. Keep going.','ok');return;}
   finishRound();return;
 }
 if(lesson.precedeEvent===data?.type){primed=true;return;}
 if(data?.type!==lesson.event)return;
 const first=solo&&lesson.soloPrecede?lesson.soloPrecede:lesson.precede;
 if(first&&!primed&&matches(first,data)){primed=true;return;}
 if(((first||lesson.precedeEvent)&&!primed)||!matches(lesson.tests[solo?1:0],data,lesson.matchQuery)){
   misses+=1;
   say('Not quite. That didn’t finish the task, and nothing real was changed. Check the goal and try again.','try');
   // On your own, offer the steps once the learner is stuck.
   if(solo&&$('androidSteps').hidden){$('androidSteps').hidden=false;$('androidStepsLabel').textContent='Need a hint? See the steps';}
   if(!solo&&misses>1)$('androidSteps').open=true;
   return;
 }
 finishRound();
});
function finishRound(){
 finished=true;$('androidSteps').hidden=true;
 if(solo){
  keep(lesson.id,'completed');
  say('You did it on your own!','ok');
  $('androidNext').textContent='Practice again';
  showComplete();
 }else{
  keep(lesson.id,'independent');
  say('You did it. Now try a different example on your own.','ok');
  $('androidNext').textContent='Try it on your own';
  $('androidNext').hidden=false;$('androidNext').focus({preventScroll:true});
 }
 if(solo)$('androidNext').hidden=true;
}
window.addEventListener('storage',event=>{if(!event.key||event.key.startsWith(prefix))notify();});
// Use the same navigation as the simulated phone's Back control.
window.SagePracticeNativeBack = () => {
  const dialog = $('deviceChoiceDialog');
  if (dialog?.open) {
    dialog.querySelector('[data-close-device]')?.click();
    return true;
  }
  if (!$('androidWorkbench').hidden) {
    if (!$('androidComplete').hidden) { back(); return true; }
    if (phone?.back?.()) return true;
    back();
    return true;
  }
  // In SAGE's own screens, step back up toward Home; Home is the root, not an exit gesture.
  window.SageHub?.back?.();
  return true;
};
})();
