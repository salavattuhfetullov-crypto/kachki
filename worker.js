// Only same-origin game resources belong here. No room traffic, no data about players.
const version='6be1d08b5adf';
const scope=self.registration.scope;
const prefix='kachki.assets:'+new URL(scope).pathname+':';
const local=prefix+version;
const absolute=name=>new URL(name,scope).href;
const js='game.js?v='+version;
const css='game.css?v='+version;
const keep=new Set([
  'index.html',js,css,'game.webmanifest',
  ...['arena','rivals'].map(k=>'art/'+k+'.webp?v='+version),
  ...['hall','blue','red'].map(k=>'art/'+k+'.webp'),
  ...[64,180,192,512].map(k=>'art/i'+k+'.png'),
  ...Array.from({length:8},(_,i)=>['audio/v3-level-'+(i+1)+'.mp3','audio/v3-theme-'+(i+1)+'.mp3']).flat(),
  'audio/fx.mp3','audio/battle.mp3','audio/saga.mp3','audio/impact.mp3',
  ...['russo','manrope'].flatMap(n=>['latin','cyrillic'].map(l=>'fonts/'+n+'-'+l+'.woff2'))
].map(absolute));
const front=absolute('index.html');
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(local);
  // All three must be present in one version. A failed install leaves the old version active.
  const base=await fetch(absolute('./'),{cache:'no-cache'});
  if(!base.ok||!(await base.clone().text()).includes('game.js?v='+version))throw Error('Different game version');
  await cache.put(front,base);
  await cache.addAll([absolute(js),absolute(css)]);
  // Reuse the initial artwork from the HTTP cache. Do not fetch the optional 2D rig or music here.
  await Promise.allSettled([...keep].filter(u=>u.includes('/fonts/')||/\/(arena|rivals)\.webp\?/.test(u)).map(u=>cache.add(new Request(u,{cache:'force-cache'}))));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==local)await caches.delete(name);
  await self.clients.claim();
})()));
async function cached(url,request){
  const cache=await caches.open(local).catch(()=>null);
  const old=cache&&await cache.match(url).catch(()=>null);
  if(old)return old;
  const response=await fetch(request);
  if(response.ok&&response.status===200&&cache&&response.type==='basic'){
    try{await cache.put(url,response.clone())}catch{}
  }
  return response;
}
self.addEventListener('fetch',event=>{
  const req=event.request,u=new URL(req.url);
  if(req.method!=='GET'||!req.url.startsWith(scope)||req.headers.has('Range'))return;
  const isFront=u.pathname===new URL(scope).pathname||u.pathname===new URL(front).pathname;
  if(req.mode==='navigate'&&isFront){
    // Avoid stalling the app on a stalled or offline mobile connection.
    event.respondWith((async()=>{
      const old=await caches.match(front,{cacheName:local}).catch(()=>null);
      const load=fetch(req).then(r=>r.ok?r:old||r).catch(()=>old||Response.error());
      if(!old)return load;
      return Promise.race([load,new Promise(resolve=>setTimeout(()=>resolve(old),2400))]);
    })());
  }else if(keep.has(req.url)){
    event.respondWith(cached(req.url,req));
  }
});
