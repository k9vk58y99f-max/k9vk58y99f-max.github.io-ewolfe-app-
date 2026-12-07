/* eWolfe offline mode (2.25.0, wish of the user: the app should also start without internet).
   - The page itself (index.html) always comes fresh from the network first; only without a connection the stored copy is used.
     So every update still arrives at once, as before.
   - Pictures, fonts, sounds and manifests: the stored copy is shown right away and quietly refreshed in the background
     (stale-while-revalidate), so a picture replaced under the same name arrives on the next start.
   - Only files of the app itself are stored. Supabase (account and sync) always goes straight to the network: nothing private lands in this cache.
   - The page sends the list of files it has already loaded (message 'ew-cache'), so they are there offline from the first start on. */
const SHELL = 'ewolfe-shell-v1', ASSETS = 'ewolfe-assets-v1';
const SCOPE = self.registration.scope; // …/k9vk58y99f-max.github.io-ewolfe-app-/
const PAGE = SCOPE;                    // the app page is stored under the address of the folder

self.addEventListener('install', e=>{
  e.waitUntil(caches.open(SHELL).then(c=>c.add(new Request(PAGE, { cache:'reload' }))).catch(()=>{}).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ewolfe-') && k !== SHELL && k !== ASSETS).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

const sameApp = url=>url.startsWith(SCOPE);
const isPage = (req, url)=>req.mode === 'navigate' || url === PAGE || url === SCOPE + 'index.html';
const storable = r=>r && r.ok && r.status === 200 && r.type === 'basic';

async function fromNetworkFirst(req){
  try{
    const r = await fetch(req);
    if(storable(r)){ const c = await caches.open(SHELL); c.put(PAGE, r.clone()); }
    return r;
  }catch(err){
    const c = await caches.open(SHELL);
    const hit = await c.match(PAGE) || await caches.match(req, { ignoreSearch:true });
    if(hit) return hit;
    throw err;
  }
}
async function fromCacheThenRefresh(req, e){
  const c = await caches.open(ASSETS);
  const hit = await c.match(req, { ignoreSearch:true });
  const fresh = fetch(req).then(r=>{ if(storable(r)) return c.put(req, r.clone()).then(()=>r); return r; });
  if(hit){ e.waitUntil(fresh.catch(()=>{})); return hit; }
  return fresh;
}

self.addEventListener('fetch', e=>{
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = req.url.split('#')[0];
  if(!sameApp(url)) return;                    // Supabase and anything else: untouched
  if(req.headers.has('range')) return;          // audio/video in pieces (Safari): leave to the browser
  if(url.split('?')[0].endsWith('/sw.js')) return;
  if(isPage(req, url.split('?')[0])){ e.respondWith(fromNetworkFirst(req)); return; }
  e.respondWith(fromCacheThenRefresh(req, e));
});

// The page lists what it has already loaded: store what is missing (one at a time, quietly).
self.addEventListener('message', e=>{
  const d = e.data || {};
  if(d.type !== 'ew-cache' || !Array.isArray(d.urls)) return;
  e.waitUntil((async()=>{
    const c = await caches.open(ASSETS);
    for(const u of d.urls.slice(0, 600)){
      const url = String(u).split('#')[0];
      if(!sameApp(url) || isPage({ mode:'' }, url.split('?')[0]) || /\/sw\.js$/.test(url)) continue;
      if(/\.(mp3|m4a|wav|ogg|mp4|mov|webm)(\?|$)/i.test(url)) continue; // sounds come in pieces: not stored here
      try{ if(!(await c.match(url, { ignoreSearch:true }))){ const r = await fetch(url); if(storable(r)) await c.put(url, r); } }catch(err){}
    }
  })());
});
