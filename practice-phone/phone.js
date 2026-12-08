(() => {
'use strict';
const $=id=>document.getElementById(id), screen=$('screen');
const settingsUI=window.PracticeSettingsUI;let settingsValues={};
const photos={garden:{name:'Garden', sky:'#c8eae0',hill:'#59835f',base:'#779b62',detail:'<path d="M42 71V50m24 21V45m45 26V49" stroke="#164937" stroke-width="3"/><circle cx="42" cy="48" r="7" fill="#ecad76"/><circle cx="66" cy="43" r="8" fill="#f4cf82"/><circle cx="111" cy="48" r="7" fill="#e69c94"/>'},lake:{name:'Lake',sky:'#c9e4ef',hill:'#6b8b7f',base:'#6c9ca9',detail:'<path d="M23 64h45m25 7h39m-63 8h38" stroke="#cce9ed" stroke-width="3" stroke-linecap="round"/>'}};
Object.assign(photos,{park:{name:'Park',sky:'#d6e8f5',hill:'#84a874',base:'#80ac68',detail:'<path d="M68 90l21-34 11 2-13 32z" fill="#e4d4ae"/><path d="M34 74V45m83 29V53" stroke="#594b39" stroke-width="4"/><circle cx="34" cy="43" r="13" fill="#487a57"/><circle cx="117" cy="49" r="11" fill="#487a57"/>'},harbor:{name:'Harbor',sky:'#f1cebc',hill:'#8f7d94',base:'#67749a',detail:'<path d="M38 75h38l-8 5H47zM54 72V47l17 25z" fill="#f2e6d1"/><path d="M95 68h26m-19 12h20" stroke="#fabda6" stroke-width="2"/>'}});
function picture(key){const p=photos[key];return '<svg class="art" aria-hidden="true" viewBox="0 0 150 90"><rect width="150" height="90" fill="'+p.sky+'"/><circle cx="113" cy="23" r="10" fill="#f9e3ac"/><path d="M0 53L35 27l24 15 25-19 66 36v31H0z" fill="'+p.hill+'"/><path d="M0 62q45-13 86-6t64 0v34H0z" fill="'+p.base+'"/>'+p.detail+'</svg>'}
const icons={
 messages:'<path fill="currentColor" d="M16 4C8.8 4 4 8.7 4 14.3c0 3 1.4 5.4 3.9 7.2L6 27l6.9-3.1c1 .2 2 .3 3.1.3 7.2 0 12-4.2 12-10S23.2 4 16 4Z"/>',
 photos:'<g style="mix-blend-mode:multiply" opacity=".91"><ellipse cx="16" cy="10" rx="5" ry="7" fill="#ef854d"/><ellipse cx="22" cy="15" rx="7" ry="5" fill="#f0c955"/><ellipse cx="20" cy="21" rx="5" ry="7" fill="#73b966"/><ellipse cx="12" cy="21" rx="5" ry="7" fill="#68aadf"/><ellipse cx="10" cy="14" rx="7" ry="5" fill="#c786d0"/></g>',
 contacts:'<circle cx="16" cy="11" r="5" fill="#78432a"/><path d="M6 26q0-9 10-9t10 9" fill="#78432a"/>',
 settings:'<path d="M16 4v24M4 16h24M8 8l16 16M24 8 8 24" stroke="#373b48" stroke-width="3"/><circle cx="16" cy="16" r="9" fill="#373b48"/><circle cx="16" cy="16" r="4" fill="#c4c9d4"/>'
};
Object.assign(icons,{
 phone:'<path fill="white" d="M8 4l5 6-3 4q4 6 8 7l4-4 6 5-2 5C17 29 3 15 4 6z"/>',
 safari:'<circle cx="16" cy="16" r="13" fill="#3f9af1" stroke="white"/><path d="m23 8-5 10-9 6 5-11z" fill="white"/><path d="m23 8-5 10-4-5z" fill="#e34b54"/>',
 camera:'<rect x="3" y="8" width="26" height="17" rx="4" fill="#272930"/><path d="M11 8l2-3h6l2 3" fill="#272930"/><circle cx="16" cy="16.5" r="5" fill="#aab6cc"/>',
 notes:'<path d="M4 6h24v5H4z" fill="#efb942"/><path d="M7 15h18M7 20h18M7 25h12" stroke="#989378"/>',
 calendar:'<path d="M4 5h24v6H4z" fill="#e65050"/><text x="16" y="25" text-anchor="middle" font-size="16" font-weight="700">21</text>',
 clock:'<circle cx="16" cy="16" r="13" fill="#fff"/><path d="M16 7v9l7 4" stroke="#25262d" stroke-width="2" fill="none"/>',
 mail:'<rect x="3" y="7" width="26" height="18" rx="3" fill="white"/><path d="m4 9 12 9L28 9" fill="none" stroke="#367fd0" stroke-width="1.5"/>',
 calculator:'<rect x="4" y="4" width="24" height="24" rx="5" fill="#25272a"/><path d="M9 10h14m-13 7h3m6 0h3m-12 5h3m6 0h3" stroke="#f4b75a" stroke-width="2" stroke-linecap="round"/>',
 weather:'<circle cx="12" cy="12" r="6" fill="#f8d36c"/><path d="M8 23c0-3 2-5 5-5 0-4 8-6 10-1 7 0 7 8 2 8H12q-4 0-4-2" fill="white"/>'
});
Object.assign(icons,{
 maps:'<rect x="2" y="2" width="28" height="28" rx="7" fill="#bce4c5"/><path d="M0 19h32M17 0v32M0 7l32 22" stroke="#fff" stroke-width="3"/><path d="M4 29l24-24" stroke="#3695ff" stroke-width="3"/><circle cx="20" cy="13" r="4" fill="#0860bb" stroke="white"/>',
 facetime:'<rect x="4" y="8" width="16" height="16" rx="4" fill="#fff"/><path d="m20 13 8-5v16l-8-5z" fill="#fff"/>',
 files:'<path d="M3 9h10l3 3h13v14H3z" fill="#2a90e6"/><path d="M3 13h26" stroke="#80c2ff" stroke-width="2"/>',
 reminders:'<circle cx="7" cy="7" r="3" fill="#e45f77"/><circle cx="7" cy="16" r="3" fill="#4698e8"/><circle cx="7" cy="25" r="3" fill="#efb443"/><path d="M13 7h14M13 16h14M13 25h14" stroke="#696b77" stroke-width="2"/>'
});
const apps=[['calendar','Calendar'],['photos','Photos'],['camera','Camera'],['mail','Mail'],['clock','Clock'],['weather','Weather'],['notes','Notes'],['calculator','Calculator'],['contacts','Contacts'],['settings','Settings'],['maps','Maps'],['facetime','FaceTime'],['files','Files'],['reminders','Reminders']];
const dock=[['phone','Phone'],['safari','Safari'],['messages','Messages']];
const pageTwo=[['books','Books'],['music','Music'],['tips','Tips']];
Object.assign(icons,{
 books:'<path d="M3 7q6-2 12 2v17q-6-4-12-2zm26 0q-6-2-12 2v17q6-4 12-2z" fill="white"/>',
 music:'<path d="M13 8v14m0-10 12-3m0-4v14" stroke="#fff" stroke-width="3" stroke-linecap="round"/><ellipse cx="9" cy="23" rx="5" ry="3.5" fill="white"/><ellipse cx="21" cy="20" rx="5" ry="3.5" fill="white"/>',
 tips:'<path d="M16 5a8 8 0 0 0-5 14l2 4h6l2-4a8 8 0 0 0-5-14zm-3 21h6m-5 3h4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>'
});
const appTitle=Object.fromEntries([...apps,...dock,...pageTwo]);
let homePage=0, shelfOpen=false, sampleTrack=0, samplePlaying=false, tipIndex=0;
const sampleTracks=['Golden Hour','Library Walk','Blue Sky'];
const sampleTips=[['Search from Home','Swipe down from the middle of your Home Screen to look for an app.'],['See open apps','Swipe up from the bottom and pause to open the App Switcher.'],['Quick controls','Swipe down from the top-right corner to open Control Center.']];
function renderHome(){
 const grid=homePage?'<div class="home-widgets">'+button('weather','Weather widget, Cupertino','<span>Cupertino</span><strong>64°</strong><span>⛅ Partly cloudy</span><small>H: 72°  L: 51°</small>','home-widget widget-weather')+button('calendar','Calendar widget, Saturday 21','<span>SATURDAY</span><strong>21</strong><small>Photo workshop</small>','home-widget widget-date')+'</div>':'';
 return '<div class="home-page-panel">'+grid+'<div class="apps">'+(homePage?pageTwo:apps).map(args=>app(...args)).join('')+'</div></div><div class="home-page-tools"><div class="home-dots" role="group" aria-label="Home Screen pages">'+[0,1].map(i=>'<button type="button" data-a="homePage" data-v="'+i+'" aria-label="Home Screen page '+(i+1)+'" aria-current="'+(homePage===i?'page':'false')+'"><span></span></button>').join('')+'</div>'+'</div><div class="dock">'+dock.map(args=>app(...args)).join('')+'</div>';
}
function turnHomePage(next,focus=false){
 if(page!=='home'||next<0||next>1||next===homePage)return;
 const dir=next>homePage?1:-1;homePage=next;paint();
 runMotion(screen.querySelector('.home-page-panel'),[{transform:'translateX('+(28*dir)+'%)',opacity:.65},{transform:'translateX(0)',opacity:1}],230);
 if(focus)screen.querySelector('[aria-current=page]')?.focus({preventScroll:true});
}
function extraPracticeApp(){
 if(page==='books')return '<h2 class="big" tabindex="-1">'+(shelfOpen?'A Walk in the Park':'Books')+'</h2><div class="extra new-app">'+(shelfOpen?'<p>The path curved past a quiet lake. Maya paused to watch a heron take flight.</p>'+button('bookToggle','Back to Library'):'<p class="muted">Library</p>'+button('bookToggle','Open A Walk in the Park','<span class="practice-book">A Walk<br>in the Park</span>','practice-book-button')+'<p>1 sample book</p>')+'</div>';
 if(page==='music')return '<h2 class="big" tabindex="-1">Music</h2><div class="extra new-app music-demo"><p class="muted">Library · Sample tracks</p>'+sampleTracks.map((t,i)=>button('sampleTrack',t,'<span class="track-art">♪</span><span>'+t+'</span>','sample-track',String(i))).join('')+'<div class="sample-player"><span>'+sampleTracks[sampleTrack]+'<small>Playback preview · No audio</small></span>'+button('samplePlay',samplePlaying?'Pause':'Play',samplePlaying?'Ⅱ':'▶')+'</div></div>';
 if(page==='tips')return '<h2 class="big" tabindex="-1">Tips</h2><div class="extra new-app"><section class="sample-tip"><small>IPHONE ESSENTIALS · '+(tipIndex+1)+' OF '+sampleTips.length+'</small><h3>'+sampleTips[tipIndex][0]+'</h3><p>'+sampleTips[tipIndex][1]+'</p>'+button('nextTip','Next tip')+'</section></div>';
 return '';
}
let place='', route=false, walking=false, videoContact='', muted=false, videoOff=false, folder='', file='', reminders=[{text:'Bring library books',done:false}], newReminder='';
let sys='', assist=false, bold=false, borders=false, motion=false, brightness=100, plane=false, torch=false, rotation=false;
let controlPage='favorites', airdrop=false, focus=false, playing=false, mirror=false, track=0;
const manageControl=()=>window.PracticeControl;
const practiceModules={clock:'PracticeClock',mail:'PracticeMail',weather:'PracticeWeather',notes:'PracticeNotes',calculator:'PracticeCalculator'};
let capturedIndex=0, photoOrigin='photos';
function captureSample(key){const id='capture'+(++capturedIndex);photos[id]={...photos[key],name:'Camera capture '+capturedIndex};return id;}
const cameraUI=window.PracticeCamera?.init({screen,paint,picture,
 capture:captureSample,
 openPhoto:key=>showPhoto(key,'camera')
});
const photoVisual=key=>cameraUI?.decorate(picture(key),key)||picture(key);
const photoViewer=window.PracticePhotoViewer?.init({screen,paint,selectPhoto:key=>{if(!Object.hasOwn(photos,key))return;galleryPic=key;paint();}});
function showPhoto(key,origin){
 if(!Object.hasOwn(photos,key))return;
 photoViewer?.reset();photoOrigin=origin;galleryPic=key;go('photo');
}
let notes='', calc='0', cameraCaptured=false, mailOpen=false, callName='', contrast=false;
const mapPlaces=['Library','Community Park'];
function mapsView(){
 return '<div class="sample-map" role="img" aria-label="Fictional neighborhood map"><svg viewBox="0 0 300 110" aria-hidden="true"><rect width="300" height="110" fill="#dde7cb"/><path d="M2 24h297M5 81h295M105 0v110M238 0v110" stroke="#fff" stroke-width="12"/><path d="M243 0h57v35h-57z" fill="#9ccf9c"/>'+(route?'<path d="'+(place==='Library'?'M26 81h79V24h70':'M26 81h212V24h35')+'" fill="none" stroke="#236be8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>':'')+'<circle cx="26" cy="81" r="6" fill="#1663d3" stroke="#fff" stroke-width="2"/><circle cx="175" cy="24" r="5" fill="#ad2525"/><circle cx="273" cy="24" r="5" fill="#206459"/><text x="13" y="103">Start</text><text x="150" y="15">Library</text><text x="250" y="45">Park</text></svg></div><p class="muted">Sample map · Not for real navigation</p>'+(place?'<h3>'+place+'</h3>'+(route?'<p>Walking · '+(place==='Library'?'6':'9')+' simulated minutes</p>'+(walking?'<ol><li>Follow the marked path.</li><li>Turn at the sample intersection.</li><li>Arrive at '+place+'.</li></ol>'+button('mapEnd','End route'):button('mapWalk','Start route')):button('mapRoute','Directions'))+button('mapClear','Choose another place'):'<h3>Choose a destination</h3>'+mapPlaces.map(n=>button('mapPlace',n,'<span>●</span><strong>'+n+'</strong><span>›</span>','row',n)).join(''));
}
let photoTab='Library', photoQuery='', phoneTab='Calls', dialDigits='', calendarDay=21, clockTab='Alarms', alarmOn=true, notePage=false;
const sampleEvent={14:'10:00 AM · Photo workshop',21:'10:00 AM · Library visit',26:'2:00 PM · Call Maya'};
const appTabs=(action,labels,current)=>'<div class="native-tabs" aria-label="App tabs">'+labels.map(([label,glyph])=>button(action,label,'<span aria-hidden="true">'+glyph+'</span>'+label,'native-tab'+(current===label?' selected':''),label)).join('')+'</div>';
function photoGallery(){
 const keys=Object.keys(photos).filter(k=>photos[k].name.toLowerCase().includes(photoQuery.trim().toLowerCase()));
 return '<div class="library-grid">'+(keys.length?keys.map(k=>button('viewPhoto',photos[k].name+' photo',photoVisual(k)+'<span class="sr-only">'+photos[k].name+'</span>','library-image',k)).join(''):'<p class="enter">No sample photos match.</p>')+'</div>';
}
function photosView(){
 const tabs=appTabs('photoTab',[['Library','▦'],['Collections','▣'],['Search','⌕']],photoTab);
 let body=photoTab==='Collections'?'<div class="collection"><h3>Albums</h3>'+button('photoCollection','Recent Days',picture('garden')+'<strong>Recent Days</strong>','album')+'<p>Practice library only.</p></div>'
  :photoTab==='Search'?'<input id="photoSearch" class="search" type="search" aria-label="Search sample photos" placeholder="Search photos" value="'+esc(photoQuery)+'"><div id="galleryResults">'+photoGallery()+'</div>'
  :'<p class="photo-date">November 2026</p>'+photoGallery();
 return '<h2 class="big" tabindex="-1">'+(photoTab==='Library'?'Photos':photoTab)+'</h2><div class="native-body">'+body+'</div>'+tabs;
}
function calendarView(){
 const days=Array.from({length:30},(_,i)=>i+1);
 return '<div class="native-calendar"><h3>November 2026</h3><div class="calendar-grid">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>'<span>'+x+'</span>').join('')+days.map(n=>toggle('calendar:'+n,String(n),n===calendarDay).replace('data-a="calendar:'+n+'"','data-a="calendarDate" data-v="'+n+'"').replace(' · '+(n===calendarDay?'On':'Off'),'').replace('</button>',(sampleEvent[n]?'<i aria-hidden="true"></i>':'')+'</button>')).join('')+'</div><h4>November '+calendarDay+'</h4><p>'+(sampleEvent[calendarDay]||'No events')+'</p>'+button('today','Today')+'</div>';
}
function phoneView(){
 if(callName)return '<div class="callbox"><span class="person">☎</span><h3>'+esc(callName)+'</h3><p role="status">Practice call. Your phone did not dial.</p>'+button('endCall','End call')+'</div>';
 if(phoneTab==='Keypad')return '<output class="dial-display">'+esc(dialDigits)+'</output><div class="dial-grid">'+['1','2','3','4','5','6','7','8','9','*','0','#'].map(x=>button('dialDigit',x,x,'dial-key',x)).join('')+'</div><div class="dial-actions">'+button('dialCall','Place practice call','☎','dial-call')+button('dialDelete','Delete last digit','⌫')+'</div>';
 if(phoneTab==='Contacts')return '<h3>Contacts</h3>'+personRows();
 return '<h3>Favorites</h3><div class="favorites">'+names.map(n=>button('friend',n,avatar(n)+'<span>'+n+'</span>','favorite',n)).join('')+'</div><h3>Recents</h3>'+names.map((n,i)=>button('friend','Call '+n,avatar(n)+'<span><strong>'+n+'</strong><small>'+(i?'Yesterday':'Today')+' · Practice call</small></span><span aria-hidden="true">☎</span>','row',n)).join('');
}
function clockView(){
 if(clockTab==='Alarms')return '<p class="native-caption">Other</p><div class="clock-alarm"><span><strong>7:30</strong> AM<small>Practice alarm</small></span>'+toggle('alarmToggle','Alarm',alarmOn)+'</div><p>Does not set a real alarm.</p>';
 if(clockTab==='World Clock')return '<p>Sample city time</p><div class="clock-alarm"><span>Cupertino</span><strong>9:41</strong></div><div class="clock-alarm"><span>New York</span><strong>12:41</strong></div>';
 return '<p>'+clockTab+' is shown for orientation in this demo. It does not run a timer.</p>';
}
function extras(){
 let inner='';
 if(page==='maps')inner=mapsView();
 if(page==='facetime')inner=videoContact?'<div class="callbox"><span class="person">'+videoContact[0]+'</span><h3>'+videoContact+'</h3><p role="status">Practice call · No camera or mic is connected</p></div><div class="tile-grid">'+toggle('mute','Mute',muted)+toggle('video','Camera off',videoOff)+button('videoEnd','End call')+'</div>':'<p>Choose someone to practice a video call.</p>'+names.map(n=>button('videoStart','Call '+n,avatar(n)+'<strong>'+n+'</strong><span>›</span>','row',n)).join('');
 if(page==='files')inner=file?button('fileBack','Back to folder')+'<h3>'+file+'</h3><div class="filepreview"><strong>Community workshop</strong><p>Bring a notebook and meet at the library entrance at 10:00.</p></div><p>Sample document. No files are read from your device.</p>':folder?button('fileBack','Browse locations')+'<h3>'+folder+'</h3>'+button('fileOpen','Workshop notes.txt','▤ &nbsp; Workshop notes.txt'):'<h3>Locations</h3>'+['On My iPhone','iCloud Drive'].map(n=>button('folder',n,'<span>▰</span><strong>'+n+'</strong><span>›</span>','row',n)).join('')+'<p>Practice locations. No cloud account is connected.</p>';
 if(page==='reminders')inner='<h3>My List</h3><div class="rlist">'+reminders.map((item,i)=>'<label class="reminder"><input type="checkbox" data-reminder="'+i+'" '+(item.done?'checked':'')+'><span>'+esc(item.text)+'</span></label>').join('')+'</div><form id="addReminder"><label for="reminderText">New reminder</label><div class="reminder-entry"><input id="reminderText" maxlength="80" value="'+esc(newReminder)+'" required><button type="submit">Add</button></div></form><p>Practice list only. No notifications are scheduled.</p>';
 if(page==='phone')return '<h2 class="big" tabindex="-1">'+(phoneTab==='Calls'?'Calls':phoneTab)+'</h2><div class="extra native-body">'+phoneView()+'</div>'+appTabs('phoneTab',[['Calls','☎'],['Contacts','◉'],['Keypad','⠿']],phoneTab);
 if(page==='safari')inner='<label for="webaddress">Address</label><input class="appfield" id="webaddress" value="example.com" readonly><h3>Practice browser</h3><p>This is a sample page. You can return Home without opening a real website.</p>';
 if(page==='notes')inner=notePage?button('noteList','Notes','‹ Notes')+'<label for="sampleNote">Practice note</label><textarea class="appfield" id="sampleNote" rows="7" placeholder="Type a practice note…">'+esc(notes)+'</textarea>':'<p class="native-caption">On My iPhone</p>'+button('editNote','Open practice note','<strong>Practice note</strong><small>'+esc(notes||'No additional text')+'</small>','note-card')+button('editNote','New note');
 if(page==='calendar')inner=calendarView();
 if(page==='clock')return '<h2 class="big" tabindex="-1">'+clockTab+'</h2><div class="extra native-body">'+clockView()+'</div>'+appTabs('clockTab',[['World Clock','◎'],['Alarms','◷'],['Stopwatch','◴'],['Timers','◵']],clockTab);
 if(page==='weather')inner='<p class="readout">72°</p><p>Partly cloudy</p><p>Sample forecast, not live weather.</p>';
 if(page==='mail')inner=mailOpen?'<h3>Welcome to Practice Phone</h3><p>This is a sample email. No real inbox is connected.</p>'+button('mailToggle','Back to Inbox'):'<h3>Inbox</h3>'+button('mailToggle','Open sample email','Welcome to Practice Phone');
 if(page==='camera')return '<div class="camera-screen"><h2 tabindex="-1" class="sr-only">Camera</h2><div class="camera-toolbar">Practice camera <span aria-hidden="true">4:3</span></div><div class="camera-view shot">'+picture('garden')+'</div><div class="camera-foot"><span>PHOTO</span>'+button('capture','Take sample photo','<i></i>','shutter')+(cameraCaptured?'<small role="status">Sample photo taken</small>':'<small>No camera access</small>')+'</div></div>';
 if(page==='calculator')inner='<output class="readout" id="calcOut">'+esc(calc)+'</output><div class="keypad">'+['7','8','9','+','4','5','6','−','1','2','3','=','C','0'].map(v=>button('calc',v,v,'',v)).join('')+'</div>';
  const title=page==='files'?'Browse':page==='mail'?(mailOpen?'Mail':'Inbox'):appTitle[page];
 const footer=page==='safari'?'<div class="browser-foot"><span>▣</span><strong>example.com</strong><span>⋯</span></div>':page==='files'?'<div class="browser-foot" aria-hidden="true"><span>Recents</span><strong>Browse</strong></div>':'';
 return '<h2 class="big" tabindex="-1">'+title+'</h2><div class="extra native-body">'+inner+'</div>'+footer;
}
const names=['Maya','Luis'], summaries={Maya:'That garden looked beautiful!',Luis:'Was that the lake near your house?'}, targets=[['Maya','garden'],['Luis','lake']];
const contactsUI=window.PracticeContacts;
let contactsState=contactsUI?.blank();
let page='home', backTo='messages', overlay='', pick=null, galleryPic=null, friend=null, round=0, help=false, done=false, large=false, note='';
let history={}, drafts={}, practiceMode='menu', flashlightStep=0;
const fresh=()=>{history={Maya:[],Luis:[]};drafts={Maya:{photo:null,text:''},Luis:{photo:null,text:''}}};fresh();
window.PracticeMessageCopy=({recipient,title,text})=>{
 const match={'Maya Chen':'Maya','Luis Rivera':'Luis'}[recipient];
 if(!names.includes(match))return;
 history[match].push({noteCopy:{title:String(title),text:String(text)}});
};

const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
const button=(a,label,body=label,cls='',v='')=>'<button type="button" class="'+cls+'" data-a="'+a+'"'+(v?' data-v="'+v+'"':'')+' aria-label="'+esc(label)+'">'+body+'</button>';
const app=(a,label,show=true)=>button(a,label,'<span class="tile '+a+'"><svg aria-hidden="true" viewBox="0 0 32 32">'+icons[a]+'</svg></span>'+(show?label:''),'app');
const avatar=n=>'<span aria-hidden="true" class="person '+n.toLowerCase()+'">'+n[0]+'</span>';
const top=(label,back,backLabel,tail='')=>'<div class="top">'+(back?button(back,backLabel,'‹ '+backLabel):'<span class="spacer"></span>')+'<h2 tabindex="-1">'+label+'</h2>'+(tail||'<span class="spacer"></span>')+'</div>';
const matches=(b,a,v)=>b.dataset.a===a&&(!v||b.dataset.v===v);
const isComplete=()=>done;
function guidance(){
 if(practiceMode!=='photo')return ['','',''];
 const [who,key]=targets[round], label=photos[key].name;
 if(done)return ['','',round?'Lesson complete. On your real phone, check the contact and photo before you send.':'Next: send the lake photo to Luis without the guide.'];
 if(page==='home')return ['messages','','Tap the green Messages icon, or swipe down to find it in Search.'];
 if(page==='spotlight')return ['spot','','Search for Messages and tap the result.'];
 if(page==='contacts'&&contactsUI)return ['home','','Go Home and open Messages to find '+who+'.'];
 if(page==='messages'||page==='compose'||page==='contacts')return ['friend',who,'Open the conversation with '+who+'.'];
 if(page!=='thread')return ['home','','Swipe up from the bottom to go Home, then open Messages.'];
 if(friend!==who)return ['back','','Go back and open the conversation with '+who+'.'];
 if(overlay==='add'||overlay==='more'||overlay==='attachInfo'||overlay==='attachmentCamera')return ['attach','','Tap Photos.'];
 if(overlay==='picker')return pick===key?['confirm','','Tap Done to attach your photo.']:['pick',key,'Select the '+label.toLowerCase()+' photo.'];
 const d=drafts[friend];
 if(d.photo===key)return ['send','','Tap the blue up arrow to send.'];
 if(d.photo)return ['remove','','Remove that photo, then choose the '+label.toLowerCase()+' photo.'];
 return ['add','','Tap + beside the message field.'];
}
function personRows(filter=''){
 return names.filter(n=>n.toLowerCase().includes(filter.toLowerCase())).map(n=>button('friend',n,avatar(n)+'<span><strong>'+n+'</strong>'+(page==='messages'?'<span class="preview">'+(history[n].length?'Latest: '+(history[n].at(-1).photo?'Photo':history[n].at(-1).contactCard?'Contact card':'Message'):summaries[n])+'</span>':'')+'</span><span class="chev" aria-hidden="true">›</span>','row',n)).join('')||'<p class="enter">No sample contacts match.</p>';
}
function grid(action){return '<div class="photos">'+Object.keys(photos).map(k=>button(action,photos[k].name+' photo',picture(k)+'<span>'+photos[k].name+'</span>','photo',k)).join('')+'</div>'}
function toggle(a,label,on){return button(a,label,label+' · '+(on?'On':'Off')).replace('<button ','<button aria-pressed="'+on+'" ');}
const spotSuggested=['messages','photos','camera','settings','safari','mail','clock','notes'];
const spotMagnifier='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.4 15.4 4.3 4.3"/></svg>';
let spotSymbols=false,spotShift=false,spotMore=false;
function spotMatches(query){
 const q=query.trim().toLowerCase();if(!q)return [];
 return Object.entries(appTitle).filter(([,name])=>name.toLowerCase().includes(q))
 .sort((a,b)=>Number(!a[1].toLowerCase().startsWith(q))-Number(!b[1].toLowerCase().startsWith(q))||a[1].localeCompare(b[1]));
}
const spotIcon=key=>'<span class="tile '+key+'"><svg aria-hidden="true" viewBox="0 0 32 32">'+icons[key]+'</svg></span>';
function results(query){
 const q=query.trim(),matches=spotMatches(q);
 if(!q){
   if(settingsValues.searchSuggestions===false)return '<p class="spot-empty">Type to search your practice apps.</p>';
   const apps=spotMore?Object.keys(appTitle):spotSuggested;
   return '<section class="spot-suggestions"><header><h2>Siri Suggestions</h2>'+button('spotMore',spotMore?'Show Less':'Show More',spotMore?'Show Less':'Show More','spot-more')+'</header>'+
   '<div class="spot-grid apps">'+apps.map(k=>app(k,appTitle[k])).join('')+'</div></section>';
 }
 if(!matches.length)return '<p class="spot-empty" role="status">No matching practice apps.</p>';
 const row=([key,name])=>button(key,name,spotIcon(key)+'<strong>'+esc(name)+'</strong><span class="spot-open" aria-hidden="true">↗</span>','spot-result app');
 return '<section class="spot-suggestions"><header><h2>Top Hit</h2></header><div class="spot-group">'+row(matches[0])+'</div></section>'+
   (matches.length>1?'<section class="spot-suggestions"><header><h2>Apps</h2></header><div class="spot-group">'+matches.slice(1).map(row).join('')+'</div></section>':'');
}
function spotKeyMarkup(){
 const key=(code,label,content,style='')=>'<button type="button" tabindex="-1" class="spot-key '+style+'" data-a="spotKey" data-v="'+esc(code)+'" aria-label="'+esc(label)+'">'+content+'</button>';
 const letters=spotSymbols?['1234567890','-/:;()$&@','.,?!+#']:['qwertyuiop','asdfghjkl','zxcvbnm'];
 return letters.map((row,i)=>'<div class="spot-keyrow">'+(i===2&&!spotSymbols?key('SHIFT','Shift',spotShift?'⬆':'⇧','spot-special'):'')+
  [...row].map(c=>{const upper=spotShift?c.toUpperCase():c;return key(upper,upper,esc(upper));}).join('')+
  (i===2?key('BACK','Delete character','⌫','spot-special'):'')+'</div>').join('')+
  '<div class="spot-keyrow spot-key-bottom">'+key('MODE',spotSymbols?'Letters':'Numbers and symbols',spotSymbols?'ABC':'123','spot-mode')+key(' ','Space','space','spot-space')+key('GO','Search',spotMagnifier,'spot-go')+'</div>';
}
function spotlightView(){
 // Render the blurred backdrop as decoration, never a second launcher.
 const backdrop=renderHome().replace(/<button type="button"([^>]*)>/g,'<span data-decoration$1>').replaceAll('</button>','</span>');
 return '<section class="spot-ui" aria-label="Spotlight Search"><div class="spot-background" aria-hidden="true" inert>'+backdrop+'</div>'+
  '<div id="results" class="spot-results" aria-label="Search results">'+results('')+'</div>'+
  '<div class="spot-console"><form id="spotForm" class="spot-form" role="search" aria-label="Search practice apps">'+spotMagnifier+
  '<input type="text" id="spot" role="searchbox" aria-label="Search apps" placeholder="Search" inputmode="none" autocomplete="off" enterkeyhint="search" maxlength="60">'+
  '<button id="spotClear" type="button" aria-label="Clear text" data-a="spotClear" hidden>×</button></form>'+
  '<div class="spot-keyboard" aria-label="Practice keyboard" id="spotKeyboard">'+spotKeyMarkup()+'</div></div></section>';
}
function syncSpot(){
 const input=$('spot');if(!input)return;
 $('results').innerHTML=results(input.value);$('spotClear').hidden=!input.value;
 $('results').scrollTop=0;
}
function launchSpot(){
 const match=spotMatches($('spot')?.value||'')[0];if(match)go(match[0]);
}
function tapSpot(key){
 const input=$('spot');if(!input)return;
 if(key==='GO'){launchSpot();return;}
 if(key==='SHIFT'){spotShift=!spotShift;$('spotKeyboard').innerHTML=spotKeyMarkup();}
 else if(key==='MODE'){spotSymbols=!spotSymbols;spotShift=false;$('spotKeyboard').innerHTML=spotKeyMarkup();}
 else{
  let start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
  if(key==='BACK'){if(start===end)start=Math.max(0,start-1);input.setRangeText('',start,end,'end');}
  else if(input.value.length-(end-start)<input.maxLength){input.setRangeText(key,start,end,'end');}
  syncSpot();
  if(spotShift){spotShift=false;$('spotKeyboard').innerHTML=spotKeyMarkup();}
 }
 input.focus({preventScroll:true});
}
const drawerIcons={camera:icons.camera,photos:icons.photos,stickers:'<path fill="#9e82fb" d="M6 16a10 10 0 0 1 20-1 11 11 0 0 1-10 11A10 10 0 0 1 6 16z"/><path fill="#92d8ff" d="M15 25c0-7 4-11 11-11-1 6-5 10-11 11z"/>',cash:'<circle cx="16" cy="16" r="13" fill="#23232a"/><text x="16" y="22" text-anchor="middle" fill="white" font-size="18">$</text>',polls:'<circle cx="16" cy="16" r="13" fill="#fab322"/><path d="M9 11h14M9 16h9M9 21h12" stroke="white" stroke-width="2.5" stroke-linecap="round"/>',audio:'<path d="M6 13v6m5-9v12m5-16v20m5-16v12m5-9v6" stroke="#da495c" stroke-width="2" stroke-linecap="round"/>',location:'<circle cx="16" cy="16" r="13" fill="#a1db89"/><circle cx="16" cy="16" r="8" fill="white"/><circle cx="16" cy="16" r="5" fill="#1787ef"/>'};
let attachmentInfo='', locked=false, volume=65, volumeTimer;
function drawerOption(key,label,action='attachInfo'){
 return button(action,label,'<span class="drawer-icon"><svg aria-hidden="true" viewBox="0 0 32 32">'+drawerIcons[key]+'</svg></span><span>'+label+'</span>','drawer-option',label);
}
function attachmentDrawer(){
 const more=overlay==='more';
 return '<div class="drawer-layer" aria-label="Attachment menu">'+button('cancel','Dismiss attachment menu','','drawer-scrim')+'<section class="attachment-drawer" aria-label="iMessage apps"><h2 class="sr-only" tabindex="-1">iMessage apps</h2><div class="drawer-options">'+(more?drawerOption('polls','Polls')+drawerOption('audio','Audio')+drawerOption('location','Location')+button('cancel','Fewer options','‹ Fewer options','drawer-option'):drawerOption('camera','Camera','attachmentCamera')+drawerOption('photos','Photos','attach')+drawerOption('stickers','Stickers')+drawerOption('cash','Apple Cash')+drawerOption('polls','Polls')+button('moreAttach','More','<span class="drawer-icon" aria-hidden="true">•••</span>More','drawer-option'))+'</div></section></div>';
}
// Recent apps store their in-simulator navigation state, never real device data.
const recentApps=new Map();
const appRoute=()=>appTitle[page]?page:page==='photo'?'photos':
 ['messages','thread','compose'].includes(page)?(page==='thread'&&backTo==='contacts'?'contacts':'messages'):
 ['a11y','display','touch','motion','gestureGuide'].includes(page)||settingsUI?.isPage(page)?'settings':null;
function snapshotApp(){
 const clone=screen.cloneNode(true);
 // These are inert, visual-only snapshots. Preserve edit fields without saving them anywhere.
 const source=screen.querySelectorAll('input,textarea,select'), copies=clone.querySelectorAll('input,textarea,select');
 source.forEach((el,i)=>{
   const to=copies[i];if(!to)return;
   if(el.tagName==='TEXTAREA')to.textContent=el.value;
   if(el.tagName==='INPUT'){to.setAttribute('value',el.type==='password'?'':el.value);to.toggleAttribute('checked',el.checked);}
   if(el.tagName==='SELECT')Array.from(to.options).forEach((opt,n)=>opt.toggleAttribute('selected',n===el.selectedIndex));
 });
 clone.querySelectorAll('script,iframe,object,embed').forEach(n=>n.remove());
 clone.inert=true;clone.setAttribute('inert','');clone.setAttribute('aria-hidden','true');
 clone.querySelectorAll('a,button,input,textarea,select,[tabindex],[contenteditable]').forEach(el=>el.tabIndex=-1);
 return clone.outerHTML;
}
function previewFrame(snapshot){
 if(!snapshot)return '';
 const shared=[...document.styleSheets].map(sheet=>{try{return [...sheet.cssRules].map(rule=>rule.cssText).join('\n');}catch{return '';}}).join('\n')||document.querySelector('head style')?.textContent||'';
 const safe=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; script-src 'none'; form-action 'none'">`;
 const css='<style>html,body{margin:0;height:100%;overflow:hidden}body .device{width:100%;max-width:none;height:100%;min-height:0;border:0;border-radius:0;box-shadow:none}#screen{width:100%;pointer-events:none}</style>';
 const doc='<!doctype html><html><head>'+safe+'<meta name="viewport" content="width=device-width, initial-scale=1"><style>'+shared+'</style>'+css+'</head><body><section class="device">'+snapshot+'</section></body></html>';
 return '<iframe inert tabindex="-1" aria-hidden="true" title="App preview" loading="eager" sandbox referrerpolicy="no-referrer" srcdoc="'+esc(doc)+'"></iframe>';
}
function rememberApp(){
 const key=appRoute();if(!key)return;
 recentApps.delete(key);recentApps.set(key,{key,page,backTo,friend,galleryPic,photoOrigin,overlay,pick,snapshot:snapshotApp()});
}
function switcherView(){
 const recents=[...recentApps.values()].reverse();
 return '<div class="switcher"><h2 class="sr-only" tabindex="-1">App Switcher</h2><div class="switcher-rail" tabindex="0" aria-label="Open app cards">'+(recents.length?recents.map(a=>'<article class="switch-card" data-card="'+a.key+'">'+button('switchApp','Return to '+appTitle[a.key],
 '<span class="switch-label"><span class="tile '+a.key+'"><svg aria-hidden="true" viewBox="0 0 32 32">'+icons[a.key]+'</svg></span>'+appTitle[a.key]+'</span><span class="mini-app" aria-hidden="true">'+previewFrame(a.snapshot)+'</span>','switch-card-main',a.key)+'</article>').join(''):'<p class="switch-empty">No apps are open.</p>')+'</div></div>';
}
function panSwitcher(rail,start,dir,focus=false){
 const cards=[...rail.querySelectorAll('.switch-card')];if(!cards.length)return;
 const step=cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:rail.clientWidth;
 if(!step)return;
 const index=Math.max(0,Math.min(cards.length-1,Math.round(start/step)+dir)), left=index*step;
 if(rail.scrollTo)rail.scrollTo({left,behavior:allowsMotion()?'smooth':'instant'});else rail.scrollLeft=left;
 if(focus)cards[index].querySelector('button').focus({preventScroll:true});
}
function showSwitcher(){if(!locked&&!sys&&page!=='switcher')go('switcher');}
function restoreRecent(key){
 const a=recentApps.get(key);if(!a)return;
 page=a.page;friend=a.friend;backTo=a.backTo;galleryPic=a.galleryPic;photoOrigin=a.photoOrigin;overlay=a.overlay;pick=a.pick;note='';paint(true);animateSurface('open');
}
function removeRecent(key){
 if(!recentApps.delete(key))return;
 const prior=screen.querySelector('.switcher-rail')?.scrollLeft||0;
 paint();const rail=screen.querySelector('.switcher-rail');
 if(rail){rail.scrollLeft=prior;(rail.querySelector('.switch-card-main')||rail).focus({preventScroll:true});}
}
function paint(focus){
 const [who,key]=targets[round], [a,v,tip]=guidance(), d=friend?drafts[friend]:null;let h='';
 $('device').className='device'+(page==='home'?' home':'')+(page==='switcher'?' switching':'')+(page==='spotlight'?' spotlight':'')+(large?' large':'')+(contrast?' contrast':'')+(bold?' bold':'')+(borders?' borders':'')+(motion?' reduce':'')+(torch?' torch-lit':'');$('home').classList.remove('guided');
 if(page==='home')h=renderHome();
 if(page==='messages')h=top('',null,null,button('compose','New message','✎'))+'<h2 class="big" tabindex="-1">Messages</h2><input type="search" id="search" class="search" placeholder="Search" aria-label="Search sample conversations"><div class="list" id="people">'+personRows()+'</div>';
 if(page==='contacts'&&contactsUI)h=contactsUI.view(contactsState,overlay);
 else if(page==='compose'||page==='contacts') h=top(page==='compose'?'New Message':'Contacts','back',page==='compose'?'Messages':'Home')+'<input type="search" id="search" class="search" placeholder="'+(page==='compose'?'To:':'Search')+'" aria-label="Find a sample contact"><div class="list" id="people">'+personRows()+'</div>';
 if(page==='photos')h=photosView();
 if(page==='photo'){
  const edit=cameraUI?.renderPhotoActions(galleryPic);
  h=cameraUI?.renderEditor(galleryPic)||
    photoViewer?.render({key:galleryPic,fromCamera:photoOrigin==='camera',items:Object.entries(photos).map(([key,{name}])=>({key,name})),visual:photoVisual,edit})||
    top(photos[galleryPic].name,'back',photoOrigin==='camera'?'Camera':'Photos',edit)+'<div class="shot photo-detail">'+photoVisual(galleryPic)+'</div>';
 }
 if(page==='camera'&&cameraUI)h=cameraUI.render();
 if(practiceModules[page]&&window[practiceModules[page]])h=window[practiceModules[page]].render();
 if(page==='switcher')h=switcherView();
 if(page==='spotlight')h=spotlightView();
 if(page==='a11y')h=top('Accessibility','back','Settings')+'<div class="extra a11y-list">'+button('display','Display & Text Size')+button('touch','Touch')+button('motion','Motion')+button('gestureGuide','Practice gestures')+'</div>';
 if(page==='display')h=top('Display & Text Size','back','Accessibility')+'<div class="extra a11y-list">'+toggle('large','Larger text',large)+toggle('bold','Bold Text',bold)+toggle('contrast','Increase Contrast',contrast)+toggle('borders','Show Borders',borders)+'</div>';
 if(page==='touch')h=top('Touch','back','Accessibility')+'<div class="extra a11y-list">'+toggle('assistOn','AssistiveTouch',assist)+'<p>Turn on the floating button to go Home or open Control Center without swiping.</p></div>';
 if(page==='motion')h=top('Motion','back','Accessibility')+'<div class="extra a11y-list">'+toggle('reduce','Reduce Motion',motion)+'<p>Turns off the simulator’s panel animation.</p></div>';
 if(page==='gestureGuide')h=top('Practice gestures','back','Accessibility')+'<div class="extra"><h3>Search</h3><p>Swipe down from the middle of Home.</p><h3>Control Center</h3><p>Swipe down from the upper right, or tap the status icons.</p><h3>Home and App Switcher</h3><p>Swipe up quickly to go Home. Swipe up and pause to see open apps. Tap a card to return or swipe it up to close it.</p><h3>On a real iPhone</h3><p>VoiceOver, Voice Control, Switch Control and Back Tap depend on iOS or device hardware. They are not simulated here.</p></div>';
 if(page==='settings')h='<h2 class="big" tabindex="-1">Settings</h2><div class="extra a11y-list">'+button('a11y','Accessibility')+button('resetLesson','Restart lesson')+'</div>';
 if(page==='thread'){
  h=top(friend,'back',backTo==='contacts'?'Contacts':'Messages')+'<div class="thread" id="thread"><div class="time">Today 9:41 AM</div><p class="bubble">'+summaries[friend]+'</p>';
  for(const m of history[friend]){if(m.photo)h+='<div class="outpic" role="img" aria-label="'+photos[m.photo].name+' photo">'+picture(m.photo)+'</div>';if(m.contactCard&&contactsUI)h+=contactsUI.preview(m.contactCard,'out-contact');if(m.noteCopy)h+='<div class="bubble out note-copy-bubble"><strong>'+esc(m.noteCopy.title)+'</strong><p>'+esc(m.noteCopy.text)+'</p><small>Note copy</small></div>';if(m.text)h+='<p class="bubble out">'+esc(m.text)+'</p>';}
  if(history[friend].length)h+='<div class="sent">Simulated send</div>';
  h+='</div><div class="composer">'+button('add','Add an attachment','+','add')+'<div class="compose">'+(d.photo?'<div class="draft" role="group" aria-label="'+photos[d.photo].name+' photo attachment">'+picture(d.photo)+button('remove','Remove attachment','×','remove')+'</div>':'')+'<input id="draft" type="text" autocomplete="off" maxlength="180" aria-label="Practice message" placeholder="Message" value="'+esc(d.text)+'"></div>'+button('send','Send message','↑','send')+'</div>';
  if(overlay==='add'||overlay==='more')h+=attachmentDrawer();
  if(overlay==='attachInfo')h+='<section class="sheet" aria-label="Sample attachment">'+top(attachmentInfo,'cancel','Back')+'<p class="enter">This option is shown for practice. No money, audio, messages, or location are shared.</p></section>';
  if(overlay==='attachmentCamera')h+='<section class="sheet" aria-label="Practice camera">'+top('Camera','cancel','Cancel')+'<div class="shot">'+picture('harbor')+'</div><div class="camera-action">'+button('captureAttach','Take sample photo','●','shutter')+'</div></section>';
  if(overlay==='picker')h+='<section class="sheet picker" aria-label="Photo picker"><span class="grabber" aria-hidden="true"></span>'+top('Photos','cancel','Cancel',button('confirm','Done'))+'<p class="picker-caption">Recent Photos</p>'+grid('pick')+'</section>';
 }
 if(page==='lessonComplete')h='<h2 class="big" tabindex="-1">Lesson complete</h2><div class="extra a11y-list"><p>You sent the lake photo to Luis in the simulator. On your iPhone, attach a harmless photo to a draft in Messages. Check the recipient and the preview, then remove the attachment without sending.</p>'+button('backThread','Back to Messages')+button('resetLesson','Restart lesson')+'</div>';
 if(settingsUI?.isPage(page))h=settingsUI.render(page,{settingsValues,brightness,plane,bold});
 if(!h&&appTitle[page])h=extraPracticeApp()||extras();
 const oldModal=screen.querySelector('.drawer-layer,.sheet');
 const modalType=overlay||'';
 const modalChanged=modalType!==shownOverlay;
 const priorFocus=document.activeElement;
 let restoreAttachmentFocus=false;
 if(modalChanged&&modalType&&!shownOverlay)attachmentReturn=priorFocus?.dataset.a||'add';
 if(modalChanged&&!modalType&&attachmentReturn){restoreAttachmentFocus=true;}
 if(modalChanged&&oldModal&&!modalType)motionGhost(oldModal,'sheet');
 screen.innerHTML=h;
 if(!(['files','reminders'].includes(page)&&window.PracticeRemindersFiles))window.PracticeUtilities?.decorate(screen,page);
 window.PracticeMapsFaceTime?.decorate(screen,page);
 window.PracticeRemindersFiles?.decorate(screen,page);
 if(modalChanged&&modalType){
  const panel=screen.querySelector('.attachment-drawer,.sheet');
  motionIn(panel,'sheet');
 }
 shownOverlay=modalType;
 if(page==='thread'){const log=$('thread');log.scrollTop=log.scrollHeight;screen.querySelector('[data-a=send]').disabled=!d.photo&&!d.text.trim();}
 if(overlay){for(const e of screen.children){if(!e.matches('.sheet,.drawer-layer'))e.inert=true;}}
 // Some older app screens do not set tabindex on their heading.
 const heading=screen.querySelector(overlay?'.sheet h2,.drawer-layer h2':'h2:not(:empty)');
 if(heading&&!heading.hasAttribute('tabindex'))heading.tabIndex=-1;
 if(overlay==='picker'){screen.querySelector('[data-a=confirm]').disabled=!pick;for(const b of screen.querySelectorAll('[data-a=pick]'))b.setAttribute('aria-pressed',String(b.dataset.v===pick));}
 syncCoach();
 if(!round&&!done&&!hushCoach()){if(a==='home')$('home').classList.add('guided');else if(a){const e=[...screen.querySelectorAll('[data-a]')].find(b=>matches(b,a,v));if(e)e.classList.add('guided');}}
 $('appBack').hidden=practiceMode!=='photo'||Boolean(round);
 $('appBack').disabled=locked||(!sys&&!overlay&&page==='home');
 paintSystem();
 requestCoach();
 if(focus){let anchor=page==='spotlight'?$('spot'):null;
  anchor??=focus==='preservePick'?screen.querySelector('[data-a=pick][aria-pressed=true]'):null;
  if(restoreAttachmentFocus){
   anchor??=[...screen.querySelectorAll('[data-a]')].find(el=>el.dataset.a===attachmentReturn);
   }
  anchor??=heading||screen.querySelector('.app,button:not(:disabled),input')||$('home');
  anchor.focus({preventScroll:true});
 }
 if(restoreAttachmentFocus)attachmentReturn=null;
}
let pageMotion=null, shownOverlay='', launchPoint=null, attachmentReturn=null;
const transientMotion=new Map();
function runMotion(el,frames,duration=180){
 if(!el||!allowsMotion()||!el.animate)return;
 transientMotion.get(el)?.cancel();
 const a=el.animate(frames,{duration,easing:'cubic-bezier(.18,.72,.22,1)'});
 transientMotion.set(el,a);
 const remove=()=>{if(transientMotion.get(el)===a)transientMotion.delete(el);};
 a.onfinish=a.oncancel=remove;
 return a;
}
function motionIn(el,type){
 const set={
  sheet:[{opacity:.2,transform:'translateY(19px) scale(.975)'},{opacity:1,transform:'none'}],
  wake:[{opacity:.18,transform:'scale(1.023)'},{opacity:1,transform:'none'}],
  selected:[{opacity:.8,transform:'scale(.945)'},{opacity:1,transform:'none'}],
  message:[{opacity:.2,transform:'translateY(9px) scale(.96)'},{opacity:1,transform:'none'}],
  volume:[{opacity:.35,transform:'translateX(-7px)'},{opacity:1,transform:'none'}]
 };
 return runMotion(el,set[type],type==='selected'?130:type==='wake'?220:180);
}
function motionGhost(el,kind){
 if(!el||!allowsMotion()||!el.animate)return;
 const box=el.getBoundingClientRect(),d=$('device'),frame=d.getBoundingClientRect();
 if(!box.width||!box.height)return;
 d.querySelectorAll('.motion-ghost').forEach(g=>g.remove());
 const ghost=el.cloneNode(true);
 ghost.removeAttribute('id');ghost.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
 ghost.setAttribute('aria-hidden','true');ghost.inert=true;ghost.classList.add('motion-ghost');
 Object.assign(ghost.style,{left:(box.left-frame.left-d.clientLeft)+'px',top:(box.top-frame.top-d.clientTop)+'px',width:box.width+'px',height:box.height+'px',bottom:'auto',right:'auto'});
 d.append(ghost);
 const a=ghost.animate([{opacity:.72,transform:'none'},{opacity:0,transform:kind==='sheet'?'translateY(20px) scale(.98)':'scale(.97)'}],{duration:150,easing:'ease-out'});
 a.onfinish=a.oncancel=()=>ghost.remove();
}
function showActionMotion(action,option){
 const find=a=>screen.querySelector('[data-a="'+a+'"]');
 if(action==='pick')motionIn([...screen.querySelectorAll('[data-a=pick]')].find(e=>e.dataset.v===option),'selected');
 if(action==='confirm'||action==='captureAttach')motionIn(screen.querySelector('.draft'),'message');
 if(action==='send')motionIn([...screen.querySelectorAll('.outpic,.bubble.out')].at(-1),'message');
 if(['large','contrast','bold','borders','assistOn','reduce','mute','video'].includes(action))motionIn(find(action),'selected');
 if(action==='videoStart')motionIn(screen.querySelector('.callbox'),'sheet');
 if(action==='mapRoute')motionIn(screen.querySelector('.sample-map'),'selected');
 if(action==='capture')motionIn(screen.querySelector('.shot'),'wake');
}

function animateSurface(kind){
 if(motion||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||!screen.animate)return;
 pageMotion?.cancel();
 const origin=launchPoint;launchPoint=null;
 const cut=origin?'inset('+Math.max(0,origin.y-27)+'% '+Math.max(0,100-origin.x-30)+'% '+Math.max(0,100-origin.y-27)+'% '+Math.max(0,origin.x-30)+'% round 34px)':'inset(8% 8% 8% 8% round 34px)';
 const styles={
  open:[{opacity:.35,clipPath:cut},{opacity:1,clipPath:'inset(0% 0% 0% 0% round 0px)'}],
  home:[{opacity:.55,clipPath:'inset(8% 6% 0% 6% round 32px)'},{opacity:1,clipPath:'inset(0% 0% 0% 0% round 0px)'}],
  search:[{opacity:.2,clipPath:'inset(0% 0% 14% 0% round 20px)'},{opacity:1,clipPath:'inset(0% 0% 0% 0% round 0px)'}],
  back:[{opacity:.5},{opacity:1}]
 };
 pageMotion=screen.animate(styles[kind],{duration:kind==='back'?120:210,easing:'cubic-bezier(.2,.75,.25,1)'});
}
function go(p){const prior=page;if(p==='spotlight'&&prior!==p)spotSymbols=spotShift=spotMore=false;if(prior!==p)rememberApp();if(prior==='camera'&&p!=='camera')cameraUI?.onLeave();if(p==='home'&&prior!=='home')motionGhost(screen,'app');sys='';coachExpanded=false;page=p;overlay='';pick=null;note='';paint(true);
 if(prior!==p)animateSurface(p==='spotlight'?'search':p==='home'||p==='switcher'?'home':prior==='home'||prior==='spotlight'?'open':'back');
}
function begin(r){homePage=0;recentApps.clear();round=r;help=done=false;friend=null;contactsState=contactsUI?.blank();fresh();resetSolo();go('home');recentApps.clear();}
const IDLE_HINT_MS=30_000, TOTAL_HINT_MS=180_000;
let soloStart=0, lastInteraction=0, soloTimer=0, offered=false, hintShowing=false, revealedHint='';
function syncCoach(){
 const [who,key]=targets[round], [, ,tip]=guidance(), solo=Boolean(round);
 $('lesson').hidden=solo&&(!hintShowing||done);
 $('lesson').classList.toggle('solo',solo);
 $('phase').hidden=solo;$('goal').hidden=solo;
 $('phase').textContent='Guided practice · Nothing is sent';
 $('goal').textContent='Send the '+photos[key].name.toLowerCase()+' photo to '+who+'.';
 const text=solo?(hintShowing?(revealedHint||'Need a hint?'):''):tip;
 if($('tip').textContent!==text)$('tip').textContent=text;
 const announcement=practiceMode!=='photo'?'':solo?(hintShowing?(revealedHint||'A hint is available.'):''):[text,note].filter(Boolean).join(' ');
 if($('coachAnnouncement').textContent!==announcement)$('coachAnnouncement').textContent=announcement;
 $('note').textContent=solo?'':note;
 $('restart').hidden=true;$('next').hidden=solo||!done;$('hint').hidden=!solo||!hintShowing||Boolean(revealedHint)||done;$('dismissHint').hidden=!solo||!hintShowing||done;
 requestCoach();
}
function resetSolo(){
 clearTimeout(soloTimer);soloTimer=0;
 soloStart=lastInteraction=Date.now();offered=hintShowing=false;revealedHint='';
 if(practiceMode==='photo'&&round)scheduleSolo();
}
function scheduleSolo(){
 clearTimeout(soloTimer);soloTimer=0;
 if(!round||done||offered)return;
 soloTimer=setTimeout(checkSolo,Math.max(0,Math.min(soloStart+TOTAL_HINT_MS,lastInteraction+IDLE_HINT_MS)-Date.now()));
}
function checkSolo(){
 if(!round||done||offered)return;
 const now=Date.now();
 if(now-soloStart<TOTAL_HINT_MS&&now-lastInteraction<IDLE_HINT_MS){scheduleSolo();return;}
 offered=hintShowing=true;syncCoach();
}
function soloInteraction(e){
 if(practiceMode!=='photo'||!round||done||e.target.closest?.('#coaching :is(#hint,#coachPeek,#dismissHint)'))return;
 if(offered&&hintShowing&&revealedHint){hintShowing=false;revealedHint='';coachExpanded=false;syncCoach();}
 if(!offered){lastInteraction=Date.now();scheduleSolo();}
}
for(const event of ['click','pointerdown','input','keydown'])$('device').addEventListener(event,soloInteraction,true);

function doContactAction(a,v){
 if(page!=='contacts'||!contactsUI)return false;
 const result=contactsUI.action(contactsState,overlay,a,v);
 if(!result)return false;
 if(result.send){
   const card=result.send;
   history[card.recipient].push({contactCard:card});
   overlay='';contactsState.recipient='';contactsState.recipientQuery='';
   paint();
   backTo='messages';friend=card.recipient;
   go('thread');
   contactsUI.sent(card);
 }else{
   overlay=result.overlay;paint(true);
   if(result.focus)(result.focus.startsWith('[')?screen.querySelector(result.focus):$(result.focus))?.focus({preventScroll:true});
 }
 return true;
}
function navBack(){if(locked)return;if(coachExpanded){closeCoach();return;}if(sys){showSystem('');return}if(page==='contacts'&&doContactAction(overlay?'contactCancel':'contactList'))return;if(window.PracticeRemindersFiles?.back(screen,page))return;if(overlay){overlay=['picker','more','attachInfo','attachmentCamera'].includes(overlay)?'add':'';pick=null;paint(true);}
 else if(settingsUI?.parents[page])go(settingsUI.parents[page]);else if(['display','touch','motion','gestureGuide'].includes(page))go('a11y');else if(page==='a11y')go('settings');else if(page==='thread')go(backTo);else if(page==='photo'){if(cameraUI?.isEditing(galleryPic)){cameraUI.cancelEditor();paint(true);}else go(photoOrigin);}else if(page==='weather'&&window.PracticeWeather?.close?.()){paint(true);return;}else if(practiceModules[page]&&window[practiceModules[page]]?.back?.())return;else if(page==='compose')go('messages');else go('home');}
screen.addEventListener('input',e=>{
 if(page==='contacts')contactsUI?.input(e,contactsState,screen);
 if(e.target.id==='settingsSearch')settingsUI?.applySearch(screen,e.target.value);
 const range=e.target.dataset.settingsRange;
 if(range==='brightness'){brightness=Number(e.target.value);$('device').style.setProperty('--dim',String((100-brightness)*.0055));}
 else if(range&&settingsUI){settingsValues=settingsUI.reduce(settingsValues,range+':'+e.target.value);
  if(range==='textSize')screen.querySelector('.ps-text-sample')?.style.setProperty('--ps-text-step',e.target.value);
 }
 if(e.target.id==='search'){$('people').innerHTML=personRows(e.target.value);const [a,v]=guidance();if(!round&&a==='friend')$('people').querySelector('[data-v="'+v+'"]')?.classList.add('guided');}
 if(e.target.id==='reminderText')newReminder=e.target.value;
 if(e.target.id==='spot')syncSpot();
 if(e.target.id==='sampleNote')notes=e.target.value;
 if(e.target.id==='photoSearch'){photoQuery=e.target.value;$('galleryResults').innerHTML=photoGallery();}
 if(e.target.id==='draft'){const d=drafts[friend];d.text=e.target.value;screen.querySelector('[data-a=send]').disabled=!d.photo&&!d.text.trim();}
});
screen.addEventListener('pointerdown',e=>{if(e.target.closest('[data-a=spotKey],[data-a=spotClear]'))e.preventDefault();});
screen.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b||b.disabled||b.closest('[inert]'))return;const a=b.dataset.a,v=b.dataset.v;
 if(a.startsWith('contact')&&doContactAction(a,v))return;
 if(page==='home'&&b.classList.contains('app')){
  const r=b.getBoundingClientRect(),sr=screen.getBoundingClientRect();
  if(sr.width&&sr.height)launchPoint={x:(r.left+r.width/2-sr.left)/sr.width*100,y:(r.top+r.height/2-sr.top)/sr.height*100};
 }
 queueMicrotask(()=>showActionMotion(a,v));
 if(appTitle[a]||['compose','spotlight','a11y','display','touch','motion','gestureGuide'].includes(a))go(a);
 else if(a==='spotKey')tapSpot(v);
 else if(a==='spotMore'){spotMore=!spotMore;syncSpot();screen.querySelector('[data-a=spotMore]')?.focus();}
 else if(a==='spotClear'){$('spot').value='';syncSpot();$('spot').focus({preventScroll:true});}
 else if(a==='homePage')turnHomePage(Number(v),true);
 else if(a==='bookToggle'){shelfOpen=!shelfOpen;paint(true);}
 else if(a==='sampleTrack'||a==='samplePlay'){if(a==='sampleTrack'){sampleTrack=Number(v);samplePlaying=true;}else samplePlaying=!samplePlaying;paint();screen.querySelector('[data-a=samplePlay]')?.focus();}
 else if(a==='nextTip'){tipIndex=(tipIndex+1)%sampleTips.length;paint();screen.querySelector('[data-a=nextTip]')?.focus();}
 else if(a==='resetLesson'){if(practiceMode==='photo')begin(0);else openLessonMenu();}
 else if(a==='settingsNav'&&settingsUI?.isPage(v))go(v);
 else if(a==='plane'){plane=!plane;if(plane)settingsValues={...settingsValues,wifi:false};paint();screen.querySelector('[data-a=plane]')?.focus();}
 else if(a==='settingsSet'&&settingsUI){
  settingsValues=settingsUI.reduce(settingsValues,v);paint();
  [...screen.querySelectorAll('[data-a=settingsSet]')].find(x=>x.dataset.v===v)?.focus();
 }
 else if(a==='photoTab'||a==='photoCollection'){photoTab=a==='photoCollection'?'Library':v;photoQuery='';paint(true);if(photoTab==='Search')$('photoSearch').focus();}
 else if(a==='calendarDate'||a==='today'){calendarDay=a==='today'?21:Number(v);paint(true);}
 else if(a==='phoneTab'){phoneTab=v;callName='';paint(true);}
 else if(a==='dialDigit'||a==='dialDelete'||a==='dialCall'){if(a==='dialDigit'&&dialDigits.length<18)dialDigits+=v;if(a==='dialDelete')dialDigits=dialDigits.slice(0,-1);if(a==='dialCall'&&dialDigits)callName=dialDigits;paint(a==='dialCall');if(a!=='dialCall')screen.querySelector('[data-a="'+a+'"]'+(v?'[data-v="'+v+'"]':'')).focus();}
 else if(a==='clockTab'||a==='alarmToggle'){if(a==='clockTab')clockTab=v;else alarmOn=!alarmOn;paint(true);}
 else if(a==='editNote'||a==='noteList'){notePage=a==='editNote';paint(true);if(notePage)$('sampleNote').focus();}
 else if(a==='switchApp')restoreRecent(v);

 else if(a==='backThread')go('thread');
 else if(a==='mapPlace'){place=v;route=walking=false;paint(true);}
 else if(a==='mapRoute'||a==='mapWalk'||a==='mapEnd'||a==='mapClear'){if(a==='mapRoute')route=true;if(a==='mapWalk')walking=true;if(a==='mapEnd')route=walking=false;if(a==='mapClear'){place='';route=walking=false;}paint(true);}
 else if(a==='videoStart'){videoContact=v;muted=videoOff=false;paint(true);}
 else if(a==='videoEnd'){videoContact='';paint(true);}
 else if(a==='mute'||a==='video'){if(a==='mute')muted=!muted;else videoOff=!videoOff;paint();screen.querySelector('[data-a='+a+']').focus();}
 else if(a==='folder'||a==='fileOpen'||a==='fileBack'){if(a==='folder')folder=v;if(a==='fileOpen')file='Workshop notes.txt';if(a==='fileBack'){if(file)file='';else folder='';}paint(true);}
 else if(a==='mailToggle'){mailOpen=!mailOpen;paint(true);}
 else if(a==='capture'){cameraCaptured=true;paint(true);}
 else if(a==='endCall'){callName='';paint(true);}
 else if(a==='calc'){if(v==='C')calc='0';else if(v==='='){const m=calc.match(/^(-?\d+)\s([+−])\s(\d+)$/);if(m)calc=String(Number(m[1])+(m[2]==='+'?1:-1)*Number(m[3]));}else if(v==='+'||v==='−'){if(/^-?\d+$/.test(calc))calc+=' '+v+' ';}else if(calc.length<16)calc=calc==='0'?v:calc+v;$('calcOut').textContent=calc;}
 else if(a==='friend'&&page==='phone'){callName=v;paint(true);}
 else if(a==='friend'){backTo=page==='contacts'?'contacts':'messages';friend=v;go('thread');}
 else if(a==='viewPhoto')showPhoto(v,'photos');
 else if(a==='photoAll'){photoTab='Library';go('photos');}
 else if(['large','contrast','bold','borders','assistOn','reduce'].includes(a)){if(a==='large')large=!large;if(a==='contrast')contrast=!contrast;if(a==='bold')bold=!bold;if(a==='borders')borders=!borders;if(a==='assistOn')assist=!assist;if(a==='reduce'){motion=!motion;if(motion){pageMotion?.cancel();transientMotion.forEach(x=>x.cancel());$('device').querySelectorAll('.motion-ghost').forEach(x=>x.remove());$('lesson').getAnimations?.().forEach(x=>x.cancel());}}paint();screen.querySelector('[data-a='+a+']').focus();}
 else if(a==='cancel'||a==='back')navBack();
 else if(a==='add'){overlay='add';paint(true);}
 else if(a==='moreAttach'){overlay='more';paint(true);}
 else if(a==='attachInfo'){attachmentInfo=v;overlay='attachInfo';paint(true);}
 else if(a==='attachmentCamera'){overlay='attachmentCamera';paint(true);}
 else if(a==='captureAttach'){drafts[friend].photo='harbor';overlay='';paint(true);}
 else if(a==='attach'){overlay='picker';pick=drafts[friend].photo;paint(true);}
 else if(a==='pick'){pick=v;paint('preservePick');}
 else if(a==='confirm'&&pick){drafts[friend].photo=pick;overlay='';pick=null;paint(true);}
 else if(a==='remove'){drafts[friend].photo=null;paint(true);}
 else if(a==='send'){
   const d=drafts[friend];if(!d.photo&&!d.text.trim())return;
   const [who,key]=targets[round], found=friend===who&&d.photo===key;
   history[friend].push({...d});drafts[friend]={photo:null,text:''};
   if(practiceMode==='photo'&&found&&!done){done=true;note='';clearTimeout(soloTimer);window.dispatchEvent(new CustomEvent('sage-practice-action',{detail:{type:'intro-complete',id:round?'photoSolo':'photo'}}));if(round){hintShowing=false;go('lessonComplete');}else{paint(true);$('next').focus();}return;}
   note=done||practiceMode!=='photo'?'Practice message added to this conversation.':'That was a practice send. Check the lesson’s contact and photo, then try again.';
   paint(true);
 }
});
screen.addEventListener('submit',e=>{if(e.target.id==='spotForm'){e.preventDefault();launchSpot();return;}if(e.target.id!=='addReminder')return;e.preventDefault();const t=newReminder.trim();if(!t)return;reminders.push({text:t,done:false});newReminder='';paint();$('reminderText').focus();});
screen.addEventListener('change',e=>{if(e.target.dataset.reminder!==undefined)reminders[Number(e.target.dataset.reminder)].done=e.target.checked;if(page==='contacts'&&overlay==='contact:fields')contactsUI?.field(e,contactsState);});
screen.addEventListener('keydown',e=>{
 if(page!=='contacts'||!contactsUI?.isOverlay(overlay)||sys||locked)return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();doContactAction('contactCancel');return;}
 if(e.key!=='Tab')return;
 const elements=[...screen.querySelectorAll('.contact-sheet button:not([disabled]),.contact-sheet input:not([disabled])')];
 if(!elements.length)return;
 if(e.shiftKey&&(!elements.includes(document.activeElement)||document.activeElement===elements[0])){
  e.preventDefault();elements.at(-1).focus();
 }else if(!e.shiftKey&&document.activeElement===elements.at(-1)){
  e.preventDefault();elements[0].focus();
 }
});
const hushCoach=()=>practiceMode!=='photo'||['switcher','photo','spotlight','maps','facetime','files','reminders'].includes(page)&&!(round&&hintShowing);
function paintSystem(){
 const panel=$('system'), btn=$('assistButton');$('coaching').hidden=Boolean(sys)||locked||hushCoach();panel.hidden=!sys||sleeping;btn.hidden=!assist||locked||Boolean(sys);
 for(const el of [screen,$('home'),$('controlsLaunch')])el.inert=Boolean(sys)||coachExpanded;
 $('lesson').inert=Boolean(sys);
 $('device').style.setProperty('--dim',String((100-brightness)*.0055));
 panel.classList.toggle('control-center',sys==='control');
 panel.setAttribute('role','dialog');panel.setAttribute('aria-modal',String(Boolean(sys)));
 panel.setAttribute('aria-label',sys==='control'?'Control Center':'AssistiveTouch');
 document.getElementById('lockScreen').inert=Boolean(sys)||sleeping;
 if(!sys||sleeping){panel.innerHTML='';return;}
 if(sys==='control'&&manageControl()){
  panel.innerHTML=manageControl().render({controlPage,plane,wifi:settingsValues.wifi,bluetooth:settingsValues.bluetooth,cellular:settingsValues.cellularLine!==false&&settingsValues.cellularData!==false,airdrop,torch,rotation,focus,playing,brightness,volume,track,mirror});
  return;
 }
 panel.innerHTML=sys==='control'?'<header><h2>Control Center</h2>'+button('closeSystem','Close')+'</header>':'<header><h2>AssistiveTouch</h2>'+button('closeSystem','Close')+'</header><div class="tile-grid">'+button('sysHome','Home')+button('sysControl','Control Center')+button('sysSearch','Search')+button('sysSwitcher','App Switcher')+button('sysBack','Back')+'</div>';
}
let controlReturn=null;
function showSystem(next){
 if(!sys&&next)controlReturn=document.activeElement;
 if(sys&&!next)motionGhost($('system'),'sheet');
 if(next==='control'&&sys!=='control')controlPage='favorites';
 coachExpanded=false;sys=next;paintSystem();requestCoach();updateFlashlightLesson();
 if(sys)$('system').querySelector('[data-a=closeSystem]')?.focus({preventScroll:true});
 else (controlReturn?.isConnected&&controlReturn!==document.body&&!controlReturn.closest('[hidden]')?controlReturn:(locked?$('lockControl'):$('controlsLaunch'))).focus({preventScroll:true});
}
$('system').addEventListener('input',e=>{
 if(e.target.id==='brightness'){brightness=Number(e.target.value);$('device').style.setProperty('--dim',String((100-brightness)*.0055));}
 if(e.target.id==='controlVolume')volume=Number(e.target.value);
 manageControl()?.updateRange(e.target);
});
$('system').addEventListener('click',e=>{
 const b=e.target.closest('[data-a]'),a=b?.dataset.a,v=b?.dataset.v;if(!a)return;
 if(a==='closeSystem'){showSystem('');return;}if(a==='sysControl'){showSystem('control');return;}if(a==='sysHome'){go('home');return;}if(a==='sysSearch'){go('spotlight');return;}if(a==='sysSwitcher'){showSystem('');showSwitcher();return;}if(a==='sysBack'){showSystem('');navBack();return;}
 if(a==='controlPage'&&['favorites','media','connectivity'].includes(v))controlPage=v;
 else if(a==='controlTimer'){if(locked)setLocked(false);window.PracticeClock?.openTimers?.();go('clock');return;}
 else if(a==='plane'){plane=!plane;if(plane)settingsValues={...settingsValues,wifi:false};}
 else if(a==='controlWiFi')settingsValues={...settingsValues,wifi:settingsValues.wifi===false};
 else if(a==='controlBluetooth')settingsValues={...settingsValues,bluetooth:settingsValues.bluetooth===false};
 else if(a==='controlCellular'){if(!plane&&settingsValues.cellularLine!==false)settingsValues={...settingsValues,cellularData:settingsValues.cellularData===false};}
 else if(a==='controlAirDrop')airdrop=!airdrop;
 else if(a==='rotation')rotation=!rotation;
 else if(a==='torch'){
  setFlashlight(!torch);
  if(practiceMode==='flashlight'&&sys==='control'){
   if(torch&&flashlightStep===0)flashlightStep=1;
   else if(!torch&&flashlightStep===1){flashlightStep=2;window.dispatchEvent(new CustomEvent('sage-practice-action',{detail:{type:'intro-complete',id:'flashlight'}}));}
   updateFlashlightLesson();
  }
 }
 else if(a==='controlFocus')focus=!focus;
 else if(a==='controlMirror')mirror=!mirror;
 else if(a==='controlPlay')playing=!playing;
 else if(a==='controlTrackPrev'||a==='controlTrackNext')track=(track+(a==='controlTrackPrev'?2:1))%3;
 else return;
 paintSystem();
 $('system').querySelector(v?'.cc-pages [data-v="'+v+'"]':'[data-a="'+a+'"]')?.focus({preventScroll:true});
});
$('assistButton').onclick=()=>showSystem('assist');$('controlsLaunch').onclick=()=>showSystem('control');
let sleeping=false, lockCameraOpen=false, lockHistory=false, hadLockNotice=true, flashFeedbackTimer;
function setFlashlight(value){
 torch=value;
 $('device').classList.toggle('torch-lit',torch);
 $('lockFlashlight').setAttribute('aria-pressed',String(torch));
}
function reflectLockHistory(){
 $('lockNotifications').hidden=!lockHistory;
 $('lockRecent').hidden=lockHistory||!hadLockNotice;
 $('lockRecent').setAttribute('aria-expanded',String(lockHistory));
}
function showLockHistory(){
 if(!lockCameraOpen&&hadLockNotice){lockHistory=true;reflectLockHistory();motionIn($('lockNotifications'),'sheet');}
}
function setLockCamera(next){
 lockCameraOpen=next;
 for(const child of $('lockScreen').children){if(child.id!=='lockCameraView'){child.inert=next;}}
 $('lockScreen').classList.toggle('camera-open',next);
 $('lockCameraView').hidden=!next;
 $('lockCameraView').inert=!next;
 if(next){
  $('lockScene').innerHTML=picture('garden');$('lockCameraFeedback').textContent='';
  motionIn($('lockCameraView'),'wake');$('lockShutter').focus({preventScroll:true});
 }else if(locked&&!sleeping){$('lockCamera').focus({preventScroll:true});}
}
function updateLockClock(){
 const now=new Date();
 $('lockDate').textContent=now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
 const parts=new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit'}).formatToParts(now);
 const time=parts.filter(part=>part.type!=='dayPeriod').map(part=>part.value).join('').trim();
 $('lockTime').textContent=time;
 $('statusbar').firstElementChild.textContent=time;
}
function setLocked(value, off=false){
 locked=value;sleeping=value&&off;sys='';coachExpanded=false;lockHistory=false;
 if(lockCameraOpen)setLockCamera(false);
 $('device').classList.toggle('locked',locked);
 $('device').classList.toggle('sleeping',sleeping);
 for(const id of ['statusbar','coaching','screen','phoneNav'])$(id).hidden=locked;
 $('sleepWake').hidden=!sleeping;
 $('lockScreen').hidden=!locked||sleeping;
 reflectLockHistory();setFlashlight(torch);
 if(locked){
  $('volumeHud').hidden=true;paintSystem();clearTimeout(flashFeedbackTimer);
  if(sleeping){$('sleepWake').focus({preventScroll:true});return;}
  updateLockClock();motionIn($('lockScreen'),'wake');$('unlock').focus({preventScroll:true});
 }else{
  paint(true);setFlashlight(torch);animateSurface(page==='home'?'home':'open');
  (screen.querySelector('h2[tabindex],.app')||$('home')).focus({preventScroll:true});
 }
}
$('appBack').onclick=navBack;
$('powerKey').onclick=()=>setLocked(true,!sleeping);
$('sleepWake').onclick=()=>setLocked(true);
$('unlock').onclick=()=>lockCameraOpen?setLockCamera(false):setLocked(false);
$('lockControl').onclick=()=>showSystem('control');
$('lockRecent').onclick=()=>{showLockHistory();$('lockClear').focus({preventScroll:true});};
$('lockClear').onclick=()=>{hadLockNotice=false;lockHistory=false;reflectLockHistory();$('unlock').focus({preventScroll:true});};
$('lockCameraBack').onclick=$('lockCameraHome').onclick=()=>setLockCamera(false);
$('lockShutter').onclick=()=>{
 captureSample('garden');
 const scene=$('lockScene');
 runMotion(scene,[{opacity:.1},{opacity:1}],180);
 $('lockCameraFeedback').textContent='Practice photo saved to Photos.';
 clearTimeout(flashFeedbackTimer);flashFeedbackTimer=setTimeout(()=>$('lockCameraFeedback').textContent='',2300);
};
for(const [id,action] of [
 ['lockFlashlight',()=>setFlashlight(!torch)],
 ['lockCamera',()=>setLockCamera(true)],
]){
 const b=$(id);let h=null;
 const cancel=()=>{if(h){clearTimeout(h.timer);h=null;}b.classList.remove('holding');};
 b.addEventListener('pointerdown',e=>{
  if(e.button!==0||h)return;const x=e.clientX,y=e.clientY;
  b.classList.add('holding');
  h={x,y,timer:setTimeout(()=>{cancel();action();},360)};
 });
 b.addEventListener('pointermove',e=>{if(h&&Math.hypot(e.clientX-h.x,e.clientY-h.y)>12)cancel();});
 for(const type of ['pointercancel','pointerup','pointerleave','lostpointercapture','contextmenu'])b.addEventListener(type,cancel);
 b.addEventListener('contextmenu',e=>e.preventDefault());
 b.addEventListener('click',e=>{if(e.detail===0)action();});
 window.addEventListener('blur',cancel);
}
function adjustVolume(delta){
 volume=Math.min(100,Math.max(0,volume+delta));
 $('volumeText').textContent='Practice volume: '+volume+'%';$('volumeMeter').value=volume;$('volumeHud').hidden=false;motionIn($('volumeHud'),'volume');
 clearTimeout(volumeTimer);volumeTimer=setTimeout(()=>$('volumeHud').hidden=true,2000);
}
$('upKey').onclick=()=>adjustVolume(10);$('downKey').onclick=()=>adjustVolume(-10);
$('home').onclick=()=>sys?showSystem(''):go('home');
screen.addEventListener('keydown',e=>{
 if(page==='home'&&['ArrowLeft','ArrowRight','ArrowDown'].includes(e.key)){
   e.preventDefault();if(e.key==='ArrowDown')go('spotlight');else turnHomePage(homePage+(e.key==='ArrowRight'?1:-1),true);
 }
 if(page==='switcher'){
   const card=e.target.closest('[data-card]'),rail=e.target.closest('.switcher-rail');
   if(!rail)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();panSwitcher(rail,rail.scrollLeft,e.key==='ArrowRight'?1:-1,true);}
   if(card&&(e.key==='Delete'||e.key==='Backspace')){e.preventDefault();removeRecent(card.dataset.card);}
 }
});
$('home').addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();showSwitcher();}else if(e.key==='ArrowDown'&&page==='home'){e.preventDefault();go('spotlight');}});$('next').onclick=()=>begin(1);$('restart').onclick=()=>begin(0);$('hint').onclick=()=>{if(!hintShowing||done)return;revealedHint=guidance()[2];syncCoach();$('tip').focus({preventScroll:true});};
$('dismissHint').onclick=()=>{hintShowing=false;revealedHint='';coachExpanded=false;syncCoach();(screen.querySelector('h2,.app')||$('home')).focus({preventScroll:true});};
// A single pointer pipeline for swipe gestures. Native-style taps remain separate.
const device=$('device'), preview=$('gesturePreview');
let touchDrag=null, blockedTap=null;
const allowsMotion=()=>!motion&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const gestures={
 search:{direction:1, distance:50,surface:()=>screen,commit:()=>go('spotlight')},
 searchFromTop:{direction:1,distance:48,surface:()=>screen,commit:()=>go('spotlight')},
 control:{direction:1,distance:44,surface:()=>screen,text:'Control Center',commit:()=>showSystem('control')},
 home:{direction:-1,distance:29,surface:()=>screen,commit:()=>{if(page!=='home')go('home');}},
 switchPan:{direction:1,distance:32,surface:e=>e.target.closest('.switcher-rail'),commit:g=>panSwitcher(g.surface,g.scrollLeft,g.dx<0?1:-1)},
 dismissSystem:{direction:-1,distance:33,surface:()=>$('system'),commit:()=>showSystem('')},
 homePage:{direction:1,distance:42,surface:()=>screen.querySelector('.home-page-panel'),commit:g=>turnHomePage(homePage+(g.dx<0?1:-1))},
 unlock:{direction:-1,distance:43,surface:()=>$('lockScreen'),commit:()=>setLocked(false)},
 lockHistory:{direction:-1,distance:40,surface:()=>$('lockScreen'),commit:showLockHistory},
 lockCamera:{direction:-1,distance:49,surface:()=>$('lockScreen'),commit:()=>setLockCamera(true)},
 dismissLockCamera:{direction:-1,distance:40,surface:()=>$('lockCameraView'),commit:()=>setLockCamera(false)},
 picker:{direction:1,distance:56,surface:()=>screen.querySelector('.sheet.picker'),commit:navBack},
 closeCard:{direction:-1,distance:65,surface:e=>e.target.closest('[data-card]'),commit:g=>removeRecent(g.surface.dataset.card)}
};
device.addEventListener('pointerdown',e=>{
 if(touchDrag||(e.button!==0&&e.pointerType!=='touch'))return;
 blockedTap=null;
 const t=e.target, status=$('statusbar'), bar=status.getBoundingClientRect();
 const kind=sleeping?''
   :sys==='control'&&t.closest('.cc-footer')?'dismissSystem'
   :sys?''
   :locked?(t.closest('#lockControl')?'control'
     :lockCameraOpen?(t.closest('#lockCameraBack, .lock-camera-home')?'dismissLockCamera':'')
     :t.closest('#unlock')?'unlock'
     :t.closest('#lockScreen')&&!t.closest('button')?'lockHistory':'')
   :t.closest('#phoneNav')?'home'
   :t.closest('#statusbar')?(e.clientX>bar.right-bar.width*.27?'control':page==='home'?'searchFromTop':'')
   :t.closest('.switcher-rail')&&page==='switcher'?(t.closest('.switch-card-main')?'closeCard':'switchPan')
   :t.closest('.picker .grabber')?'picker'
   :page==='home'&&t.closest('#screen')?'search':'';
 if(!kind)return;
 touchDrag={kind,anchor:e,id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,lastY:e.clientY,lastTime:e.timeStamp,speed:0,dy:0,active:false,surface:gestures[kind].surface(e),holdTimer:0,opened:false};
});
function dragStyle(g, travel){
 if(!g.surface)return;
 if(g.kind==='switchPan'){g.surface.scrollLeft=g.scrollLeft-g.dx;return;}
 if(!allowsMotion())return;
 const down=gestures[g.kind].direction>0;
 const lift=Math.min(84,travel*.78);
 if(g.kind==='lockCamera'){
  g.surface.style.setProperty('--page-shift',Math.max(-96,g.dx*.5)+'px');
  return;
 }
 if(g.kind==='lockHistory')return;
 if(g.kind==='homePage'){
  const valid=homePage===0?g.dx<0:g.dx>0;
  g.surface.style.setProperty('--page-shift',(valid?g.dx*.65:g.dx*.22)+'px');
  return;
 }
 g.surface.style.setProperty('--drag-y',(down?lift:-lift)+'px');
 g.surface.style.setProperty('--drag-scale',g.kind==='home'?String(1-Math.min(.135,travel*.0014)):'1');
 if(!gestures[g.kind].text)return;
 preview.textContent=gestures[g.kind].text;
 preview.hidden=false;
 preview.className='gesture-preview '+g.kind;
 preview.style.setProperty('--reveal',Math.min(1,travel/95));
}
device.addEventListener('pointermove',e=>{
 const g=touchDrag;if(!g||g.id!==e.pointerId||g.opened)return;
 let cfg=gestures[g.kind], dy=(e.clientY-g.y)*cfg.direction;
 g.dx=e.clientX-g.x;
 const dx=Math.abs(g.dx);
 if(!g.active){
  if(dx>16&&dx>Math.abs(dy)*1.2){
   if(g.kind==='search')g.kind='homePage';
   else if(g.kind==='lockHistory'&&g.dx<0)g.kind='lockCamera';
   else if(g.kind==='closeCard'||g.kind==='switchPan')g.kind='switchPan';
   else{touchDrag=null;return;}
   cfg=gestures[g.kind];g.surface=cfg.surface(g.anchor);
   if(g.kind==='switchPan')g.scrollLeft=g.surface.scrollLeft;
  } else if(g.kind==='switchPan'||dy<8||dy<dx*.9)return;
  g.active=true;pageMotion?.cancel();device.classList.add('dragging');g.surface?.classList.add('drag-surface');device.setPointerCapture?.(e.pointerId);
 }
 const speed=(e.clientY-g.lastY)*cfg.direction/Math.max(1,e.timeStamp-g.lastTime);
 g.speed=.68*speed+.32*g.speed;g.lastY=e.clientY;g.lastTime=e.timeStamp;g.dy=Math.max(0,dy);
 dragStyle(g,['homePage','lockCamera'].includes(g.kind)?dx:g.dy);
 if(g.kind==='home'&&page!=='switcher'){
  const h=screen.clientHeight||610, minLift=Math.max(68,Math.min(115,h*.18));
  if(g.dy<minLift){clearTimeout(g.holdTimer);g.holdTimer=0;}
  else if(!g.holdTimer||Math.abs(g.dy-g.holdY)>10){
   clearTimeout(g.holdTimer);g.holdY=g.dy;
   g.holdTimer=setTimeout(()=>{
    if(touchDrag!==g)return;
    g.opened=true;g.surface?.style.removeProperty('--drag-y');g.surface?.style.removeProperty('--drag-scale');g.surface?.classList.remove('drag-surface');
    device.classList.remove('dragging');preview.hidden=true;showSwitcher();
   },245);
  }
 }
});
function settleDrag(e,cancelled=false){
 const g=touchDrag;if(!g||g.id!==e.pointerId)return;
 touchDrag=null;clearTimeout(g.holdTimer);
 const cfg=gestures[g.kind],travel=(e.clientY-g.y)*cfg.direction;
 g.dx=e.clientX-g.x;
 const fast=g.active&&travel>23&&g.speed>.52&&e.timeStamp-g.lastTime<110;
 const commits=!cancelled&&!g.opened&&(['homePage','switchPan','lockCamera'].includes(g.kind)
  ?g.active&&(g.kind!=='lockCamera'||g.dx<0)&&Math.abs(g.dx)>=cfg.distance&&Math.abs(travel)<Math.abs(g.dx)
  :Math.abs(g.dx)<Math.max(36,travel*1.25)&&(travel>=cfg.distance||fast));
 const pose=g.surface&&g.active&&allowsMotion()?getComputedStyle(g.surface).transform:null;
 if(g.active||commits)blockedTap={id:e.pointerId,until:performance.now()+420};
 g.surface?.style.removeProperty('--drag-y');g.surface?.style.removeProperty('--drag-scale');g.surface?.style.removeProperty('--page-shift');g.surface?.classList.remove('drag-surface');
 preview.hidden=true;device.classList.remove('dragging');if(device.hasPointerCapture?.(e.pointerId))device.releasePointerCapture(e.pointerId);
 if(commits){cfg.commit(g,travel);requestCoach();return;}
 if(g.kind==='switchPan'&&g.active){panSwitcher(g.surface,g.scrollLeft,0);return;}
 if(pose&&pose!=='none')g.surface.animate?.([{transform:pose},{transform:'translateY(0) scale(1)'}],{duration:220,easing:'cubic-bezier(.22,.78,.24,1.08)'});
}
window.addEventListener('pointerup',e=>settleDrag(e));
window.addEventListener('pointercancel',e=>settleDrag(e,true));
window.addEventListener('blur',()=>{if(touchDrag)settleDrag({pointerId:touchDrag.id,clientX:touchDrag.x,clientY:touchDrag.y},true);});
device.addEventListener('lostpointercapture',e=>settleDrag(e,true));
device.addEventListener('click',e=>{
 if(!blockedTap||e.detail===0||performance.now()>blockedTap.until||(e.pointerId!==undefined&&e.pointerId!==blockedTap.id))return;
 blockedTap=null;e.stopImmediatePropagation();e.preventDefault();
},true);
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||$('practiceAccessDialog').open)return;
 if(e.key==='Tab'&&sys){
  const controls=[...$('system').querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),[tabindex="0"]')].filter(el=>!el.closest('[hidden],[inert]'));
  if(controls.length){
   const first=controls[0],last=controls.at(-1),current=document.activeElement;
   if(!$('system').contains(current)||(e.shiftKey?current===first:current===last)){
    e.preventDefault();(e.shiftKey?last:first).focus({preventScroll:true});
   }
  }
  return;
 }
 if(e.key!=='Escape')return;
 if(sys){e.preventDefault();showSystem('');}
 else if(locked&&lockCameraOpen){e.preventDefault();setLockCamera(false);}
 else if(!locked&&(coachExpanded||page!=='home')){e.preventDefault();navBack();}
});
let coachFrame=0, coachExpanded=false, lastCoachKey='', lastCoachPose=null, coachWasVisible=false;
const coach=$('coaching'), peek=$('coachPeek');
function requestCoach(){
 if(coachFrame)return;coachFrame=requestAnimationFrame(()=>{coachFrame=0;positionCoach();});
}
function positionCoach(){
 const suppressed=Boolean(locked||sys||hushCoach());$('coaching').hidden=suppressed;
 if(suppressed){coachWasVisible=false;return;}
 const dev=$('device').getBoundingClientRect(), area=screen.getBoundingClientRect(), lesson=$('lesson');
 coach.classList.remove('compact','open','quiet-coach');peek.hidden=true;
 if(lesson.hidden){coachExpanded=false;coach.classList.add('compact','quiet-coach','ready');for(const prop of ['left','right','top','width','bottom'])coach.style.removeProperty(prop);screen.inert=$('home').inert=$('controlsLaunch').inert=false;lastCoachKey='';coachWasVisible=false;return;}
 if(!dev.width||!area.height)return;
 const device=$('device'), bounds={left:Math.max(area.left,dev.left+device.clientLeft)+8,right:Math.min(area.right,dev.right-device.clientLeft)-8,top:area.top+6,bottom:area.bottom-6};
 // Clip protected elements to their actual scroll viewport before looking for an empty rectangle.
 const critical='button,input,textarea,label,select,a,[role=button],[role=checkbox],h1,h2,h3,h4,p,li,output,progress,.top,.bubble,.outpic,.draft,.thread .time,.sheet,.attachment-drawer,.sample-map,.filepreview';
 const obstacles=[...screen.querySelectorAll(critical),$('assistButton')].filter(el=>!el.hidden&&!el.matches('.drawer-scrim')&&getComputedStyle(el).visibility!=='hidden').map(el=>{
  const r=el.getBoundingClientRect();let left=r.left,right=r.right,top=r.top,bottom=r.bottom;
  for(let parent=el.parentElement;parent&&parent!==device;parent=parent.parentElement){
   const style=getComputedStyle(parent), box=parent.getBoundingClientRect();
   if(/auto|hidden|scroll|clip/.test(style.overflowX)){left=Math.max(left,box.left);right=Math.min(right,box.right);}
   if(/auto|hidden|scroll|clip/.test(style.overflowY)){top=Math.max(top,box.top);bottom=Math.min(bottom,box.bottom);}
  }
  return {left,right,top,bottom};
 }).filter(r=>r.right>r.left&&r.bottom>r.top&&r.bottom>bounds.top&&r.top<bounds.bottom);
 const maxWidth=Math.floor(bounds.right-bounds.left), candidates=[maxWidth, Math.round(maxWidth*.84), Math.round(maxWidth*.70)].filter((w,i)=>i===0||w>=196);
 let best=null;
 if(lastCoachPose&&lastCoachPose.width<=maxWidth&&!candidates.includes(lastCoachPose.width))candidates.unshift(lastCoachPose.width);
 for(const width of candidates){
  coach.style.width=width+'px';coach.style.right='auto';
  const height=coach.getBoundingClientRect().height;
  const xSlots=[bounds.left,bounds.right-width,(bounds.left+bounds.right-width)/2,...obstacles.flatMap(r=>[r.left-width-8,r.right+8])];
  const ySlots=[bounds.top,bounds.bottom-height,area.top+area.height*.43,...obstacles.flatMap(r=>[r.top-height-8,r.bottom+8])];
  const preferredY=page==='home'?area.bottom-height-106:area.top+area.height*.43, preferredX=(bounds.left+bounds.right)/2;
  if(lastCoachPose&&width===lastCoachPose.width){xSlots.unshift(dev.left+lastCoachPose.x);ySlots.unshift(dev.top+lastCoachPose.y);}
  const validX=[...new Set(xSlots)].filter(x=>x>=bounds.left&&x+width<=bounds.right),validY=[...new Set(ySlots)].filter(y=>y>=bounds.top&&y+height<=bounds.bottom);
  for(const x of validX)for(const y of validY){
   if(x<bounds.left||x+width>bounds.right||y<bounds.top||y+height>bounds.bottom)continue;
   if(obstacles.some(r=>x<r.right+7&&x+width>r.left-7&&y<r.bottom+7&&y+height>r.top-7))continue;
   const movement=lastCoachPose?Math.abs(y-dev.top-lastCoachPose.y)+Math.abs(x-dev.left-lastCoachPose.x)*.6:0;
   const score=Math.abs(y-preferredY)*.38+Math.abs(x+width/2-preferredX)*.15+(maxWidth-width)*.35+movement*1.25;
   if(!best||score<best.score)best={x,y,width,score};
  }
 }
 if(best&&!coachExpanded){
  lastCoachPose={x:best.x-dev.left,y:best.y-dev.top,width:best.width};
  coach.style.left=(best.x-dev.left-device.clientLeft)+'px';coach.style.top=(best.y-dev.top-device.clientTop)+'px';coach.style.width=best.width+'px';coach.style.bottom='auto';
 }else{
  coach.classList.add('compact');coach.classList.toggle('open',coachExpanded);
  for(const prop of ['left','right','top','width','bottom'])coach.style.removeProperty(prop);
  peek.hidden=false;
 }
 screen.inert=coachExpanded;$('home').inert=coachExpanded;$('controlsLaunch').inert=coachExpanded;
 if(!round&&done&&!coachExpanded){peek.removeAttribute('aria-expanded');peek.removeAttribute('aria-controls');peek.textContent='Try it yourself';}
 else{peek.setAttribute('aria-controls','lesson');peek.setAttribute('aria-expanded',String(coachExpanded));peek.textContent=coachExpanded?'Hide hint':'Lesson hint';}
 coach.classList.add('ready');
 const tip=$('tip'), key=[round,done,tip.textContent].join('|');
 const visible=!lesson.hidden&&(!coach.classList.contains('compact')||coachExpanded);
 if(visible&&!coachWasVisible){
  runMotion(lesson,[{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'none'}],155);
 }else if(visible&&key!==lastCoachKey){
  // Keep the card, title, and controls steady. Only the changed instruction moves.
  runMotion(tip,[{transform:'translateY(3px)'},{transform:'none'}],135);
 }
 coachWasVisible=visible;lastCoachKey=key;
}
const lessonMenu=$('lessonMenu'), practiceStage=$('practiceStage'), systemLesson=$('systemLesson');
let nativePractice=null;
let lastLessonButton=null;
function updateFlashlightLesson(){
 systemLesson.hidden=practiceMode!=='flashlight';
 if(systemLesson.hidden)return;
 const text=$('systemLessonText');
 const next=flashlightStep===2?'Lesson complete. On your iPhone, try turning on the flashlight, then check that you can turn it off again.':
   sys==='control'?(flashlightStep===0?'Tap the flashlight icon to turn it on.':'Tap the flashlight icon again to turn it off.'):
   'Swipe down from the top-right corner, or tap the status icons, to open Control Center.';
 if(text.textContent!==next)text.textContent=next;
 systemLesson.classList.toggle('complete',flashlightStep===2);
}
let lastLessonMode='';
function startPractice(mode,launchButton){
 if(!['photo','photoSolo','flashlight','explore'].includes(mode))return;
 lastLessonButton=launchButton;lastLessonMode=mode;practiceStage.hidden=false;lessonMenu.hidden=true;
 practiceMode=mode==='photoSolo'?'photo':mode;flashlightStep=0;
 if(locked)setLocked(false);
 if(practiceMode==='flashlight')setFlashlight(false);
 updateFlashlightLesson();begin(mode==='photoSolo'?1:0);
 $('returnToLessons').focus({preventScroll:true});
}
function openLessonMenu(){
 if(accessDialog.open)closeAccess(false);
 clearTimeout(soloTimer);soloTimer=0;
 if(practiceMode==='flashlight')setFlashlight(false);
 if(locked)setLocked(false);
 if(page==='camera')cameraUI?.onLeave();
 practiceMode='menu';sys='';coachExpanded=false;practiceStage.hidden=true;lessonMenu.hidden=false;
 updateFlashlightLesson();
 const returnTo=lastLessonButton?.isConnected?lastLessonButton:document.querySelector('#lessonMenu [data-lesson="'+lastLessonMode+'"]')||$('lessonMenuHeading');
 returnTo?.focus({preventScroll:true});
}
lessonMenu.addEventListener('click',e=>{
 const button=e.target.closest('[data-lesson]');
 if(button)startPractice(button.dataset.lesson,button);
});
const libraryExit=()=>nativePractice?.exitUrl?.()||'./index.html?device=iphone#learn';
$('returnToLessons').onclick=()=>{if(nativePractice)location.href=libraryExit();else openLessonMenu();};
function closeCoach(){coachExpanded=false;requestCoach();peek.focus({preventScroll:true});}
peek.onclick=()=>{
 if(!round&&done&&!coachExpanded){begin(1);return;}
 if(coachExpanded){closeCoach();return;}
 coachExpanded=true;requestCoach();
 requestAnimationFrame(()=>{if(coachExpanded&&!$('lesson').hidden)$('tip').focus({preventScroll:true});});
};
screen.addEventListener('scroll',requestCoach,true);
window.addEventListener('resize',requestCoach);
// Learner controls are outside the simulated iPhone, so they do not alter its
// layout or pass practice actions off as real system settings.
const accessKey='practice-phone-access-v1';
const accessBar=practiceStage.querySelector('.practice-stage-bar');
const accessTrigger=document.createElement('button');accessTrigger.type='button';
accessTrigger.id='practiceAccessTrigger';accessTrigger.textContent='Access options';
accessTrigger.setAttribute('aria-haspopup','dialog');accessTrigger.setAttribute('aria-controls','practiceAccessDialog');
if(accessBar){accessBar.querySelector(':scope > span')?.setAttribute('aria-hidden','true');accessBar.append(accessTrigger);}
const accessDialog=document.createElement('dialog');accessDialog.id='practiceAccessDialog';
accessDialog.setAttribute('aria-labelledby','practiceAccessTitle');
accessDialog.innerHTML='<div class="pp-access-head"><h2 id="practiceAccessTitle">Access options</h2><button type="button" id="practiceAccessClose">Done</button></div>'+
 '<p>Use buttons instead of gestures. These controls only affect Practice Phone.</p>'+
 '<fieldset><legend>Display and motion</legend><label><input id="practiceLargeText" type="checkbox"> Larger practice text</label>'+
 '<label aria-describedby="practiceMotionNote"><input id="practiceReduceMotion" type="checkbox"> Reduce motion</label>'+
 '<p id="practiceMotionNote">Your device’s Reduce Motion setting is always respected.</p></fieldset>'+
 '<fieldset><legend>Tap shortcuts</legend><div id="practiceAccessActions"></div></fieldset>';
practiceStage.append(accessDialog);
const prefersReduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function applyLearnerPrefs(){
 document.documentElement.classList.toggle('pp-large-text',large);
 document.documentElement.classList.toggle('pp-reduce-motion',motion);
}
try{
 const p=JSON.parse(localStorage.getItem(accessKey)||'{}');
 large=p.large===true;motion=p.motion===true;
}catch{}
applyLearnerPrefs();
function cancelPracticeMotion(){
 pageMotion?.cancel();transientMotion.forEach(x=>x.cancel());
 device.querySelectorAll('.motion-ghost').forEach(x=>x.remove());
 device.getAnimations?.({subtree:true}).forEach(x=>x.cancel());
}
function closeAccess(restore=true){
 if(accessDialog.open){
  if(typeof accessDialog.close==='function')accessDialog.close();
  else accessDialog.removeAttribute('open');
 }
 if(restore)accessTrigger.focus({preventScroll:true});
}
function shortcut(name,action){
 const control=document.createElement('button');control.type='button';control.textContent=name;
 control.addEventListener('click',()=>{closeAccess();action();});
 $('practiceAccessActions').append(control);
}
function openAccess(){
 const actions=$('practiceAccessActions');
 actions.replaceChildren();
 if(sleeping)shortcut('Wake the practice phone',()=>setLocked(true));
 else if(sys)shortcut('Close '+(sys==='control'?'Control Center':'AssistiveTouch'),()=>showSystem(''));
 else if(locked&&lockCameraOpen)shortcut('Close the Camera',()=>setLockCamera(false));
 else if(locked){
  shortcut('Unlock the practice phone',()=>setLocked(false));
  shortcut('Open Control Center',()=>showSystem('control'));
  shortcut(torch?'Turn flashlight off':'Turn flashlight on',()=>setFlashlight(!torch));
  shortcut('Open the Camera',()=>setLockCamera(true));
  if(!lockHistory&&hadLockNotice)shortcut('Show notifications',()=>{showLockHistory();$('lockClear').focus();});
 }else{
  const resetCoach=()=>{coachExpanded=false;};
  if(page!=='home')shortcut('Go to Home Screen',()=>go('home'));
  if(page!=='spotlight')shortcut('Open Search',()=>go('spotlight'));
  if(page!=='switcher')shortcut('Open App Switcher',()=>{resetCoach();showSwitcher();});
  shortcut('Open Control Center',()=>showSystem('control'));
  if(page==='home')shortcut('Show Home Screen page '+(homePage===0?'2':'1'),()=>{resetCoach();turnHomePage(homePage===0?1:0,true);});
  if(page==='switcher'){
   for(const key of [...recentApps.keys()].reverse())shortcut('Close '+appTitle[key],()=>removeRecent(key));
  }
  if(page!=='home'||coachExpanded)shortcut(overlay?'Close attachment options':'Go back',navBack);
 }
 $('practiceLargeText').checked=large;
 $('practiceReduceMotion').checked=motion||Boolean(prefersReduced?.matches);
 $('practiceReduceMotion').disabled=Boolean(prefersReduced?.matches);
 if(typeof accessDialog.showModal==='function')accessDialog.showModal();
 else accessDialog.setAttribute('open','');
 $('practiceAccessClose').focus({preventScroll:true});
}
accessTrigger.addEventListener('click',openAccess);
$('practiceAccessClose').addEventListener('click',()=>closeAccess());
accessDialog.addEventListener('cancel',e=>{e.preventDefault();closeAccess();});
accessDialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeAccess();}});
for(const id of ['practiceLargeText','practiceReduceMotion']){
 $(id).addEventListener('change',()=>{
  if(id==='practiceLargeText')large=$('practiceLargeText').checked;else motion=$('practiceReduceMotion').checked;
  try{localStorage.setItem(accessKey,JSON.stringify({large,motion}));}catch{}
  applyLearnerPrefs();
  window.dispatchEvent(new CustomEvent('sage-access-change',{detail:{large,motion,source:'simulator'}}));
  device.classList.toggle('large',large);
  device.classList.toggle('reduce',motion);
  if(motion)cancelPracticeMotion();
  requestCoach();
 });
}
window.addEventListener('sage-access-change',event=>{
 const p=event.detail;
 if(!p||p.source==='simulator')return;
 large=p.large===true;motion=p.motion===true;
 applyLearnerPrefs();
 device.classList.toggle('large',large);
 device.classList.toggle('reduce',motion);
 if(motion)cancelPracticeMotion();
 requestCoach();
});
prefersReduced?.addEventListener?.('change',event=>{
 if(event.matches)cancelPracticeMotion();
 $('practiceReduceMotion').checked=motion||event.matches;
 $('practiceReduceMotion').disabled=event.matches;
});
const mobileViewport=window.visualViewport;
const handheldLayout=()=>window.matchMedia?.('(max-width: 690px), (orientation: landscape) and (max-height: 550px) and (max-width: 1000px)').matches;
function adaptToTextKeyboard(){
 if(!mobileViewport||!handheldLayout())return;
 const active=document.activeElement, isEditing=active&&screen.contains(active)&&
   active.matches('input:not([readonly]):not([type=range]):not([type=checkbox]):not([inputmode=none]),textarea:not([readonly]),[contenteditable=true]');
 const keyboard=Boolean(isEditing&&Math.abs(mobileViewport.scale-1)<.05&&
   document.documentElement.clientHeight-mobileViewport.height>85);
 device.classList.toggle('keyboard-visible',keyboard);
 for(const el of [device,practiceStage]){
  if(keyboard)el.style.setProperty('--pp-visible-height',Math.floor(mobileViewport.height)+'px');
  else el.style.removeProperty('--pp-visible-height');
 }
 requestCoach();
}
if(mobileViewport){
 mobileViewport.addEventListener('resize',adaptToTextKeyboard);
 document.addEventListener('focusin',adaptToTextKeyboard);
 document.addEventListener('focusout',()=>requestAnimationFrame(adaptToTextKeyboard));
}
if(typeof ResizeObserver==='function')new ResizeObserver(requestCoach).observe($('device'));
for(const name of Object.values(practiceModules))window[name]?.init({screen,paint});
updateLockClock();setInterval(updateLockClock,15000);
paint();
nativePractice=window.SageSimulatorLessons?.init({start:()=>startPractice('explore',$('lessonMenuHeading'))});
{
 const params=new URLSearchParams(location.search), startMode=params.get('start');
 if(!nativePractice&&['photo','photoSolo','flashlight','explore'].includes(startMode)){
  params.delete('start');
  // phone.js has its own `history` (simulated messages), so use the browser's explicitly.
  window.history.replaceState(window.history.state,'',location.pathname+(params.toString()?'?'+params:'')+location.hash);
  startPractice(startMode,document.querySelector('#lessonMenu [data-lesson="'+startMode+'"]')||$('lessonMenuHeading'));
 }
}
// Real Android back gestures should follow the simulator's existing Back control.
window.SagePracticeNativeBack = () => {
  const dialog = $('deviceChoiceDialog');
  if (dialog?.open) {
    dialog.querySelector('[data-close-device]')?.click();
    return true;
  }
  if (accessDialog.open) { closeAccess(); return true; }
  if (practiceStage.hidden) { window.SageHub?.back?.(); return true; }
  if (locked) {
    if (lockCameraOpen) setLockCamera(false);
    else setLocked(false);
    return true;
  }
  if (sys || coachExpanded || overlay || page !== 'home') {
    navBack();
  } else if (nativePractice) {
    window.location.assign(libraryExit());
  } else {
    openLessonMenu();
  }
  return true;
};

})();
