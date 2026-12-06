import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {freshProfile,build,startRun} from '../src/engine.js';
import {buildings} from '../src/data.js';
import {campOrder,campPlan,campLayers,settlement} from '../src/camp-view.js';
test('all six settlement plots project existing levels and never mutate save',()=>{
 const p=freshProfile();assert.deepEqual(new Set(campOrder),new Set(Object.keys(buildings)));
 const before=structuredClone(p);
 assert.match(settlement(p,'farm',''),/Reconstrucción <b>0\/18/);
 assert.equal(campPlan(p,'farm').canBuild,true);
 assert.equal(campPlan(p,'forge').canBuild,false);
 assert.equal(campPlan(p,'__proto__'),null);assert.deepEqual(p,before);
});
test('construction projections match actual resource deductions through all three levels',()=>{
 for(const id of campOrder){
  const p=freshProfile();p.bank={wood:1000,stone:1000,food:1000,essence:1000};
  for(let n=0;n<3;n++){const plan=campPlan(p,id);const previous={...p.bank};assert.equal(plan.level,n);assert.ok(plan.canBuild);assert.ok(build(p,id));for(const c of plan.cost)assert.equal(p.bank[c.key],previous[c.key]-c.need);assert.equal(campPlan(p,id).level,n+1);}
  assert.equal(campPlan(p,id).canBuild,false);assert.equal(campPlan(p,id).max,true);assert.equal(build(p,id),false);
 }
});
test('active expedition and insufficient resources forbid construction',()=>{
 const p=freshProfile();assert.ok(campPlan(p,'archive').missing);startRun(p,'sentinel',0,42);
 assert.equal(campPlan(p,'farm').active,true);assert.equal(campPlan(p,'farm').canBuild,false);assert.equal(build(p,'farm'),false);
});
test('all settlement stages use existing precached assets',()=>{
 const cache=JSON.parse(readFileSync(new URL('../sw.js',import.meta.url),'utf8').match(/const FILES=(\[[^\n]+\]);/)[1]);
 for(const id of campOrder){assert.equal(campLayers(id,0).length,1);for(let lv=1;lv<=3;lv++){const a=campLayers(id,lv);assert.equal(a.length,lv);for(const path of a){assert.ok(existsSync(new URL('../'+path,import.meta.url)),path);assert.ok(cache.includes('./'+path),path);}}assert.notDeepEqual(campLayers(id,0),campLayers(id,1));}
});
