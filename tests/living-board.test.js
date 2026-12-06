import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
test('visual recovery restores byte-identical RC5 stylesheet and excludes experimental underlays',()=>{
const css=read('style.css');const gitBlob=createHash('sha1').update('blob '+css.length+'\0').update(css).digest('hex');assert.equal(gitBlob,'9ca946cf54f152b719826b57f72002593de19f21');
const files=JSON.parse(read('sw.js').toString().match(/const FILES=(\[[^\n]+\]);/)[1]);assert.equal(files.length,449);assert.ok(!files.some(p=>p.includes('/art/living/')));assert.ok(!css.toString().includes('assets/art/living/'));assert.equal(readdirSync(new URL('../assets/art/living/',import.meta.url)).length,19);
});
