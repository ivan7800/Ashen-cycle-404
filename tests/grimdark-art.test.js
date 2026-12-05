import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
test('rejected raster experiments are retained, but not loaded or precached',()=>{
 const css=read('style.css').toString(),cache=JSON.parse(read('sw.js').toString().match(/const FILES=(\[[^\n]+\]);/)[1]);const hashes=new Set();
 for(const id of ['0','1','2','3','camp']){const p='assets/art/grimdark-'+id+'.png',b=read(p);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16),320);assert.equal(b.readUInt32BE(20),id==='camp'?148:124);assert.equal(b[25],3);assert.ok(!cache.includes('./'+p));assert.ok(!css.includes(p));hashes.add(createHash('sha256').update(b).digest('hex'));}assert.equal(hashes.size,5);
});
