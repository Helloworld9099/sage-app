/* Practice Phone Weather; visual and interaction reference:
   Apple iPhone User Guide, iOS 26, “Check the weather” and “Check the weather in other locations”.
   All sample readings and artwork below are local and simulated. */
(() => {
'use strict';

const cities = {
  cupertino:{name:'Cupertino',region:'California, United States',time:'9:41 AM',hour:10,now:64,low:51,high:72,kind:'part',summary:'Partly cloudy conditions expected around 11 AM. Sunny skies this afternoon.',aq:28,uv:4,wind:9,humid:64,feel:64,sunset:'5:26 PM'},
  newyork:{name:'New York',region:'New York, United States',time:'12:41 PM',hour:13,now:47,low:40,high:51,kind:'sun',summary:'Clear skies this afternoon. Winds from the northwest.',aq:37,uv:3,wind:13,humid:44,feel:43,sunset:'4:38 PM'},
  seattle:{name:'Seattle',region:'Washington, United States',time:'9:41 AM',hour:10,now:51,low:46,high:55,kind:'rain',summary:'Rain expected through early afternoon, with cloudy conditions later.',aq:22,uv:1,wind:8,humid:83,feel:49,sunset:'4:27 PM'},
  sanfrancisco:{name:'San Francisco',region:'California, United States',time:'9:41 AM',hour:10,now:59,low:53,high:65,kind:'cloud',summary:'Cloudy conditions this morning, with some clearing in the afternoon.',aq:31,uv:2,wind:14,humid:72,feel:57,sunset:'5:24 PM'},
  london:{name:'London',region:'United Kingdom',time:'5:41 PM',hour:18,now:48,low:44,high:53,kind:'night',summary:'Partly cloudy this evening. Skies clear overnight.',aq:30,uv:0,wind:7,humid:74,feel:46,sunset:'4:09 PM'},
  miami:{name:'Miami',region:'Florida, United States',time:'12:41 PM',hour:13,now:80,low:72,high:82,kind:'sun',summary:'Mostly sunny this afternoon with a light breeze.',aq:33,uv:5,wind:11,humid:68,feel:83,sunset:'5:34 PM'},
  chicago:{name:'Chicago',region:'Illinois, United States',time:'11:41 AM',hour:12,now:36,low:29,high:39,kind:'snow',summary:'Light snow possible this afternoon. Temperatures stay near freezing.',aq:42,uv:1,wind:10,humid:69,feel:29,sunset:'4:24 PM'}
};
const weather = {sun:'Sunny',part:'Partly Cloudy',cloud:'Cloudy',rain:'Rain',night:'Mostly Clear',snow:'Light Snow',sunset:'Sunset'};
const dayNames = ['Today','Sun','Mon','Tue','Wed','Thu','Fri','Sat','Sun','Mon'];
const forecastLow = [0,2,3,1,-1,-3,-1,0,2,3];
const forecastHigh = [0,2,1,-2,-3,0,-1,1,2,4];
const forecasts = {
  part:['part','sun','sun','part','cloud','part','sun','sun','part','part'],
  sun:['sun','sun','part','part','cloud','rain','part','sun','sun','part'],
  cloud:['cloud','part','cloud','rain','rain','part','part','sun','sun','part'],
  rain:['rain','rain','cloud','part','rain','cloud','part','rain','rain','cloud'],
  night:['part','cloud','rain','rain','part','cloud','part','cloud','rain','part'],
  snow:['snow','snow','cloud','part','sun','cloud','snow','snow','part','cloud']
};
const shapes = {
  sun:'<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.2 2.2m9.8 9.8 2.2 2.2m0-14.2-2.2 2.2m-9.8 9.8-2.2 2.2"/>',
  part:'<g style="color:#ffe377"><circle cx="9" cy="8.5" r="3.1" fill="currentColor" stroke="none"/><path d="M9 2v1.7M3.8 3.8 5 5M2 8.5h1.8m10-4.7L12.6 5M15 8.5h1.5"/></g><path fill="#f4faff" stroke="none" d="M7.5 20a3 3 0 0 1-.6-6 4.7 4.7 0 0 1 9.1 0 3.3 3.3 0 1 1 1.4 6Z"/>',
  cloud:'<path fill="currentColor" stroke="none" d="M6 19a3.7 3.7 0 0 1-.7-7.3 5.7 5.7 0 0 1 11-.7A4.2 4.2 0 1 1 18 19Z"/>',
  rain:'<path fill="#eef5fc" stroke="none" d="M6.2 15a3.6 3.6 0 0 1-.7-7.1 5.5 5.5 0 0 1 10.6-.7A4 4 0 1 1 18 15Z"/><path stroke="#77ddff" d="m8 18-1.3 2.4m5.3-2.4-1.3 2.4m5.3-2.4-1.3 2.4"/>',
  snow:'<path fill="#ecf2fc" stroke="none" d="M6.2 15a3.6 3.6 0 0 1-.7-7.1 5.5 5.5 0 0 1 10.6-.7A4 4 0 1 1 18 15Z"/><path stroke="#b1ecff" d="M7 19h.1m5-1.5h.1m5 1.5h.1"/>',
  night:'<path fill="#f3f6ff" stroke="none" d="M19 15.3A8.3 8.3 0 0 1 8.7 5 8.1 8.1 0 1 0 19 15.3"/><path d="M17 3v4m-2-2h4m2 5v2m-1-1h2"/>',
  sunset:'<path d="M3 17h18M5 20h14m-12-5a5 5 0 0 1 10 0M12 3v4M5 6l2 2m12-2-2 2"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.15M4 12h.15M4 18h.15"/>',
  map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6-14v16"/>',
  calendar:'<rect x="4" y="6" width="16" height="15" rx="2"/><path d="M8 3v6m8-6v6M4 11h16"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5V12l3.7 2"/>',
  wind:'<path d="M3 7h12a2 2 0 1 0-2-2m-10 7h16a2 2 0 1 1-2 2m-14 3h9a2 2 0 1 1-2 2"/>',
  drop:'<path d="M12 3c2.9 4.2 5.7 7 5.7 11a5.7 5.7 0 1 1-11.4 0c0-4 2.8-6.8 5.7-11Z"/>',
  therm:'<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0Z"/><path d="M12 11v6"/>',
  quality:'<path d="M4 17h16M4 12h11M4 7h16"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  more:'<path d="M5 12h.2m6.7 0h.2m6.7 0h.2"/>',
  left:'<path d="m14.5 6-6 6 6 6"/>',
  right:'<path d="m9.5 6 6 6-6 6"/>',
  close:'<path d="m6 6 12 12m0-12L6 18"/>',
  pin:'<path fill="currentColor" stroke="none" d="m21 3-6 18-2.6-7.4L5 11Z"/>'
};
const icon = (key, cl='') => '<svg class="pw-icon '+cl+' pw-icon-'+key+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(shapes[key]||'')+'</svg>';
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const fmtHour = h => (h%12 || 12)+(h%24<12?' AM':' PM');
const list = ['cupertino','newyork','seattle'];
let key = list[0], mode = 'forecast', unit = 'F', query = '', detailsDay = 0, detailMetric = 'temperature', mapLayer = 'rain';
const preview = () => !list.includes(key);
const t = f => (unit==='C' ? Math.round((f-32)*5/9) : f)+'°';
const labelledTemp = f => (unit==='C' ? Math.round((f-32)*5/9)+' degrees Celsius':f+' degrees Fahrenheit');
const button = (a, body, cl, value='', title='') => '<button type="button" class="'+cl+'" data-weather="'+a+'"'+(value!==''?' data-weather-value="'+value+'"':'')+(title?' aria-label="'+escape(title)+'"':'')+'>'+body+'</button>';
const navButton = (a, label, glyph) => button(a,icon(glyph),'pw-icon-button','',label);
const panel = (a, label, text, cl='') => '<div class="pw-card '+cl+'"><h3>'+icon(a)+'<span>'+label+'</span></h3>'+text+'</div>';
const tag = '<span class="pw-demo">Practice forecast · Not live</span>';
function daily(c) {
  return dayNames.map((name,i)=>({name,kind:forecasts[c.kind][i],low:c.low+forecastLow[i],high:c.high+forecastHigh[i]}));
}
function hourly(c, day=0) {
  const forecasts = daily(c);
  const d = forecasts[day];
  const start = day ? 0 : c.hour - 1;
  const sunsetHour = 12 + Number(c.sunset.split(':')[0]);
  return Array.from({length:24},(_,i)=>{
    const h = (start+i)%24;
    const temp = !day&&!i ? c.now : Math.round(d.low + (d.high-d.low)*Math.max(0.02,(1+Math.cos((h-14)/24*Math.PI*2))/2));
    let kind = d.kind==='night'?'part':d.kind;
    if(kind==='part') kind=h<6||h>=18?'night':h>=12&&h<=16?'sun':'part';
    if(kind==='sun'&&(h<6||h>=18))kind='night';
    if(kind==='rain'&&h>=15)kind='cloud';
    if(kind==='cloud'&&h>=13&&h<=16&&!day&&c.kind==='cloud')kind='part';
    if(!day&&!i)kind=c.kind;
    if(!day&&h===sunsetHour&&i>0&&start+i<24&&['part','sun','night'].includes(c.kind))kind='sunset';
    const rain=kind==='rain'? 65 + (i*7)%28 : kind==='snow' ? 38+(i*5)%22 : 0;
    return {label:!day&&!i?'Now':kind==='sunset'?c.sunset:fmtHour(h),temp,kind,rain,wind:c.wind+(i%7)-2};
  });
}
function footer() {
  const dots = list.map(k=>'<button type="button" class="pw-dot" data-weather="city" data-weather-value="'+k+'" aria-label="'+escape(cities[k].name)+'"'+(k===key?' aria-current="true"':'')+'><i aria-hidden="true"></i></button>').join('');
  return '<nav class="pw-foot" aria-label="Weather navigation">'+navButton('map','Weather map','map')+'<div class="pw-dots" aria-label="Saved cities">'+dots+'</div>'+navButton('list','Location list','list')+'</nav>';
}
function forecast(c) {
  const d = daily(c), floor = Math.min(...d.map(x=>x.low))-2, span = Math.max(...d.map(x=>x.high))-floor+2;
  const rows = d.map((x,i)=>{
    const start = 100*(x.low-floor)/span, width=100*(x.high-x.low)/span;
    const dot = i ? '' : '<b style="left:'+ Math.min(96,Math.max(4,100*(c.now-x.low)/(x.high-x.low))) +'%"></b>';
    return button('day','<strong>'+x.name+'</strong>'+icon(x.kind)+'<span class="pw-low">'+t(x.low)+'</span><span class="pw-range"><i style="left:'+start+'%;width:'+width+'%">'+dot+'</i></span><span>'+t(x.high)+'</span>','pw-day',String(i),x.name+', '+weather[x.kind]+', low '+labelledTemp(x.low)+', high '+labelledTemp(x.high));
  }).join('');
  const hours = hourly(c).map(x=>'<li aria-label="'+escape(x.label+', '+weather[x.kind]+(x.kind==='sunset'?'':', '+labelledTemp(x.temp))+(x.rain?', precipitation '+x.rain+' percent':''))+'"><span>'+x.label+'</span>'+icon(x.kind)+'<span class="pw-prob">'+(x.rain?x.rain+'%':'')+'</span><strong>'+(x.kind==='sunset'?'Sunset':t(x.temp))+'</strong></li>').join('');
  const lead = preview() ? '<div class="pw-preview-bar">'+navButton('list','Back to locations','close')+button('save','Add','pw-pill')+'</div>' : '';
  return lead+'<div class="pw-scroll" data-weather-scroll tabindex="0" aria-label="Weather forecast"><header class="pw-hero"><h2 tabindex="-1">'+c.name+'</h2><div class="pw-temp" aria-label="'+labelledTemp(c.now)+'">'+t(c.now)+'</div><p>'+weather[c.kind]+'</p><div class="pw-hilo">H:'+t(c.high)+' &nbsp; L:'+t(c.low)+'</div>'+tag+'</header>'+
    '<section class="pw-card pw-hourly" aria-label="Hourly forecast">'+button('day','<span>'+c.summary+'</span>'+icon('right'),'pw-summary','0','Open detailed hourly forecast')+
    '<ol tabindex="0" aria-label="Hourly forecast; scroll horizontally for more hours" class="pw-hours" data-weather-hours>'+hours+'</ol></section>'+
    '<section class="pw-card pw-ten"><h3>'+icon('calendar')+'<span>10-Day Forecast</span></h3>'+rows+'</section>'+
    panel('quality','Air Quality','<p><b>'+c.aq+' · Good</b></p><div class="pw-aqi" aria-hidden="true"></div>','pw-stat')+
    '<div class="pw-details-grid">'+panel('sun','UV Index','<p><b>'+c.uv+'</b> '+(c.uv<3?'Low':'Moderate')+'</p>','pw-stat')+
    panel('wind','Wind','<p><b>'+c.wind+'</b> mph</p>','pw-stat')+
    panel('therm','Feels Like','<p><b>'+t(c.feel)+'</b></p>','pw-stat')+
    panel('drop','Humidity','<p><b>'+c.humid+'%</b></p>','pw-stat')+'</div>'+
    '<p class="pw-disclaimer">Practice data only. No forecast or location is retrieved from your device.</p></div>'+footer();
}
const normalized = x => x.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').trim();
function results() {
  const q=normalized(query);
  const keys=q ? Object.keys(cities).filter(k=>normalized(cities[k].name+' '+cities[k].region).includes(q)) : list;
  if(!keys.length)return '<p role="status" class="pw-empty">No matching practice locations.</p>';
  return keys.map(k=>{
    const c=cities[k];
    return button('city','<span><strong>'+c.name+'</strong><small>'+(q?c.region:c.time)+'</small></span><b aria-label="'+labelledTemp(c.now)+'">'+t(c.now)+'</b><span>'+weather[c.kind]+'</span><span>H:'+t(c.high)+' L:'+t(c.low)+'</span>', 'pw-city-card pw-skin-'+c.kind,k,'View sample weather for '+c.name);
  }).join('');
}
function cityList() {
  return '<header class="pw-list-head"><div class="pw-list-actions">'+navButton('forecast','Back to forecast','close')+navButton('units','Weather units','more')+'</div><h2 tabindex="-1">Weather</h2>'+tag+'</header>'+
    '<div class="pw-scroll pw-city-results" data-weather-results aria-live="polite">'+results()+'</div>'+
    '<div class="pw-search"><label>'+icon('search')+'<input type="search" data-weather-search placeholder="Search for a city" aria-label="Search practice cities" autocomplete="off" maxlength="40" value="'+escape(query)+'"></label></div>';
}
function dayDetail(c) {
  const day = daily(c)[detailsDay];
  const tabs=[['temperature','Conditions'],['rain','Precipitation'],['wind','Wind']].map(([id,label])=>'<button type="button" data-weather="metric" data-weather-value="'+id+'" aria-pressed="'+(id===detailMetric)+'">'+label+'</button>').join('');
  const points=hourly(c,detailsDay).slice(0,16);
  const chart = points.map((x,i)=>{
    const value=detailMetric==='rain'? x.rain : detailMetric==='wind'? x.wind : x.temp;
    const height=detailMetric==='rain'?value:detailMetric==='wind'?Math.min(100,value*4):Math.max(5,100*(value-(day.low-3))/(day.high-day.low+5));
    const label=detailMetric==='rain'?value+'%' : detailMetric==='wind'?value+' mph':labelledTemp(value);
    return '<li aria-label="'+escape(x.label+', '+label)+'"><i style="height:'+height+'%"></i>'+(!(i%4)?'<span>'+x.label+'</span>':'')+'</li>';
  }).join('');
  return '<header class="pw-list-head"><div class="pw-list-actions">'+navButton('forecast','Back to forecast','close')+'</div><h2 tabindex="-1">'+day.name+'’s Forecast</h2>'+tag+'</header><div class="pw-scroll pw-sub" data-weather-scroll tabindex="0" aria-label="Forecast details"><div class="pw-date-nav">'+
    button('day','<span>'+icon('left')+' Previous</span>','pw-pill',String(Math.max(0,detailsDay-1)),'Previous day').replace(detailsDay===0?'type="button"':'never matches','type="button" disabled')+
    button('day','<span>Next '+icon('right')+'</span>','pw-pill',String(Math.min(9,detailsDay+1)),'Next day').replace(detailsDay===9?'type="button"':'never matches','type="button" disabled')+
    '</div><div class="pw-metric-row" aria-label="Forecast chart measurement">'+tabs+'</div>'+
    '<div class="pw-card pw-chart-card"><h3>'+icon(detailMetric==='wind'?'wind':detailMetric==='rain'?'drop':'therm')+'<span>'+c.name+' · '+day.name+'</span></h3><div class="pw-day-readout">'+icon(day.kind)+'<strong>H:'+t(day.high)+' &nbsp; L:'+t(day.low)+'</strong><span>'+weather[day.kind]+'</span></div><ol class="pw-chart" aria-label="Sample hourly '+detailMetric+' chart">'+chart+'</ol></div></div>';
}
function map(c) {
  const rain=mapLayer==='rain';
  return '<header class="pw-list-head"><div class="pw-list-actions">'+navButton('forecast','Back to forecast','close')+navButton('list','Location list','list')+'</div><h2 tabindex="-1">Weather Map</h2>'+tag+'</header>'+
  '<div class="pw-scroll pw-sub" data-weather-scroll tabindex="0" aria-label="Practice weather map">'+
  '<div class="pw-metric-row"><button type="button" data-weather="layer" data-weather-value="rain" aria-pressed="'+rain+'">Precipitation</button><button type="button" data-weather="layer" data-weather-value="temperature" aria-pressed="'+(!rain)+'">Temperature</button></div>'+
  '<div class="pw-minimap" role="img" aria-label="Illustrative '+(rain?'precipitation':'temperature')+' map for '+c.name+'; shapes do not show real geography or weather">'+
  '<svg viewBox="0 0 310 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="310" height="230" fill="#142b3f"/>'+
  '<path d="M20 0 74 0l24 44 25 23 23 8 17 44-10 36 21 25 10 50H0V36Z" fill="#263e47"/><path d="M302 0h8v230h-39l-24-28-4-47-25-37 16-24-17-44 34-39Z" fill="#263e47"/><g stroke="#a6bdc22e" fill="none"><path d="M0 54l79 16 83 62 70-4 78-11M3 155l114-55 66-34 127-25M56 0l18 230m152-220-17 220M0 211l135-40 100 2 75 37"/></g>'+
  (rain?'<g fill="#76c6fc" opacity=".56"><path d="M79 30q45 16 46 53 57 9 41 43-4 39-55 38-27-21-51-6-34 2-35-32 1-40 38-42-16-44 16-54Z"/><path d="M212 163q28-29 69-7 22 28-8 49-23-11-54 3-25-23-7-45Z"/></g><path fill="#734ad5" opacity=".8" d="M87 69q22 19 5 37 45 7 36 34-30 4-62-9-18-18 21-62Z"/>':'<ellipse cx="160" cy="135" rx="122" ry="75" fill="#efb448" opacity=".60"/><ellipse cx="198" cy="165" rx="92" ry="57" fill="#f4895a" opacity=".63"/><ellipse cx="62" cy="61" rx="72" ry="48" fill="#6cc8eb" opacity=".64"/>')+
  '<circle cx="159" cy="113" r="6.5" fill="white"/><circle cx="159" cy="113" r="4" fill="#377cee"/></svg><span>'+c.name+'</span></div>'+
  '<p class="pw-disclaimer">Illustrative map only. No real radar or location service is connected.</p></div>';
}
function render() {
  const c=cities[key];
  let content;
  if(mode==='list')content=cityList();
  else if(mode==='units')content='<header class="pw-list-head"><div class="pw-list-actions">'+navButton('list','Back to locations','left')+'</div><h2 tabindex="-1">Units</h2>'+tag+'</header><div class="pw-scroll pw-sub" data-weather-scroll tabindex="0" aria-label="Weather units"><div class="pw-card pw-unit-card">'+['F','C'].map(u=>'<button type="button" data-weather="unit" data-weather-value="'+u+'" aria-pressed="'+(unit===u)+'">'+(u==='F'?'Fahrenheit':'Celsius')+' <span>°'+u+(unit===u?' ✓':'')+'</span></button>').join('')+'</div></div>';
  else if(mode==='day')content=dayDetail(c);
  else if(mode==='map')content=map(c);
  else content=forecast(c);
  return '<section class="pw pw-mode-'+mode+' pw-skin-'+c.kind+'" aria-label="Practice Weather">'+content+'</section>';
}
const registered = new WeakSet();
let repaint = null;
function back() {
  if(mode==='forecast' && !preview())return false;
  mode = mode==='units'||preview()?'list':'forecast';
  query='';
  repaint?.();
  return true;
}
function init({screen,paint}={}) {
  if(!screen || typeof paint!=='function' || registered.has(screen))return;
  registered.add(screen);
  let start=null;
  const redraw=(focus)=>{
    paint(false);
    const el=screen.querySelector(focus||'.pw h2');
    el?.focus({preventScroll:true});
  };
  repaint=redraw;
  function changeCity(delta) {
    if(mode!=='forecast' || preview() || list.length<2)return;
    const i=list.indexOf(key);
    key=list[(i+delta+list.length)%list.length];
    redraw();
  }
  screen.addEventListener('input', e=>{
    if(!e.target.matches?.('[data-weather-search]'))return;
    query=e.target.value;
    const box=screen.querySelector('[data-weather-results]');
    if(box){box.innerHTML=results();box.scrollTop=0;}
  });
  screen.addEventListener('click', e=>{
    const b=e.target.closest?.('[data-weather]');
    if(!b||!screen.contains(b)||b.disabled||b.closest('[inert]'))return;
    const a=b.dataset.weather,v=b.dataset.weatherValue;
    if(a==='city'&&Object.prototype.hasOwnProperty.call(cities,v)){key=v;mode='forecast';query='';redraw();}
    else if(a==='save'&&preview()){list.push(key);redraw();}
    else if(a==='list'){mode='list';query='';redraw();}
    else if(a==='forecast'){mode='forecast';redraw();}
    else if(a==='map'){mode='map';redraw();}
    else if(a==='units'){mode='units';redraw();}
    else if(a==='unit'&&['F','C'].includes(v)){unit=v;redraw('[data-weather="unit"][data-weather-value="'+v+'"]');}
    else if(a==='day'&&Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<10){
      detailsDay=Number(v);
      if(mode!=='day')detailMetric='temperature';
      mode='day';redraw();
    }
    else if(a==='metric'&&['temperature','rain','wind'].includes(v)){detailMetric=v;redraw('[data-weather="metric"][data-weather-value="'+v+'"]');}
    else if(a==='layer'&&['temperature','rain'].includes(v)){mapLayer=v;redraw('[data-weather="layer"][data-weather-value="'+v+'"]');}
  });
  screen.addEventListener('keydown',e=>{
    if(e.target.matches?.('[data-weather-search]')&&e.key==='Enter'){
      const first=screen.querySelector('[data-weather-results] [data-weather="city"]');
      if(first){e.preventDefault();first.click();}
    }
    if(e.target.matches?.('[data-weather-hours]')&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      e.target.scrollLeft+=e.key==='ArrowLeft'?-56:56;
    }
  });
  screen.addEventListener('pointerdown',e=>{
    if(e.isPrimary===false||e.button>0||!e.target.closest?.('.pw-mode-forecast .pw-hero')||e.target.closest('button'))return;
    start={id:e.pointerId,x:e.clientX,y:e.clientY};
  });
  screen.addEventListener('pointerup',e=>{
    if(!start||e.pointerId!==start.id)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    start=null;
    if(Math.abs(dx)>54&&Math.abs(dx)>1.5*Math.abs(dy))changeCity(dx<0?1:-1);
  });
  screen.addEventListener('pointercancel',()=>{start=null;});
}
window.PracticeWeather=Object.freeze({render,init,back});
})();
