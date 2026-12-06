import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
test('all tactical art has explicit material treatments, without external assets',()=>{
 const dir=new URL('../assets/art/tactical/',import.meta.url),files=readdirSync(dir).filter(x=>x.endsWith('.svg'));
 assert.equal(files.length,78);
 for(const file of files){const s=readFileSync(new URL(file,dir),'utf8');assert.match(s,/shape-rendering="crispEdges"/);assert.match(s,/<defs>/,file);assert.ok(!/https?:\/\//.test(s.replace('http://www.w3.org/2000/svg','')),file);
  if(file.startsWith('road-'))assert.match(s,/id="pavers"/,file);
  else if(/^canal-[1-9]/.test(file))assert.match(s,/id="ripples"/,file);
  else assert.match(s,/<linearGradient /,file);
  for(const [,id] of s.matchAll(/url\(#([^\)]+)\)/g))assert.ok(s.includes('id="'+id+'"'),file+' '+id);
 }
});
