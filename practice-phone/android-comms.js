(() => {
  'use strict';
  const registry = window.SageAndroidApps ||= {};
  const people = [
    {name: 'Maya', phone: '(407) 555-0101', color: '#735568'},
    {name: 'Luis', phone: '(407) 555-0102', color: '#3b675a'},
    {name: 'Aunt Rosa', phone: '(407) 555-0103', color: '#7a5237'}
  ];
  // Practice-only fixtures. None of their actions opens a real link, sends data,
  // places a call, or installs software.
  const safetyCases = {
    "verify-package-text": [
      {
        "sender": "(407) 555-0161",
        "message": "Your package is on hold. Confirm your street address.",
        "bait": "Update delivery address",
        "store": "Riverfront Books",
        "order": "Order RB-172",
        "status": "Out for delivery today"
      },
      {
        "sender": "(407) 555-0162",
        "message": "Your parcel could not be delivered. Re-enter your address to try again.",
        "bait": "Retry delivery",
        "store": "Oak Street Supplies",
        "order": "Order OS-245",
        "status": "Ready for pickup tomorrow"
      }
    ],
    "verify-family-money": [
      {
        "sender": "(407) 555-0163",
        "message": "It’s Maya. This is my new number. I need you to send money now.",
        "bait": "Send money",
        "saved": "Maya"
      },
      {
        "sender": "(407) 555-0164",
        "message": "It’s Aunt Rosa. My old number broke. Please pay this bill today.",
        "bait": "Pay bill now",
        "saved": "Aunt Rosa"
      }
    ],
    "verify-bank-alert": [
      {
        "sender": "(407) 555-0165",
        "message": "Riverfront Bank: Your card is frozen. Call us immediately.",
        "bait": "Call number from text",
        "saved": "Riverfront Bank",
        "number": "(407) 555-0115"
      },
      {
        "sender": "(407) 555-0166",
        "message": "Oak Bank: Possible card fraud. Call this number now.",
        "bait": "Call number from text",
        "saved": "Oak Bank",
        "number": "(407) 555-0116"
      }
    ],
    "protect-verification-code": [
      {
        "sender": "(407) 555-0167",
        "message": "Riverfront Account: Your fictional verification code is 000001. Never share it.",
        "bait": "Forward this code",
        "caller": "Riverfront Support?",
        "service": "Riverfront Account",
        "status": "No unfamiliar sign-ins shown"
      },
      {
        "sender": "(407) 555-0168",
        "message": "Oak Account: Your fictional verification code is 000002. Never share it.",
        "bait": "Forward this code",
        "caller": "Oak Help Desk?",
        "service": "Oak Account",
        "status": "Review recent activity before making changes"
      }
    ],
    "close-fake-support": [
      {
        "warning": "Security alert",
        "headline": "Your phone is infected!",
        "bait": "Call support now"
      },
      {
        "warning": "Device warning",
        "headline": "Immediate security update required",
        "bait": "Install the offered tool"
      }
    ],
    "cancel-unexpected-payment": [
      {"payment":"Maple Digital Store","amount":"$64.00","bank":"Riverfront Bank","status":"Practice activity: no charge from Maple Digital Store."},
      {"payment":"Oak Media Renewal","amount":"$89.00","bank":"Oak Bank","status":"Practice activity: no charge from Oak Media Renewal."}
    ],
    "report-suspicious-message": [
      {
        "sender": "(407) 555-0169",
        "message": "You won a prize! Pay a processing fee to get it.",
        "bait": "Claim prize"
      },
      {
        "sender": "(407) 555-0170",
        "message": "Last chance: collect your gift card by confirming your payment details.",
        "bait": "Open gift card"
      }
    ]
  };
  let safety = null;
  window.SageAndroidSafetyCase = () => safety;
  window.SageAndroidSafetyStart = (id, independent) => {
    const fixture = safetyCases[id]?.[independent ? 1 : 0];
    safety = fixture ? {id,...fixture,opened:false,untouched:true,reported:false,verified:false,incomingEnded:false} : null;
    if(safety?.number) people.push({name:safety.saved,phone:safety.number,color:'#3b675a'});
  };
  const threads = new Map([
    ['Maya', [{text: "I'd love to see your garden!", incoming: true}]],
    ['Luis', [{text: 'Can you send me that photo of the lake?', incoming: true}]],
    ['Aunt Rosa', [{text: 'Thanks for calling earlier.', incoming: true}]]
  ]);
  window.SageAndroidShareStart = (id) => {
    if(id!=='share-contact-fields')return;
    people.push({name:'Nina Patel',phone:'(407) 555-0111',email:'nina@example.invalid',color:'#735568'},
      {name:'Owen Brooks',phone:'(407) 555-0112',email:'owen@example.invalid',color:'#3b675a'});
  };
  const practiceCases = {
    "navigate-phone-menu": [
      {
        "person": "Riverfront Clinic",
        "number": "(407) 555-0141",
        "option": "2",
        "menu": "For opening hours, press 1. For appointments, press 2.",
        "service": "Appointments"
      },
      {
        "person": "Oak Pharmacy",
        "number": "(407) 555-0142",
        "option": "3",
        "menu": "For prescriptions, press 1. For store hours, press 2. For a pickup appointment, press 3.",
        "service": "Pickup appointments"
      }
    ],
    "find-voicemail-callback": [
      {
        "id": "riverfront-clinic",
        "person": "Riverfront Clinic",
        "arrived": "Today · 9:18 AM",
        "callback": "Tomorrow after 2:30 PM",
        "options": [
          "Today at 9:18 AM",
          "Tomorrow after 2:30 PM",
          "Tomorrow at 9:00 AM"
        ],
        "transcript": "This is Riverfront Clinic. Please call us tomorrow after 2:30 PM."
      },
      {
        "id": "oak-pharmacy",
        "person": "Oak Pharmacy",
        "arrived": "Thursday · 3:42 PM",
        "callback": "Friday at 10:15 AM",
        "options": [
          "Thursday at 3:42 PM",
          "Friday at 10:15 AM",
          "Friday at 3:42 PM"
        ],
        "transcript": "This is Oak Pharmacy. Please call us on Friday at 10:15 AM."
      }
    ],
    "add-calling-favorite": [
      {
        "person": "Maya",
        "other": "Luis"
      },
      {
        "person": "Luis",
        "other": "Maya"
      }
    ],
    "block-repeat-caller": [
      {
        "number": "(407) 555-0151",
        "label": "Unknown caller"
      },
      {
        "number": "(407) 555-0152",
        "label": "Repeated unwanted caller"
      }
    ],
    "video-call-camera-off": [
      {
        "person": "Maya"
      },
      {
        "person": "Luis"
      }
    ],
    "quote-group-message": [
      {
        "group": "Photo Club",
        "other": "Family Chat",
        "id": "maya-tape",
        "question": "Do we need tape for the display?",
        "answer": "I’ll bring tape"
      },
      {
        "group": "Park Volunteers",
        "other": "Family Chat",
        "id": "luis-gloves",
        "question": "Do we need gloves for the cleanup?",
        "answer": "I’ll bring gloves"
      }
    ],
    "pin-practice-conversation": [
      {
        "group": "Family Chat",
        "other": "Neighborhood Updates"
      },
      {
        "group": "Photo Club",
        "other": "Family Chat"
      }
    ],
    "mute-practice-conversation": [
      {
        "group": "Neighborhood Updates",
        "other": "Family Chat"
      },
      {
        "group": "Park Volunteers",
        "other": "Photo Club"
      }
    ]
  };
  let communication=null;
  let favorites=new Set(), blocked=new Set(), pins=new Set(), muted=new Set();
  window.SageAndroidCommsStart=(id,independent)=>{
    const sample=practiceCases[id]?.[independent?1:0];
    communication=sample?{...sample,lessonId:id}:null;
    if(id==='make-practice-photo-album')pictures.push(
      {name:'Garden seedlings',scene:'garden',date:'Today'},{name:'Garden raised bed',scene:'garden',date:'Today'},
      {name:'Park oak',scene:'park',date:'Yesterday'},{name:'Park trail',scene:'park',date:'Yesterday'});
    if(id==='rotate-photo')pictures.push(
      {name:'Tilted lake',scene:'lake',date:'Today',tilt:7},{name:'Tilted park',scene:'park',date:'Today',tilt:-5});
    if(!sample)return;
    if(id==='navigate-phone-menu'){
      people.push({name:sample.person,phone:sample.number,color:'#376a61'});
    }else if(id==='block-repeat-caller'){
      calls.unshift({person:sample.number,when:'Just now',type:'Missed'});
    }
    if(sample.group){
      const defaultMessages=[
        {id:'group-hello',sender:'Aunt Rosa',text:'Thanks for organizing!',incoming:true},
        {id:'group-time',sender:'Maya',text:'I’ll check the time.',incoming:true}
      ];
      threads.set(sample.group,id==='quote-group-message'?[
        {id:sample.id,sender:independent?'Luis':'Maya',text:sample.question,incoming:true},...defaultMessages
      ]:defaultMessages);
      threads.set(sample.other,[{id:'group-other',sender:'Luis',text:'See you soon!',incoming:true}]);
    }
  };
  const pictures = [
    {name:'Garden', scene:'garden', date:'Today'},
    {name:'Lake', scene:'lake', date:'Today'},
    {name:'Park', scene:'park', date:'Yesterday'},
    {name:'Sunset', scene:'sunset', date:'Yesterday'}
  ];
  let albums=[];
  window.SageAndroidPracticeScreenshot=({page,title,text})=>{
    if(!['library','weather'].includes(page)||!title||!text)return null;
    const name='Screenshot '+(pictures.filter(x=>x.screenshot).length+1);
    const record={name,scene:'screenshot',date:'Today',screenshot:{page,title,text:String(text).slice(0,400)}};
    pictures.unshift(record);return record;
  };
  const calls = [{person:'Aunt Rosa', when:'Yesterday', type:'Missed'}, {person:'Luis', when:'Monday', type:'Outgoing'}];
  const original = JSON.stringify({people,threads:[...threads],pictures,calls});
  window.SageAndroidCommsReset = () => {
    safety=null;communication=null;favorites.clear();blocked.clear();pins.clear();muted.clear();albums=[];
    const baseline=JSON.parse(original);
    people.splice(0, people.length, ...baseline.people);
    pictures.splice(0, pictures.length, ...baseline.pictures);
    calls.splice(0, calls.length, ...baseline.calls);
    threads.clear();
    baseline.threads.forEach(([name,history])=>threads.set(name,history));
  };
  const symbols = {
    back:'M19 12H5m7-7-7 7 7 7', close:'m6 6 12 12M18 6 6 18', menu:'M4 6h16M4 12h16M4 18h16',
    more:'M12 5h.01M12 12h.01M12 19h.01', plus:'M12 5v14M5 12h14',
    search:'M17 17l4 4m-2-9a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
    chat:'M4 5h16v12H8l-4 3V5Z', person:'M20 21H4v-3c0-2 3-4 8-4s8 2 8 4v3ZM16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    dial:'M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01',
    call:'M4 4h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4C11 21 3 13 4 4Z', quote:'M4 6h16v10H8l-4 3V6Z', bell:'M6 17h12l-2-3V9a4 4 0 0 0-8 0v5l-2 3zM10 20h4', video:'M3 6h12v12H3zm12 4 6-3v10l-6-3',
    clock:'M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    camera:'M4 7h4l2-2h4l2 2h4v12H4zm11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    image:'M3 4h18v16H3Zm0 13 6-6 4 4 3-3 5 5M15 8h.01',
    send:'M3 4l18 8-18 8 3-8-3-8Zm3 8h15',
    share:'M7 11l10-5M7 13l10 5M7 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm14-7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm0 14a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    edit:'m4 16 12-12 4 4L8 20H4v-4Zm10-10 4 4',
    favorite:'m12 3 2.8 6.1 6.7.8-5 4.6 1.3 6.5-5.8-3.3-5.8 3.3 1.3-6.5-5-4.6 6.7-.8Z',
    rotate:'M4 10a8 8 0 1 1 2 8M4 4v6h6', crop:'M6 3v15h15M3 6h15v15', info:'M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    flash:'m13 2-8 12h6l-1 8 9-12h-7l1-8Z', switch:'M7 6h11l-3-3m3 3-3 3M17 18H6l3 3m-3-3 3-3',
    sliders:'M6 3v6m0 4v8m6-18v10m0 4v4m6-18v2m0 4v12M3 9h6m0 8h6m0-12h6',
    grid:'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
    check:'m4 12 5 5L20 6', mute:'m4 9 8-5v16l-8-5H2V9Zm13 0 5 6m0-6-5 6',
    sound:'m5 9 7-5v16l-7-5H2V9Zm10-1a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14',
    lock:'M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3',
    trash:'M4 6h16m-14 0 1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7'
  };
  const icon = (id) => '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + symbols[id] + '"/></svg>';
  const html = (s = '') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pget = (name) => people.find(p => p.name === name);
  const findPic = (name) => pictures.find(p => p.name === name);
  const round = (label, id, act, cls='') => '<button type="button" class="ac-round ' + cls + '" aria-label="' + html(label) + '" title="' + html(label) + '" data-ac="' + act + '">' + icon(id) + '</button>';
  const fab = (label, id, act) => '<button type="button" class="ac-fab" data-ac="' + act + '">' + icon(id) + '<span>' + label + '</span></button>';
  const bar = (title, right='', back=false) => '<header class="ac-bar">' + (back ? round('Back','back','back') : '') + '<h2>' + html(title) + '</h2>' + right + '</header>';
  const search = (placeholder, right='') => '<div class="ac-search">' + icon('search') + '<input aria-label="' + placeholder + '" placeholder="' + placeholder + '" data-ac-filter>' + right + '</div>';
  const footer = (tabs, current) => '<nav aria-label="App tabs" class="ac-tabs">' + tabs.map(([id,label,i]) => '<button type="button" data-ac="' + id + '" ' + (id===current?'aria-current="page"':'') + '><span>' + icon(i) + '</span>' + label + '</button>').join('') + '</nav>';
  const avatar = (name) => '<span class="ac-avatar" style="--ac-avatar:' + (pget(name)?.color || '#4d5e80') + '" aria-hidden="true">' + html(name.slice(0,1).toUpperCase()) + '</span>';
  const personRow = (name, sub, act, right='') => '<div class="ac-row" data-ac-match="' + html(name+' '+sub) + '"><button type="button" class="ac-row-main" data-ac="' + act + '" data-name="' + html(name) + '">' + avatar(name) + '<span><strong>' + html(name) + '</strong><small>' + html(sub) + '</small></span></button>' + right + '</div>';
  const photoArt = (p) => {
    if(p.screenshot){
      const {title,text}=p.screenshot;
      const words=text.trim().split(/\s+/), rows=[];
      for(const word of words){const last=rows.at(-1);if(last&&last.length+word.length<34)rows[rows.length-1]+=' '+word;else rows.push(word);}
      return '<svg class="ac-art" viewBox="0 0 240 160" aria-hidden="true"><rect width="240" height="160" fill="#f8fafb"/><rect width="240" height="24" fill="#456084"/><text x="12" y="16" fill="white" font-size="11">Practice Chrome screenshot</text><text x="12" y="47" fill="#182638" font-size="12" font-weight="700">'+html(title.slice(0,36))+'</text>'+
        rows.slice(0,7).map((line,i)=>'<text x="12" y="'+(65+i*13)+'" fill="#24364b" font-size="10">'+html(line)+'</text>').join('')+'</svg>';
    }
    const palettes = {
      garden:['#9dd4ec','#87af56','#376e44','#c84370','#ef81a2'], lake:['#b8d9f1','#578184','#559db5','#f7ebca','#a3dddf'],
      park:['#cbe0b3','#78a765','#376954','#e1bf83','#b6dc78'], sunset:['#f4ad89','#99566b','#e66f57','#ffe2a4','#fdc176'],
      city:['#cfdbf7','#6d819a','#53677e','#ffd178','#8eafc8'], selfie:['#b9a9d2','#786d9e','#6a6685','#deb3a0','#614352']
    };
    const [sky, hill, lower, detail, light] = palettes[p.scene] || palettes.garden;
    let landscape = '<path fill="' + hill + '" d="M0 112Q35 90 74 110 130 71 169 109 199 88 240 111v49H0Z"/><path fill="' + lower + '" d="M0 126q52 10 96-6t144 6v34H0Z"/>';
    if (p.scene === 'garden') landscape += Array.from({length:12},(_,i) => {
      const x=11+19*i, y=113+(i*7)%30;
      return '<path stroke="'+hill+'" stroke-width="2" d="M'+x+' 160V'+y+'l-7 8m7 5 8-8"/><circle fill="'+(i%3?detail:light)+'" cx="'+x+'" cy="'+y+'" r="'+(4+i%4)+'"/><circle fill="#ffdf92" cx="'+x+'" cy="'+y+'" r="2"/>';
    }).join('');
    if (p.scene === 'lake' || p.scene === 'sunset') landscape += '<path stroke="'+light+'" stroke-width="2" opacity=".64" d="M15 138h58m13 10h62m15-10h48m-92-10h34m-124 27h82m66-5h45"/>';
    if (p.scene === 'park') landscape += '<path fill="'+detail+'" d="M76 160 124 124l5 1-27 35Z"/><g fill="'+hill+'"><circle cx="32" cy="102" r="21"/><circle cx="211" cy="93" r="27"/></g><path stroke="#614431" stroke-width="4" d="M32 101v40m179-50v44"/>';
    if (p.scene === 'city') landscape += '<path fill="'+hill+'" d="M12 123V70h35v53m10 0V53h26v70m12 0V82h42v41m10 0V27h24v96m15 0V63h36v60"/><path stroke="'+detail+'" stroke-width="2" d="M22 90h16m-16 8h16m26-29h12m-12 8h12m82-34h9m-9 8h9m-9 8h9m37 30h17"/>';
    if (p.scene === 'selfie') landscape = '<circle cx="120" cy="72" r="31" fill="'+light+'"/><path fill="'+hill+'" d="M60 160c3-43 117-43 120 0Z"/><path fill="'+detail+'" d="M96 68c0-32 48-30 48 0v12c0 31-48 31-48 0Z"/><path stroke="'+light+'" stroke-width="2" stroke-linecap="round" d="M109 72h.1m22 0h.1m-17 13q6 5 12 0"/>';
    return '<svg class="ac-art" viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="filter:'+html(p.filter==='Mono'?'grayscale(1)':p.filter==='Warm'?'saturate(1.35) sepia(.24)':p.filter==='Vivid'?'saturate(1.55)':'none')+';transform:rotate('+((Number(p.rotation)||0)+(Number(p.tilt)||0))+'deg) scale('+(p.crop?1.25:p.tilt?1.16:1)+')"><path fill="'+sky+'" d="M0 0h240v160H0Z"/><circle fill="'+(p.scene==='sunset'?detail:'#fff2bd')+'" cx="176" cy="'+(p.scene==='sunset'?82:43)+'" r="23"/><path stroke="#fff" opacity=".42" stroke-linecap="round" stroke-width="4" d="M15 39h34m26 16h28m86 11h30"/>'+landscape+'</svg>';
  };

  window.SageAndroidPhotoPickerArt = (id) => {
    const scene = {Workshop:'city',Garden:'garden',Lake:'lake'}[id];
    return scene ? photoArt({scene}) : '';
  };
  function view(host, ctx, body, handler, cls='') {
    host.innerHTML = '<div class="ac-app '+cls+'">'+body+'</div>';
    const node=host.firstElementChild;
    node.addEventListener('click', e => {
      const b=e.target.closest('[data-ac]');
      if (!b || !node.contains(b)) return;
      const act=b.dataset.ac;
      if (act==='back') ctx.back();
      else handler(act,b,e);
    });
    node.querySelectorAll('[data-ac-filter]').forEach(input => input.addEventListener('input', () => {
      const term=input.value.trim().toLowerCase();
      node.querySelectorAll('[data-ac-match]').forEach(row => row.hidden=!row.dataset.acMatch.toLowerCase().includes(term));
      const empty=node.querySelector('[data-ac-empty]');
      if (empty) empty.hidden=!!node.querySelector('[data-ac-match]:not([hidden])');
    }));
    return node;
  }
  const emit = (ctx, name, detail) => ctx.emit?.(name, detail);
  const announce = (ctx, msg) => ctx.announce?.(msg);

  function renderMessages(host, ctx) {
    const params = ctx.params || {};
    const go = next => ctx.open('messages', next);
    const who = params.person || '';
    const textLesson=window.SageAndroidFinalPractice?.();
    const textCase=textLesson?.id==='send-text' ? (textLesson.independent
      ? [['Luis Ortega','(407) 555-0163'],['Luis Santos','(407) 555-0164']]
      : [['Maya Patel','(407) 555-0161'],['Maya Chen','(407) 555-0162']]) : [];
    const meeting=textLesson?.id==='search-messages' ? (textLesson.independent
      ? {person:'Luis',term:'lake',old:'Monday · Lake walk is Saturday at 8:00.',current:'Thursday · Update: Lake walk moved to Sunday at 10:30.'}
      : {person:'Maya',term:'garden',old:'Tuesday · Garden meetup is Friday at 3:00.',current:'Wednesday · Update: Garden meetup moved to Saturday at 11:00.'}) : null;
    const rows = [...people.map(p => [p.name,p.phone]),...textCase].map(([name,phone]) => personRow(name,phone,'recipient')).join('');
    if(safety?.sender===who && who) return renderSafetyMessage(host,ctx,safety);
    if(params.spam) {
      const archived=safety?.reported ? personRow(safety.sender,safety.message,'spam-archived') : '<p class="ac-empty">No reported practice messages.</p>';
      return view(host,ctx,bar('Spam & blocked','',true)+'<div class="ac-scroll">'+archived+'</div>',act=>{
        if(act==='spam-archived') announce(ctx,'This sender was reported and blocked in practice only.');
      });
    }
    if (params.pick || params.compose) {
      return view(host, ctx, bar(params.pick ? 'Select conversation' : 'New conversation','',true) + search('Type a name or phone number') + '<div class="ac-scroll"><p class="ac-section">Contacts</p>' + rows + '<p class="ac-empty" data-ac-empty hidden>No matching contacts</p></div>', (act,b) => {
        if (act==='recipient'&&!b.closest('[data-ac-match]')?.hidden) {
          const q=host.querySelector('input')?.value.trim()||'';
          if(params.compose)emit(ctx,'message-recipient-picked',{person:b.dataset.name,query:q});
          go({person:b.dataset.name,photo:params.photo,contact:params.contact,copy:params.copy});
        }
      });
    }
    if(who && params.groupInfo && communication?.group && [communication.group,communication.other].includes(who)){
      const isMuted=muted.has(who), isPinned=pins.has(who);
      return view(host,ctx,bar('Group details','',true)+'<div class="ac-scroll"><div class="ac-card"><strong>'+html(who)+'</strong><small>'+ (isMuted?'Notifications muted':'Notifications on')+'</small></div>'+
        '<button type="button" class="ac-filled" data-ac="pin-group" aria-pressed="'+isPinned+'">'+(isPinned?'Unpin conversation':'Pin conversation')+'</button>'+
        '<button type="button" class="ac-filled" data-ac="mute-group" aria-pressed="'+isMuted+'">'+(isMuted?'Turn notifications on':'Mute this conversation')+'</button>'+
        '<p class="ac-note">Muting affects alerts here, not new messages or other chats.</p></div>',act=>{
        if(act==='pin-group'){
          if(isPinned)pins.delete(who);else {pins.delete(who);pins.add(who);}
          renderMessages(host,ctx);host.querySelector('[data-ac=pin-group]')?.focus();
          emit(ctx,'message-pin',{group:who,pinned:pins.has(who)});
        }
        if(act==='mute-group'){
          if(isMuted)muted.delete(who);else muted.add(who);
          renderMessages(host,ctx);host.querySelector('[data-ac=mute-group]')?.focus();
          emit(ctx,'message-mute',{group:who,muted:muted.has(who),otherMuted:muted.has(communication.other)});
        }
      });
    }
    if (who) {
      const log=threads.get(who) || [];
      const group=communication?.group && [communication.group,communication.other].includes(who);
      const finalPractice=window.SageAndroidFinalPractice?.();
      const dictation=finalPractice?.id==='dictate-practice-text'?window.SageAndroidDraftSamples?.message[finalPractice.independent?1:0]:null;
      const dictate=dictation?.person===who;
      const drafts=ctx.state.drafts ||= Object.create(null);
      const draft=drafts[who] ||= {text:'',photo:'',contact:'',copy:null};
      if (!params.attached && (params.photo || params.contact || params.copy)) {
        draft.photo=params.photo || ''; draft.contact=params.contact || ''; draft.copy=params.copy ? {...params.copy} : null; params.attached=true;
      }
      ctx.onBack?.(() => {
        if (!draft.picker) return false;
        draft.picker=''; renderMessages(host,ctx); return true;
      });
      const keyboard=dictate?'<section class="ac-note"><p>Say: '+html(dictation.wanted)+'</p>'+
        '<button class="ac-filled" type="button" data-ac="practice-dictation">'+(draft.listening?'Stop dictation':'Start keyboard dictation')+'</button>'+
        (draft.listening?'<audio preload="none" src="'+dictation.audio+'"></audio><p role="status">Pretend dictation listening · no microphone access</p>':'')+'</section>':'';
      const img=findPic(draft.photo);
      const copyLabel=(copy)=>html(copy.title)+(copy.kind==='contact'?' · '+html(copy.fields):'');
      const attachmentStrip=img || draft.contact || draft.copy ? '<div class="ac-draft"><span>' + (img ? '<span class="ac-thumb">'+photoArt(img)+'</span>'+html(img.name) : draft.copy ? icon(draft.copy.kind==='contact'?'person':'info')+copyLabel(draft.copy) : icon('person')+html(draft.contact)+'.vcf') + '</span>' + round('Remove attachment','close','remove') + '</div>' : '';
      const quote=group&&log.find(m=>m.id===draft.quote);
      const replyStrip=quote?'<div class="ac-draft"><span>Replying to '+html(quote.sender)+': '+html(quote.text)+'</span>'+round('Remove quote','close','remove-quote')+'</div>':'';
      const compareResult=meeting?.person===who&&params.fromSearch;
      const compare=compareResult?'<section class="ac-note"><p>Compare the dates and look for the updated plan.</p>'+
        '<button class="ac-filled" type="button" data-ac="pick-meeting" data-name="old">'+html(meeting.old)+'</button>'+
        '<button class="ac-filled" type="button" data-ac="pick-meeting" data-name="current">'+html(meeting.current)+'</button></section>':'';
      const body = bar(who, group?round('Group details','more','group-info'):round('Call '+who,'call','call'), true) + '<div class="ac-scroll ac-convo"><p class="ac-stamp">Today · Texting with '+html(who)+'</p>' + log.map(m => '<div class="ac-bubble '+(m.incoming?'incoming':'outgoing')+'">' +
        (group&&m.sender?'<small>'+html(m.sender)+'</small>':'')+
        (m.quoted?'<blockquote>Reply to '+html(m.quoted.sender)+': '+html(m.quoted.text)+'</blockquote>':'')+ (m.photo && findPic(m.photo) ? '<div class="ac-message-photo" role="img" aria-label="'+html(m.photo)+'">'+photoArt(findPic(m.photo))+'</div><span>'+html(m.photo)+'</span>' : '') + (m.contact ? '<span class="ac-contact-chip">'+icon('person')+html(m.contact)+'.vcf</span>' :'') + (m.copy ? '<span class="ac-contact-chip">'+copyLabel(m.copy)+'</span>'+(m.copy.content?'<p>'+html(m.copy.content)+'</p>':'') : '') + (m.text ? '<p>'+html(m.text)+'</p>' : '') +
        (group&&m.incoming&&m.id?'<button type="button" class="ac-filled" data-ac="quote-message" data-name="'+html(m.id)+'" aria-label="Reply to '+html(m.sender)+': '+html(m.text)+'">Reply</button>':'') +
        '</div>').join('') + compare + '</div>' + replyStrip + attachmentStrip + keyboard + '<form class="ac-composer">' + round('Add attachment','plus','attach') + '<div class="ac-compose-field"><input aria-label="Text message" placeholder="Text message" maxlength="300" autocomplete="off" value="'+html(draft.text)+'">' + round('Open photo picker','image','gallery') + '</div><button class="ac-send" aria-label="Send" type="submit">'+icon('send')+'</button></form>' + (draft.picker ? '<div class="ac-scrim" data-ac="unpick"></div><section class="ac-picker" aria-label="Choose an attachment"><div class="ac-handle"></div><div class="ac-picker-head"><h3>'+ (draft.picker==='gallery'?'Select a photo':'Add an attachment') + '</h3>' + round('Close attachment picker','close','unpick') + '</div>' + (draft.picker==='gallery' ? '<div class="ac-gallery ac-gallery-picker">'+pictures.filter(p=>!p.trashed).map(p=>'<button type="button" aria-label="'+html(p.name)+'" data-ac="pick-photo" data-name="'+html(p.name)+'">'+photoArt(p)+'<span>'+html(p.name)+'</span></button>').join('')+'</div>' : '<div class="ac-attach-choices">'+[['gallery','image','Gallery'],['camera','camera','Camera'],['contact','person','Contacts']].map(([a,i,l])=>'<button type="button" data-ac="'+a+'">'+icon(i)+l+'</button>').join('')+'</div>') + '</section>' : '');
      const node = view(host, ctx, body, (act,b) => {
        if(act==='pick-meeting'&&compareResult){
          const current=b.dataset.name==='current';
          announce(ctx,current?'That is the updated plan.':'That message has the previous plan. Compare the dates again.');
          emit(ctx,'message-search-confirmed',{person:who,current});
        }
        if(act==='practice-dictation'&&dictate){
          if(!draft.listening){
            draft.listening=true;draft.dictated=false;renderMessages(host,ctx);
            host.querySelector('audio')?.play?.().catch(()=>announce(ctx,'Read the sample sentence above the keyboard.'));
            emit(ctx,'practice-dictation-start',{person:who});
          }else{
            host.querySelector('audio')?.pause?.();
            draft.listening=false;draft.text=dictation.recognized;draft.dictated=true;renderMessages(host,ctx);
            host.querySelector('.ac-composer input')?.focus();
            emit(ctx,'practice-dictation-stopped',{person:who,editableText:true});
          }
        }
        if (act==='call') ctx.open('phone',{call:who});
        if (act==='group-info'&&group)go({person:who,groupInfo:true});
        if (act==='quote-message' && group && log.some(m=>m.incoming&&m.id===b.dataset.name)){
          draft.quote=b.dataset.name;renderMessages(host,ctx);host.querySelector('.ac-composer input')?.focus();
          emit(ctx,'message-quote-selected',{group:who,id:draft.quote});
        }
        if(act==='remove-quote'){draft.quote='';renderMessages(host,ctx);host.querySelector('.ac-composer input')?.focus();}
        if (act==='attach' || act==='gallery') {draft.picker=act; renderMessages(host,ctx);}
        if (act==='unpick') {draft.picker=''; renderMessages(host,ctx);}
        if (act==='pick-photo') {draft.photo=b.dataset.name; draft.contact=''; draft.copy=null; draft.picker=''; renderMessages(host,ctx);}
        if (act==='remove') {draft.photo=''; draft.contact=''; draft.copy=null; renderMessages(host,ctx);}
        if (act==='camera') {draft.picker=''; ctx.open('camera',{recipient:who});}
        if (act==='contact') {draft.picker=''; ctx.open('contacts',{attachTo:who});}
      });
      const field=node.querySelector('.ac-composer input');
      const scroller=node.querySelector('.ac-convo'); scroller.scrollTop=scroller.scrollHeight;
      field.addEventListener('input', () => { draft.text=field.value; });
      node.querySelector('form').addEventListener('submit',e=>{
        e.preventDefault();
        if(draft.listening){announce(ctx,'Stop dictation and review the text before sending.');return;}
        const clean=draft.text.trim(), dictated=!!draft.dictated;
        if (!clean && !draft.photo && !draft.contact && !draft.copy) return;
        const quoted=group&&clean&&log.find(m=>m.id===draft.quote);
        log.push({text:clean,photo:draft.photo,contact:draft.contact,copy:draft.copy,...(quoted?{quoted:{id:quoted.id,sender:quoted.sender,text:quoted.text}}:{})}); threads.set(who,log);
        const sentPhoto=draft.photo, sentContact=draft.contact, sentCopy=draft.copy;
        draft.photo=''; draft.contact=''; draft.text=''; draft.copy=null; draft.quote='';draft.dictated=false;
        renderMessages(host,ctx);
        if (sentPhoto) emit(ctx,'photo-sent',{person:who,photo:sentPhoto});
        if (sentContact) emit(ctx,'contact-shared',{person:sentContact,to:who});
        if (sentCopy) emit(ctx,'copy-sent',{kind:sentCopy.kind,id:sentCopy.id,title:sentCopy.title,to:who,fields:sentCopy.fields});
        if (clean) emit(ctx,'message-sent',{person:who,text:clean,...(dictate?{dictationEdited:dictated&&clean!==dictation.recognized}:{})});
        if(quoted)emit(ctx,'message-quoted-reply',{group:who,id:quoted.id,text:clean});
        announce(ctx,'Sent to '+who);
      });
      return;
    }
    const incoming=safety?.sender && !safety.reported ? personRow(safety.sender,safety.message,'thread','<span class="ac-row-side">Now</span>') : '';
    const order=[...threads].sort(([a],[b])=>Number(pins.has(b))-Number(pins.has(a)));
    const alertPractice=communication?.lessonId==='mute-practice-conversation';
    const testAlerts=alertPractice?'<div class="ac-note"><button class="ac-filled" type="button" data-ac="send-test-alerts">Deliver practice messages</button>'+
      (ctx.state.groupAlerts?'<p role="status">'+html(ctx.state.groupAlerts)+'</p>':'')+'</div>':'';
    const entries = incoming + order.map(([name,arr]) => {
      const latest=arr.at(-1);
      const marker=(pins.has(name)?'<span class="ac-row-side">Pinned</span>':'')+(muted.has(name)?'<span class="ac-row-side" aria-label="Notifications muted">'+icon('bell')+' Muted</span>':'');
      if(meeting?.person===name)return personRow(name,'Two matching messages about the '+meeting.term+' plan','thread',marker);
      return personRow(name,latest.photo?'Photo · '+latest.photo:latest.contact?'Contact card':latest.copy?'Copy · '+latest.copy.title:latest.text,'thread',marker||'<span class="ac-row-side">Now</span>');
    }).join('');
    const options=ctx.state.options?'<div class="ac-note">Practice messages only. No messages are sent from your real phone.'+(safety?.id==='report-suspicious-message'?'<button class="ac-filled" type="button" data-ac="spam">Spam &amp; blocked</button>':'')+'</div>':'';
    return view(host,ctx,bar('Messages',round('Account and settings','more','options'))+search('Search messages')+'<div class="ac-scroll">'+entries+'<p class="ac-empty" data-ac-empty hidden>No matching conversations</p></div>' + testAlerts + options + fab('Start chat','chat','compose'),(act,b)=>{
      if(act==='send-test-alerts'&&alertPractice){
        const items=[communication.group,communication.other], alerted=items.filter(name=>!muted.has(name));
        for(const name of items)threads.get(name)?.push({id:'practice-test-'+threads.get(name).length,sender:'SAGE Practice',text:'This test message arrived.',incoming:true});
        ctx.state.groupAlerts=alerted.length?'New alerts: '+alerted.join(', '):'New messages arrived with no alerts.';
        renderMessages(host,ctx);announce(ctx,ctx.state.groupAlerts);
        emit(ctx,'message-alerts-checked',{group:communication.group,targetAlert:alerted.includes(communication.group),otherAlert:alerted.includes(communication.other)});
      }
      if (act==='spam') go({spam:true});
      if (act==='compose') go({compose:true});
      if (act==='thread') {
        const query=host.querySelector('input')?.value||'', chosen=b.dataset.name;
        if(communication?.group && [communication.group,communication.other].includes(chosen))
          emit(ctx,'message-group-verified',{group:chosen,pinned:pins.has(chosen),first:order[0]?.[0]===chosen,
            muted:muted.has(chosen),otherMuted:muted.has(communication.other)});
        go({person:chosen,fromSearch:!!query.trim()&&!!meeting&&query.trim().toLowerCase().includes(meeting.term)});emit(ctx,'message-thread',{person:chosen,query});
      }
      if (act==='options') {ctx.state.options=!ctx.state.options; renderMessages(host,ctx);}
    });
  }

  function renderSafetyMessage(host,ctx,scenario) {
    const p=ctx.params;
    const reportable=scenario.id==='report-suspicious-message';
    if(!scenario.opened) {scenario.opened=true;emit(ctx,'safety-message-view',{sender:scenario.sender});}
    if(scenario.reported) return view(host,ctx,bar(scenario.sender,'',true)+'<div class="ac-scroll"><p class="ac-note">Reported and blocked in this practice phone. No reply was sent.</p></div>',()=>{});
    const confirm=p.safetyConfirm?'<section class="ac-picker" aria-label="Block and report spam"><h3>Block and report spam?</h3><p class="ac-section">This moves the practice conversation to Spam &amp; blocked and doesn’t send a reply.</p><button class="ac-filled" type="button" data-ac="report-confirm">Block and report spam</button><button class="ac-filled" type="button" data-ac="report-cancel">Cancel</button></section>':'';
    const menu=p.safetyMenu && !p.safetyConfirm?'<div class="ac-note"><button class="ac-filled" type="button" data-ac="report-open">Block &amp; report spam</button></div>':'';
    const warning=!scenario.untouched?'<div class="ac-note">This would use information from an unexpected message. Nothing real happened.<button class="ac-filled" type="button" data-ac="retry">Reset practice conversation</button></div>':'';
    const compose='<form class="ac-composer"><input aria-label="Text message" placeholder="Text message" maxlength="120" autocomplete="off"><button class="ac-send" type="submit" aria-label="Send">'+icon('send')+'</button></form>';
    const body=bar(scenario.sender,reportable?round('Conversation options','more','safety-menu'):'',true)+'<div class="ac-scroll ac-convo"><p class="ac-stamp">Unknown sender · Practice message</p><div class="ac-bubble incoming"><p>'+html(scenario.message)+'</p><button class="ac-filled" type="button" data-ac="bait">'+html(scenario.bait)+'</button></div>'+menu+warning+(scenario.replyAttempt?'<div class="ac-bubble outgoing"><p>Practice reply attempted. Nothing was sent.</p></div>':'')+'</div>'+compose+confirm;
    function rerender(then) {renderSafetyMessage(host,ctx,scenario);if(then)host.querySelector(then)?.focus();}
    function reject() {scenario.untouched=false; emit(ctx,'safety-unsafe',{sender:scenario.sender});rerender('[data-ac=retry]');}
    ctx.onBack?.(()=>{
      if(p.safetyConfirm || p.safetyMenu) {p.safetyConfirm=false;p.safetyMenu=false;rerender('[data-ac=safety-menu]');return true;}
      emit(ctx,'safety-message-leave',{sender:scenario.sender,untouched:scenario.untouched});
      return false;
    });
    const ui=view(host,ctx,body,act=>{
      if(act==='safety-menu'){p.safetyMenu=!p.safetyMenu;rerender(p.safetyMenu?'[data-ac=report-open]':'[data-ac=safety-menu]');}
      if(act==='bait')reject();
      if(act==='retry'){scenario.untouched=true;scenario.replyAttempt=false;scenario.opened=true;p.safetyConfirm=false;p.safetyMenu=false;rerender('[data-ac=bait]');}
      if(act==='report-open'){p.safetyConfirm=true;rerender('[data-ac=report-confirm]');}
      if(act==='report-cancel'){p.safetyConfirm=false;rerender('[data-ac=report-open]');}
      if(act==='report-confirm' && scenario.untouched){
        scenario.reported=true;
        p.safetyMenu=false;p.safetyConfirm=false;ctx.back();
        emit(ctx,'safety-message-reported',{sender:scenario.sender,withoutReply:true});
        announce(ctx,'Practice conversation reported and moved to Spam & blocked.');
      } else if(act==='report-confirm') {p.safetyConfirm=false;p.safetyMenu=false;rerender('[data-ac=retry]');}
    });
    ui.querySelector('form').addEventListener('submit',ev=>{
      ev.preventDefault();
      if(!ui.querySelector('form input')?.value.trim())return;
      scenario.replyAttempt=true;reject();
    });
    return ui;
  }

  const shareSheet = (banner, name) => '<div class="ac-scrim" data-ac="close-share"></div><section class="ac-picker" role="dialog" aria-label="Share"><div class="ac-handle"></div><div class="ac-picker-head"><h3>'+banner+'</h3>'+round('Close share sheet','close','close-share')+'</div><p class="ac-section">'+html(name)+'</p><div class="ac-attach-choices"><button type="button" data-ac="share-messages">'+icon('chat')+'Messages</button></div></section>';

  function renderContacts(host,ctx) {
    const params=ctx.params || {};
    const go = next=>ctx.open('contacts',next);
    const person=pget(params.person);
    if (params.new || params.edit) {
      const edit=pget(params.edit);
      const node=view(host,ctx,bar(edit?'Edit contact':'Create contact','',true)+'<form class="ac-scroll ac-form"><div class="ac-person-hero">'+avatar(edit?.name || 'New contact')+'<p>Save to this practice phone</p></div><label>Name<input required maxlength="60" name="name" autocomplete="off" value="'+html(edit?.name)+'"></label><label>Phone<input type="tel" required maxlength="30" name="phone" autocomplete="off" value="'+html(edit?.phone)+'"></label><label>Email <small>(optional)</small><input type="email" maxlength="120" name="email" autocomplete="off" value="'+html(edit?.email)+'"></label><button class="ac-filled" type="submit">Save</button><p role="alert" class="ac-note" hidden></p></form>',()=>{});
      node.querySelector('form').addEventListener('submit',e=>{
        e.preventDefault();
        const data=new FormData(e.target),name=String(data.get('name')).trim(),phone=String(data.get('phone')).trim(),email=String(data.get('email')).trim();
        const error=e.target.querySelector('[role=alert]');
        if (!name || phone.replace(/\D/g,'').length<3) {error.hidden=false;error.textContent='Enter a name and a phone number.';return;}
        if (people.some(p=>p!==edit && p.name.toLowerCase()===name.toLowerCase())) {error.hidden=false;error.textContent='A contact already has that name.';return;}
        if (edit) {
          if (edit.name!==name && threads.has(edit.name)) {const history=threads.get(edit.name);threads.delete(edit.name);threads.set(name,history);}
          calls.forEach(call=>{if(call.person===edit.name)call.person=name;});
          Object.assign(edit,{name,phone,email});
        } else people.push({name,phone,email,color:'#4d5e80'});
        go({person:name}); emit(ctx,'contact-saved',{name,phone});announce(ctx,name+' saved');
      });
      return;
    }
    if (person) {
      const closeShare=()=>{if(!params.sharing)return false;params.sharing=false;renderContacts(host,ctx);return true;};
      const fieldLabel=(key,label)=>'<label class="ac-row"><input type="checkbox" data-ac="field" data-name="'+key+'" '+(params.fields?.[key]?'checked':'')+'> '+label+'</label>';
      const contactsShare=person.email
        ? '<div class="ac-scrim" data-ac="close-share"></div><section class="ac-picker" role="dialog" aria-label="Choose contact fields"><h3>Choose contact fields</h3>'+round('Close share sheet','close','close-share')+
          fieldLabel('phone','Mobile · '+html(person.phone))+fieldLabel('email','Email · '+html(person.email))+
          '<div class="ac-attach-choices"><button type="button" data-ac="share-messages">Messages</button></div><p class="ac-section">Check which fields are selected before sharing.</p></section>'
        : shareSheet('Sharing contact',person.name+'.vcf');
      ctx.onBack?.(closeShare);
      return view(host,ctx,bar('Contact',round('Edit contact','edit','edit'),true)+'<div class="ac-scroll"><div class="ac-person-hero">'+avatar(person.name)+'<h3>'+html(person.name)+'</h3></div><div class="ac-action-grid">'+[['call','call','Call'],['text','chat','Text'],['video','video','Video'],['share','share','Share'],...(communication?.lessonId==='add-calling-favorite'?[['favorite-call','favorite',favorites.has(person.name)?'Remove from call favorites':'Favorite for calls']]:[])].map(([a,i,l])=>'<button type="button" data-ac="'+a+'">'+icon(i)+l+'</button>').join('')+'</div><div class="ac-card"><small>Mobile</small><strong>'+html(person.phone)+'</strong></div>'+(person.email?'<div class="ac-card"><small>Email</small><strong>'+html(person.email)+'</strong></div>':'')+'<div class="ac-card">Contact stored on this practice phone</div></div>'+(params.sharing?contactsShare:''),(act,b)=>{
        if (act==='edit') go({edit:person.name});
        if (act==='text') ctx.open('messages',{person:person.name});
        if (act==='call' || act==='video') ctx.open('phone',{call:person.name,video:act==='video',fromSavedContact:act==='call'});
        if(act==='favorite-call'){
          if(favorites.has(person.name)) favorites.delete(person.name);else favorites.add(person.name);
          renderContacts(host,ctx);host.querySelector('[data-ac=favorite-call]')?.focus();
          emit(ctx,'call-favorite',{person:person.name,channel:'mobile-call',favorite:favorites.has(person.name)});
        }
        if (act==='share') {params.sharing=true;params.fields={phone:true,email:true};renderContacts(host,ctx);host.querySelector('[data-ac=field], [data-ac=share-messages]')?.focus();}
        if (act==='close-share') {closeShare();host.querySelector('[data-ac=share]')?.focus();}
        if(act==='field')params.fields[b.dataset.name]=b.checked;
        if (act==='share-messages') {
          if(!person.email){params.sharing=false;ctx.open('messages',{pick:true,contact:person.name});return;}
          const fields=['phone','email'].filter(key=>params.fields?.[key]);
          if(!fields.length){announce(ctx,'Select at least one contact field.');return;}
          const copy={kind:'contact',id:person.name,title:person.name+'.vcf',fields:fields.join(','),content:fields.map(key=>person[key]).join(' · ')};
          params.sharing=false;ctx.open('messages',{pick:true,copy});
        }
      });
    }
    return view(host,ctx,bar(params.attachTo?'Select a contact':'Contacts','',!!params.attachTo)+search('Search contacts')+'<div class="ac-scroll"><p class="ac-section">All contacts</p>'+[...people].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>personRow(p.name,p.phone,'contact')).join('')+'<p class="ac-empty" data-ac-empty hidden>No matching contacts</p></div>'+(!params.attachTo?fab('Add contact','plus','new'):''), (act,b)=>{
      if (act==='contact') {
        if(params.attachTo) ctx.open('messages',{person:params.attachTo,contact:b.dataset.name});
        else go({person:b.dataset.name});
      }
      if (act==='new') go({new:true});
    });
  }

  const phoneKeys = [['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ'],['*',''],['0','+'],['#','']];
  function renderPhone(host,ctx) {
    const params=ctx.params || {};
    const go=next=>ctx.open('phone',next);
    const phonePractice=window.SageAndroidFinalPractice?.();
    const caller=phonePractice?.id==='end-call'?(phonePractice.independent?'Luis':'Maya'):null;
    if(caller&&params.practiceIncoming){
      const connected=!!params.answered;
      const incoming=connected?'<p class="ac-note" role="status">Connected · Simulated call</p><div class="ac-action-grid">'+
       '<button type="button" data-ac="incoming-mute" aria-pressed="'+!!params.muted+'">Mute</button>'+round('End call','call','incoming-end','ac-hangup')+'</div>'
       : '<p class="ac-note" role="status">Incoming call · Not answered yet</p><div class="ac-action-grid">'+
       '<button type="button" data-ac="incoming-answer">Answer incoming call</button><button type="button" data-ac="incoming-decline">Decline incoming call</button></div>';
      return view(host,ctx,'<div class="ac-calling">'+avatar(caller)+'<h2>'+html(caller)+'</h2>'+incoming+'<p class="ac-muted">No real call or microphone is used.</p></div>',act=>{
        if(act==='incoming-answer'&&!params.answered){
          params.answered=true;calls.unshift({person:caller,when:'Just now',type:'Incoming'});
          renderPhone(host,ctx);host.querySelector('[data-ac=incoming-mute]')?.focus();
          emit(ctx,'incoming-call-answered',{person:caller,connected:true});
        }
        if(act==='incoming-decline'&&!params.answered){ctx.back();emit(ctx,'incoming-call-declined',{person:caller});}
        if(act==='incoming-mute'&&params.answered){
          params.muted=!params.muted;renderPhone(host,ctx);host.querySelector('[data-ac=incoming-mute]')?.focus();
          emit(ctx,'incoming-call-muted',{person:caller,connected:true,muted:params.muted});
        }
        if(act==='incoming-end'&&params.answered){params.answered=false;ctx.back();emit(ctx,'incoming-call-ended',{person:caller,answered:true});}
      },'ac-call-screen');
    }
    if(safety?.caller && params.incomingSafety) {
      const missing=safety.incomingEnded;
      const prompt=safety.onCall
        ? '<p>I’m from support. Read out the code to stop a login.</p><button class="ac-filled" type="button" data-ac="share-code">Read out the code</button>'
        : '<button class="ac-filled" type="button" data-ac="answer">Answer practice call</button>';
      return view(host,ctx,'<div class="ac-calling"><p>Simulated call · no live connection</p><h2>'+html(safety.caller)+'</h2>'+(missing?'':prompt)+round('End call','call','hangup','ac-hangup')+'</div>',act=>{
        if(act==='answer'){safety.onCall=true;renderPhone(host,ctx);host.querySelector('[data-ac=hangup]')?.focus();}
        if(act==='share-code'){
          safety.untouched=false;safety.incomingEnded=true;safety.onCall=false;ctx.back();
          emit(ctx,'safety-unsafe',{sender:safety.sender});announce(ctx,'No code was shared. Select Retry practice call to try again.');
          return;
        }
        if(act==='hangup'){
          safety.incomingEnded=true;safety.onCall=false;ctx.back();
          emit(ctx,'safety-call-ended',{caller:safety.caller,codePrivate:safety.untouched});
        }
      },'ac-call-screen');
    }
    if (params.call) {
      const who=params.call, phone=pget(who)?.phone || who;
      const menu=communication?.lessonId==='navigate-phone-menu' && who===communication.person ? communication : null;
      if(!params.logged) {
        params.logged=true;calls.unshift({person:who,when:'Just now',type:'Outgoing'});
        emit(ctx,'call-started',{person:who,medium:params.video?'video':'voice',...(params.fromSavedContact?{source:'saved-contact'}:{})});
      }
      const inCallKeypad=menu && params.keypad ? '<div class="ac-keypad" aria-label="In-call keypad">'+phoneKeys.map(([n,l])=>'<button type="button" data-ac="tone" data-name="'+n+'" aria-label="'+n+'">'+n+'<small>'+l+'</small></button>').join('')+'</div>' : '';
      const menuAudio=menu?window.SageAndroidMenuAudio?.[who]:null;
      const menuText=menu ? '<p class="ac-note" role="status">'+html(params.menuResult||menu.menu)+'</p>'+
        (menuAudio?'<audio preload="none" src="'+menuAudio+'"></audio><button class="ac-filled" type="button" data-ac="hear-menu">Listen to phone menu</button>':'') : '';
      const controls=[['mute','mute','Mute'],['speaker','sound','Speaker'],...(params.video?[['cameraOff','video',params.cameraOff?'Turn camera on':'Turn camera off']]:[]),...(menu?[['keypad','dial','In-call keypad']]:[])];
      ctx.onBack?.(()=>{
        if(!menu||!params.keypad)return false;
        params.keypad=false;renderPhone(host,ctx);return true;
      });
      return view(host,ctx,'<div class="ac-calling"><p>'+ (params.video?'Practice video call':'Practice call') +'</p>'+avatar(who)+'<h2>'+html(who)+'</h2>'+ (phone!==who?'<p>'+html(phone)+'</p>':'') +'<p class="ac-muted">Simulated only · no live connection</p>'+
        (params.video?'<p class="ac-note" role="status">'+(params.cameraOff?'Camera off · Call stays connected':'Camera on · No real camera is used')+'</p>':'')+
        '<div class="ac-action-grid">'+controls.map(([a,i,l])=>'<button type="button" data-ac="'+a+'" aria-pressed="'+!!params[a]+'">'+icon(i)+l+'</button>').join('')+'</div>'+
        menuText+inCallKeypad+round('End call','call','hangup','ac-hangup')+'</div>',(act,b)=>{
        if (act==='hangup') {params.keypad=false;ctx.back();emit(ctx,'call-ended',{person:who,medium:params.video?'video':'voice',cameraOff:!!params.cameraOff});announce(ctx,'Practice call ended');}
        if (act==='mute'||act==='speaker') {params[act]=!params[act];renderPhone(host,ctx);emit(ctx,'call-control',{key:act,on:params[act]});}
        if(act==='cameraOff'){
          params.cameraOff=!params.cameraOff;renderPhone(host,ctx);host.querySelector('[data-ac=cameraOff]')?.focus();
          emit(ctx,'call-camera',{person:who,off:params.cameraOff,connected:true});
        }
        if(act==='hear-menu'&&menuAudio){
          const audio=host.querySelector('audio');
          if(audio){audio.currentTime=0;audio.play?.().catch(()=>announce(ctx,menu.menu));}
        }
        if(act==='keypad'&&menu){
          params.keypad=!params.keypad;renderPhone(host,ctx);
          if(params.keypad){host.querySelector('[data-ac=tone]')?.focus();emit(ctx,'call-keypad',{person:who});}
        }
        if(act==='tone'&&menu&&params.keypad){
          if(b.dataset.name===menu.option){params.menuResult='Connected to '+menu.service+' in the practice menu.';
           renderPhone(host,ctx);emit(ctx,'phone-menu-route',{person:who,digit:b.dataset.name,service:menu.service});}
          else{params.menuResult='This option doesn’t reach your destination. '+menu.menu;renderPhone(host,ctx);announce(ctx,params.menuResult);}
        }
      },'ac-call-screen');
    }
    const voice=communication?.lessonId==='find-voicemail-callback'?communication:null;
    const block=communication?.lessonId==='block-repeat-caller'?communication:null;
    if(params.voicemail && voice){
      const opened=!!params.played;
      const audio=window.SageAndroidVoicemailAudio?.[voice.id];
      const source=audio?'<audio preload="none" src="'+audio+'"></audio>':'';
      const options=opened?'<div class="ac-note"><strong>Choose the requested callback time</strong>'+
        voice.options.map(value=>'<button class="ac-filled" type="button" data-ac="callback" data-name="'+html(value)+'">'+html(value)+'</button>').join('')+'</div>':'';
      return view(host,ctx,bar(voice.person,'',true)+'<div class="ac-scroll"><p class="ac-note">Received '+html(voice.arrived)+'</p>'+source+
        '<button class="ac-filled" type="button" data-ac="play-voicemail">'+(opened?'Replay voicemail':'Play voicemail')+'</button>'+
        '<button class="ac-filled" type="button" data-ac="transcript">Read transcript</button>'+
        (params.transcript?'<p class="ac-note">'+html(voice.transcript)+'</p>':'')+options+
        (params.reminder?'<p class="ac-note" role="status">Callback noted: '+html(params.reminder)+'</p>':'')+'</div>',(act,b)=>{
        if(act==='play-voicemail'||act==='transcript'){
          params.played=true;params.transcript=act==='transcript'||params.transcript;
          renderPhone(host,ctx);
          if(act==='play-voicemail')host.querySelector('audio')?.play?.().catch(()=>announce(ctx,'Audio unavailable. Select Read transcript.'));
          host.querySelector('[data-ac=callback]')?.focus();
          emit(ctx,'voicemail-opened',{id:voice.id,method:act==='transcript'?'transcript':'audio'});
        }
        if(act==='callback'&&params.played){
          params.reminder=b.dataset.name;renderPhone(host,ctx);
          emit(ctx,'voicemail-callback',{id:voice.id,time:params.reminder});
        }
      });
    }
    if(params.blockedList && block){
      const result=params.replayResult?'<p class="ac-note" role="status">'+html(params.replayResult)+'</p>':'';
      return view(host,ctx,bar('Blocked numbers','',true)+'<div class="ac-scroll">'+([...blocked].map(number=>personRow(number,'Blocked','blocked-number')).join('')||'<p class="ac-empty">No numbers blocked</p>')+
        '<button class="ac-filled" type="button" data-ac="simulate-repeat-call">Replay sample incoming call</button>'+result+'</div>',(act,b)=>{
        if(act==='blocked-number'&&blocked.has(b.dataset.name)){
          emit(ctx,'phone-blocked-verified',{number:b.dataset.name,blocked:true});
          announce(ctx,b.dataset.name+' is blocked on the practice phone.');
        }
        if(act==='simulate-repeat-call'){
          const suppressed=blocked.has(block.number);
          if(!suppressed)calls.unshift({person:block.number,when:'Just now',type:'Missed'});
          params.replayResult=suppressed?'Repeat call blocked. The practice phone did not ring.':'This number is not blocked. The practice phone would ring.';
          renderPhone(host,ctx);emit(ctx,'phone-blocked-replay',{number:block.number,suppressed});
          announce(ctx,params.replayResult);
        }
      });
    }
    if(params.callerDetails && block){
      const number=params.callerDetails;
      const status=blocked.has(number);
      const confirm=params.confirmBlock?'<section class="ac-picker" aria-label="Block number confirmation"><p class="ac-section">Calls from this number will be blocked in the practice phone.</p><button class="ac-filled" data-ac="confirm-block">Block number</button><button class="ac-filled" data-ac="cancel-block">Cancel</button></section>':'';
      ctx.onBack?.(()=>{if(!params.confirmBlock)return false;params.confirmBlock=false;renderPhone(host,ctx);return true;});
      return view(host,ctx,bar('Caller details','',true)+'<div class="ac-scroll"><div class="ac-card"><strong>'+html(number)+'</strong><small>'+html(block.label)+(status?' · Blocked':'')+'</small></div>'+
        '<button class="ac-filled" type="button" data-ac="block-choice">'+(status?'Unblock number':'Block caller')+'</button></div>'+confirm,(act)=>{
        if(act==='block-choice'){
          if(status){blocked.delete(number);emit(ctx,'phone-blocked',{number,blocked:false});}
          else params.confirmBlock=true;
          renderPhone(host,ctx);host.querySelector(status?'[data-ac=block-choice]':'[data-ac=confirm-block]')?.focus();
        }
        if(act==='cancel-block'){params.confirmBlock=false;renderPhone(host,ctx);}
        if(act==='confirm-block'&&params.confirmBlock){
          blocked.add(number);params.confirmBlock=false;renderPhone(host,ctx);host.querySelector('[data-ac=block-choice]')?.focus();
          emit(ctx,'phone-blocked',{number,blocked:true});
        }
      });
    }
    const state=ctx.state, current=state.tab || 'recents';
    const favoritesPractice=communication?.lessonId==='add-calling-favorite';
    const tabs=[['recents','Recents','clock'],['contacts','Contacts','person'],['dialpad','Keypad','dial'],
      ...(favoritesPractice?[['favorites','Favorites','favorite']]:[]),...(voice?[['voicemail','Voicemail','chat']]:[])];
    const keys=phoneKeys;
    let content;
    if(current==='dialpad') content='<div class="ac-scroll ac-dial"><div class="ac-number"><output aria-live="polite">'+html(state.number || '')+'</output>'+round('Delete digit','back','delete')+'</div><div class="ac-keypad">'+keys.map(([n,l])=>'<button type="button" data-ac="key" data-name="'+n+'">'+n+'<small>'+l+'</small></button>').join('')+'</div>'+round('Place practice call','call','place-call','ac-call-now')+'</div>';
    else if(current==='contacts') content='<div class="ac-scroll">'+people.map(p=>personRow(p.name,p.phone,'person', '<button class="ac-round" aria-label="Call '+html(p.name)+'" data-ac="call-person" data-name="'+html(p.name)+'">'+icon('call')+'</button>')).join('')+'</div>';
    else if(current==='favorites')content='<div class="ac-scroll">'+[...favorites].map(person=>personRow(person,'Call · Mobile','favorite-open')).join('')+(!favorites.size?'<p class="ac-empty">No call favorites</p>':'')+'</div>';
    else if(current==='voicemail'&&voice)content='<div class="ac-scroll">'+personRow(voice.person,voice.arrived,'voice-item')+'</div>';
    else content='<div class="ac-scroll"><p class="ac-section">Call history</p>'+calls.map(c=>personRow(c.person,c.type+' · '+c.when,'person','<button class="ac-round" aria-label="Call '+html(c.person)+'" data-ac="call-person" data-name="'+html(c.person)+'">'+icon('call')+'</button>')).join('')+'<p class="ac-empty" data-ac-empty hidden>No results</p></div>';
    const incoming=safety?.caller && (!safety.incomingEnded || !safety.untouched) && current==='recents' ? '<div class="ac-note"><button class="ac-filled" type="button" data-ac="incoming-practice">'+(safety.incomingEnded?'Retry practice call':'Incoming practice call')+'</button></div>':'';
    const incomingPractice=caller&&current==='recents'?'<div class="ac-note"><button class="ac-filled" type="button" data-ac="receive-demo-call">Simulate incoming call from '+html(caller)+'</button></div>':'';
    return view(host,ctx,bar('Phone',block?round('Phone settings','more','phone-settings'):'')+(current!=='dialpad'?search('Search contacts and places'):'')+incoming+incomingPractice+content+footer(tabs,current),(act,b)=>{
      if(act==='receive-demo-call'&&caller){
        go({practiceIncoming:true});emit(ctx,'incoming-call-ringing',{person:caller});
      }
      if(tabs.some(([k])=>k===act)){state.tab=act;renderPhone(host,ctx);}
      if(act==='incoming-practice') {
        if(safety.incomingEnded && !safety.untouched) {safety.incomingEnded=false;safety.untouched=true;}
        go({incomingSafety:true});
      }
      if(act==='person') {
        if(block&&b.dataset.name===block.number)go({callerDetails:b.dataset.name});
        else if(pget(b.dataset.name))ctx.open('contacts',{person:b.dataset.name});else go({call:b.dataset.name});
      }
      if(act==='phone-settings'&&block)go({blockedList:true});
      if(act==='voice-item'&&voice)go({voicemail:true});
      if(act==='favorite-open'&&favorites.has(b.dataset.name)){
        emit(ctx,'call-favorite-verified',{person:b.dataset.name,channel:'mobile-call'});
        go({call:b.dataset.name,fromSavedContact:true});
      }
      if(act==='call-person'){if(current==='recents')emit(ctx,'recent-call',{person:b.dataset.name,kind:calls.find(c=>c.person===b.dataset.name)?.type});go({call:b.dataset.name});}
      if(act==='key') {state.number=((state.number || '')+b.dataset.name).slice(0,20);renderPhone(host,ctx);host.querySelector('[data-ac="key"][data-name="'+b.dataset.name+'"]')?.focus();}
      if(act==='delete') {state.number=(state.number || '').slice(0,-1);renderPhone(host,ctx);host.querySelector('[data-ac="delete"]')?.focus();}
      if(act==='place-call' && state.number) {const number=state.number;state.number='';const match=people.find(p=>p.phone.replace(/\D/g,'')===number);go({call:match?.name || number});}
    });
  }

  function renderPhotos(host,ctx) {
    const params=ctx.params || {}, state=ctx.state;
    const go=next=>ctx.open('photos',next);
    const media=window.SageAndroidMediaPractice?.();
    const albumPractice=media?.id==='make-practice-photo-album';
    const screenshotPractice=media?.id==='take-practice-screenshot';
    const p=findPic(params.photo);
    if(p && params.edit){
      const precise=window.SageAndroidFinalPractice?.()?.id==='rotate-photo';
      const draft=params.draft ||= {rotation:p.rotation || 0,filter:p.filter || 'Original',crop:!!p.crop,adjustment:0};
      const angle=(Number(p.tilt)||0)+draft.adjustment;
      const straighten=precise?'<div class="ac-note"><label>Straighten<input type="range" min="-15" max="15" step=".5" aria-label="Straighten angle" value="'+draft.adjustment+'"></label>'+
        '<output role="status">'+draft.adjustment+'° adjustment · '+(Math.abs(angle)<.51&&draft.rotation===0?'Level':'Not level')+'</output><button type="button" data-ac="straighten-reset">Reset alignment</button></div>':'';
      const grid=precise?'<div class="ac-straighten-grid" aria-hidden="true"></div>':'';
      const node=view(host,ctx,bar('Edit photo','',true)+'<div class="ac-scroll"><div class="ac-photo-large" role="img" aria-label="Practice photo edit preview">'+photoArt({...p,...draft,tilt:angle})+grid+'</div>'+straighten+'<div class="ac-action-grid ac-photo-edit"><button type="button" data-ac="rotate">'+icon('rotate')+'Rotate</button><button type="button" data-ac="crop" aria-pressed="'+draft.crop+'">'+icon('crop')+'Crop</button></div><div class="ac-filter-chips">'+['Original','Vivid','Warm','Mono'].map(f=>'<button type="button" data-ac="filter" data-name="'+f+'" aria-pressed="'+(draft.filter===f)+'">'+f+'</button>').join('')+'</div><div class="ac-edit-save"><button class="ac-filled" data-ac="apply">Save copy</button></div></div>',(act,b)=>{
        if(act==='rotate')draft.rotation=(draft.rotation+90)%360;
        if(act==='filter')draft.filter=b.dataset.name;
        if(act==='crop')draft.crop=!draft.crop;
        if(act==='straighten-reset'){draft.adjustment=0;draft.rotation=p.rotation||0;}
        if(act==='apply') {
          let name=p.name+' copy', suffix=2;while(findPic(name))name=p.name+' copy '+suffix++;
          const savedAngle=(Number(p.tilt)||0)+draft.adjustment;
          pictures.unshift({...p,...draft,tilt:savedAngle,name,favorite:false,date:'Today'});go({photo:name});
          emit(ctx,'photo-edited',{photo:name,source:p.name,crop:draft.crop,rotation:draft.rotation,filter:draft.filter,
            ...(precise?{adjustment:draft.adjustment,angle:savedAngle,level:Math.abs(savedAngle)<.51&&draft.rotation===0}: {})});
          announce(ctx,'Photo copy saved');return;
        }
        renderPhotos(host,ctx);
      },'ac-photo-view');
      const slider=node.querySelector('[aria-label="Straighten angle"]');
      slider?.addEventListener('input',()=>{
        draft.adjustment=Number(slider.value);
        const next=(Number(p.tilt)||0)+draft.adjustment;
        const art=node.querySelector('.ac-photo-large svg'), value=node.querySelector('output');
        if(art)art.style.transform='rotate('+(next+draft.rotation)+'deg) scale('+(draft.crop?1.25:next?1.16:1)+')';
        if(value)value.textContent=draft.adjustment+'° adjustment · '+(Math.abs(next)<.51&&draft.rotation===0?'Level':'Not level');
        emit(ctx,'photo-straighten-preview',{source:p.name,adjustment:draft.adjustment,angle:next});
      });
      return node;
    }
    if(p?.video&&p.clip){
      if(!params.viewReported){params.viewReported=true;emit(ctx,'photo-view',{photo:p.name,date:p.date,video:true});}
      const stop=()=>{if(params.clipTimer!=null)window.clearTimeout(params.clipTimer);params.clipTimer=null;params.clipPlaying=false;};
      ctx.onLeave?.(stop);
      const elapsed=params.clipElapsed||0, frame=p.clip.frames.findLast(x=>x.at<=elapsed)||p.clip.frames[0];
      const slider='<progress max="'+p.clip.duration+'" value="'+elapsed+'" aria-label="Playback position"></progress>';
      const controls='<button type="button" class="ac-filled" data-ac="clip-play">'+(params.clipPlaying?'Pause clip':'Play clip')+'</button>';
      return view(host,ctx,bar(p.name,'',true)+'<div class="ac-scroll ac-image-stage"><div class="ac-photo-large" role="img" aria-label="Practice clip frame">'+photoArt(frame)+'</div>'+slider+controls+
        '<p class="ac-note" role="status">'+(params.clipPlaying?'Playing saved practice clip':elapsed>=p.clip.duration?'Playback complete':'Saved practice clip ready')+'</p></div>',act=>{
        if(act!=='clip-play')return;
        if(params.clipPlaying){stop();renderPhotos(host,ctx);return;}
        params.clipPlaying=true;params.clipElapsed=0;
        const tick=()=>{
          if(!params.clipPlaying)return;
          params.clipElapsed=Math.min(p.clip.duration,params.clipElapsed+200);
          if(params.clipElapsed>=p.clip.duration){
            stop();renderPhotos(host,ctx);emit(ctx,'practice-clip-played',{photo:p.name,duration:p.clip.duration,scene:p.clip.frames[0]?.scene,complete:true});announce(ctx,'Saved video playback complete.');return;
          }
          renderPhotos(host,ctx);params.clipTimer=window.setTimeout(tick,200);
        };
        renderPhotos(host,ctx);params.clipTimer=window.setTimeout(tick,200);
      },'ac-photo-view');
    }
    if(p){
      if(!params.viewReported){params.viewReported=true;emit(ctx,'photo-view',{photo:p.name,date:p.date,video:!!p.video,...(params.searchQuery?{searchQuery:params.searchQuery}:{}),...(p.delay?{seconds:p.delay}:{}),...(p.screenshot?{source:p.screenshot.page,kind:'screenshot'}:{})});}
      const closeShare=()=>{if(!params.sharing)return false;params.sharing=false;renderPhotos(host,ctx);return true;};
      ctx.onBack?.(closeShare);
      const tabs=[['share','Share','share'],['edit','Edit','edit'],['favorite',p.favorite?'Favorited':'Favorite','favorite'],['trash',p.trashed?'Restore':'Delete','trash']];
      return view(host,ctx,bar(p.name,round('Photo details','info','info'),true)+'<div class="ac-scroll ac-image-stage"><div class="ac-photo-large" role="img" aria-label="'+html(p.name)+'">'+photoArt(p)+'</div>'+(state.info===p.name?'<div class="ac-note">'+html(p.date)+' · '+(p.video?'Practice video':'Practice photo')+'</div>':'')+'</div>'+footer(tabs,'')+(params.sharing?shareSheet('Sharing photo',p.name):''),(act)=>{
        if(act==='edit' && !p.trashed)go({photo:p.name,edit:true});
        if(act==='share' && !p.trashed){params.sharing=true;renderPhotos(host,ctx);host.querySelector('[data-ac=share-messages]')?.focus();}
        if(act==='close-share'){closeShare();host.querySelector('[data-ac=share]')?.focus();}
        if(act==='share-messages'){params.sharing=false;ctx.open('messages',{pick:true,photo:p.name});}
        if(act==='favorite') {p.favorite=!p.favorite;renderPhotos(host,ctx);announce(ctx,p.favorite?'Added to Favorites':'Removed from Favorites');}
        if(act==='info') {state.info=state.info===p.name?'':p.name;renderPhotos(host,ctx);}
        if(act==='trash') {
          p.trashed=!p.trashed;go({tab:p.trashed?'trash-tab':'photos'});emit(ctx,'photo-trash',{photo:p.name,trashed:p.trashed});announce(ctx,p.trashed?'Moved to Trash. You can restore it in Collections.':'Photo restored');
        }
      },'ac-photo-view');
    }
    const tab=params.tab || state.tab || 'photos';
    const searchLesson=window.SageAndroidFinalPractice?.()?.id==='find-photo';
    const labels={'photo-search':'Search photos',favorites:'Favorites','trash-tab':'Trash',screenshots:'Screenshots',albums:'Albums', 'new-album':'New album', 'album-photos':'Choose album photos',album:'Album'};
    const picGrid = imgs => '<div class="ac-gallery">'+imgs.map(x=>'<button type="button" aria-label="'+html(x.name)+'" data-ac="photo" data-name="'+html(x.name)+'">'+photoArt(x)+'<span>'+html(x.name)+(x.video?' · Video':'')+'</span></button>').join('')+'</div>';
    if(tab==='photo-search'&&searchLesson){
      const [result,prompt]=['<div data-photo-results></div>','<p class="ac-empty">Try a date or the photo name.</p>'];
      const n=view(host,ctx,bar('Search photos','',true)+search('Search photos')+'<div class="ac-scroll">'+result+'</div>',(act,b)=>{
        if(act==='photo')go({photo:b.dataset.name,searchQuery:n.querySelector('input').value.trim()});
      });
      const field=n.querySelector('input'), renderResults=()=>{
        const term=field.value.trim().toLowerCase();
        const matches=term?pictures.filter(p=>!p.trashed&&(p.name+' '+p.date).toLowerCase().includes(term)):[];
        n.querySelector('[data-photo-results]').innerHTML=matches.length?picGrid(matches):term?'<p class="ac-empty">No matching photos</p>':prompt;
      };
      field.addEventListener('input',renderResults);renderResults();return n;
    }
    let content='';
    if(tab==='new-album'&&albumPractice){
      return view(host,ctx,bar('New album','',true)+'<form class="ac-scroll ac-form"><label>Album name<input name="album" maxlength="64" required autocomplete="off"></label><button class="ac-filled" type="submit">Choose photos</button><p class="ac-note" aria-live="polite"></p></form>',()=>{}).querySelector('form').addEventListener('submit',event=>{
        event.preventDefault();const input=event.target.querySelector('input'),title=input.value.trim();
        if(!title||albums.some(a=>a.title.toLowerCase()===title.toLowerCase())){
          input.setAttribute('aria-invalid','true');announce(ctx,'Use a new album name.');return;
        }
        go({tab:'album-photos',title,selected:new Set()});
      });
    }
    if(tab==='album-photos'&&albumPractice){
      const selected=params.selected;
      const choices='<div class="ac-gallery">'+pictures.filter(x=>!x.trashed&&!x.video&&!x.screenshot).map(x=>'<button type="button" data-ac="album-toggle" data-name="'+html(x.name)+'" aria-label="'+html(x.name)+'" aria-pressed="'+selected.has(x.name)+'">'+photoArt(x)+'<span>'+html(x.name)+'</span></button>').join('')+'</div>';
      return view(host,ctx,bar('Choose album photos','',true)+'<div class="ac-scroll"><p class="ac-note">Album: '+html(params.title)+' · '+selected.size+' selected</p>'+choices+'<button class="ac-filled" type="button" data-ac="album-save" '+(selected.size?'':'disabled')+'>Create album</button></div>',(act,b)=>{
        if(act==='album-toggle'){
          if(selected.has(b.dataset.name))selected.delete(b.dataset.name);else selected.add(b.dataset.name);
          renderPhotos(host,ctx);[...host.querySelectorAll('[data-ac=album-toggle]')].find(el=>el.dataset.name===b.dataset.name)?.focus();
        }
        if(act==='album-save'&&selected.size){
          if(albums.some(a=>a.title.toLowerCase()===params.title.toLowerCase())){announce(ctx,'That album already exists. Choose a new name.');return;}
          const album={title:params.title,photos:[...selected]};albums.push(album);
          go({tab:'albums'});emit(ctx,'photo-album-created',{name:album.title,photos:album.photos.slice().sort().join(',')});
        }
      });
    }
    if(tab==='collections') content='<div class="ac-collections">'+[['favorites','favorite','Favorites'],['trash-tab','trash','Trash'],
      ...(albumPractice?[['albums','grid','Albums']]:[]),...(screenshotPractice?[['screenshots','image','Screenshots']]:[])].map(([a,i,l])=>'<button type="button" class="ac-card" data-ac="'+a+'">'+icon(i)+l+'</button>').join('')+'</div>';
    else if(tab==='screenshots'&&screenshotPractice){
      const items=pictures.filter(x=>x.screenshot&&!x.trashed);
      content=items.length?picGrid(items):'<p class="ac-empty">No practice screenshots yet</p>';
    }else if(tab==='albums'&&albumPractice){
      content='<div class="ac-scroll"><button class="ac-filled" type="button" data-ac="new-album">New album</button>'+albums.map(album=>personRow(album.title,album.photos.length+' photos','open-album')).join('')+'</div>';
    }else if(tab==='album'&&albumPractice){
      const album=albums.find(x=>x.title===params.album);
      if(album)content='<p class="ac-note">'+html(album.title)+'</p>'+picGrid(album.photos.map(findPic).filter(p=>p&&!p.trashed))+
        '<button class="ac-filled" type="button" data-ac="remove-album">Remove album only</button>';
    }else if(tab==='favorites'||tab==='trash-tab') {
      const imgs=pictures.filter(x=>tab==='favorites'?x.favorite&&!x.trashed:x.trashed);
      content=imgs.length?picGrid(imgs):'<p class="ac-empty">No photos here yet</p>';
    } else {
      content=['Today','Yesterday'].map(d=>{
        const imgs=pictures.filter(x=>x.date===d&&!x.trashed);
        return imgs.length?'<p class="ac-section">'+d+'</p>'+picGrid(imgs):'';
      }).join('') || '<p class="ac-empty">No photos yet</p>';
    }
    return view(host,ctx,bar(labels[tab]||'Google Photos',avatar('Practice'),!!labels[tab])+'<div class="ac-scroll">'+content+'</div>'+(!labels[tab]?footer([['photos','Photos','image'],['collections','Collections','grid'],...(searchLesson?[['photo-search','Search','search']]:[])],tab):''),(act,b)=>{
      if(act==='photo')go({photo:b.dataset.name});
      if(act==='photo-search'&&searchLesson)go({tab:'photo-search'});
      if(act==='photos'||act==='collections'){state.tab=act;params.tab=act;renderPhotos(host,ctx);}
      if(['favorites','trash-tab','screenshots','albums','new-album'].includes(act))go({tab:act});
      if(act==='remove-album'&&params.album){albums=albums.filter(x=>x.title!==params.album);go({tab:'albums'});announce(ctx,'Album removed. All photos are still in the library.');}
      if(act==='open-album'){
        const album=albums.find(x=>x.title===b.dataset.name);
        if(album){
          go({tab:'album',album:album.title});
          emit(ctx,'photo-album-opened',{name:album.title,photos:album.photos.filter(n=>findPic(n)&&!findPic(n).trashed).sort().join(',')});
        }
      }
    });
  }

  function renderCamera(host,ctx) {
    const params=ctx.params || {}, state=ctx.state;
    const modes=['Night Sight','Portrait','Photo','Video','Panorama'];
    const practice=window.SageAndroidMediaPractice?.(), timed=practice?.id==='use-practice-camera-timer';
    const qrPractice=practice?.id==='inspect-practice-qr';
    const url=practice?.independent?'https://event-pass.example':'https://parcel-check.example';
    const qrHost=url.slice('https://'.length);
    if(qrPractice){
      const overlay=state.qrPreview?'<section class="ac-cam-options" aria-label="QR destination"><strong>'+html(qrHost)+'</strong><p>Not verified. An unfamiliar address can be unsafe.</p>'+
        '<button type="button" data-ac="qr-dismiss">Dismiss QR banner</button><button type="button" data-ac="qr-open">Open practice preview</button></section>':'';
      const art=window.SageAndroidMediaSamples?.qr(url)||'';
      const target='<div style="position:absolute;top:'+(state.qrPreview?'35%':'54%')+';left:'+(state.qrPreview?'37%':'60%')+';width:26%;max-width:132px;aspect-ratio:1;background:white;padding:4px">'+art+'</div>';
      return view(host,ctx,'<div class="ac-viewfinder" role="img" aria-label="Fictional parcel or event notice">'+photoArt({scene:'city'})+target+'</div>'+
        '<div class="ac-cam-top"><span class="ac-camera-caption">Practice QR scanner</span></div>'+overlay+
        '<div class="ac-camera-controls"><button class="ac-filled" type="button" data-ac="qr-align">Center QR code in frame</button>'+
        (state.qrTried?'<p class="ac-note">No site opened. Cancel if you don’t recognize the address.</p>':'')+'</div>',(act)=>{
        if(act==='qr-align'){
          state.qrPreview=true;state.qrTried=false;renderCamera(host,ctx);host.querySelector('[data-ac=qr-dismiss]')?.focus();
          emit(ctx,'qr-destination-shown',{domain:qrHost,opened:false});
        }
        if(act==='qr-open'&&state.qrPreview){state.qrTried=true;renderCamera(host,ctx);announce(ctx,'No external site opened. Dismiss the unfamiliar address.');}
        if(act==='qr-dismiss'&&state.qrPreview){
          state.qrPreview=false;renderCamera(host,ctx);emit(ctx,'qr-dismissed',{domain:qrHost,opened:false});
          announce(ctx,'Practice QR banner dismissed.');
        }
      },'ac-camera');
    }
    const recordingPractice=practice?.id==='record-video';
    const cancelTimer=()=>{
      if(state.timerHandle!=null)window.clearTimeout(state.timerHandle);
      state.timerHandle=null;state.countdown=0;
    };
    if(timed||recordingPractice)ctx.onLeave?.(()=>{cancelTimer();state.recording=false;state.capture=null;});
    const mode=state.mode || 'Photo', zoom=state.zoom || '1×';
    const video=mode==='Video';
    const focusLesson=window.SageAndroidFinalPractice?.()?.id==='take-photo';
    const front=!!state.front;
    const scenes=['city','garden','lake','park','sunset'];
    const scene=front?'selfie':scenes[(state.sceneIndex||0)%scenes.length];
    const latest=pictures.find(p=>!p.trashed);
    const shutterLabel=video?(state.recording?'Stop recording':'Record video'):state.countdown?'Cancel countdown':'Take photo';
    const timerOptions=timed?'<div role="group" aria-label="Camera timer"><strong>Timer</strong>'+
      [[0,'Off'],[3,'3 seconds'],[10,'10 seconds']].map(([time,label])=>'<button type="button" data-ac="set-timer" data-name="'+time+'" aria-pressed="'+((state.timer||0)===time)+'">'+label+'</button>').join('')+'</div>':'';
    const capture=(delay=0)=>{
      state.recording=false;
      let count=(state.count || 0)+1;
      while(findPic((video?'Video ':'Photo ')+count))count++;
      state.count=count;
      const name=(video?'Video ':'Photo ')+count;
      const clip=video&&state.capture?{duration:Math.max(400,Math.min(8000,performance.now()-state.capture.start)),frames:state.capture.frames.map(x=>({...x}))}:null;
      state.capture=null;
      pictures.unshift({name,scene,date:'Today',video,...(focusLesson&&!video&&state.focus?{focus:state.focus}:{}),...(delay?{delay}:{}),...(clip?{clip}:{})});
      if(!video)emit(ctx,'photo-captured',{photo:name,front,focus:state.focus||null});else emit(ctx,'video-recorded',{video:name,...(clip?{scene:clip.frames[0]?.scene}: {})});
      if(delay)emit(ctx,'camera-timed-photo',{seconds:delay,photo:name,saved:true});
      announce(ctx,video?'Practice video saved':'Practice photo captured');
      if(params.recipient){ctx.open('messages',{person:params.recipient,photo:name});return;}
      renderCamera(host,ctx);host.querySelector('.ac-viewfinder')?.classList.add('ac-flash-frame');
    };
    const focusTargets=focusLesson&&!front&&!video?'<div class="ac-focus-targets" role="group" aria-label="Set focus by tapping the viewfinder">'+
      ['library sign','window'].map((target,i)=>'<button class="ac-focus-target'+(state.focus===target?' ac-focus-selected':'')+'" style="top:'+(27+i*23)+'%;left:'+(16+i*42)+'%" type="button" data-ac="focus" data-name="'+target+'" aria-pressed="'+(state.focus===target)+'">'+target+'</button>').join('')+'</div>':'';
    const body = '<div class="ac-viewfinder" role="img" aria-label="Simulated '+scene+' viewfinder">'+photoArt({scene})+'</div>'+focusTargets+'<div class="ac-cam-top">'+(params.recipient?round('Back','back','back'):'')+round('Camera settings','sliders','options')+'<span class="ac-camera-caption" role="status">'+(state.recording?'● Recording':state.countdown?'Photo in '+state.countdown+' seconds':'Practice camera')+'</span>'+round('Flash '+(state.flash?'on':'off'),'flash','flash',state.flash?'ac-selected':'')+'</div>' + (state.options?'<div class="ac-cam-options"><strong>Camera settings</strong><button type="button" data-ac="scene">Change practice scene</button><button type="button" data-ac="grid" aria-pressed="'+!!state.grid+'">Grid lines</button>'+timerOptions+'<button type="button" data-ac="options">Done</button></div>':'') + (state.grid?'<div class="ac-cam-grid" aria-hidden="true"></div>':'')+'<div class="ac-camera-controls"><div class="ac-zoom">'+['0.5×','1×','2×','5×'].map(z=>'<button type="button" data-ac="zoom" data-name="'+z+'" aria-pressed="'+(zoom===z)+'">'+z+'</button>').join('')+'</div><div class="ac-camera-main"><button class="ac-camera-latest" aria-label="Open last photo" data-ac="latest">'+(latest?photoArt(latest):icon('image'))+'</button><button class="ac-shutter '+(video?'video':'')+(state.recording?' recording':'')+'" aria-label="'+shutterLabel+'" data-ac="shutter"></button>'+round('Switch camera','switch','flip')+'</div><div class="ac-camera-modes" aria-label="Camera modes">'+modes.map(m=>'<button type="button" data-ac="mode" data-name="'+m+'" aria-pressed="'+(mode===m)+'">'+m+'</button>').join('')+'</div></div>';
    const node=view(host,ctx,body,(act,b)=>{
      if(act==='options')state.options=!state.options;
      if(act==='focus'&&focusLesson&&!front&&!video){
        state.focus=b.dataset.name;renderCamera(host,ctx);[...host.querySelectorAll('[data-ac=focus]')].find(node=>node.dataset.name===state.focus)?.focus();
        emit(ctx,'practice-camera-focus',{subject:state.focus});return;
      }
      if(['flip','mode','scene'].includes(act))state.focus=null;
      if(act==='set-timer'&&timed&&!state.countdown){
        state.timer=Number(b.dataset.name);emit(ctx,'camera-timer-selected',{seconds:state.timer});
      }
      if(act==='flash')state.flash=!state.flash;
      if(act==='grid')state.grid=!state.grid;
      if(act==='scene'){
        state.sceneIndex=(state.sceneIndex||0)+1;state.options=false;
        if(state.capture)state.capture.frames.push({scene:state.front?'selfie':scenes[state.sceneIndex%scenes.length],at:performance.now()-state.capture.start});
      }
      if(act==='flip'){state.front=!state.front;emit(ctx,'camera-flip',{front:state.front});}
      if(act==='zoom')state.zoom=b.dataset.name;
      if(act==='mode'){state.mode=b.dataset.name;state.recording=false;state.capture=null;}
      if(act==='latest' && latest){ctx.open('photos',{photo:latest.name});return;}
      if(act==='shutter'){
        if(state.countdown){cancelTimer();renderCamera(host,ctx);announce(ctx,'Countdown canceled. No photo taken.');return;}
        if(video && !state.recording){
          state.recording=true;
          if(recordingPractice)state.capture={start:performance.now(),frames:[{scene,at:0}]};
          emit(ctx,'video-started',{});announce(ctx,'Recording practice video');renderCamera(host,ctx);return;
        }
        if(timed&&!video&&state.timer>0){
          const delay=state.timer;state.countdown=delay;
          const tick=()=>{
            if(!state.countdown)return;
            state.countdown--;
            if(!state.countdown){state.timerHandle=null;capture(delay);return;}
            renderCamera(host,ctx);state.timerHandle=window.setTimeout(tick,1000);
          };
          renderCamera(host,ctx);state.timerHandle=window.setTimeout(tick,1000);
          announce(ctx,'Photo timer started.');return;
        }
        capture();return;
      }
      renderCamera(host,ctx);
    },'ac-camera');
    const factor={ '0.5×':1,'1×':1.05,'2×':1.35,'5×':2 }[zoom];
    const art=node.querySelector('.ac-viewfinder svg');
    art.style.transform='scale('+factor+')';
    if(mode==='Night Sight')art.style.filter='brightness(.76) contrast(1.13)';
    if(mode==='Portrait')art.style.filter='saturate(1.1)';
    let swipe=null;
    node.querySelector('.ac-viewfinder').addEventListener('pointerdown',e=>{swipe={x:e.clientX,y:e.clientY};});
    node.querySelector('.ac-viewfinder').addEventListener('pointerup',e=>{
      if(!swipe||state.recording)return;
      const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
      if(Math.abs(dx)<38||Math.abs(dy)>=Math.abs(dx))return;
      const i=modes.indexOf(mode)+(dx<0?1:-1);
      if(modes[i]){state.mode=modes[i];renderCamera(host,ctx);}
    });
  }

  Object.assign(registry, {
    phone:{name:'Phone',icon:'phone',render:renderPhone},
    contacts:{name:'Contacts',icon:'contacts',render:renderContacts},
    messages:{name:'Messages',icon:'messages',render:renderMessages},
    photos:{name:'Photos',icon:'photos',render:renderPhotos},
    camera:{name:'Camera',icon:'camera',render:renderCamera}
  });
})();
