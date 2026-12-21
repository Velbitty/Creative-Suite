/* Install bundle. Cache only named application assets, never user requests. */
'use strict';
const VERSION = "d130c5c7067d6343";
const APP = "suite-illustracy";
const FILES = ["apple-touch-icon.png","illustracy-help.html","illustracy.html","manifest-pro.webmanifest","manifest.webmanifest","pro-icon-192.png","pro-icon-512.png","pwa-icon-192.png","pwa-icon-512.png","pwa-icon-maskable.png","reference-icon-192.png","reference-icon-512.png","studio.html"];
const MODELS = {"illustracy-cut-model.js":{"sha256":"3db02aaa73b734254bc51e41b1403618c762072d5049f5c3a9f56b121cb212be","bytes":50054991,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/6b5da31dec3f16ea55235e6ca1f69ef22648686f/illustracy-cut-model.js","parts":["4680e525a2e309b56ded5318c8a04a827b671b93ea2b5a8332fb93c7ff89d6a9","85e7960dd4c3a2e184d4dab354d73b258cc41da4af8b4bbe0eaa6e052b7d2320","74f5f4170e79823794336b9762865a722b521ad8a857c3adf21facde7b4b4511","73bd924165ce9bd74a51358bf28a76a744a74fa0350ae80f96e23a40348e340a","4eee49c101ede845d6ecffd722b15ecc276322ce0ecf54a8e251ff0b65a65dfa","b6a9df0bd04ba405d57703f84b1c35bcdf83c171b7ed13445afe045b0c083e97","17ad78bf5b01558dcf06b5a65e5b000b3e335be1dc682fca2fb4143362c600c4","3d40097ff784ee805d3f77528768074e52a79956a933bada2a44712f0e8d62c4","283290045bb35f04674f9b07d8c30b865e31b7c5d9dd655139611a37345b4afc","2106eb68604cbdb9f6198d7e73f805e88ec12553e1f3d6070d72f91809308723","a2779ba917e642a361f25adb35f1085d9c3e1da0a62ab7e1deb6b78a2cf03b8c","d58b7c6c62c05b0d6aee6bddf01dc6986a2c4d50ebcc73bc339096048735e903","d661d08cf1570d2ff26dfb15820df3df7225f2756ca52b856c37878f80e0c885","fff3936af70e5da6f227e2740a314fd79e6614d7d085ee9b4ce3849f4f751f3e","3c1a927c8d2a4d790d9e216bf4437be11584fbe1036982e39d02b096d98c04d0","3dffbdcc0ac8f9b126e8fa55fa12b463ab59bd4967a82f698d16609ac7c6b8e9","a93d8bc16bb737c5e76716cb5f29d89315287b44832d74c37d3b36b9c78bc2f8","a46d048f78f5348b6b4ccee73dddec65991bbe8f28eda16695b04e89f6e87c7f","a39f9d20b21b815dc0df5984415e2077189b579cd25b4d7a8a7322ad26402b9a","6de12d4d282fac240572aacbbc60d0d504887f7392b8e5051d8b2fbf99b081dd","9c7f52505ed8dc31a0883be4cf9aee866db909e3e77da0f33cad7f581dcd4085","e292a8ec51da58366000978a806a3b757a5b23879db31902c62995b589ee42f2","34971e7681cdae65bf2bae1b98c4efe323dbdefb287b51bb5e85ccab3df39b2d","7c931419af60e19c29588772c8cc3fe35be0e986413950d8bc79f68eada6e582"]},"illustracy-cut-tuned.js":{"sha256":"f49077b703a7a4d126b792cdb854ff27e86647a41ed20c6a764cde3e87e1ae55","bytes":21897115,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/6b5da31dec3f16ea55235e6ca1f69ef22648686f/illustracy-cut-tuned.js","parts":["eeba618790ca230e782afdb9cdf7a04eb843a593615a9a26579edf30d8b89e36","2f1dca1ecfa5b5dbe700926fa3d543f6200b4515297e6e71a68255ca2dc02e53","901ec94e094069c8bb4d354b1d1f52fd88aeba98395212dd69e05873a4b94cdf","fee33cac7e7e6fd97c606d1a0855e76412fcc0c181f7e7268e1c974f09e83e34","5cce286406fbb15d150243ea2240db2b245f98fd81d10bc5feb1b4ef31d333e6","6e1b1e5962cf3d9a7531ff919fbce9955bd60b42de2a22aef8ea8ba4c1dcd8a7","d5767670fb5068a3d9b222fa520d8fb66d42244ab4c6e8876a5fbcd0b5e664e0","4a4eb990d4daca334c36c7c14eb8fe3b5f9236f785d12b3af8e18645922497b4","9128004eabefc8747b8ccbd86fc8fbda5b57147c2ca9f220e0b2e94c0273ee80","f1f1930d2ba2b0258bc79f3ae3de30d12599e1550730c5bb3f8285f708d7793b","d701140fe4424463160182d930325c6b67c95412a5ec3f40ac28fdfcc1a9f71d"]},"illustracy-fill-graph.js":{"sha256":"493f0720306e323b33f48d01af81121de1c2a91d1ce9af8d8bab4e4db5754fb2","bytes":1038918,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/6b5da31dec3f16ea55235e6ca1f69ef22648686f/illustracy-fill-graph.js","parts":["493f0720306e323b33f48d01af81121de1c2a91d1ce9af8d8bab4e4db5754fb2"]},"illustracy-fill-weights-back.js":{"sha256":"20b1389cbf2d7e14683266cbff7cab0d5e6a4e83183ea5fa323f379fd30c8078","bytes":42046758,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/6b5da31dec3f16ea55235e6ca1f69ef22648686f/illustracy-fill-weights-back.js","parts":["0a67b0abcd5aeb5b95b65b38e7460d3944e1ea170d2b05ed996047d87c6a71de","3da1bd2c907a34e12578cf0af157960d6c9b47aa4bcb15be34ee25274d680c3a","55a5ad9338d47191484df6adb6e3fbd07744e0c8c5996076629eb19143d4a1f3","0329f82b68a2e3326f01d522d33d8095bc47cb3cb15903f68fe653be90a810f9","ade16b7bc773e7476ecff88ca04fc909386701e4835bf729965c25e2f79b4ba8","45ac73a54f978959ef92c0f005655cbc3e85a28df4a9fe7ed34f78459ba34375","dd9de31def7c01faeeda4abe3c95a51692c2475e109b430323bcc50a7476191b","a0b0c3e138ea0ae4c5cd74d1b59da5ca8ca7175a92e60270a7a66df6008559f0","ac6b319a3f35e58e969b203e154cb0b458bd1d9ec475d285db2b50df199e3837","2a9b4744b3a6855908462493b014043cc632b7bd61fd01db94f1e2bd77a410ad","b63c7d907619b14cc6170134544081f314faadce633b90f33de9617c60a4882e","2f1918d9279fb49cd268a9dcde8bc9aaa97ca7abc5a64145a077a20406b0370e","ab1e5a20620a4cdae93faa7c2bac00cd63d268e648b50378a0a963c09128987b","c7db64ace36b9a83b3a2c2d1ea454779620068920cc7d81bd4f20625fd337ff4","c37ff9edb6f3cffde3e351574c5634b874bb8cfee6d07ef79cea17b0882706f0","815ce63f7927cdb6492e02533b0a61f2a20d4afe2dc810d238cdb2efb6746c35","80313128b43474a36109c22363c09a9a8f200a44ef5a9d2bccc3acc9e05a0689","69652facbf2a753ca92630e7bcaa6b1621b33a905432c038e7b922516d8ac7fa","6de9f00d808a4ade5c84850975928f1a7e1674b80236dd24a029d05c81cda299","bf304182ea5789c3e9cc9462fa252ba75d17761f52d92657652bbdbc5d4d0350","1edf2199a13182112c6717c4ddd6573d5d5c445f2d020a9dcddf82ae357c7bb8"]},"illustracy-fill-weights-front.js":{"sha256":"a32945d6758894eaf7005089354d44206d060fc8296ff721f25ad5ef01336713","bytes":42046760,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/6b5da31dec3f16ea55235e6ca1f69ef22648686f/illustracy-fill-weights-front.js","parts":["501a0d89c913ef7e8bfb9b7cf9878bd8304ff53a0044fb2c3494b13ecf5d396b","039800020ba159d52a44670badb2beb14decd374b82ecdc2f5a9b5d93be079d6","fd883583144bf41dd34b24df98fb167514bc83e32311733aa18b613c582b907a","446ccc273957b5f2bf710815cb79b1641691eebeca56d953979f17a54d39e0e2","774afeebb523be4d1fc756a80a809ddeb107b0a4cf35b49e087957b54bac3e9f","61a8cce8d14050535e238e84b68ae6ad1caa5d60657c5e918bfde667e1797862","7d04fb0504d635f4a5450ad704b75b1f721d757b783934098f870d503a7ac1c0","d570fc2191dca56548ab12e9bec2eaf24a14dab130d41aefa97db39cc9955203","609c94e9fc941c3df533ef342210752e27cbe0df62b62fe4c97f904acb12e965","9a5f584126ef787ab6eeae63051a16cdf597168613e18d1d229a4b8c74479dc6","1a08d9f81be8e7ee13582cb7ab014747930d414b7663cd4dbdb5b91369705ab9","e1aaac74fec54b0849ac8153cfb3e2933f66f8421f1962583d0b324d677ab9bf","e5a6df297d0ec7eac08956611a279f45ae30ed7f7b78b1d0da8c1101170687c1","2dba4254bb12035cd574bc48322ca0866a696294846a07dbd704819891659629","57af40f66c377499a524db353b2ab85c6adeef5bc288ee4997c22c511cfb867b","0a0bac616a8918e46fe28fa1aaedb28a78691739086a9dc66e0094a521861292","46d9c5de093e0467131a7d2711c445042602246ec07a559efc7081150c58eaf6","d06f351f4df9f8e187744d9595eada07b950e90c37978ca7bc96a8655dd0f150","fe9f7df576eac76e3f501249261792c5c181598d301163cdbae3f84b25e1da5e","2061bb9df68d3d2b8f27c62b619aa26a644f56279552cfdc10cb718c5994244f","0ad0ddfa2fa7df629953eb0e8a0df0bfda877749ff59df7517e172d5ea0d29fa"]},"illustracy-fill-weights-middle.js":{"sha256":"4bd4d04f6b1b4085bde1452871a5addd74e66fee37620bf70b7d1b10361f70bb","bytes":42046762,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/6b5da31dec3f16ea55235e6ca1f69ef22648686f/illustracy-fill-weights-middle.js","parts":["c88df5b59dd0c6e42a8801ef3c623f4df4fd16a4a3cfe3f312a69812129963e5","5e96422390075e5ec4608e9a96298835c56824a4b547a9ac2ac90de743f56fb9","2495227955b816f5335b0c1d4ba18ba304c5dd9b8ff494f7b2c31f6a3d60ded0","abda59316071efd1658705808f886aece48d8e8cffd543998cb26c53398bc462","ccca0d12e251f8087da7e576a959bdec209be73c92f532b350a391f8d06f89f0","8a42b9462a3f21ae52b86a179306ff8b42ebc9e7e8e2daee9e99b18835d8fd7c","8cad9b37a1517516a097f8984d1ebae05c9674e681d83a79deeaa3413b049d32","70bd6d5d24e101b356626d5e7f8cceafe122c3b7a3c015caf633a7d774a7047a","b25a6c720a6cd7b2d1ce004c4bfdfa7a3b5f4e3af289f232fa7be8c767b871cb","4d8fd750c138da39a71f0d66588b69a87a683c8093de861adeef92dc3978c650","6d13236ea59061cda80fcc07e7cc92bc568d582e74e9554573b92e8c49409e46","7c2eebb422f882d43a8648b33816ae808b0ecdf56a62ae526ce70d6b7a97494b","d01c9bd00e7bfd52eac757a969571cc9100b0df0e8aa0d5d331ca4bb8a78b31f","ff1c72ce2515c5092c286e02bd8326daf0b6e08b8ab30f42946bb48305004923","80198128d359adf798da360ac59eb591f122f987617b59c416c02c518db02424","9d10c7cd6220049df26facfb3e30420bab6e66069e44d8b4065d059719392df6","cfabaaa344ec96cba75c175de35db5b588f7d768e7f2ce006dcac7babe721063","9ee5b4cbad1e091c615ee60288ce5b02efd29a6988b1a2a318e98e54f7cc1f20","de4d469a0e148c12997325cd1641fa08b35b265e5e67fa3290fe4df371782111","705e9ab166485605ac428b7a3b66cc45881e289bb998a0dc583daad63305b825","ac883a594bf5331b2678f891ace69d6f73ecaa57e49894cd8ef4655c2dac8b67"]},"illustracy-mat.js":{"sha256":"4a71e0cf09d2b40400e5936500043d84bcc20610d32aebefe588cfbecc23bea9","bytes":15942776,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/6b5da31dec3f16ea55235e6ca1f69ef22648686f/illustracy-mat.js","parts":["c5b7a06f80b55c3f24a9fb01e2af5171afaba1ac3316295776639c436ad9c19a","3800d43b6a9ea698974628884b0ffb1b0cb384f5068797120b188b58f5c369d6","b49384fb28564a17775c2346bb0b2456c9a4bca9826790deba96d3e855df1793","5eaa364c9933a8d452d007d1a3b045ca25ac79a13da3ad42a6d489f1bbb70a36","0e028a6a6e50d6a2870df60c624749cc26a6afd3acaa40adc442507d4b09bc56","780767a7fef735e420a65c6641feb141db17335eec74d52e6c011c0670a31760","c5c3d5c09467f369034c3416fd4b7d765bc6a26fe16773d7180d541e4cd05230","574ea383f2468cabf430a6091464eadf013dfd6065902ebd0c48e4849db36329"]},"illustracy-ort.js":{"sha256":"d6eaf1dcdbf0243b45fb4639097dba502af7d001156bf2ee5a59e67153b01e7d","bytes":4792958,"url":"https://raw.githubusercontent.com/Velbitty/Illustracy/6b5da31dec3f16ea55235e6ca1f69ef22648686f/illustracy-ort.js","parts":["f8653df4f0da6d70cd7cb1bd2bb3441d3c0b649521c3a7ca100b6a3f4a596903","9bbce363bd4fc81b907faf9491f96207538ad9b2177612fb8e6ada39bf478321","b00ddeb25642f4aadffc49e9260c53ed040f00eb8ec0fa09e36a8aa465a102ba"]}};
const SCOPE = self.registration.scope;
const PREFIX = 'velvitty-pwa:' + APP + ':' + encodeURIComponent(SCOPE) + ':';
const SHELL = PREFIX + VERSION + ':shell';
const asset = path => new URL(path, SCOPE).href;
const files = new Map(FILES.map(file => [asset(file),file]));
const shellURLs = [...files.keys()];
const entry = files.has(asset('index.html')) ? 'index.html' : 'studio.html';
const models = new Map(Object.entries(MODELS).map(([file,meta])=>[asset(file),meta]));
// Embedded at build time. Only cache the declared static URLs for this scope.
const ESTIMATES = {"apple-touch-icon.png":6726,"illustracy-help.html":427838,"illustracy.html":1144177,"manifest-pro.webmanifest":735,"manifest.webmanifest":753,"pro-icon-192.png":9035,"pro-icon-512.png":49960,"pwa-icon-192.png":7036,"pwa-icon-512.png":8127,"pwa-icon-maskable.png":8127,"reference-icon-192.png":3104,"reference-icon-512.png":8847,"studio.html":56657};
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

// Every checkpoint is keyed by the complete model digest and part number.
// Retain the original 2 MiB Cache Storage entries and legacy whole-file IDB values.
const stride = 2 * MiB;
const running = new Map();
const modelKey = meta => PREFIX + 'model:' + meta.sha256;
const fallbackDB = 'yeony-offline:' + SCOPE;
const hex = async data => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),
  b => b.toString(16).padStart(2,'0')).join('');
function modelStore(mode, fn) {
  return new Promise((resolve,reject) => {
    const open = indexedDB.open(fallbackDB,1);
    open.onupgradeneeded = () => open.result.createObjectStore('assets');
    open.onerror = () => reject(open.error);
    open.onblocked = () => reject(Error('모델 저장소 사용 중'));
    open.onsuccess = () => {
      const db = open.result;
      try {
        const tx = db.transaction('assets',mode);
        const request = fn(tx.objectStore('assets'));
        tx.oncomplete = () => resolve(request.result);
        tx.onabort = () => reject(tx.error || request.error || Error('모델 저장소 오류'));
      } catch(e) { reject(e) }
      finally { db.close() }
    };
  });
}
async function alternateKeys() {
  try { return new Set(await modelStore('readonly',s=>s.getAllKeys())) }
  catch { return new Set() }
}
// Check the whole remaining download first. Existing models and checkpoints are reusable.
async function preflightModels(sorted,progress) {
  const alternate = await alternateKeys();
  let missing=0, entries=0, complete=0;
  for (const [url,meta] of sorted) {
    const keys=new Set(await caches.open(modelKey(meta)).then(c=>c.keys()).then(list=>list.map(r=>r.url)).catch(()=>[]));
    const before=missing;
    if (!keys.has(url) && !alternate.has(meta.sha256)) {
      for(let i=0;i*stride<meta.bytes;i++) {
        if (keys.has(url+'?pwa-part='+i) || alternate.has(meta.sha256+':'+i)) continue;
        missing+=Math.min(stride,meta.bytes-i*stride);
        entries++;
      }
    }
    if (before===missing) complete++;
  }
  try { await checkSpace(missing,entries) }
  catch(e) { progress(complete); throw e }
}
async function cleanModels() {
  // A previous generation remains recoverable until every replacement is verified.
  if (self.registration.installing || self.registration.waiting) return;
  const keep = new Set([...models.values()].map(m=>m.sha256));
  const prefix = PREFIX + 'model:';
  await removeOld(key => key.startsWith(prefix) && /^[a-f0-9]{64}$/.test(key.slice(prefix.length))
    && !keep.has(key.slice(prefix.length)));
  for (const key of await alternateKeys()) {
    if (typeof key==='string' && /^[a-f0-9]{64}(:\d+)?$/.test(key) && !keep.has(key.split(':')[0]))
      await modelStore('readwrite',s=>s.delete(key)).catch(()=>{});
  }
}
async function savePart(cache, key, id, bytes) {
  let first;
  try {
    if (!cache) throw Error('Cache Storage');
    await cache.put(key,new Response(bytes));
    if (!await cache.match(key)) throw Error('Cache Storage');
    return;
  } catch(e) { first=e }
  // A failed Cache.put must not discard the parts already on disk.
  try {
    await modelStore('readwrite',s=>s.put(bytes.slice().buffer,id));
  } catch(e) {
    if (isFull(first) || isFull(e)) throw spaceError();
    throw Object.assign(Error('모델 저장 실패 · 브라우저의 사이트 저장 권한과 여유 공간을 확인하세요.'),{code:'storage'});
  }
}
function sources(url,meta) {
  const list = [{src:meta.url || url,headers:{}}];
  const ref = meta.url?.match(/^https:\/\/raw\.githubusercontent\.com\/Velbitty\/Illustracy\/([a-f0-9]{40})\/(illustracy-[a-z0-9-]+\.js)$/);
  if (ref) list.push({src:'https://api.github.com/repos/Velbitty/Illustracy/contents/'+ref[2]+'?ref='+ref[1],
    headers:{Accept:'application/vnd.github.raw+json'}});
  return list;
}
async function loadModel(url,meta,job) {
  const cache = await caches.open(modelKey(meta)).catch(()=>null);
  const ids = await alternateKeys();
  const whole = await cache?.match(url).catch(()=>null);
  for (const read of [whole && (()=>whole.arrayBuffer()),
       ids.has(meta.sha256) && (()=>modelStore('readonly',s=>s.get(meta.sha256)))]) {
    if (!read) continue;
    const data = await read().catch(()=>null);
    if (data?.byteLength===meta.bytes && await hex(data)===meta.sha256) return {data};
  }
  const data = new Uint8Array(meta.bytes);
  const count = Math.ceil(meta.bytes/stride);
  const key = i => url+'?pwa-part='+i;
  const id = i => meta.sha256+':'+i;
  const part = i => data.subarray(i*stride,(i+1)*stride);
  const valid = async (i,bytes) => bytes?.byteLength===part(i).byteLength &&
    (!meta.parts || await hex(bytes)===meta.parts[i]);
  const done = new Set();
  let saved=0, error=null;
  const notify = () => {
    job.status={bytes:saved,expected:meta.bytes};
    for (const fn of job.listeners) fn(job.status);
  };
  for (let i=0; i<count; i++) {
    let bytes;
    try { bytes = await (await cache?.match(key(i)))?.arrayBuffer() } catch {}
    if (ids.has(id(i)) && !await valid(i,bytes)) {
      bytes = await modelStore('readonly',s=>s.get(id(i))).catch(()=>null);
    }
    if (await valid(i,bytes)) {
      part(i).set(new Uint8Array(bytes));
      done.add(i);
      saved+=bytes.byteLength;
    }
  }
  notify();
  try { await checkSpace(meta.bytes-saved,count-done.size) }
  catch(e) { if (!job.online) throw e; error=e }
  async function commit(i,bytes) {
    if (done.has(i)) return;
    if (!await valid(i,bytes)) throw Error('모델 구간 검증 실패');
    part(i).set(bytes);
    if (!error) {
      try { await retry(()=>savePart(cache,key(i),id(i),bytes),2) }
      catch(e) { if (!job.online) throw e; error=e }
    }
    done.add(i);
    saved+=bytes.length;
    notify();
  }
  // Some CDNs answer Range with 200. Checkpoint complete parts as the body arrives.
  async function streamAll(response,reset) {
    const reader = response.body.getReader();
    let seen=0, index=0, used=0, block=new Uint8Array(part(0).length);
    try {
      for (;;) {
        const {done:end,value}=await reader.read();
        if (end) break;
        reset();
        seen+=value.length;
        if (seen>meta.bytes) throw Error('모델 파일 크기 오류');
        for (let pos=0;pos<value.length;) {
          const n=Math.min(value.length-pos,block.length-used);
          block.set(value.subarray(pos,pos+n),used);
          pos+=n;used+=n;
          if (used===block.length) {
            await commit(index++,block);
            used=0;
            block=new Uint8Array(part(index).length);
          }
        }
      }
      if (seen!==meta.bytes) throw Error('모델 전송 중단');
    } finally { await reader.cancel().catch(()=>{}) }
  }
  const mirrors=sources(url,meta);
  async function download(i,attempt) {
    const {src,headers}=mirrors[Math.min(Math.floor(attempt/2),mirrors.length-1)];
    const start=i*stride,end=start+part(i).length-1;
    await timed(async (signal,reset) => {
      notify();
      const r=await fetch(src,{signal,cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
        credentials:meta.url?'omit':'same-origin',headers:{...headers,Range:'bytes='+start+'-'+end}});
      if (r.status===200) return streamAll(r,reset);
      if (r.status!==206) throw Error('모델 다운로드 · HTTP '+r.status);
      const range=r.headers.get('content-range');
      // Cross-origin servers may not expose Content-Range. SHA-256 still binds each position.
      if (range && range!=='bytes '+start+'-'+end+'/'+meta.bytes) throw Error('모델 응답 범위 오류');
      await commit(i,new Uint8Array(await r.arrayBuffer()));
    });
  }
  for (let i=0;i<count;i++) if (!done.has(i)) {
    await retry(attempt=>done.has(i)?undefined:download(i,attempt),mirrors.length===1?3:4);
  }
  if (await hex(data)!==meta.sha256) {
    // Legacy releases without per-part hashes cannot isolate a corrupt part.
    if (!meta.parts) for (let i=0;i<count;i++) {
      await cache?.delete(key(i)).catch(()=>{});
      await modelStore('readwrite',s=>s.delete(id(i))).catch(()=>{});
    }
    throw Error('모델 파일 무결성 검증 실패');
  }
  return {data:data.buffer,error};
}
function model(url,meta,progress) {
  let job=running.get(url);
  if (!job) {
    job={listeners:new Set(),online:!progress};
    running.set(url,job);
    job.promise=loadModel(url,meta,job).finally(()=>running.delete(url));
  }
  if (!progress) job.online=true;
  else {
    job.listeners.add(progress);
    if (job.status) progress(job.status);
  }
  return job.promise;
}

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await removeOld(key => key.startsWith(PREFIX) && /^[a-f0-9]{16}:shell$/.test(key.slice(PREFIX.length)));
  await self.clients.claim();
})()));
async function prepare(port) {
  let count = 0;
  const total = models.size;
  const report = (state,extra={}) => {
    try { port.postMessage({state,count,total,version:VERSION,...extra}) } catch {}
  };
  try {
    await bundle();
    if (total) {
      report('models');
      const sorted = [...models].sort((a,b) => a[1].bytes-b[1].bytes);
      await preflightModels(sorted, value => { count=value });
      for (const [url,meta] of sorted) {
        const result = await model(url,meta,status => report('models',status));
        if (result.error) throw result.error;
        count++;
        report('models');
      }
      await cleanModels();
    }
    report('ready');
  } catch(e) { report('incomplete',failure(e)) }
}
self.addEventListener('message',event=>{
  if(event.data?.type==='YEONY_SAVE_AND_APPLY')event.waitUntil(saveAndActivate(event));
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
    if(models.has(key)){
      const {data}=await model(key,models.get(key));
      result=new Response(data,{headers:{'Content-Type':'text/javascript; charset=utf-8','Content-Length':String(data.byteLength)}});
    } else {
      try{result=await caches.match(key,{cacheName:SHELL})}catch{}
      if(!result)return fetch(req);
    }
    if(req.method==='HEAD')return new Response(null,{status:result.status,headers:result.headers});
    return result;
  })());
});

// A waiting worker is the only participant that can see every same-origin editor.
let applyingUpdate=false;
async function saveAndActivate(event){
  const answer=event.ports?.[0];
  const tell=(ok,message)=>{try{answer?.postMessage({ok,message})}catch{}};
  if(!answer || !event.source?.url)return;
  const source=new URL(event.source.url);
  if(source.origin!==self.location.origin||(!source.href.startsWith(SCOPE)&&!['/','/index.html'].includes(source.pathname)))return;
  if(applyingUpdate)return tell(false,'다른 창에서 이미 업데이트를 준비하고 있습니다.');
  applyingUpdate=true;
  const job=crypto.randomUUID(), until=Date.now()+60000;
  const editors=async()=>{
    const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    return clients.filter(client=>{
      const u=new URL(client.url);
      u.search='';u.hash='';
      if(!u.href.startsWith(SCOPE))return false;
      const path=u.href.slice(SCOPE.length);
      const target=FILES.find(name=>['app.html','dist/index.html','illustracy.html','chordity.html','posity.html','analog-soul-dsp.html','upscaler.html'].includes(name))||'index.html';
      return path===target||path+'.html'===target||(target==='index.html'&&path==='')||(target==='dist/index.html'&&path==='dist/');
    });
  };
  const busy='작업창에서 저장 완료를 확인하지 못했습니다. 작업을 직접 저장하고 창을 다시 열어 주세요.';
  const ask=(client,phase)=>new Promise((resolve,reject)=>{
    const channel=new MessageChannel();
    const done=err=>{clearTimeout(timer);channel.port1.close();err?reject(err):resolve()};
    const timer=setTimeout(()=>done(Error(busy)),Math.max(1,until-Date.now()));
    channel.port1.onmessage=e=>done(e.data?.ok?null:Error(e.data?.message||busy));
    channel.port1.onmessageerror=()=>done(Error(busy));
    try{client.postMessage({type:'YEONY_SAVE_WORK',phase,job,until},[channel.port2])}catch{done(Error(busy))}
  });
  let clients=[];
  try{
    clients=await editors();
    const check=async()=>{
      const now=await editors();
      if(Date.now()>=until||now.length!==clients.length||clients.some(c=>!now.some(n=>n.id===c.id)))
        throw Error('작업창이 변경되었습니다. 다시 시도해 주세요.');
    };
    await Promise.all(clients.map(c=>ask(c,'save')));
    await check();
    await Promise.all(clients.map(c=>ask(c,'arm')));
    await check();
    await self.skipWaiting();
    tell(true,'저장을 확인했습니다. 업데이트를 적용합니다.');
  }catch(error){
    for(const c of clients)try{c.postMessage({type:'YEONY_SAVE_WORK',phase:'cancel',job})}catch{}
    tell(false,error.message||busy);
  }finally{applyingUpdate=false}
}
