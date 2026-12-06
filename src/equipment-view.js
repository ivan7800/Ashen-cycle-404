import {slots,rarities,legendaries} from './data.js';

// Display-only projection. The engine is the sole authority for equip and salvage.
export function equipmentPresentation(slot,item=null){
 if(!Object.hasOwn(slots,slot))return null;
 const legendary=item?.rarity===4?legendaries[slot]:null;
 const rarity=item?rarities[item.rarity]:null;
 return {slot,label:slots[slot],rarity,level:item?.level??null,legendary,icon:'assets/art/equipment/'+(legendary?'legendary-':'')+slot+'.svg',salvage:item?1+item.rarity:0,empty:!item};
}
export function equipmentIconPaths(){
 return Object.keys(slots).flatMap(slot=>[equipmentPresentation(slot).icon,equipmentPresentation(slot,{rarity:4}).icon]);
}
