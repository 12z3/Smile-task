/* Пази приложението за работа без интернет. Данните от облака никога не минават оттук. */
const NAME='feelings-v1';
const CHART='https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(async c=>{
  await c.addAll(['./','manifest.webmanifest','icon-180.png','icon-512.png']);
  await c.add(CHART).catch(()=>{});}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('feelings-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(r.url===CHART){e.respondWith(caches.match(CHART).then(h=>h||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(NAME).then(c=>c.put(CHART,y))}return x})));return}
  if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  const key=r.mode==='navigate'?'./':r;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(NAME).then(c=>c.put(key,y))}return x}).catch(()=>caches.match(key).then(h=>h||Response.error())));
});
