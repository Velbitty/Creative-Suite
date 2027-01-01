// Public output verification only. Never copy app bundles into the Suite.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Script,runInNewContext} from 'node:vm';
const read=file=>readFileSync(file,'utf8');
const html=read('index.html'),sw=read('sw.js'),play=read('play/index.html');
assert.equal(read('CNAME').trim(),'yeony.app');
const manifest=JSON.parse(read('manifest.webmanifest'));
assert.equal(manifest.scope,'./');
assert.equal(manifest.name,'Yeony App Creative Suite');
assert.equal(manifest.short_name,'Yeony App');
assert(html.includes('<title>'+manifest.name+'</title>'));
assert.equal(play.split('<b>Yeony App</b>&nbsp;<span>Creative Suite</span>').length-1,2);
new Script(sw);
for(const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(script);
const sections=html.slice(html.indexOf('const catalog='),html.indexOf('const pages='));
const {catalog,apps}=runInNewContext(sections+';({catalog,apps})');
assert.equal(JSON.stringify(catalog),JSON.stringify(JSON.parse(read('yeon-release.json'))));
const hosts={illustracy:'illustracy',posity:'scanner',chordity:'chordity',posty:'posty','analog-soul':'efx',upscaly:'upscaly'};
assert.deepEqual(Array.from(apps,a=>a.id),Object.keys(hosts));
assert.doesNotMatch(html,/location\.replace\(|\.get\(['"]open['"]\)|launch-screen|\/studio\.html|YEONY_SAVE_AND_APPLY/);
assert(!play.includes('?open='));
const sizes=JSON.parse(sw.match(/^const ESTIMATES = (.*);$/m)[1]);
for(const a of apps){
 const origin='https://'+hosts[a.id]+'.yeony.app/';
 assert.equal(a.url,origin+(a.id==='analog-soul'?'analog-soul-dsp.html':''));
 assert.equal(a.updateURL,origin+'update.html');
 assert.deepEqual(Object.keys(catalog[a.id]).sort(),['repo','revision','version']);
 assert.match(a.revision,/^[a-f0-9]{16}$/);
 assert.equal(play.split('href="'+a.url+'"').length-1,a.id==='posty'?3:2);
 assert(read('README.md').includes('('+a.updateURL+')'));
 for(const name of readdirSync(a.id)){
  if(a.id==='posty'&&name==='information.html')continue;
  if(a.id==='analog-soul'&&/^(?:LICENSE\.md|analog-soul-(?:engineering|guide|internals|manual|plain)\.html)$/.test(name))continue;
  assert.match(name,/^(reference|pro)-icon-192\.png$/,a.id+'/'+name);
 }
 for(const style of ['reference','pro'])assert(sizes[a.id+'/'+style+'-icon-192.png']);
}
assert(sizes['play/index.html']&&sizes['refund.html']&&sizes['manuals/Velbitty-Guide-Evidence.pdf']);
const digest=createHash('sha256');
for(const [path,length] of Object.entries(sizes)){
 const file=readFileSync(path||'index.html');
 assert.equal(file.length,length,path);
 digest.update(path).update(file);
}
const version=sw.match(/^const version = prefix \+ '([a-f0-9]{12})';$/m)[1];
assert.equal(digest.update(sw.replace("'"+version+"'","'VERSION'")).digest('hex').slice(0,12),version);
console.log('PASS Creative Suite',version,apps.length,'direct launch and update routes,',Object.keys(sizes).length,'offline assets');
