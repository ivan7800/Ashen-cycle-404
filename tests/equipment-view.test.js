import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {equipmentPresentation,equipmentIconPaths} from '../src/equipment-view.js';
import {slots,rarities,legendaries} from '../src/data.js';
import {freshProfile,startRun,salvage} from '../src/engine.js';
test('all five slots, rarities and legendary names are projected from the real catalog',()=>{
 for(const slot of Object.keys(slots)){
  const empty=equipmentPresentation(slot);assert.equal(empty.empty,true);assert.equal(empty.label,slots[slot]);
  for(let rarity=0;rarity<5;rarity++){const i={slot,id:1,rarity,level:3,stats:{attack:2}};const before=structuredClone(i),e=equipmentPresentation(slot,i);assert.equal(e.rarity,rarities[rarity]);assert.equal(e.level,3);assert.equal(e.legendary,rarity===4?legendaries[slot]:null);assert.equal(e.salvage,rarity+1);assert.deepEqual(i,before);}
 }
 assert.equal(equipmentPresentation('__proto__'),null);
});
test('all ten new original icon files are distinct, valid SVG roots and cached',()=>{
 const cache=JSON.parse(readFileSync(new URL('../sw.js',import.meta.url),'utf8').match(/const FILES=(\[[^\n]+\]);/)[1]);
 const paths=equipmentIconPaths();assert.equal(paths.length,10);const hashes=new Set();
 for(const path of paths){const b=readFileSync(new URL('../'+path,import.meta.url));assert.ok(cache.includes('./'+path),path);assert.match(b.toString(),/^<svg .*viewBox="0 0 48 48"/);assert.match(b.toString(),/<\/svg>\n$/);hashes.add(createHash('sha256').update(b).digest('hex'));}
 assert.equal(hashes.size,10);
});
test('displayed salvage yield agrees with real engine across all five rarities',()=>{
 for(let rarity=0;rarity<5;rarity++){const p=freshProfile();startRun(p,'sentinel',0,42);const i={id:p.run.nextId++,slot:'weapon',rarity,level:1,stats:{attack:5}};p.run.inventory.push(i);const before=p.run.resources.stone;assert.ok(salvage(p,i.id));assert.equal(p.run.resources.stone-before,equipmentPresentation(i.slot,i).salvage);}
});
