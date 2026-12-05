import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {classes,enemies,cards} from '../src/data.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('all catalog cards, heroes and enemies have original 64px SVG assets in PWA cache',()=>{
 const cache=JSON.parse(read('sw.js').match(/const FILES=(\[[^\n]+\]);/)[1]);
 for(const id of [...Object.keys(classes),...Object.keys(enemies),...Object.keys(cards),'void','camp-tile']){
 const p='assets/art/'+id+'.svg';assert.ok(cache.includes('./'+p),p);
 const s=read(p);assert.ok(s.includes('viewBox="0 0 64 64"'),p);assert.ok(s.endsWith('</svg>\n'));
 }
 for(const s of ['ne','ns','nw','es','ew','sw'])assert.ok(cache.includes('./assets/art/road-'+s+'.svg'));
 for(const p of cache)assert.ok(existsSync(new URL('../'+p,import.meta.url)),p);
 assert.equal(new Set(cache).size,cache.length);
});
test('unit silhouettes have no opaque tile-sized background; arena and camp are cached',()=>{
 for(const id of [...Object.keys(classes),...Object.keys(enemies)])assert.ok(!read('assets/art/'+id+'.svg').includes('width="64" height="64"'),id);
 for(const id of ['arena','camp-panorama'])assert.ok(read('sw.js').includes('./assets/art/'+id+'.svg'));
});

test('each combatant has a four-pose sprite atlas and each chapter a distinct cached arena',()=>{
 const cache=JSON.parse(read('sw.js').match(/const FILES=(\[[^\n]+\]);/)[1]);
 for(const id of [...Object.keys(classes),...Object.keys(enemies)]){
  const p='assets/art/anim/'+id+'.svg',s=read(p);
  assert.ok(cache.includes('./'+p),p);assert.ok(s.includes('viewBox="0 0 256 64"'),p);
  for(const x of [0,64,128,192])assert.ok(s.includes('x="'+x+'" y="0" width="64"'),p);
  assert.equal((s.match(/overflow="hidden"/g)||[]).length,4,p);
 }
 const scenes=new Set();for(let i=0;i<4;i++){const p='assets/art/arena-'+i+'.svg';assert.ok(cache.includes('./'+p));scenes.add(read(p));}assert.equal(scenes.size,4);
});
