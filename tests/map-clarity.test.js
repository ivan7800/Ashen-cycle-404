import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cards} from '../src/data.js';
import {mapCodes,mapBadge,mapKind} from '../src/map-clarity.js';
test('each terrain has a distinct compact code, meaningful category and no unsafe markup',()=>{
 assert.equal(Object.keys(mapCodes).length,Object.keys(cards).length+1);
 assert.equal(new Set(Object.values(mapCodes)).size,Object.keys(mapCodes).length);
 for(const id of Object.keys(cards)){assert.ok(mapCodes[id].length<=4);assert.ok(mapKind(id)!=='empty');}
 assert.equal(mapKind('constructor'),'empty');assert.equal(mapKind('cairn'),'danger');assert.equal(mapKind('hamlet'),'healing');
});
test('hero, enemy count and construction can coexist; empty cells carry no text',()=>{
 const html=mapBadge('hamlet',true,3);assert.match(html,/map-hero-mark.*>H</);assert.match(html,/map-enemy-mark.*>!3</);assert.match(html,/map-kind-healing.*>REF</);
 assert.equal(mapBadge('void',false,0),'');assert.equal(mapBadge('__proto__',false,0),'');
});
test('clarity module is precached',()=>{
 assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/".\/src\/map-clarity\.js"/);
});
