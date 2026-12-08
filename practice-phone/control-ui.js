/* Dedicated, simulator-only Control Center. State and behavior are owned by phone.js. */
(() => {
  'use strict';
  const glyph = {
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    heart: '<path d="M20.8 5.8a4.7 4.7 0 0 0-6.7 0L12 7.9l-2.1-2.1a4.7 4.7 0 0 0-6.7 6.7l2.1 2.1L12 21l6.7-6.4 2.1-2.1a4.7 4.7 0 0 0 0-6.7Z"/>',
    note: '<path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6.4" cy="18.5" rx="2.6" ry="1.8" fill="currentColor"/><ellipse cx="17.4" cy="16.5" rx="2.6" ry="1.8" fill="currentColor"/>',
    radios: '<path d="M5 5a10 10 0 0 0 0 14m3-11a5.7 5.7 0 0 0 0 8m11-11a10 10 0 0 1 0 14m-3-11a5.7 5.7 0 0 1 0 8"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
    plane: '<path fill="currentColor" stroke="none" d="M12 1.8c1 0 1.6.9 1.6 2v5l8 5v2l-8-2.1v4.2l2.4 1.5v1.7L12 20l-4 1.1v-1.7l2.4-1.5v-4.2l-8 2.1v-2l8-5v-5c0-1.1.6-2 1.6-2Z"/>',
    wifi: '<path d="M3 8a14 14 0 0 1 18 0M6.3 11.6a8.7 8.7 0 0 1 11.4 0m-8.1 3.5a3.6 3.6 0 0 1 4.8 0"/><circle cx="12" cy="18.5" r="1.3" fill="currentColor" stroke="none"/>',
    bluetooth: '<path d="M7 6.8 17.1 16.7 12 21V3l5.1 4.3L7 17.2"/>',
    cellular: '<path d="M5 18v2m4-6v6m4-10v10m4-15v15" stroke-width="2.8"/>',
    airdrop: '<path d="M4.7 17.3a9 9 0 1 1 14.6 0M7.2 15.9a6.1 6.1 0 1 1 9.6 0m-7.3-1.7a3.3 3.3 0 1 1 5 0M9 20l3-4 3 4Z"/>',
    more: '<circle cx="8" cy="8" r="1.3" fill="currentColor"/><circle cx="16" cy="8" r="1.3" fill="currentColor"/><circle cx="8" cy="16" r="1.3" fill="currentColor"/><circle cx="16" cy="16" r="1.3" fill="currentColor"/>',
    play: '<path d="M8 4.5c-.6-.3-1.3.1-1.3.8v13.4c0 .7.7 1.1 1.3.8l11-6.7c.6-.4.6-1.2 0-1.6Z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8.5 5v14m7-14v14" stroke-width="4"/>',
    previous: '<path d="M6 5v14"/><path d="m18 5-11 7 11 7Z" fill="currentColor" stroke="none"/>',
    next: '<path d="M18 5v14"/><path d="m6 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',
    sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.5v2.2m0 14.6v2.2M2.5 12h2.2m14.6 0h2.2M5.3 5.3l1.6 1.6m10.2 10.2 1.6 1.6m0-13.4-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
    volume: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" stroke="none"/><path d="M15 8a6 6 0 0 1 0 8m2.8-11a10 10 0 0 1 0 14"/>',
    silent: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" stroke="none"/><path d="m16 10 5 5m0-5-5 5"/>',
    rotation: '<path d="M20.8 10.2A9 9 0 1 1 17 4.5l2.8 2.8M19.8 3v4.3h-4.3"/><rect x="9" y="11" width="6" height="5.4" rx="1" fill="currentColor" stroke="none"/><path d="M10.3 11v-1.2a1.7 1.7 0 0 1 3.4 0V11"/>',
    mirror: '<rect x="3" y="5" width="13" height="9" rx="1.9"/><path d="M9 14v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-3"/>',
    moon: '<path d="M20.6 15.6A8.7 8.7 0 0 1 8.4 3.3a9.5 9.5 0 1 0 12.2 12.3Z" fill="currentColor" stroke="none"/>',
    torch: '<path d="M8 3h8a1 1 0 0 1 1 1v3l-2.3 3.2v8.6a1.2 1.2 0 0 1-1.2 1.2h-3a1.2 1.2 0 0 1-1.2-1.2v-8.6L7 7V4a1 1 0 0 1 1-1Z"/><path d="M7 6h10"/><circle cx="12" cy="12.2" r=".8" fill="currentColor" stroke="none"/>',
    timer: '<circle cx="12" cy="13.5" r="7.4"/><path d="M10 3h4m-2 0v3m5.4 2.2 1.8-1.8M12 9.5v4.2l2.4 1.6"/>',
    route: '<path d="M7.5 11a6.4 6.4 0 0 1 9 0M4 7.5a11.2 11.2 0 0 1 16 0m-10 7.1a2.8 2.8 0 0 1 4 0m-5 5.3 3-3 3 3Z"/>',
  };
  const svg = name => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (glyph[name] || '') + '</svg>';
  const esc = x => String(x).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const onByDefault = x => x !== false;
  const bounded = (x,min,max,fallback) => Number.isFinite(Number(x)) && x !== null && x !== '' && x !== undefined ? Math.max(min, Math.min(max, Number(x))) : fallback;
  const tracks = ['Glass Garden', 'A Quiet Morning', 'Window Light'];
  const button = (action,label,icon,style,pressed,custom='',value='') => '<button type="button" class="cc-btn '+style+'" data-a="'+action+'"'+(value?' data-v="'+esc(value)+'"':'')+' aria-label="'+esc(label)+'"'+(pressed===undefined?'':' aria-pressed="'+!!pressed+'"')+'>'+svg(icon)+custom+'</button>';
  const page = (current, id, label, icon, klass) => button('controlPage',label,icon,klass,current===id, '', id);
  const toggle = (action,label,icon,color,on, className='') => button(action,label,icon,'cc-toggle cc-'+color+' '+className,on);
  const play = state => button('controlPlay',state.playing?'Pause practice audio':'Play practice audio',state.playing?'pause':'play','cc-play');
  function range(id,label,name,min,max,raw,fallback) {
    const n=bounded(raw,min,max,fallback);
    return '<div class="cc-range cc-tile" data-cc-range style="--cc-fill:'+(100*(n-min)/(max-min))+'%"><span class="cc-range-ink" aria-hidden="true"></span><label for="'+id+'" class="cc-hidden">'+label+'</label><input id="'+id+'" aria-valuetext="'+n+' percent" type="range" min="'+min+'" max="'+max+'" value="'+n+'"><span class="cc-range-icon" aria-hidden="true"'+(id==='controlVolume'?' data-cc-volume-icon':'')+'>'+svg(id==='controlVolume'&&n===0?'silent':name)+'</span></div>';
  }
  function radioRow(action,label,icon,color,pressed,status,disabled=false) {
    return '<button type="button" class="cc-btn cc-radio-row" data-a="'+action+'" aria-label="'+label+': '+status+'" aria-pressed="'+!!pressed+'"'+(disabled?' disabled':'')+'><span class="cc-radio-badge cc-'+color+'">'+svg(icon)+'</span><span><strong>'+label+'</strong><small>'+status+'</small></span></button>';
  }
  function mediaTrack(state) {
    const track = Math.trunc(bounded(state.track,0,tracks.length-1,0));
    return state.trackTitle ? esc(state.trackTitle) : tracks[track];
  }
  function transport(state) {
    return '<div class="cc-transport">'+button('controlTrackPrev','Previous practice track','previous','cc-skip')+play(state)+button('controlTrackNext','Next practice track','next','cc-skip')+'</div>';
  }
  function render(state={}) {
    const current=['favorites','media','connectivity'].includes(state.controlPage)?state.controlPage:'favorites';
    const plane=!!state.plane, wifi=onByDefault(state.wifi), bluetooth=onByDefault(state.bluetooth), cellular=!plane&&onByDefault(state.cellular), airdrop=!!state.airdrop;
    const activeMedia=state.playing || Boolean(state.trackTitle) || Number(state.track)>0;
    let group;
    if(current==='connectivity') {
      group='<div class="cc-panel cc-tile" role="group" aria-label="Connectivity controls">'+
        radioRow('plane','Airplane Mode','plane','orange',plane,plane?'On':'Off')+
        radioRow('controlWiFi','Wi-Fi','wifi','blue',wifi,wifi?'Practice Wi-Fi':'Not connected')+
        radioRow('controlBluetooth','Bluetooth','bluetooth','blue',bluetooth,bluetooth?'On':'Not connected')+
        radioRow('controlCellular','Cellular Data','cellular','green',cellular,plane?'Unavailable in Airplane Mode':cellular?'On':'Off',plane)+
        radioRow('controlAirDrop','AirDrop','airdrop','blue',airdrop,airdrop?'Contacts Only':'Receiving Off')+'</div>';
    } else if(current==='media') {
      group='<div class="cc-panel cc-tile cc-media-full" role="group" aria-label="Audio controls"><div class="cc-album" aria-hidden="true">'+svg('note')+'</div><div class="cc-track" role="status">'+(activeMedia?mediaTrack(state):'Not Playing')+'</div><span class="cc-artist">'+(activeMedia?'Practice Audio':'Practice sample')+'</span>'+transport(state)+'</div>';
    } else {
      group='<div class="cc-grid" role="group" aria-label="Favorite controls">'+
        '<div class="cc-tile cc-radios" role="group" aria-label="Connectivity">'+toggle('plane','Airplane Mode','plane','orange',plane)+toggle('controlWiFi','Wi-Fi','wifi','blue',wifi)+toggle('controlBluetooth','Bluetooth','bluetooth','blue',bluetooth)+button('controlPage','Show connectivity controls','more','cc-radio-more',undefined,'','connectivity')+'</div>'+
        '<div class="cc-tile cc-media" role="group" aria-label="Audio"><div class="cc-media-top"><div class="cc-mini-album" aria-hidden="true">'+svg('note')+'</div>'+button('controlPage','Show audio controls','route','cc-route',undefined,'','media')+'</div><div class="cc-track" role="status">'+(activeMedia?mediaTrack(state):'Not Playing')+'</div>'+transport(state)+'</div>'+
        toggle('rotation','Portrait Orientation Lock','rotation','red',state.rotation,'cc-round cc-rotation')+
        toggle('controlMirror','Screen Mirroring','mirror','blue',state.mirror,'cc-round cc-mirror')+
        range('brightness','Brightness','sun',15,100,state.brightness,100)+range('controlVolume','Volume','volume',0,100,state.volume,65)+
        button('controlFocus','Focus','moon','cc-focus cc-violet',state.focus,'<span>'+(state.focus?'Do Not Disturb':'Focus')+'</span>')+
        toggle('torch','Flashlight','torch','blue',state.torch,'cc-round cc-torch')+
        button('controlTimer','Timer','timer','cc-round cc-orange cc-timer',state.timer,state.timer&&state.timerLabel?'<span>'+esc(state.timerLabel)+'</span>':'')+
        '</div>';
    }
    const name={favorites:'Favorites',connectivity:'Connectivity',media:'Now Playing'}[current];
    return '<div class="cc-shell">'+
      '<div class="cc-top"><div><h2>Control Center</h2><div class="cc-section-name">'+name+'</div></div>'+button('closeSystem','Close Control Center','close','cc-close')+'</div>'+
      '<div class="cc-stage">'+
      '<div class="cc-content">'+group+
      (state.torch?'<div class="cc-torch-note" role="status">Practice flashlight is on</div>':'')+'</div>'+
      '<nav class="cc-pages" aria-label="Control Center groups">'+page(current,'favorites','Favorites','heart','cc-page')+page(current,'media','Now Playing','note','cc-page')+page(current,'connectivity','Connectivity','radios','cc-page')+'</nav>'+
      '</div>'+
      '<div class="cc-footer"><p>Controls affect only this practice phone.</p><button type="button" class="cc-btn cc-home" data-a="closeSystem" aria-label="Swipe up or close Control Center"><span></span></button></div>'+
      '</div>';
  }
  function updateRange(input) {
    if (!input || typeof input.closest !== 'function') return;
    const parent=input.closest('[data-cc-range]');
    if (!parent) return;
    const n=Number(input.value), min=Number(input.min), max=Number(input.max);
    if (!Number.isFinite(n) || !(max>min)) return;
    parent.style.setProperty('--cc-fill',100*(n-min)/(max-min)+'%');
    input.setAttribute('aria-valuetext',n+' percent');
    const icon=parent.querySelector('[data-cc-volume-icon]');
    if (icon && icon.dataset.muted!==String(n===0)) {icon.innerHTML=svg(n===0?'silent':'volume');icon.dataset.muted=String(n===0);}
  }
  window.PracticeControl=Object.freeze({render,updateRange});
})();
