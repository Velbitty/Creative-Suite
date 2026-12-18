'use strict';
const prefix='yeony-analog-'+self.registration.scope+'-';
const version=prefix+'b824b11fed56';
const list=["analog-soul-dsp.html","analog-soul-engineering.html","analog-soul-guide.html","analog-soul-internals.html","analog-soul-manual.html","analog-soul-plain.html","apple-touch-icon.png","manifest.webmanifest","offline.html","pwa-icon-192.png","pwa-icon-512.png","pwa-icon-maskable.png","studio.html"].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await Promise.all(list.map(async url=>{
  const res=await fetch(url,{cache:'reload',credentials:'same-origin'});
  if(!res.ok)throw Error('Precache failed');
  if(res.redirected){
   const resolved=new URL(res.url);
   if(resolved.origin!==self.location.origin||resolved.pathname!==new URL(url).pathname.replace(/\.html$/,''))throw Error('Unexpected redirect');
   const headers=new Headers(res.headers);
   headers.delete('content-encoding');headers.delete('content-length');
   await cache.put(url,new Response(res.body,{headers}));
  }else await cache.put(url,res);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 url.search='';url.hash='';
 if(list.includes(url.href+'.html'))url.pathname+='.html';
 if(!list.includes(url.href))return;
 e.respondWith((async()=>await (await caches.open(version)).match(url.href)||fetch(e.request))());
});
