import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// Run the Suite's own service workers against a memory-only network and offline cache.
// The imported app HTML and model files are data, never executed in CI.
export async function verifyOffline(id,entry){
  const base='https://yeon.pro/', dir=id?id+'/':'', scope=base+dir;
  const handlers={}, data=new Map();
  const self={location:new URL(scope+'sw.js'),registration:{scope},clients:{claim:async()=>{}},
    addEventListener:(type,fn)=>handlers[type]=fn,skipWaiting:async()=>{}};
  const cache={match:async key=>data.get(key)?.clone(),put:async (key,r)=>data.set(key,r)};
  const caches={keys:async()=>[],open:async()=>cache,match:cache.match};
  let online=true;
  const file=url=>fs.readFileSync(new URL(url).pathname.slice(1)||'index.html');
  const fetch=async request=>{
    const url=request.url||request;
    assert(online && url.startsWith(scope),'Offline miss or unexpected external resource');
    return new Response(file(url));
  };
  const worker=fs.readFileSync(dir+'sw.js','utf8');
  vm.runInNewContext(worker,{AbortController,setTimeout,clearTimeout,self,fetch,caches,URL,Response,Headers},{timeout:2000});
  let task;
  for(const type of ['install','activate']){
    handlers[type]({waitUntil:p=>task=p});await task;
  }
  online=false;
  const check=async (url,target)=>{
    let result;
    handlers.fetch({request:new Request(url),respondWith:p=>result=p});
    assert(result,'No offline handler for '+url);
    const response=await result;
    assert.equal(response.status,200);
    assert(Buffer.from(await response.arrayBuffer()).equals(file(target)),url);
  };
  for(const src of data.keys())await check(src+'?offline=1',src);
  const start=id?'studio.html':'';
  await check(scope,scope+start);
  if(id)await check(scope+entry,scope+entry);
  for(const name of id?['manifest.webmanifest','manifest-pro.webmanifest']:['manifest.webmanifest']){
    const manifest=JSON.parse(fs.readFileSync(dir+name));
    const resolve=p=>new URL(p,scope).href;
    assert.equal(resolve(manifest.id),scope);
    assert.equal(resolve(manifest.scope),scope);
    assert.equal(resolve(manifest.start_url),scope+start);
    assert.equal(manifest.display,'standalone');
    assert(data.has(scope+name));
    for(const size of [192,512])assert(manifest.icons.some(i=>i.sizes===size+'x'+size));
    assert(manifest.icons.some(i=>i.purpose?.includes('maskable')));
    for(const icon of manifest.icons){
      const url=resolve(icon.src);
      assert(data.has(url)&&url.startsWith(scope));
      const png=file(url);
      assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
      assert.equal(icon.sizes,png.readUInt32BE(16)+'x'+png.readUInt32BE(20));
    }
  }
  console.log('Install and offline checks passed:',id||'Suite',data.size,'cached URLs');
}
