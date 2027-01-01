// Public release collector. Read blobs without checking out or executing upstream code.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {Script} from 'node:vm';
import {verifyOffline} from './offline.mjs';
import {versionCatalog} from './versions.mjs';
const apps={
  illustracy:['Illustracy','illustracy.html'],
  posity:['Scanner','posity.html'],
  chordity:['Chordity','chordity.html'],
  posty:['Posty','index.html','app.html'],
  'analog-soul':['efx','analog-soul-dsp.html'],
  upscaly:['Upscaly','upscaler.html']
};
const icons=['apple-touch-icon.png','pwa-icon-192.png','pwa-icon-512.png','pwa-icon-maskable.png'];
const read=f=>fs.readFileSync(f,'utf8');
const bytes=f=>fs.readFileSync(f);
const digest=()=>createHash('sha256');
const sha256=b=>digest().update(b).digest('hex');
const line=(text,key)=>{
  const values=text.split('\n').filter(l=>l.startsWith('const '+key+' = '));
  assert.equal(values.length,1,key);
  return JSON.parse(values[0].slice(key.length+9,-1));
};
const replaceOnce=(text,a,b)=>{
  assert.equal(text.split(a).length,2,'Expected one instance of '+a.slice(0,50));
  return text.replace(a,()=>b);
};
const git=(...args)=>execFileSync('git',args,{timeout:240000,maxBuffer:100*1024*1024});
const url=repo=>'https://github.com/Velbitty/'+repo+'.git';
function verified(repo){
  const refs=git('ls-remote',url(repo),'refs/heads/main','refs/heads/yeon-verified').toString().trim().split('\n');
  const ref=name=>refs.find(row=>row.endsWith('\trefs/heads/'+name))?.split('\t')[0];
  const sha=ref('main');
  assert.match(sha,/^[a-f0-9]{40}$/);
  return sha===ref('yeon-verified')?sha:null;
}
function snapshot(repo,sha,dir){
  git('clone','-q','--bare','--no-tags','--depth=1','--single-branch','--branch','yeon-verified',url(repo),dir);
  const run=(...args)=>git('-C',dir,...args);
  assert.equal(run('rev-parse','HEAD').toString().trim(),sha,'Source changed during verification');
  return file=>{
    assert.match(file,/^[a-z0-9][a-z0-9._-]*$/i);
    assert.match(run('ls-tree',sha,'--',file).toString(),/^100(644|755) blob /);
    const data=run('cat-file','blob',sha+':'+file);
    assert(data.length && !data.subarray(0,128).toString().startsWith('version https://git-lfs.github.com/'));
    return data;
  };
}
function checkRelease(load,repo,sha,required){
  const {revision}=JSON.parse(load('pwa-release.json'));
  assert.match(revision,/^[a-f0-9]{16}$/);
  const sw=load('sw.js').toString();
  assert.equal(line(sw,'VERSION'),revision);
  const files=line(sw,'FILES'),models=line(sw,'MODELS');
  assert(Array.isArray(files)&&files.length<=128);
  for(const file of required)assert(files.includes(file),repo+' missing '+file);
  const h=digest().update(replaceOnce(sw,'const VERSION = "'+revision+'";','const VERSION = "";'));
  const selected=new Map();
  for(const file of files){
    const data=load(file);
    h.update(file).update(data);
    if(required.includes(file))selected.set(file,data);
  }
  assert.equal(h.digest('hex').slice(0,16),revision,'Stale upstream PWA metadata for '+repo);
  const pinned={};
  if(repo==='Illustracy')assert(Object.keys(models).length>0);
  else assert.deepEqual(models,{});
  for(const [file,meta] of Object.entries(models)){
    assert.match(file,/^illustracy-[a-z0-9-]+\.js$/);
    const data=load(file);
    assert.equal(data.length,meta.bytes);
    assert.equal(sha256(data),meta.sha256);
    const step=2*1024*1024;
    const parts=Array.from({length:Math.ceil(data.length/step)},(_,i)=>sha256(data.subarray(i*step,(i+1)*step)));
    if(meta.parts)assert.deepEqual(parts,meta.parts);
    pinned[file]={sha256:meta.sha256,bytes:meta.bytes,url:'https://raw.githubusercontent.com/Velbitty/Illustracy/'+sha+'/'+file,parts};
  }
  return {revision,selected,pinned};
}
function checkHtml(file){
  const doc=read(file);
  assert(/<html\b/i.test(doc)&&/<\/html>/i.test(doc),file);
  let count=0;
  for(const match of doc.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/ig)){
    if(!match[2].trim()||/\btype\s*=/.test(match[1]))continue;
    new Script(match[2],{filename:file,displayErrors:false});count++;
  }
  assert(count>0,'Missing app script in '+file);
}
function write(file,content){
  assert(fs.lstatSync(file).isFile(),file);
  if(!bytes(file).equals(Buffer.from(content)))fs.writeFileSync(file,content);
}
function updateEstimates(worker,dir){
  const previous=line(worker,'ESTIMATES');
  const next=Object.fromEntries(Object.keys(previous).map(f=>[f,fs.statSync(dir+(f||'index.html')).size]));
  return replaceOnce(worker,'const ESTIMATES = '+JSON.stringify(previous)+';','const ESTIMATES = '+JSON.stringify(next)+';');
}
function stage(id,revision,old,models){
  const dir=id+'/';
  const studio=read(dir+'studio.html');
  write(dir+'studio.html',replaceOnce(studio,"JSON.stringify('"+old+"')","JSON.stringify('"+revision+"')"));
  let worker=updateEstimates(read(dir+'sw.js'),dir);
  if(id==='illustracy'){
    const before=JSON.stringify(line(worker,'MODELS'));
    worker=replaceOnce(worker,'const MODELS = '+before+';','const MODELS = '+JSON.stringify(models)+';');
  }
  worker=replaceOnce(worker,'const VERSION = "'+line(worker,'VERSION')+'";','const VERSION = "__VERSION__";');
  const hash=digest().update(worker);
  for(const f of line(worker,'FILES'))hash.update(bytes(dir+f));
  write(dir+'sw.js',replaceOnce(worker,'__VERSION__',hash.digest('hex').slice(0,16)));
}
function stageRoot(html,initial,next){
  const output=replaceOnce(html,'const releaseIDs='+JSON.stringify(initial)+';','const releaseIDs='+JSON.stringify(next)+';');
  write('index.html',output);
  const base=updateEstimates(read('sw.js'),'').replace(/const version = prefix \+ '[0-9a-f]+';/,"const version = prefix + 'VERSION';");
  const hash=digest().update(output);
  for(const f of ['manifest.webmanifest','assets/gallery.webp','analog-soul/analog-soul-dsp.html',...line(base,'manuals')]){
    hash.update(f).update(bytes(f));
  }
  write('sw.js',replaceOnce(base,"'VERSION'","'"+hash.update(base).digest('hex').slice(0,12)+"'"));
}
const lock='yeon-release.json';
assert.equal(read('CNAME').trim(),'yeon.at');
assert(fs.existsSync('.nojekyll'));
const homepage=read('index.html');
const initial=JSON.parse(homepage.match(/^const releaseIDs=(.*);$/m)[1]);
assert.deepEqual(Object.keys(initial),Object.keys(apps));
const updated={...initial}, state=fs.existsSync(lock)?JSON.parse(read(lock)):{};
const pending=new Map(), allowed=new Set([lock,'index.html','sw.js']);
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'yeon-verified-'));
try{
 for(const [id,[repo,entry,out=entry]] of Object.entries(apps)){
  const old=initial[id], sha=verified(repo);
  assert.match(old,/^[a-f0-9]{16}$/);
  if(!sha){
    assert(state[id]?.revision===old,'Waiting for first verified release of '+repo);
    console.log('Skipping unverified main:',repo);continue;
  }
  if(state[id]?.commit===sha && state[id].revision===old && !process.argv.includes('--full'))continue;
  console.log('Checking',repo,sha);
  const load=snapshot(repo,sha,path.join(temp,id));
  const required=[entry,...(id==='analog-soul'?[]:icons),...(id==='posity'?['negative-printer.html']:[])];
  if(id==='posty')required.push('information.html');
  const {revision,selected,pinned}=checkRelease(load,repo,sha,required);
  if(id==='posty'){
    // Verify the original release first, then point the guide's launch links at the official app.
    const guide=selected.get('information.html').toString();
    assert(guide.includes('id="panel-manual"'),'Posty product manual is missing');
    selected.set('information.html',Buffer.from(guide.replace(/href="\.\/(?:index|studio)\.html"/g,'href="https://posty.yeon.at/" target="_blank" rel="noopener"')));
  }
  for(const [name,b] of selected){
    const file=id+'/'+(name===entry?out:name);
    allowed.add(file);
    if(old===revision)assert(bytes(file).equals(b),'Source mismatch without a new revision: '+file);
    else write(file,b);
    assert(bytes(file).equals(b),file);
  }
  if(old!==revision){
    stage(id,revision,old,pinned);
    updated[id]=revision;
    allowed.add(id+'/studio.html');allowed.add(id+'/sw.js');
  }
  state[id]={repo,commit:sha,revision,entry:out,sha256:sha256(selected.get(entry))};
  pending.set(repo,sha);
 }
 // Keep known labels for users who still have an older app cached offline.
 const previous=JSON.parse(homepage.match(/^const releaseVersions=(.*);$/m)[1]);
 const catalog=versionCatalog(state,id=>read(id+'/'+apps[id].at(-1)),previous);
 for(const id of Object.keys(apps))state[id].version=catalog[id][updated[id]];
 const withVersions=replaceOnce(homepage,'const releaseVersions='+JSON.stringify(previous)+';','const releaseVersions='+JSON.stringify(catalog)+';');
 if(withVersions!==homepage||JSON.stringify(updated)!==JSON.stringify(initial))stageRoot(withVersions,initial,updated);
 checkHtml('index.html');
 checkHtml('posty/information.html');
 assert(homepage.includes('./posty/information.html#manual'));
 assert(line(read('sw.js'),'manuals').includes('posty/information.html'));
 assert(line(read('posty/sw.js'),'FILES').includes('information.html'));
 for(const [id,[repo,entry,out=entry]] of Object.entries(apps)){
  const file=id+'/'+out;
  const studio=read(id+'/studio.html');
  assert.equal(state[id]?.repo,repo);
  assert.equal(state[id].revision,updated[id]);
  assert.equal(sha256(bytes(file)),state[id].sha256,file);
  assert(studio.includes("frame.src='./"+out+"'")&&studio.includes("JSON.stringify('"+updated[id]+"')"));
  checkHtml(file);checkHtml(id+'/studio.html');
  await verifyOffline(id,out);
 }
 await verifyOffline('');
 for(const [repo,sha] of pending)assert.equal(verified(repo),sha,'Concurrent release, retry on next sync');
 assert.deepEqual(Object.keys(state).sort(),Object.keys(apps).sort());
 fs.writeFileSync(lock,JSON.stringify(state,null,2)+'\n');
 const changed=git('ls-files','-mo','--exclude-standard','-z').toString().split('\0').filter(Boolean);
 for(const f of changed)assert(allowed.has(f),'Unexpected file: '+f);
 if(changed.length)git('add','--',...changed);
 console.log('Verified all six apps and offline caches.',changed.length,'file(s) to publish.');
}finally{fs.rmSync(temp,{recursive:true,force:true})}
