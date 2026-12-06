import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {freshProfile,startRun,beginBattle,combatRound,finish} from '../src/engine.js';
import {valid,importSave} from '../src/storage.js';
import {classes,cards,enemies,chapters,legendaries} from '../src/data.js';
import {encounters,endings,endingFor} from '../src/chronicle.js';
import {focusable,activateFocused,focusToken,restoreFocus} from '../src/controls.js';

test('lethal reflected damage ends the turn before echo and tower can attack',()=>{
 const p=freshProfile();p.buildings.archive=1;startRun(p,'medium',0,42);
 const r=p.run;r.hp=1;beginBattle(p,['thornling']);const b=r.battle,e=b.enemies[0];e.hp=e.max=200;
 const before={...p.bank},kills=p.stats.kills;assert.ok(b.echo>0);
 combatRound(p);assert.equal(r.finished.outcome,'death');assert.equal(r.hp,0);
 assert.equal(b.events.length,1);assert.match(b.events[0],/^(Golpe|Crítico)/);
 assert.ok(!b.events.some(x=>x.startsWith('Eco')));assert.equal(p.stats.kills,kills);
 assert.deepEqual(p.bank,before);assert.ok(valid(p));assert.equal(finish(p,'death'),false);
});
test('warden retaliation stops a wing from striking again after being killed',()=>{
 let observed=0;
 for(let seed=0;seed<20;seed++){
  const p=freshProfile();p.buildings.watch=1;startRun(p,'warden',0,seed);
  beginBattle(p,['wing','bone']);const b=p.run.battle,[wing,bone]=b.enemies;
  wing.hp=wing.max=5;wing.armor=1000;wing.atk=10;bone.hp=bone.max=200;bone.atk=10;
  combatRound(p);
  if(wing.hp<=0&&b.events.some(x=>x.startsWith('Custodio:'))){
   observed++;const hits=b.events.filter(x=>x.startsWith('Herida')||x==='Esquiva');
   assert.ok(hits.length===2||hits.length===3&&hits[0]==='Esquiva',JSON.stringify(b.events));
  }
  assert.ok(valid(p));
 }
 assert.ok(observed>=10);
});
test('catalog IDs and narrative branches resolve, legacy save version stays at one',()=>{
 assert.equal(Object.keys(classes).length,5);assert.equal(Object.keys(cards).length,31);
 assert.equal(Object.keys(enemies).length,19);assert.equal(Object.values(enemies).filter(e=>e.boss).length,4);
 assert.equal(Object.keys(legendaries).length,5);assert.equal(Object.keys(encounters).length,12);assert.equal(Object.keys(endings).length,5);
 for(const ch of chapters)assert.ok(enemies[ch.boss].boss);
 for(const card of Object.values(cards))if(card.spawn)assert.ok(enemies[card.spawn]&&!enemies[card.spawn].boss);
 const p=freshProfile();startRun(p,'sentinel',0,42);assert.equal(p.version,1);assert.deepEqual(importSave(JSON.stringify(p)),p);
 assert.equal(endingFor({}),'balance');
});
test('native details summary can be activated and restored by standard controller navigation',()=>{
 let clicked=0,focused=0;const e={id:'score-catalog-summary',tagName:'SUMMARY',tabIndex:0,getClientRects:()=>[{}],click(){clicked++;},focus(){focused++;}};
 const root={activeElement:e,querySelectorAll:selector=>selector.includes('summary')?[e]:[]};
 assert.deepEqual(focusable(root),[e]);assert.ok(activateFocused(root));assert.equal(clicked,1);
 assert.ok(restoreFocus(root,focusToken(e)));assert.equal(focused,1);
});
test('service worker serves current cached shell and assets, never a different cache version',async()=>{
 const code=readFileSync(new URL('../sw.js',import.meta.url),'utf8'),listeners={},calls=[];
 const cache={match:async req=>{const key=typeof req==='string'?req:req.url;calls.push(key);return key==='./index.html'?'rc2-shell':key.endsWith('/src/ui.js')?'rc2-ui':undefined;}};
 const self={registration:{scope:'https://example.test/Ashen-cycle-404/'},location:{origin:'https://example.test'},addEventListener:(name,fn)=>listeners[name]=fn};
 const version=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8')).version;
 const caches={open:async name=>{assert.equal(name,'ashen-cycle-eternal-'+version);return cache;},match(){throw Error('global cache lookup');}};
 let network=0;vm.runInNewContext(code,{self,caches,URL,fetch:async()=>{network++;return 'network';}});
 async function request(url,mode='navigate',method='GET'){let p;listeners.fetch({request:{url,mode,method},respondWith:promise=>p=promise});return p;}
 assert.equal(await request(self.registration.scope+'?art=classic'),'rc2-shell');
 assert.equal(await request(self.registration.scope+'index.html'),'rc2-shell');
 assert.equal(await request(self.registration.scope+'src/ui.js','cors'),'rc2-ui');assert.equal(network,0);
 assert.equal(await request(self.registration.scope+'missing.png','cors'),'network');assert.equal(network,1);
 assert.equal(await request('https://example.test/other/'),undefined);
 assert.equal(await request('https://elsewhere.test/'),undefined);
 assert.equal(await request(self.registration.scope+'other.html'),undefined);
 assert.equal(await request(self.registration.scope,'navigate','POST'),undefined);assert.ok(calls.includes('./index.html'));
});

test('new service worker precache bypasses stale HTTP entries on every release install',async()=>{const code=readFileSync(new URL('../sw.js',import.meta.url),'utf8'),listeners={},requests=[];const self={addEventListener:(name,fn)=>listeners[name]=fn};const caches={open:async()=>({addAll:async values=>requests.push(...values)})};class Request{constructor(url,options){this.url=url;this.cache=options.cache;}}vm.runInNewContext(code,{self,caches,Request,URL});let pending;listeners.install({waitUntil:value=>pending=value});await pending;assert.ok(requests.length>450);assert.ok(requests.every(r=>r.cache==='reload'));assert.ok(requests.some(r=>r.url==='./index.html'));});
