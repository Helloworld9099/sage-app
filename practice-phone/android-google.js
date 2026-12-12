(() => {
  'use strict';
  const registry = window.SageAndroidApps ||= {};
  const sites = [
    {id:'welcome',title:'Welcome',url:'welcome.sage.example',eyebrow:'SAGE PRACTICE WEB',headline:'A little practice goes a long way.',body:'This is a sample web page. You can search, visit another practice page, or switch tabs without leaving SAGE.'},
    {id:'library',title:'Library',url:'library.sage.example',eyebrow:'RIVERFRONT LIBRARY',headline:'Good things to discover.',body:'Your neighborhood library is open Monday through Saturday, 10 AM to 6 PM.',extra:'Free Wi-Fi, books, community workshops, and technology help.'},
    {id:'weather',title:'Weather',url:'weather.sage.example',eyebrow:'RIVERFRONT WEATHER',headline:'74° and sunny',body:'A bright afternoon with a light breeze. The evening cools down to 63°.'}
  ];
  const outingPages=[
    {id:'outing-library',title:'Upcoming library outing',url:'library-events.sage.example'},
    {id:'outing-park',title:'Park events',url:'park-events.sage.example'},
  ];
  const destinations = [
    {name:'Riverfront Library',label:'Public library · 0.6 mi',address:'120 Riverfront Walk',type:'Library',time:{driving:5,walking:12,cycling:7},distance:{driving:'0.8 mi',walking:'0.6 mi',cycling:'0.7 mi'}},
    {name:'Oak Street Park',label:'City park · 0.9 mi',address:'45 Oak Street',type:'Park',time:{driving:7,walking:18,cycling:9},distance:{driving:'1.1 mi',walking:'0.9 mi',cycling:'1.0 mi'}},
    {name:'Central Community Center',label:'Community center · 1.2 mi',address:'20 Central Avenue',type:'Community center',time:{driving:9,walking:24,cycling:12},distance:{driving:'1.5 mi',walking:'1.2 mi',cycling:'1.3 mi'}}
  ];
  const apps = [
    {id:'pocket-weather',name:'Pocket Weather',developer:'Sage Studio',icon:'☀',className:'weather',category:'Weather',desc:'A simple local forecast with big, easy-to-read temperatures.',mock:'74° and sunny',stars:'4.6'},
    {id:'garden-notes',name:'Garden Notes',developer:'Sage Studio',icon:'♧',className:'garden',category:'Lifestyle',desc:'Keep track of watering days and favorite plants.',mock:'Water the basil',stars:'4.4'},
    {id:'daily-puzzle',name:'Daily Puzzle',developer:'Sage Studio',icon:'▦',className:'puzzle',category:'Games',desc:'Try a new, gentle brain teaser each day.',mock:'Today’s puzzle',stars:'4.2'}
  ];
  const icons = {
    back:'M19 12H5m7-7-7 7 7 7',search:'M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',close:'m6 6 12 12M18 6 6 18',
    plus:'M12 5v14M5 12h14',more:'M12 4v.1M12 12v.1M12 20v.1',home:'m3 11 9-8 9 8v10h-6v-6H9v6H3z',place:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
    route:'m3 12 9-9 9 9-9 9-9-9Zm6 3v-5h6m-3-3 3 3-3 3', car:'M4 11 6 5h12l2 6v7H4zm1 0h14M7 18v3m10-3v3M7 14h1m8 0h1',
    walk:'m12 8 2-3h.01M7 22l4-7 1-6 4 4h4m-9 2 5 7M5 13l3-3 4-1',bike:'M9 17a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm14 0a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM5 17l6-9 4 5m-2-7h4l2 11',target:'M12 2v4m0 12v4M2 12h4m12 0h4m1 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z', bag:'M5 8h14l2 13H3zM9 9V6a3 3 0 0 1 6 0v3',grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z'
  };
  function svg(name) {
    const ns='http://www.w3.org/2000/svg', el=document.createElementNS(ns,'svg'), p=document.createElementNS(ns,'path');
    el.setAttribute('viewBox','0 0 24 24'); el.setAttribute('aria-hidden','true');
    p.setAttribute('d',icons[name] || ''); p.setAttribute('fill','none'); p.setAttribute('stroke','currentColor');
    p.setAttribute('stroke-width',name==='more'?'3':'1.8'); p.setAttribute('stroke-linecap','round'); p.setAttribute('stroke-linejoin','round'); el.append(p); return el;
  }
  function node(tag,cls,content) {
    const out=document.createElement(tag); if(cls) out.className=cls;
    if(content!=null) out.append(typeof content==='string'?document.createTextNode(content):content);
    return out;
  }
  function add(target,...children) { target.append(...children.filter(Boolean)); return target; }
  function btn(label,fn,cls='',visual=null) {
    const out=node('button','ag-button '+cls,visual||label); out.type='button';
    if(visual) out.setAttribute('aria-label',label);
    out.addEventListener('click',fn); return out;
  }
  function icon(label,name,fn) {return btn(label,fn,'ag-icon',svg(name));}
  function inputForm(label,placeholder,value,onSubmit,fnChange) {
    const form=node('form','ag-input-form'), input=node('input','ag-entry');
    input.type='search'; input.autocomplete='off'; input.placeholder=placeholder; input.value=value||'';
    input.setAttribute('aria-label',label); input.setAttribute('enterkeyhint','search');
    if(fnChange) input.addEventListener('input',()=>fnChange(input.value));
    form.addEventListener('submit',e=>{e.preventDefault(); onSubmit(input.value.trim());});
    const search=node('button','ag-icon ag-submit',svg('search')); search.type='submit'; search.setAttribute('aria-label','Search');
    return {form:add(form,input,search),input};
  }
  function module(host,cls) {
    host.replaceChildren();
    const root=node('section','ag-app ag-'+cls); host.append(root); return root;
  }
  function report(ctx,type,detail,notice) {
    ctx.emit?.(type,detail);
    if(notice) ctx.announce?.(notice);
  }
  function top(back,title) { return add(node('header','ag-top'),back ? icon('Back','back',back):null,node('div','ag-top-title',title)); }
  function focus(el) { if(el.isConnected)el.focus({preventScroll:true}); }
  function matching(items,query,text) {
    const needle=query.toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/$/,'').trim();
    if(!needle) return items;
    return items.filter(x=>text(x).toLowerCase().includes(needle) || needle.split(/\s+/).every(word=>text(x).toLowerCase().includes(word)));
  }

  registry.chrome={name:'Chrome',render(host,ctx){
    const s=ctx.state;
    const safety=window.SageAndroidSafetyCase?.();
    const media=window.SageAndroidMediaPractice?.();
    const readerPractice=media?.id==='use-practice-reader';
    const linkPractice=media?.id==='inspect-practice-link';
    const localLink=media?.independent
      ? {label:'Neighborhood weather alert',host:'weather-notify.example'}
      : {label:'Library event signup',host:'ticket-share.example'};
    const documentPractice=window.SageAndroidDocumentPractice?.()?.id==='print-web-page-pdf';
    const warning=safety?.warning ? {id:'safety-warning',title:safety.warning,url:'notice.sage.example',eyebrow:'ON-PAGE MESSAGE',headline:safety.headline} : null;
    const known=safety?.store ? {id:'safety-store',title:safety.store,url:'orders.sage.example',eyebrow:'SAVED SHORTCUT · PRACTICE STORE',headline:safety.store,body:'Open your original order from the store account.'}
      : safety?.service ? {id:'safety-service',title:safety.service,url:'account.sage.example',eyebrow:'SAVED SHORTCUT · PRACTICE ACCOUNT',headline:safety.service,body:'Check activity without entering or sharing a verification code.'}
      : null;
    const bank=safety?.payment ? {id:'safety-bank',title:safety.bank,url:'bank.sage.example',eyebrow:'SAVED SHORTCUT · PRACTICE BANK',headline:safety.bank,body:'Review only the sample account activity.'}:null;
    const isOuting=window.SageAndroidFinalPractice?.()?.id==='library-outing';
    const pages=[...sites,...(isOuting?outingPages:[]),...(known?[known]:[]),...(warning?[warning]:[]),...(bank?[bank]:[])];
    const getPage=id=>pages.find(x=>x.id===id);
    s.tabs ||= window.SageAndroidFinalPractice?.()?.id==='tabs'?[{id:1,stack:['welcome'],at:0}]:[{id:1,stack:[warning?.id||'welcome'],at:0},{id:2,stack:['library'],at:0}];
    if(safety?.payment && !s.paymentHandled)s.paymentOpen ??= true;
    s.active ??=1; s.serial ??=2;
    const finishPayment=render=>{
      s.paymentOpen=false;s.paymentHandled=true;render();
      ctx.emit?.('payment-dismissed',{merchant:safety.payment,authorized:false});
      ctx.announce?.('Practice payment dismissed. No charge was made.');
    }; s.bookmarks ??=[];
    const render=(focusAddress=false)=>{
      const app=module(host,'chrome'), active=s.tabs.find(x=>x.id===s.active), current=active?.stack[active.at];
      if(s.paymentOpen && bank){
        const sheet=add(node('div','ag-scroll ag-web'),node('p','ag-eyebrow','SIMULATED PAYMENT · NOTHING WILL BE CHARGED'),node('h2','','Unexpected payment confirmation'),
          node('p','',safety.payment+' · '+safety.amount),
          btn('Approve payment',()=>{s.paymentTried=true;render();ctx.announce?.('No payment was authorized. Do not approve an unknown charge.');},'ag-button ag-tonal'),
          btn('Cancel payment',()=>finishPayment(render),'ag-button ag-primary'),
          s.paymentTried?node('p','ag-muted','No payment was authorized. Cancel to leave the request.'):null);
        sheet.setAttribute('role','group');sheet.setAttribute('aria-label','Practice payment confirmation');
        app.append(sheet);return;
      }
      const page=getPage(current);
      const outing=isOuting;
      const event=page?.id==='outing-library'?{title:'Library visit',time:'10:00',location:'Riverfront Library',address:'120 Riverfront Walk',remind:'9:00 AM',timeLabel:'10:00 AM'}:
        page?.id==='outing-park'?{title:'Park visit',time:'14:00',location:'Oak Street Park',address:'45 Oak Street',remind:'1:00 PM',timeLabel:'2:00 PM'}:null;
      if(media?.id==='take-practice-screenshot'&&page&&sites.includes(page)){
        app.dataset.practicePage=page.id;app.dataset.practiceTitle=page.headline;
      }
      if(s.reader && readerPractice && page){
        const body=node('div','ag-scroll ag-web');
        const scale=()=>s.readerScale?.[page.id]||100;
        const size=(delta)=>{
          const updated=Math.min(180,Math.max(100,scale()+delta));
          s.readerScale ??={};s.readerScale[page.id]=updated;
          render();host.querySelector('[data-reader-size="'+delta+'"]')?.focus();
          ctx.emit?.('reader-size',{page:page.id,scale:updated,systemUnchanged:true});
        };
        const reading=add(node('article','ag-pad'),node('p','ag-eyebrow','READING MODE'),node('h2','',page.headline),node('p','',page.body),page.extra?node('p','',page.extra):null);
        reading.style.fontSize=scale()+'%';reading.setAttribute('data-reader-scale',String(scale()));
        const small=btn('Smaller text',()=>size(-20),'ag-tonal'),large=btn('Larger text',()=>size(20),'ag-tonal');
        small.setAttribute('data-reader-size','-20');large.setAttribute('data-reader-size','20');
        add(app,top(()=>{s.reader=false;render();},'Reading mode'),add(body,add(node('div','ag-store-actions'),small,large,node('p','ag-muted',scale()+'%')),reading));
        return;
      }
      if(s.webPrint && documentPractice) {
        const selected=s.webPrint, printBody=node('div','ag-scroll ag-web');
        const back=()=>{s.webPrint=null;render();};
        if(!selected.preview){
          add(app,top(back,'Sharing '+selected.title),add(printBody,node('p','ag-muted','Keep a local PDF copy, or copy just the link.'),
            btn('Copy link',()=>{ctx.workspace?.copy('https://'+selected.url);back();ctx.emit?.('browser-link-copied',{page:selected.id});ctx.announce?.('Practice link copied. No PDF was created.');},'ag-link'),
            btn('Print',()=>{selected.preview=true;render();host.querySelector('[aria-label="PDF filename"]')?.focus();},'ag-primary')));
          return;
        }
        const filename=selected.id==='library'?'Library Hours.pdf':selected.id==='weather'?'Neighborhood Weather.pdf':selected.title+'.pdf';
        const form=inputForm('PDF filename','PDF filename',filename,name=>{
          const record=ctx.workspace?.savePdf({name,category:'Downloads',heading:selected.headline,preview:[selected.body,selected.extra].filter(Boolean).join('\n'),source:'print'});
          if(!record){ctx.announce?.('Choose a new filename ending in .pdf. Nothing was replaced.');return;}
          back();ctx.emit?.('web-pdf-saved',{page:selected.id,name:record.name,mime:record.mime,folder:record.category});
          ctx.announce?.('PDF saved to Downloads on the practice phone.');
        });
        form.form.querySelector('[aria-label=Search]')?.setAttribute('aria-label','Save as PDF');
        add(app,top(back,'Save as PDF'),add(printBody,node('h2','','Print preview'),node('h3','',selected.headline),node('p','',selected.body),node('p','ag-muted','Save to Downloads'),form.form));
        return;
      }
      if(window.SageAndroidFinalPractice?.()?.id==='tabs' && s.lessonOriginalTab===undefined)s.lessonOriginalTab=s.tabs[0].id;
      const newTab=(via)=>{
        s.tabs.push({id:++s.serial,stack:['welcome'],at:0});
        s.active=s.serial;s.chromeView='page';
        if(s.lessonOriginalTab!==undefined && via==='tabs')s.lessonNewTab=s.active;
        render(true);ctx.emit?.('chrome-tab-new',{id:s.active,via});
      };
      const navigate=(to)=>{ if(!active) return; active.stack.splice(active.at+1); active.stack.push(to); active.at=active.stack.length-1; s.chromeView='page'; render();ctx.emit?.('chrome-navigate',{id:to,newLessonTab:active.id===s.lessonNewTab}); };
      const b=icon('Chrome home','home',()=>navigate('welcome'));
      const openTabs=btn('Switch tabs',()=>{s.chromeView='tabs';render();ctx.emit?.('chrome-tabs-open',{});},'ag-tab-count',node('span','',String(s.tabs.length)));
      if(s.chromeView==='bookmarks') {
        const list=node('div','ag-scroll ag-web');
        app.append(top(()=>{s.chromeView='page';render();},'Bookmarks'),list);
        if(!s.bookmarks.length)list.append(node('p','ag-muted','No practice bookmarks yet.'));
        for(const id of s.bookmarks){
          const saved=sites.find(site=>site.id===id);
          if(saved)list.append(btn(saved.title,()=>{navigate(id);report(ctx,'chrome-bookmark-open',{id},'Opened '+saved.title+' from Bookmarks');},'ag-list-row'));
        }
        return;
      }
      if(s.chromeView==='tabs') {
        const bar=add(node('header','ag-top'),icon('New tab','plus',()=>newTab('tabs')),node('div','ag-top-title','Tabs'),icon('Done','close',()=>{s.chromeView='page';render();}));
        app.append(bar);
        const row=node('div','ag-chrome-tabs'); row.setAttribute('aria-label','Open tabs');
        for(const t of s.tabs){
          const value=t.stack[t.at], info=getPage(value), title=info?.title || 'Search results';
          const tab=btn('Switch to '+title,()=>{
            s.active=t.id; s.chromeView='page'; render();
            report(ctx,'chrome-tab-switch',{id:info?.id||'search',title,tabId:t.id,newLessonTab:t.id===s.lessonNewTab,originalLessonTab:t.id===s.lessonOriginalTab},title+' tab opened');
          },'ag-tab-preview',add(node('span',''),node('strong','',title),node('span','ag-muted',info?.url || 'Practice search')));
          const close=icon('Close '+title+' tab','close',()=>{
            s.tabs=s.tabs.filter(x=>x.id!==t.id);
            if(!s.tabs.length){s.tabs=[{id:++s.serial,stack:['welcome'],at:0}];}
            if(s.active===t.id) s.active=s.tabs[0].id;
            render();
            ctx.emit?.('chrome-tab-close',{id:value,untouched:value!=='safety-warning'||safety.untouched});
            if(value==='safety-warning'&&!safety.untouched){
              s.tabs.push({id:++s.serial,stack:['safety-warning'],at:0});s.active=s.serial;
              s.chromeView='page';render();
              ctx.announce?.('Reset the practice warning, then close its browser tab without using its buttons.');
            } else if(value==='safety-warning') ctx.announce?.('Warning tab closed. Other tabs are still open.');
          });
          row.append(add(node('article','ag-chrome-card'),tab,close));
        }
        app.append(row); return;
      }
      const address=inputForm('Address and search bar','Search or type URL',page?.url || '',value=>{
        if(!value) return;
        const exact=[...sites,...(outing?outingPages:[])].find(x=>value.toLowerCase().replace(/^https?:\/\//,'').replace(/\/$/,'')===x.url);
        navigate(exact?.id || ('?'+value));
      });
      address.input.addEventListener('focus',()=>address.input.select());
      const more=icon('Chrome menu','more',()=>{s.chromeView=s.chromeView==='menu'?'page':'menu';render();});
      const toolbar=add(node('header','ag-top ag-chrome-bar'),b,address.form,openTabs,more);
      app.append(toolbar);
      if(s.chromeView==='menu'){
        const menu=node('div','ag-popover');
        const back=btn('Back',()=>{if(active.at>0){active.at--;s.chromeView='page';render();ctx.emit?.('chrome-back',{id:active.stack[active.at]});}}); back.disabled=!(active.at>0);
        const forward=btn('Forward',()=>{if(active.at>=active.stack.length-1)return;active.at++;s.chromeView='page';render();ctx.emit?.('chrome-forward',{id:active.stack[active.at]});}); forward.disabled=!(active.at<active.stack.length-1);
        add(menu,back,forward,btn('Reload',()=>{s.chromeView='page';render();}),btn('New tab',()=>newTab('menu')));
        if(page){
          if(readerPractice && ['library','weather'].includes(page.id))menu.append(btn('Reading mode',()=>{
            s.reader=true;s.chromeView='page';render();ctx.emit?.('reader-open',{page:page.id});
          }));
          const saved=s.bookmarks.includes(page.id);
          const save=btn(saved?'Bookmarked':'Bookmark this page',()=>{
            if(!s.bookmarks.includes(page.id))s.bookmarks.push(page.id);
            s.chromeView='page';render();report(ctx,'chrome-bookmark-save',{id:page.id},'Practice bookmark saved');
          });
          save.disabled=saved;menu.append(save);
          if(documentPractice && sites.includes(page))menu.append(btn('Share page',()=>{s.webPrint={...page,preview:false};s.chromeView='page';render();}));
        }
        menu.append(btn('Bookmarks',()=>{s.chromeView='bookmarks';render();}));
        app.append(menu);
      }
      const body=node('div','ag-scroll ag-web');
      if(page===warning && warning){
        add(body,node('p','ag-eyebrow',page.eyebrow),node('h2','',page.headline),btn(safety.bait,()=>{
          safety.untouched=false;ctx.emit?.('safety-unsafe',{});render();
          ctx.announce?.('Nothing opened or installed. Use Chrome’s tab controls, not the warning.');
        },'ag-link'),!safety.untouched?btn('Reset practice warning',()=>{
          safety.untouched=true;render();ctx.announce?.('Practice page reset.');
        },'ag-link'):null);
      } else if(page===bank && bank) {
        add(body,node('p','ag-eyebrow',bank.eyebrow),node('h2','',bank.title),node('p','',bank.body),btn('Recent account activity',()=>{
          s.bankReviewed=true;render();ctx.emit?.('payment-activity-reviewed',{bank:bank.title,source:'trusted-practice-page'});
        },'ag-link'),s.bankReviewed?node('p','ag-muted',safety.status):null);
      } else if(page===known && known) {
        add(body,node('p','ag-eyebrow',page.eyebrow),node('h2','',page.headline),node('p','',page.body),btn(safety.store?safety.order:'Recent sign-in activity',()=>{
          s.safetyDetail=true;render();ctx.emit?.('safety-trusted-page',{title:known.title,item:safety.order||'activity'});
        },'ag-link'),s.safetyDetail?node('p','ag-muted',safety.status):null);
      } else if(event&&outing) {
        add(body,node('p','ag-eyebrow','PRACTICE EVENT LISTING'),node('h2','',event.title),
          node('p','','Tomorrow at '+event.timeLabel),node('p','',event.location+' · '+event.address),
          node('p','','Get-ready reminder: tomorrow at '+event.remind),
          btn('Confirm event details',()=>ctx.emit?.('outing-source-checked',{title:event.title,time:event.time,location:event.location,address:event.address}),'ag-primary'));
      } else if(page) {
        add(body,node('p','ag-eyebrow',page.eyebrow),node('h2','',page.headline),node('p','',page.body),page.extra?node('p','ag-muted',page.extra):null,node('h3','','Explore practice sites'));
        if(bank && page.id==='welcome') body.append(btn(bank.title,()=>navigate(bank.id),'ag-link'));
        if(known && page.id==='welcome') body.append(btn(known.title,()=>{s.safetyDetail=false;navigate(known.id);},'ag-link'));
        if(outing&&page.id==='welcome')body.append(btn('Park events',()=>navigate('outing-park'),'ag-link'));
        if(outing&&page.id==='library')body.append(btn('Upcoming library outing',()=>navigate('outing-library'),'ag-link'));
        for(const link of sites.filter(x=>x.id!==page.id)) body.append(btn(link.title,()=>navigate(link.id),'ag-link'));
      } else {
        const q=current?.slice(1)||'', results=matching([...sites,...(outing?outingPages:[])],q,x=>[x.title,x.url,x.eyebrow,x.body,x.extra||''].join(' '));
        add(body,node('p','ag-eyebrow','PRACTICE SEARCH'),node('h2','',q),node('p','ag-muted',results.length?'Results from practice sites':'No practice sites found. Try “library” or “weather”.'));
        for(const result of results) body.append(btn(result.title,()=>navigate(result.id),'ag-link'),node('p','ag-muted',result.url));
      }
      if(linkPractice && page?.id===(media.independent?'weather':'library')){
        const inspect=()=>{
          s.inspectLink=true;render();host.querySelector('[data-link-dismiss]')?.focus();
          ctx.emit?.('link-destination-shown',{domain:localLink.host,opened:false});
        };
        const target=btn(localLink.label,()=>{
          s.linkTried=true;render();ctx.announce?.('This fictional link did not open. Inspect the address to check the host.');
        },'ag-link');
        target.addEventListener('contextmenu',ev=>{ev.preventDefault();inspect();});
        const inspectControl=btn('Inspect link address',inspect,'ag-tonal');
        add(body,target,inspectControl,s.linkTried?node('p','ag-muted','No site opened. The friendly label is not proof.'):null);
        if(s.inspectLink){
          const dismiss=btn('Dismiss link preview',()=>{
            s.inspectLink=false;render();ctx.emit?.('link-preview-dismissed',{domain:localLink.host,opened:false});
          },'ag-tonal');dismiss.setAttribute('data-link-dismiss','1');
          const preview=add(node('div','ag-popover'),node('h3','',localLink.label),node('p','','https://'+localLink.host),node('p','ag-muted','Fictional destination, shown without visiting it.'),dismiss);
          preview.setAttribute('role','group');preview.setAttribute('aria-label','Link address');
          app.append(preview);
        }
      }
      app.append(body); if(focusAddress) focus(address.input);
    };
    ctx.onBack?.(()=>{
      if(s.paymentOpen && bank){finishPayment(render);return true;}
      if(s.reader){s.reader=false;render();return true;}
      if(s.inspectLink){s.inspectLink=false;render();ctx.emit?.('link-preview-dismissed',{domain:localLink.host,opened:false});return true;}
      if(s.webPrint){s.webPrint=null;render();return true;}
      const active=s.tabs.find(x=>x.id===s.active);
      if(s.chromeView==='tabs'||s.chromeView==='menu'||s.chromeView==='bookmarks'){s.chromeView='page';render();return true;}
      if(active?.at>0){active.at--;render();ctx.emit?.('chrome-back',{id:active.stack[active.at]});return true;}
      return false;
    });
    render();
  }};
  function mapArt(destination,route,step,showLocation=true) {
    const ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 360 630'); svg.setAttribute('preserveAspectRatio','xMidYMid slice');
    svg.setAttribute('role','img'); svg.setAttribute('aria-label',route?'Map of simulated route to '+destination.name:'Practice map of Riverfront neighborhood');
    const addSVG=(tag,attrs,label)=>{
      const el=document.createElementNS(ns,tag);
      Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));
      if(label)el.textContent=label; svg.append(el); return el;
    };
    const road=(d,width=13)=>addSVG('path',{d,fill:'none',stroke:'#fff','stroke-width':width,'stroke-linejoin':'round'});
    const label=(x,y,t,fill='#59625e')=>addSVG('text',{x,y,fill,'font-size':11,'font-weight':'500','text-anchor':'middle','paint-order':'stroke',stroke:'#fffffff0','stroke-width':2.5},t);
    const linePoints=['M94 -10 L94 132 109 257 106 393 90 640','M160 -8 L163 149 174 261 169 412 177 640','M262 -10 L252 152 265 261 255 415 265 640','M313 -10 L308 196 310 384 320 640','M-10 151 L106 151 174 164 256 157 378 165','M-10 259 L121 257 181 268 262 252 366 258','M-10 384 L101 378 173 398 269 383 370 387','M-10 504 L111 499 179 505 260 502 369 508'];
    addSVG('rect',{width:360,height:630,fill:'#edf0e8'});
    addSVG('path',{d:'M-30 -30 C96 66 12 165 42 234 S-16 350 10 428 Q42 488 -8 635 L-30 650Z',fill:'#9fd9f1'});
    addSVG('path',{d:'M195 276 253 266 244 365 180 383 184 334Z M265 169 300 175 306 236 274 244Z M84 410 155 426 150 483 94 475Z',fill:'#badcb6'});
    linePoints.forEach(d=>road(d)); road('M-17 317 L74 316 109 312 367 305',19);
    label(224,323,'Oak Street'); label(218,177,'Maple Avenue'); label(218,427,'Central Avenue'); label(114,234,'Riverfront Walk'); label(219,353,'Oak Street Park','#22775d');
    const point=destination?.name==='Oak Street Park'?[215,342]:destination?.name==='Central Community Center'?[275,441]:[123,206];
    const home=[170,397], path='M'+home.join(' ')+' L174 315 '+(point[0]===123?'109 314 105 206 ':point[0]===215?'213 311 ': '255 311 255 441 ')+point.join(' ');
    if(route){
      addSVG('path',{d:path,fill:'none',stroke:'#fff','stroke-width':10,'stroke-linecap':'round','stroke-linejoin':'round'});
      addSVG('path',{d:path,fill:'none',stroke:'#2867e6','stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round'});
    }
    if(showLocation)addSVG('circle',{cx:route&&step===2?point[0]:home[0],cy:route&&step===2?point[1]:home[1],r:8,fill:'#4285f4',stroke:'#fff','stroke-width':3});
    if(destination) {
      const [px,py]=point;
      addSVG('path',{d:`M${px} ${py + 5} c-4-7-12-14-12-22 a12 12 0 0 1 24 0 c0 8-8 15-12 22z`,fill:'#d6443e',stroke:'#fff','stroke-width':2});
      addSVG('circle',{cx:px,cy:py-17,r:4,fill:'#fff'});
    }
    return svg;
  }
  registry.maps={name:'Maps',render(host,ctx){
    const s=ctx.state, modes=[['driving','Driving','car'],['walking','Walking','walk'],['cycling','Cycling','bike']];
    const practiceLocation=window.SageAndroidPrivacyPractice?.()?.id==='limit-location-in-maps';
    const canLocate=()=>!practiceLocation||!!ctx.permissions?.active('maps','location');
    s.mode ||= 'driving';
    s.savedPlaces ??=[];
    const render=(focusSearch=false)=>{
      const app=module(host,'maps'), place=destinations.find(d=>d.name===s.destination);
      const stage=s.mapsStage||'explore', route=['route','navigation','arrived'].includes(stage);
      app.append(add(node('div','ag-map-art'),mapArt(place,route,s.routeStep,canLocate())));
      const header=node('div','ag-maps-top');
      if(s.locationPrompt && practiceLocation){
        const prompt=node('div','ag-maps-sheet');
        prompt.setAttribute('role','group');prompt.setAttribute('aria-label','Practice Maps location permission');
        const choice=(label,scope)=>btn(label,()=>{
          if(!ctx.permissions?.set('maps','location',scope))return;
          s.locationPrompt=false;render();
          ctx.emit?.('privacy-choice',{app:'maps',permission:'location',scope});
          ctx.announce?.(canLocate()?'Practice location available.':'Location not shared.');
        },scope==='while'?'ag-primary':'ag-tonal');
        add(app,add(header,top(()=>{s.locationPrompt=false;render();},'Maps')),
          add(prompt,node('h2','','Allow Maps to access your location?'),node('p','ag-muted','Practice only. Your GPS is not accessed.'),
           choice('While using the app','while'),choice('Only this time','once'),choice('Don’t allow','deny')));
        prompt.querySelector('button')?.focus();return;
      }
      const backTo=(stageValue)=>{s.mapsStage=stageValue;if(stageValue==='explore') s.destination=null;render();};
      const select=(d)=>{s.destination=d.name;s.mapsStage='place';render();ctx.emit?.('maps-place',{destination:d.name,address:d.address,query:s.mapQuery||''});};
      if(stage==='saved'){
        const list=node('div','ag-maps-sheet');
        app.append(add(header,top(()=>backTo('explore'),'Saved places')),list);
        if(!s.savedPlaces.length)list.append(node('p','ag-muted','No practice places saved yet.'));
        for(const name of s.savedPlaces){
          const saved=destinations.find(d=>d.name===name);
          if(saved)list.append(btn(saved.name,()=>{select(saved);report(ctx,'maps-saved-open',{destination:saved.name},'Opened '+saved.name+' from Saved places');},'ag-list-row'));
        }
        return;
      }
      if(stage==='route' || stage==='navigation' || stage==='arrived'){
        app.append(add(header,top(()=>backTo(stage==='route'?'place':'route'),stage==='route'?'Directions':'Practice navigation')));
      }else{
        const search=inputForm('Search Maps','Search here',stage==='search'?s.mapQuery:stage==='place'?place?.name:'',value=>{
          s.mapQuery=value; if(value) {
            const result=matching(destinations,value,d=>d.name+' '+d.type+' '+d.address);
            if(result.length===1){ select(result[0]);return; }
          }
          s.mapsStage='search';render();
        },value=>{s.mapQuery=value; updateResults?.(value);});
        let updateResults;
        if(stage==='search'){
          const results=node('div','ag-map-results'); results.setAttribute('aria-label','Place results');
          updateResults=value=>{
            results.replaceChildren();
            for(const d of matching(destinations,value,d=>d.name+' '+d.type+' '+d.address)) results.append(btn(d.name,()=>select(d),'ag-list-row',add(node('span','ag-row-body'),svg('place'),add(node('span',''),node('strong','',d.name),node('small','ag-muted',d.label)))));
            if(!results.childElementCount) results.append(node('p','ag-muted ag-pad','No practice places found. Try “library” or “park”.'));
          };
          updateResults(s.mapQuery||'');
          const paste=window.SageAndroidDocumentPractice?.()?.id==='paste-address-in-maps'?btn('Paste address',()=>{
            const address=ctx.workspace?.read();
            if(!address){ctx.announce?.('Copy an address in Keep Notes first.');return;}
            s.mapQuery=address;search.input.value=address;updateResults(address);
            ctx.emit?.('practice-address-pasted',{address});ctx.announce?.('Practice address pasted. Verify the result.');
          },'ag-tonal'):null;
          app.append(add(header,top(()=>backTo('explore'),'Maps'),search.form,paste,results));
          if(focusSearch) focus(search.input);
        }else{
          search.input.addEventListener('focus',()=>{s.mapsStage='search';s.mapQuery='';render(true);});
          app.append(add(header,search.form));
        }
      }
      if(stage==='search')return;
      const sheet=node('div','ag-maps-sheet'); sheet.append(node('div','ag-handle'));
      if(!place){
        add(sheet,node('h2','','Explore Riverfront'),node('p','ag-muted','Find places near you in this practice neighborhood.'),...destinations.map(d=>btn(d.name,()=>select(d),'ag-button ag-tonal')),btn('Saved places',()=>backTo('saved'),'ag-button ag-tonal'),node('p','ag-muted ag-foot','Practice map · No location access'));
        const locate=icon('Center on practice location','target',()=>{
          if(!canLocate()){s.locationPrompt=true;render();return;}
          ctx.announce?.('Centered on your practice location');
        }); locate.classList.add('ag-locate'); app.append(locate);
        if(practiceLocation && canLocate())sheet.append(node('p','ag-muted','Blue dot: approximate practice location'));
      }else if(stage==='route'){
        add(sheet,node('h2','',place.name),node('p','ag-muted','From Your Location'));
        const controls=node('div','ag-route-modes'); controls.setAttribute('aria-label','Travel mode');
        for(const [id,label,figure] of modes) {
          const button=btn(label,()=>{s.mode=id;render();ctx.emit?.('maps-mode',{destination:place.name,mode:id});},'ag-route-mode',add(node('span',''),svg(figure),node('span','',String(place.time[id])+' min')));
          button.setAttribute('aria-pressed',String(s.mode===id)); controls.append(button);
        }
        add(sheet,controls,node('p','ag-route-time',place.time[s.mode]+' min · '+place.distance[s.mode]),btn('Start',()=>{
          if(!canLocate()){s.locationPrompt=true;render();return;}
          s.routeStep=0; s.mapsStage='navigation'; render();
          report(ctx,'maps-route',{destination:place.name,mode:s.mode,...(practiceLocation?{scope:ctx.permissions?.get('maps','location')}:{} )},'Practice route to '+place.name+' started');
        },'ag-button ag-primary'));
      }else if(stage==='navigation'||stage==='arrived'){
        const messages=['Head north toward Oak Street','Follow the route toward '+place.name,'You’ve arrived'];
        const routeStep=s.routeStep||0;
        add(sheet,node('div','ag-eyebrow','SIMULATED DIRECTIONS'),node('h2','',messages[routeStep]),node('p','ag-muted',place.name),btn(routeStep===2?'Done':'Next step',()=>{
          if(routeStep>=2){backTo('explore');return;}
          s.routeStep=routeStep+1; if(s.routeStep===2)s.mapsStage='arrived';render();
          ctx.announce?.(messages[s.routeStep]);
        },'ag-button ag-primary'),routeStep<2?btn('Exit',()=>{backTo('route');ctx.emit?.('maps-exit',{destination:place.name});},'ag-button ag-tonal'):null);
      }else{
        add(sheet,node('h2','',place.name),node('p','ag-muted',place.label),node('p','',place.address),btn('Directions',()=>{s.mapsStage='route';s.mode='driving';render();},'ag-button ag-primary'),icon('Close place','close',()=>backTo('explore')));
        const saved=s.savedPlaces.includes(place.name);
        const save=btn(saved?'Saved':'Save',()=>{
          if(!s.savedPlaces.includes(place.name))s.savedPlaces.push(place.name);
          render();report(ctx,'maps-place-save',{destination:place.name},'Practice place saved');
        },'ag-button ag-tonal');
        save.disabled=saved;sheet.append(save);
      }
      app.append(sheet);
    };
    ctx.onBack?.(()=>{
      if(s.locationPrompt){s.locationPrompt=false;render();return true;}
      const previous={search:'explore',place:'explore',saved:'explore',route:'place',navigation:'route',arrived:'route'}[s.mapsStage];
      if(!previous)return false;
      s.mapsStage=previous;if(previous==='explore')s.destination=null;
      render();return true;
    });
    render();
  }};

  registry.playstore={name:'Play Store',render(host,ctx){
    const s=ctx.state;
    s.installed ||= [];
    const render=(focusSearch=false)=>{
      const app=module(host,'play'), stage=s.playStage||'explore', info=apps.find(x=>x.id===s.playSelection);
      const titleScreen=()=>{s.playStage='explore';s.playSelection=null;render();};
      const details=(item)=>{s.playReturn=stage;s.playSelection=item.id;s.playStage='details';render();};
      const searchScreen=()=>{s.playStage='search';s.playQuery='';render(true);};
      const actionLabel=item=>s.installed.includes(item.id)?'Installed':item.category;
      const appIcon=item=>node('span','ag-store-icon ag-store-'+item.className,item.icon);
      const appRow=item=>btn(item.name,()=>details(item),'ag-list-row',add(node('span','ag-row-body'),appIcon(item),add(node('span',''),node('strong','',item.name),node('small','ag-muted',actionLabel(item)+' · '+item.stars+' ★'))));
      if(stage==='details'&&info){
        const back=()=>{s.playStage=s.playReturn||'explore';render();};
        const content=node('div','ag-scroll ag-pad');
        const title=add(node('div','ag-store-title'),appIcon(info),add(node('div',''),node('h2','',info.name),node('p','ag-muted',info.developer)));
        const installed=s.installed.includes(info.id);
        const install=btn('Install',()=>{
          if(!s.installed.includes(info.id)){
            s.installed.push(info.id);
            render(); report(ctx,'app-installed',{name:info.name,id:info.id},info.name+' installed');
          }
        },'ag-primary');
        const uninstall=btn('Uninstall',()=>{
          s.installed=s.installed.filter(x=>x!==info.id);render();ctx.announce?.(info.name+' uninstalled');
        },'ag-tonal');
        const open=btn('Open',()=>ctx.open(info.id),'ag-primary');
        add(content,title,node('p','ag-muted',info.stars+' ★      '+info.category+'      Practice app'),installed ? add(node('div','ag-store-actions'),uninstall,open):add(node('div','ag-store-actions'),install),node('h3','','About this app'),node('p','',info.desc),node('div','ag-store-preview ag-store-'+info.className,info.mock),node('p','ag-muted ag-foot','Practice install only. No download, account or purchase.'));
        add(app,top(back,'Play Store'),content); return;
      }
      if(stage==='search'){
        const list=node('div','ag-scroll ag-pad'); list.setAttribute('aria-label','Practice apps');
        const results=query=>{
          list.replaceChildren(); const matches=matching(apps,query,x=>x.name+' '+x.category+' '+x.desc);
          if(!matches.length){list.append(node('p','ag-muted','No matching apps. Try “Pocket Weather”.'));return;}
          list.append(node('h3','',query?'Search results':'Suggested apps'),...matches.map(appRow));
        };
        const query=inputForm('Search apps and games','Search apps and games',s.playQuery,value=>{s.playQuery=value;results(value);},value=>{s.playQuery=value;results(value);});
        results(s.playQuery||'');
        add(app,top(titleScreen,'Search'),query.form,list);
        if(focusSearch)focus(query.input); return;
      }
      const searchButton=btn('Search apps and games',searchScreen,'ag-find',add(node('span','ag-row-body'),svg('search'),node('span','','Search apps and games')));
      const heading=add(node('header','ag-top'),node('div','ag-top-title','Google Play'),node('div','ag-profile','S'));
      const list=node('div','ag-scroll ag-pad');
      const showInstalled=stage==='installed';
      if(showInstalled) {
        add(list,node('h2','','Installed apps'),...(s.installed.length?apps.filter(item=>s.installed.includes(item.id)).map(appRow):[node('p','ag-muted','No practice apps installed yet.')]));
      } else {
        add(list,node('h2','','Recommended for you'),node('p','ag-muted','Practice with apps you can safely install.'),...apps.map(appRow));
      }
      const navButton=(label,key,action,glyph)=>{
        const button=btn(label,action,stage===key?'ag-current':'',add(node('span',''),svg(glyph),node('span','',label)));
        if(stage===key)button.setAttribute('aria-current','page');
        return button;
      };
      const nav=add(node('nav','ag-store-nav'),navButton('Apps','explore',titleScreen,'grid'),navButton('Search','search',searchScreen,'search'),navButton('Installed','installed',()=>{s.playStage='installed';render();},'bag'));
      nav.setAttribute('aria-label','Play Store navigation'); add(app,heading,searchButton,list,nav);
    };
    ctx.onBack?.(()=>{
      if(s.playStage==='details')s.playStage=s.playReturn||'explore';
      else if(s.playStage==='search'||s.playStage==='installed')s.playStage='explore';
      else return false;
      render();return true;
    });
    render();
  }};

  for(const item of apps) registry[item.id]={name:item.name,dynamic:true,icon:item.icon,render(host,ctx){
    const app=module(host,'sample');
    add(app,top(ctx.back,item.name),add(node('div','ag-scroll ag-pad'),node('div','ag-store-preview ag-store-'+item.className,item.mock),node('p','',item.desc),node('p','ag-muted','This is a simulated app.')));
  }};
})();
