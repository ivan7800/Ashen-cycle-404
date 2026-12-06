import assert from 'node:assert/strict';
import {runBalanceAudit} from './balance-audit.mjs';
import {classes} from '../src/data.js';
const seeds=5,rows=runBalanceAudit(seeds),keys=['wins','deaths','timeouts','invalid'];
const empty=()=>({wins:0,deaths:0,timeouts:0,invalid:0});
const totals=rows.reduce((t,r)=>{for(const k of keys)t[k]+=r[k];return t;},empty());
const byClass=Object.fromEntries(Object.keys(classes).map(id=>[id,rows.reduce((t,r)=>{for(const k of keys)t[k]+=r.byClass[id][k];return t;},empty())]));
console.log(JSON.stringify({seedsPerClass:seeds,rows,totals,byClass},null,2));
assert.equal(rows.length,40);
assert.equal(totals.wins+totals.deaths+totals.timeouts,1000);
assert.equal(totals.invalid,0,'invalid simulated saves');assert.equal(totals.timeouts,0,'expeditions exceeded 1800 steps');
for(const [id,r] of Object.entries(byClass)){assert.equal(r.wins+r.deaths+r.timeouts,200,id);assert.equal(r.invalid,0,id);assert.ok(r.wins>0,id);}
