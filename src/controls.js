// Standard Gamepad API: Xbox / PlayStation standard mapping. No device-specific assumptions.
export const views=['camp','run','codex','settings'];
export function adjacentView(view,delta){return views[(views.indexOf(view)+delta+views.length)%views.length];}
const button=(pad,i)=>!!pad.buttons?.[i]?.pressed;
export function readPad(pad){if(!pad||pad.connected===false||pad.mapping!=='standard')return [];
 const x=pad.axes?.[0]??0,y=pad.axes?.[1]??0;
 const a=[];if(button(pad,12)||y<-.55)a.push('up');else if(button(pad,13)||y>.55)a.push('down');
 if(button(pad,14)||x<-.55)a.push('left');else if(button(pad,15)||x>.55)a.push('right');
 for(const [i,id] of [[0,'activate'],[1,'cancel'],[2,'potion'],[3,'toggle'],[4,'prev-view'],[5,'next-view'],[9,'toggle']])if(button(pad,i)&&!a.includes(id))a.push(id);
 return a;
}
export class PadRepeater{
 constructor(){this.held=new Map();}
 reset(){this.held.clear();}
 update(actions,now){const out=[];for(const k of [...this.held.keys()])if(!actions.includes(k))this.held.delete(k);
 for(const a of actions){const repeat=['up','down','left','right'].includes(a);if(!this.held.has(a)){this.held.set(a,now+350);out.push(a);}else if(repeat&&now>=this.held.get(a)){this.held.set(a,now+120);out.push(a);}}return out;}
}
export function directionalIndex(rects,index,dir){if(!rects.length)return -1;if(index<0||index>=rects.length)return 0;const r=rects[index],x=r.x+r.width/2,y=r.y+r.height/2;let best=-1,score=Infinity;
 for(let i=0;i<rects.length;i++){if(i===index)continue;const q=rects[i],dx=q.x+q.width/2-x,dy=q.y+q.height/2-y;
 const primary=dir==='right'?dx:dir==='left'?-dx:dir==='down'?dy:-dy;const cross=['left','right'].includes(dir)?Math.abs(dy):Math.abs(dx);if(primary<=1)continue;const s=primary+cross*3;if(s<score){score=s;best=i;}}
 return best<0?index:best;
}
export function focusable(root=document){return [...root.querySelectorAll('button:not(:disabled),select:not(:disabled),input:not(:disabled),summary,a[href]')].filter(e=>e.getClientRects().length&&e.tabIndex>=0);}
export function moveFocus(dir,root=document){const list=focusable(root);if(!list.length)return false;const i=list.indexOf(root.activeElement??document.activeElement);const next=directionalIndex(list.map(e=>e.getBoundingClientRect()),i,dir);list[next]?.focus({preventScroll:true});list[next]?.scrollIntoView({block:'nearest',inline:'nearest'});return next>=0;}
export function activateFocused(root=document){const e=root.activeElement;if(!e||!focusable(root).includes(e))return false;if(e.tagName==='SELECT'){const count=e.options.length;if(!count)return false;let i=e.selectedIndex;for(let n=0;n<count;n++){i=(i+1)%count;if(!e.options[i].disabled)break;}if(e.options[i].disabled)return false;e.selectedIndex=i;e.dispatchEvent(new Event('change',{bubbles:true}));return true;}if(e.type==='range'){e.stepUp();e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return true;}if(e.type==='file'||e.type==='number'||e.type==='text')return false;e.click();return true;}
export function adjustFocused(dir,root=document){const e=root.activeElement;if(!e||e.disabled||!['left','right'].includes(dir))return false;const delta=dir==='right'?1:-1;if(e.type==='range'){delta>0?e.stepUp():e.stepDown();e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return true;}if(e.tagName==='SELECT'){let i=e.selectedIndex+delta;while(i>=0&&i<e.options.length&&e.options[i].disabled)i+=delta;if(i>=0&&i<e.options.length){e.selectedIndex=i;e.dispatchEvent(new Event('change',{bubbles:true}));}return true;}return false;}
export function focusToken(e){if(!e)return null;if(e.id)return {id:e.id};if(e.dataset?.card)return {card:e.dataset.card};if(!e.dataset?.action)return null;return {action:e.dataset.action,item:e.dataset.id,x:e.dataset.x,y:e.dataset.y,choice:e.dataset.choice};}
export function restoreFocus(root,token){if(!token)return false;const el=[...root.querySelectorAll('button,input,select,summary')].find(e=>token.id?e.id===token.id:token.card?e.dataset.card===token.card:e.dataset.action===token.action&&e.dataset.id===token.item&&e.dataset.x===token.x&&e.dataset.y===token.y&&e.dataset.choice===token.choice);if(!el||el.disabled)return false;el.focus({preventScroll:true});return true;}
