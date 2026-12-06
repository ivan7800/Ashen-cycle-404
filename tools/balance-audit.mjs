import {pathToFileURL} from 'node:url';
import {classes,chapters,buildings,W,H} from '../src/data.js';
import {freshProfile,startRun,build,stats,equip,potion,discard,canPlace,place,step,chooseTrait} from '../src/engine.js';
import {valid} from '../src/storage.js';
const safe=new Set(['rock','field','wood','beacon','ward','tower','desert','furnace','garden','altar','hamlet','crossing','market','obelisk','library','canal','well','bastion','orchard','sundial']);
const priorities=['fury','guard','vigor','vamp','haste','swift','medicine','study','focus','mend','bulwark','bond'];
function sample(chapter,policy,oath,postCampaign,seeds,mode='campaign'){
 const row={chapter:chapter+1,policy,oath,postCampaign,mode,wins:0,deaths:0,retreats:0,timeouts:0,invalid:0,steps:0,byClass:Object.fromEntries(Object.keys(classes).map(id=>[id,{wins:0,deaths:0,retreats:0,timeouts:0,invalid:0}]))};
 for(const id of Object.keys(classes))for(let seed=0;seed<seeds;seed++){
  const p=freshProfile();p.bank={wood:1000,stone:1000,food:1000,essence:1000};p.unlocked=postCampaign?3:chapter;
  if(postCampaign)p.wins=[0,1,2,3];
  if(postCampaign||chapter){for(const b of Object.keys(buildings))for(let l=0;l<(postCampaign?2:Math.min(chapter,2));l++)build(p,b);}
  else if(classes[id].unlock)build(p,classes[id].unlock);
  startRun(p,id,chapter,seed,oath,mode);const r=p.run;let i=0;if(!valid(p)){row.invalid++;row.byClass[id].invalid++;}
  for(;i<1800&&!r.finished;i++){
   if(policy!=='sin_equipo')for(const item of [...r.inventory]){const old=r.equipment[item.slot];if(!old||(policy==='novata'?item.level>old.level:item.level+item.rarity*2>old.level+old.rarity*2))equip(p,item.id);}
   if(r.choices.length)chooseTrait(p,policy==='novata'?r.choices[0]:priorities.find(x=>r.choices.includes(x)));
   if(r.hp<stats(p).hp*(policy==='novata'?.22:.48))potion(p);
   if(!r.battle)for(let h=r.hand.length-1;h>=0;h--){const cid=r.hand[h];if(((policy==='prudente'||policy==='sin_equipo')&&!safe.has(cid))||cid==='erase'){if(r.hand.length>=6)discard(p,h);continue;}
    if((policy==='prudente'||policy==='sin_equipo')&&r.pressure>=chapters[chapter].threshold-1&&r.lap<2)continue;
    let spot;for(let y=0;y<H&&!spot;y++)for(let x=0;x<W;x++)if(canPlace(r,cid,x,y)){spot=[x,y];break;}
    if(spot)place(p,h,...spot);else discard(p,h);if(policy==='novata')break;
   }
   if(mode==='endless'&&r.lap>=10)r.retreat=true;r.paused=false;step(p);if(i%50===0&&!valid(p)){row.invalid++;row.byClass[id].invalid++;}
  }
  if(!valid(p)){row.invalid++;row.byClass[id].invalid++;}row.steps+=i;const result=r.finished?.outcome==='victory'?'wins':r.finished?.outcome==='death'?'deaths':r.finished?.outcome==='retreat'?'retreats':'timeouts';row[result]++;row.byClass[id][result]++;
 }
 row.meanSteps=Math.round(row.steps/(Object.keys(classes).length*seeds));delete row.steps;return row;
}
export function runBalanceAudit(seeds=5){const rows=[];for(let c=0;c<4;c++){for(const p of ['prudente','agresiva','novata','sin_equipo'])rows.push(sample(c,p,'normal',false,seeds));for(const p of ['prudente','agresiva','novata'])for(const oath of ['normal','ash'])rows.push(sample(c,p,oath,true,seeds));}return rows;}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log(JSON.stringify(runBalanceAudit(),null,2));

export const runWorldAudit=(seeds=100)=>['fracture','endless'].map(mode=>sample(3,'prudente','normal',true,seeds,mode));
