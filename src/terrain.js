import {W,H} from './data.js';
// Derived entirely from the existing terrain map. No extra save fields or RNG.
export const formations=Object.freeze({
 rock:{name:'Cresta de ceniza',minimum:3,description:'+1 armadura por cresta (máximo 3).'},
 wood:{name:'Bosque enlutado',minimum:3,description:'+3 puntos porcentuales de probabilidad de ataque adicional por bosque (máximo 9); atrae bestias cada cuatro amaneceres si toca el camino.'},
 field:{name:'Pradera funeraria',minimum:3,description:'+2 vida al amanecer por pradera (máximo 6).'},
 canal:{name:'Canal de los ausentes',minimum:3,description:'+1 esencia al completar una vuelta por canal (máximo 3).'}
});
const directions=[[0,-1],[1,0],[0,1],[-1,0]];
export const terrainKey=(x,y)=>x+','+y;
const inside=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
export function adjacencyMask(tiles,x,y,id=tiles[terrainKey(x,y)]){
 if(!id)return 0;
 return directions.reduce((mask,[dx,dy],i)=>mask|(inside(x+dx,y+dy)&&tiles[terrainKey(x+dx,y+dy)]===id?1<<i:0),0);
}
export function terrainFormations(tiles){
 const seen=new Set(),out=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const k=terrainKey(x,y),id=tiles[k];if(!Object.hasOwn(formations,id)||seen.has(k))continue;
  const cells=[],pending=[[x,y]];seen.add(k);
  while(pending.length){const [a,b]=pending.pop();cells.push(terrainKey(a,b));for(const [dx,dy] of directions){const nx=a+dx,ny=b+dy,n=terrainKey(nx,ny);if(inside(nx,ny)&&!seen.has(n)&&tiles[n]===id){seen.add(n);pending.push([nx,ny]);}}}
  if(cells.length>=formations[id].minimum)out.push({id,cells:cells.sort((a,b)=>{const [ax,ay]=a.split(',').map(Number),[bx,by]=b.split(',').map(Number);return ay-by||ax-bx;})});
 }
 return out;
}
export function formationEffects(tiles){
 const counts={rock:0,wood:0,field:0,canal:0};
 for(const f of terrainFormations(tiles))counts[f.id]++;
 return {armor:Math.min(3,counts.rock),extra:.03*Math.min(3,counts.wood),dawnHeal:2*Math.min(3,counts.field),lapEssence:Math.min(3,counts.canal)};
}
export function formationPreview(tiles,id,x,y){
 const next={...tiles},k=terrainKey(x,y);if(id==='erase')delete next[k];else next[k]=id;
 const before=terrainFormations(tiles),after=terrainFormations(next),signature=f=>f.id+':'+f.cells.join(';');
 const old=new Set(before.map(signature)),now=new Set(after.map(signature));
 return {formed:after.filter(f=>!old.has(signature(f))),removed:before.filter(f=>!now.has(signature(f))),effects:formationEffects(next)};
}
export function forestSpawnPositions(r){
 const pathIndex=new Map(r.path.map(([x,y],i)=>[terrainKey(x,y),i])),result=[];
 for(const f of terrainFormations(r.tiles).filter(f=>f.id==='wood').slice(0,3)){
  const nearby=new Set();for(const k of f.cells){const [x,y]=k.split(',').map(Number);for(const [dx,dy] of directions){const i=pathIndex.get(terrainKey(x+dx,y+dy));if(i>0)nearby.add(i);}}
  const candidates=[...nearby].sort((a,b)=>a-b);const i=candidates.find(i=>(r.mobs[i]?.length||0)<3&&!result.includes(i));if(i!==undefined)result.push(i);
 }
 return result;
}
