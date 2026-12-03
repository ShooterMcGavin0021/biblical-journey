const CACHE="biblical-journey-essentials-v0818",VERSION='0.8.18',ASSETS=["./lexicon-v0818.js","./study-bible-content-v0818.js","./study-bible-v0818.js","./index.html", "./styles-v0818.css", "./study-content-v0818.js", "./app-v0818.js", "./founder-v0818.js", "./devotional-content-v0818.js", "./devotional-v0818.js", "./notebook-v0818.js", "./startup-v0818.js", "./planner-v0818.js", "./connected-v0818.js", "./workbook-content-v0818.js", "./workbook-v0818.js", "./flashcards-v0818.js", "./help-v0818.js", "./beginner-guide-v0818.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
const scope=new URL(self.registration.scope);const assetURLs=new Set(ASSETS.map(a=>new URL(a,scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll(ASSETS.map(a=>new Request(new URL(a,scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data?.type==='release-version'&&e.ports[0])e.ports[0].postMessage({version:VERSION})});
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
if(u.pathname===new URL('version.json',scope).pathname){e.respondWith(fetch(e.request,{cache:'no-store'}));return}
if(e.request.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL('index.html',scope).pathname)){e.respondWith((async()=>{let c=await caches.open(CACHE);return await c.match(new URL('index.html',scope))||fetch(e.request)})());return}
if(assetURLs.has(u.href))e.respondWith((async()=>{let c=await caches.open(CACHE);return await c.match(e.request)||fetch(e.request)})());});
