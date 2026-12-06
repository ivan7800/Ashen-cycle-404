"""Geometry, occlusion and real input checks. Zoom is CSS viewport / browser scale emulation."""
import json,os,time
from pathlib import Path
from playwright.sync_api import sync_playwright
ART=Path('qa-screenshots');ART.mkdir(exist_ok=True)
BASE=os.getenv('ASHEN_BASE','http://127.0.0.1:8765/')
SIZES=[(2560,1440),(1920,1080),(1600,900),(1440,900),(1366,768),(1280,800),(1280,720),(1024,768)]
results=[]
FIXTURE="""async () => {const e=await import('./src/engine.js');const d=await import('./src/data.js');const p=e.freshProfile();p.buildings={archive:1,forge:1,infirmary:1,shrine:1,watch:1,farm:1};p.wins=[0,1,2,3];p.unlocked=3;e.startRun(p,'sentinel',3,42,'normal','fracture');for(const id of ['field','field','wood','wood','rock','rock','canal','hamlet','cairn','beacon','tower','crypt','altar']){outer:for(let y=0;y<9;y++)for(let x=0;x<12;x++)if(e.canPlace(p.run,id,x,y)){p.run.hand=[id];e.place(p,0,x,y);break outer;}}p.run.hand=['field','wood','rock','canal','hamlet','beacon','tower','altar','cairn','mire'];for(let i=0;i<12;i++)e.loot(p.run);localStorage.setItem('ashen-cycle-404-v1',JSON.stringify(p));localStorage.setItem('ashen-qa-fixture',JSON.stringify(p));}"""
def geometry(page,selectors,w,h):
 deadline=time.monotonic()+3
 while not page.evaluate("""ss=>ss.every(s=>{const r=document.querySelector(s).getBoundingClientRect();return r.top>=-1&&r.left>=-1&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&r.width>0&&r.height>0})""",selectors):
  if time.monotonic()>=deadline:break
  page.wait_for_timeout(40)
 boxes=page.evaluate("""ss=>Object.fromEntries(ss.map(s=>{const el=document.querySelector(s),r=el.getBoundingClientRect();const x=Math.max(0,Math.min(innerWidth-1,r.x+r.width/2)),y=Math.max(0,Math.min(innerHeight-1,r.y+r.height/2));const top=document.elementFromPoint(x,y);return [s,{x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height,occluded:!el.contains(top)&&el!==top}]}))""",selectors)
 assert all(b['x']>=-1 and b['y']>=-1 and b['right']<=w+1 and b['bottom']<=h+1 and b['width']>0 and b['height']>0 and not b['occluded'] for b in boxes.values()),(w,h,boxes)
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
 a,b=boxes.get('.board'),boxes.get('.hand')
 if a and b:assert a['bottom']<=b['y']+1,(a,b)
 return boxes
with sync_playwright() as pw:
 for engine in ['chromium','firefox','webkit']:
  try:b=getattr(pw,engine).launch(headless=True)
  except Exception as e:
   if engine=='webkit' and os.getenv('ASHEN_ALLOW_MISSING_WEBKIT')=='1':results.append({'engine':engine,'status':'unavailable','reason':str(e)[:800]});continue
   raise
  ctx=b.new_context(viewport={'width':1280,'height':800},reduced_motion='reduce',service_workers='block');page=ctx.new_page();page.add_init_script("const fixture=localStorage.getItem('ashen-qa-fixture');if(fixture){localStorage.setItem('ashen-cycle-404-v1',fixture);localStorage.removeItem('ashen-qa-fixture');}");errors=[];http=[]
  page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGE ERROR',engine,e,flush=True)));page.on('response',lambda r:http.append(str(r.status)+' '+r.url) if r.status>=400 else None)
  page.goto(BASE);page.wait_for_selector('[data-action=start]');page.screenshot(path=str(ART/(engine+'-camp.png')),full_page=True);page.evaluate(FIXTURE);page.reload();page.wait_for_selector('.board');page.screenshot(path=str(ART/(engine+'-full-hand.png')))
  for zoom in [1,1.25,1.5]:
   for physical_w,physical_h in SIZES:
    w,h=int(physical_w/zoom),int(physical_h/zoom);page.set_viewport_size({'width':w,'height':h});page.evaluate('scrollTo(0,0)');page.wait_for_timeout(50)
    selectors=['.board','.expedition-controls','.hand','.expedition-character']
    # At narrow CSS viewports essential health is duplicated in the command HUD.
    if w<620 or h<480:selectors[-1]='.field-vitals'
    boxes=geometry(page,selectors,w,h)
    results.append({'engine':engine,'physical':[physical_w,physical_h],'zoom':zoom,'css':[w,h],'status':'passed','boxes':boxes})
  page.set_viewport_size({'width':1280,'height':800});page.evaluate('scrollTo(0,0)');
  durations=page.evaluate("""()=>{const times=[];for(let i=0;i<80;i++){const start=performance.now();document.querySelector('[data-action=speed][data-id="'+([1,2,4][i%3])+'"]').click();times.push(performance.now()-start);}return times.sort((a,b)=>a-b);}""");results.append({'engine':engine,'benchmark':'80 speed actions including render and local save','medianMs':durations[40],'p95Ms':durations[76]});page.locator('[data-action=card]').first.click();page.locator('.tile.legal').first.click();assert page.locator('.card').count()==9
  page.locator('[data-action=manage-tab][data-id=equipment]').click();assert page.locator('#panel-equipment').is_visible();assert not page.locator('#panel-inventory').is_visible()
  page.locator('[data-action=manage-tab][data-id=inventory]').click();page.locator('[data-action=equip]').first.click();assert page.locator('.loot-item').count()==11
  page.locator('[data-action=manage-tab][data-id=world]').click();page.locator('[data-action=embrace]').click();assert '20/100' in page.locator('.world-panel h3').inner_text();page.locator('[data-action=cleanse]').click();assert '0/100' in page.locator('.world-panel h3').inner_text()
  page.locator('.relic-offer summary').click();page.locator('[data-action=cursed-relic][data-id=ember]').click();assert page.locator('[data-action=cursed-relic]').count()==0
  page.screenshot(path=str(ART/(engine+'-advanced.png')))
  page.reload();page.wait_for_selector('.board');assert page.locator('#panel-world').is_visible();page.locator('[data-action=layout-reset]').click();assert page.locator('#panel-inventory').is_visible()
  # Three adversaries and every guardian retain their actual controls and health.
  for ids in [['bone','larva','wing'],['keeper'],['choir'],['judge'],['null']]:
   page.evaluate("""async ids=>{const p=JSON.parse(localStorage.getItem('ashen-cycle-404-v1'));const {beginBattle}=await import('./src/engine.js');beginBattle(p,ids);const {valid}=await import('./src/storage.js');if(!valid(p))throw Error('Invalid battle fixture '+ids);localStorage.setItem('ashen-cycle-404-v1',JSON.stringify(p));localStorage.setItem('ashen-qa-fixture',JSON.stringify(p));}""",ids);page.reload();page.wait_for_selector('.battle')
   for w,h in [(1280,800),(1024,768),(853,533)]:
    page.set_viewport_size({'width':w,'height':h});page.evaluate('scrollTo(0,0)');page.wait_for_timeout(50);geometry(page,['.board','.hand','.expedition-controls','.expedition-character','.battle','.arena','.battle-events'],w,h)
   page.set_viewport_size({'width':1280,'height':800});page.screenshot(path=str(ART/(engine+'-battle-'+ids[0]+'.png')))
  # Smartphone: primary play surface in portrait; landscape is an explicit small-screen scroll fallback.
  for w,h in [(390,844),(844,390)]:
   page.evaluate(FIXTURE);page.reload();page.wait_for_selector('.board');page.set_viewport_size({'width':w,'height':h});page.evaluate('scrollTo(0,0)');page.wait_for_timeout(50)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   if h>w:geometry(page,['.board','.hand','.expedition-controls','.field-vitals'],w,h)
   page.screenshot(path=str(ART/(engine+'-mobile-'+str(w)+'.png')),full_page=True)
  # Defeating the final guardian on low/high corruption reaches both new endings.
  for level,title in [(0,'La aurora sin tributo'),(100,'El refugio de los huecos')]:
   page.set_viewport_size({'width':1280,'height':800});page.evaluate("""async level=>{const p=JSON.parse(localStorage.getItem('ashen-cycle-404-v1'));const e=await import('./src/engine.js');p.run.finished=false;p.run.hp=e.stats(p).hp;p.run.world.corruption=level;e.beginBattle(p,['null']);p.run.battle.enemies[0].hp=1;e.combatRound(p);localStorage.setItem('ashen-cycle-404-v1',JSON.stringify(p));localStorage.setItem('ashen-qa-fixture',JSON.stringify(p));}""",level);page.reload();page.wait_for_selector('.ending');assert title in page.locator('.ending').inner_text();page.screenshot(path=str(ART/(engine+'-ending-'+str(level)+'.png')))
  # Unlock and start the endless mode through its actual camp selector.
  page.evaluate("""async()=>{const {freshProfile}=await import('./src/engine.js');const p=freshProfile();p.wins=[0,1,2,3];p.unlocked=3;localStorage.setItem('ashen-qa-fixture',JSON.stringify(p));}""");page.reload();page.wait_for_selector('#mode-select');page.locator('#mode-select').select_option('endless');page.locator('[data-action=start]').click();page.locator('[data-action=manage-tab][data-id=world]').click();assert 'Ciclo sin fin' in page.locator('.world-panel h3').inner_text();assert page.locator('.expedition-command progress').last.get_attribute('max')=='3'
  assert not errors and not http,(engine,errors,http)
  print(engine,'layout, 24 zoom/size combinations, full hand, inventory, modes, combat and endings PASS',flush=True);ctx.close();b.close()
(ART/'layout-results.json').write_text(json.dumps(results,indent=2))
