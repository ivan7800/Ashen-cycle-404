// Optional Fracture expeditions. Pure weather never consumes the combat RNG.
export const climates=Object.freeze({
 ash:{name:'Lluvia de ceniza',detail:'La ceniza señala los caminos. Sin modificador.'},
 rain:{name:'Lluvia',detail:'En Fractura: +1 regeneración.'},
 fog:{name:'Niebla',detail:'En Fractura: +3 puntos de evasión.'},
 storm:{name:'Tormenta',detail:'En Fractura: +1 corrupción al amanecer.'},
 eclipse:{name:'Eclipse',detail:'En Fractura: +5 puntos de ataque adicional y +1 corrupción al amanecer.'},
 clear:{name:'Cielo abierto',detail:'El horizonte permanece visible. Sin modificador.'}
});
export const cursedRelics=Object.freeze({
 ember:{name:'La brasa prestada',slot:'weapon',story:'Conserva el calor de un corazón que nunca fue tuyo.',benefit:'+4 ataque',cost:'−15% vida máxima'},
 mirror:{name:'El espejo sin testigo',slot:'shield',story:'El golpe que rechaza acaba buscando a otro habitante del círculo.',benefit:'+10 puntos de evasión',cost:'+1 corrupción adicional al amanecer'},
 hunger:{name:'La raíz hambrienta',slot:'ring',story:'Bebe la sangre del enemigo y deja a la tierra seca.',benefit:'+12 puntos de robo de vida',cost:'Sin regeneración pasiva'}
});
export function bindRelic(p,id){
 const r=p.run;
 if(!r?.world||r.relic||r.finished||!r.paused||r.pos!==0||r.battle||!Object.hasOwn(cursedRelics,id))return false;
 r.relic=id;return true;
}
export function weather(r,offset=0){
 const day=Math.max(1,r.day+offset),ids=Object.keys(climates);
 const n=((r.seed>>>0)^Math.imul(Math.floor((day-1)/2)+1,2654435761)^Math.imul(r.chapter+1,2246822519))>>>0;
 const id=ids[n%ids.length];
 return {id,...climates[id],phase:['Amanecer','Día','Ocaso','Noche'][(day-1)%4]};
}
export function corruptionTier(r){return Math.min(3,Math.floor((r.world?.corruption||0)/25));}
export function worldDawn(r){
 if(!r.world)return;
 const w=weather(r),rifts=Math.min(3,Object.values(r.tiles).filter(id=>id==='rift').length);
 r.world.corruption=Math.min(100,r.world.corruption+2+rifts+(r.relic==='mirror'?1:0)+(['storm','eclipse'].includes(w.id)?1:0));
}
export function worldChoice(p,action){
 const r=p.run;
 if(!r?.world||r.finished||!r.paused||r.battle||r.pos!==0)return false;
 const w=r.world;
 if(action==='embrace'){
  if(w.offeredLap===r.lap||w.corruption>80)return false;
  w.offeredLap=r.lap;w.corruption+=20;r.resources.essence=Math.min(1e9,r.resources.essence+3);return true;
 }
 if(action==='cleanse'){
  if(w.corruption<10||r.resources.essence<3)return false;
  w.corruption=Math.max(0,w.corruption-20);r.resources.essence-=3;return true;
 }
 return false;
}
export function validWorld(w,lap){
 return w===undefined||!!w&&typeof w==='object'&&!Array.isArray(w)&&w.version===1&&Number.isInteger(w.corruption)&&w.corruption>=0&&w.corruption<=100&&Number.isInteger(w.offeredLap)&&w.offeredLap>=0&&w.offeredLap<=lap&&Object.keys(w).every(k=>['version','corruption','offeredLap'].includes(k));
}

export const nextGuardianLap=r=>(Math.floor(r.lap/3)+1)*3;
