import assert from 'node:assert/strict';
import {runBalanceAudit} from './balance-audit.mjs';
const rows=runBalanceAudit(2);
const totals=rows.reduce((t,r)=>{for(const k of ['wins','deaths','timeouts','invalid'])t[k]+=r[k];return t;},{wins:0,deaths:0,timeouts:0,invalid:0});
console.log(JSON.stringify({seedsPerClass:2,rows,totals},null,2));
assert.equal(rows.length,40);
assert.equal(totals.wins+totals.deaths+totals.timeouts,400);
assert.equal(totals.invalid,0,'invalid simulated saves');
assert.equal(totals.timeouts,0,'expeditions exceeded 1800 steps');
