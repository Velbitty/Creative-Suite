'use strict';
const prefix = 'yeony-suite-';
const version = prefix + 'bd2d1058a445';
const home = new URL('./',self.registration.scope).href;
const manuals = ["illustracy/reference-icon-192.png","illustracy/pro-icon-192.png","posity/reference-icon-192.png","posity/pro-icon-192.png","chordity/reference-icon-192.png","chordity/pro-icon-192.png","posty/reference-icon-192.png","posty/pro-icon-192.png","analog-soul/reference-icon-192.png","analog-soul/pro-icon-192.png","upscaly/reference-icon-192.png","upscaly/pro-icon-192.png","manuals/Velbitty-Guide-Evidence.pdf","manuals/chordity/information.html","manuals/chordity/license.html","manuals/chordity/manual.html","manuals/illustracy/illustracy-help.html","manuals/posity/changelog.html","manuals/posity/information.html","manuals/posty/license.html","manuals/posty/manual.html","manuals/upscaly/help.html","manuals/upscaly/instruction.html","manuals/upscaly/paper.html","manuals/yeony-guide-cover.webp","play/art.webp","play/index.html","play/sea.webp","play/studio.webp","play/yeony.webp","posty/information.html","refund.html","analog-soul/analog-soul-engineering.html","analog-soul/analog-soul-guide.html","analog-soul/analog-soul-internals.html","analog-soul/analog-soul-manual.html","analog-soul/analog-soul-plain.html"];
const files = [...manuals,'./','./assets/gallery.webp','./assets/yeony-073e7a66.webp','./yeony.svg','./assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png','./assets/yeony-192.png','./assets/yeony-512.png','./manifest.webmanifest'].map(path=>new URL(path,home).href);
const SCOPE = home;
const SHELL = version;
const shellURLs = files;
// Embedded at build time. Only cache the declared static URLs for this scope.
const ESTIMATES = {"illustracy/reference-icon-192.png":3104,"illustracy/pro-icon-192.png":9035,"posity/reference-icon-192.png":2211,"posity/pro-icon-192.png":7173,"chordity/reference-icon-192.png":2775,"chordity/pro-icon-192.png":10271,"posty/reference-icon-192.png":2578,"posty/pro-icon-192.png":9492,"analog-soul/reference-icon-192.png":2440,"analog-soul/pro-icon-192.png":11165,"upscaly/reference-icon-192.png":1617,"upscaly/pro-icon-192.png":9101,"manuals/Velbitty-Guide-Evidence.pdf":4252115,"manuals/chordity/information.html":362159,"manuals/chordity/license.html":17406,"manuals/chordity/manual.html":980297,"manuals/illustracy/illustracy-help.html":427842,"manuals/posity/changelog.html":30900,"manuals/posity/information.html":2837118,"manuals/posty/license.html":19796,"manuals/posty/manual.html":359,"manuals/upscaly/help.html":24582,"manuals/upscaly/instruction.html":60412,"manuals/upscaly/paper.html":196481,"manuals/yeony-guide-cover.webp":91064,"play/art.webp":678354,"play/index.html":505522,"play/sea.webp":473114,"play/studio.webp":512060,"play/yeony.webp":10138,"posty/information.html":621557,"refund.html":21355,"analog-soul/analog-soul-engineering.html":691761,"analog-soul/analog-soul-guide.html":647962,"analog-soul/analog-soul-internals.html":896058,"analog-soul/analog-soul-manual.html":898076,"analog-soul/analog-soul-plain.html":598258,"":260171,"assets/gallery.webp":604900,"assets/yeony-073e7a66.webp":107638,"yeony.svg":143737,"assets/icon-180.png":21091,"assets/icon-192.png":39895,"assets/icon-512.png":168689,"assets/yeony-192.png":17008,"assets/yeony-512.png":74777,"manifest.webmanifest":963};
const MiB = 1024 * 1024;
const isFull = e => e?.name === 'QuotaExceededError' || e?.code === 'space';
function spaceError(required, free) {
  const mb = n => Math.ceil(n / MiB);
  const detail = Number.isFinite(free) ? ' (필요 약 '+mb(required)+' MiB, 사용 가능 약 '+Math.floor(free/MiB)+' MiB)' : '';
  return Object.assign(Error('브라우저 저장 공간이 부족합니다'+detail+'. 공간을 확보한 뒤 다시 열어 주세요.'), {code:'space'});
}
async function checkSpace(bytes, entries) {
  if (!bytes) return;
  let info;
  try { info = await self.navigator?.storage?.estimate() } catch {}
  if (!Number.isFinite(info?.quota) || !Number.isFinite(info.usage)) return;
  const free = Math.max(0, info.quota - info.usage);
  // The active version cannot be counted as reclaimable during installation.
  const required = Math.ceil(bytes * 1.03) + entries * 8192;
  if (free < required) throw spaceError(required, free);
}
function failure(e) {
  if (isFull(e)) return {code:'space', reason:e.code === 'space' ? e.message : spaceError().message};
  return {code:e?.code === 'storage' ? 'storage' : 'download',
    reason:(e?.message || '오프라인 저장에 실패했습니다.').slice(0,160)};
}
async function retry(task, attempts = 3) {
  for (let n = 0; ; n++) {
    try { return await task(n) }
    catch (e) {
      if (isFull(e) || n+1 >= attempts || self.navigator?.onLine === false) throw e;
      await new Promise(resolve => setTimeout(resolve, 600 * 2 ** n));
    }
  }
}
async function timed(task) {
  const controller = new AbortController();
  let timer;
  const reset = () => {
    clearTimeout(timer);
    timer = setTimeout(() => controller.abort(), 45000);
  };
  reset();
  try { return await task(controller.signal, reset) }
  finally { clearTimeout(timer) }
}
async function saveAsset(cache, url) {
  await retry(() => timed(async signal => {
    const path = new URL(url).pathname;
    const r = await fetch(url, {cache:'reload', credentials:'same-origin', signal});
    if (r.status !== 200 || r.headers.get('cf-mitigated') === 'challenge') throw Error(path+' · HTTP '+r.status);
    if (r.redirected) {
      const end = new URL(r.url);
      if (end.origin !== self.location.origin || end.search ||
          end.pathname !== path.replace(/(?:index)?\.html$/,''))
        throw Error(path+' · 예상하지 못한 이동');
    }
    const type = r.headers.get('Content-Type') || '';
    if (/\.html$|\/$/.test(path) && type && !/text\/html|application\/(?:octet-stream|xhtml\+xml)/i.test(type)) throw Error(path+' · HTML 형식 오류');
    if (!/\.html$|\/$/.test(path) && /text\/html/i.test(type)) throw Error(path+' · 파일 형식 오류');
    const data = await r.blob();
    if (!data.size) throw Error(path+' · 빈 응답');
    // Normalise clean-URL redirects and decoded bodies. Preserve the MIME and CSP.
    const headers = new Headers(r.headers);
    for (const key of ['content-encoding','content-length','transfer-encoding','vary','set-cookie']) headers.delete(key);
    await cache.put(url, new Response(data, {headers}));
    if (!await cache.match(url)) throw Error(path+' · 저장 확인 실패');
  }));
}
let filling;
function bundle() {
  if (!filling) filling = (async () => {
    const cache = await caches.open(SHELL);
    const missing = [];
    for (const url of shellURLs) if (!await cache.match(url)) missing.push(url);
    const bytes = missing.reduce((sum,url) => sum + (ESTIMATES[url.slice(SCOPE.length)] || 65536), 0);
    await checkSpace(bytes, missing.length);
    // Settle all in-flight writes before rejecting an install.
    for (let i=0; i<missing.length; i+=3) {
      const group = await Promise.allSettled(missing.slice(i,i+3).map(url => saveAsset(cache,url)));
      const error = group.find(result => result.status === 'rejected');
      if (error) throw error.reason;
    }
  })().finally(() => { filling = null });
  return filling;
}
async function installShell() {
  const fresh = !(await caches.keys()).includes(SHELL);
  try { await bundle() }
  catch (error) {
    // Roll back only a newly created candidate, never a working release.
    if (fresh) try { await caches.delete(SHELL) } catch {}
    try {
      const windows = await self.clients.matchAll({includeUncontrolled:true,type:'window'});
      for (const client of windows) {
        if (client.url.startsWith(SCOPE) || new URL(client.url).pathname === '/')
          client.postMessage({type:'YEONY_STORAGE_ERROR',scope:SCOPE,...failure(error)});
      }
    } catch {}
    throw error;
  }
}
async function removeOld(owned) {
  // Only the newly activated worker can prune earlier releases.
  try {
    for (const key of await caches.keys())
      if (key !== SHELL && owned(key)) await caches.delete(key).catch(() => {});
  } catch {}
}
self.addEventListener('install', event => event.waitUntil(installShell()));

self.addEventListener('message',event=>{
 if(event.data?.type==='REPAIR'){
  event.waitUntil(bundle().catch(e=>event.source?.postMessage({type:'YEONY_STORAGE_ERROR',scope:SCOPE,...failure(e)})));
  return;
 }
 if(event.data?.type==='PREPARE'&&event.ports?.[0]){
 const port=event.ports[0];
 const report=(state,extra={})=>port.postMessage({state,count:0,total:0,version,...extra});
 report('saving');
 event.waitUntil(bundle().then(()=>report('ready'),e=>report('incomplete',failure(e))));
 return;
 }
 if(event.data?.type!=='YEONY_SUITE_APPLY'||event.source?.type!=='window'||!event.source.url)return;
 const page=new URL(event.source.url);
 page.search='';page.hash='';
 if(page.href!==home&&page.href!==home+'index.html')return;
 event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await removeOld(key=>/^yeony-suite-[a-f0-9]{12}$/.test(key));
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
 const playPath=new URL('play',home).pathname;
 if(url.pathname===playPath){
  url.pathname+='/';
  event.respondWith(Response.redirect(url.href,301));return;
 }
 if(url.pathname===playPath+'/')url.pathname+='index.html';
 url.search='';url.hash='';
 if(request.headers.has('range')){
  if(url.href===home+'manuals/Velbitty-Guide-Evidence.pdf')event.respondWith(brochureRange(request));
  return
 }
 if(files.includes(url.href+'.html'))url.pathname+='.html';
 const root=url.href===home||url.href===home+'index.html';
 if(!root&&!files.includes(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  if(root){
   const current=await cache.match(home);
   if(current)return current;
   return fetch(request)
  }
  return await cache.match(url.href)||fetch(request)
 })())
});
