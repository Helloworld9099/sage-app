/* Guided practice: Phone, Contacts, FaceTime, Messages, and Mail. All people and records are fictional. */
(() => {
'use strict';
const step=(screen,prompt,hint,actions,answer,feedback,entry)=>({
 screen,prompt,hint,actions,answer,...(feedback?{feedback}:{}),...(entry?{entry}:{})
});
  const transfer = {
    21: {takeaway: "A contact card saves a name with a way to reach the person. Read back each digit and use a label such as mobile if it helps you identify the number later.", realPractice: "Use your own number or a consenting person's number to make a clearly labeled test contact. Reopen the saved card and verify its number without calling."},
    22: {takeaway: "In Unified Phone layout, Calls shows recent calls. Some iPhones instead show Recents. Check the name, missed-call indicator, and number before using Call.", realPractice: "Find a missed call from someone you recognize and check its details. Don't call back unless you intended to contact them."},
    23: {takeaway: "On an unlocked iPhone, Accept and Decline are separate buttons. When locked, you may see a slider to answer instead. End Call disconnects; Mute leaves the call active.", realPractice: "With a willing person, answer a test call and end it. Check that the active-call controls are gone."},
    24: {takeaway: "Speaker lets people nearby hear the call. If Bluetooth audio is available, the Audio control lists outputs; without it, you may see a Speaker button directly.", realPractice: "During an agreed test call, switch to Speaker and back to iPhone. Confirm the sound returns to the earpiece; choose a private place."},
    25: {takeaway: "When you're muted, the other person can't hear your microphone, but you can still hear them. The highlighted control tells you the mic is muted.", realPractice: "On an agreed test call, ask the other person to confirm they can't hear you after you mute and can hear you again after you unmute."},
    26: {takeaway: "The Keypad inside an active call sends tones to a phone menu; the Phone app's main Keypad is for dialing. Listen to each menu because the digits can change.", realPractice: "Next time you call an organization you actually need, listen for the option you want and enter its digit on the in-call keypad. Don't call any practice number."},
    27: {takeaway: "A voicemail's timestamp tells you when it arrived, not when the caller asked you to reply. Depending on your Phone layout and carrier, voicemail may have its own tab or appear under Calls.", realPractice: "Play a voicemail you already have or ask someone you trust to leave a test one. Identify the callback window without calling a number named in an unexpected message."},
    28: {takeaway: "A Favorite is a shortcut for one contact and one method, such as calling their mobile number. In Phone, the add control differs between Unified Calls and the Classic Favorites tab.", realPractice: "If useful, add a trusted person as a calling favorite. Verify the phone icon and number before tapping the shortcut to make a call."},
    29: {takeaway: "Blocking a contact is different from silencing a ring. Blocked contacts may still leave voicemail without notifying you. On iOS 26, check Settings → Privacy & Security → Blocked Contacts.", realPractice: "Open the blocked list and find the add and remove controls without changing anyone's status. Don't use a trusted or emergency contact as a test block."},
    30: {takeaway: "Turning your camera off leaves the call running; mute separately controls your microphone. Only End disconnects.", realPractice: "Arrange a FaceTime test call with someone willing. Turn your camera off and confirm you can still hear each other, then end the call."},
    31: {takeaway: "In a new message, the To field controls who receives it. If two people have similar names, confirm the full name and phone number before tapping Send.", realPractice: "Draft a simple message to yourself or a willing person. Verify the recipient before sending, or leave it as a draft if you only want to practice."},
    32: {takeaway: "The keyboard microphone inserts written words; an audio message sends a recording. Dictation can mishear times, names, and places, so review before sending.", realPractice: "Dictate a low-stakes sentence into a note or unsent message. Compare the displayed date or place with what you said and fix any error."},
    33: {takeaway: "An inline reply quotes a particular message so people know what you're answering. Everyone in the group can still read it; an inline reply isn't private.", realPractice: "In a conversation you use, open the inline reply field for a harmless message. Check that it quotes the right bubble, then cancel without sending."},
    34: {takeaway: "Pinning moves a conversation to the top for easier access. It doesn't send a message, mute notifications, or make the conversation private.", realPractice: "Pin a conversation you frequently use. Return to the Messages list and verify it appears near the top. You can unpin it from its menu."},
    35: {takeaway: "Hide Alerts stops notifications for one conversation, not incoming messages. You can still open and read it, and other conversations keep their settings.", realPractice: "Open a group you know and find its Hide Alerts switch. If you try it, restore the previous setting unless you want the group muted."},
    36: {takeaway: "Message search finds words, not the latest true plan. Open the result and read the surrounding conversation for a correction or newer date.", realPractice: "Search for a harmless word in Messages and open a matching result. Check the sender and nearby messages instead of trusting the search preview alone."},
    37: {takeaway: "To identifies who receives the email, Subject summarizes it, and the body explains it. Pause to read all three before sending.", realPractice: "Draft a two-line email with a clear subject addressed to yourself. Review the exact address; send it only if you intend to, or save it as a draft."},
    38: {takeaway: "Reply normally addresses the sender; Reply All includes the other recipients. Always inspect the recipient fields before sending because replies can use a reply-to address.", realPractice: "Open an ordinary group email you received, choose Reply, and inspect the To and Cc fields without sending."},
    39: {takeaway: "Mail’s attachment menu has Attach File for documents in Files and separate options for pictures. Check the version and file type before sending.", realPractice: "Attach a non-private PDF to a draft addressed to yourself. Confirm the displayed filename, then close or discard only that draft instead of sending."},
    40: {takeaway: "Drafts contains unsent mail. If you have more than one account, look in the matching account’s Drafts folder, or use All Drafts if enabled.", realPractice: "Make and save an unsent draft to yourself with a distinctive subject. Reopen it from Drafts, confirm it is the right message, and leave it unsent."},
  };
const feedbackByLesson = {
  21: ["The plus button opens a blank card, so Mina’s details won’t replace another contact.", "Add Phone makes this a number iPhone can dial later; a name alone can’t do that."],
  22: ["Calls shows the call history in Unified layout. In Classic layout, look for Recents."],
  23: ["Accept connects the call. Until you answer, the caller can’t hear your microphone."],
  24: ["Audio lets you choose between the iPhone, Speaker, and connected devices.", "The built-in speaker makes call audio audible to people nearby.", "You can switch the output in the same menu without ending the call."],
  25: ["The microphone is muted. You can still hear Noor, but Noor can’t hear you."],
  26: ["The in-call keypad sends your selection to the clinic’s menu without starting a new call."],
  27: ["The filter changes which records you see; it does not delete calls or messages.", "The Voicemails view excludes missed calls that did not include a message.", "You opened the latest message and chose Play, rather than returning the call."],
  28: ["You’re adding a shortcut in Phone, not replacing Maya’s contact details.", "The full name identifies the intended person before you choose how to reach them."],
  29: ["You opened caller details without dialing the number.", "Block Caller acts on future communication, not just the current ring.", "You confirmed the specific sample caller. On a real device, review the name or number before confirming."],
  30: ["New FaceTime lets you select a recipient instead of repeating your last call.", "The surname distinguishes the intended Noor from the look-alike result.", "The call is still connected. Turning off the camera doesn’t turn off the microphone."],
  31: ["Compose opens a new message with an empty To field.", "The recipient is Sam Rivera. Make one final check at the top before sending."],
  32: ["The keyboard microphone turns speech into editable text. It doesn’t record an audio message.", "Stopping dictation leaves the words in the draft so you can correct them."],
  33: ["An inline reply starts within the group that contains the original question.", "The action menu belongs to the specific bubble you held.", "The draft now points to Maya’s question. The rest of the group can still read the reply."],
  34: ["Holding the conversation row opens actions for the whole conversation, not a single message."],
  35: ["Group Info holds settings for this conversation, not for all of Messages.", "New messages still arrive. Only notifications from this conversation are muted."],
  36: ["Search finds message text without creating a new conversation.", "Opening the matching result lets you check whether an earlier plan was corrected."],
  37: ["Compose creates an independent message instead of replying to everyone on an old thread.", "The address matches exactly. A single extra letter could send a real email to someone else.", "The subject is now separate from your message. Next add the actual response."],
  38: ["Both the sender name and subject match the intended message.", "The arrow opens the reply choices before you type or send anything.", "Reply selects the sender, while Reply All can include additional people."],
  39: ["Attach File opens Files rather than the Photos library.", "The Workshops folder narrows the list to the relevant files.", "Final identifies the intended version, and .pdf distinguishes it from the image export."],
  40: ["Mailboxes shows folders such as Drafts and Sent.", "Drafts is for messages not yet sent.", "Checking the subject helps you avoid changing the wrong draft."],
};
const lesson=(id,title,app,goal,steps)=>({id,title,app,goal,steps:steps.map((s,i)=>s.feedback?s:{...s,feedback:feedbackByLesson[id][i]}),...transfer[id]});
window.SageLessonSets ??= [];
window.SageLessonSets.push(...[
 lesson(21,'Save a contact','Contacts','Save a new contact named Mina Park with the sample number 202-555-0147.',[
  step('Contacts','Start a new card without changing an existing one.','The plus button adds a contact.',['Lists','Add (+)','Maya Patel','Search'],'Add (+)'),
  step('New Contact · Name','Enter Mina Park in the practice name field, then add a phone number.','Choose the field that identifies how to call Mina.',['Add Phone','Add Email','Add Address','Cancel'],'Add Phone',null,{label:'First and last name',expected:'Mina Park'}),
  step('New Contact · Phone','Enter 202-555-0147 in the sample, then save the completed card.','Done saves the contact.',['Cancel','Add Another Phone','Done','Change Label'],'Done','Mina Park was added to the practice contacts.',{label:'Phone number, including hyphens',expected:'202-555-0147'})
 ]),
 lesson(22,'Return a missed call','Phone','Return Ivy Chen’s missed call without calling another recent caller.',[
  step('Phone','Open the list that shows the latest incoming and outgoing calls.','In the Unified layout, call history appears under Calls.',['Contacts','Keypad','Calls','Search'],'Calls'),
  step('Calls · Recents','Find Ivy Chen’s missed call. Tap the phone button for that caller.','Read the name and the Missed label before choosing a call button.',['Call Noor Bell · Outgoing','Ivy Chen · Missed · Details','Call Ivy Chen · Missed','Call Casey Lin · Missed'],'Call Ivy Chen · Missed','You selected the correct fictional caller. No call was placed.')
 ]),
 lesson(23,'Answer and end a call','Phone','Accept Mina Park’s incoming practice call, then hang up.',[
  step('Incoming Call · Mina Park','Your simulated phone is already unlocked. Answer Mina.','Use the green Accept control, not the red Decline control.',['Decline','Message','Accept','Remind Me'],'Accept'),
  step('On Call · Mina Park','The conversation is finished. Hang up.','The red End Call button disconnects; Mute does not.',['Mute','Audio','Keypad','End Call'],'End Call','The simulated call ended.')
 ]),
 lesson(24,'Turn speakerphone on and off','Phone','Switch the active call to Speaker, then return to the iPhone earpiece.',[
  step('On Call · Ivy Chen','Choose where you hear Ivy. This sample has a Bluetooth device available.','Audio opens the available sound outputs.',['Mute','Audio','Keypad','End Call'],'Audio'),
  step('Audio Output','Switch to the loudspeaker so you can hear the call hands-free.','Speaker is the built-in loudspeaker.',['iPhone','Practice Headphones','Speaker','Cancel'],'Speaker'),
  step('On Call · Speaker','You now want to listen privately. Open the sound-output choices again.','Return to the same Audio button.',['Keypad','End Call','Mute','Audio'],'Audio'),
  step('Audio Output · Speaker Selected','Return to regular listening through the iPhone.','Choose iPhone rather than Speaker or the headphones.',['Speaker','iPhone','Cancel','Practice Headphones'],'iPhone','You switched the call audio back to the iPhone.')
 ]),
 lesson(25,'Mute and unmute a call','Phone','Temporarily stop the other caller from hearing you, then restore your microphone.',[
  step('On Call · Noor Bell','Mute your microphone before speaking to someone in the room.','Mute stops the other person from hearing you; it does not stop their audio.',['Audio','End Call','Mute','Keypad'],'Mute'),
  step('On Call · Muted','You are ready to talk to Noor again. Turn the microphone back on.','Tap the highlighted microphone control a second time.',['Keypad','Unmute','Audio','Add Call'],'Unmute','The simulated microphone is back on.')
 ]),
 lesson(26,'Use a phone menu keypad','Phone','Use the in-call keypad to reach appointments in the sample clinic phone menu.',[
  step('On Call · Practice Clinic','The recording says: “For hours, press 1. For appointments, press 2. For billing, press 3.” Find the controls for entering a digit.','The call is already connected. Use its Keypad without hanging up.',['Add Call','Mute','Keypad','Audio'],'Keypad'),
  step('Practice Clinic · Keypad','Choose appointments from the options you just heard.','The menu assigned appointments to 2.',['1','3','2','0'],'2','The practice menu routed you to appointments.')
 ]),
 lesson(27,'Check voicemail for a callback time','Phone','Listen to the latest voicemail and identify the requested time to call back.',[
  step('Phone · Calls','Open the call filter to find voicemail. This uses the Unified layout.','In the Unified layout, the Filter button is in the upper right.',['Contacts','Keypad','Filter','Search'],'Filter'),
  step('Calls · Filter','Show voicemail messages rather than just missed calls.','Choose Voicemails in the call filter.',['All Calls','Missed','Voicemails','Unknown Callers'],'Voicemails'),
  step('Voicemails','Open the newest message and tap Play.','Today marks the newest message. On a real iPhone, Play reads the recording aloud; this drill provides the sample text.',['Play Ivy Chen · Yesterday, 4:05 PM','Play Practice Clinic · Today, 9:18 AM','Play Casey Lin · Monday, 11:30 AM','Greeting'],'Play Practice Clinic · Today, 9:18 AM'),
  step('Practice Clinic · Voicemail Playback','The sample message says: “Please call us back tomorrow after 2:30 PM.” Mark the callback time.','Use the requested time in the message, not the time it was received.',['Today, 9:18 AM','Tomorrow, after 2:30 PM','Today, after 2:30 PM','Tomorrow, before 2:30 PM'],'Tomorrow, after 2:30 PM','You confirmed the requested callback time without placing a call.')
 ]),
 lesson(28,'Add a calling favorite','Contacts','Add Maya Patel to Favorites for phone calls, not texts or video calls.',[
  step('Phone · Calls','Open the controls for adding a Favorite.','In the Unified layout, use Edit near Favorites. In Classic, open the Favorites tab and use Add (+).',['Keypad','Edit → Edit Favorites → Add (+)','Call a favorite','Filter for missed calls'],'Edit → Edit Favorites → Add (+)'),
  step('Add Favorite · Contacts','Choose Maya Patel’s contact card.','Check the full name so you don’t pick a different person.',['Maya Patel','Mina Park','Maya Rivera','Cancel'],'Maya Patel'),
  step('Add to Favorites · Maya Patel','Set the favorite to make a phone call to Maya’s mobile number.','The type of favorite determines what happens when you tap it.',['Message · mobile','Call · mobile','Video · FaceTime','Mail · work'],'Call · mobile','Maya’s practice favorite is set to Call.')
 ]),
 lesson(29,'Block and verify a repeat spam caller','Phone','Block the fictional Repeat Spam contact, then verify it in the blocked list.',[
  step('Phone · Calls','Open the sample caller’s details without calling back.','This sample opens details when you tap the name. In Classic, use Info. If tapping a recent caller starts a call on your phone, manage the block in Settings instead.',['Practice Clinic','Repeat Spam · Details','Mina Park','Call Repeat Spam'],'Repeat Spam · Details'),
  step('Repeat Spam · Caller Details','Find the control that stops future calls and messages from this caller.','Scroll to Block Caller or Block Contact, depending on the version.',['Edit','Add to Favorites','Block Caller','Share Contact'],'Block Caller'),
  step('Block Contact · Confirmation','Confirm the block for Repeat Spam only.','This is a fictional contact, and only its practice calls are affected.',['Cancel','Block Contact','Report Junk','Delete Contact'],'Block Contact'),
  step('Settings · Privacy & Security · Blocked Contacts','Verify the exact contact is listed.','Read the name and blocked-list status together.',['Practice Clinic · Not Blocked','Repeat Spam · Blocked','Ivy Chen · Favorites','Unknown Callers · Filter'],'Repeat Spam · Blocked','You verified the block in the sample list.')
 ]),
 lesson(30,'Start a FaceTime call, turn off camera, and leave','FaceTime','Choose Noor Bell for a practice FaceTime call, turn off video, and leave.',[
  step('FaceTime','Start a new FaceTime call instead of redialing a recent caller.','New FaceTime lets you choose the right person.',['New FaceTime','Recent · Ivy Chen','Create Link','Missed Calls'],'New FaceTime'),
  step('New FaceTime · Contacts','Choose Noor Bell and start the practice video call.','Read the surname so you pick the intended Noor.',['Noor White · Video','Noor Bell · Video','Maya Patel · Video','Cancel'],'Noor Bell · Video'),
  step('FaceTime · Noor Bell','Keep the practice call going but turn off your video.','Camera Off changes video; Mute changes the microphone.',['Mute','Share Screen','Camera Off','End'],'Camera Off'),
  step('FaceTime · Camera Off','You are done talking. Leave the practice call.','Use End to disconnect.',['Camera On','Effects','End','Mute'],'End','The simulated call ended. No camera, microphone, or contacts were accessed.')
 ]),
 lesson(31,'Start a text to the correct Sam','Messages','Send a short practice text to Sam Rivera, not Sam Lee.',[
  step('Messages','Start a new message.','Compose opens an empty message and a recipient field.',['Edit','Compose','Search','Filters'],'Compose'),
  step('New Message · To','The recipient search found two people named Sam. Choose Sam Rivera.','Read the full name before adding a recipient.',['Sam Lee · mobile','Sam Rivera · mobile','Maya Patel · mobile','Cancel'],'Sam Rivera · mobile'),
  step('Message to Sam Rivera','Enter “See you at the library” and tap the send arrow after one final recipient check.','Confirm Sam Rivera is at the top before sending.',['Add Attachment','Send','Dictate','Remove Recipient'],'Send','The text stayed in the practice phone.',{label:'Message text',expected:'See you at the library'})
 ]),
 lesson(32,'Dictate a text and fix two mistakes','Messages','Use dictation in a practice message, then correct the time and place before sending.',[
  step('New Message · Mina Park','Start dictation in the empty message field.','Look for the microphone on the keyboard, not the audio-message option.',['Send','Keyboard Microphone','Audio Message','Add Photo'],'Keyboard Microphone'),
  step('Dictation Preview','The practice transcript reads “Meet at the café at five.” You meant “Meet at the library at four.” Stop dictation to review the text.','First stop dictation. Fix the place and time before tapping Send.',['Stop Dictation','Send','Discard Draft','Play Audio'],'Stop Dictation'),
  step('Message Draft · Mina Park','Replace both mistakes by typing “Meet at the library at four.”, then send.','Compare the place (library) and the time (four).',['Send','Dictate Again','Add Attachment','Clear Message'],'Send','Both transcript errors were corrected before sending.',{label:'Corrected text, with the final period',expected:'Meet at the library at four.'})
 ]),
 lesson(33,'Reply to one message in a group','Messages','Attach your reply to Maya’s question, not to a different message or the group generally.',[
  step('Messages','Open the group named Photo Club.','Choose the group conversation, not a person’s private conversation.',['Maya Patel','Photo Club','Family Chat','Compose'],'Photo Club'),
  step('Photo Club · Conversation','Maya asks, “Can someone bring tape?” Open the actions for that message.','Touch and hold the exact message you want to answer.',['Hold Casey’s photo','Hold Maya’s tape question','Hold Ivy’s time update','New Group Message'],'Hold Maya’s tape question'),
  step('Maya’s Message · Actions','Start a reply attached to Maya’s question.','Reply quotes the selected bubble rather than starting an unrelated message.',['Copy','More','Reply','React'],'Reply'),
  step('Reply to Maya in Photo Club','Enter “I can bring tape” and send your quoted reply.','The draft should still show Maya’s original message above your reply.',['Send','Cancel Reply','Add Photo','New Message'],'Send','Your practice reply stayed attached to Maya’s question.',{label:'Reply text',expected:'I can bring tape'})
 ]),
 lesson(34,'Pin a family conversation','Messages','Keep Family Chat at the top of the Messages list.',[
  step('Messages · Conversation List','Open the actions for Family Chat without opening another conversation.','Touch and hold the Family Chat row to see conversation actions.',['Open Ivy Chen','Hold Photo Club','Hold Family Chat','Compose'],'Hold Family Chat'),
  step('Family Chat · Conversation Actions','Keep this conversation near the top.','Pin keeps a conversation at the top of Messages.',['Hide Alerts','Pin','Mark as Unread','Delete'],'Pin','Family Chat is pinned in the practice inbox.')
 ]),
 lesson(35,'Mute just one busy group','Messages','Pause alerts from Neighborhood Updates without muting Family Chat or all of Messages.',[
  step('Messages · Conversation List','Open Neighborhood Updates and tap its group icon at the top.','Touch the group’s name or picture in the conversation, not a message bubble.',['Family Chat · Group Info','Neighborhood Updates · Group Info','Open Settings','Compose'],'Neighborhood Updates · Group Info'),
  step('Neighborhood Updates · Group Info','Turn off notifications for this conversation only.','Turn on Hide Alerts. You stay in the group and can still read new messages.',['Leave Conversation','Add Contact','Turn on Hide Alerts','Share Contact'],'Turn on Hide Alerts'),
  step('Messages · Conversation List','Check whether only the intended group is muted.','Look for the crossed-out bell next to Neighborhood Updates.',['Family Chat · Bell Crossed Out','Neighborhood Updates · Bell Crossed Out','All Messages · Do Not Disturb','Neighborhood Updates · Pinned'],'Neighborhood Updates · Bell Crossed Out','Only the selected practice conversation was muted.')
 ]),
 lesson(36,'Find the library date in an old text','Messages','Use Messages search to find the updated library meeting date.',[
  step('Messages · Conversation List','Search your old messages for “library”.','Use the Messages search field rather than starting a new text.',['Compose','Search','Edit','Filters'],'Search'),
  step('Messages · Search','Enter “library”. Open the result explicitly labeled as the updated meeting.','Ignore the old plan and the unrelated book-return reminder.',['Photo Club · Original library plan','Family Chat · Library books due','Photo Club · Updated library plan','Mina Park · Library hours'],'Photo Club · Updated library plan',null,{label:'Search term',expected:'library'}),
  step('Photo Club · Updated Plan','The thread says: “Old plan: Friday, June 12. New plan: Saturday, June 13 at 2 PM.” Select the correct new date.','The newer message replaces the earlier plan.',['Friday, June 12','Sunday, June 14','Saturday, June 13','Friday, June 19'],'Saturday, June 13','You found the updated date in the sample thread.')
 ]),
 lesson(37,'Write and send an email','Mail','Send a practice email to the workshop organizer with the right recipient, subject, and body.',[
  step('Mail · Inbox','Open a new email without replying to a message from the inbox.','The Compose button opens a new email form.',['Edit','Compose','Search','Mailboxes'],'Compose'),
  step('New Message · To','Enter workshop@example.com and choose the matching recipient.','Check every part of the sample address before continuing.',['workshop@example.com','workshops@example.com','volunteer@example.com','Cc/Bcc'],'workshop@example.com',null,{label:'To email address',expected:'workshop@example.com'}),
  step('New Message · Subject','Enter “Workshop RSVP” as your subject, then move to the message body.','The subject is the short label, not the message itself.',['To','Cc/Bcc','Continue to Message Body','Discard Draft'],'Continue to Message Body',null,{label:'Email subject',expected:'Workshop RSVP'}),
  step('New Message · Body','Enter “I can attend.” and check that the address and subject are still correct. Then send.','Tap Send after reviewing all three fields.',['Attach File','Save Draft','Send','Cancel'],'Send','The email was sent only inside the simulator.',{label:'Message body, with the final period',expected:'I can attend.'})
 ]),
 lesson(38,'Reply only to the organizer','Mail','Reply to the organizer of a group email without sending your response to the whole group.',[
  step('Mail · Inbox','Open the organizer’s email about the workshop.','Match both the sender and the subject.',['Photo Club · Newsletter','Workshop Organizer · June Workshop','Mina Park · Photo Question','Workshops Team · Flyer Draft'],'Workshop Organizer · June Workshop'),
  step('June Workshop · Message','Open the menu with Reply and Reply All.','Tap the reply-arrow button; forwarding makes a separate email.',['Archive','Reply Arrow','Flag','Mark as Unread'],'Reply Arrow'),
  step('June Workshop · Reply Menu','Respond only to the original sender.','Reply addresses the sender. Reply All includes other group recipients.',['Forward','Reply All','Reply','Print'],'Reply'),
  step('Reply · Review Recipients','Confirm that only the workshop organizer appears in To before sending.','One organizer address and no group recipients is the right setup.',['To: workshop@example.com','To: all-attendees@example.com','To: workshop@example.com + attendees','To: Mina Park'],'To: workshop@example.com','You verified that your practice reply will only go to the organizer.')
 ]),
 lesson(39,'Attach the correct PDF from Files','Mail','Attach the final workshop flyer from Files, not a draft or a photo.',[
  step('Mail · Workshop Flyer Draft','Open the control that attaches a document from Files.','Tap the attachment actions above the keyboard, then Attach File. Photo Library opens the photo picker instead.',['Photo Library','Attach File','Scan Document','Send'],'Attach File'),
  step('Files · Document Picker','Open the folder holding the workshop files.','Choose Workshops rather than a general Downloads folder.',['Downloads','Workshops','Photos','Cancel'],'Workshops'),
  step('Files · Workshops','Select the approved PDF, not the draft or image export.','Check both the word Final and the .pdf extension.',['Workshop-Flyer-Draft.pdf','Workshop-Flyer-Final.png','Workshop-Flyer-Final.pdf','Workshop-Notes.pdf'],'Workshop-Flyer-Final.pdf'),
  step('Mail · Verify Attachment','Check that the final PDF is the only file attached before returning to the draft.','The file name on the attachment should match exactly.',['No attachments','Workshop-Flyer-Draft.pdf','Workshop-Flyer-Final.pdf','Workshop-Flyer-Final.png'],'Workshop-Flyer-Final.pdf','The practice draft contains the correct PDF. Nothing was sent.')
 ]),
 lesson(40,'Find and finish a lost email draft','Mail','Recover the volunteer email draft, correct the recipient, and finish it.',[
  step('Mail · Inbox','Open the mailbox list to find unsent mail.','Mailboxes lets you choose Drafts; Search is not needed here.',['Search','Compose','Mailboxes','Edit'],'Mailboxes'),
  step('Mailboxes','Open the folder for messages started but never sent.','Sent contains completed messages, not your unfinished draft.',['Inbox','Drafts','Sent','Trash'],'Drafts'),
  step('Drafts','Reopen the draft titled “Volunteer shift”.','Match the subject rather than selecting a nearby draft.',['Workshop RSVP','Volunteer shift','Flyer for Photo Club','New Message'],'Volunteer shift'),
  step('Volunteer Shift · Review Draft','The message body is ready. Replace the old recipient with shifts@example.com, then send.','Check the plural address shifts, not shift, before sending.',['Send','Keep Old Recipient','Discard Draft','Add Attachment'],'Send','You finished the draft with the corrected recipient. No real email went out.',{label:'Corrected To email address',expected:'shifts@example.com'})
 ])
]);
})();
