'use strict';
const prefix = 'yeony-suite-';
const version = prefix + 'cb9cf4f6274b';
const home = new URL('./',self.registration.scope).href;
const manuals = ["analog-soul/analog-soul-engineering.html","analog-soul/analog-soul-guide.html","analog-soul/analog-soul-internals.html","analog-soul/analog-soul-manual.html","analog-soul/analog-soul-plain.html","analog-soul/pwa-icon-192.png","analog-soul/studio.html","chordity/pwa-icon-192.png","chordity/studio.html","film-filter-studio/manual.html","film-filter-studio/pwa-icon-192.png","film-filter-studio/studio.html","illustracy/pwa-icon-192.png","illustracy/studio.html","img/pwa-icon-192.png","img/studio.html","macguard/howto.html","macguard/pwa-icon-192.png","macguard/studio.html","manuals/chordity/information.html","manuals/chordity/license.html","manuals/chordity/manual.html","manuals/illustracy/illustracy-help.html","manuals/posity/changelog.html","manuals/posity/information.html","manuals/posty/license.html","manuals/posty/manual.html","manuals/upscaly/help.html","manuals/upscaly/instruction.html","manuals/upscaly/paper.html","photo-score/manual.html","photo-score/pwa-icon-192.png","photo-score/studio.html","posity/pwa-icon-192.png","posity/studio.html","posty/pwa-icon-192.png","posty/studio.html","upscaly/pwa-icon-192.png","upscaly/studio.html"];
const files = [...manuals,'./','./assets/gallery.webp','./yeony.svg','./assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png','./manifest.webmanifest','./analog-soul/analog-soul-dsp.html'].map(path=>new URL(path,home).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await Promise.all(files.map(async url=>{
  const response=await fetch(url,{cache:'reload',credentials:'same-origin'});
  if(!response.ok)throw Error('Precache failed');
  if(response.redirected){
   const resolved=new URL(response.url);
   if(resolved.origin!==self.location.origin||resolved.pathname!==new URL(url).pathname.replace(/\.html$/,''))throw Error('Unexpected redirect');
   const clean=new Headers(response.headers);
   clean.delete('content-encoding');clean.delete('content-length');
   await cache.put(url,new Response(response.body,{headers:clean}));
  }else await cache.put(url,response)
 }));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.headers.has('range')||request.headers.has('authorization'))return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 url.search='';url.hash='';
 if(files.includes(url.href+'.html'))url.pathname+='.html';
 const root=url.href===home||url.href===home+'index.html';
 const dsp=home+'analog-soul/analog-soul-dsp.html';
 const isDSP=url.href===dsp||url.href===dsp.slice(0,-5);
 if(!root&&!isDSP&&!files.includes(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  if(isDSP){
   const cached=await cache.match(dsp);
   return cached||fetch(request)
  }
  if(root){
   try{
    const response=await fetch(request);
    if(response.ok&&!response.redirected&&response.headers.get('content-type')?.includes('text/html'))await cache.put(home,response.clone()).catch(()=>{});
    return response
   }catch{
    return await cache.match(home)||Response.error()
   }
  }
  return await cache.match(url.href)||fetch(request)
 })())
});
