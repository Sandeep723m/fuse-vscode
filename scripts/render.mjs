import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const src = path.join(root,'src');
export const routes = () => JSON.parse(fs.readFileSync(path.join(src,'routes.json'),'utf8'));
export const esc = s => String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export function include(source, stack=[]){
  return source.replace(/<!--\s*include:\s*([^\s]+)\s*-->/g, (_, file)=>{
    const reference=path.resolve(src,file);
    if(!reference.startsWith(src+path.sep)||stack.includes(reference))throw Error('Invalid or cyclic component: '+file);
    return include(fs.readFileSync(reference,'utf8'),[...stack,reference]);
  });
}
export function render(route){
  const base=path.join(src,'pages',route.id);
  const markup=include(fs.readFileSync(path.join(base,'layout.html'),'utf8'));
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(route.title)}</title>
<meta name="description" content="${esc(route.description)}">
<link rel="icon" type="image/svg+xml" sizes="any" href="/assets/images/ShiftOrbits_Lime_Icon.svg">
<link rel="preload" href="/assets/fonts/Figtree.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="/styles/shift-orbits.css">
<link rel="stylesheet" href="/styles/routes/${route.id}.css">
</head><body>
${markup}
</body></html>`;
}
export function matchRoute(url){const p=(url.replace(/\/$/,'')||'/');return routes().find(r=>r.path===p)}
