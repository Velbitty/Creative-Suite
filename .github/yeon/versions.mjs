// Build-time only. Parse release labels as data, never execute upstream code.
// These pre-catalog revisions either omit the label or show only the major line.
const prior={
 "illustracy":{"d9e27ea23fcfacb2":"v0.61g;0_1[20]"},
 "posity":{"d25fec88f76a14a4":"v2.12.0"},
 "chordity":{"0aa0a681cddf6665":"v1.26.7"},
 "posty":{"a7e309e5899f1559":"v2.0","1e1c72cf526dc6ed":"v2.2.4","0d539e074fad945f":"v2.4.12"},
 "analog-soul":{"cd8514559c8379bf":"v3.1.19","ca65592320dcd9ab":"v3.1.19","3ea4997571f2ea02":"v3.1.19"},
 "upscaly":{"991e0b4e2c6e095e":"v1.3.1"}
};
export function versionFor(id,revision,html){
 const pinned=prior[id]?.[revision];
 if(pinned)return pinned;
 const patterns={
  posty:/<meta\s+name=["']posty-version["']\s+content=["']([^"']+)["']/i,
  posity:/^\s*const\s+VERSION\s*=\s*["']([^"']+)["']/m,
  'analog-soul':/<sub>\s*DSP ENGINE\s+v([^<]+)<\/sub>/i
 };
 const marker=patterns[id]||/<span\s+class=["']ver(?:\s+[^"']*)?["'][^>]*>\s*v([^<]+)<\/span>/i;
 const label=html.match(marker)?.[1].trim().replace(/^v/i,'');
 // A missing or unrecognized marker must never turn a previous number into a new one.
 return label&&/^[0-9][0-9A-Za-z._;+\[\]-]{0,38}$/.test(label)?'v'+label:'';
}
export function versionCatalog(releases,readEditor,previous={}){
 const catalog={};
 for(const [id,{revision}] of Object.entries(releases)){
  if(!/^[a-f0-9]{16}$/.test(revision))throw Error('Invalid release ID for '+id);
  const versions={...prior[id],...previous[id]};
  versions[revision]=versionFor(id,revision,readEditor(id));
  catalog[id]=versions;
 }
 return catalog;
}
