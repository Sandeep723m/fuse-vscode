import fs from 'node:fs';
import path from 'node:path';
import {root,src,routes,render} from './render.mjs';
const dist=path.join(root,'dist');fs.mkdirSync(dist,{recursive:true});
// No user files are removed; generated pages are simply overwritten.
for(const r of routes()){
  const file=path.join(dist,r.path==='/'?'index.html':r.path.slice(1)+'/index.html');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,render(r));
}
for (const dir of ['styles','motion','js']) fs.cpSync(path.join(src,dir),path.join(dist,dir),{recursive:true});
fs.cpSync(path.join(root,'public'),dist,{recursive:true});
const missing=routes().find(r=>r.path==='/404');if(missing)fs.writeFileSync(path.join(dist,'404.html'),render(missing));
console.log('Built '+routes().length+' source routes into dist/.');