(() => {
  'use strict';
  // All screens, text entries, addresses, photos and voice transcripts are fixtures.
  window.SageLessonSets ??= [];
  const step = (screen,prompt,hint,actions,answer,extras={}) =>
    ({screen,prompt,hint,actions,answer,...extras});
  const transfer = {
    41: ["In Camera’s Photo mode, tapping the viewfinder tells it what should be sharp. If nearby words look blurry, move back a little and tap the words again.", "Photograph the label on a jar or a book cover. Open the thumbnail and zoom in to check that you can read the words."],
    42: ["The camera-switch button changes between the screen-side camera and the camera facing away from you. Look at the preview to check which is active.", "Take a photo of yourself only if you’re comfortable, then switch back and check that you can see what’s in front of the phone. You don’t have to share the photo."],
    43: ["In Video mode, the red control starts the recording; the red square stops it. The newest thumbnail is a quick way to verify footage before sharing.", "Record five seconds of an object with no people or private information in view. Open the newest thumbnail and play the whole clip."],
    44: ["The timer delays the photo after you press the shutter. Use Camera Controls or an upward swipe from the mode row; available delays can differ across iOS versions.", "Set your iPhone somewhere steady, select a short delay, and take a timed photo of an object. Check that the countdown finishes, then turn the timer off."],
    45: ["Crop changes what’s visible around the edges. Photos can revert the edit, but duplicate the picture first if you want separate cropped and untouched versions.", "Use a new practice picture of a cup. Crop away empty space, save, and reopen it to check that the whole cup still fits."],
    46: ["Use the Straighten slider under Crop for a small tilt; Rotate turns the picture by a quarter turn. Straightening can trim the edges, so check the subject before saving.", "Take a practice picture of a tilted book. Use the grid to make the top of the book level, then check that no corner was cut off."],
    47: ["An ordinary album organizes pictures already in your library. It isn’t a Shared Album; creating it doesn’t send photos to anyone.", "Make an album called Practice and add two pictures you took for practice. Reopen the album and check that it contains only those two."],
    48: ["Photos Search can narrow a large library by date. If several dates or pictures look similar, open Info to verify when your chosen photo was taken.", "Find an image you remember taking recently by searching for its month and day. Open the image and check its date in Info."],
    49: ["Recently Deleted is temporary; Photos normally keeps items for up to 30 days. It may require Face ID, Touch ID, or your passcode to open. Recover is different from permanently deleting.", "Open Recently Deleted and find the Recover control if an item you want to keep is already there. If the album is empty, stop; don’t delete a photo just to practice."],
    50: ["Use Side + Volume Up on Face ID models, or Home + Side or Top on Home-button models. If a full-screen screenshot preview appears, use its save control and choose Photos. A thumbnail-style capture saves automatically unless you delete it.", "Capture a harmless screen, such as Calculator showing 2 + 2. Locate the latest image in Photos under Media Types → Screenshots and check that it’s the right one."],
    51: ["A timer counts down to zero. Pause keeps its remaining time so you can resume; Cancel removes that countdown.", "Set a 20-second timer while you’re nearby. After you see it counting down, cancel it and confirm it’s gone from the running timers."],
    52: ["A repeating alarm follows the days selected under Repeat. Review the time and the day list before confirming so you don’t get a weekend alarm by accident.", "Make a test alarm labeled Practice for weekdays. Check the time and repeat days in Clock, then turn only that practice alarm off so it won’t ring later."],
    53: ["Switching an alarm off keeps its saved time and repeat settings. A one-time alarm has no chosen repeat days; check its time and label so you change the right switch.", "Create a practice-only alarm with a unique label. Turn that one off and confirm an unrelated alarm’s switch hasn’t changed."],
    54: ["World Clock shows another city’s local time and whether it’s ahead or behind. This can help you choose a good time to call someone in another time zone.", "Add a city in a different time zone, then compare its displayed time with your iPhone’s local time. Is it already tomorrow there?"],
    55: ["Lap records a split without interrupting the total time. Stop freezes the display; Reset clears the measurements, so read them first if you need them.", "Time two short practice intervals while seated. Check that you see two laps before stopping and resetting to zero."],
    56: ["Adding a place puts the appointment’s time and location in one place. Use a personal calendar and skip Invitees when an event is only for you.", "Create a Practice appointment for tomorrow in your personal calendar using a public library’s location and no invitees. Reopen it to check the title, time, and place."],
    57: ["Editing the existing calendar entry avoids leaving the old appointment on your calendar. Recheck its end time, location, and alert after moving the start.", "Move your own Practice appointment 30 minutes later. Reopen it to check the new start and end times, then verify there’s only one entry."],
    58: ["A scheduled reminder is a task you can check off, unlike a calendar event. Choose both a date and a time if the hour matters; alerts depend on notification settings.", "Set a harmless reminder called Practice for a few minutes from now. Before waiting for it, open its details and verify the date and time."],
    59: ["Tap the circle beside a reminder to mark it complete, not to delete it. Completed reminders may disappear from the list until you show completed items.", "Make a short private practice list with two items. Check one, then verify the other is still open. Show completed items to see the one you checked."],
    60: ["Siri may create a reminder immediately instead of asking you to confirm. Open Reminders afterward and fix a misheard date or time on the existing task rather than creating a duplicate.", "If Siri is enabled, ask for a harmless reminder called Practice tomorrow at 8 AM. Open Reminders and verify its date and time; correct that same item if necessary. You can also practice the check on a manually created reminder."],
  };
  const lesson = (id,title,app,goal,steps) => {
    const [takeaway,realPractice] = transfer[id];
    return {id,title,app,goal,steps,takeaway,realPractice};
  };
  window.SageLessonSets.push(...[
    lesson(41,'Take a clear photo','Camera','Take a practice photo with the plant label in focus.',[
      step('Camera · Video mode','You want a still photo of the label. Choose the matching camera mode.','Choose Photo, not Video.',
        ['Slo-mo','Photo','Video','Portrait'],'Photo'),
      step('Camera · Plant on a table','The plant label is closer to you than the leaves. Put the focus on the words.','Tap the part of the viewfinder that you want to look sharp.',
        ['Tap the leaves','Tap the background','Tap the printed label','Turn on flash'],'Tap the printed label',
        {feedback:'The focus square is on the label. Hold the practice phone steady.'}),
      step('Camera · Focus square on the label','Keep the label in frame and capture the still photo.','The round shutter button takes the picture.',
        ['Take Photo','Switch Camera','Change Zoom','Open last photo'],'Take Photo')
    ]),
    lesson(42,'Take a selfie and switch back','Camera','Take a sample selfie, then return to the rear camera.',[
      step('Camera · Rear view','The camera is pointing away from you. Change what it is looking at.','The circular arrows flip between the front and rear cameras.',
        ['Zoom in','Turn on Live Photo','Switch to Front Camera','Open Photos'],'Switch to Front Camera'),
      step('Camera · Front view','The pretend face is centered. Capture the selfie.','The white shutter captures a still image in Photo mode.',
        ['Start Video','Take Photo','Switch to Rear Camera','Open timer'],'Take Photo'),
      step('Camera · Front view after capture','You are done with the selfie. Leave Camera ready for a picture of something in front of the phone.','Use the camera-switch control again.',
        ['Keep Front Camera','Open the selfie','Switch to Rear Camera','Change the aspect ratio'],'Switch to Rear Camera')
    ]),
    lesson(43,'Record and play a short video','Camera','Record a pretend clip and play it back without using your camera or microphone.',[
      step('Camera · Photo mode','Get ready to record a moving clip.','Switch to Video mode before using the red record button.',
        ['Portrait','Photo','Time-lapse','Video'],'Video'),
      step('Camera · Video mode','Start recording the practice scene.','The circular red control starts the clip.',
        ['Open the thumbnail','Start Recording','Switch Camera','Change Zoom'],'Start Recording'),
      step('Camera · Recording 00:05','Five seconds is enough. Finish recording so the clip can be played.','The red square ends the recording.',
        ['Stop Recording','Keep Recording','Take a Still Photo','Open Camera Controls'],'Stop Recording'),
      step('Camera · Clip ready','Open the clip you just recorded and play it.','The last-capture thumbnail opens your new clip. In the viewer, look for Play.',
        ['Tap Thumbnail, then Play','Tap Record Again','Open Flash Controls','Switch to Photo Mode'],'Tap Thumbnail, then Play')
    ]),
    lesson(44,'Use the camera timer for a group photo','Camera','Give yourself ten seconds to step into a sample group photo.',[
      step('Camera · Group framed','You want a delay before the picture. Find the Camera controls that include the timer.','In Photo mode, Camera Controls reveals extra settings.',
        ['Tap the group to focus','Camera Controls','Switch Camera','Take Photo now'],'Camera Controls'),
      step('Camera · Extra controls','Open the setting that delays the shutter.','Choose Timer, not a setting that changes the light or framing.',
        ['Live Photo','Flash','Aspect','Timer'],'Timer'),
      step('Camera · Timer choices','Choose the longest delay, so you have time to get into the shot.','Choose 10 seconds when available. Older versions may show only 3 and 10.',
        ['Off','3 seconds','10 seconds','5 seconds'],'10 seconds'),
      step('Camera · 10s timer set','Start the countdown.','A timer setting alone doesn’t take a photo. Press the shutter.',
        ['Press Shutter','Turn off Timer','Switch to Video','Open last photo'],'Press Shutter',
        {feedback:'The practice countdown begins. In a real group photo, step into the frame and hold still.'})
    ]),
    lesson(45,'Crop the edges of a photo','Photos','Remove an empty edge while keeping the whole flower in the picture.',[
      step('Photos · Open garden photo','Go to the tools that change this photo.','Look for Edit.',
        ['Share','Edit','Info','Favorite'],'Edit'),
      step('Photos · Photo editor','You want to change the boundaries of the picture, not its colors.','Crop is the tool for trimming the edges.',
        ['Adjust','Filters','Crop','Auto Enhance'],'Crop'),
      step('Photos · Crop frame','Keep the flower in the center and remove the empty edges.','Move the frame inward, not the subject out of the frame.',
        ['Drag crop corners inward','Rotate the photo twice','Make the frame larger','Flip the photo'],'Drag crop corners inward'),
      step('Photos · Cropped preview','The flower still fits and the empty border is gone. Keep the edit.','Done saves the crop. Cancel discards the changes.',
        ['Cancel','Reset','Share','Done'],'Done')
    ]),
    lesson(46,'Straighten a tilted picture','Photos','Level the horizon in a sample photo without cropping away the subject.',[
      step('Photos · Tilted lake photo','Open the editor for the lake photo.','Tap Edit first, then look for the controls that change alignment.',
        ['Edit','Info','Play Slideshow','Hide'],'Edit'),
      step('Photos · Editing tools','Find the controls that include Straighten.','Straighten is grouped with Crop.',
        ['Filters','Adjust Light','Crop','Markup'],'Crop'),
      step('Photos · Crop and Straighten','Bring the horizon into line with the grid.','Use a small Straighten adjustment. A quarter turn is too much.',
        ['Rotate 90°','Flip horizontally','Zoom in','Adjust Straighten until level'],'Adjust Straighten until level'),
      step('Photos · Level preview','Keep the corrected picture.','Done commits the edit.',
        ['Revert','Done','Cancel','Reset'],'Done')
    ]),
    lesson(47,'Make the Garden Club album','Photos','Create a sample album named Garden Club and put exactly two garden photos in it.',[
      step('Photos · Library and Collections','Find the place where you can organize photos into albums.','Open Collections, then find Albums. On older versions Albums may be its own tab.',
        ['Search','Library','Collections','Recently Deleted'],'Collections'),
      step('Photos · Albums','Create an ordinary album for this project.','In Albums, look for the plus button and choose New Album. A folder holds albums; a Shared Album is different.',
        ['New Shared Album','New Album','New Folder','View Favorites'],'New Album'),
      step('Photos · New Album','Name this album Garden Club, then continue to choose its photos.','Enter the album name in the practice field before continuing.',
        ['Cancel','Create a folder instead','Continue to Photos','Use name “Untitled”'],'Continue to Photos',
        {entry:{label:'Album name',expected:'Garden Club'}}),
      step('Photos · Choose pictures','Add only the seedling photo and the raised-bed photo.','Select the two garden pictures and confirm. Choose Create if the new album still needs saving.',
        ['Add Seedlings + Lake','Add all photos','Select Seedlings + Raised Bed, then Create','Add only Raised Bed'],'Select Seedlings + Raised Bed, then Create')
    ]),
    lesson(48,'Find a photo from last Saturday','Photos','Find the lake photo taken on the practice phone’s previous Saturday.',[
      step('Photos · Library','This practice phone treats last Saturday as November 14, 2026. Start looking by date.','Photos Search can find a day without scrolling the whole library.',
        ['Favorites','Search','Recently Deleted','Shared Albums'],'Search'),
      step('Photos · Search field','Search for the practice date November 14.','Enter November 14. It’s a sample date, not a request for your own photos.',
        ['Show videos only','Open Search Suggestions','Clear search','Search for the date'],'Search for the date',
        {entry:{label:'Photo date',expected:'November 14'}}),
      step('Photos · Date results','Open the lake picture dated November 14, not the lake picture from a different day.','Check both the subject and the date in the sample results.',
        ['Garden · November 14','Lake · November 21','Lake · November 14','Park · November 13'],'Lake · November 14')
    ]),
    lesson(49,'Recover a recently deleted photo','Photos','Restore the sample Sunflower photo to the practice library.',[
      step('Photos · Collections','Find where the practice phone keeps recently deleted photos.','Look under Utilities in Collections for Recently Deleted.',
        ['Hidden','Favorites','Screenshots','Recently Deleted'],'Recently Deleted'),
      step('Photos · Recently Deleted','Enter the practice album and choose Sunflower. No real authentication is needed here.','The real album may ask you to unlock it. In this exercise simply choose the named photo.',
        ['View Album, then open Sunflower','Open Hidden Album','Choose Picnic instead','Select all deleted photos'],'View Album, then open Sunflower'),
      step('Photos · Deleted Sunflower photo','Keep this photo instead of removing it forever.','Recover restores the photo to the library.',
        ['Delete Permanently','Recover','Add to Hidden','Keep in Recently Deleted'],'Recover'),
      step('Photos · Confirm recovery','Finish restoring only the selected photo.','Confirm Recover Photo, not a deletion or recovery of the whole album.',
        ['Recover Photo','Cancel','Delete Photo','Recover All'],'Recover Photo')
    ]),
    lesson(50,'Take and find a screenshot','Photos','Capture a fictional event screen and find the image in Screenshots.',[
      step('Event · Sample workshop details','Take a screenshot of this pretend screen. The practice phone has Face ID–style buttons.','On that style of iPhone, briefly press the side button and volume up together, then release.',
        ['Hold Side Button only','Press Side + Volume Up together','Press Side + Volume Down together','Swipe up from the bottom'],'Press Side + Volume Up together'),
      step('Screenshot · Preview','Keep the screenshot in the photo library, without sending it anywhere.','Use the save checkmark or Done, then choose Photos when asked. With thumbnail previews, you can let the thumbnail disappear to keep the capture.',
        ['Copy and Delete','Share Screenshot','Save to Photos','Discard Screenshot'],'Save to Photos'),
      step('Photos · Collections','Find the collection that groups screenshots.','Look for Screenshots under Media Types.',
        ['Live Photos','Videos','Recently Deleted','Screenshots'],'Screenshots'),
      step('Photos · Screenshots','Open the event screenshot you just captured.','The newest sample image is the workshop details screen.',
        ['Workshop details · just now','Old route · yesterday','Garden photo · last week','Screen recording · yesterday'],'Workshop details · just now')
    ]),
    lesson(51,'Set a five-minute kitchen timer','Clock','Start a five-minute sample countdown, then cancel it before it rings.',[
      step('Clock · Bottom tabs','You want to count down five minutes, not wake up at a clock time.','Timers counts down; Stopwatch counts up.',
        ['Alarm','World Clock','Timers','Stopwatch'],'Timers'),
      step('Clock · Timer picker','Set a five-minute countdown and begin.','Use the minutes field, then Start.',
        ['Set 5 seconds, then Start','Set 5 minutes, then Start','Set 50 minutes, then Start','Return to Alarm'],'Set 5 minutes, then Start'),
      step('Clock · Active timer, 3:42 left','The food is already done. Remove the timer instead of leaving it paused.','Use the running timer’s Cancel control. Pause leaves it available to resume.',
        ['Pause','Repeat','Add 5 Minutes','Cancel Timer'],'Cancel Timer',
        {feedback:'There is no active practice countdown and no sound will play.'})
    ]),
    lesson(52,'Set a weekday alarm','Clock','Create a sample 7:00 AM alarm that repeats only Monday through Friday.',[
      step('Clock · Alarm tab','Add a new alarm without changing an existing one.','Use the Add Alarm button in the Alarm tab.',
        ['Edit existing alarm','Add Alarm','Timers','World Clock'],'Add Alarm'),
      step('Clock · New alarm','Select seven in the morning.','AM is morning. Check all three parts of the time.',
        ['Set 7:00 PM','Set 7:15 AM','Set 7:00 AM','Set 6:00 AM'],'Set 7:00 AM'),
      step('Clock · Repeat days','Make the alarm repeat on workdays only.','Choose Monday, Tuesday, Wednesday, Thursday and Friday. Leave the weekend unchecked.',
        ['Monday through Sunday','Saturday and Sunday','Never repeat','Monday through Friday'],'Monday through Friday'),
      step('Clock · 7:00 AM, Monday–Friday','Check the time and selected days, then keep the alarm.','Use the confirmation button to save the new alarm.',
        ['Save Alarm','Cancel','Add Another Alarm','Change to Every Day'],'Save Alarm')
    ]),
    lesson(53,'Turn off one alarm for tomorrow','Clock','Turn off the one-time 6:45 AM alarm while leaving your other alarms alone.',[
      step('Clock · Alarm list','Which alarm is the one you should turn off?','Look for the 6:45 AM alarm that does not repeat. The Alarm edit screen can show Never under Repeat.',
        ['6:30 AM · Weekdays','6:45 AM · Never repeat','8:00 AM · Weekends','7:00 AM · Daily'],'6:45 AM · Never repeat'),
      step('Clock · 6:45 AM one-time alarm','Keep the saved alarm, but make sure it won’t ring tomorrow.','Turn the switch off. Don’t delete the alarm or edit repeats.',
        ['Delete 6:45 AM','Turn off Weekdays','Change 6:45 AM to PM','Turn off 6:45 AM'],'Turn off 6:45 AM'),
      step('Clock · Alarm list after change','Confirm the correct state before leaving.','The one-time switch should be off. The weekday alarm should still be on.',
        ['6:45 off · 6:30 on','6:45 on · 6:30 off','Both alarms off','Both alarms on'],'6:45 off · 6:30 on')
    ]),
    lesson(54,'Add a city to World Clock','Clock','Add Tokyo, Japan, to the practice World Clock.',[
      step('Clock · World Clock and other tabs','Find the clocks for other cities.','World Clock is the tab for comparing local times.',
        ['Timer','Alarm','World Clock','Stopwatch'],'World Clock'),
      step('Clock · World Clock cities','Start adding one more city without removing an existing clock.','Use the plus or Add City button.',
        ['Edit Cities','Add City','Remove City','Sort Alarms'],'Add City'),
      step('Clock · Search for a city','Find Tokyo, Japan, in the city picker.','Enter Tokyo, then pick the matching city and country.',
        ['Toulouse, France','Kyoto, Japan','Osaka, Japan','Tokyo, Japan'],'Tokyo, Japan',
        {entry:{label:'City search',expected:'Tokyo'}})
    ]),
    lesson(55,'Time two laps and reset','Clock','Record two lap times, stop the sample stopwatch and clear it.',[
      step('Clock · Stopwatch 00:00.00','Begin timing both laps from zero.','Start begins counting up.',
        ['Lap','Reset','Start','World Clock'],'Start'),
      step('Clock · Stopwatch running, first lap finished','Record the first lap without stopping the overall time.','Lap records a split and keeps the stopwatch running.',
        ['Lap','Stop','Reset','Alarm'],'Lap'),
      step('Clock · Stopwatch running, one lap saved','The second lap has just ended. Record its split too.','Tap Lap again. You should see two recorded times.',
        ['Stop','Lap','Restart','Reset'],'Lap'),
      step('Clock · Two laps saved','Finish and clear the stopwatch so it reads zero.','Stop first. Reset is the clear control after stopping.',
        ['Keep Running','Lap then Stop','Stop, then Reset','Start a Timer'],'Stop, then Reset')
    ]),
    lesson(56,'Add an appointment with the address','Calendar','Save the sample Library workshop for Tuesday, November 24, at 10:00 AM with its location.',[
      step('Calendar · November view','Start a new appointment; don’t edit another event.','Use Add Event, usually the plus button at the top.',
        ['Calendars','Today','Inbox','Add Event'],'Add Event'),
      step('Calendar · Event title','Name the appointment Library workshop.','Enter the provided sample title before moving to the date fields.',
        ['Continue to Date and Time','Cancel','Create All-Day Event','Use title “Appointment”'],'Continue to Date and Time',
        {entry:{label:'Event title',expected:'Library workshop'}}),
      step('Calendar · Date and time','Choose Tuesday, November 24, at 10 in the morning.','Check the date and AM, and leave All-Day off.',
        ['November 24 · 10:00 PM','November 25 · 10:00 AM','November 24 · 10:00 AM','November 24 · All Day'],'November 24 · 10:00 AM'),
      step('Calendar · Location and review','Enter the fictional address 15 Practice Lane, then save the event.','Use the Location field, review the scheduled date, then choose Add.',
        ['Add Event with Location','Save without Location','Invite Contacts','Cancel Event'],'Add Event with Location',
        {entry:{label:'Practice location',expected:'15 Practice Lane'}})
    ]),
    lesson(57,'Reschedule without creating a duplicate','Calendar','Move the existing Library workshop to 11:30 AM on the same day.',[
      step('Calendar · Tuesday, November 24','Open the existing event rather than starting over.','Tap Library workshop, not the plus button.',
        ['Add an Event','Library workshop · 10:00 AM','Search Calendars','Refresh Calendar'],'Library workshop · 10:00 AM'),
      step('Calendar · Event details','Choose the control that updates this event in place.','Edit changes this item. Duplicating keeps the old one.',
        ['Duplicate','Delete Event','Edit','Share Event'],'Edit'),
      step('Calendar · Edit event','Update the start time only. Keep the same day and the existing location.','Select 11:30 AM on November 24.',
        ['November 25 · 11:30 AM','November 24 · 11:30 PM','November 24 · 10:00 AM','November 24 · 11:30 AM'],'November 24 · 11:30 AM'),
      step('Calendar · Updated event preview','Keep the change and leave only one Library workshop.','Save the edits to this event rather than adding another event.',
        ['Done — Save Changes','Save a Copy','Add New Event','Cancel Changes'],'Done — Save Changes')
    ]),
    lesson(58,'Set a reminder for tomorrow morning','Reminders','Create a sample reminder to return library books tomorrow at 9:00 AM.',[
      step('Reminders · My Lists','Start a reminder, not a separate list.','Choose New Reminder or the plus button.',
        ['Add List','New Reminder','Completed','Flagged'],'New Reminder'),
      step('Reminders · New Reminder title','Enter Return library books as the title.','Use the supplied practice title before setting the date.',
        ['Set Location','Cancel','Open Date and Time','Add Photo'],'Open Date and Time',
        {entry:{label:'Reminder title',expected:'Return library books'}}),
      step('Reminders · Date and time','Set the reminder for tomorrow morning at nine.','Check both Tomorrow and AM.',
        ['Today · 9:00 AM','Tomorrow · 9:00 PM','Tomorrow · 9:00 AM','Next Week · 9:00 AM'],'Tomorrow · 9:00 AM'),
      step('Reminders · Review','The title and due time are correct. Save the practice reminder.','Done keeps the reminder. This exercise schedules no real notification.',
        ['Cancel','Change to No Date','Add a second reminder','Done'],'Done')
    ]),
    lesson(59,'Check off only the groceries you bought','Reminders','Mark apples and oats complete, leaving milk and rice on the practice list.',[
      step('Reminders · My Lists','Open the sample list that contains the groceries.','Choose Groceries; Completed shows things already checked off.',
        ['Today','Groceries','Flagged','Completed'],'Groceries'),
      step('Reminders · Apples, oats, milk and rice unchecked','You just picked up apples. Mark only that row complete.','Tap the empty circle beside Apples. Don’t delete the list item.',
        ['Check Apples','Check Milk','Edit Apples','Check All'],'Check Apples'),
      step('Reminders · Apples checked','You also bought oats. Mark them complete and leave milk and rice alone.','Tap the empty circle beside Oats, then check what remains.',
        ['Check Rice','Check Milk','Check Oats','Uncheck Apples'],'Check Oats'),
      step('Reminders · Review checklist','Which items should still be unchecked?','Only the items you didn’t buy should remain open.',
        ['Apples and milk','Apples and oats','Oats and rice','Milk and rice'],'Milk and rice')
    ]),
    lesson(60,'Check and correct a voice reminder','Reminders','Practice a pretend voice request, then check and correct the task it created. No microphone is used.',[
      step('Practice voice assistant · No microphone access','Try the sample request to water the seedlings tomorrow at 8:00 AM.','Use the provided text example. The phone won’t listen to you.',
        ['Use “Remind me to water the seedlings tomorrow at 8 AM”','Use “Set an alarm for 8 PM”','Use “Open Camera”','Use “Remind me next week”'],'Use “Remind me to water the seedlings tomorrow at 8 AM”'),
      step('Reminders · Water the seedlings, Today at 8:00 AM','The assistant created the task, but misheard one detail. What needs correcting on the reminder?','Compare Today on screen with Tomorrow in your request.',
        ['Change the title','Change the date to Tomorrow','Change the time to 8:00 PM','Save without checking'],'Change the date to Tomorrow'),
      step('Reminders · Edit Water the seedlings, Tomorrow at 8:00 AM','Verify the title, date and time, then save the change to this reminder.','Read back Tomorrow at 8:00 AM, then save.',
        ['Cancel Reminder','Switch it to Today','Add a duplicate','Done · Save the Change'],'Done · Save the Change',
        {feedback:'The sample reminder was saved for Tomorrow at 8:00 AM. No real command or notification was sent.'})
    ])
  ]);
})();
