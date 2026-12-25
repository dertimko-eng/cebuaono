// Dieser Worker verarbeitet ausschließlich die namentlich bekannten App-Dateien
// in seinem eigenen Bereich. Keine Anmeldung, Antworten, Kurscodes oder API-Aufrufe.
const folder=self.registration.scope;
const bundle={"id":"f0a8314296f6ee33","head":"10715674a0","files":["index.html","lehrkraft.html","nacht.js","nacht.css","nachtdienst.webmanifest","LIZENZEN.txt","medien/symbol-180.png","medien/symbol-192.png","medien/symbol-512.png","medien/ader.webp","medien/anruf.webp","medien/anton.woff2","medien/archiv.webp","medien/azubi.webp","medien/backe.webp","medien/balu.webp","medien/balufreude.webp","medien/bank.webp","medien/barlow.woff2","medien/beratung.webp","medien/blatt.webp","medien/bluete.webp","medien/box.webp","medien/buch.webp","medien/bus.webp","medien/chefin.webp","medien/clip.webp","medien/ende.webp","medien/fenster.webp","medien/fingerhut.webp","medien/form.webp","medien/fundort.webp","medien/glaeser.webp","medien/glasflasche.webp","medien/haltestelle.webp","medien/hilfe.webp","medien/hund.webp","medien/hundetelefon.webp","medien/husten.webp","medien/kakao.webp","medien/kalender.webp","medien/kart.webp","medien/katze.webp","medien/kunde.webp","medien/labor.webp","medien/manrope.woff2","medien/menge.webp","medien/milch.webp","medien/modellzahn.webp","medien/mond.webp","medien/morgen.webp","medien/morgengold.webp","medien/nachbarhund.webp","medien/nacht.webp","medien/nerv.webp","medien/oma.webp","medien/opa.webp","medien/orbit.webp","medien/paar.webp","medien/paket.webp","medien/pfote.webp","medien/plex.woff2","medien/regen.webp","medien/reise.webp","medien/rennen.webp","medien/rettung.webp","medien/rettungsteam.webp","medien/rueckgabe.webp","medien/saeure.webp","medien/schach.webp","medien/schau.webp","medien/schrank.webp","medien/selfie.webp","medien/sieg.webp","medien/sondenstation.webp","medien/spur.webp","medien/stadt.webp","medien/stich.webp","medien/tablett.webp","medien/tal.webp","medien/tee.webp","medien/telefon.webp","medien/theke.webp","medien/trainer.webp","medien/turnier.webp","medien/vater.webp","medien/wach.webp","medien/werbung.webp","medien/wespe.webp","medien/zahn.webp","medien/zentrale.webp"]};
const prefix='nd-pwa.'+new URL(folder).pathname+'@';
const version=prefix+bundle.id;
const resources=new Map(bundle.files.map(path=>[new URL(path,folder).pathname,path]));
const resolve=path=>new URL(path,folder).href;
const entry=path=>path==='nacht.js'||path==='nacht.css'?path+'?v='+bundle.head:path;
const cached=async path=>(await caches.open(version)).match(resolve(entry(path)));
async function retrieve(path,required=true){
 const url=resolve(entry(path));
 const store=await caches.open(version);
 const saved=await store.match(url);
 if(saved)return saved;
 const result=await fetch(url,{cache:'no-cache',credentials:'omit'});
 if(result.ok&&!result.redirected&&result.type==='basic'){
  try{await store.put(url,result.clone())}catch(e){if(required)throw e}
 }else if(required)throw Error('Eine Spieldatei fehlt.');
 return result;
}
async function group(files,notify){
 const pool=files.slice();let complete=0;
 const pull=async()=>{
  while(pool.length){
   const path=pool.shift();
   if(path){await retrieve(path);complete++;notify?.(complete,files.length)}
  }
 };
 await Promise.all(Array.from({length:3},pull));
}
const basic=bundle.files.filter(s=>!s.endsWith('.webp')||s==='medien/regen.webp');
self.addEventListener('install',e=>e.waitUntil(group(basic)));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const request=e.request;
 if(request.method!=='GET'||request.headers.has('range'))return;
 const u=new URL(request.url);
 if(!u.href.startsWith(folder)||u.origin!==self.location.origin)return;
 const path=resources.get(u.pathname)||(u.pathname===new URL(folder).pathname?'index.html':null);
 if(!path)return;
 if((path==='nacht.js'||path==='nacht.css')&&u.searchParams.get('v')!==bundle.head)return;
 e.respondWith(retrieve(path,false));
});
let job=null;
self.addEventListener('message',e=>{
 const port=e.ports?.[0],source=e.source;
 if(!port||!source?.url?.startsWith(folder)||!['status','download'].includes(e.data))return;
 const feedback=data=>{try{port.postMessage(data)}catch{}};
 e.waitUntil((async()=>{
  try{
   if(e.data==='download'){
    if(!job)job=group(bundle.files,(ok,total)=>{if(ok%5===0)feedback({ok,total,pending:true})}).finally(()=>{job=null});
    await job;
   }
   const roots=await (await caches.open(version)).keys();
   const saved=new Set(roots.map(r=>r.url));
   const ok=bundle.files.filter(path=>saved.has(resolve(entry(path)))).length;
   feedback({ok,total:bundle.files.length,rev:bundle.id,pending:false});
  }catch{feedback({error:true})}
 })());
});
