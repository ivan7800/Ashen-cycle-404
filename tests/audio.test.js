import test from 'node:test';
import assert from 'node:assert/strict';
import {tracks,scoreStep,musicScene,audioLevels,effects,roundEffect,AshAudio,arrangements,regionalBattles,SCORE_STEPS} from '../src/audio.js';
import {freshProfile,startRun,beginBattle} from '../src/engine.js';
import {valid} from '../src/storage.js';
test('fifteen original scores have distinct motifs and finite bounded notes',()=>{assert.equal(Object.keys(tracks).length,15);assert.equal(new Set(Object.values(tracks).map(t=>JSON.stringify(t.melody))).size,15);for(const id of Object.keys(tracks))for(let i=0;i<128;i++){const {beat,notes}=scoreStep(id,i);assert.ok(beat>.25&&beat<.65);for(const n of notes){assert.ok(n.m>=0&&n.m<=100);assert.ok(n.len>n.attack&&n.amp>0&&n.amp<=.13);}assert.deepEqual(scoreStep(id,i),scoreStep(id,i%SCORE_STEPS));}});
test('scene tracks all four regions and bosses, pause does not change song, outcomes differ',()=>{const p=freshProfile();assert.equal(musicScene(p,'camp'),'camp');p.unlocked=3;for(const [i,name] of ['ash','choir','salt','void'].entries()){p.run=null;startRun(p,'sentinel',i,42);assert.equal(musicScene(p,'run'),name);beginBattle(p,['shade']);assert.equal(musicScene(p,'run'),regionalBattles[i]);p.run.battle.boss=true;assert.equal(musicScene(p,'run'),['keeper','choirBoss','judge','nullBoss'][i]);}p.run.finished={outcome:'victory'};assert.equal(musicScene(p,'run'),'victory');p.run.finished.outcome='death';assert.equal(musicScene(p,'run'),'defeat');});
test('independent volume, silence and backward-compatible settings',()=>{const p=freshProfile();assert.ok(valid(p));assert.deepEqual(audioLevels(p.settings),{music:0,sfx:0});p.settings={...p.settings,music:true,sound:true,volume:.5,musicVolume:.4,effectsVolume:.8};assert.deepEqual(audioLevels(p.settings),{music:.2,sfx:.4});assert.deepEqual(audioLevels(p.settings,true),{music:0,sfx:0});assert.ok(valid(p));p.settings.musicVolume=2;assert.equal(valid(p),false);});
test('combat cues choose actual event category',()=>{assert.equal(roundEffect(['Herida −4']),'hurt');assert.equal(roundEffect(['Crítico −9']),'critical');assert.equal(roundEffect(['Eco −5']),'echo');assert.ok(Object.keys(effects).length>=15);});
test('audio context is lazy, mute stops music scheduling and hidden stops effects',async()=>{let created=0,stopped=0,started=0;const param=()=>({value:0,setTargetAtTime(v){this.value=v},setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}});const ctx={state:'running',currentTime:0,destination:{},createGain(){return {gain:param(),connect(){},disconnect(){}}},createOscillator(){return {frequency:param(),connect(){},disconnect(){},start(){started++},stop(){stopped++}}}};const a=new AshAudio(()=>{created++;return ctx});const s={music:true,sound:true,volume:.5};a.sync(s,'camp');assert.equal(created,0);await a.unlock();try{assert.ok(a.timer!==null);assert.ok(started>0);a.sync(s,'camp',false,true);assert.ok(Math.abs(a.music.gain.value-.5*.65*.45)<1e-8);a.sync(s,'ash');assert.equal(a.scene,'ash');a.sync(s,'ash',true);assert.equal(a.timer,null);assert.equal(a.sfx.gain.value,0);const n=started;a.play('hit');assert.equal(started,n);assert.ok(stopped>0);}finally{a.stopMusic();}});

test('each arrangement has four distinct phrases, bounded polyphony, ambient layer and no RNG',()=>{
 assert.equal(SCORE_STEPS,64);
 assert.deepEqual(Object.keys(arrangements).sort(),Object.keys(tracks).sort());
 for(const id of Object.keys(tracks)){
  const all=Array.from({length:64},(_,i)=>scoreStep(id,i));
  assert.equal(new Set([0,1,2,3].map(p=>JSON.stringify(all.slice(p*16,p*16+16)))).size,4,id);
  assert.ok(all.some(s=>s.notes.some(n=>n.layer==='ambience')),id);
  for(const s of all){assert.ok(s.notes.length<=8,id);assert.ok(s.notes.reduce((sum,n)=>sum+n.amp,0)<=.5,id);}
  assert.deepEqual(scoreStep(id,-1),scoreStep(id,63));
 }
 assert.deepEqual(scoreStep('__proto__',0),scoreStep('camp',0));
});
test('scene transitions retire old voices, independent mute and hidden release all music buses',async()=>{
 const gains=[],oscillators=[];
 const param=()=>({value:0,targets:[],setTargetAtTime(v,t,d){this.value=v;this.targets.push({v,t,d});},setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}});
 const ctx={state:'running',currentTime:0,destination:{},createGain(){const g={gain:param(),connect(){},disconnect(){this.disconnected=true;}};gains.push(g);return g;},createOscillator(){const o={frequency:param(),connect(){},disconnect(){},start(){},stop(t){this.stopTime=t;}};oscillators.push(o);return o;}};
 const a=new AshAudio(()=>ctx),s={music:true,sound:true,volume:.5};
 a.sync(s,'ash');await a.unlock();
 try{
  const first=a.activeBus;assert.ok(first);assert.ok(a.nodes.size>0);
  ctx.currentTime=.1;a.sync(s,'choirBattle');assert.notEqual(first,a.activeBus);assert.ok(first.gain.targets.some(x=>x.v===.0001&&x.d>.05));
  assert.ok([...a.nodes].some(n=>n.bus===first));
  for(const n of [...a.nodes])if(n.bus===first)n.o.onended();
  assert.ok(first.disconnected);assert.ok(!a.sceneBuses.has(first));
  a.play('critical');assert.ok([...a.nodes].some(n=>n.bus===a.sfx));
  a.sync({...s,sound:false},'choirBattle');assert.equal(a.sfx.gain.value,0);assert.ok([...a.nodes].filter(n=>n.bus===a.sfx).every(n=>n.stopAt<=ctx.currentTime+.025));
  a.sync(s,'choirBattle',true);assert.equal(a.timer,null);assert.equal(a.activeBus,null);assert.equal(a.music.gain.value,0);
  for(const n of [...a.nodes])n.o.onended();
  assert.equal(a.sceneBuses.size,0);assert.equal(a.nodes.size,0);
  a.sync(s,'voidBattle');assert.ok(a.activeBus);assert.ok(a.timer!==null);
 }finally{a.stopMusic();}
});
