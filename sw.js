'use strict';
const prefix = 'yeony-suite-';
const version = prefix + '64add16745e6';
const home = new URL('./',self.registration.scope).href;
const manuals = ["analog-soul/analog-soul-engineering.html","analog-soul/analog-soul-guide.html","analog-soul/analog-soul-internals.html","analog-soul/analog-soul-manual.html","analog-soul/analog-soul-plain.html","analog-soul/pro-icon-192.png","analog-soul/reference-icon-192.png","analog-soul/studio.html","chordity/pro-icon-192.png","chordity/reference-icon-192.png","chordity/studio.html","illustracy/pro-icon-192.png","illustracy/reference-icon-192.png","illustracy/studio.html","manuals/Velbitty-Guide-Evidence.pdf","manuals/chordity/information.html","manuals/chordity/license.html","manuals/chordity/manual.html","manuals/illustracy/illustracy-help.html","manuals/posity/changelog.html","manuals/posity/information.html","manuals/posty/license.html","manuals/posty/manual.html","manuals/upscaly/help.html","manuals/upscaly/instruction.html","manuals/upscaly/paper.html","manuals/yeony-guide-cover.webp","posity/pro-icon-192.png","posity/reference-icon-192.png","posity/studio.html","posty/pro-icon-192.png","posty/reference-icon-192.png","posty/studio.html","upscaly/pro-icon-192.png","upscaly/reference-icon-192.png","upscaly/studio.html"];
const files = [...manuals,'./','./assets/gallery.webp','./assets/yeony-073e7a66.webp','./yeony.svg','./assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png','./assets/yeony-192.png','./assets/yeony-512.png','./manifest.webmanifest','./analog-soul/analog-soul-dsp.html'].map(path=>new URL(path,home).href);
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
})()));
self.addEventListener('message',event=>{
 if(event.data?.type!=='YEONY_SUITE_APPLY'||event.source?.type!=='window'||!event.source.url)return;
 const page=new URL(event.source.url);
 page.search='';page.hash='';
 if(page.href!==home&&page.href!==home+'index.html')return;
 event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
// PDF readers may request only the header or the cross-reference table.
async function brochureRange(request) {
 const cached=await (await caches.open(version)).match(home+'manuals/Velbitty-Guide-Evidence.pdf');
 if(!cached)return fetch(request);
 const match=/^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('range'));
 if(!match||(!match[1]&&!match[2]))return cached;
 const pdf=await cached.blob(),size=pdf.size;
 const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
 const end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(pdf.slice(start,end+1),{status:206,headers:{
  'Content-Type':'application/pdf','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
  'Content-Range':'bytes '+start+'-'+end+'/'+size
 }});
}
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.headers.has('authorization'))return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 url.search='';url.hash='';
 if(request.headers.has('range')){
  if(url.href===home+'manuals/Velbitty-Guide-Evidence.pdf')event.respondWith(brochureRange(request));
  return
 }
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
   if(self.registration.waiting||self.registration.installing){
    const current=await cache.match(home);
    if(current)return current;
   }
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
