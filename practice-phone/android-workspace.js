/* In-memory records for the existing Android practice phone, never device files. */
(() => {
 'use strict';
 function create(){
   const files=[],folders=[];
   let clipboard='',serial=0;
   const validName=name=>typeof name==='string'&&name.trim().length>0&&name.trim().length<=72&&!/[\\/]/.test(name);
   const createFolder=(parent,name)=>{
     if(!['Documents','Downloads'].includes(parent)||!validName(name))return null;
     const title=name.trim();
     if(folders.some(f=>f.parent===parent&&f.title.toLowerCase()===title.toLowerCase()))return null;
     const folder={id:'folder-'+(++serial),title,parent};folders.push(folder);return folder;
   };
   const move=(ids,target)=>{
     if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||!folders.some(f=>f.id===target))return [];
     const items=ids.map(id=>files.find(f=>f.id===id));
     if(items.some(x=>!x))return [];
     items.forEach(f=>{f.category=target;});return items;
   };
   const savePdf=({id,name,category,heading,preview,source})=>{
     if(!['scan','print'].includes(source)||!validName(name)||!name.toLowerCase().endsWith('.pdf')||
        !['Documents','Downloads'].includes(category)||typeof preview!=='string'||!preview)return null;
     if(files.some(f=>f.category===category&&f.name.toLowerCase()===name.toLowerCase()))return null;
     const pdf={id:id||'pdf-'+(++serial),name,category,size:'1 page',date:'Just now',heading,preview,source,mime:'application/pdf'};
     files.unshift(pdf);return pdf;
   };
   const reset=()=>{files.length=0;folders.length=0;clipboard='';serial=0;};
   return {files,folders,createFolder,move,savePdf,copy:x=>{clipboard=String(x).trim();},read:()=>clipboard,reset};
 }
 window.SageAndroidWorkspace={create};
})();
