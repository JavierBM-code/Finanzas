const V="finanzas-v10",F=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{
    if(new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}
    return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("./"))));
});
const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open("fin",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const kv=(m,k,v)=>idb().then(db=>new Promise((res,rej)=>{const o=db.transaction("kv",m=="get"?"readonly":"readwrite").objectStore("kv"),q=m=="get"?o.get(k):o.put(v,k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}));
async function chk(){
  if((await kv("get","on"))===false)return;
  const L=(await kv("get","rem"))||[],sh=(await kv("get","shown"))||{},n=Date.now();let c=0;
  for(const r of L)if(r.at<=n&&r.until>=n&&!sh[r.key]){
    await self.registration.showNotification(r.title,{body:r.body,tag:r.key,icon:"icon-192.png",badge:"icon-192.png",data:{url:r.url},actions:r.noact?[]:[{action:"paid",title:"Registrar pago"}]});
    sh[r.key]=1;c=1}
  if(c)await kv("put","shown",sh)}
function parts(tz){const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",weekday:"short"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return{date:p.year+"-"+p.month+"-"+p.day,min:+p.hour*60+ +p.minute,dow:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday)}}
function tm(t){const a=t.split(":");return +a[0]*60+ +a[1]}
function slotNow(c){const p=parts(c.tz),a=tm(c.t1),b=tm(c.t2),slot=p.min>=b&&p.min<b+90?2:p.min>=a&&p.min<b?1:0;return slot?{date:p.date,dow:p.dow,slot}:null}
function showDaily(s){return self.registration.showNotification("¡No olvides registrar tus gastos de hoy! 💰",{
  body:s.slot==2?"Es tu último recordatorio de hoy. Registra tus gastos o marca “Hoy no tuve gastos”.":"Todavía no has registrado ningún movimiento de hoy. ¿Gastaste dinero? Tómate un minuto para actualizar tus finanzas.",
  tag:"daily-"+s.date,icon:"icon-192.png",badge:"icon-192.png",data:{url:"./#reg"},actions:[{action:"reg",title:"Registrar gasto"},{action:"none",title:"Hoy no tuve gastos"}]})}
async function daily(push){const c=await kv("get","daily"),s=c&&c.on?slotNow(c):null,sh=(await kv("get","dshown"))||{};
  if(push){if(!s)return self.registration.showNotification("Prueba de notificación",{body:"Las notificaciones push funcionan correctamente ✅",tag:"test",icon:"icon-192.png",badge:"icon-192.png"});
    sh[s.date+"|"+s.slot]=1;await kv("put","dshown",sh);return showDaily(s)}
  if(s&&c.days.includes(s.dow)&&!c.dates.includes(s.date)&&!c.none.includes(s.date)&&!sh[s.date+"|"+s.slot]){sh[s.date+"|"+s.slot]=1;await kv("put","dshown",sh);return showDaily(s)}}
self.addEventListener("push",e=>e.waitUntil(daily(true)));
self.addEventListener("periodicsync",e=>{if(e.tag==="rem")e.waitUntil(Promise.all([chk(),daily(false)]))});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  if(e.action==="none"){e.waitUntil((async()=>{const c=await kv("get","daily")||{},dt=parts(c.tz||"America/Lima").date,np=(await kv("get","np"))||[];np.push(dt);await kv("put","np",np);
    c.none=(c.none||[]).concat(dt);await kv("put","daily",c);const sv=await kv("get","srv");
    if(sv&&sv.url)await fetch(sv.url+"/state",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:sv.pid,date:dt,done:true})}).catch(()=>{})})());return}
  const u=(e.notification.data||{}).url||"./";
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    if(cs.length){cs[0].focus();return cs[0].postMessage({url:u})}
    return clients.openWindow(u)}))});
