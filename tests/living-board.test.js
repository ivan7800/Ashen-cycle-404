import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Living Board underlays are distinct, local, referenced and precached',()=>{
const dir='assets/art/living/';const names=readdirSync(new URL('../'+dir,import.meta.url));assert.equal(names.length,19);const css=read('style.css');const files=JSON.parse(read('sw.js').match(/const FILES=(\[[^\n]+\]);/)[1]);const seen=new Set();for(const n of names){const p=dir+n,s=read(p);assert.match(s,/viewBox="0 0 32 32"/);assert.match(s,/shape-rendering="crispEdges"/);assert.ok(css.includes(p));assert.ok(files.includes('./'+p));assert.ok(!/https?:\/\//.test(s.replace('http://www.w3.org/2000/svg','')));seen.add(s);}assert.equal(seen.size,19);assert.match(css,/prefers-reduced-motion:no-preference/);assert.match(css,/not\(\.low-motion\)/);});
