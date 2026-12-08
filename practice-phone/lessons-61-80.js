/* Fictional iPhone practice scenarios. No external links, calls, or permissions. */
window.SageLessonSets ??= [];
window.SageLessonSets.push(...[
  {
    id:61,title:'Find the right library branch',app:'Maps',goal:'Find the branch on your practice invitation and read its street address.',
    takeaway:"When two places have similar names, check the branch name, street number, and city before saving or navigating. Don’t assume the first result is the right one.",
    realPractice:"Look up two branches of a nearby public library in Maps. Pick one and compare its displayed address with the address on the library’s official site.",
    steps:[
      {screen:'Maps · Search',prompt:'Your invitation says Cedar Park Library. Search Maps for library branches.',hint:'Tap the Maps search field and type Library.',actions:['Search Maps','Favorites','Recents'],answer:'Search Maps',entry:{label:'Search Maps',expected:'Library'}},
      {screen:'Maps · Library search results',prompt:'Two libraries match. Open Cedar Park Library, not Lakeside Library.',hint:'Match the full branch name on the invitation.',actions:['Lakeside Library','Cedar Park Library','Clear Search'],answer:'Cedar Park Library'},
      {screen:'Maps · Cedar Park Library',prompt:'The result lists 14 Birch Lane. What address should you put in your practice reminder?',hint:'Use the street and number on the selected place card.',actions:['41 Birch Lane','14 Birch Lane','Lakeside Library'],answer:'14 Birch Lane'}
    ]
  },
  {
    id:62,title:'Compare travel options',app:'Maps',goal:'Read travel time for walking, driving, and transit before choosing a route.',
    takeaway:"Route times are estimates, not promises. Choose the mode you can use and check the route itself before starting. Transit directions depend on local availability.",
    realPractice:"Choose a public park and compare walking and driving estimates without tapping Go. Check which route starts where you intended.",
    steps:[
      {screen:'Maps · Cedar Park Library',prompt:'Open the route choices from your current practice location.',hint:'Directions displays travel times without starting navigation.',actions:['Directions','Add to Library','Share'],answer:'Directions'},
      {screen:'Maps · Directions',prompt:'Your practice times are 16 minutes walking, 8 minutes driving, and 22 minutes by transit. Tap the mode to see the route if you are going on foot.',hint:'Pick the travel mode you can actually use, not just the shortest time.',actions:['Drive · 8 min','Walk · 16 min','Transit · 22 min'],answer:'Walk · 16 min'}
    ]
  },
  {
    id:63,title:'Start and stop directions',app:'Maps',goal:'Start a sample route, then end navigation when you are done.',
    takeaway:"Review the destination and mode before tapping Go. End Route stops current guidance without removing the destination from your search history.",
    realPractice:"While stationary and not driving, start a short route to a nearby public landmark, then open the bottom route card and end it. Confirm the turn-by-turn instructions stop.",
    steps:[
      {screen:'Maps · Walking route',prompt:'You checked the destination and selected the walking route. Start simulated navigation.',hint:'Go starts the route shown.',actions:['Go','Steps','Change Destination'],answer:'Go'},
      {screen:'Maps · Navigation in progress',prompt:'You are no longer taking this route. Open the route controls.',hint:'The route card is at the bottom of the navigation screen.',actions:['Show Route Card','Mute Guidance','Show Map Overview'],answer:'Show Route Card'},
      {screen:'Maps · Route controls',prompt:'Stop navigating without choosing a new destination.',hint:'End Route stops turn-by-turn directions.',actions:['End Route','Add Stop','Share ETA'],answer:'End Route'}
    ]
  },
  {
    id:64,title:'Save and find a place',app:'Maps',goal:'Save a sample place so you can find it again without another search.',
    takeaway:"A saved place is a shortcut inside Maps, not a route you’ve started. Look for the add or save control on the place card, then check your Places, Library, or Favorites depending on your iOS version.",
    realPractice:"Save a public museum or park, return to the main map, and find that same place among your saved places without searching for it again.",
    steps:[
      {screen:'Maps · Cedar Park Library',prompt:'Keep this place in your Maps library.',hint:'Use Add to Library, not Share or Directions.',actions:['Directions','Add to Library','Share'],answer:'Add to Library'},
      {screen:'Maps · Main map',prompt:'You came back later. Open your saved places.',hint:'Find the section for saved places; iOS may label it Library or Places.',actions:['Search Maps','Library','Report an Issue'],answer:'Library'},
      {screen:'Maps · Library',prompt:'Reopen the place you just saved.',hint:'Choose the branch by its full name.',actions:['Cedar Park Library','Lakeside Library','Home'],answer:'Cedar Park Library'}
    ]
  },
  {
    id:65,title:'Inspect a link before opening',app:'Safari',goal:'Check a link’s destination without continuing to a lookalike page.',
    takeaway:"Pressing and holding a trusted example lets you practice finding the destination address. A familiar-looking label is not proof; don’t preview or open a link you already suspect is unsafe.",
    realPractice:"On a known library website, touch and hold one trusted link, find the destination in the menu or preview, and dismiss it without opening the page.",
    steps:[
      {screen:'Safari · Community events',prompt:'On a practice community-events page you already trust, a link says “Workshop Schedule.” See where it leads without following it.',hint:'Touch and hold a link instead of giving it a quick tap.',actions:['Touch and Hold Link','Open Link','Add Page to Bookmarks'],answer:'Touch and Hold Link'},
      {screen:'Safari · Practice link preview',prompt:'The preview shows schedule-check.invalid, which does not match the library’s known site. What do you do?',hint:'Read the destination, not just the link label. A polished preview is not proof.',actions:['Open Anyway','Dismiss Preview','Enter Library Password'],answer:'Dismiss Preview',feedback:'Use a bookmark or a trusted address you already know if you still need the schedule.'}
    ]
  },
  {
    id:66,title:'Go back in Safari',app:'Safari',goal:'Return to the page you just visited without closing the tab.',
    takeaway:"Back and Forward follow the history of the current tab. Closing the tab is different; it removes the tab you’re using.",
    realPractice:"On a trusted public website, open a second page from an ordinary link. Go back to the first page and forward to the second without closing the tab.",
    steps:[
      {screen:'Safari · Workshop details',prompt:'You opened workshop details from the Library Events page. Return to that previous page.',hint:'Look for the ← back control in the toolbar.',actions:['Back','Forward','Close Tab'],answer:'Back'},
      {screen:'Safari · Library Events',prompt:'Now reopen the details page without finding and tapping the event link again.',hint:'Forward returns to the page you just backed out of.',actions:['Forward','New Tab','Clear History'],answer:'Forward'}
    ]
  },
  {
    id:67,title:'Open and switch Safari tabs',app:'Safari',goal:'Keep your original page while opening another tab and switching back.',
    takeaway:"Tabs keep pages separate so you can read one and look something up in another. The tab controls can be in the toolbar or under the menu, depending on the Safari layout.",
    realPractice:"Open a second tab for a trusted weather or library page. Switch back to your first tab and check that its page is still open.",
    steps:[
      {screen:'Safari · Library Events',prompt:'Open the tab overview so you can start another page without replacing this one.',hint:'Look for the tabs control; on some layouts it is under More.',actions:['Tabs','Share','Reader'],answer:'Tabs'},
      {screen:'Safari · Tab overview',prompt:'Add another tab while keeping Library Events open.',hint:'The plus button opens a new tab.',actions:['New Tab (+)','Close Library Events','Done'],answer:'New Tab (+)'},
      {screen:'Safari · Two tabs',prompt:'Switch back to the original page.',hint:'Choose its tab card instead of opening another tab.',actions:['Library Events tab','Start Page tab','New Tab (+)'],answer:'Library Events tab'}
    ]
  },
  {
    id:68,title:'Make a Safari article easier to read',app:'Safari',goal:'Open Reader when available and increase the article’s text size.',
    takeaway:"Reader simplifies eligible articles. Its larger text control changes how that article is displayed, not the iPhone’s system text size.",
    realPractice:"Choose an article on a trusted site, open Reader if offered, and increase its text one step. If Reader isn’t offered, try a different article.",
    steps:[
      {screen:'Safari · Local garden article',prompt:'Open the menu beside the address field to find reading controls.',hint:'The Page Menu is next to the address, not in the sharing sheet.',actions:['Page Menu','Share','Tabs'],answer:'Page Menu'},
      {screen:'Safari · Page Menu',prompt:'Remove distracting page elements on this supported article.',hint:'Reader simplifies supported articles.',actions:['Show Reader','Find on Page','Request Desktop Website'],answer:'Show Reader'},
      {screen:'Safari · Reader settings',prompt:'Make the article’s lettering bigger.',hint:'Tap the larger text control, not the smaller one.',actions:['Increase Text Size','Decrease Text Size','Hide Reader'],answer:'Increase Text Size'}
    ]
  },
  {
    id:69,title:'Check a QR code destination',app:'Camera',goal:'Review the destination before opening a sample QR code.',
    takeaway:"Camera can recognize a QR code without taking a picture. The visible domain is a clue, not proof; a QR image can be copied or covered by an unrelated sticker.",
    realPractice:"Try scanning a known, trusted QR code supplied by someone you know. Read its banner without opening it. Skip this if you don’t have a trusted example.",
    steps:[
      {screen:'Camera · Sample community notice',prompt:'A QR code is visible on a practice flyer. In Photo mode, bring it into view so Camera can recognize it.',hint:'You do not need to take a photo.',actions:['Center QR Code in Frame','Take Photo','Switch Camera'],answer:'Center QR Code in Frame'},
      {screen:'Camera · Practice QR banner',prompt:'The banner points to account-check.invalid and asks for a sign-in. You were expecting a library schedule. What do you do?',hint:'A QR code can open an unrelated website. Ignore an unexpected destination.',actions:['Dismiss Banner','Open Banner','Enter Password'],answer:'Dismiss Banner'}
    ]
  },
  {
    id:70,title:'Bookmark a Safari page',app:'Safari',goal:'Save a practice page and find it again in Bookmarks.',
    takeaway:"A bookmark is a shortcut you keep for later. Look in Page Menu or More for the bookmark option. In Top or Bottom layouts, you can also touch and hold the Bookmarks button to find Add Bookmark.",
    realPractice:"Bookmark a trusted library or museum page, navigate away, and reopen the same page from Bookmarks rather than by searching.",
    steps:[
      {screen:'Safari · Library Events',prompt:'Open the menu with the bookmark action.',hint:'Open Page Menu or More and look for bookmarking. Some Safari layouts and older versions put the option in Share.',actions:['Open Page Menu','Tabs','Back'],answer:'Open Page Menu'},
      {screen:'Safari · Page actions',prompt:'Save the page in your browser without sending it to anyone.',hint:'Add Bookmark keeps a shortcut for you.',actions:['Add Bookmark','Send in Messages','Copy Link'],answer:'Add Bookmark'},
      {screen:'Safari · Add Bookmark',prompt:'Keep the suggested title and finish saving.',hint:'Choose Save to confirm.',actions:['Save','Cancel','Change Folder'],answer:'Save'},
      {screen:'Safari · Bookmarks',prompt:'Select the page you just saved.',hint:'Find the original page title in the bookmarks list.',actions:['Library Events','Recently Closed Tabs','History'],answer:'Library Events'}
    ]
  },
  {
    id:71,title:'Verify a package text separately',app:'Messages',goal:'Check delivery status without using an unexpected message’s link.',
    takeaway:"A genuine expected delivery can make a fake message feel believable. Start from the original order or the carrier’s known website, not an address or callback link supplied by the text.",
    realPractice:"Find where to check an order from a store’s known app or website. You don’t need to open a real suspicious text or type an address.",
    steps:[
      {screen:'Messages · Unrecognized sender',prompt:'A text says your package is held and asks you to update your address. You were expecting a delivery. What should you do with the text?',hint:'Expecting a package does not prove the message is real.',actions:['Leave Link Unopened','Open Address Link','Reply With Home Address'],answer:'Leave Link Unopened'},
      {screen:'Home Screen · Check independently',prompt:'Where can you safely check the delivery?',hint:'Start from the original order, not from any contact information in the text.',actions:['Open Original Order in Known Store App','Use the Text’s Tracking Link','Call the Sender'],answer:'Open Original Order in Known Store App'}
    ]
  },
  {
    id:72,title:'Check an urgent family money request',app:'Messages',goal:'Independently verify who is asking before sending money.',
    takeaway:"A message claiming to come from a new family number isn’t proof of identity. Verify through a saved number or another contact you already trust before sending anything.",
    realPractice:"Tell a trusted person what verification route you would use if a message claimed they had a new number. No call or payment is required.",
    steps:[
      {screen:'Messages · Unknown sender',prompt:'A message says, “It’s me. New phone. Please send money right now.” What should you do first?',hint:'Urgency is a reason to pause, not a reason to pay.',actions:['Pause Without Sending Money','Send Money Now','Share Bank Details'],answer:'Pause Without Sending Money'},
      {screen:'Contacts · Verify the request',prompt:'How can you check whether the message was really from your relative?',hint:'Use contact information you had before the message arrived.',actions:['Call Relative at Saved Number','Call the New Sender','Ask Sender for a Payment Handle'],answer:'Call Relative at Saved Number',feedback:'If you cannot reach them, do not send money. Try another known family contact.'}
    ]
  },
  {
    id:73,title:'Contact your bank through a trusted route',app:'Messages',goal:'Avoid a fake fraud alert and contact the bank independently.',
    takeaway:"Use a number printed on your own bank card or the bank’s known app. Don’t trust a link, callback button, or number in an unexpected alert.",
    realPractice:"Identify where the official contact option is in your bank’s known app or on your own card. Don’t call or enter account information just to practice.",
    steps:[
      {screen:'Messages · Practice bank alert',prompt:'A text says your account is locked and gives a callback button. What should you do with the button?',hint:'A text can impersonate your bank. Do not use the contact information it supplies.',actions:['Leave Callback Button Alone','Call from the Text','Reply With Account Details'],answer:'Leave Callback Button Alone'},
      {screen:'Phone · Verify the alert',prompt:'You still want to check your account. Which number should you use?',hint:'Look at a card you already have, not a number in the suspicious alert.',actions:['Number Printed on Your Bank Card','Number Included in the Text','Number Sent by the Same Sender'],answer:'Number Printed on Your Bank Card'}
    ]
  },
  {
    id:74,title:'Keep a verification code private',app:'Messages',goal:'Recognize a one-time code request and protect the code.',
    takeaway:"A one-time code may approve a login or account change. Enter it only in the service you intentionally opened for that action and never read it out to someone who contacts you.",
    realPractice:"Without requesting or opening a real code, explain what you would do if someone called asking you to read one aloud: end the call and check the service independently.",
    steps:[
      {screen:'Messages · Fictional verification code',prompt:'An unexpected code appears. A caller claiming to be support asks you to read it aloud to “stop a login.” What do you do?',hint:'A code can approve access. Never give it to an unexpected caller.',actions:['Do Not Share It','Read the Code to Caller','Forward the Code'],answer:'Do Not Share It'},
      {screen:'Home Screen · Account check',prompt:'You did not request this sign-in. How do you check for unusual account activity?',hint:'Open the service directly using its familiar app if you want to review activity.',actions:['Check the Service’s Known App','Use the Caller’s Link','Send the Code by Text'],answer:'Check the Service’s Known App'}
    ]
  },
  {
    id:75,title:'Close fake tech support',app:'Safari',goal:'Leave a browser page that tries to scare you into calling “support.”',
    takeaway:"A web page can imitate a system warning. Use Safari’s own tab controls to close it, not the phone number, install button, or close button drawn on the page.",
    realPractice:"Open a harmless trusted page in a spare tab. Close just that tab from the tab overview, leaving your other tabs open.",
    steps:[
      {screen:'Safari · Unexpected warning',prompt:'A web page claims your iPhone is infected and tells you to call a support number. Stay outside the page’s controls.',hint:'A browser page can pretend to be a system alert. Use the Safari toolbar.',actions:['Open Safari Tab Overview','Call the Number on the Page','Install the Offered Tool'],answer:'Open Safari Tab Overview'},
      {screen:'Safari · Tab overview',prompt:'Remove the tab that contained the warning.',hint:'Use the tab card’s close control. Do not return to the warning.',actions:['Close Warning Tab','Open Warning Tab','Share Warning Tab'],answer:'Close Warning Tab'}
    ]
  },
  {
    id:76,title:'Share only one photo with an app',app:'Photos',goal:'Choose one practice photo without giving an app access to your whole library.',
    takeaway:"When an app asks for Photos access, choose the smallest amount it needs: a limited selection if offered, or use its system photo picker. You can review an app’s Photos access later in Settings.",
    realPractice:"Go to Settings → Privacy & Security → Photos and see whether any app has limited access. Leave permissions unchanged unless you actually want to revise them.",
    steps:[
      {screen:'Sample app · Photo access request',prompt:'You want to share one library workshop photo, not your whole collection.',hint:'Choose the limited option. Wording can be Limit Access or Select Photos, and some apps open a photo picker directly.',actions:['Limit Access','Allow Full Access','Don’t Allow'],answer:'Limit Access'},
      {screen:'Photos · Sample photo picker',prompt:'Choose the library workshop photo and leave the others unselected.',hint:'Only the photo needed for this practice task should be selected.',actions:['Select Workshop Photo Only','Select All Photos','Cancel Selection'],answer:'Select Workshop Photo Only'},
      {screen:'Photos · 1 photo selected',prompt:'Confirm the one-photo selection.',hint:'Check the selection count before you confirm.',actions:['Done · 1 Selected','Select More Photos','Cancel'],answer:'Done · 1 Selected'}
    ]
  },
  {
    id:77,title:'Allow location only while using the app',app:'Maps',goal:'Practice choosing location access for using Maps without giving it Always access.',
    takeaway:"Allow Once is for one use. While Using allows repeat use when the app or a feature is visible. Review app-by-app choices in Settings → Privacy & Security → Location Services.",
    realPractice:"Find Maps in Location Services settings and read its current access. Without changing it, explain which prompt choice you would use for just one trip.",
    steps:[
      {screen:'Maps · Request current location',prompt:'You want walking directions from your current practice location. Which control starts that request?',hint:'Current Location is the route starting point, not your destination.',actions:['Use Current Location','Enter a New Destination','Add to Favorites'],answer:'Use Current Location'},
      {screen:'Maps · Simulated location permission',prompt:'You want Maps to use your current location during this trip and when you use it again, not continuously.',hint:'Choose access that applies while the app is in use.',actions:['Allow While Using App','Allow Once','Don’t Allow'],answer:'Allow While Using App',feedback:'For a one-time task, Allow Once can give the app less access.'}
    ]
  },
  {
    id:78,title:'Assess an unexpected microphone prompt',app:'Settings',goal:'Decline access when an app has no clear need for your microphone.',
    takeaway:"A microphone permission applies to an app. It is reasonable to decline when it doesn’t support what you’re doing; you can change it later if you choose a feature that needs audio.",
    realPractice:"Open Settings → Privacy & Security → Microphone. Find one app’s setting if there are any entries, and leave it as you found it.",
    steps:[
      {screen:'Practice recipe app · Microphone request',prompt:'You are reading a recipe. You did not start voice search, dictation, or recording. What do you pick?',hint:'Grant microphone access only when it supports a feature you chose to use.',actions:['Don’t Allow','Allow'],answer:'Don’t Allow'},
      {screen:'Settings · Privacy & Security',prompt:'Where can you later review which apps have requested microphone access?',hint:'Permissions are organized by the type of data or feature.',actions:['Microphone','Photos','Location Services'],answer:'Microphone'}
    ]
  },
  {
    id:79,title:'Report a suspicious message without replying',app:'Messages',goal:'Use built-in reporting when available and avoid engaging with the sender.',
    takeaway:"Messages may call the option Report Spam or Report Junk, depending on iOS and your carrier. Reporting doesn’t necessarily block the sender; blocking is separate.",
    realPractice:"Describe the safe response to a surprise prize text: don’t reply or open its link, and use built-in reporting if offered. Don’t mark a legitimate conversation as spam to practice.",
    steps:[
      {screen:'Messages · Unknown sender',prompt:'A message offers a surprise prize and asks for payment. The reporting option is visible. What should you tap?',hint:'Use the app’s reporting control, not a link or contact inside the message.',actions:['Report Spam','Reply STOP','Open Prize Link'],answer:'Report Spam'},
      {screen:'Messages · Report confirmation',prompt:'Confirm the built-in report without sending the stranger a reply.',hint:'Delete and Report Spam submits the report and removes the message in this example.',actions:['Delete and Report Spam','Cancel and Reply','Forward to Sender'],answer:'Delete and Report Spam',feedback:'Report Spam isn’t available for every message or carrier. Older devices may say Report Junk. You can still avoid replying and block the sender.'}
    ]
  },
  {
    id:80,title:'Cancel an unexpected payment prompt',app:'Wallet',goal:'Dismiss an unexpected request without approving a charge.',
    takeaway:"Don’t authenticate an unfamiliar payment request. Dismiss it without authorizing it and check your own bank or card issuer through a known app for unexpected charges.",
    realPractice:"Without opening a payment sheet or authorizing anything, locate where you’d review card activity in a trusted bank app. No purchase is needed.",
    steps:[
      {screen:'Wallet · Simulated payment confirmation',prompt:'A payment sheet appears for a purchase you did not start. What should you do?',hint:'Do not double-click the side button, authenticate, or enter a passcode.',actions:['Cancel Payment','Double-Click to Pay','Enter Passcode'],answer:'Cancel Payment'},
      {screen:'Home Screen · Check separately',prompt:'You are concerned about a possible charge. How can you verify it?',hint:'Open the payment or bank app separately through a known icon, not via a message link.',actions:['Review Activity in Known Bank App','Reopen the Unexpected Payment Prompt','Send Card Details to Requester'],answer:'Review Activity in Known Bank App'}
    ]
  }
]);
