import {buildings,resources} from './data.js';

// The settlement is a projection of the existing save, never a second economy.
export const campOrder=Object.freeze(['watch','forge','archive','farm','infirmary','shrine']);
const land='assets/art/masterpiece/landmarks/';
const tiles='assets/art/masterpiece/tilesets/regional/';
const architecture={
 watch:['regional/0-tower','beacon','regional/0-bastion'],
 forge:['furnace','quarry','ward'],
 archive:['library','obelisk','ward'],
 farm:[null,'orchard','garden'],
 infirmary:['hamlet','well','garden'],
 shrine:['altar','cairn','obelisk']
};
export const campLevels=Object.freeze(['En ruinas','Refugio','Reconstruido','Consolidado']);
export function campPlan(p,id){
 if(!Object.hasOwn(buildings,id))return null;
 const b=buildings[id],level=p.buildings[id]||0,max=level>=3;
 const cost=max?[]:Object.entries(b.cost).map(([key,v])=>({key,need:v*(level+1),have:p.bank[key]}));
 const missing=cost.some(c=>c.have<c.need);
 return {id,name:b.name,description:b.desc,level,max,cost,missing,active:!!p.run,canBuild:!p.run&&!max&&!missing};
}
export function campLayers(id,level){
 if(!Object.hasOwn(architecture,id)||!Number.isInteger(level)||level<0||level>3)return [];
 if(level===0)return [land+'ruins.png'];
 return architecture[id].slice(0,level).map(name=>name?land+name+'.png':tiles+'0-field.png');
}
const sprite=(src,cls)=>'<img src="'+src+'" class="'+cls+'" alt="" draggable="false">';
export function settlement(p,selected,artButton){
 const plan=campPlan(p,selected)||campPlan(p,'farm'),total=campOrder.reduce((n,id)=>n+(p.buildings[id]||0),0),built=campOrder.filter(id=>p.buildings[id]).length;
 const status=plan.max?'Nivel máximo alcanzado.':plan.active?'Finaliza la expedición antes de construir.':plan.missing?'Recursos insuficientes.':'Puedes construir ahora.';
 return `<section class="panel settlement" aria-labelledby="settlement-heading">
 <div class="settlement-header"><div><small>EL ÚLTIMO REFUGIO</small><h2 id="settlement-heading">El asentamiento de ceniza</h2><p class="help">Elige una parcela para reconstruir o mejorar su edificio.</p></div><div class="row settlement-summary"><span class="resource">Edificios <b>${built}/6</b></span><span class="resource">Reconstrucción <b>${total}/18</b></span>${artButton}</div></div>
 <div class="settlement-layout"><div class="settlement-map" aria-label="Plano del campamento">
 <div class="settlement-fire">${sprite(land+'camp-tile-road.png','settlement-fire-art')}<div><b>El fuego eterno</b><small>${total===0?'Una última brasa entre las ruinas.':total===18?'Un refugio consolidado.':total>=9?'El asentamiento vuelve a la vida.':'Los primeros refugios vuelven a alzarse.'}</small></div></div>
 ${campOrder.map(id=>{const x=campPlan(p,id);return `<button type="button" class="settlement-plot plot-${id} level-${x.level}" data-action="camp-select" data-id="${id}" data-level="${x.level}" aria-pressed="${id===plan.id}" aria-label="${x.name}, nivel ${x.level} de 3, ${campLevels[x.level]}"><span class="plot-art" aria-hidden="true">${campLayers(id,x.level).map((src,i)=>sprite(src,'plot-layer layer-'+i)).join('')}</span><span class="plot-label"><b>${x.name}</b><span>${x.level}/3</span></span><small>${campLevels[x.level]}</small></button>`;}).join('')}
 </div><aside class="settlement-detail" aria-label="Edificio seleccionado">
 <small>PARCELA SELECCIONADA</small><h3>${plan.name}</h3>
 <div class="settlement-detail-art level-${plan.level}">${campLayers(plan.id,plan.level).map((src,i)=>sprite(src,'plot-layer layer-'+i)).join('')}</div>
 <p><b>${campLevels[plan.level]} · ${plan.level}/3</b></p>
 <div class="settlement-levels" aria-label="Nivel de construcción ${plan.level} de 3">${[1,2,3].map(n=>`<span class="${n<=plan.level?'reached':''}">${n}</span>`).join('')}</div>
 <p class="help">${plan.description}</p>
 ${plan.max?'':`<h4>Coste del nivel ${plan.level+1}</h4><div class="settlement-cost">${plan.cost.map(c=>`<div class="${c.have<c.need?'shortage':''}"><span>${resources[c.key]}</span><b>${c.have} / ${c.need}</b><small>${c.have<c.need?'Faltan '+(c.need-c.have):'Disponible'}</small></div>`).join('')}</div>`}
 <p class="settlement-status" role="status">${status}</p>
 <button type="button" class="primary" data-action="build" data-id="${plan.id}" ${plan.canBuild?'':'disabled'}>${plan.max?'Consolidado':plan.level?'Mejorar al nivel '+(plan.level+1):'Construir '+plan.name}</button>
 </aside></div>
 <p class="help settlement-footnote">La reconstrucción usa los recursos y niveles de tu partida. Seleccionar una parcela no consume recursos.</p></section>`;
}
