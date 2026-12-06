import {runBalanceAudit,runWorldAudit} from './balance-audit.mjs';
import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('qa-screenshots',{recursive:true});
const start=performance.now(),campaign=runBalanceAudit(50),world=runWorldAudit(100),rows=[...campaign,...world];
const report={total:rows.reduce((n,r)=>n+r.wins+r.deaths+r.retreats+r.timeouts,0),elapsedMs:Math.round(performance.now()-start),rows};
writeFileSync('qa-screenshots/release-balance.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({total:report.total,invalid:rows.reduce((n,r)=>n+r.invalid,0),timeouts:rows.reduce((n,r)=>n+r.timeouts,0),elapsedMs:report.elapsedMs}));
if(rows.some(r=>r.invalid||r.timeouts))process.exitCode=1;
