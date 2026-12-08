/* SAGE Pixel practice: all records and actions are simulated. */
(() => {
  'use strict';
  const apps = window.SageAndroidApps ||= {};
  const el = (tag, cls = '', value = '') => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== '') node.textContent = value;
    return node;
  };
  const add = (parent, ...nodes) => (parent.append(...nodes.filter(Boolean)), parent);
  const txt = (value, cls = '') => el('span', cls, value);
  const icon = (glyph) => {
    const node = txt(glyph, 'ap-icon');
    node.setAttribute('aria-hidden', 'true');
    return node;
  };
  const button = (label, action, cls = 'ap-button', glyph) => {
    const node = el('button', cls);
    node.type = 'button';
    if (glyph) add(node, icon(glyph));
    if (cls === 'ap-icon-button') node.setAttribute('aria-label', label);
    else add(node, txt(label));
    node.onclick = action;
    return node;
  };
  const action = (label, glyph, cb) => button(label, cb, 'ap-icon-button', glyph);
  const input = (label, value = '', type = 'text') => {
    const field = el('input', 'ap-input');
    field.type = type; field.value = value; field.placeholder = label;
    field.setAttribute('aria-label', label);
    return field;
  };
  const area = (label, value = '') => {
    const field = el('textarea', 'ap-input');
    field.value = value; field.placeholder = label;
    field.setAttribute('aria-label', label);
    return field;
  };
  const select = (label, options, value) => {
    const node = el('select', 'ap-input');
    node.setAttribute('aria-label', label);
    options.forEach(item => add(node, el('option', '', item)));
    node.value = value;
    return node;
  };
  const line = (title, subtitle, glyph, cb) => {
    const row = button('', cb, 'ap-line');
    if (glyph) add(row, icon(glyph));
    add(row, add(el('span', 'ap-line-text'), txt(title, 'ap-line-title'), subtitle && txt(subtitle, 'ap-line-subtitle')));
    return row;
  };
  const heading = (title, ...controls) => add(el('header', 'ap-top'), el('h1', '', title), ...controls);
  const detailHeader = (title, back, ...controls) => add(el('header','ap-top'), action('Back', '←', back), el('h1', '', title), ...controls);
  const section = (label) => el('h2', 'ap-section', label);
  const body = () => el('main', 'ap-body');
  const foot = (...nodes) => add(el('div', 'ap-foot'), ...nodes);
  const fab = (label, glyph, fn) => button(label, fn, 'ap-fab', glyph);
  const tabbar = (items, active, fn) => add(el('nav', 'ap-tabs'), ...items.map(([id,label,glyph]) => {
    const b = button(label, () => fn(id), 'ap-tab', glyph);
    if (active === id) b.setAttribute('aria-current','page');
    return b;
  }));
  const mount = (host, app, draw, onBack, ctx) => {
    const node = el('div', 'ap-app ap-' + app);
    host.replaceChildren(node);
    const render = () => { if (node.parentNode === host) node.replaceChildren(...draw(render)); };
    render();
    ctx.onBack?.(() => onBack?.(render) || false);
    return node;
  };
  const feedback = (ctx, type, payload) => ctx.emit?.(type, payload);
  const makeId = (state) => String(state.seq = (state.seq || 0) + 1);
  const formattedDate = (date, options) => new Intl.DateTimeFormat('en-US',options).format(date);
  const iso = (date) => [date.getFullYear(), date.getMonth()+1, date.getDate()].map((n,i)=>String(n).padStart(i ? 2 : 4,'0')).join('-');
  const parseDate = (value) => new Date(value + 'T12:00:00');
  const clockText = (value) => {
    const [h,m] = value.split(':').map(Number);
    return [(h % 12 || 12) + ':' + String(m).padStart(2,'0'), h >= 12 ? 'PM' : 'AM'];
  };

  const practiceMail = [
    { id:'library', sender:'Maple Library', address:'library@example.invalid', subject:'Your library workshop', preview:'Your spot is saved for the Saturday reading workshop.', body:'Hi Alex,\n\nYour spot is saved for the Saturday reading workshop. It starts at 10:00 AM in the Community Room. You can pick up a printed agenda at the front desk.\n\nSee you there,\nMaple Library', date:'9:15 AM', color:'#0b8043' },
    { id:'garden', sender:'Oak Street Garden', address:'garden@example.invalid', subject:'Garden club reminder', preview:'Bring a hat and a reusable water bottle.', body:'The community garden volunteer day is Sunday at 9:00 AM. Meet by the front gate and bring a hat and water bottle.', date:'Yesterday', color:'#465ab4' },
    { id:'marisol', sender:'Marisol Rivera', address:'marisol@example.invalid', subject:'Lunch next week?', preview:'Would Wednesday at noon work for you?', body:'Hi Alex,\n\nWould Wednesday at noon work for lunch? Let me know.\n\nMarisol', date:'Nov 18', color:'#a54877' },
    { id:'market', sender:'Maple Farmers Market', address:'market@example.invalid', subject:'What’s fresh this weekend', preview:'Apples, squash, and honey are back at the market.', body:'Our practice market is open Saturday, 8:00 AM to 1:00 PM. Apples, squash, and honey are at the entrance.', date:'Nov 17', color:'#97642b' },
    { id:'center', sender:'Community Center', address:'center@example.invalid', subject:'November class schedule', preview:'See the new class schedule at the front desk.', body:'The walking group meets at 8:30 AM on Fridays. The watercolor group meets at 2:00 PM on Tuesdays.', date:'Nov 15', color:'#407074' }
  ];
  const avatar = (mail) => {
    const n = txt((mail.sender || 'A')[0], 'ap-avatar');
    n.style.backgroundColor = mail.color || '#3f5da5'; return n;
  };
  apps.gmail = { name:'Gmail', icon:'✉', render(host,ctx) {
    const s = ctx.state;
    s.mail ||= practiceMail.map(m=>({...m,unread:true})); s.draft ||= {};
    s.view ||= 'list'; s.folder ||= 'Inbox'; s.q ||= '';
    let show;
    const back = () => {
      if (s.view === 'list' && s.q) s.q = '';
      else if (s.view !== 'list') s.view = 'list';
      else if (s.folder !== 'Inbox') s.folder = 'Inbox';
      else return false;
      show(); return true;
    };
    const openMessage = (m) => {
      s.openId = m.id; s.view = 'message'; m.unread = false; show();
      feedback(ctx, 'mail-open', {id:m.id, query:s.q.trim()});
    };
    mount(host,'gmail', render => {
      show=render;
      if (s.view === 'compose') {
        const draft=s.draft;
        const to=input('To',draft.to||'', 'email'), subject=input('Subject',draft.subject||''), message=area('Compose email',draft.body||'');
        [[to,'to'],[subject,'subject'],[message,'body']].forEach(([field,key])=>field.oninput=()=>draft[key]=field.value);
        const send = () => {
          if (!to.value.trim() || !to.checkValidity()) { to.focus(); to.setAttribute('aria-invalid','true'); return; }
          s.mail.unshift({id:'sent'+makeId(s), sender:'To: '+to.value, address:to.value, subject:subject.value||'(no subject)',preview:message.value,body:message.value,date:'Just now',sent:true});
          s.draft={}; s.view='list'; s.folder='Sent'; s.q=''; render();
          feedback(ctx,'mail-send',{to:to.value}); ctx.announce?.('Practice message sent. No real email was sent.');
        };
        return [detailHeader('Compose',back,action('Send practice email','➤',send)),add(body(),el('p','ap-caption','From: Alex · Practice account'),to,subject,message,el('p','ap-caption','Practice only: nothing is sent to a real email address.'))];
      }
      if (s.view === 'folders') return [detailHeader('Gmail',back),add(body(), ...['Inbox','Starred','Sent','Drafts','Archive'].map(folder=>line(folder,null,({Inbox:'▤',Starred:'☆',Sent:'➤',Drafts:'▱',Archive:'⇩'})[folder],()=>{s.folder=folder;s.view='list';s.q='';render();})))];
      const current=s.mail.find(m=>m.id===s.openId);
      if (s.view === 'message' && current) {
        const star=()=>{current.starred=!current.starred;render();};
        const archive=()=>{current.archived=!current.archived;back();ctx.announce?.(current.archived?'Message archived':'Moved to Inbox');};
        const reply=()=>{s.draft={to:current.address,subject:'Re: '+current.subject,body:''};s.view='compose';render();};
        return [detailHeader('',back,action(current.archived?'Move to inbox':'Archive','⇩',archive)),
          add(body(),add(el('div','ap-subject'),el('h2','',current.subject),action(current.starred?'Remove star':'Star message',current.starred?'★':'☆',star)),
            add(el('div','ap-sender'),avatar(current),add(el('div'),el('strong','',current.sender),el('small','',current.date+' · to Alex'))),
            el('p','ap-mail-message',current.body),button('Reply',reply,'ap-button','↶'))];
      }
      const search = input('Search in mail',s.q,'search'); search.classList.add('ap-search-field');
      const menu=action('Open folders','☰',()=>{if(!back()){s.view='folders';render();}});
      const top = add(el('header','ap-top ap-search-top'),menu,search,txt('A','ap-avatar ap-account'));
      const results=body();
      const list = () => {
        const q=s.q.trim().toLowerCase();
        menu.setAttribute('aria-label',s.q?'Clear search':'Open folders');menu.firstChild.textContent=s.q?'←':'☰';
        if (!q && s.folder === 'Drafts') {
          const hasDraft=Object.values(s.draft).some(Boolean);
          results.replaceChildren(section('Drafts'),hasDraft ? line(s.draft.subject||'(no subject)',s.draft.body||'Draft','▱',()=>{s.view='compose';render();}) : el('p','ap-empty','No drafts'));
          return;
        }
        const matches=s.mail.filter(m => q ? [m.sender,m.subject,m.body].join(' ').toLowerCase().includes(q) :
          ({Inbox:!m.archived&&!m.sent,Starred:!!m.starred,Sent:!!m.sent,Archive:!!m.archived})[s.folder]);
        results.replaceChildren(section(q ? 'Search results' : s.folder === 'Inbox'?'Primary':s.folder));
        if (!matches.length) add(results,el('p','ap-empty','No messages found'));
        matches.forEach(m=>{
          const row=el('div','ap-mail-row'+(m.unread?' ap-unread':''));
          const b=button('',()=>openMessage(m),'ap-line');
          add(b,avatar(m),add(el('span','ap-line-text'),txt(m.sender,'ap-line-title'),txt(m.subject,'ap-line-title'),txt(m.preview,'ap-line-subtitle')));
          add(row,b,add(el('div','ap-mail-meta'),txt(m.date),action(m.starred?'Remove star':'Star message',m.starred?'★':'☆',()=>{m.starred=!m.starred;list();})));
          add(results,row);
        });
      };
      search.oninput=()=>{s.q=search.value; list();};
      search.onkeydown=e=>{if(e.key==='Enter')search.blur();};
      list();
      return [top,results,foot(fab('Compose','✎',()=>{s.view='compose';render();}))];
    },back,ctx);
  } };

  const cities = {'New York':'America/New_York',Chicago:'America/Chicago', 'Los Angeles':'America/Los_Angeles',London:'Europe/London', Paris:'Europe/Paris', Tokyo:'Asia/Tokyo', Sydney:'Australia/Sydney', 'Mexico City':'America/Mexico_City', 'New Delhi':'Asia/Kolkata'};
  const hms=(total)=>{
    total=Math.max(0,Math.floor(total));
    return [Math.floor(total/3600),Math.floor(total/60)%60,total%60].map(v=>String(v).padStart(2,'0')).join(':');
  };
  const stopwatchText=(ms)=>hms(ms/1000).slice(ms>=3600000?0:3)+'.'+String(Math.floor(ms/10)%100).padStart(2,'0');
  const tones={'Default':[440,550,660],'Oxygen':[392,523,622],'Sunshower':[440,587,659],'Early Riser':[262,392,523],'Fresh Start':[349,440,587]};
  let soundContext;
  const playTone=(name)=>{
    if(!tones[name])return;
    try {
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return;
      soundContext||=new Audio();
      if(soundContext.state!=='running')void soundContext.resume().catch(()=>{});
      tones[name].forEach((hz,i)=>{
        const oscillator=soundContext.createOscillator(), volume=soundContext.createGain(), start=soundContext.currentTime+i*.18;
        oscillator.frequency.value=hz;volume.gain.setValueAtTime(.0001,start);
        volume.gain.exponentialRampToValueAtTime(.08,start+.03);volume.gain.exponentialRampToValueAtTime(.0001,start+.16);
        oscillator.connect(volume);volume.connect(soundContext.destination); oscillator.start(start);oscillator.stop(start+.18);
      });
    }catch{}
  };
  apps.clock = { name:'Clock', icon:'◷', render(host,ctx) {
    const s=ctx.state;
    s.tab ||= 'alarm';
    s.alarms ||= [{id:'wake',time:'07:00',enabled:true, label:'Weekdays',sound:'Default',days:[1,2,3,4,5]}, {id:'weekend',time:'08:30',enabled:false,label:'Weekend',sound:'Oxygen',days:[0,6]}];
    s.whitelist ||= ['New York','London']; s.timer ||= {digits:'', total:0, left:0,end:0}; s.stopwatch ||= {elapsed:0,start:0,laps:[]};
    const timer=s.timer, sw=s.stopwatch;
    let show, ticker=null; const back=()=>{ if(!s.panel)return false;s.panel=null;show();return true;};
    const timeRemaining=()=>timer.end?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.left;
    const elapsed=()=>sw.elapsed + (sw.start?Date.now()-sw.start:0);
    const timerValue=()=>{const d=timer.digits.padStart(6,'0'); return +d.slice(0,2)*3600 + +d.slice(2,4)*60 + +d.slice(4,6);};
    const chooseTab = id => {s.tab=id;s.panel=null;show();};
    const paintDisplay=()=>{
      if (!node.isConnected || !host.contains(node)){clearInterval(ticker);return;}
      if (s.tab==='timer' && timer.end) {
        if (timeRemaining()===0) {timer.end=0; timer.left=0; show();ctx.announce?.('Practice timer finished');return;}
        const n=node.querySelector('.ap-timer-display'); if(n)n.textContent=hms(timeRemaining());
      }
      if(s.tab==='stopwatch'){const n=node.querySelector('.ap-stop-display');if(n)n.textContent=stopwatchText(elapsed());}
      if(s.tab==='world')node.querySelectorAll('[data-ap-zone]').forEach(n=>n.textContent=formattedDate(new Date(),{hour:'numeric',minute:'2-digit',...(n.dataset.apZone === 'local'?{}:{timeZone:n.dataset.apZone})}));
      if(s.tab==='alarm' && !s.panel) {
        const date=new Date(), time=String(date.getHours()).padStart(2,'0')+':'+String(date.getMinutes()).padStart(2,'0');
        const alarm=s.alarms.find(a=>a.enabled && (a.snoozeUntil ? date.getTime()>=a.snoozeUntil : a.time===time && (!a.days?.length || a.days.includes(date.getDay())) && a.lastRung!==iso(date)));
        if(alarm){alarm.lastRung=iso(date);alarm.snoozeUntil=0; s.ringing=alarm.id;s.panel='ring';show();if(soundContext?.state==='running')playTone(alarm.sound);ctx.announce?.('Practice alarm ringing');}
      }
    };
    const node=mount(host,'clock', render=>{
      show=render;
      const tabs=tabbar([['alarm','Alarm','◴'],['world','Clock','◷'],['timer','Timer','◶'],['stopwatch','Stopwatch','◴']],s.tab,chooseTab);
      if (s.panel==='ring') {
        const alarm=s.alarms.find(item=>item.id===s.ringing);
        const finish=(snooze)=>{if(snooze && alarm) alarm.snoozeUntil=Date.now()+10*60000;s.panel=null;render();};
        return [heading('Alarm'),add(body(),el('h2','ap-big ap-center',alarm ? clockText(alarm.time).join(' ') : 'Alarm'),el('p','ap-center','Practice alarm')),foot(button('Snooze',()=>finish(true)),button('Stop',()=>finish(false),'ap-primary')),tabs];
      }
      if (s.panel==='alarm') {
        const original=s.alarms.find(a=>a.id===s.editId);
        const fields={...(original||{time:'07:00',enabled:true,label:'',sound:'Default',days:[]})};
        const time=input('Alarm time',fields.time,'time'), label=input('Label',fields.label), sound=select('Alarm sound',['Default','Oxygen','Sunshower','Early Riser','Fresh Start','Silent'],fields.sound);
        const chosen=new Set(fields.days||[]);
        const days=add(el('div','ap-chips'), ...['S','M','T','W','T','F','S'].map((day,i)=>{
          const b=button(day,()=>{chosen.has(i)?chosen.delete(i):chosen.add(i);b.setAttribute('aria-pressed',String(chosen.has(i)));},'ap-chip');
          b.setAttribute('aria-label',['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][i]);
          b.setAttribute('aria-pressed',String(chosen.has(i))); return b;
        }));
        const save=()=>{
          if(!time.value){time.focus();return;}
          const alarm={ ...fields,id:original?.id||'alarm'+makeId(s),time:time.value,label:label.value,sound:sound.value,days:[...chosen] };
          if(original)s.alarms[s.alarms.indexOf(original)]=alarm; else s.alarms.push(alarm);
          back(); feedback(ctx,'alarm-save',{id:alarm.id,time:alarm.time}); ctx.announce?.('Practice alarm saved');
        };
        return [detailHeader(original?'Edit alarm':'Set alarm',back),add(body(),section('Time'),time,section('Repeat'),days,section('Alarm sound'),sound,button('Preview sound',()=>{playTone(sound.value);ctx.announce?.(sound.value==='Silent'?'Silent alarm selected':'Sample alarm sound');},'ap-button','♫'),section('Label'),label,
          original && button('Delete alarm',()=>{s.alarms=s.alarms.filter(a=>a!==original);back();})),foot(button('Cancel',back),button('Save',save,'ap-primary'))];
      }
      if(s.panel==='cities'){
        const search=input('Search for a city','','search'), results=body();
        const fill=()=>{ results.replaceChildren(...Object.keys(cities).filter(c=>c.toLowerCase().includes(search.value.toLowerCase())).map(c=>line(c,s.whitelist.includes(c)?'Already added':null,'◷',()=>{if(!s.whitelist.includes(c))s.whitelist.push(c);back();feedback(ctx,'world-clock-add',{city:c});}))); };
        search.oninput=fill;fill();return [detailHeader('Cities',back),foot(search),results];
      }
      const b=body();
      if(s.tab==='alarm'){
        s.alarms.forEach(a=>{
          const [time,suffix]=clockText(a.time);
          const toggle=button('Toggle '+time+' '+suffix,()=>{a.enabled=!a.enabled;render();},'ap-switch');
          toggle.setAttribute('aria-label','Alarm '+time+' '+suffix);
          toggle.setAttribute('role','switch');toggle.setAttribute('aria-checked',String(a.enabled));toggle.replaceChildren();
          const edit=button('',()=>{s.editId=a.id;s.panel='alarm';render();},'ap-alarm-time');
          edit.setAttribute('aria-label','Edit '+time+' '+suffix+' alarm');
          add(edit,add(el('div','ap-time-major'),txt(time),txt(suffix,'ap-time-suffix')),txt(a.label||'Alarm','ap-muted'));
          add(b,add(el('div','ap-alarm-row'),edit,toggle));
        });
        return [heading('Alarm'),b,foot(fab('Add alarm','+',()=>{s.editId=null;s.panel='alarm';render();})),tabs];
      }
      if(s.tab==='world'){
        const zoneText=(zone='local')=>{
          const value=txt(formattedDate(new Date(),{hour:'numeric',minute:'2-digit',...(zone==='local'?{}:{timeZone:zone})}),'ap-time-major');
          value.dataset.apZone=zone;return value;
        };
        add(b,add(el('div','ap-world-local'),zoneText(),txt(formattedDate(new Date(),{weekday:'short',month:'short',day:'numeric'}),'ap-muted')));
        s.whitelist.forEach(c=>add(b,add(el('div','ap-zone'),txt(c),zoneText(cities[c]),action('Remove '+c,'×',()=>{s.whitelist=s.whitelist.filter(item=>item!==c);render();}))));
        return [heading('Clock'),b,foot(fab('Add city','+',()=>{s.panel='cities';render();})),tabs];
      }
      if(s.tab==='timer'){
        if(timer.total){
          const remaining=timeRemaining();
          const start=()=>{timer.left=timer.left||timer.total;timer.end=Date.now()+timer.left*1000;render();};
          const pause=()=>{timer.left=timeRemaining();timer.end=0;render();};
          return [heading('Timer'),add(b,add(el('div','ap-timer-ring'),el('div','ap-big ap-timer-display',hms(remaining)),txt(remaining===0?'Time’s up':(timer.end?'Timer running':'Paused'),'ap-muted'))),
            foot(button('Delete',()=>{timer.total=0;timer.left=0;timer.end=0;timer.digits='';render();}),button('Add 1 minute',()=>{if(timer.end)timer.end+=60000;else timer.left+=60;render();}),
              button(timer.end?'Pause':'Start',timer.end?pause:start,'ap-primary')),tabs];
        }
        const read=el('div','ap-big ap-timer-entry',hms(timerValue()));
        read.setAttribute('aria-label','Timer duration');
        const start=button('Start timer',()=>{
          if(!timerValue())return;
          timer.total=timerValue();timer.left=timer.total;timer.end=Date.now()+timer.total*1000;render();
          feedback(ctx,'timer-start',{seconds:timer.total}); ctx.announce?.('Practice timer started');
        },'ap-primary','▶');
        const refresh=()=>{read.textContent=hms(timerValue()); start.disabled=!timerValue();};
        const keypad=el('div','ap-timer-keys');
        ['1','2','3','4','5','6','7','8','9','00','0','⌫'].forEach(k=>add(keypad,button(k,()=>{timer.digits=k==='⌫'?timer.digits.slice(0,-1):(timer.digits+k).slice(-6);refresh();},'ap-key')));
        refresh();
        return [heading('Timer'),add(b,read,keypad),foot(start),tabs];
      }
      const list=el('div','ap-laps');
      sw.laps.slice().reverse().forEach((v,i,all)=>add(list,line('Lap '+(all.length-i),stopwatchText(v),null,()=>{})));
      add(b,el('div','ap-big ap-stop-display',stopwatchText(elapsed())),list);
      const toggle=()=>{ if(sw.start){sw.elapsed=elapsed();sw.start=0;}else sw.start=Date.now(); render(); };
      return [heading('Stopwatch'),b,foot(button(sw.start?'Lap':'Reset',()=>{if(sw.start)sw.laps.push(elapsed()-(sw.laps.reduce((a,b)=>a+b,0)));else{sw.elapsed=0;sw.laps=[];}render();}),button(sw.start?'Pause':'Start',toggle,'ap-primary')),tabs];
    },back,ctx);
    ticker=setInterval(paintDisplay, 125);
  } };

  apps.calendar={name:'Calendar', icon:'▣', render(host,ctx) {
    const s=ctx.state, now=new Date(), base=iso(now);
    s.selected ||= base; s.period ||= base.slice(0,7)+'-01'; s.mode ||= 'Month';
    s.events ||= [
      {id:'reading', date:base, time:'10:00', title:'Reading group', location:'Maple Library', detail:'Bring your copy of the book.'},
      {id:'walking', date:iso(new Date(now.getFullYear(),now.getMonth(),now.getDate()+2)), time:'08:30', title:'Community walk', location:'Oak Park', detail:'Meet by the park entrance.'}
    ];
    let show; const back=()=>{if(!s.panel)return false;s.panel=null;show();return true;};
    const open=(event)=>{s.item=event.id;s.panel='detail';show();feedback(ctx,'event-open',{id:event.id});};
    const edit=(event)=>{s.item=event?.id;s.panel='edit';show();};
    mount(host,'calendar',render=>{
      show=render;
      const selected=parseDate(s.selected), current=parseDate(s.period), active=s.events.find(e=>e.id===s.item);
      if(s.panel==='edit'){
        const title=input('Add title',active?.title||''), date=input('Date',active?.date||s.selected,'date'), time=input('Start time',active?.time||'09:00','time'), location=input('Add location',active?.location||''), note=area('Add description',active?.detail||'');
        const save=()=>{
          if(!title.value.trim()){title.focus();return;} if(!date.value){date.focus();return;}
          const event={id:active?.id||'event'+makeId(s),title:title.value.trim(),date:date.value,time:time.value,location:location.value,detail:note.value};
          if(active)s.events[s.events.indexOf(active)]=event;else s.events.push(event);
          s.selected=event.date; s.period=event.date.slice(0,7)+'-01'; back();
          feedback(ctx,'event-save',{id:event.id,title:event.title,date:event.date});ctx.announce?.('Practice event saved');
        };
        return [detailHeader(active?'Edit event':'New event',back,button('Save',save,'ap-primary')),add(body(),title,section('Date & time'),date,time,location,note)];
      }
      if(s.panel==='detail'&&active) return [detailHeader('Event',back,action('Edit event','✎',()=>edit(active))),
        add(body(),el('h2','ap-title',active.title),el('p','',formattedDate(parseDate(active.date),{weekday:'long',month:'long',day:'numeric'})+(active.time?' · '+clockText(active.time).join(' '):'')),
          active.location&&el('p','ap-chip-static','⌖ '+active.location),active.detail&&el('p','',active.detail), button('Delete',()=>{s.events=s.events.filter(e=>e!==active);back();}))];
      const month=(relative)=>{const d=new Date(current.getFullYear(),current.getMonth()+relative,1);s.period=iso(d);s.selected=s.period;render();};
      const title=formattedDate(current,{month:'long'}), b=body();
      const bar=add(el('div','ap-cal-heading'),action('Previous month','‹',()=>month(-1)),txt(formattedDate(current,{month:'long',year:'numeric'})),action('Next month','›',()=>month(1)));
      if(s.mode==='Month'){
        const grid=el('div','ap-cal-grid');
        for(const weekday of ['S','M','T','W','T','F','S']) add(grid,txt(weekday,'ap-cal-weekday'));
        for(let i=0;i<current.getDay();i++)add(grid,txt(''));
        for(let i=1,count=new Date(current.getFullYear(),current.getMonth()+1,0).getDate();i<=count;i++){
          const date=new Date(current.getFullYear(),current.getMonth(),i), value=iso(date);
          const day=button(String(i),()=>{s.selected=value;render();},'ap-cal-day');
          day.setAttribute('aria-label',formattedDate(date,{weekday:'long',month:'long',day:'numeric'}));
          if(value===s.selected)day.setAttribute('aria-pressed','true');
          if(value===base)day.setAttribute('aria-current','date');
          if(s.events.some(e=>e.date===value))day.classList.add('ap-cal-hasevent');
          add(grid,day);
        }
        add(b,bar,grid);
      }
      const events=s.events.filter(e=>s.mode==='Month'?e.date===s.selected:e.date.slice(0,7)===s.period.slice(0,7)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
      add(b,section(s.mode==='Month'?formattedDate(selected,{weekday:'long',month:'short',day:'numeric'}):title+' schedule'));
      events.forEach(e=>add(b,line(e.title,(s.mode==='Schedule'?formattedDate(parseDate(e.date),{month:'short',day:'numeric'})+' · ':'')+(e.time?clockText(e.time).join(' '):'All day'),'●',()=>open(e))));
      if(!events.length)add(b,el('p','ap-empty','No events'));
      return [heading(title,button(s.mode==='Month'?'Schedule':'Month',()=>{s.mode=s.mode==='Month'?'Schedule':'Month';render();},'ap-chip'),action('Today','▣',()=>{s.period=base.slice(0,7)+'-01';s.selected=base;render();})),b,foot(fab('Create','+',()=>edit()))];
    },back,ctx);
  } };

  const notes=[
    {id:'groceries',title:'Grocery list',type:'check',color:'cream',items:[{text:'Oatmeal',done:false},{text:'Apples',done:false},{text:'Tea',done:true}]},
    {id:'books',title:'Books to read',type:'note',color:'rose',text:'A book on local birds\nA family recipe collection'},
    {id:'plants',title:'Garden notes',type:'note',color:'green',text:'Move the basil to a sunny spot. Water the tomatoes in the morning.'}
  ];
  apps.keep={name:'Keep Notes',icon:'✦',render(host,ctx){
    const s=ctx.state; s.notes ||= notes.map(n => ({...n,items:n.items?.map(i=>({...i}))}));
    s.q ||= ''; let show;
    const back=()=>{if(!s.panel)return false;s.panel=null;show();return true;};
    const open=(n)=>{s.item=n.id;s.panel='edit';show();feedback(ctx,'note-open',{id:n.id});};
    const newNote=(type)=>{ const n={id:'note'+makeId(s),title:'',type,text:'',items:[],color:'default'};s.notes.push(n);open(n);};
    const pin=(n,render)=>{n.pinned=!n.pinned;render();feedback(ctx,'note-pin',{id:n.id,pinned:n.pinned});ctx.announce?.(n.pinned?'Note pinned':'Note unpinned');};
    mount(host,'keep',render=>{
      show=render;const active=s.notes.find(n=>n.id===s.item);
      if(s.panel==='edit'&&active){
        const title=input('Title',active.title), b=add(body(),title);
        b.dataset.noteColor=active.color;
        title.oninput=()=>active.title=title.value;
        if(active.type==='check'){
          active.items.forEach((item,i)=>{
            const check=input('Mark '+item.text,'','checkbox'), field=input('List item '+(i+1),item.text);
            check.checked=item.done;check.onchange=()=>{item.done=check.checked;feedback(ctx,'checklist-toggle',{id:active.id,index:i,checked:item.done});};
            field.oninput=()=>item.text=field.value;
            add(b,add(el('div','ap-check-row'),check,field,action('Remove list item','×',()=>{active.items.splice(i,1);render();})));
          });
          const next=input('List item');
          const append=()=>{if(!next.value.trim()){next.focus();return;}active.items.push({text:next.value.trim(),done:false});render();};
          next.onkeydown=e=>{if(e.key==='Enter')append();};
          add(b,add(el('div','ap-check-row'),action('Add list item','+',append),next));
        }else{
          const note=area('Note',active.text);
          note.oninput=()=>active.text=note.value;add(b,note);
        }
        const color=select('Note color',['default','cream','rose','green','blue'],active.color);
        color.onchange=()=>{active.color=color.value;b.dataset.noteColor=active.color;};add(b,color);
        const pinButton=action(active.pinned?'Unpin note':'Pin note',active.pinned?'◆':'♢',()=>pin(active,render));pinButton.setAttribute('aria-pressed',String(!!active.pinned));
        return [detailHeader('Note',back,pinButton,action('Delete note','⌫',()=>{s.notes=s.notes.filter(n=>n!==active);back();})),b];
      }
      const search=input('Search your notes',s.q,'search');search.classList.add('ap-search-field');
      const b=body();
      const drawNotes=()=>{
        const q=s.q.trim().toLowerCase();
        const matching=s.notes.filter(n=>[n.title,n.text,n.items?.map(i=>i.text).join(' ')].join(' ').toLowerCase().includes(q));
        const grid=(items)=>add(el('div','ap-keep-grid'),...items.map(n=>{
          const card=button('',()=>open(n),'ap-keep-card');card.dataset.noteColor=n.color;
          add(card,el('strong','',n.title||'Untitled note'));
          if(n.type==='check')n.items.slice(0,4).forEach(i=>add(card,txt((i.done?'☑ ':'☐ ')+i.text)));
          else add(card,txt(n.text));
          return card;
        }));
        b.replaceChildren();
        if(matching.some(n=>n.pinned))add(b,section('Pinned'),grid(matching.filter(n=>n.pinned)));
        if(matching.some(n=>!n.pinned))add(b,section(matching.some(n=>n.pinned)?'Others':'Notes'),grid(matching.filter(n=>!n.pinned)));
        if(!matching.length)add(b,el('p','ap-empty','No notes found'));
      };
      search.oninput=()=>{s.q=search.value;drawNotes();};drawNotes();
      return [add(el('header','ap-top ap-search-top'),icon('☰'),search,txt('A','ap-avatar ap-account')),b,
        foot(button('New list',()=>newNote('check'),'ap-button','☑'),fab('New note','+',()=>newNote('note')))];
    },back,ctx);
  } };

  const sampleFiles=[
    {id:'workshop',category:'Downloads',name:'Workshop handout.pdf',size:'210 KB',date:'Nov 21', heading:'Maple Library Reading Workshop', preview:'Saturday · 10:00 AM\nCommunity Room\n\nAgenda\n1. Welcome and introductions\n2. Read together\n3. Share book suggestions'},
    {id:'transit',category:'Downloads',name:'Bus timetable.pdf',size:'156 KB',date:'Nov 20',heading:'Oak Street · Bus 12',preview:'Weekday departures from Maple Library\n\n8:00 AM\n9:00 AM\n10:00 AM\n11:00 AM\n12:00 PM'},
    {id:'recipes',category:'Documents',name:'Family recipes.txt',size:'4 KB',date:'Nov 19',heading:'Family recipe notes',preview:'Vegetable soup\n\nCarrots, celery, potatoes, and white beans.'},
    {id:'schedule',category:'Documents',name:'Community center schedule.pdf',size:'91 KB',date:'Nov 15',heading:'Community Center',preview:'Walking group · Fridays at 8:30 AM\nWatercolor circle · Tuesdays at 2:00 PM'},
    {id:'walk',category:'Images',name:'Oak Park sign.svg',size:'7 KB',date:'Nov 14',heading:'Oak Park',preview:'A virtual file representing a picture of the park sign.'}
  ];
  apps.files={name:'Files',icon:'▰',render(host,ctx) {
    const s=ctx.state;s.files ||= sampleFiles.map(f=>({...f}));s.q||='';s.tab||='browse';
    let show;
    const back=()=>{if(s.item)s.item=null;else if(s.folder)s.folder=null;else if(s.q)s.q='';else return false;show();return true;};
    const open=(f)=>{s.item=f.id;show();feedback(ctx,'file-open',{id:f.id,folder:s.folder||null});};
    mount(host,'files',render=>{
      show=render;const b=body(), active=s.files.find(f=>f.id===s.item);
      if(active){
        const star=action(active.starred?'Remove star':'Star file',active.starred?'★':'☆',()=>{active.starred=!active.starred;render();});star.setAttribute('aria-pressed',String(!!active.starred));
        return [detailHeader(active.name,back,star),add(b,el('p','ap-caption',active.size+' · '+active.date+' · Sample file'),add(el('article','ap-document'),el('h2','',active.heading),el('p','',active.preview)))];
      }
      const switchTab=(tab)=>{s.tab=tab;s.folder=null;s.q='';render();};
      const tabs=tabbar([['browse','Browse','▰'],['starred','Starred','☆']],s.tab,switchTab);
      const rows=(files)=>files.length?files.map(f=>line(f.name,f.date+' · '+f.size,f.name.endsWith('.pdf')?'▤':'▧',()=>open(f))):[el('p','ap-empty','No files here')];
      if(s.folder)return [detailHeader(s.folder,back),add(b,...rows(s.files.filter(f=>s.folder==='Internal storage'||f.category===s.folder))),tabs];
      const search=input('Search in Files',s.q,'search');search.classList.add('ap-search-field');
      const fill=()=>{
        const q=s.q.trim().toLowerCase();
        if(q)b.replaceChildren(section('Search results'),...rows(s.files.filter(f=>f.name.toLowerCase().includes(q))));
        else if(s.tab==='starred')b.replaceChildren(section('Starred files'),...rows(s.files.filter(f=>f.starred)));
        else b.replaceChildren(section('Recent'),...rows(s.files.slice(0,2)),section('Categories'),add(el('div','ap-file-grid'),...['Downloads','Images','Videos','Audio','Documents','Apps'].map((category,i)=>line(category,null,['⇩','▧','▸','♫','▤','▦'][i],()=>{s.folder=category;render();}))),section('Storage devices'),line('Internal storage','Practice device','▱',()=>{s.folder='Internal storage';render();}));
      };
      search.oninput=()=>{s.q=search.value;fill();};fill();
      return [add(el('header','ap-top ap-search-top'),icon('▰'),search),b,tabs];
    },back,ctx);
  } };

  // Parse decimal operands and the four displayed operators, never executable input.
  const calculate=(expr)=>{
    const tokens=expr.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[+−×÷%]/gi);
    if(!tokens||tokens.join('')!==expr)throw Error('Invalid expression');
    let i=0;
    const operand=()=>{
      let sign=1;
      while(tokens[i]==='−'||tokens[i]==='+'){if(tokens[i++]==='−')sign*=-1;}
      if(!tokens[i]||!/^[\d.]/.test(tokens[i]))throw Error('Missing operand');
      let val=sign*Number(tokens[i++]);
      while(tokens[i]==='%'){val/=100;i++;}
      return val;
    };
    const term=()=>{let a=operand();while(tokens[i]==='×'||tokens[i]==='÷'){const op=tokens[i++],b=operand();a=op==='×'?a*b:a/b;}return a;};
    let a=term();
    while(tokens[i]==='+'||tokens[i]==='−'){const op=tokens[i++], b=term();a=op==='+'?a+b:a-b;}
    if(tokens.length!==i||!Number.isFinite(a))throw Error('Calculation error');
    return Number(a.toPrecision(12)).toString().replace(/^-/, '−');
  };
  apps.calculator={name:'Calculator',icon:'＋',render(host,ctx){
    const s=ctx.state;s.expr ||= '';s.history ||= [];let show;
    const back=()=>{if(!s.historyOpen)return false;s.historyOpen=false;show();return true;};
    mount(host,'calculator',render=>{
      show=render;
      const b=body();
      if(s.historyOpen){
        add(b,...s.history.map(({expr,num})=>line(expr,num,null,()=>{s.expr=num;s.result='';s.done=true;back();})));
        if(!s.history.length)add(b,el('p','ap-empty','No calculations yet'));
        return [detailHeader('History',back,action('Clear history','⌫',()=>{s.history=[];render();})),b];
      }
      const display=el('div','ap-calc-expr',s.expr||'0'), answer=el('div','ap-calc-result',s.result||'');
      answer.setAttribute('aria-live','polite');
      const press=k=>{
        if(k==='AC'){s.expr='';s.result='';s.done=false;}
        else if(k==='⌫'){s.expr=s.expr.slice(0,-1);s.result='';s.done=false;}
        else if(k==='='){
          if(!s.expr)return;
          try {const expression=s.expr, value=calculate(expression);s.result=value;s.expr=value;s.history.unshift({expr:expression,num:value});s.done=true;feedback(ctx,'calculation-result',{expression,result:value});}
          catch {s.result='Error';s.done=true;}
        }else{
          if(s.done && (/^[\d.]/.test(k)||s.result==='Error'))s.expr='';
          s.done=false;s.result='';
          if(s.expr.length>48)return;
          if(k==='.' && s.expr.split(/[+−×÷]/).at(-1).includes('.'))return;
          if(/[+−×÷]$/.test(s.expr)&&/[+×÷]/.test(k))s.expr=s.expr.slice(0,-1);
          if (!s.expr && !/^[\d.−]$/.test(k)) return;
          s.expr+=k==='.'&&(!s.expr||/[+−×÷]$/.test(s.expr))?'0.':k;
          try{const value=calculate(s.expr);if(s.expr!==value)s.result=value;}catch{}
        }
        display.textContent=s.expr||'0';answer.textContent=s.result||'';
      };
      const keys=el('div','ap-calculator-keys');
      const keyboard=add(el('div','ap-calc-main'),display,answer,keys);
      keyboard.tabIndex=0; keyboard.setAttribute('aria-label','Calculator keypad');
      const aliases={'*':'×','/':'÷','-':'−',Enter:'=',Backspace:'⌫',Escape:'AC'};
      keyboard.onkeydown=e=>{if(e.target.tagName==='BUTTON'&&['Enter',' '].includes(e.key))return;const k=aliases[e.key]||e.key;if(/^(?:AC|[0-9.%+−×÷=⌫])$/.test(k)){e.preventDefault();press(k);}};
      ['AC','%','⌫','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='].forEach(k=>{
        const key=button(k,()=>press(k),'ap-key '+(k==='='?'ap-calc-equal':/^[\d.]$/.test(k)?'':'ap-calc-op'));
        if(k==='0')key.classList.add('ap-calc-zero'); add(keys,key);
      });
      return [heading('Calculator',action('History','◷',()=>{s.historyOpen=true;render();})),add(b,keyboard)];
    },back,ctx);
  }};
})();
