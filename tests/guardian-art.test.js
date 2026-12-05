import test from 'node:test';
import assert from 'node:assert/strict';
import {bossCue} from '../src/boss-cue.js';
import {readFileSync} from 'node:fs';
test('keeper telegraph tracks next armor gain without mutating state',()=>{const e={id:'keeper',armor:4,hp:135,max:135};const old=structuredClone(e);assert.match(bossCue(e,3).detail,/5 de defensa/);assert.equal(bossCue(e,3).urgent,true);assert.equal(bossCue(e,4).urgent,false);assert.deepEqual(e,old);});
test('choir threshold and null cadence match engine mechanics',()=>{assert.equal(bossCue({id:'choir',hp:95,max:190},0).urgent,false);assert.equal(bossCue({id:'choir',hp:94,max:190},0).urgent,true);assert.equal(bossCue({id:'null'},2).urgent,true);assert.equal(bossCue({id:'null'},3).urgent,false);assert.match(bossCue({id:'judge'},1).detail,/50%/);assert.equal(bossCue({id:'shade'},0),null);});
test('guardian atlases contain four independently drawn frames',()=>{for(const id of ['keeper','choir','judge','null']){const svg=readFileSync(new URL('../assets/art/anim/'+id+'.svg',import.meta.url),'utf8');const frames=[...svg.matchAll(/overflow="hidden">([\s\S]*?)<\/svg>/g)].map(m=>m[1]);assert.equal(frames.length,4);assert.equal(new Set(frames).size,4);assert.ok(frames.every(f=>!f.includes('transform=')));}});
