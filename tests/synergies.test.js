import test from 'node:test';
import assert from 'node:assert/strict';
import {recipes,SYNERGY_CAP,synergyMatches,synergyAttack,travelSynergy,synergyPreview} from '../src/synergies.js';
import {freshProfile,startRun,stats,place,step,canPlace,neighbors} from '../src/engine.js';
import {W,H} from '../src/data.js';
import {valid} from '../src/storage.js';
import {readFileSync} from 'node:fs';

const run=(seed=42)=>{const p=freshProfile();startRun(p,'sentinel',0,seed);return p;};
function put(p,id,xy){p.run.hand=[id];assert.ok(canPlace(p.run,id,...xy),id+' '+xy);assert.ok(place(p,0,...xy));}
function recipeSite(p,id){
 const r=p.run,recipe=recipes[id];
 const anchors=recipe.anchor==='rock'?Array.from({length:W*H},(_,n)=>[n%W,Math.floor(n/W)]):r.path.slice(1);
 for(const xy of anchors){
  if(!canPlace(r,recipe.anchor,...xy))continue;
  const [a,b]=recipe.supports,adj=neighbors(...xy);
  for(const u of adj)for(const v of adj)if(u!==v&&canPlace(r,a,...u)&&canPlace(r,b,...v))return {anchor:xy,supports:[u,v]};
 }
 throw Error('No legal recipe site '+id);
}
test('eight recipes require two distinct orthogonal supporting types',()=>{
 assert.equal(Object.keys(recipes).length,8);
 for(const [id,r] of Object.entries(recipes)){
  const t={'5,4':r.anchor,'5,3':r.supports[0],'6,4':r.supports[1]};
  assert.deepEqual(synergyMatches(t),[{id,anchor:'5,4',cells:['5,4','5,3','6,4'],active:true}]);
  const diagonal={'5,4':r.anchor,'4,3':r.supports[0],'6,4':r.supports[1]};
  assert.equal(synergyMatches(diagonal).length,0);
  assert.equal(synergyMatches({'5,4':r.anchor,'5,3':r.supports[0],'6,4':r.supports[0]}).length,0);
 }
 assert.equal(synergyMatches({'0,0':'rock','-1,0':'wood','0,1':'canal'}).length,0);
});
test('cap is deterministic; removing a support promotes a reserve combination',()=>{
 const t={};for(const [x,y] of [[0,0],[4,0],[0,3],[4,3]]){t[x+','+y]='rock';t[(x+1)+','+y]='wood';t[x+','+(y+1)]='canal';}
 const before=structuredClone(t),m=synergyMatches(t);
 assert.equal(m.length,4);assert.equal(m.filter(x=>x.active).length,SYNERGY_CAP);
 assert.equal(synergyAttack(t),3);
 assert.deepEqual(synergyMatches(Object.fromEntries(Object.entries(t).reverse())),m);
 const change=synergyPreview(t,'erase',1,0,m);
 assert.equal(change.removed[0].anchor,'0,0');assert.equal(change.formed[0].anchor,'4,3');
 assert.deepEqual(t,before);
 assert.equal(synergyAttack({...t,'1,0':'field'}),3);
});
test('preview is immutable, deterministic and identifies real formation and dissolution',()=>{
 const t={'3,3':'rock','4,3':'wood'},before=structuredClone(t);
 const m=synergyPreview(t,'canal',3,4);
 assert.equal(m.formed.length,1);assert.equal(m.formed[0].id,'vein');
 assert.deepEqual(t,before);assert.equal(synergyPreview(t,'field',3,4).formed.length,0);
 const d=synergyPreview({...t,'3,4':'canal'},'erase',4,3);
 assert.equal(d.removed[0].id,'vein');assert.equal(d.matches.length,0);
});
test('attack transformation works through legal placement, erase and valid existing saves',()=>{
 for(let seed=0;seed<12;seed++){
  const p=run(seed),r=p.run,site=recipeSite(p,'vein'),attack=stats(p).attack;
  put(p,'rock',site.anchor);put(p,'wood',site.supports[0]);assert.equal(stats(p).attack,attack);
  const oldRng=r.rng;put(p,'canal',site.supports[1]);assert.equal(stats(p).attack,attack+1);assert.equal(r.rng,oldRng);assert.ok(valid(p));
  assert.ok(r.log.some(l=>l.text.includes('Sinergia activa: Veta de rescoldo')));
  const pressure=r.pressure;put(p,'erase',site.supports[0]);assert.equal(stats(p).attack,attack);assert.equal(r.pressure,pressure);assert.ok(valid(p));
 }
});
test('three travel transformations grant their exact additional real rewards only on crossing',()=>{
 for(const id of ['refuge','sanctuary','trade']){
  const p=run(),r=p.run,recipe=recipes[id],site=recipeSite(p,id);
  put(p,recipe.anchor,site.anchor);for(let n=0;n<2;n++)put(p,recipe.supports[n],site.supports[n]);
  const pos=r.path.findIndex(x=>x.join(',')===site.anchor.join(','));
  assert.ok(pos>0);r.pos=pos-1;r.steps=1;r.mobs={};r.paused=false;r.hp=10;
  const before={...r.resources},hp=r.hp,hand=r.hand.length;
  assert.equal(travelSynergy(r.tiles,r.path[pos-1].join(',')),null);
  assert.ok(step(p));assert.equal(r.pos,pos);
  if(id==='refuge'){assert.equal(r.resources.food-before.food,3);assert.equal(r.hp-hp,12);}
  if(id==='sanctuary'){assert.equal(r.hp-hp,11);assert.deepEqual(r.resources,before);}
  if(id==='trade'){assert.equal(r.resources.wood-before.wood,1);assert.equal(r.resources.stone-before.stone,1);assert.equal(r.resources.essence-before.essence,1);assert.equal(r.hand.length,hand+1);}
  assert.ok(valid(p));assert.ok(r.log.some(l=>l.text.startsWith(recipe.name+':')));
  put(p,'erase',site.supports[0]);assert.equal(travelSynergy(r.tiles,site.anchor.join(',')),null);assert.ok(valid(p));
 }
});
test('travel reward caps match visual activation and never reward dormant anchors',()=>{
 const t={};for(const [x,y] of [[0,0],[4,0],[0,3],[4,3]]){t[x+','+y]='crossing';t[(x+1)+','+y]='rock';t[x+','+(y+1)]='wood';}
 assert.deepEqual(travelSynergy(t,'0,0'),{id:'trade',wood:1,stone:1});
 assert.equal(travelSynergy(t,'4,3'),null);
 delete t['1,0'];assert.deepEqual(travelSynergy(t,'4,3'),{id:'trade',wood:1,stone:1});
});
test('synergy module is available in the offline package',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 const cache=JSON.parse(sw.match(/const FILES=(\[[^\n]+\]);/)[1]);
 assert.ok(cache.includes('./src/synergies.js'));
});

test('four secret recipes are discovered by legal actions and grant rewards only on traversal',()=>{for(const id of ['vigil','graves','lens','marsh']){const p=run(),r=p.run,recipe=recipes[id],site=recipeSite(p,id);put(p,recipe.anchor,site.anchor);for(let n=0;n<2;n++)put(p,recipe.supports[n],site.supports[n]);assert.ok(p.discoveries.includes(id));const old={...r.resources};r.pos=r.path.findIndex(x=>x.join(',')===site.anchor.join(','))-1;r.steps=1;r.mobs={};r.paused=false;r.hp=10;step(p);for(const [k,v] of Object.entries(recipe.travel))if(k!=='heal')assert.equal(r.resources[k]-old[k],v);assert.ok(valid(p));}});
