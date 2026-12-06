import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const manifest=JSON.parse(read('ASSET-PROVENANCE.json'));
const files=JSON.parse(read('sw.js').toString().match(/const FILES=(\[[^\n]+\]);/)[1]);
for(const path of files)assert.ok(existsSync(new URL('../'+path,import.meta.url)),path);
for(const [path,meta] of Object.entries(manifest.assets)){assert.ok(files.includes('./'+path),path);assert.equal(createHash('sha256').update(read(path)).digest('hex'),meta.sha256,path);}
assert.equal(Object.keys(manifest.assets).length,203);
console.log('OK: 203 candidate PNG assets; '+files.length+' cached paths; hashes match.');

const {cards}=await import('../src/data.js');
for(const id of Object.keys(cards))assert.ok(files.includes('./assets/art/masterpiece/cards/'+id+'.png'),id);
assert.equal(Object.keys(cards).length,31);
console.log('OK: 31 individual card assets are precached.');

assert.equal(new Set(files).size,files.length);
for(let i=0;i<4;i++){const f=`assets/art/masterpiece/backgrounds/arena-${i}.png`;assert.ok(files.includes("./"+f));assert.deepEqual(manifest.assets[f].size,[640,360]);}
console.log("OK: four regional battle backgrounds precached.");

for(const id of ['sentinel','bone','stalker','medium','warden','alchemist','shade','beast','larva','wraith','thornling','leech','wing','husk','cantor','colossus','keeper','choir','judge','null']){const f=`assets/art/masterpiece/units/animation/${id}.png`;assert.ok(files.includes('./'+f));assert.deepEqual(manifest.assets[f].size,[768,192]);assert.equal(manifest.assets[f].frames,4);}
console.log('OK: twenty four-frame pilot atlases precached.');

for(let r=0;r<4;r++){for(const id of ['field','wood','rock','void-0','void-1','void-2','void-3']){const f=`assets/art/masterpiece/tilesets/regional/${r}-${id}.png`;assert.ok(files.includes('./'+f));assert.deepEqual(manifest.assets[f].size,[64,64]);assert.equal(manifest.assets[f].region,r);assert.ok(read('style.css').toString().includes(f));}}
const regional=Object.entries(manifest.assets).filter(([f])=>f.includes('/tilesets/regional/'));assert.equal(regional.length,28);assert.equal(new Set(regional.map(([,a])=>a.sha256)).size,28);
console.log('OK: 28 regional terrain PNGs, unique hashes, CSS integration and cache coverage.');

const structures=Object.entries(manifest.assets).filter(([f])=>f.includes('/landmarks/regional/'));assert.equal(structures.length,16);assert.equal(new Set(structures.map(([,a])=>a.sha256)).size,16);for(let r=0;r<4;r++)for(const id of ['hamlet','altar','tower','bastion']){const f=`assets/art/masterpiece/landmarks/regional/${r}-${id}${['hamlet','altar'].includes(id)?'-road':''}.png`;assert.ok(files.includes('./'+f));assert.deepEqual(manifest.assets[f].size,[64,64]);assert.equal(manifest.assets[f].region,r);assert.equal(manifest.assets[f].terrain,id);}console.log('OK: 16 unique regional architecture PNGs, cache and provenance.');
