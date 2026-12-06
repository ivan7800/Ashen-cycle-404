import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {cards,classes,enemies} from '../src/data.js';
test('all 78 bespoke tactical assets are distinct and precached',()=>{
 const paths=[...Object.keys(cards).map(id=>'tile-'+id),'tile-camp-tile',...Object.keys(classes).concat(Object.keys(enemies)).map(id=>'unit-'+id),...['ne','ns','nw','es','ew','sw'].map(id=>'road-'+id),...Array.from({length:16},(_,i)=>'canal-'+i)].map(id=>'assets/art/tactical/'+id+'.svg');
 assert.equal(paths.length,78);
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8'),files=JSON.parse(sw.match(/const FILES=(\[[^\n]+\]);/)[1]);
 const hashes=new Set();for(const path of paths){const b=readFileSync(new URL('../'+path,import.meta.url));assert.ok(files.includes('./'+path),path);assert.match(b.toString(),/^<svg .*viewBox="0 0 32 32"/);assert.match(b.toString(),/<\/svg>\n$/);hashes.add(createHash('sha256').update(b).digest('hex'));}
 assert.equal(hashes.size,78);
});