/* Local UI for a simulated iPhone. No system calls, account data, or networking. */
(() => {
'use strict';
const root = 'settings';
const entries = {
  settings:['Settings',null],
  settingsAccount:['Apple Account','settings'],
  settingsWifi:['Wi-Fi','settings'],
  settingsBluetooth:['Bluetooth','settings'],
  settingsCellular:['Cellular','settings'],
  settingsCellularLine:['Primary','settingsCellular'],
  settingsCellularOptions:['Cellular Data Options','settingsCellular'],
  settingsCellularVoice:['Voice & Data','settingsCellularLine'],
  settingsCellularDataMode:['Data Mode','settingsCellularLine'],
  settingsCellularPIN:['SIM PIN','settingsCellularLine'],
  settingsCellularAdd:['Add eSIM','settingsCellular'],
  settingsBattery:['Battery','settings'],
  settingsBatteryHealth:['Battery Health','settingsBattery'],
  settingsAppCamera:['Camera','settingsApps'],
  settingsAppMail:['Mail','settingsApps'],
  settingsAppMessages:['Messages','settingsApps'],
  settingsAppPhotos:['Photos','settingsApps'],
  settingsAppSafari:['Safari','settingsApps'],
  settingsGeneral:['General','settings'],
  settingsCamera:['Camera','settings'],
  settingsControlCenter:['Control Center','settings'],
  settingsBrightness:['Display & Brightness','settings'],
  settingsHomeScreen:['Home Screen & App Library','settings'],
  settingsWallpaper:['Wallpaper','settings'],
  settingsNotifications:['Notifications','settings'],
  settingsSounds:['Sounds & Haptics','settings'],
  settingsFocus:['Focus','settings'],
  settingsScreenTime:['Screen Time','settings'],
  settingsPrivacy:['Privacy & Security','settings'],
  settingsSearchPage:['Search','settings'],
  settingsSiri:['Apple Intelligence & Siri','settings'],
  settingsFaceID:['Face ID & Passcode','settings'],
  settingsEmergency:['Emergency SOS','settings'],
  settingsWallet:['Wallet & Apple Pay','settings'],
  settingsAirDrop:['AirDrop','settingsGeneral'],
  settingsAirplay:['AirPlay & Continuity','settingsGeneral'],
  settingsPictureInPicture:['Picture in Picture','settingsGeneral'],
  settingsVPN:['VPN & Device Management','settingsGeneral'],
  settingsLanguageOptions:['iPhone Language','settingsLanguage'],
  settingsApps:['Apps','settings'],
  settingsAbout:['About','settingsGeneral'],
  settingsSoftwareUpdate:['Software Update','settingsGeneral'],
  settingsStorage:['iPhone Storage','settingsGeneral'],
  settingsBackgroundRefresh:['Background App Refresh','settingsGeneral'],
  settingsDateTime:['Date & Time','settingsGeneral'],
  settingsKeyboard:['Keyboard','settingsGeneral'],
  settingsLanguage:['Language & Region','settingsGeneral'],
  settingsTransfer:['Transfer or Reset iPhone','settingsGeneral'],
  settingsAutoLock:['Auto-Lock','settingsBrightness'],
  settingsNightShift:['Night Shift','settingsBrightness'],
  settingsTextSize:['Text Size','settingsBrightness'],
  settingsDisplayZoom:['Display Zoom','settingsBrightness']
};
const titles = Object.freeze(Object.fromEntries(Object.entries(entries).map(([key,[title]])=>[key,title])));
const parents = Object.freeze(Object.fromEntries(Object.entries(entries).map(([key,[,parent]])=>[key,parent])));
const isPage = page => Object.hasOwn(entries,page);
const glyphs = {
  airplane:'<path d="m2 13 8-2V4a2 2 0 0 1 4 0v7l8 2v2l-8-1v4l2 2v2l-4-1-4 1v-2l2-2v-4l-8 1z" fill="currentColor" stroke="none"/>',
  wifi:'<path d="M3 9a15 15 0 0 1 18 0M6 12.5a10 10 0 0 1 12 0m-9 3.5a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/>',
  bluetooth:'<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
  cellular:'<path d="M5 18v-3m5 3v-6m5 6v-9m5 9V6" stroke-width="2.6"/>',
  battery:'<rect x="3" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M6 10h8v4H6z" fill="currentColor"/>',
  gear:'<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2M6 18l2-2m8-8 2-2"/>',
  accessibility:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="7" r="1" fill="currentColor" stroke="none"/><path d="M7 10l5 1 5-1m-5 1v3m0 0-3 5m3-5 3 5"/>',
  camera:'<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3"/><path d="m8 6 1-2h6l1 2"/>',
  sliders:'<path d="M6 4v3m0 4v9m6-16v10m0 4v2m6-16v5m0 4v7M3 7h6v4H3zm6 7h6v4H9zm6-5h6v4h-6z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2"/>',
  home:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 7h2m4 0h2m-8 4h2m4 0h2m-8 4h2m4 0h2"/>',
  wallpaper:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m5 17 5-6 4 4 3-4 3 4"/><circle cx="15" cy="8" r="1" fill="currentColor" stroke="none"/>',
  bell:'<path d="M4 17c2-2 3-3 3-7a5 5 0 1 1 10 0c0 4 1 5 3 7zM10 20h4"/>',
  speaker:'<path d="M4 10h4l4-4v12l-4-4H4zM15 9a5 5 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  moon:'<path d="M19 16.5A8.5 8.5 0 0 1 7.5 5a8.5 8.5 0 1 0 11.5 11.5Z" fill="currentColor" stroke="none"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  lock:'<rect x="6" y="10" width="12" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/>',
  apps:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  person:'<circle cx="12" cy="8" r="3" fill="currentColor" stroke="none"/><path d="M5 19c0-7 14-7 14 0z" fill="currentColor" stroke="none"/>',
  chev:'<path d="m9 5 7 7-7 7"/>',
  back:'<path d="m15 4-8 8 8 8"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  sim:'<path d="M6 3h8l4 4v14H6z"/><rect x="9" y="10" width="6" height="7" rx="1"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>'
};
const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg = (key,cls='') => '<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+glyphs[key]+'</svg>';
const icon = (key,color) => '<span aria-hidden="true" class="ps-icon ps-'+color+'">'+svg(key)+'</span>';
const group = (body,label='') => (label?'<h3 class="ps-group-title">'+escapeHTML(label)+'</h3>':'')+'<div class="ps-group">'+body+'</div>';
const note = body => '<p class="ps-note">'+escapeHTML(body)+'</p>';
const nav = (page,{label=titles[page],value='',symbol='',color='gray',action='settingsNav',subtitle=''}={}) =>
  '<button type="button" class="ps-row" data-a="'+action+'"'+(action==='settingsNav'?' data-v="'+escapeHTML(page)+'"':'')+'>'+
  (symbol?icon(symbol,color):'')+'<span class="ps-row-main"><span>'+escapeHTML(label)+'</span>'+
  (subtitle?'<small>'+escapeHTML(subtitle)+'</small>':'')+'</span>'+
  (value?'<span class="ps-value">'+escapeHTML(value)+'</span>':'')+svg('chev','ps-chevron')+'</button>';
const read = (label,value) => '<div class="ps-row ps-read"><span class="ps-row-main">'+escapeHTML(label)+'</span><span class="ps-value">'+escapeHTML(value)+'</span></div>';
const toggle = (label,action,value,{symbol='',color='gray', direct=false, disabled=false}={}) =>
  '<button type="button" class="ps-row" data-a="'+(direct?action:'settingsSet')+'"'+(direct?'':' data-v="'+action+':toggle"')+
  ' role="switch" aria-checked="'+Boolean(value)+'"'+(disabled?' disabled':'')+'>'+(symbol?icon(symbol,color):'')+'<span class="ps-row-main">'+escapeHTML(label)+
  '</span><span class="ps-switch" aria-hidden="true"></span></button>';
const choice = (field,value,label,current) => '<button type="button" class="ps-row" data-a="settingsSet" data-v="'+field+':'+value+'" aria-pressed="'+(value===current)+'"><span class="ps-row-main">'+escapeHTML(label)+'</span>'+(value===current?svg('check','ps-selected'):'')+'</button>';
const range = (field,label,value,min,max) => '<label class="ps-range"><span class="ps-sr">'+escapeHTML(label)+'</span>'+svg('sun','ps-small-sun')+
  '<input type="range" min="'+min+'" max="'+max+'" value="'+value+'" data-settings-range="'+field+'">'+svg('sun','ps-big-sun')+'</label>';
const defaultValues = Object.freeze({appearance:'light', automatic:false, trueTone:true, raiseToWake:true,
  nightShiftScheduled:false, nightShiftManual:false, nightWarmth:50, autoLock:'30', wifi:true, bluetooth:true, textSize:3, displayZoom:'default',
  cellularData:true, cellularLine:true, cellularRoaming:false, cellularVoice:'auto', cellularDataMode:'standard', cellularPin:false,
  lowPower:false, batteryPercent:false, cameraGrid:false, cameraLevel:false, format:'efficient', autoUpdate:true,
  refresh:'wifi', autoTime:true, clock24:false, autocorrect:true, predictive:true, caps:true, emojis:true,
  notifyStyle:'stack', notifyPreviews:'unlocked', soundChange:false, cameraSound:false,
  focusShare:false, focusDnd:false, screenTimeDown:false, screenTimeDistance:false, trackRequests:false,
  ccApps:true, homeBadges:false, homeDownloads:'home', photoCellular:false, mailUndo:'10',
  searchSuggestions:true, siriButton:false, siriResponses:'auto', faceSim:false, faceUnlock:false,
  sosHold:true, sosFive:false, sosQuiet:false, walletDouble:true, airdropMode:'contacts', nameDrop:true,
  airplayMode:'auto', handoff:true, pipAuto:true, sampleLanguage:'en', messagesRead:false, safariBlock:true, safariSearch:'google'});
const select = {appearance:['light','dark'],autoLock:['30','60','120','180','240','300','never'],displayZoom:['default','larger'],
  cellularVoice:['auto','on','lte'],cellularDataMode:['more','standard','low'],format:['efficient','compatible'],
  refresh:['off','wifi','all'],notifyStyle:['count','stack','list'],notifyPreviews:['always','unlocked','never'],
  siriResponses:['auto','spoken','silent'],airdropMode:['off','contacts','everyone'],airplayMode:['never','ask','auto'],sampleLanguage:['en','es','fr'],
  homeDownloads:['home','library'],mailUndo:['off','10','20','30'],safariSearch:['google','duck','bing']};
const toggles = new Set(Object.entries(defaultValues).filter(([,v])=>typeof v==='boolean').map(([key])=>key));
const numeric = Object.freeze({nightWarmth:[0,100],textSize:[0,6]});
function reduce(values,setting) {
 const [key,value,extra] = String(setting).split(':');
 if(extra!==undefined)return values;
 if(toggles.has(key)&&value==='toggle')return {...values,[key]:!(values?.[key]??defaultValues[key])};
 if(Object.hasOwn(select,key)&&select[key].includes(value))return {...values,[key]:value};
 if(Object.hasOwn(numeric,key)&&/^(0|[1-9][0-9]{0,2})$/.test(value??'')) {
  const [min,max]=numeric[key], number=Number(value);
  if(number>=min&&number<=max)return {...values,[key]:number};
 }
 return values;
}
const autoLabels = {'30':'30 Seconds','60':'1 Minute','120':'2 Minutes','180':'3 Minutes','240':'4 Minutes','300':'5 Minutes',never:'Never'};
const carrier='Harbor Mobile', sampleNumber='+1 (407) 555-0146';
const voiceLabels={auto:'5G Auto',on:'5G On',lte:'LTE'};
const dataLabels={more:'Allow More Data on 5G',standard:'Standard',low:'Low Data Mode'};
const radio=(field,labels,val)=>Object.entries(labels).map(([key,label])=>choice(field,key,label,val)).join('');
const connectivity = [['settingsWifi','wifi','blue'],['settingsBluetooth','bluetooth','blue'],['settingsCellular','cellular','green']];
const system = [['settingsGeneral','gear','gray'],['a11y','accessibility','blue'],['settingsCamera','camera','gray'],
 ['settingsControlCenter','sliders','gray'],['settingsBrightness','sun','blue'],['settingsHomeScreen','home','violet'],['settingsWallpaper','wallpaper','teal']];
const alerts = [['settingsNotifications','bell','red'],['settingsSounds','speaker','pink'],['settingsFocus','moon','violet'],['settingsScreenTime','clock','violet']];
const iconNav = ([page,symbol,color]) => nav(page,page==='a11y'?{label:'Accessibility',symbol,color,action:'a11y'}:{symbol,color});
const fullscreen = (page,body,dark) => '<section class="ps-panel'+(dark?' ps-dark':'')+'">'+
  (page===root?'<h2 class="ps-root-title" tabindex="-1">Settings</h2>':'<header class="ps-navbar"><button type="button" data-a="back" class="ps-back" aria-label="Back to '+escapeHTML(titles[parents[page]])+'">'+svg('back')+'<span>'+
  escapeHTML(titles[parents[page]])+'</span></button><h2 tabindex="-1">'+escapeHTML(titles[page])+'</h2></header>')+
  '<div class="ps-body">'+body+'</div></section>';
const mockScreen = (name,label,value) =>
 '<button type="button" class="ps-look" data-a="settingsSet" data-v="appearance:'+name+'" aria-pressed="'+(value===name)+'">'+
 '<span class="ps-preview ps-preview-'+name+'" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>'+
 '<span>'+label+'</span><span class="ps-choice-dot" aria-hidden="true">'+(value===name?svg('check'):'')+'</span></button>';
const noDevice = note('Preview only. No real device settings are changed.');
function render(page, opts={}) {
 if(!isPage(page))return null;
 const s={...defaultValues,...opts.settingsValues};
 const dark=s.appearance==='dark';
 const canUseCellular=s.cellularLine&&!opts.plane;
 const brightness=Math.min(100,Math.max(15,Number.isFinite(opts.brightness)?opts.brightness:100));
 let body='';
 switch(page) {
 case root:
  body='<label class="ps-search">'+svg('search')+'<input type="search" id="settingsSearch" placeholder="Search" autocomplete="off" aria-label="Search Settings"></label><div data-settings-results hidden aria-live="polite"></div><div data-settings-groups>'+
   group(nav('settingsAccount',{label:'Alex Morgan',symbol:'person',color:'gray',subtitle:'Apple Account, iCloud & more'}))+
   group(toggle('Airplane Mode','plane',opts.plane,{symbol:'airplane',color:'orange',direct:true})+
   connectivity.map(([key,symbol,color])=>nav(key,{symbol,color,value:key==='settingsWifi'?(s.wifi?'Practice Wi-Fi':'Off'):key==='settingsBluetooth'?(s.bluetooth?'On':'Off'):(canUseCellular?'':'Off')})).join(''))+
   group(nav('settingsBattery',{symbol:'battery',color:'green'}))+
   group(system.map(iconNav).join(''))+group(alerts.map(iconNav).join(''))+
   group(nav('settingsSearchPage',{symbol:'search',color:'gray'})+nav('settingsSiri',{symbol:'person',color:'violet'}))+
   group(nav('settingsFaceID',{symbol:'lock',color:'green'})+nav('settingsEmergency',{symbol:'bell',color:'red'})+nav('settingsPrivacy',{symbol:'lock',color:'blue'}))+
   group(nav('settingsWallet',{symbol:'apps',color:'gray'}))+group(nav('settingsApps',{symbol:'apps',color:'blue'}))+
   group(nav(null,{label:'Restart lesson',action:'resetLesson'}),'Practice Phone')+
   note('Practice only. These settings do not change your real device.')+'</div>';
  break;
 case 'settingsGeneral':
  body=group(nav('settingsAbout')+nav('settingsSoftwareUpdate'))+
   group(nav('settingsAirDrop')+nav('settingsAirplay')+nav('settingsPictureInPicture'))+
   group(nav('settingsStorage')+nav('settingsBackgroundRefresh'))+
   group(nav('settingsDateTime')+nav('settingsKeyboard')+nav('settingsLanguage'))+group(nav('settingsVPN')+nav('settingsTransfer'));
  break;
 case 'settingsAbout':
  body=group(read('Name','Practice iPhone')+read('iOS Version','Sample device')+read('Model Name','iPhone'))+
   group(read('Capacity','128 GB')+read('Available','83.8 GB'))+note('These are sample values, not information from your device.');
  break;
 case 'settingsStorage':
  body='<div class="ps-card"><strong>44.2 GB of 128 GB Used</strong><div class="ps-storage-meter" aria-hidden="true"><i></i><i></i><i></i></div>'+
   '<ul class="ps-storage-key"><li>Apps</li><li>Photos</li><li>System Data</li></ul></div>'+
   group(read('Photos','8.6 GB')+read('Messages','1.2 GB')+read('iOS and System Data','19.6 GB'))+note('Sample storage. No files or apps can be deleted here.');
  break;
 case 'settingsSoftwareUpdate':
  body=group(toggle('Automatic Updates','autoUpdate',s.autoUpdate))+
   '<div class="ps-card"><strong>iOS 26.1</strong><p>Your sample iPhone is up to date.</p></div>'+note('No update is downloaded or installed.');
  break;
 case 'settingsBrightness':
  body='<h3 class="ps-group-title">Appearance</h3><div class="ps-look-grid">'+mockScreen('light','Light',s.appearance)+mockScreen('dark','Dark',s.appearance)+'</div>'+
   group(toggle('Automatic','automatic',s.automatic))+(s.automatic?note('Automatic appearance is a preview setting; it does not run on a schedule.'):'')+
   group(range('brightness','Brightness',brightness,15,100)+toggle('True Tone','trueTone',s.trueTone),'Brightness')+
   note('True Tone adapts display color to ambient light on supported iPhones. This simulation has no ambient light sensor.')+
   group(nav('settingsNightShift',{value:s.nightShiftManual||s.nightShiftScheduled?'On':'Off'}))+
   group(nav('settingsAutoLock',{value:autoLabels[s.autoLock]||autoLabels['30']})+
    toggle('Raise to Wake','raiseToWake',s.raiseToWake))+
   group(nav('settingsTextSize')+toggle('Bold Text','bold',opts.bold,{direct:true})+
    nav('settingsDisplayZoom',{value:s.displayZoom==='larger'?'Larger Text':'Default'}),'Display')+noDevice;
  break;
 case 'settingsAutoLock':
  body=group(Object.entries(autoLabels).map(([value,label])=>choice('autoLock',value,label,s.autoLock)).join(''))+
   note('Your choice is saved for practice. An idle timer does not lock this phone.');
  break;
 case 'settingsNightShift':
  body=note('Night Shift shifts the display toward warmer colors on a real iPhone.')+
   group(toggle('Scheduled','nightShiftScheduled',s.nightShiftScheduled)+
   (s.nightShiftScheduled?read('From','10:00 PM')+read('To','7:00 AM'):''))+
   group(toggle('Manually Enable Until Tomorrow','nightShiftManual',s.nightShiftManual))+
   group(range('nightWarmth','Color Temperature',Number.isInteger(s.nightWarmth)?Math.max(0,Math.min(100,s.nightWarmth)):50,0,100),'Color Temperature')+
   note('Schedule and tint are preferences for practice only.');
  break;
 case 'settingsTextSize': {
  const size=Number.isInteger(s.textSize)?Math.min(6,Math.max(0,s.textSize)):3;
  body='<div class="ps-card ps-text-sample" style="--ps-text-step:'+size+'">Text Size Preview</div>'+
   group(range('textSize','Text Size',size,0,6))+note('This slider changes the sample text above.');
  break;
 }
 case 'settingsDisplayZoom':
  body=group(choice('displayZoom','default','Default',s.displayZoom)+choice('displayZoom','larger','Larger Text',s.displayZoom))+
   note('Display Zoom is shown for practice; it does not change the simulator’s canvas size.');
  break;
 case 'settingsAccount':
  body='<div class="ps-card ps-account-card"><span class="ps-account-avatar" aria-hidden="true">AM</span><strong>Alex Morgan</strong><p>alex@example.com</p></div>'+
   group(read('Personal Information','Sample account')+read('Sign-In & Security','Practice only')+read('Payment & Shipping','None configured'))+
   group(read('iCloud','2.1 GB of 5 GB')+read('Media & Purchases','No purchases')+read('Devices','Practice iPhone'))+
   note('This fictional account cannot sign in or make purchases.');break;
 case 'settingsCellular':
  body=group(toggle('Cellular Data','cellularData',canUseCellular&&s.cellularData,{disabled:!canUseCellular})+
    nav('settingsCellularOptions',{value:s.cellularRoaming?'Roaming On':'Roaming Off'}))+
   (opts.plane?note('Airplane Mode is on. Turn it off to use the sample cellular line.'):!s.cellularLine?note('Turn on the Primary line to use Cellular Data.'):'')+
   group(nav('settingsCellularLine',{symbol:'sim',color:'gray',subtitle:carrier+' · '+sampleNumber,value:s.cellularLine?'On':'Off'})+nav('settingsCellularAdd',{label:'Add eSIM'}),'SIMs')+
   group(read('Current Period','2.4 GB')+read('Current Period Roaming','0 MB'),'Cellular Data Usage')+
   note('Fictional eSIM and usage for practice. No carrier is contacted.');break;
 case 'settingsCellularLine':
  body=group(read('Cellular Plan Label','Primary')+read('Carrier',carrier)+read('My Number',sampleNumber),'eSIM')+
   group(toggle('Turn On This Line','cellularLine',s.cellularLine))+
   (s.cellularLine?group(nav('settingsCellularVoice',{value:voiceLabels[s.cellularVoice]})+
    nav('settingsCellularDataMode',{value:dataLabels[s.cellularDataMode]})+toggle('Data Roaming','cellularRoaming',s.cellularRoaming)+
    nav('settingsCellularPIN',{value:s.cellularPin?'On':'Off'})):note('Turn on this line to change its carrier options.'));
  break;
 case 'settingsCellularOptions':
  body=group(toggle('Data Roaming','cellularRoaming',s.cellularRoaming,{disabled:!s.cellularLine})+
   read('Voice & Data',voiceLabels[s.cellularVoice])+read('Data Mode',dataLabels[s.cellularDataMode]))+
   note('On a real iPhone, your carrier may charge for data used while roaming. These controls affect only the sample eSIM.');break;
 case 'settingsCellularVoice':
  body=group(radio('cellularVoice',voiceLabels,s.cellularVoice))+
   note('5G Auto switches to LTE when 5G would not noticeably improve performance. Actual availability depends on your carrier and device.');break;
 case 'settingsCellularDataMode':
  body=group(radio('cellularDataMode',dataLabels,s.cellularDataMode))+
   note('Low Data Mode reduces background data use on supported iPhones.');break;
 case 'settingsCellularPIN':
  body=group(toggle('SIM PIN','cellularPin',s.cellularPin))+note('This practice switch never asks for a PIN. On a real phone, never guess a SIM PIN. Ask your carrier if you don’t know it.');break;
 case 'settingsCellularAdd':
  body='<div class="ps-card"><strong>Set Up Cellular</strong><p>Practice with the already installed Primary eSIM from Harbor Mobile.</p></div>'+
   group(read('Nearby transfer','Not used in practice')+read('QR or carrier activation','Not used in practice'))+note('No camera, carrier connection, or real activation is requested.');break;
 case 'settingsWifi':
  body=group(toggle('Wi-Fi','wifi',s.wifi))+
   (s.wifi?group(read('Practice Wi-Fi','Connected · Sample'),'Network'):'')+
   note('No real Wi-Fi networks are scanned or connected.');
  break;
 case 'settingsBluetooth':
  body=group(toggle('Bluetooth','bluetooth',s.bluetooth))+
   (s.bluetooth?group(read('Practice Headphones','Connected')+read('Practice Speaker','Not Connected'),'My Devices'):'')+
   note('These are fictional accessories. Nearby devices are not scanned or paired.');
  break;
 case 'settingsBattery':
  body=group(toggle('Battery Percentage','batteryPercent',s.batteryPercent)+toggle('Low Power Mode','lowPower',s.lowPower)+nav('settingsBatteryHealth',{value:'Normal'}))+
   '<div class="ps-card"><strong>82% Battery</strong><div class="ps-simulation-meter" role="meter" aria-label="Sample battery" aria-valuenow="82" aria-valuemin="0" aria-valuemax="100"><span></span></div><p>Last charged to 100% at 7:30 AM.</p></div>'+
   group(read('Photos','24%')+read('Messages','18%')+read('Safari','12%'),'Sample Battery Usage');break;
 case 'settingsBatteryHealth':
  body=group(read('Battery Health','Normal')+read('Maximum Capacity','97%')+read('Cycle Count','118'))+note('These are example values, not battery measurements from your device.');break;
 case 'settingsCamera':
 case 'settingsAppCamera':
  body=group(read('Record Video','1080p HD at 30 fps')+read('Record Slo-mo','1080p HD at 120 fps')+radio('format',{efficient:'High Efficiency',compatible:'Most Compatible'},s.format),'Formats')+
   group(toggle('Grid','cameraGrid',s.cameraGrid)+toggle('Level','cameraLevel',s.cameraLevel),'Composition')+note('These are practice settings; Camera uses sample photos.');break;
 case 'settingsControlCenter':
  body=group(toggle('Access Within Apps','ccApps',s.ccApps))+
   group(read('Connectivity','Wi-Fi, Bluetooth')+read('Display','Brightness')+read('Utilities','Flashlight, Timer'),'Practice Controls')+
   note('Open Control Center using the top-right status icons or swipe down from the top-right corner.');break;
 case 'settingsHomeScreen':
  body=group(radio('homeDownloads',{home:'Add to Home Screen',library:'App Library Only'},s.homeDownloads),'Newly Downloaded Apps')+
   group(toggle('Show in App Library','homeBadges',s.homeBadges),'Notification Badges')+note('No apps are downloaded in Practice Phone.');break;
 case 'settingsWallpaper':
  body='<div class="ps-wallpaper-pair" aria-label="Current wallpaper pair"><figure><span>9:41</span><figcaption>Lock Screen</figcaption></figure>'+
   '<figure><span class="ps-wallpaper-grid" aria-hidden="true"></span><figcaption>Home Screen</figcaption></figure></div>'+
   group(read('Current Pair','Practice Wallpaper'))+note('These are the sample Lock Screen and Home Screen wallpapers.');break;
 case 'settingsNotifications':
  body=group(radio('notifyStyle',{count:'Count',stack:'Stack',list:'List'},s.notifyStyle),'Display As')+
   group(radio('notifyPreviews',{always:'Always',unlocked:'When Unlocked',never:'Never'},s.notifyPreviews),'Show Previews')+
   group(read('Messages','Banners, Sounds, Badges')+read('Mail','Badges')+read('Calendar','Banners, Sounds'),'Notification Style');break;
 case 'settingsSounds':
  body=group(toggle('Change with Buttons','soundChange',s.soundChange)+read('Ringtone','Reflection')+read('Text Tone','Note')+read('New Mail','None'),'Ringtone and Alerts')+
   group(toggle('Lock Sound','cameraSound',s.cameraSound))+note('Only sample audio settings are shown.');break;
 case 'settingsFocus':
  body=group(toggle('Do Not Disturb','focusDnd',s.focusDnd)+read('Personal','Not Scheduled')+read('Sleep','10:30 PM – 7:00 AM')+read('Work','Weekdays'))+
   group(toggle('Share Across Devices','focusShare',s.focusShare))+note('Focus settings here do not silence notifications from your device.');break;
 case 'settingsScreenTime':
  body='<div class="ps-card"><strong>1h 36m Daily Average</strong><p>Sample activity for this week</p><div class="ps-activity-bars" aria-hidden="true"><i style="--bar:52%"></i><i style="--bar:62%"></i><i style="--bar:58%"></i><i style="--bar:83%"></i><i style="--bar:39%"></i><i style="--bar:49%"></i><i style="--bar:69%"></i></div></div>'+
   group(toggle('Downtime','screenTimeDown',s.screenTimeDown)+read('App Limits','None')+toggle('Screen Distance','screenTimeDistance',s.screenTimeDistance))+note('No usage or camera data is read.');break;
 case 'settingsPrivacy':
  body=group(read('Location Services','Off')+toggle('Allow Apps to Request to Track','trackRequests',s.trackRequests))+
   group(read('Contacts','No access')+read('Photos','Sample library only')+read('Camera','No access')+read('Microphone','No access'),'App Access')+
   note('No permission requests are sent.');break;
 case 'settingsBackgroundRefresh':
  body=group(radio('refresh',{off:'Off',wifi:'Wi-Fi',all:'Wi-Fi & Cellular Data'},s.refresh),'Background App Refresh')+
   group(read('Mail','Sample')+read('Weather','Sample'))+note('Practice apps do not fetch data in the background.');break;
 case 'settingsDateTime':
  body=group(toggle('24-Hour Time','clock24',s.clock24)+toggle('Set Automatically','autoTime',s.autoTime)+read('Time Zone','New York'))+
   group(read('Sample Time',s.clock24?'09:41':'9:41 AM')+read('Sample Date','November 21, 2026'));break;
 case 'settingsKeyboard':
  body=group(read('Keyboards','English (US), Emoji')+toggle('Auto-Capitalization','caps',s.caps)+toggle('Auto-Correction','autocorrect',s.autocorrect)+
   toggle('Predictive Text','predictive',s.predictive)+toggle('Show Emoji Suggestions','emojis',s.emojis))+note('Your browser keyboard is not changed.');break;
 case 'settingsLanguage':
  body=group(nav('settingsLanguageOptions',{value:{en:'English (US)',es:'Español',fr:'Français'}[s.sampleLanguage]})+read('Region','United States')+read('Calendar','Gregorian')+read('Temperature','°F')+
   read('Measurement System','US')+read('First Day of Week','Sunday'))+note('Practice Phone stays in English.');break;
 case 'settingsTransfer':
  body='<div class="ps-card"><strong>Prepare for New iPhone</strong><p>On a real iPhone, this helps back up your old device before a move.</p></div>'+
   group(read('Reset','Not performed')+read('Erase All Content and Settings','Not performed'))+note('No device, account or practice data is erased here.');break;
 case 'settingsSearchPage':
  body=group(toggle('Show Suggestions','searchSuggestions',s.searchSuggestions))+note('When enabled, searching starts with suggestions from the practice apps. Nothing is sent outside this page.');break;
 case 'settingsSiri':
  body=group(toggle('Press Side Button for Siri','siriButton',s.siriButton)+read('Talk & Type to Siri','Off'))+
   group(radio('siriResponses',{auto:'Automatic',spoken:'Prefer Spoken Responses',silent:'Prefer Silent Responses'},s.siriResponses),'Siri Responses')+
   note('These are practice preferences. No voice, recording, AI, or real Siri connection is used.');break;
 case 'settingsFaceID':
  body=group(toggle('Set Up Practice Face ID','faceSim',s.faceSim))+
   group(toggle('iPhone Unlock','faceUnlock',s.faceSim&&s.faceUnlock,{disabled:!s.faceSim})+read('Passcode','Not set in practice'),'Use Face ID For')+
   note('Simulated only. No passcodes, face images, or biometric data are collected.');break;
 case 'settingsEmergency':
  body=group(toggle('Call with Hold and Release','sosHold',s.sosHold)+toggle('Call with 5 Presses','sosFive',s.sosFive)+toggle('Call Quietly','sosQuiet',s.sosQuiet))+
   note('Practice preferences only. No emergency call, contact notification, or location sharing is possible here.');break;
 case 'settingsWallet':
  body=group(read('Payment Cards','No cards added'))+group(toggle('Double-Click Side Button','walletDouble',s.walletDouble))+
   note('No card numbers, accounts, or payments are accepted by Practice Phone.');break;
 case 'settingsAirDrop':
  body=group(radio('airdropMode',{off:'Receiving Off',contacts:'Contacts Only',everyone:'Everyone for 10 Minutes'},s.airdropMode))+
   group(toggle('Bringing Devices Together','nameDrop',s.nameDrop),'Start Sharing By')+note('No files, devices or contact information are shared.');break;
 case 'settingsAirplay':
  body=group(radio('airplayMode',{never:'Never',ask:'Ask',auto:'Automatic'},s.airplayMode),'Automatically AirPlay')+
   group(toggle('Handoff','handoff',s.handoff))+note('No local network devices are discovered and nothing is cast.');break;
 case 'settingsPictureInPicture':
  body=group(toggle('Start PiP Automatically','pipAuto',s.pipAuto))+note('This setting is stored in practice. It does not change your real video player.');break;
 case 'settingsVPN':
  body=group(read('VPN','Not Connected')+read('Device Management','No profiles installed'))+note('There is no VPN connection or device management in this simulation.');break;
 case 'settingsLanguageOptions':
  body=group(radio('sampleLanguage',{en:'English (US)',es:'Español',fr:'Français'},s.sampleLanguage),'Preferred Languages')+
   note('The selection is remembered in practice, but the lessons stay in English.');break;
 case 'settingsApps':
  body=group(['settingsAppCamera','settingsAppMail','settingsAppMessages','settingsAppPhotos','settingsAppSafari'].map(app=>nav(app)).join(''));break;
 case 'settingsAppMail':
  body=group(read('Mail Accounts','Practice Mail')+read('Preview','2 Lines')+read('Default Account','Practice Mail'))+
   group(radio('mailUndo',{off:'Off','10':'10 Seconds','20':'20 Seconds','30':'30 Seconds'},s.mailUndo),'Undo Send Delay');break;
 case 'settingsAppMessages':
  body=group(read('iMessage','Practice only')+toggle('Send Read Receipts','messagesRead',s.messagesRead)+read('Keep Messages','Forever'))+
   note('Practice Messages can only reach sample contacts inside this simulator.');break;
 case 'settingsAppPhotos':
  body=group(read('iCloud Photos','Off')+toggle('Cellular Data','photoCellular',s.photoCellular)+read('Sample Library','4 photos'))+
   note('Your real photos are not accessed.');break;
 case 'settingsAppSafari':
  body=group(radio('safariSearch',{google:'Google',duck:'DuckDuckGo',bing:'Bing'},s.safariSearch),'Search Engine')+
   group(toggle('Block Pop-ups','safariBlock',s.safariBlock)+read('Prevent Cross-Site Tracking','On'))+note('Sample browser settings do not change your actual browser.');break;
 default: body=group(read('Device','Practice iPhone'));
 }
 return fullscreen(page,body,dark);
}
const aliases = {settingsCellular:'sim esim carrier mobile data LTE harbor mobile',settingsCellularLine:'SIM eSIM phone number carrier harbor mobile turn on this line',
 settingsCellularVoice:'5g auto on lte mobile network',settingsCellularDataMode:'low data mode standard',
 settingsCellularOptions:'roaming cellular mobile data options',settingsCellularPIN:'sim pin lock',settingsAccount:'Apple ID iCloud profile account',
 settingsWifi:'wifi wireless internet',settingsBrightness:'dark mode light appearance true tone raise to wake',
 settingsStorage:'space disk capacity memory',settingsAbout:'version model serial imei',settingsSounds:'ringtone volume vibrate',
 settingsNightShift:'warm temperature tint',settingsAutoLock:'screen timeout idle',settingsApps:'photos camera mail messages safari'};
const normalize = value => value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function applySearch(container,query) {
 const groups=container.querySelector('[data-settings-groups]'),results=container.querySelector('[data-settings-results]');
 if(!groups||!results)return;
 const terms=normalize(String(query)).split(' ').filter(Boolean);
 groups.hidden=Boolean(terms.length); results.hidden=!terms.length;
 if(!terms.length){results.innerHTML='';return;}
 const candidates=Object.keys(entries).filter(key=>key!==root).map(page=>({page,
  title:titles[page],breadcrumb:parents[page]===root?'Settings':titles[parents[page]],alias:aliases[page]||''}));
 candidates.push({page:'a11y',title:'Accessibility',breadcrumb:'Settings',alias:'vision larger text assistive touch voiceover'});
 const found=candidates.filter(item=>terms.every(term=>normalize(item.title+' '+item.alias).includes(term)));
 results.innerHTML=found.length?group(found.map(item=>nav(item.page,{
  label:item.title,subtitle:item.breadcrumb,action:item.page==='a11y'?'a11y':'settingsNav'})).join('')):note('No matching practice settings.');
}
window.PracticeSettingsUI=Object.freeze({root,titles,parents,isPage,render,reduce,applySearch,defaultValues});
})();
