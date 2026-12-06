import {W,H} from './data.js';

// Mixed terrain transformations are derived from the same existing terrain map.
// No extra RNG, saved flags, pressure, or permanent rewards on placement.
export const SYNERGY_CAP=3;
export const recipes=Object.freeze({
 vein:Object.freeze({name:'Veta de rescoldo',anchor:'rock',supports:Object.freeze(['wood','canal']),description:'+1 ataque global por veta activa.',attack:1}),
 refuge:Object.freeze({name:'Refugio fértil',anchor:'hamlet',supports:Object.freeze(['field','wood']),description:'+2 víveres adicionales al atravesar el refugio.',travel:Object.freeze({food:2})}),
 sanctuary:Object.freeze({name:'Santuario del alba',anchor:'altar',supports:Object.freeze(['rock','canal']),description:'+6 vida adicional al atravesar el altar (hasta la vida máxima).',travel:Object.freeze({heal:6})}),
 trade:Object.freeze({name:'Puesto de caravanas',anchor:'crossing',supports:Object.freeze(['rock','wood']),description:'+1 madera y +1 piedra adicionales al atravesar el puesto.',travel:Object.freeze({wood:1,stone:1})})
});
const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
const inside=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&x<W&&y>=0&&y<H;
const key=(x,y)=>x+','+y;
function coords(k){
 if(typeof k!=='string'||!/^\d+,\d+$/.test(k))return null;
 const [x,y]=k.split(',').map(Number);
 return inside(x,y)&&key(x,y)===k?[x,y]:null;
}
const rank=k=>{const [x,y]=coords(k);return y*W+x;};
function matchAt(tiles,id,k){
 const recipe=recipes[id],xy=coords(k);
 if(!xy||tiles[k]!==recipe.anchor)return null;
 const [x,y]=xy,adj=dirs.map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>inside(a,b)).map(([a,b])=>key(a,b));
 const supports=recipe.supports.map(type=>adj.find(n=>tiles[n]===type));
 return supports.every(Boolean)?{id,anchor:k,cells:[k,...supports]}:null;
}
function matchesFor(tiles,id){
 const recipe=recipes[id],out=[];
 for(const k of Object.keys(tiles))if(tiles[k]===recipe.anchor){
  const m=matchAt(tiles,id,k);if(m)out.push(m);
 }
 return out.sort((a,b)=>rank(a.anchor)-rank(b.anchor)).map((m,i)=>({...m,active:i<SYNERGY_CAP}));
}
export function synergyMatches(tiles){
 return Object.keys(recipes).flatMap(id=>matchesFor(tiles,id));
}
export function synergyAttack(tiles){
 // For the single global attack recipe the cap depends only on the count.
 let n=0;
 for(const k of Object.keys(tiles))if(tiles[k]===recipes.vein.anchor&&matchAt(tiles,'vein',k)){
  if(++n===SYNERGY_CAP)break;
 }
 return n*recipes.vein.attack;
}
export function travelSynergy(tiles,k){
 const id=Object.keys(recipes).find(id=>recipes[id].travel&&recipes[id].anchor===tiles[k]);
 if(!id||!matchAt(tiles,id,k))return null;
 const m=matchesFor(tiles,id).find(m=>m.anchor===k);
 return m?.active?{id,...recipes[id].travel}:null;
}
export function synergyPreview(tiles,id,x,y,before=synergyMatches(tiles)){
 const next={...tiles},k=key(x,y);
 if(id==='erase')delete next[k];else next[k]=id;
 const after=synergyMatches(next),sig=m=>m.id+':'+m.anchor;
 const old=new Set(before.filter(m=>m.active).map(sig)),now=new Set(after.filter(m=>m.active).map(sig));
 return {formed:after.filter(m=>m.active&&!old.has(sig(m))),removed:before.filter(m=>m.active&&!now.has(sig(m))),matches:after};
}
