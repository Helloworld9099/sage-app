const A=(condition,what)=>{if(!condition)throw Error(what)};
class El {
 constructor(tag,text=''){this.tag=tag;this.children=[];this.attrs={};this.l={};this.txt=text;this.value='';this.isConnected=true;this.className='';this.classList={add:c=>{this.className+=' '+c}};}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=nodes;}
 setAttribute(k,v){this.attrs[k]=v;}
 addEventListener(k,f){(this.l[k]??=[]).push(f);}
 focus(){}
 select(){}
 get childElementCount(){return this.children.length;}
 get label(){return this.attrs['aria-label']??this.text;}
 get text(){return this.txt+this.children.map(c=>c?.text??String(c)).join('');}
 get buttons(){return [...(this.tag==='button'?[this]:[]),...this.children.flatMap(c=>c.buttons??[])];}
 click(){if(!this.disabled)this.l.click?.forEach(i=>i({preventDefault(){}}));}
}
const fakeDocument={createElement:t=>new El(t),createElementNS:(_,t)=>new El(t),createTextNode:t=>new El('#text',t),getElementById:()=>null};
// Usage after applying the patch from the repo root:
// node smoke.cjs [path/to/patched/repo] [optional/path/to/baseline/repo]
const fs=require('node:fs'), path=require('node:path');
const read=root=>({catalog:fs.readFileSync(path.join(root,'practice-phone','sage-catalog.js'),'utf8'),exp:fs.readFileSync(path.join(root,'practice-phone','android-experience.js'),'utf8'),src:fs.readFileSync(path.join(root,'practice-phone','android-google.js'),'utf8')});
const p={next:read(process.argv[2]??path.join(__dirname,'..')),base:process.argv[3]?read(process.argv[3]):null};
function evalJS(w,s){new Function('window','document','location','module',s)(w,fakeDocument,{search:''},{exports:{}});}
function learn(w,app,id,steps,wrong,key){
 const target=w.SageAndroidLessonCatalog.find(x=>x.id===id); A(target,'lesson missing '+id);
 for(let round=0;round<2;round++){
   let host=new El('div'), events=[], notices=[], back;
   w.SageAndroidApps[app].render(host,{state:{},emit:(type,x)=>events.push({type,...x}),announce:x=>notices.push(x),onBack:h=>back=h});
   const pick=(name)=>{const b=host.buttons.find(e=>e.label===name);A(b,'Missing button '+name+': '+host.buttons.map(x=>x.label).join(', '));return b};
   const click=n=>pick(n).click();
   events.push({type:'app-open',id:app});
   for(const n of steps[round])click(n);
   const expected=target.sequences[round];
   let i=0;for(const event of events)if(expected[i]&&w.SageAndroidSequence.matches(expected[i],event))i++;
   A(i===expected.length,'not completed '+id+' '+JSON.stringify(events));
   const ex=expected.find(x=>x.type.endsWith('-save'));
   A(!w.SageAndroidSequence.matches(ex,{...ex,[key]:wrong}),'Wrong item passed');
   A(notices.some(x=>x.includes('saved'))&&notices.some(x=>x.startsWith('Opened ')),'Missing state feedback');
 }
}
const w={};[p.next.catalog,p.next.exp,p.next.src].forEach(s=>evalJS(w,s));
const mobile=w.SageAndroidLessonCatalog;
A(mobile.length===108&&new Set(mobile.map(x=>x.id)).size===108,'new catalog ID');
A(new Set(mobile.filter(x=>x.iphoneId).map(x=>x.iphoneId)).size===104,'objective count');
A(w.SageCatalog.ANDROID_UNITS.flatMap(x=>x.ids).sort().join(',')===mobile.map(x=>x.id).sort().join(','),'topic registration');
learn(w,'chrome','chrome-bookmark',[['Library','Chrome menu','Bookmark this page','Chrome home','Chrome menu','Bookmarks','Library'],['Weather','Chrome menu','Bookmark this page','Chrome home','Chrome menu','Bookmarks','Weather']],'welcome','id');
learn(w,'maps','save-maps-place',[['Riverfront Library','Save','Close place','Saved places','Riverfront Library'],['Oak Street Park','Save','Close place','Saved places','Oak Street Park']],'Central Community Center','destination');
if(p.base){const base={};[p.base.catalog,p.base.exp,p.base.src].forEach(s=>evalJS(base,s));
A(!base.SageAndroidLessonCatalog.some(x=>x.id==='chrome-bookmark'||x.id==='save-maps-place'),'baseline negative control');}
console.log({mobile:mobile.length,objectiveCount:104,appHandlerRounds:4,wrongItemChecks:4,baselineNegativeControl:Boolean(p.base)});
