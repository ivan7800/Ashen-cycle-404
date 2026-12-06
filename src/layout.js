const KEY='ashen-cycle-layout-v1';
const defaults={tab:'inventory',zoom:false,art:true,pilot:true,illustrated:false};
const tabs=['inventory','equipment','traits','landscape','journal','world'];
export function readLayout(storage=globalThis.localStorage){
 try{const x=JSON.parse(storage.getItem(KEY));return {...defaults,...Object.fromEntries(Object.entries(x||{}).filter(([k,v])=>k==='tab'?tabs.includes(v):['zoom','art','pilot','illustrated'].includes(k)&&typeof v==='boolean'))};}catch{return {...defaults};}
}
export function writeLayout(value,storage=globalThis.localStorage){try{storage.setItem(KEY,JSON.stringify(value));}catch{}}
export function resetLayout(storage=globalThis.localStorage){const p={...defaults};writeLayout(p,storage);return p;}
// Secondary content stays mounted for accessibility, but only one panel takes space.
export function arrangeExpedition(root,tab){
 const side=root.querySelector('.expedition-sidebar');if(!side)return;
 const sections=[...side.children];
 const get=title=>sections.find(s=>s.querySelector('h3')?.textContent.startsWith(title));
 const traitsPanel=get('Talentos'),heroStats=side.querySelector('.expedition-character .statgrid');if(traitsPanel&&heroStats){const clone=heroStats.cloneNode(true);clone.setAttribute('aria-label','Atributos completos');traitsPanel.prepend(clone);}
 const entries=[['inventory','Botín',get('Botín')],['equipment','Equipo',side.querySelector('.expedition-equipment')],['traits','Talentos',get('Talentos')],['landscape','Paisaje',side.querySelector('.expedition-landscape')],['journal','Registro',side.querySelector('.expedition-log')],['world','Fractura',side.querySelector('.world-panel')]].filter(x=>x[2]);
 const active=entries.some(([id])=>id===tab)?tab:'inventory';
 const management=document.createElement('section');management.className='management panel';
 const nav=document.createElement('div');nav.className='management-tabs';nav.setAttribute('role','tablist');nav.setAttribute('aria-label','Gestión de expedición');
 for(const [id,title,panel] of entries){
  const b=document.createElement('button');b.textContent=title;b.dataset.action='manage-tab';b.dataset.id=id;b.id='tab-'+id;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(id===active));b.setAttribute('aria-controls','panel-'+id);nav.append(b);
  panel.id='panel-'+id;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);panel.hidden=id!==active;panel.classList.add('management-page');management.append(panel);
 }
 management.prepend(nav);side.append(management);
 const encounter=side.querySelector('.encounter');if(encounter){const details=document.createElement('details');details.className='encounter-drawer';const summary=document.createElement('summary');summary.textContent='Recuerdo disponible · '+encounter.querySelector('h2').textContent;details.append(summary,encounter);side.append(details);}
}
export function fitExpedition(root){
 const board=root.querySelector('.board'),stage=root.querySelector('.expedition-stage'),map=root.querySelector('.expedition-map');
 if(!board||!stage||!map)return;
 const hand=root.querySelector('.expedition-hand'),command=root.querySelector('.expedition-command'),world=root.querySelector('.expedition-world');
 const tools=world?.querySelector('.view-options'),detail=world?.querySelector('.map-inspector'),legend=world?.querySelector('.map-legend');
 const overhead=(hand?.getBoundingClientRect().height||0)+(command?.getBoundingClientRect().height||0)+(tools?.getBoundingClientRect().height||0)+(detail?.getBoundingClientRect().height||0)+(legend?.getBoundingClientRect().height||0)+44;
 const available=window.innerHeight-map.getBoundingClientRect().top-overhead;
 const width=Math.max(144,Math.min(stage.clientWidth-20,available*4/3));
 board.style.setProperty('--board-fit',Math.floor(width)+'px');
}
let layoutObserver=null,layoutFrame=0;
export function observeExpedition(root){
 layoutObserver?.disconnect();cancelAnimationFrame(layoutFrame);
 if(!root.querySelector('.board')||typeof ResizeObserver==='undefined')return;
 layoutObserver=new ResizeObserver(()=>{
  cancelAnimationFrame(layoutFrame);layoutFrame=requestAnimationFrame(()=>fitExpedition(root));
 });
 // Measure the inputs to board size, never the board itself. Fonts, wrapping and
 // native <details> can settle after a viewport event, particularly in WebKit.
 for(const selector of ['.expedition-command','.expedition-hand','.view-options','.map-inspector','.map-legend','.expedition-sidebar']){
  const element=root.querySelector(selector);if(element)layoutObserver.observe(element);
 }
}
