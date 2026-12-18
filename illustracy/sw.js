// Read large model files in bounded ranges. Only the verified, complete original is stored.
async function modelBytes(url,meta){
  try{return await rangedBytes(url,meta)}
  catch(error){
    // GitHub's contents endpoint serves the same pinned file. Never accept a floating reference.
    const match=meta.url?.match(/^https:\/\/raw\.githubusercontent\.com\/Velbitty\/Illustracy\/([0-9a-f]{40})\/(illustracy-[a-z0-9-]+\.js)$/);
    if(!match)throw error;
    const api='https://api.github.com/repos/Velbitty/Illustracy/contents/'+match[2]+'?ref='+match[1];
    try{return await rangedBytes(url,{...meta,url:api},true)}
    catch(fallback){throw Error(error.message+' / '+fallback.message)}
  }
}
async function rangedBytes(url,meta,api=false){
  const options={credentials:meta.url?'omit':'same-origin',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'};
  const src=meta.url||url;
  const chunk=(api?6:4)*1024*1024;
  const data=new Uint8Array(meta.bytes);
  const headers=api?{Accept:'application/vnd.github.raw+json'}:{};
  options.headers=headers;
  let error;
  for(let offset=0;offset<meta.bytes;offset+=chunk){
    const last=Math.min(meta.bytes,offset+chunk)-1;
    for(let attempt=0;attempt<3;attempt++){
      try{
        const res=await fetch(src,{...options,headers:{...headers,Range:'bytes='+offset+'-'+last}});
        if(res.status===200){
          const complete=await res.arrayBuffer();
          if(complete.byteLength!==meta.bytes)throw Error('Incomplete model');
          return complete;
        }
        if(res.status!==206)throw Error('HTTP '+res.status);
        const part=new Uint8Array(await res.arrayBuffer());
        if(part.byteLength!==last-offset+1)throw Error('Missing range');
        data.set(part,offset);error=null;break;
      }catch(e){error=e}
    }
    if(error){
      const res=await fetch(src,options);
      if(res.status!==200)throw error;
      return res.arrayBuffer();
    }
  }
  return data.buffer;
}
/* Install bundle. Cache only named application assets, never user requests. */
'use strict';
const VERSION = "e97f8227d59b7b7b";
const APP = "suite-illustracy";
const FILES = ["apple-touch-icon.png","illustracy-help.html","illustracy.html","manifest.webmanifest","pwa-icon-192.png","pwa-icon-512.png","pwa-icon-maskable.png","studio.html"];
const MODELS = {"illustracy-cut-model.js":{"sha256":"3db02aaa73b734254bc51e41b1403618c762072d5049f5c3a9f56b121cb212be","bytes":50054991,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/2039de5cfdaa51064a45e4146e43f1c773be2ea9/illustracy-cut-model.js"},"illustracy-cut-tuned.js":{"sha256":"f49077b703a7a4d126b792cdb854ff27e86647a41ed20c6a764cde3e87e1ae55","bytes":21897115,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/2039de5cfdaa51064a45e4146e43f1c773be2ea9/illustracy-cut-tuned.js"},"illustracy-fill-graph.js":{"sha256":"493f0720306e323b33f48d01af81121de1c2a91d1ce9af8d8bab4e4db5754fb2","bytes":1038918,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/2039de5cfdaa51064a45e4146e43f1c773be2ea9/illustracy-fill-graph.js"},"illustracy-fill-weights-back.js":{"sha256":"20b1389cbf2d7e14683266cbff7cab0d5e6a4e83183ea5fa323f379fd30c8078","bytes":42046758,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/2039de5cfdaa51064a45e4146e43f1c773be2ea9/illustracy-fill-weights-back.js"},"illustracy-fill-weights-front.js":{"sha256":"a32945d6758894eaf7005089354d44206d060fc8296ff721f25ad5ef01336713","bytes":42046760,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/2039de5cfdaa51064a45e4146e43f1c773be2ea9/illustracy-fill-weights-front.js"},"illustracy-fill-weights-middle.js":{"sha256":"4bd4d04f6b1b4085bde1452871a5addd74e66fee37620bf70b7d1b10361f70bb","bytes":42046762,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/2039de5cfdaa51064a45e4146e43f1c773be2ea9/illustracy-fill-weights-middle.js"},"illustracy-mat.js":{"sha256":"4a71e0cf09d2b40400e5936500043d84bcc20610d32aebefe588cfbecc23bea9","bytes":15942776,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/2039de5cfdaa51064a45e4146e43f1c773be2ea9/illustracy-mat.js"},"illustracy-ort.js":{"sha256":"d6eaf1dcdbf0243b45fb4639097dba502af7d001156bf2ee5a59e67153b01e7d","bytes":4792958,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/2039de5cfdaa51064a45e4146e43f1c773be2ea9/illustracy-ort.js"}};
const SCOPE = self.registration.scope;
const PREFIX = 'velvitty-pwa:' + APP + ':' + encodeURIComponent(SCOPE) + ':';
const SHELL = PREFIX + VERSION + ':shell';
const asset = path => new URL(path, SCOPE).href;
const files = new Map(FILES.map(file => [asset(file),file]));
const entry = files.has(asset('index.html')) ? 'index.html' : 'studio.html';
const models = new Map(Object.entries(MODELS).map(([file,meta])=>[asset(file),meta]));
const running = new Map();
const modelKey = meta => PREFIX + 'model:' + meta.sha256;
async function fill(cache,file) {
  const url = asset(file);
  const response = await fetch(url,{cache:'reload',credentials:'same-origin'});
  if (!response.ok || response.status !== 200 || response.redirected) throw Error(file);
  if (/\.(?:js|png|webmanifest|json)$/.test(file) && /text\/html/i.test(response.headers.get('Content-Type')||'')) throw Error(file);
  await cache.put(url,response);
}
async function bundle() {
  const cache = await caches.open(SHELL);
  for(let i=0;i<FILES.length;i+=4) await Promise.all(FILES.slice(i,i+4).map(file=>fill(cache,file)));
}
self.addEventListener('install',event=>event.waitUntil(bundle()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keep = new Set([SHELL,...Array.from(models.values(),modelKey)]);
  await Promise.all((await caches.keys()).filter(k=>k.startsWith(PREFIX)&&!keep.has(k)).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
// Cache each completed model in small entries. Retain prior whole-file caches.
const stride=2*1024*1024;
const failures=new Map();
function chunksOf(url,meta){
  return Array.from({length:Math.ceil(meta.bytes/stride)},(_,i)=>url+'?pwa-part='+i);
}
async function storedModel(cache,url,meta,checkOnly=false) {
  const urls=new Set((await cache.keys()).map(r=>r.url));
  if(urls.has(url))return checkOnly?true:cache.match(url);
  const keys=chunksOf(url,meta);
  if(!keys.every(k=>urls.has(k)))return null;
  if(checkOnly)return true;
  const parts=[];
  for(const key of keys){
    const response=await cache.match(key);
    if(!response)return null;
    parts.push(await response.blob());
  }
  const data=new Blob(parts,{type:'text/javascript; charset=utf-8'});
  if(data.size!==meta.bytes)return null;
  return new Response(data,{headers:{'Content-Length':String(data.size)}});
}
async function loadModel(url,meta) {
  let cache;
  try{
    cache=await caches.open(modelKey(meta));
    const saved=await storedModel(cache,url,meta);
    if(saved)return saved;
  }catch{ /* Allow a verified online response when offline storage is unavailable. */ }
  const bytes = await modelBytes(url,meta);
  if(bytes.byteLength!==meta.bytes)throw Error('모델 파일 크기를 확인하세요.');
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
  if(hash!==meta.sha256)throw Error('무결성 검증 실패 · 온라인에서 다시 열어 주세요.');
  try{
    const keys=chunksOf(url,meta);
    for(const [i,key] of keys.entries()){
      const part=new Uint8Array(bytes,i*stride,Math.min(stride,bytes.byteLength-i*stride));
      await cache.put(key,new Response(part));
    }
    failures.delete(url);
  }catch(error){
    const estimate=await self.navigator?.storage?.estimate().catch(()=>null);
    const capacity=estimate?.quota?' · 사용 '+Math.ceil(estimate.usage/1048576)+' / '+Math.floor(estimate.quota/1048576)+' MiB':'';
    failures.set(url,'저장 공간과 브라우저 설정을 확인하세요. '+error.name+capacity);
  }
  return new Response(bytes,{headers:{'Content-Type':'text/javascript; charset=utf-8','Content-Length':String(bytes.byteLength)}});
}
function model(url,meta) {
  if(!running.has(url))running.set(url,loadModel(url,meta).finally(()=>running.delete(url)));
  return running.get(url).then(r=>r.clone());
}
async function prepare(port) {
  let count=0, total=models.size;
  const report=state=>port.postMessage({state,count,total,version:VERSION});
  try {
    const cache=await caches.open(SHELL);
    const stored=new Set((await cache.keys()).map(k=>k.url));
    for(const [url,file] of files)if(!stored.has(url))await fill(cache,file);
    if(total)report('models');
    for(const [url,meta] of [...models].sort((a,b)=>a[1].bytes-b[1].bytes)) {
      const parts=await caches.open(modelKey(meta));
      if(!await storedModel(parts,url,meta,true)){
        await model(url,meta);
        if(!await storedModel(parts,url,meta,true))throw Error(failures.get(url)||'저장 공간을 확인하세요.');
      }
      count++; report('models');
    }
    report('ready');
  } catch(e) { port.postMessage({state:'incomplete',count,total,reason:e.message.substring(0,100)}) }
}
self.addEventListener('message',event=>{
  if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());
  if(event.data?.type==='PREPARE' && event.ports[0])event.waitUntil(prepare(event.ports[0]));
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(!['GET','HEAD'].includes(req.method)||req.headers.has('range')||req.headers.has('authorization'))return;
  const u=new URL(req.url);
  if(u.origin!==self.location.origin||!u.href.startsWith(SCOPE))return;
  u.search='';u.hash='';
  let key=u.href===SCOPE?asset(entry):u.href;
  if(files.has(key+'.html'))key+='.html';
  if(!files.has(key)&&!models.has(key))return;
  event.respondWith((async()=>{
    let result;
    if(models.has(key))result=await model(key,models.get(key));
    else {
      try{result=await caches.match(key,{cacheName:SHELL})}catch{}
      if(!result)return fetch(req);
    }
    if(req.method==='HEAD')return new Response(null,{status:result.status,headers:result.headers});
    return result;
  })());
});
