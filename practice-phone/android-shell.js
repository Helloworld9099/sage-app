(() => {
  'use strict';
  const apps = window.SageAndroidApps ||= {};
  const catalog = {
    phone: 'Phone', contacts: 'Contacts', messages: 'Messages', photos: 'Photos', camera: 'Camera',
    gmail: 'Gmail', clock: 'Clock', calendar: 'Calendar', tasks: 'Tasks', keep: 'Keep Notes', files: 'Files',
    calculator: 'Calculator', chrome: 'Chrome', maps: 'Maps', playstore: 'Play Store', settings: 'Settings'
  };
  const art = {
    phone:'<path fill="#0866dc" d="M8 5 5 8c0 8 8 15 15 15l3-3-1-4-5-2-2 2a11 11 0 0 1-5-5l2-2-2-4z" transform="translate(1 0) scale(.95)"/>',
    contacts:'<circle fill="#2d73dc" cx="13" cy="9" r="4"/><path fill="#2d73dc" d="M5 22v-2a8 8 0 0 1 16 0v2z"/>',
    messages:'<path fill="#1c72eb" d="M5 5h16a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H9l-6 3V8a3 3 0 0 1 2-3z"/><path stroke="white" stroke-linecap="round" stroke-width="1.5" d="M8 11h11m-11 4h8"/>',
    photos:'<path fill="#4285f4" d="M13 13h-5a5 5 0 0 0 0 10h5z"/><path fill="#34a853" d="M13 13v5a5 5 0 0 0 10 0v-5z"/><path fill="#fbbc04" d="M13 13V8A5 5 0 0 0 3 8v5z"/><path fill="#ea4335" d="M13 13h5a5 5 0 0 0 0-10h-5z"/>',
    camera:'<rect x="2" y="7" width="22" height="15" rx="4" fill="#3d4555"/><path fill="#3d4555" d="M7 9 9 4h8l2 5z"/><circle cx="13" cy="14" r="5" fill="#80a9e0"/><circle cx="13" cy="14" r="3" fill="#263b62"/><circle cx="20" cy="10" r="1" fill="#f8faff"/>',
    gmail:'<path d="M3 21V7l10 7 10-7v14" fill="none" stroke="#ea4335" stroke-width="3.5" stroke-linejoin="round"/><path d="M3 10v11" stroke="#4285f4" stroke-width="3.5"/><path d="M23 10v11" stroke="#34a853" stroke-width="3.5"/><path d="M18 11l5-4v4" fill="none" stroke="#fbbc04" stroke-width="3.5" stroke-linejoin="round"/>',
    clock:'<circle cx="13" cy="13" r="11" fill="#225eb6"/><path d="M13 6v7l5 3" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>',
    calendar:'<rect x="3" y="4" width="20" height="19" rx="3" fill="#3179ed"/><path fill="white" d="M6 9h14v11H6z"/><path fill="#34a853" d="M6 17h14v3H6z"/><text x="13" y="16" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#3179ed">31</text>',
    tasks:'<rect x="4" y="4" width="18" height="18" rx="5" fill="#3179ed"/><path d="m8 13 3 3 7-7" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>',
    keep:'<path fill="#f5b924" d="M5 3h11l6 6v14H5z"/><path fill="#c58918" d="M16 3v6h6z"/><path d="M11 17c0-2-2-2-2-5a4 4 0 1 1 8 0c0 3-2 3-2 5m-4 2h4" stroke="#fff" stroke-width="1.3" fill="none"/>',
    files:'<path fill="#408dfa" d="M2 6h9l3 3h10v12H2z"/><path fill="#92befc" d="M2 9h19l-2 11H2z"/>',
    calculator:'<rect x="5" y="2" width="16" height="22" rx="4" fill="#4486e0"/><path d="M8 8h10m-10 5h2m4 0h2m-8 5h2m4 0h2" stroke="white" stroke-width="2" stroke-linecap="round"/>',
    chrome:'<circle cx="13" cy="13" r="11" fill="#ea4335"/><path d="M13 13 18.5 22.5A11 11 0 0 1 3.4 7.5z" fill="#34a853"/><path d="M13 13 18.5 22.5A11 11 0 0 0 22.55 7.5H10z" fill="#fbbc04"/><circle cx="13" cy="13" r="5.5" fill="#4285f4" stroke="#fff" stroke-width="1"/>',
    maps:'<path d="M13 25C9 19 5 15 5 10a8 8 0 0 1 16 0c0 5-4 9-8 15" fill="#34a853"/><path d="M13 25c-2-4-6-8-7-12L17 3c3 2 4 5 4 7s-1 4-2 6z" fill="#4285f4"/><path d="M7 5a8 8 0 0 1 10-2L8 14a8 8 0 0 1-1-9" fill="#fbbc04"/><circle cx="13" cy="10" r="3" fill="#f7faff"/>',
    playstore:'<path fill="#4285f4" d="M5 3v20l10-10z"/><path fill="#34a853" d="M5 3 19 10l-4 3z"/><path fill="#ea4335" d="M5 23 19 16l-4-3z"/><path fill="#fbbc04" d="m19 10 5 3-5 3-4-3z"/>',
    settings:'<path d="m11 2-.9 3.1-2 .8L5 4.5 3 7.6l2.1 2.4-.4 2.2-3 1v3.3l3 .9 1.1 2L5 22.5l3 1.3 2.1-2 2.1.5 1 2.7h3.5l.6-3.1 2.2-.8 2.5 1.3 2.1-2.8-2.1-2.4.4-2.2 3-.9v-3.3l-3-.8-1-2.1 1.2-2.7-2.7-2-2.4 2-2.2-.6L14 2z" fill="#24364d" transform="translate(.2 0) scale(.95)"/><circle cx="13" cy="13" r="4.2" fill="#deebff"/>',
    search:'<circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="m16 16 5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    back:'<path d="M21 13H5m7-7-7 7 7 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    wifi:'<path d="M3 9a16 16 0 0 1 20 0m-16 4a10 10 0 0 1 12 0m-8 4a3 3 0 0 1 4 0" stroke="currentColor" stroke-width="2.1" fill="none" stroke-linecap="round"/><circle cx="13" cy="21" r="1" fill="currentColor"/>',
    signal:'<path d="M3 21h19V4z" fill="currentColor"/>',
    battery:'<rect x="7" y="5" width="12" height="18" rx="2.5" fill="currentColor"/><path d="M10 3h6v3h-6z" fill="currentColor"/>',
    power:'<path d="M13 3v9m-5-6a9 9 0 1 0 10 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    lock:'<path d="M8 11V8a5 5 0 0 1 10 0v3m-1 10H9a3 3 0 0 1-3-3v-6h14v6a3 3 0 0 1-3 3z" stroke="currentColor" stroke-width="2" fill="none"/>'
  };
  const icon = (id) => '<svg aria-hidden="true" viewBox="0 0 26 26">' + (art[id] || art.settings) + '</svg>';
  const glyph = (body) => '<svg aria-hidden="true" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  const mark = {
    bluetooth:glyph('<path d="M7 7l12 12-6 4V3l6 4L7 19"/>'),
    plane:glyph('<path d="m3 15 8-3V5a2 2 0 0 1 4 0v7l8 3v3l-8-2v4l3 2v1l-5-1-5 1v-1l3-2v-4l-8 2z"/>'),
    torch:glyph('<path d="M7 4h12v4l-3 4v10h-6V12L7 8zM7 8h12"/>'),
    rotate:glyph('<rect x="8" y="6" width="10" height="14" rx="2" transform="rotate(32 13 13)"/><path d="M3 15A10 10 0 0 1 8 4m15 7a10 10 0 0 1-5 11"/>'),
    moon:glyph('<path d="M21 16A9 9 0 0 1 10 5a9 9 0 1 0 11 11z"/>'),
    bell:glyph('<path d="M6 18h14l-2-3v-4a5 5 0 0 0-10 0v4zM11 21a2 2 0 0 0 4 0"/>'),
    sun:glyph('<circle cx="13" cy="13" r="4"/><path d="M13 2v3m0 16v3M2 13h3m16 0h3M5 5l2 2m12 12 2 2m0-16-2 2M7 19l-2 2"/>'),
    volume:glyph('<path d="M4 10h5l5-4v14l-5-4H4zm14-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>'),
    mic:glyph('<rect x="10" y="3" width="6" height="12" rx="3"/><path d="M7 12a6 6 0 0 0 12 0m-6 6v5m-4 0h8"/>'),
    lens:glyph('<rect x="4" y="4" width="18" height="18" rx="5"/><circle cx="13" cy="13" r="4"/>'),
    edit:glyph('<path d="m5 17 12-12 4 4L9 21H5z"/>'),
    gear:glyph('<circle cx="13" cy="13" r="3"/><path d="m11 4 4 0 1 3 3 1 3 0 1 4-2 2-1 3v3l-4 2-2-2h-3l-2 2-4-2v-3l-1-3-2-2 1-4h3l3-1z"/>'),
    google:'<svg aria-hidden="true" viewBox="0 0 26 26"><path d="M23 13h-9" stroke="#4285f4" stroke-width="3"/><path d="M21 6A10 10 0 0 0 5 8" fill="none" stroke="#ea4335" stroke-width="3"/><path d="M5 8a10 10 0 0 0 0 10" fill="none" stroke="#fbbc04" stroke-width="3"/><path d="M5 18a10 10 0 0 0 15 2" fill="none" stroke="#34a853" stroke-width="3"/><path d="M20 20a10 10 0 0 0 3-7" fill="none" stroke="#4285f4" stroke-width="3"/></svg>'
  };
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const statusDate = () => new Intl.DateTimeFormat('en-US', {weekday:'short',month:'short',day:'numeric'}).format(new Date());
  const clockTime = () => new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit'}).format(new Date()).replace(/ [AP]M$/,'');
  const homeRows = [['photos','gmail','maps','playstore','settings'],['phone','messages','chrome','camera','files']];
  const defaultOptions = {wifi:true,bluetooth:true,airplane:false,flashlight:false,rotate:true,dnd:false,mobile:true,night:false,dark:false,vibration:true,location:true,large:false,gestures:true,edit:false,brightness:78,volume:65,ring:60,batterySaver:false,bold:false,reduceMotion:false,displayZoom:false,accessMenu:false};
  const qsTiles = [
    ['wifi','Internet',icon('wifi'),'Home Wi-Fi','Off'],['bluetooth','Bluetooth',mark.bluetooth,'On','Off'],
    ['flashlight','Flashlight',mark.torch,'On','Off'],['dnd','Do Not Disturb',mark.moon,'On','Off'],
    ['airplane','Airplane mode',mark.plane,'On','Off'],['rotate','Auto-rotate',mark.rotate,'On','Off'],
    ['night','Night Light',mark.moon,'On','Off'],['dark','Dark theme',mark.moon,'On','Off']
  ];
  function mount(root) {
    if (!root) return;
    if (root.sageAndroid) return root.sageAndroid;
    root.classList.add('px-device');
    root.innerHTML = '<button class="px-hardware px-power" type="button" aria-label="Power button"></button><button class="px-hardware px-volume-up" type="button" aria-label="Volume up"></button><button class="px-hardware px-volume-down" type="button" aria-label="Volume down"></button><div class="px-display"><div class="px-status"><span class="px-status-time"></span><button class="px-status-button" type="button" data-px="shade" aria-label="Open notifications and Quick Settings"></button></div><div class="px-hole" aria-hidden="true"></div><div class="px-stage"></div><div class="px-over"></div><div class="px-a11y-shortcut-host"></div><nav class="px-system-nav" aria-label="Android navigation"><button type="button" data-px="back" class="px-nav-back" aria-label="Back">‹</button><button type="button" data-px="home" class="px-gesture" aria-label="Home. Swipe up and hold for recent apps."><span></span></button><button type="button" data-px="recents" class="px-nav-recents" aria-label="Recent apps">▢</button></nav><div class="px-live" aria-live="polite" aria-atomic="true"></div></div>';
    const stage = root.querySelector('.px-stage'), overlay = root.querySelector('.px-over');
    const display = root.querySelector('.px-display'), status = root.querySelector('.px-status');
    const statusTime = root.querySelector('.px-status-time'), statusBtn = root.querySelector('.px-status-button');
    const live = root.querySelector('.px-live'), nav = root.querySelector('.px-system-nav');
    const quickAccess=root.querySelector('.px-a11y-shortcut-host');
    const systemLesson=()=>window.SageAndroidSystemPractice?.()?.id;
    const finalPractice=()=>window.SageAndroidFinalPractice?.()||{};
    const freshDevice=()=>({paired:new Set(),armed:false,output:'speaker',playing:false,player:null,silent:false,game:true,messages:true,trialAlerts:null,ringResult:null});
    let zoomPreview=null,deviceTest=freshDevice();
    const trainingDevice=()=>finalPractice().independent?'Oak Headphones':'Harbor Headphones';
    const gameName=()=>finalPractice().independent?'Word Trail':'Puzzle Grove';
    const options = {...defaultOptions};
    const permissions = window.SageAndroidPrivacy?.create();
    const workspace = window.SageAndroidWorkspace?.create();
    const states = {}, recent = [];
    const homeExercise=()=>['visit-practice-home-page','organize-practice-home-folder','add-practice-home-widget','move-practice-home-icon'].includes(window.SageAndroidSystemPractice?.()?.id);
    const defaultHome=()=>({page:0,editing:false,selected:null,folder:null,widget:null,panel:'',
      pages:[['settings','keep','calendar','photos','maps',null],['clock','files','calculator','playstore','chrome',null]]});
    let launcher=defaultHome(), homeDrag=null;
    const snapshots = new Map();
    let screen = 'home', active = null, running = null, panel = '', settingsPage = '', search = '', gesture = null;
    let volumeTimer, suppressClick = 0, appBack = null, appExit = null, notifyCleared = false, overlayReturn = null;
    const announce = text => { live.textContent = text; };
    const emit = (type, detail = {}) => window.dispatchEvent(new CustomEvent('sage-android-action', {detail:{...detail,type}}));
    const name = id => apps[id]?.name || catalog[id] || 'App';
    const selectIcon = id => apps[id]?.dynamic
      ? '<span class="px-dynamic-icon" aria-hidden="true">' + h(apps[id].icon || 'A') + '</span>'
      : icon(Object.hasOwn(art, apps[id]?.icon) ? apps[id].icon : id);
    const all = () => Array.from(new Set([...Object.keys(catalog), ...(Array.isArray(states.playstore?.installed) ? states.playstore.installed : [])])).filter(id => apps[id]).sort((a,b) => name(a).localeCompare(name(b)));
    const appBtn = (id, label = true) => apps[id] ? '<button type="button" class="px-app-button" data-app="' + id + '" aria-label="' + h(name(id)) + '"><span class="px-app-icon" data-icon="' + id + '">' + selectIcon(id) + '</span>' + (label ? '<span class="px-app-name">' + h(name(id)) + '</span>' : '') + '</button>' : '';
    const smallButton = (action,label,body) => '<button type="button" class="px-icon-button" data-px="' + action + '" aria-label="' + h(label) + '">' + body + '</button>';
    const switchBtn = (id, title, desc = '') => '<button type="button" class="px-settings-row" role="switch" aria-checked="' + !!options[id] + '" data-option="' + id + '"><span>' + h(title) + (desc ? '<small>' + h(desc) + '</small>' : '') + '</span><i class="px-switch" aria-hidden="true"></i></button>';
    const info = (title,desc,body='') => '<div class="px-settings-row px-static"><span>' + h(title) + (desc ? '<small>' + h(desc) + '</small>' : '') + '</span>' + body + '</div>';
    function updateStatus() {
      statusTime.textContent = clockTime();
      statusBtn.innerHTML = (options.airplane ? mark.plane : (options.mobile ? icon('signal') : '')) + (options.wifi ? icon('wifi') : '') + icon('battery');
      root.classList.toggle('px-night', options.night);
      root.classList.toggle('px-theme-dark', options.dark);
      root.classList.toggle('px-large', options.large);
      root.classList.toggle('px-battery-saver', options.batterySaver);
      root.classList.toggle('px-three-buttons', !options.gestures);
      root.style.setProperty('--px-screen-dim', (100-options.brightness)/340);
      nav.classList.toggle('px-nav-wall', screen === 'home' || screen === 'locked' || screen === 'recents' || ['shade','quick','power'].includes(panel));
      status.classList.toggle('px-status-wall', screen === 'home' || screen === 'locked' || screen === 'recents' || ['shade','quick','power'].includes(panel));
      root.classList.toggle('px-locked', screen === 'locked');
      root.classList.toggle('px-practice-bold',options.bold);
      root.classList.toggle('px-practice-reduced',options.reduceMotion);
      root.classList.toggle('px-practice-zoom',options.displayZoom);
      const shortcutVisible=options.accessMenu&&systemLesson()==='use-accessibility-menu-home'&&!panel&&screen!=='locked';
      if(shortcutVisible&&!quickAccess.firstElementChild)quickAccess.innerHTML='<button type="button" class="px-a11y-shortcut" data-px="access-shortcut" aria-label="Accessibility shortcut">✦</button>';
      if(!shortcutVisible)quickAccess.replaceChildren();
    }
    function toggle(id) {
      if (typeof options[id] !== 'boolean') return;
      options[id] = !options[id];
      if (id === 'airplane') {
        options.mobile = !options.airplane;
        options.wifi = !options.airplane;
      }
      updateStatus();
      if (id === 'flashlight') emit('flashlight-set',{on:options.flashlight});
      if (id === 'large') emit('display-size',{size:options.large?'large':'default'});
      if (id === 'wifi') emit('wifi-set',{on:options.wifi});
      if (id === 'bluetooth') emit('bluetooth-set',{on:options.bluetooth});
      emit('option-set',{key:id,on:options[id]});
      if(id==='bold')emit('practice-bold',{on:options.bold,sizeUnchanged:true});
    }
    function hideStage() {
      if (!stage.inert && stage.contains(document.activeElement)) overlayReturn = document.activeElement;
      if (stage.contains(document.activeElement)) overlay.querySelector('button')?.focus({preventScroll:true});
      stage.inert = true;
      stage.setAttribute('aria-hidden','true');
    }
    function revealStage() {
      stage.inert = false;
      stage.removeAttribute('aria-hidden');
      if (overlayReturn?.isConnected) overlayReturn.focus({preventScroll:true});
      overlayReturn = null;
    }
    function dismissOverlay() {
      panel = ''; revealStage(); overlay.replaceChildren(); overlay.className = 'px-over'; updateStatus();
    }
    function view(type) {
      if (running && active) {
        running.querySelectorAll('audio,video').forEach(media=>media.pause?.());
        appExit?.();appExit=null;
        permissions?.leave(active.id);
        const copy = running.cloneNode(true);
        copy.setAttribute('inert','');
        copy.setAttribute('aria-hidden','true');
        copy.classList.add('px-recent-screenshot');
        const originalElements = running.querySelectorAll('input,textarea,select');
        copy.querySelectorAll('[id],[for],[name],[autofocus]').forEach(item=>{
          for(const attr of ['id','for','name','autofocus'])item.removeAttribute(attr);
        });
        copy.querySelectorAll('input,textarea,select').forEach((item,index)=>{
          const original = originalElements[index];
          if(item.type!=='file')item.value=original.value;
          if(item.type==='checkbox'||item.type==='radio')item.checked=original.checked;
        });
        snapshots.set(active.id,copy);
      }
      dismissOverlay();
      running = null; appBack = null; screen = type; active = null; stage.className = 'px-stage px-' + type;
      updateStatus();
    }
    const launcherButton=(action,label,attrs='')=>'<button type="button" class="px-pill" data-px="'+action+'" '+attrs+'>'+h(label)+'</button>';
    const appLabel=id=>id?name(id):'Empty spot';
    function widgetEvents(){
      const state=states.calendar||={};state.events||=window.SageAndroidCalendarSeed?.()||[];
      const now=Date.now();
      return state.events.filter(event=>new Date(event.date+'T'+(event.time||'23:59')).getTime()>=now)
        .sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
    }
    function paintHomeExercise(focusSelector){
      const cells=launcher.pages[launcher.page];
      let main='';
      if(launcher.panel==='folder-name'&&launcher.folder){
        main='<section class="px-home-sheet" aria-label="Name home folder"><label>Folder name<input aria-label="Folder name" maxlength="32" autocomplete="off"></label>'+launcherButton('home-folder-save','Save folder name')+'</section>';
      }else if(launcher.panel==='folder-open'&&launcher.folder){
        main='<section class="px-home-sheet" aria-label="Home folder"><h3>'+h(launcher.folder.name)+'</h3><div class="px-launch-grid">'+launcher.folder.apps.map(id=>appBtn(id)).join('')+'</div>'+launcherButton('home-folder-close','Close folder')+launcherButton('home-folder-remove','Ungroup apps')+'</section>';
      }else if(launcher.panel==='widgets'){
        const next=widgetEvents().slice(0,2);
        const preview=next.map(x=>'<li>'+h(x.time)+' · '+h(x.title)+'</li>').join('');
        main='<section class="px-home-sheet" aria-label="Widget gallery"><h3>Calendar widgets</h3><span>Upcoming events preview</span><ul>'+preview+'</ul>'+
          launcherButton('home-widget-add','Small upcoming events','data-home-kind="small-upcoming"')+
          launcherButton('home-widget-add','Medium upcoming events','data-home-kind="medium-upcoming"')+
          launcherButton('home-widget-add','Calendar month grid','data-home-kind="month"')+
          launcherButton('home-widget-cancel','Cancel widget gallery')+'</section>';
      }else{
        const items=cells.map((id,index)=>{
          if(!launcher.editing&&id&&id!=='practice-folder')return appBtn(id);
          if(!launcher.editing&&id==='practice-folder')return launcherButton('home-folder-open',launcher.folder.name);
          if(!launcher.editing)return '<span class="px-home-empty" aria-hidden="true"></span>';
          const label=id==='practice-folder'?'Folder '+launcher.folder.name:id?appLabel(id):'Empty spot '+(index+1);
          return '<button type="button" class="px-home-slot" data-px="home-slot" data-home-slot="'+index+'" aria-pressed="'+(launcher.selected===index)+'" aria-label="'+h(label)+'">'+
            (id&&id!=='practice-folder'?selectIcon(id):'<span aria-hidden="true">'+(id?'▰':'＋')+'</span>')+'<span>'+h(label)+'</span></button>';
        }).join('');
        const events=launcher.widget&&launcher.widget.kind!=='month'?widgetEvents().slice(0,launcher.widget.kind==='small-upcoming'?1:2):[];
        const widget=launcher.widget&&launcher.widget.page===launcher.page
          ? '<section class="px-home-widget"><strong>'+ (launcher.widget.kind==='month'?'Calendar month':'Upcoming events') +'</strong>'+
            (events.length?'<ul>'+events.map(x=>'<li>'+h(x.time)+' · '+h(x.title)+'</li>').join('')+'</ul>':'<p>'+(launcher.widget.kind==='month'?'Mon · Tue · Wed · Thu · Fri':'No upcoming events')+'</p>')+
            launcherButton(launcher.editing?'home-widget-remove':'home-widget-review',launcher.editing?'Remove widget':'Review Calendar widget')+'</section>':'';
        main=widget+'<div class="px-home-practice-grid">'+items+'</div>'+
          (launcher.editing?'<p class="px-drawer-title">Select an app, then a destination. You can also drag.</p>'+launcherButton('home-widgets','Widgets')+launcherButton('home-edit-done','Done editing'):launcherButton('home-edit','Edit Home Screen'))+
          '<nav class="px-home-pages" aria-label="Home pages">'+
          (launcher.page===1?launcherButton('home-page-prev','Previous Home page'):'<span></span>')+
          '<span role="status">Page '+(launcher.page+1)+' of 2</span>'+
          (launcher.page===0?launcherButton('home-page-next','Next Home page'):'<span></span>')+'</nav>';
      }
      stage.innerHTML='<div class="px-launcher px-practice-home"><div class="px-atglance"><span>'+h(statusDate())+'</span><span>'+mark.sun+' 74°</span></div><div class="px-home-practice-main">'+main+'</div>'+
        '<button type="button" class="px-drawer-handle" data-px="drawer" aria-label="Open all apps">⌃</button><div class="px-launch-grid px-dock">'+homeRows[1].map(id=>appBtn(id,false)).join('')+'</div></div>';
      if(focusSelector)stage.querySelector(focusSelector)?.focus({preventScroll:true});
    }
    function shiftHome(page){
      if(screen!=='home'||!homeExercise()||launcher.panel||launcher.page===page)return;
      launcher.page=page;launcher.selected=null;paintHomeExercise('[data-px="home-page-'+(page?'prev':'next')+'"]');
      emit('home-page',{page:page+1});
    }
    function dropHomeIcon(from,to){
      const cells=launcher.pages[launcher.page], source=cells[from], target=cells[to];
      if(!launcher.editing||launcher.panel||!source||source==='practice-folder'||from===to||to<0||to>=cells.length)return false;
      if(!target){
        cells[to]=source;cells[from]=null;launcher.selected=null;
        paintHomeExercise('[data-home-slot="'+to+'"]');
        emit('home-icon-moved',{app:source,from:from+1,to:to+1,page:launcher.page+1});
        return true;
      }
      if(launcher.folder||target==='practice-folder')return false;
      launcher.folder={name:'Folder',apps:[target,source],from,to,page:launcher.page};cells[to]='practice-folder';cells[from]=null;
      launcher.selected=null;launcher.panel='folder-name';paintHomeExercise('input');
      return true;
    }
    function home(event = true) {
      view('home');
      if(homeExercise()){paintHomeExercise();if(event)emit('screen-home');return;}
      stage.innerHTML = '<div class="px-launcher"><div class="px-atglance"><span>' + h(statusDate()) + '</span><span>' + mark.sun + ' 74°</span></div><div class="px-favorites"><div class="px-launch-grid">' + homeRows[0].map(id=>appBtn(id)).join('') + '</div><button type="button" class="px-drawer-handle" data-px="drawer" aria-label="Open all apps">⌃</button><div class="px-launch-grid px-dock">' + homeRows[1].map(id=>appBtn(id,false)).join('') + '</div><button type="button" data-px="search" class="px-home-search" aria-label="Search your phone">' + mark.google + '<span></span>' + mark.mic + mark.lens + '</button></div></div>';
      if (event) emit('screen-home');
    }
    function drawer(focusSearch = false) {
      search = ''; view('drawer');
      stage.innerHTML = '<div class="px-drawer-search">' + icon('search') + '<input type="search" autocomplete="off" placeholder="Search your phone" aria-label="Search your phone"><button type="button" class="px-icon-button" data-px="drawer-clear" aria-label="Clear search" hidden>×</button></div><div class="px-drawer-results"></div>';
      const input = stage.querySelector('input'), clear = stage.querySelector('[data-px="drawer-clear"]');
      function results() {
        search = input.value.trim().toLowerCase();
        clear.hidden = !input.value;
        const matched = all().filter(id=>name(id).toLowerCase().includes(search) || id.includes(search));
        stage.querySelector('.px-drawer-results').innerHTML = (search ? '<p class="px-drawer-title">Search results</p>' : '<p class="px-drawer-title">All apps</p>') + (matched.length ? '<div class="px-launch-grid">' + matched.map(id=>appBtn(id)).join('') + '</div>' : '<p class="px-no-results">No matching apps</p>');
      }
      input.addEventListener('input',()=>{results();emit('drawer-search',{query:search});});
      clear.addEventListener('click',()=>{input.value='';results();input.focus();});
      input.addEventListener('keydown', e => { if(e.key==='Enter') stage.querySelector('[data-app]')?.click(); });
      results();
      if (focusSearch) input.focus({preventScroll:true});
      emit('app-drawer');
    }
    function open(id, params = {}, leaveHistory = true) {
      if (!apps[id] || typeof apps[id].render !== 'function') return false;
      if (leaveHistory && active && (active.id !== id || active.params !== params)) {
        navStack.push({id:active.id,params:active.params});
      }
      view('app');
      active = {id,params};
      const old = recent.findIndex(entry=>entry.id===id);
      if (old>=0) recent.splice(old,1);
      recent.unshift({id,params});
      const host = document.createElement('div');
      host.className='px-app-host';
      host.dataset.androidApp=id;
      stage.replaceChildren(host);
      const motionDemo=systemLesson()==='compare-practice-motion'&&['chrome','photos'].includes(id);
      if(motionDemo&&!options.reduceMotion)host.classList.add('px-practice-app-enter');
      const ctx = {open,back,home:()=>goHome(),emit,params,state:states[id] ||= {},announce,permissions,workspace,
        onBack(fn) { appBack = typeof fn === 'function' ? fn : null; },
        onLeave(fn) { appExit = typeof fn === 'function' ? fn : null; }};
      running = host;
      apps[id].render(host,ctx);
      if(motionDemo)emit('practice-motion-preview',{app:id,reduce:options.reduceMotion});
      if (!host.contains(document.activeElement)) {
        const focusTarget = host.querySelector('h1,h2,[role="heading"]') || host;
        focusTarget.setAttribute('tabindex','-1');
        focusTarget.focus({preventScroll:true});
      }
      updateStatus();
      emit('app-open',{id});
      return true;
    }
    const navStack = [];
    function goHome() { const unlocked=screen==='locked'; navStack.length=0; home(); if(unlocked)emit('screen-unlock'); }
    function dismissRecent(id) {
      const i = recent.findIndex(item => item.id === id);
      if (i >= 0) recent.splice(i,1);
      snapshots.delete(id);
      showRecents();
    }
    function showRecents() {
      view('recents');
      const media=window.SageAndroidMediaPractice?.();
      const screenshot=media?.id==='take-practice-screenshot'&&recent[0]?.id==='chrome';
      const previews = recent.map(({id}) => '<article class="px-recent"><div class="px-recent-frame"></div><button type="button" class="px-recent-preview" data-reopen="' + id + '">' + selectIcon(id) + '<strong>' + h(name(id)) + '</strong></button><button type="button" class="px-recent-dismiss" data-dismiss="' + id + '" aria-label="Close ' + h(name(id)) + '">×</button></article>').join('');
      stage.innerHTML = '<div class="px-recent-content"><h2>Recent apps</h2>' + (previews ? '<div class="px-recent-cards">' + previews + '</div>' + (screenshot?'<button type="button" class="px-pill" data-px="screenshot">Take practice screenshot</button>':'') + '<button type="button" class="px-pill" data-px="clear-recent">Clear all</button>' : '<p>No recent apps</p>') + '</div>';
      stage.querySelectorAll('[data-reopen]').forEach(button=>{
        const preview = snapshots.get(button.dataset.reopen);
        if(preview)button.previousElementSibling.append(preview);
      });
      emit('app-overview');
    }
    function lock() {
      view('locked');
      stage.innerHTML = '<div class="px-lock-content"><div>' + icon('lock') + '<p>' + h(statusDate()) + '</p></div><div class="px-lock-clock">' + clockTime() + '</div><button type="button" class="px-pill" data-px="unlock">Swipe up to unlock</button></div>';
      emit('screen-lock');
    }
    function back() {
      if (panel === 'quick') { showShade(false); return; }
      if (panel) { dismissOverlay(); return; }
      if (screen === 'locked') { goHome(); return; }
      if (screen === 'app' && appBack?.() === true) return;
      if (screen === 'app' && navStack.length) {
        const previous = navStack.pop(); open(previous.id,previous.params,false); return;
      }
      if (screen !== 'home') goHome();
    }
    function nativeBack() {
      if (!panel && screen === 'home') return false;
      back();
      return true;
    }
    function range(id,label,min,max) {
      return '<label class="px-range" aria-label="' + label + '">' + (id==='brightness'?mark.sun:mark.volume) + '<input type="range" data-range="' + id + '" min="' + min + '" max="' + max + '" value="' + options[id] + '" aria-label="' + label + '"></label>';
    }
    let dndMinutes=0,dndTimer=null,dndChoosing=false;
    const stopDnd=early=>{
      const minutes=dndMinutes;
      if(dndTimer!==null)window.clearTimeout(dndTimer);
      dndTimer=null;dndMinutes=0;dndChoosing=false;options.dnd=false;
      if(panel==='shade'||panel==='quick')showShade(panel==='quick',false);else updateStatus();
      if(minutes)emit('dnd-end',{minutes,early});
    };
    function showShade(expanded= false, send = true) {
      panel = expanded ? 'quick' : 'shade';
      overlay.className = 'px-over px-shade';
      const duration=expanded&&finalPractice().id==='do-not-disturb'?(dndChoosing?
        '<div class="px-settings-padded" role="group" aria-label="Do Not Disturb duration"><p>Turn off automatically after:</p><button type="button" data-px="dnd-30">30 minutes</button><button type="button" data-px="dnd-60">1 hour</button><button type="button" data-px="dnd-abort">Cancel</button></div>':
        options.dnd&&dndMinutes?'<p class="px-settings-padded" role="status">Do Not Disturb · '+(dndMinutes===60?'1 hour':'30 minutes')+'</p>':''):'';
      const tiles = qsTiles.slice(0,expanded?8:4).map(([id,label,img,on,off])=>'<button type="button" class="px-qs-tile" data-option="' + id + '" aria-pressed="' + options[id] + '">' + img + '<span>' + label + '<small>' + (options[id]?on:off) + '</small></span></button>').join('');
      const preview=finalPractice().id==='quiet-practice-game'&&deviceTest.trialAlerts!==null?
        (deviceTest.trialAlerts.map(n=>'<article><small>'+h(n)+' · now</small><strong>Practice alert</strong><p>Simulated notification only.</p></article>').join('')||'<p class="px-no-notifications">No notifications</p>') : null;
      overlay.innerHTML = '<header class="px-qs-header"><div>' + clockTime() + ' · ' + h(statusDate()) + '</div><small>84%</small></header>' + (expanded?range('brightness','Brightness',5,100):'') + '<div class="px-qs-grid">' + tiles + '</div>' + duration + (expanded ? '<footer class="px-qs-footer"><div class="px-hybrid">Home Wi-Fi</div>' + smallButton('power-menu','Power menu',icon('power')) + smallButton('settings','Open Settings',mark.gear) + '</footer>' : '<div class="px-notifications"><button type="button" class="px-expand" data-px="quick">Expand Quick Settings</button>' + (notifyCleared || options.dnd ? '<p class="px-no-notifications">No notifications</p>' : preview!==null ? preview : '<article><small>Messages · now</small><strong>Jamie</strong><p>Do you still have that photo from the park?</p></article><button type="button" class="px-clear" data-px="notifications-clear">Clear all</button>') + '</div>') + '<button type="button" class="px-shade-handle" data-px="' + (expanded?'shade':'shade-close') + '" aria-label="' + (expanded?'Collapse Quick Settings':'Close notifications') + '"></button>';
      hideStage();
      updateStatus();
      if (send) emit('quick-settings',{expanded});
      if(!expanded&&preview!==null)emit('practice-alerts-visible',{
        game:!options.dnd&&!notifyCleared&&deviceTest.trialAlerts.includes(gameName()),
        messages:!options.dnd&&!notifyCleared&&deviceTest.trialAlerts.includes('Messages')
      });
    }
    function showVolume() {
      if (panel === 'power') return;
      revealStage();
      panel='volume'; overlay.className='px-over px-volume-overlay';
      overlay.innerHTML='<div class="px-volume-panel"><button type="button" class="px-icon-button" data-option="vibration" aria-label="Vibration" aria-pressed="' + options.vibration + '">' + mark.bell + '</button>' + range('volume','Media volume',0,100) + smallButton('sound','Sound settings','⋯') + '</div>';
      clearTimeout(volumeTimer); volumeTimer = setTimeout(()=>{if(panel==='volume')dismissOverlay();},3900);
    }
    function showPower() {
      panel='power'; overlay.className='px-over px-power-overlay';
      overlay.innerHTML='<div class="px-power-panel"><button type="button" class="px-pill" data-px="lock">' + icon('power') + 'Power off</button><button type="button" class="px-pill" data-px="restart">' + mark.rotate + 'Restart</button><button type="button" class="px-pill" data-px="shade-close">Cancel</button></div>';
      hideStage();
      updateStatus();
    }
    const settingPages = {
      network:['Network & internet','Mobile, Wi-Fi, hotspot', '#4667b4',icon('wifi')],
      connected:['Connected devices','Bluetooth, pairing', '#276c59',mark.bluetooth],
      apps:['Apps','Recent apps, default apps', '#a14d32',mark.lens],
      notifications:['Notifications','App notifications, notification history', '#936015',mark.bell],
      battery:['Battery','84% · About 14 hr left', '#34734b',icon('battery')],
      storage:['Storage','28% used · 92 GB free', '#4265a8',selectIcon('files')],
      sound:['Sound & vibration','Volume, ringtone, Do Not Disturb', '#8555a0',mark.volume],
      display:['Display & touch','Dark theme, display size, brightness', '#a15c25',mark.sun],
      wallpaper:['Wallpaper & style','Home and lock screens', '#3b6e8e',selectIcon('photos')],
      accessibility:['Accessibility','Display size, TalkBack, magnification', '#4c658d',glyph('<circle cx="13" cy="5" r="2"/><path d="M4 10h18m-9 0v6m0-1-4 8m4-8 4 8"/>')],
      security:['Security & privacy','App security, device lock', '#397060',icon('lock')],
      location:['Location','App access to location', '#87558c',selectIcon('maps')],
      system:['System','Languages, gestures, date & time', '#46698d',mark.gear],
      about:['About phone','Pixel practice device', '#49645e',icon('phone')]
    };
    function settingsRow(id) {
      const [title,desc,color,badge] = settingPages[id];
      return '<button type="button" class="px-settings-row" data-settings="' + id + '"><i class="px-setting-icon" style="--px-icon-color:' + color + '">' + badge + '</i><span>' + title + '<small>' + desc + '</small></span></button>';
    }
    function pageContent(id) {
      switch (id) {
        case 'network': return switchBtn('wifi','Internet',options.wifi?'Home Wi-Fi · Connected':'Wi-Fi is off') + switchBtn('mobile','SIMs','Practice Mobile · eSIM') + switchBtn('airplane','Airplane mode') + info('Hotspot & tethering','No hotspot active') + info('Data Saver','Off');
        case 'connected': {
          const id=finalPractice().id, practice=['pair-practice-headphones','route-practice-media'].includes(id);
          if(!practice)return switchBtn('bluetooth','Bluetooth',options.bluetooth?'On':'Off') + info('Saved devices','SAGE Headphones') + info('Connection preferences','Quick Share, Bluetooth, Cast');
          return switchBtn('bluetooth','Bluetooth',options.bluetooth?'On':'Off')+
            (id==='pair-practice-headphones'?practiceSettingsRow('bt-pair-practice','Pair new device'):'')+
            '<div class="px-settings-label">Saved devices</div>'+([...deviceTest.paired].map(d=>launcherButton('bt-review',d+(options.bluetooth?' · Connected':' · Saved'),'data-device-name="'+h(d)+'"')).join('')||info('No paired practice devices','Only your sample devices appear here.'));
        }
        case 'bt-pair-practice': {
          const title=trainingDevice();
          const nearby=options.bluetooth&&deviceTest.armed
            ? [title,'Desk Speaker'].map(d=>launcherButton('bt-pair-device',d,'data-device-name="'+h(d)+'"')).join('')
            : info('No discoverable devices',options.bluetooth?'Set the sample headphones to pairing mode.':'Turn Bluetooth on in Connected devices first.');
          return launcherButton('bt-arm','Put sample headphones in pairing mode')+
            '<p class="px-settings-label">'+(deviceTest.armed?'Pairing indicator flashing':'Pairing indicator off')+'</p>'+nearby;
        }
        case 'media-practice': {
          return info('Media output',deviceTest.output==='speaker'?'This phone':trainingDevice())+
             info('Sample audio',deviceTest.playing?'Playing locally in practice':'Paused')+
             launcherButton('media-test-play',deviceTest.playing?'Pause practice audio':'Play practice audio')+
             launcherButton('media-to-speaker','This phone','aria-pressed="'+(deviceTest.output==='speaker')+'"')+
             launcherButton('media-to-headphones',trainingDevice(),'aria-pressed="'+(deviceTest.output==='headphones')+'"');
        }
        case 'apps': return '<div class="px-settings-label">Recently opened</div>' + (recent.filter(({id})=>id!=='settings').slice(0,4).map(({id})=> '<button class="px-settings-row" type="button" data-app="' + id + '"><i class="px-setting-icon">' + selectIcon(id) + '</i><span>' + h(name(id)) + '</span></button>').join('') || info('No recent apps','Open an app to see it here')) + info('Default apps','Phone, SMS, browser');
        case 'notifications': return switchBtn('dnd','Do Not Disturb') + (finalPractice().id==='quiet-practice-game'?practiceSettingsRow('app-notify-practice','App notifications'):info('App notifications','Messages, Gmail, Calendar')) + info('Notification history','None');
        case 'app-notify-practice': return practiceSettingsRow('game-notify-practice',gameName())+practiceSettingsRow('messages-notify-practice','Messages')+
          launcherButton('notification-trial','Send a practice alert to both apps');
        case 'game-notify-practice': case 'messages-notify-practice': {
          const game=id==='game-notify-practice', target=game?'game':'messages';
          return info(game?gameName():'Messages','Only this app is affected')+
           launcherButton('app-notify-toggle','Allow notifications '+(deviceTest[target]?'on':'off'),'data-device-app="'+target+'" aria-pressed="'+deviceTest[target]+'"');
        }
        case 'battery': return '<div class="px-settings-feature">84%<small>About 14 hr left</small></div>' + switchBtn('batterySaver','Battery Saver',options.batterySaver?'On':'Off') + info('Battery usage','Practice phone estimate') + info('Charging optimization','On');
        case 'storage': return '<div class="px-settings-feature">36 GB<small>Used of 128 GB</small></div>' + '<button type="button" class="px-settings-row" data-settings="storage-apps"><span>Apps<small>14 GB</small></span><span>›</span></button><button type="button" class="px-settings-row" data-settings="storage-images"><span>Images<small>6 GB</small></span><span>›</span></button>' + info('System','16 GB');
        case 'storage-apps': return info('Chrome','1.2 GB') + info('Google Photos','2.1 GB') + info('Other apps','10.7 GB');
        case 'storage-images': return info('Camera','4 GB') + info('Other images','2 GB');
        case 'sound': return '<div class="px-settings-padded">' + range('volume','Media volume',0,100) + range('ring','Ring volume',0,100) + '</div>' + switchBtn('vibration','Vibration & haptics') + switchBtn('dnd','Do Not Disturb') + info('Phone ringtone','Your New Adventure') + info('Default notification sound','Popcorn') +
          (finalPractice().id==='route-practice-media'?practiceSettingsRow('media-practice','Media output'):'') +
          (finalPractice().id==='restore-practice-ringing'?launcherButton('ring-mode','Silent mode '+(deviceTest.silent?'on':'off'),'aria-pressed="'+deviceTest.silent+'"')+
            launcherButton('ring-trial','Test a practice incoming call')+(deviceTest.ringResult?'<p class="px-settings-label" role="status">'+h(deviceTest.ringResult)+'</p>':''):'');
        case 'motion-practice': return switchBtn('reduceMotion','Remove animations',options.reduceMotion?'Practice animations off':'Practice animations on');
        case 'zoom-practice': {
          const preview=zoomPreview??options.displayZoom;
          return '<div class="px-font-sample px-zoom-preview '+(preview?'px-zoom-preview-large':'')+'"><strong>Read this practice preview</strong><p>Messages · Calendar · Settings</p></div>'+
            launcherButton('zoom-preview-default','Preview Default size','aria-pressed="'+!preview+'"')+
            launcherButton('zoom-preview-large','Preview Larger display size','aria-pressed="'+!!preview+'"')+
            launcherButton('zoom-preview-apply','Apply display size',zoomPreview===null?'disabled':'');
        }
        case 'access-menu-practice': return switchBtn('accessMenu','Accessibility Menu shortcut',options.accessMenu?'Floating shortcut on':'Floating shortcut off');
        case 'display': return '<div class="px-settings-padded">' + range('brightness','Brightness',5,100) + '</div>' + switchBtn('dark','Dark theme') + switchBtn('night','Night Light') + switchBtn('rotate','Auto-rotate screen') + displaySize() + (systemLesson()==='compare-practice-display-zoom'?practiceSettingsRow('zoom-practice','Display size preview'):'') + info('Screen timeout','1 minute');
        case 'wallpaper': return '<div class="px-settings-wall-sample"></div>' + info('Home screen','Sage · Mineral blue') + info('Lock screen','Sage · Mineral blue') + switchBtn('dark','Dark theme');
        case 'accessibility': return (finalPractice().id==='read-practice-magnified-label'?launcherButton('access-magnifier','Practice Magnifier'):'')+
          (finalPractice().id==='use-practice-talkback-gesture'?launcherButton('access-talk','TalkBack practice'):'')+
          (finalPractice().id==='read-practice-video-captions'?launcherButton('access-captions','Caption practice'):'')+displaySize() + info('TalkBack','Screen reader for your phone') + info('Magnification','Quickly zoom in on your screen') +
          (systemLesson()==='compare-practice-motion'?practiceSettingsRow('motion-practice','Color and motion'):info('Color and motion','Color correction, remove animations'))+
          (systemLesson()==='use-accessibility-menu-home'?practiceSettingsRow('access-menu-practice','Accessibility Menu'):'')+
          (systemLesson()==='compare-practice-display-zoom'?practiceSettingsRow('zoom-practice','Display size preview'):'');
        case 'security': return info('App security','No problems found') + info('Device lock','Swipe') + (window.SageAndroidPrivacy?.renderSettings(id,permissions)||'');
        case 'permission-manager': case 'permission-microphone': case 'permission-location': return window.SageAndroidPrivacy?.renderSettings(id,permissions)||'';
        case 'location': return switchBtn('location','Use location','Practice setting only; your location is not accessed') + info('App location permissions','Maps, Weather');
        case 'system': return switchBtn('gestures','Gesture navigation',options.gestures?'Swipe controls':'3-button navigation') + info('Languages','English (United States)') + info('Keyboard','Gboard') + info('Date & time','Set time automatically');
        case 'about': return info('Device name','SAGE Pixel') + info('Model','Pixel-style Android simulator') + info('SIM status','Practice Mobile · eSIM') + info('Android version','Pixel-style practice; your device may look different');
        default: return Object.keys(settingPages).map(settingsRow).join('');
      }
    }
    function practiceSettingsRow(id,label){return '<button type="button" class="px-settings-row" data-settings="'+id+'"><span>'+h(label)+'</span><span aria-hidden="true">›</span></button>';}
    function displaySize() {
      return '<button type="button" class="px-settings-row" data-settings="display-size"><span>Display size and text<small>Change font size</small></span><span aria-hidden="true">›</span></button>';
    }
    function setupSettings(host,ctx) {
      ctx.onBack(()=>{ if(!settingsPage)return false; const previous=settingsPage; const practiceParent={'motion-practice':'accessibility','access-menu-practice':'accessibility','zoom-practice':'display','bt-pair-practice':'connected','media-practice':'sound','app-notify-practice':'notifications','game-notify-practice':'app-notify-practice','messages-notify-practice':'app-notify-practice'};zoomPreview=null;settingsPage = practiceParent[settingsPage] || window.SageAndroidPrivacy?.parent(settingsPage) || (settingsPage.startsWith('storage-') ? 'storage' : settingsPage==='display-size' ? 'display' : ''); paintSettings(host); emit('settings-back',{page:previous}); return true; });
      settingsPage = ctx.params?.page && settingPages[ctx.params.page] ? ctx.params.page : '';
      paintSettings(host);
    }
    function paintSettings(host = running) {
      if (!host?.isConnected || active?.id !== 'settings') return;
      const practiceTitles={'motion-practice':'Color and motion','zoom-practice':'Display size preview','access-menu-practice':'Accessibility Menu','bt-pair-practice':'Pair new device','media-practice':'Media output','app-notify-practice':'App notifications','game-notify-practice':gameName(),'messages-notify-practice':'Messages'};
      const title = practiceTitles[settingsPage] || window.SageAndroidPrivacy?.settingTitles[settingsPage] || (settingsPage==='display-size' ? 'Display size and text' : (settingsPage==='storage-apps'?'Apps':settingsPage==='storage-images'?'Images':settingPages[settingsPage]?.[0])) || 'Settings';
      host.innerHTML = '<div class="px-settings"><header class="px-settings-head">' + (settingsPage?smallButton('back','Back',icon('back')):'') + '<h2>' + h(title) + '</h2></header>' +
        (settingsPage==='display-size' ? '<div class="px-font-sample"><strong>This is sample text</strong><p>Change the size to see how it looks.</p></div>' + switchBtn('large','Large font',options.large?'Large':'Default') +
          (systemLesson()==='compare-practice-bold'?switchBtn('bold','Bold text',options.bold?'On':'Off'):'') : '') +
        (!settingsPage?'<label class="px-settings-search">' + icon('search') + '<input type="search" placeholder="Search settings" aria-label="Search settings"></label>':'') +
        '<div class="px-settings-list">' + (settingsPage==='display-size' ? '' : pageContent(settingsPage)) + '</div></div>';
      const searchInput = host.querySelector('input[type="search"]');
      searchInput?.addEventListener('input',()=>{
        const query = searchInput.value.trim().toLowerCase();
        const match = Object.keys(settingPages).filter(id => settingPages[id].slice(0,2).join(' ').toLowerCase().includes(query));
        host.querySelector('.px-settings-list').innerHTML = match.map(settingsRow).join('') || '<p class="px-no-results">No matching settings</p>';
      });
    }
    apps.settings = {name:'Settings',render:setupSettings};
    for(const [id,label,scene] of [['practice-magnifier','Practice Magnifier','magnifier'],['practice-talkback','TalkBack practice','talk'],['practice-captions','Caption practice','captions']])
      apps[id]={name:label,render:(host,ctx)=>window.SageAndroidAccessibleScenes?.[scene](host,ctx)};
    function reset({lesson=false}={}) {
      for (const key of Object.keys(states)) delete states[key];
      appExit?.();appExit=null;zoomPreview=null;
      recent.length=0; navStack.length=0; notifyCleared=false; running=null; active=null; snapshots.clear();launcher=defaultHome();homeDrag=null;
      const remembered = {large:lesson?false:options.large,gestures:options.gestures};
      Object.assign(options, defaultOptions, remembered);
      deviceTest.player?.pause?.();deviceTest=freshDevice();
      const current=finalPractice();
      if(current.id==='pair-practice-headphones')options.bluetooth=false;
      if(current.id==='route-practice-media'){deviceTest.paired.add(trainingDevice());deviceTest.output='headphones';}
      if(current.id==='restore-practice-ringing'){
        deviceTest.silent=!current.independent;options.dnd=!!current.independent;options.ring=current.independent?12:60;
      }
      if(dndTimer!==null)window.clearTimeout(dndTimer);
      dndTimer=null;dndMinutes=0;dndChoosing=false;
      permissions?.reset();workspace?.reset();
      live.textContent = '';
      home(false);
    }
    root.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button || !root.contains(button)) return;
      if (button.matches('.px-hardware') || button.hasAttribute('data-px') || button.hasAttribute('data-app') || button.hasAttribute('data-reopen') || button.hasAttribute('data-dismiss') || button.hasAttribute('data-option') || button.hasAttribute('data-settings')) {
        if (performance.now() < suppressClick && e.detail !== 0) { e.preventDefault(); return; }
        const {app,reopen,dismiss,option,settings,px} = button.dataset;
        if (button.classList.contains('px-power')) { screen === 'locked' ? goHome() : lock(); return; }
        if (button.matches('.px-volume-up,.px-volume-down')) {
          options.volume=Math.min(100,Math.max(0,options.volume+(button.classList.contains('px-volume-up')?10:-10))); showVolume(); return;
        }
        if (app) { open(app); return; }
        if (reopen) { const entry = recent.find(item=>item.id === reopen); if (entry) {open(entry.id,entry.params);emit('recent-reopen',{id:entry.id});} return; }
        if (dismiss) { dismissRecent(dismiss); return; }
        if (option) {
          if(option==='dnd'&&panel==='quick'&&finalPractice().id==='do-not-disturb'){
            if(options.dnd){stopDnd(true);root.querySelector('[data-option=dnd]')?.focus();return;}
            dndChoosing=true;showShade(true,false);root.querySelector('[data-px=dnd-60]')?.focus();return;
          }
          toggle(option);
          if (panel==='volume') showVolume();
          else if (panel==='shade' || panel==='quick') showShade(panel==='quick',false);
          else if (active?.id==='settings') paintSettings();
          root.querySelector('[data-option="' + option + '"]')?.focus({preventScroll:true});
          return;
        }
        if (settings && active?.id==='settings') {
          settingsPage = settings; paintSettings(); emit('settings-page',{page:settings});
          const reviewed=window.SageAndroidPrivacy?.settingsEvent(settings,permissions);
          if(reviewed)emit(reviewed.type,reviewed);
          if(settings==='display-size') emit('display-settings-open',{});
          if(settings.startsWith('storage-'))emit('storage-category',{id:settings.slice(8)});
          return;
        }
        switch(px) {
          case 'dnd-abort':
          case 'dnd-30':
          case 'dnd-60':
            if(panel!=='quick'||!dndChoosing||finalPractice().id!=='do-not-disturb')break;
            dndChoosing=false;
            if(px!=='dnd-abort'){
              dndMinutes=Number(px.slice(4));options.dnd=true;
              if(dndTimer!==null)window.clearTimeout(dndTimer);
              dndTimer=window.setTimeout(()=>stopDnd(false),dndMinutes*60000);
              emit('dnd-start',{minutes:dndMinutes});
            }
            showShade(true,false);root.querySelector('[data-option=dnd]')?.focus();break;
          case 'access-magnifier': if(finalPractice().id==='read-practice-magnified-label')open('practice-magnifier');break;
          case 'access-talk': if(finalPractice().id==='use-practice-talkback-gesture')open('practice-talkback');break;
          case 'access-captions': if(finalPractice().id==='read-practice-video-captions')open('practice-captions');break;
          case 'bt-arm':
            if(settingsPage==='bt-pair-practice'){
              if(!options.bluetooth){announce('Turn Bluetooth on first.');break;}
              deviceTest.armed=true;paintSettings();emit('practice-pairing-mode',{on:true});
            }break;
          case 'bt-pair-device':
            if(settingsPage==='bt-pair-practice'&&options.bluetooth&&deviceTest.armed&&[trainingDevice(),'Desk Speaker'].includes(button.dataset.deviceName)){
              const name=button.dataset.deviceName;deviceTest.paired.add(name);deviceTest.armed=false;
              settingsPage='connected';paintSettings();emit('practice-device-paired',{name,connected:true});
            }break;
          case 'bt-review':
            if(settingsPage==='connected'&&deviceTest.paired.has(button.dataset.deviceName)){
              emit('practice-device-reviewed',{name:button.dataset.deviceName,paired:true,connected:options.bluetooth,output:deviceTest.output});
              announce(button.dataset.deviceName+' remains paired.');
              if(finalPractice().id==='route-practice-media'&&deviceTest.output==='speaker'){deviceTest.player?.pause?.();deviceTest.playing=false;}
            }break;
          case 'media-test-play':
            if(settingsPage==='media-practice'){
              if(!deviceTest.player){deviceTest.player=document.createElement('audio');deviceTest.player.src=window.SageAndroidDeviceSamples.sound;deviceTest.player.volume=.18;deviceTest.player.loop=true;}
              if(deviceTest.playing){deviceTest.player.pause?.();deviceTest.playing=false;}
              else{deviceTest.playing=true;deviceTest.player.play?.().catch(()=>{deviceTest.playing=false;paintSettings();announce('Practice playback could not start.');});}
              paintSettings();emit('practice-media-playing',{playing:deviceTest.playing,output:deviceTest.output});
            }break;
          case 'media-to-speaker': case 'media-to-headphones':
            if(settingsPage==='media-practice'){
              deviceTest.output=px==='media-to-speaker'?'speaker':'headphones';paintSettings();
              emit('practice-media-output',{output:deviceTest.output,playing:deviceTest.playing,paired:deviceTest.paired.has(trainingDevice())});
            }break;
          case 'ring-mode':
            if(settingsPage==='sound'&&finalPractice().id==='restore-practice-ringing'){
              deviceTest.silent=!deviceTest.silent;paintSettings();emit('practice-silent-mode',{on:deviceTest.silent});
            }break;
          case 'ring-trial':
            if(settingsPage==='sound'&&finalPractice().id==='restore-practice-ringing'){
              const audible=!deviceTest.silent&&!options.dnd&&options.ring>0;
              deviceTest.ringResult=audible?'Practice call rings.':deviceTest.silent?'No ringtone: Silent mode is on.':options.dnd?'No ringtone: Do Not Disturb is on.':'No ringtone: Ring volume is zero.';
              if(audible){
                const audio=document.createElement('audio');audio.src=window.SageAndroidDeviceSamples.sound;audio.volume=Math.min(.2,options.ring/100);
                audio.play?.().catch(()=>{});
              }
              paintSettings();announce(deviceTest.ringResult);
              emit('practice-ring-tested',{audible,silent:deviceTest.silent,dnd:options.dnd,ring:options.ring});
            }break;
          case 'app-notify-toggle': {
            const which=button.dataset.deviceApp;
            if(finalPractice().id!=='quiet-practice-game'||!['game','messages'].includes(which))break;
            deviceTest[which]=!deviceTest[which];paintSettings();
            emit('practice-app-alert-setting',{kind:which,on:deviceTest[which],othersUnchanged:deviceTest.messages});break;
          }
          case 'notification-trial':
            if(settingsPage==='app-notify-practice'){
              deviceTest.trialAlerts=[...(deviceTest.game?[gameName()]:[]),...(deviceTest.messages?['Messages']:[])];
              notifyCleared=false;showShade(false);
            }break;
          case 'zoom-preview-default': case 'zoom-preview-large':
            if(settingsPage==='zoom-practice'&&active?.id==='settings'){
              zoomPreview=px==='zoom-preview-large';paintSettings();
              emit('practice-display-preview',{large:zoomPreview,applied:false});
              root.querySelector('[data-px="'+px+'"]')?.focus({preventScroll:true});
            }break;
          case 'zoom-preview-apply':
            if(settingsPage==='zoom-practice'&&active?.id==='settings'&&zoomPreview!==null){
              options.displayZoom=zoomPreview;zoomPreview=null;
              updateStatus();paintSettings();emit('practice-display-applied',{large:options.displayZoom});
            }break;
          case 'access-shortcut':
            if(!options.accessMenu||systemLesson()!=='use-accessibility-menu-home')break;
            panel='access-menu';overlay.className='px-over';overlay.innerHTML='<section class="px-home-sheet px-a11y-menu" role="dialog" aria-label="Accessibility Menu">'+
              launcherButton('access-home','Home from Accessibility Menu')+launcherButton('access-back','Close Accessibility Menu')+'</section>';
            hideStage();updateStatus();overlay.querySelector('button')?.focus();emit('practice-access-menu',{open:true,from:active?.id||screen});break;
          case 'access-back': dismissOverlay();quickAccess.querySelector('button')?.focus();break;
          case 'access-home': if(panel==='access-menu'){goHome();emit('practice-access-home',{source:'accessibility-menu'});}break;
          case 'home-page-next': shiftHome(1);break;
          case 'home-page-prev': shiftHome(0);break;
          case 'home-edit':
            if(homeExercise()&&screen==='home'){launcher.editing=true;paintHomeExercise('[data-home-slot]');emit('home-edit-mode',{on:true});}
            break;
          case 'home-edit-done':
            launcher.editing=false;launcher.selected=null;launcher.panel='';paintHomeExercise('[data-px="home-edit"]');emit('home-edit-mode',{on:false});
            break;
          case 'home-slot': {
            if(!launcher.editing||launcher.panel)break;
            const index=Number(button.dataset.homeSlot), selected=launcher.selected;
            if(selected!=null&&selected!==index&&dropHomeIcon(selected,index))break;
            const id=launcher.pages[launcher.page][index];
            launcher.selected=id&&id!=='practice-folder'&&selected!==index?index:null;
            paintHomeExercise('[data-home-slot="'+index+'"]');break;
          }
          case 'home-folder-save': {
            if(launcher.panel!=='folder-name'||!launcher.folder)break;
            const input=stage.querySelector('input'), name=input?.value?.trim();
            if(!name){input?.setAttribute('aria-invalid','true');input?.focus();announce('Enter a folder name.');break;}
            launcher.folder.name=name;launcher.panel='';paintHomeExercise('[data-px="home-edit-done"]');
            emit('home-folder-saved',{name,apps:launcher.folder.apps.slice().sort().join(',')});break;
          }
          case 'home-folder-open':
            if(!launcher.folder||launcher.editing)break;
            launcher.panel='folder-open';paintHomeExercise('[data-px="home-folder-close"]');
            emit('home-folder-opened',{name:launcher.folder.name,apps:launcher.folder.apps.slice().sort().join(',')});break;
          case 'home-folder-close': launcher.panel='';paintHomeExercise('[data-px="home-folder-open"]');break;
          case 'home-folder-remove': {
            if(!launcher.folder||launcher.panel!=='folder-open')break;
            const {page,from,to,apps}=launcher.folder;
            const slots=launcher.pages[page];slots[to]=apps[0];slots[from]=apps[1];launcher.folder=null;launcher.panel='';
            paintHomeExercise('[data-px="home-edit"]');announce('Folder removed. Both apps remain on Home.');break;
          }
          case 'home-widgets': if(launcher.editing){launcher.panel='widgets';paintHomeExercise('[data-home-kind]');}break;
          case 'home-widget-cancel': if(launcher.editing){launcher.panel='';paintHomeExercise('[data-px="home-widgets"]');}break;
          case 'home-widget-add':
            if(launcher.panel==='widgets'&&['small-upcoming','medium-upcoming','month'].includes(button.dataset.homeKind)){
              launcher.widget={kind:button.dataset.homeKind,page:launcher.page};launcher.panel='';
              paintHomeExercise('[data-px="home-edit-done"]');emit('home-widget-added',{kind:launcher.widget.kind,page:launcher.page+1});
            }break;
          case 'home-widget-remove': if(launcher.editing){launcher.widget=null;paintHomeExercise('[data-px="home-widgets"]');}break;
          case 'home-widget-review':
            if(launcher.widget&&!launcher.editing){
              const content=widgetEvents();
              emit('home-widget-visible',{kind:launcher.widget.kind,hasCalendarEvents:launcher.widget.kind!=='month'&&content.length>0});
              open('calendar');
            }break;
          case 'home': case 'unlock': goHome(); break;
          case 'back': back(); break;
          case 'recents': showRecents(); break;
          case 'screenshot': {
            if(screen!=='recents'||recent[0]?.id!=='chrome'||window.SageAndroidMediaPractice?.()?.id!=='take-practice-screenshot')break;
            const browser=snapshots.get('chrome')?.querySelector('[data-practice-page]');
            const screenshot=window.SageAndroidPracticeScreenshot?.({page:browser?.dataset.practicePage,title:browser?.dataset.practiceTitle,text:browser?.querySelector('.ag-web')?.textContent});
            if(screenshot){emit('practice-screenshot-saved',{page:browser.dataset.practicePage,photo:screenshot.name});announce('Screenshot saved to practice Photos.');}
            else announce('Open a practice article before taking the screenshot.');
            break;
          }
          case 'clear-recent': recent.length=0; snapshots.clear(); showRecents(); break;
          case 'drawer': drawer(); break;
          case 'search': drawer(true); break;
          case 'shade': showShade(panel==='shade'); break;
          case 'quick': showShade(true); break;
          case 'shade-close': dismissOverlay(); break;
          case 'notifications-clear': notifyCleared=true; showShade(false,false); break;
          case 'settings': open('settings'); break;
          case 'sound': open('settings',{page:'sound'}); break;
          case 'power-menu': showPower(); break;
          case 'lock': lock(); break;
          case 'restart': reset(); lock(); break;
        }
      }
    }, true);
    root.addEventListener('input',e=>{
      const elt = e.target;
      if (!elt.dataset.range) return;
      options[elt.dataset.range] = +elt.value;
      updateStatus();
      emit('range-set',{key:elt.dataset.range,value:+elt.value});
      if (elt.dataset.range==='volume' && panel==='volume') {
        clearTimeout(volumeTimer);
        volumeTimer=setTimeout(()=>{if(panel==='volume')dismissOverlay();},3900);
      }
    });
    let powerTimer;
    root.querySelector('.px-power').addEventListener('pointerdown',()=>{
      powerTimer=setTimeout(()=>{showPower(); suppressClick=performance.now()+450;},650);
    });
    for (const evt of ['pointerup','pointercancel','pointerleave']) root.querySelector('.px-power').addEventListener(evt,()=>clearTimeout(powerTimer));
    root.addEventListener('keydown',e=>{
      if(e.key==='Enter'&&launcher.panel==='folder-name'&&e.target===stage.querySelector('input')){e.preventDefault();stage.querySelector('[data-px="home-folder-save"]')?.click();return;}
      if (e.key==='Escape') { e.preventDefault(); back(); }
      if (e.altKey && e.key==='Home') { e.preventDefault(); goHome(); }
    });
    function cleanGesture() {
      stage.style.removeProperty('--px-drag'); overlay.style.removeProperty('--px-drag');
      stage.classList.remove('px-follow'); overlay.classList.remove('px-follow');
      if (gesture?.holdTimer) clearTimeout(gesture.holdTimer);
      gesture=null;
    }
    display.addEventListener('pointerdown',e=>{
      const slot=e.target.closest('[data-home-slot]');
      if(screen==='home'&&homeExercise()&&launcher.editing&&slot){
        homeDrag={id:e.pointerId,from:Number(slot.dataset.homeSlot),x:e.clientX,y:e.clientY};return;
      }
      if (!e.isPrimary || e.button!==0 || e.target.closest('input,textarea,[contenteditable]')) return;
      const r=display.getBoundingClientRect(), x=e.clientX-r.left,y=e.clientY-r.top;
      let zone='';
      if (y>=r.height-26 || e.target.closest('.px-gesture')) zone=options.gestures?'bottom':'';
      else if (y<40 || e.target.closest('.px-status,.px-qs-header')) zone='top';
      else if (x<17 || x>r.width-17) zone=options.gestures?'edge':'';
      else if (screen==='recents' && e.target.closest('.px-recent-preview')) zone='recent-card';
      else if (['home','locked'].includes(screen) || panel==='shade' || panel==='quick') zone='body';
      if (!zone) return;
      gesture={id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now(),zone,side:x<r.width/2?1:-1,held:false,card:e.target.closest('.px-recent-preview')};
    });
    display.addEventListener('pointermove', e=>{
      const g=gesture; if(!g || e.pointerId!==g.id)return;
      const dx=e.clientX-g.x,dy=e.clientY-g.y;
      if (g.zone === 'recent-card' && Math.abs(dx) > Math.abs(dy)) return;
      if (Math.abs(dx)+Math.abs(dy)>12 && !g.capture) {
        g.capture=true;
        try{ display.setPointerCapture(e.pointerId); }catch{}
      }
      if (g.zone==='bottom' && dy<-8) {
        stage.classList.add('px-follow');
        stage.style.setProperty('--px-drag',Math.max(-40,dy/4)+'px');
        if (dy<-42 && !g.holdTimer) g.holdTimer=setTimeout(()=>{if(gesture===g) {g.held=true;stage.style.setProperty('--px-drag','-32px');}},320);
      } else if (g.zone==='body' && (panel==='shade'||panel==='quick') && dy<0) {
        overlay.classList.add('px-follow'); overlay.style.setProperty('--px-drag',Math.max(-32,dy/4)+'px');
      }
    });
    display.addEventListener('pointerup',e=>{
      if(homeDrag?.id===e.pointerId){
        const drag=homeDrag;homeDrag=null;
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>18){
          const to=document.elementFromPoint?.(e.clientX,e.clientY)?.closest('[data-home-slot]');
          if(to&&dropHomeIcon(drag.from,Number(to.dataset.homeSlot))){suppressClick=performance.now()+320;return;}
        }
      }
      const g=gesture; if(!g || e.pointerId!==g.id)return;
      const dx=e.clientX-g.x, dy=e.clientY-g.y;
      cleanGesture();
      const vert=Math.abs(dy)>Math.abs(dx)*1.12, horiz=Math.abs(dx)>Math.abs(dy)*1.18;
      function act(fn) { suppressClick=performance.now()+320; fn(); }
      if (g.zone==='bottom' && vert && dy<-38) {
        act(()=>{
          if(screen==='locked'||panel)goHome();
          else if(g.held)showRecents();
          else if(screen==='home')drawer();
          else goHome();
        }); return;
      }
      if (g.zone==='bottom' && horiz && dx>45 && screen==='app' && recent.length>1) {
        act(()=>{const entry=recent[1];open(entry.id,entry.params,false);emit('recent-reopen',{id:entry.id});}); return;
      }
      if (g.zone==='recent-card' && vert && dy<-45 && g.card) { act(()=>dismissRecent(g.card.dataset.reopen)); return; }
      if (g.zone==='edge' && horiz && dx*g.side>46) { act(back); return; }
      if ((g.zone==='top' || panel==='shade') && vert && dy>38) { act(()=>showShade(panel==='shade'||panel==='quick')); return; }
      if ((panel==='shade'||panel==='quick') && vert && dy<-38) { act(back); return; }
      if(g.zone==='body'&&horiz&&Math.abs(dx)>48&&screen==='home'&&homeExercise()&&!launcher.editing){
        act(()=>shiftHome(dx<0?1:0));return;
      }
      if (g.zone==='body' && vert && dy<-43) {
        if(screen==='home'&&!panel)act(()=>drawer());
        else if(screen==='locked')act(goHome);
      }
    });
    display.addEventListener('pointercancel',()=>{homeDrag=null;cleanGesture();});
    window.setInterval(()=>{if(root.isConnected)statusTime.textContent=clockTime();},20000);
    reset();
    return root.sageAndroid = {home:goHome,open,reset,back:nativeBack};
  }
  window.SageAndroidPhone = {mount};
})();
