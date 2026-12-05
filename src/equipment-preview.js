import {stats} from './engine.js';
// Evaluate actual engine stats without modifying the profile.
export function compareEquipment(p,item,before=stats(p)){
 const projected={...p,run:{...p.run,equipment:{...p.run.equipment,[item.slot]:item}}};
 const after=stats(projected);
 return Object.keys(before).map(k=>[k,after[k]-before[k]]).filter(([,v])=>Math.abs(v)>1e-8);
}
