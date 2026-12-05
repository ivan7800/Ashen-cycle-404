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
const regions=['ash','choir','salt','void'], bosses=['keeper','choirBoss','judge','nullBoss'];
export function musicScene(profile,view){const r=profile.run;if(view!=='run'||!r)return 'camp';if(r.finished)return r.finished.outcome==='victory'?'victory':r.finished.outcome==='death'?'defeat':'camp';return r.battle?(r.battle.boss?bosses[r.chapter]:'battle'):regions[r.chapter];}
const clamp=v=>Math.min(1,Math.max(0,Number.isFinite(v)?v:0));
export function audioLevels(settings,hidden=false){return {music:!hidden&&settings.music?clamp(settings.volume)*clamp(settings.musicVolume??.65):0,sfx:!hidden&&settings.sound?clamp(settings.volume)*clamp(settings.effectsVolume??.85):0};}
const hz=m=>440*2**((m-69)/12);
export function scoreStep(scene,index){const t=tracks[scene]??tracks.camp;const i=index%16;const chord=t.chords[Math.floor(i/4)],beat=60/t.bpm/2;const notes=[];
 if(i%4===0){notes.push({m:chord[0]-12,type:'sine',amp:.12,len:beat*4.5,attack:.16});for(const m of chord.slice(1))notes.push({m,type:'sine',amp:.035,len:beat*4.2,attack:.22});}
 if(t.melody[i]!==null)notes.push({m:t.melody[i],type:'triangle',amp:.065,len:beat*1.6,attack:.025});
 if(['battle',...bosses].includes(scene)&&i%2===0)notes.push({m:i%4===0?30:36,type:'sine',amp:.13,len:.13,attack:.006});
 return {beat,notes};
}
export const effects={
 place:[[55,'triangle',.17,0],[79,'sine',.22,.07]], potion:[[60,'sine',.16,0],[67,'sine',.19,.06],[76,'sine',.24,.12]],
 pause:[[45,'triangle',.12,0]], equip:[[66,'triangle',.09,0],[73,'sine',.15,.06]], salvage:[[40,'triangle',.12,0]], trait:[[64,'sine',.18,0],[71,'triangle',.21,.08],[76,'sine',.25,.16]],
 hit:[[43,'triangle',.10,0]], hurt:[[35,'sawtooth',.09,0]], critical:[[79,'triangle',.12,0],[86,'sine',.16,.045]], poison:[[54,'sawtooth',.14,0]], echo:[[64,'sine',.22,0],[71,'sine',.23,.05]],
 encounter:[[36,'triangle',.25,0],[43,'triangle',.25,.10]], boss:[[28,'triangle',.40,0],[35,'sine',.44,.15]], win:[[60,'triangle',.14,0],[64,'triangle',.14,.11],[67,'triangle',.22,.22]], death:[[45,'sine',.40,0],[40,'triangle',.36,.18]], step:[[32,'triangle',.055,0]]
};
export function roundEffect(events){if(events.some(x=>/Crítico/.test(x)))return 'critical';if(events.some(x=>/Herida/.test(x)))return 'hurt';if(events.some(x=>/veneno/i.test(x)))return 'poison';if(events.some(x=>/Eco|Alquimia/.test(x)))return 'echo';return 'hit';}
export class AshAudio{
 constructor(makeContext=()=>new (globalThis.AudioContext||globalThis.webkitAudioContext)()){this.makeContext=makeContext;this.ctx=null;this.timer=null;this.scene='camp';this.index=0;this.next=0;this.settings={};this.hidden=false;this.paused=false;this.nodes=new Set();}
 async unlock(){try{if(!this.ctx){this.ctx=this.makeContext();this.music=this.ctx.createGain();this.sfx=this.ctx.createGain();this.music.gain.value=0;this.sfx.gain.value=0;this.music.connect(this.ctx.destination);this.sfx.connect(this.ctx.destination);}if(this.ctx.state==='suspended')await this.ctx.resume();this.apply();}catch{}}
 sync(settings,scene,hidden=false,paused=false){const changed=scene!==this.scene;this.settings=settings;this.hidden=hidden;this.paused=paused;if(changed){this.scene=scene;this.index=0;this.stopMusic();}this.apply();}
 apply(){if(!this.ctx)return;const t=this.ctx.currentTime,v=audioLevels(this.settings,this.hidden);this.music.gain.setTargetAtTime(v.music*(this.paused?.45:1),t,.045);this.sfx.gain.setTargetAtTime(v.sfx,t,.035);if(!v.music||this.hidden){this.stopMusic();return;}if(this.ctx.state!=='running')return;if(this.timer===null){this.next=t+.045;this.timer=setInterval(()=>this.pump(),100);this.pump();}}
 stopMusic(){if(this.timer!==null){clearInterval(this.timer);this.timer=null;}for(const n of [...this.nodes])if(n.bus===this.music)this.stop(n);}
 stop(n){try{const t=this.ctx.currentTime;n.g.gain.cancelScheduledValues(t);n.g.gain.setTargetAtTime(.0001,t,.015);n.o.stop(t+.075);}catch{}}
 pump(){if(!this.ctx||this.ctx.state!=='running'||this.hidden)return;let t=this.ctx.currentTime;if(this.next<t)this.next=t+.04;let count=0;while(this.next<t+.22&&count++<4){const {beat,notes}=scoreStep(this.scene,this.index++);for(const n of notes)this.note(n,this.next,this.music);this.next+=beat;}}
 note(n,t,bus){if(this.nodes.size>=96)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=n.type;o.frequency.setValueAtTime(hz(n.m),t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(n.amp,t+n.attack);g.gain.exponentialRampToValueAtTime(.0001,t+n.len);o.connect(g);g.connect(bus);const node={o,g,bus};this.nodes.add(node);o.onended=()=>{this.nodes.delete(node);o.disconnect();g.disconnect();};o.start(t);o.stop(t+n.len+.015);}
 play(id){if(!this.ctx||this.ctx.state!=='running'||!audioLevels(this.settings,this.hidden).sfx)return;const t=this.ctx.currentTime;for(const [m,type,len,delay] of effects[id]??effects.hit)this.note({m,type,len,amp:.10,attack:.006},t+delay,this.sfx);}
}
