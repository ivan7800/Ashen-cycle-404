// Echoes of Ash: original, procedural score. No samples, network or gameplay RNG.
export const tracks={
 camp:{name:'El fuego que recuerda',bpm:62,chords:[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,58]],melody:[69,null,67,64,65,null,64,60,67,64,null,60,62,null,60,57]},
 ash:{name:'Sendero de brasas',bpm:72,chords:[[45,52,57,60],[43,50,55,58],[41,48,53,57],[40,47,52,55]],melody:[69,null,67,64,67,65,null,62,65,null,60,57,64,62,null,59]},
 choir:{name:'Voces bajo la piedra',bpm:64,chords:[[43,50,55,58],[44,51,55,60],[46,53,58,61],[42,49,54,57]],melody:[67,null,70,69,68,null,72,67,70,73,null,70,66,null,69,61]},
 salt:{name:'La deuda de sal',bpm:78,chords:[[50,57,62,65],[46,53,58,62],[48,55,60,63],[45,52,57,60]],melody:[74,72,null,69,70,null,65,62,72,75,72,null,69,67,64,null]},
 void:{name:'Donde acaba la noche',bpm:58,chords:[[42,49,54,57],[41,48,53,56],[37,44,49,52],[40,47,52,56]],melody:[66,null,73,null,65,68,null,60,61,null,64,68,64,null,56,null]},
 battle:{name:'El filo de la memoria',bpm:96,chords:[[45,52,57,60],[46,53,58,61],[43,50,55,58],[40,47,52,55]],melody:[69,64,69,null,70,65,68,61,67,62,67,null,64,59,62,55]},
 keeper:{name:'La corona del polvo',bpm:88,chords:[[38,45,50,53],[34,41,46,50],[36,43,48,51],[37,44,49,52]],melody:[62,65,69,null,58,62,65,null,60,63,67,null,61,64,68,null]},
 choirBoss:{name:'La liturgia sin rostro',bpm:84,chords:[[39,46,51,54],[40,47,52,55],[42,49,54,57],[38,45,50,53]],melody:[63,66,70,66,64,67,71,null,66,69,73,69,62,65,69,null]},
 judge:{name:'El peso del juicio',bpm:92,chords:[[41,48,53,56],[43,50,55,58],[37,44,49,52],[40,47,52,55]],melody:[65,68,72,null,67,70,74,70,61,64,68,null,64,67,71,59]},
 nullBoss:{name:'El nombre que falta',bpm:80,chords:[[36,43,48,51],[37,44,49,52],[42,49,54,57],[35,42,47,50]],melody:[60,67,63,null,61,68,64,null,66,73,69,null,59,66,62,null]},
 victory:{name:'Un mundo imperfecto',bpm:66,chords:[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],melody:[72,null,76,74,69,null,72,67,65,null,69,72,71,null,67,64]},
 defeat:{name:'La ceniza conserva tu nombre',bpm:52,chords:[[45,52,57,60],[41,48,53,57],[40,47,52,55],[45,52,57,60]],melody:[69,null,64,null,65,null,60,null,64,null,59,null,57,null,null,null]}
};
// Three additional regional battle compositions. Original exploration and guardian themes retained.
Object.assign(tracks,{
 choirBattle:{name:'Procesión de los huecos',bpm:90,chords:[[43,50,55,58],[44,51,56,60],[42,49,54,57],[39,46,51,54]],melody:[67,70,69,null,68,72,70,63,66,69,66,null,63,66,70,61]},
 saltBattle:{name:'La marcha de cristal',bpm:102,chords:[[50,57,62,65],[48,55,60,63],[46,53,58,62],[45,52,57,60]],melody:[74,69,72,74,72,null,75,67,70,65,69,70,69,64,67,62]},
 voidBattle:{name:'El pulso de la ausencia',bpm:86,chords:[[42,49,54,57],[41,48,53,56],[37,44,49,52],[35,42,47,50]],melody:[66,null,73,65,65,68,null,60,61,64,68,61,59,null,66,62]}
});
const regions=['ash','choir','salt','void'], bosses=['keeper','choirBoss','judge','nullBoss'];
export const regionalBattles=Object.freeze(['battle','choirBattle','saltBattle','voidBattle']);
const combatScenes=new Set([...regionalBattles,...bosses]);
export const arrangements=Object.freeze({
 camp:{texture:'embers',pulse:0,drone:.023,accent:.019},
 ash:{texture:'embers',pulse:.025,drone:.022,accent:.026},
 choir:{texture:'stone',pulse:.012,drone:.030,accent:.023},
 salt:{texture:'crystal',pulse:.022,drone:.018,accent:.028},
 void:{texture:'abyss',pulse:.012,drone:.034,accent:.019},
 battle:{texture:'embers',pulse:.080,drone:.024,accent:.035},
 choirBattle:{texture:'stone',pulse:.068,drone:.030,accent:.034},
 saltBattle:{texture:'crystal',pulse:.072,drone:.020,accent:.034},
 voidBattle:{texture:'abyss',pulse:.060,drone:.032,accent:.030},
 keeper:{texture:'stone',pulse:.095,drone:.030,accent:.033},
 choirBoss:{texture:'stone',pulse:.072,drone:.037,accent:.034},
 judge:{texture:'crystal',pulse:.085,drone:.025,accent:.038},
 nullBoss:{texture:'abyss',pulse:.080,drone:.040,accent:.032},
 victory:{texture:'crystal',pulse:0,drone:.015,accent:.018},
 defeat:{texture:'abyss',pulse:0,drone:.018,accent:.012}
});
export const SCORE_STEPS=64;
export function musicScene(profile,view){const r=profile.run;if(view!=='run'||!r)return 'camp';if(r.finished)return r.finished.outcome==='victory'?'victory':r.finished.outcome==='death'?'defeat':'camp';return r.battle?(r.battle.boss?bosses[r.chapter]:regionalBattles[r.chapter]):regions[r.chapter];}
const clamp=v=>Math.min(1,Math.max(0,Number.isFinite(v)?v:0));
export function audioLevels(settings,hidden=false){return {music:!hidden&&settings.music?clamp(settings.volume)*clamp(settings.musicVolume??.65):0,sfx:!hidden&&settings.sound?clamp(settings.volume)*clamp(settings.effectsVolume??.85):0};}
const hz=m=>440*2**((m-69)/12);
export function scoreStep(scene,index){
 const id=Object.hasOwn(tracks,scene)?scene:'camp',t=tracks[id],a=arrangements[id];
 const n=((Math.trunc(Number.isFinite(index)?index:0)%SCORE_STEPS)+SCORE_STEPS)%SCORE_STEPS;
 const phrase=Math.floor(n/16),i=n%16,chord=t.chords[Math.floor(i/4)],beat=60/t.bpm/2,notes=[];
 const add=(m,type,amp,len,attack,layer)=>notes.push({m,type,amp,len,attack,layer});
 const quiet=phrase===2&&!combatScenes.has(id);
 if(i%4===0){
  add(chord[0]-12,'sine',quiet?.075:.10,beat*4.25,.12,'bass');
  for(const [j,m] of chord.slice(1).entries())if(!quiet||j!==2)add(m,'sine',.029,beat*3.9,.20,'harmony');
 }
 if(i%8===0)add(chord[0]-12+(a.texture==='abyss'?1:0),'triangle',a.drone,beat*7.7,.30,'ambience');
 // Four related phrases: original motif, octave response, sparse passage, cadential answer.
 const m=t.melody[i];
 if(m!==null&&(!quiet||i%2===0)){
  const pitch=m+(phrase===1&&i%4===2?12:phrase===2&&combatScenes.has(id)&&i%4===0?-12:phrase===3&&i>=12?-12:0);
  add(pitch,a.texture==='stone'?'sine':'triangle',quiet?.034:.058,beat*(phrase===3?1.35:1.55),.025,'melody');
 }
 if(!quiet&&((a.texture==='crystal'&&i%4===3)||(a.texture==='stone'&&i%8===5)||(a.texture==='embers'&&i%8===6)||(a.texture==='abyss'&&i%8===7))){
  const pitch=chord[a.texture==='abyss'?1:2]+(a.texture==='crystal'?12:0);
  add(pitch,a.texture==='abyss'?'triangle':'sine',a.accent,beat*1.25,.055,'ambience');
 }
 if(a.pulse&&i%2===0&&(combatScenes.has(id)||(!quiet&&i%8===0)))add(i%4===0?30:36,'sine',a.pulse,.15,.006,'pulse');
 if(combatScenes.has(id)&&phrase===3&&i%4===3)add(chord[0]-5,'triangle',.043,.18,.012,'pulse');
 return {beat,notes};
}
export const effects={
 place:[[55,'triangle',.17,0],[79,'sine',.22,.07]], potion:[[60,'sine',.16,0],[67,'sine',.19,.06],[76,'sine',.24,.12]],
 pause:[[45,'triangle',.12,0]], equip:[[66,'triangle',.09,0],[73,'sine',.15,.06]], salvage:[[40,'triangle',.12,0]], trait:[[64,'sine',.18,0],[71,'triangle',.21,.08],[76,'sine',.25,.16]],
 curse:[[49,'triangle',.24,0],[37,'sine',.32,.06]], roots:[[55,'sine',.18,0],[62,'triangle',.24,.08]],
 hit:[[43,'triangle',.10,0]], hurt:[[35,'sawtooth',.09,0]], critical:[[79,'triangle',.12,0],[86,'sine',.16,.045]], poison:[[54,'sawtooth',.14,0]], echo:[[64,'sine',.22,0],[71,'sine',.23,.05]],
 encounter:[[36,'triangle',.25,0],[43,'triangle',.25,.10]], boss:[[28,'triangle',.40,0],[35,'sine',.44,.15]], win:[[60,'triangle',.14,0],[64,'triangle',.14,.11],[67,'triangle',.22,.22]], death:[[45,'sine',.40,0],[40,'triangle',.36,.18]], step:[[32,'triangle',.055,0]]
};
export function roundEffect(events){if(events.some(x=>/Crítico/.test(x)))return 'critical';if(events.some(x=>/Maldición/.test(x)))return 'curse';if(events.some(x=>/Raíces:/.test(x)))return 'roots';if(events.some(x=>/Herida/.test(x)))return 'hurt';if(events.some(x=>/veneno/i.test(x)))return 'poison';if(events.some(x=>/Eco|Alquimia/.test(x)))return 'echo';return 'hit';}
export class AshAudio{
 constructor(makeContext=()=>new (globalThis.AudioContext||globalThis.webkitAudioContext)()){
  this.makeContext=makeContext;this.ctx=null;this.timer=null;this.scene='camp';this.index=0;this.next=0;
  this.settings={};this.hidden=false;this.paused=false;this.nodes=new Set();this.sceneBuses=new Set();this.activeBus=null;
 }
 async unlock(){
  try{
   if(!this.ctx){
    this.ctx=this.makeContext();this.music=this.ctx.createGain();this.sfx=this.ctx.createGain();
    this.music.gain.value=0;this.sfx.gain.value=0;this.music.connect(this.ctx.destination);this.sfx.connect(this.ctx.destination);
   }
   if(this.ctx.state==='suspended')await this.ctx.resume();
   this.apply();
  }catch{}
 }
 sync(settings,scene,hidden=false,paused=false){
  const next=Object.hasOwn(tracks,scene)?scene:'camp',changed=next!==this.scene;
  this.settings=settings;this.hidden=hidden;this.paused=paused;
  if(changed){
   this.scene=next;this.index=0;this.retireActive(.42);
   if(this.ctx)this.next=this.ctx.currentTime+.035;
  }
  this.apply();
 }
 apply(){
  if(!this.ctx)return;
  const t=this.ctx.currentTime,v=audioLevels(this.settings,this.hidden);
  this.music.gain.cancelScheduledValues(t);this.sfx.gain.cancelScheduledValues(t);
  this.music.gain.setTargetAtTime(v.music*(this.paused?.45:1),t,v.music?.075:.012);
  this.sfx.gain.setTargetAtTime(v.sfx,t,v.sfx?.035:.012);
  if(!v.sfx)for(const n of [...this.nodes])if(n.bus===this.sfx)this.stop(n,.025);
  if(!v.music||this.hidden){this.stopMusic();return;}
  if(this.ctx.state!=='running')return;
  if(!this.activeBus){
   const bus=this.ctx.createGain();bus.gain.value=.0001;bus.connect(this.music);
   bus.gain.setTargetAtTime(1,t,.12);this.activeBus=bus;this.sceneBuses.add(bus);this.next=t+.035;
  }
  if(this.timer===null)this.timer=setInterval(()=>this.pump(),100);
  this.pump();
 }
 cleanupBus(bus){
  if(bus!==this.activeBus&&this.sceneBuses.has(bus)&&![...this.nodes].some(n=>n.bus===bus)){
   this.sceneBuses.delete(bus);try{bus.disconnect();}catch{}
  }
 }
 retireActive(fade=.42){
  if(!this.activeBus||!this.ctx)return;
  const bus=this.activeBus,t=this.ctx.currentTime;this.activeBus=null;
  try{bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(.0001,t,Math.max(.008,fade/5));}catch{}
  for(const n of [...this.nodes])if(n.bus===bus)this.stop(n,fade);
  this.cleanupBus(bus);
 }
 stopMusic(){
  if(this.timer!==null){clearInterval(this.timer);this.timer=null;}
  this.retireActive(.035);
  if(!this.ctx)return;
  const t=this.ctx.currentTime;
  for(const bus of [...this.sceneBuses]){
   try{bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(.0001,t,.008);}catch{}
   for(const n of [...this.nodes])if(n.bus===bus)this.stop(n,.035);
   this.cleanupBus(bus);
  }
 }
 stop(n,fade=.075){
  try{
   const t=this.ctx.currentTime,at=t+fade;
   if(n.stopAt!==undefined&&n.stopAt<=at)return;
   n.stopAt=at;n.g.gain.cancelScheduledValues(t);
   n.g.gain.setTargetAtTime(.0001,t,Math.max(.008,fade/5));
   n.o.stop(at);
  }catch{}
 }
 pump(){
  if(!this.ctx||this.ctx.state!=='running'||this.hidden||!this.activeBus||!audioLevels(this.settings,this.hidden).music)return;
  const t=this.ctx.currentTime;if(this.next<t)this.next=t+.04;
  let count=0;while(this.next<t+.22&&count++<4){
   const {beat,notes}=scoreStep(this.scene,this.index++);
   for(const n of notes)this.note(n,this.next,this.activeBus);
   this.next+=beat;
  }
 }
 note(n,t,bus){
  if(this.nodes.size>=96)return;
  const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=n.type;o.frequency.setValueAtTime(hz(n.m),t);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(n.amp,t+n.attack);g.gain.exponentialRampToValueAtTime(.0001,t+n.len);
  o.connect(g);g.connect(bus);const node={o,g,bus,stopAt:t+n.len+.015};this.nodes.add(node);
  o.onended=()=>{this.nodes.delete(node);try{o.disconnect();g.disconnect();}catch{}this.cleanupBus(bus);};
  o.start(t);o.stop(node.stopAt);
 }
 play(id){
  if(!this.ctx||this.ctx.state!=='running'||!audioLevels(this.settings,this.hidden).sfx)return;
  const t=this.ctx.currentTime;for(const [m,type,len,delay] of effects[id]??effects.hit)this.note({m,type,len,amp:.10,attack:.006},t+delay,this.sfx);
 }
}
