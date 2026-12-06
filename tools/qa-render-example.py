from pathlib import Path
import base64,json,re,mimetypes,os
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parents[1];out=root/'qa-generated';out.mkdir(exist_ok=True)
# In-memory renderer only. No HTTP, no service worker, no policy changes.
assets={str(p.relative_to(root)):'data:'+({'svg':'image/svg+xml','png':'image/png','webp':'image/webp'}.get(p.suffix[1:],'application/octet-stream'))+';base64,'+base64.b64encode(p.read_bytes()).decode() for p in (root/'assets').rglob('*') if p.is_file()}
css=(root/'style.css').read_text();css=re.sub(r'url\([\'\"]?(assets/[^)\'\"]+)[\'\"]?\)',lambda m:'url("'+assets[m.group(1)]+'")',css)
html=(root/'index.html').read_text();html=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]+>','',html);html=re.sub(r'<link[^>]+>','',html);html=re.sub(r'<script type="module"[^>]+></script>','',html);html=html.replace('src="assets/icon.svg"','src="'+assets['assets/icon.svg']+'"').replace('</head>','<style>'+css+'</style></head>')
modules=['data','chronicle','terrain','engine','storage','audio','controls','boss-cue','equipment-preview','ui']
# Preserve independent module scopes, replace import declarations with equivalent module object binding.
script='const modules={}; const backing=new Map();const localStorage={getItem:k=>backing.get(k)??null,setItem:(k,v)=>backing.set(k,v),removeItem:k=>backing.delete(k)};\n'
script+='const assets='+json.dumps(assets)+';\nconst mainNode=document.querySelector("#main"),inner=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML");Object.defineProperty(mainNode,"innerHTML",{get(){return inner.get.call(this)},set(v){inner.set.call(this,v.replace(/src="(assets\\/[^"\\s]+)"/g,(m,k)=>assets[k]?\'src="\'+assets[k]+\'"\':m))}});\n'
for name in modules:
 s=(root/'src'/f'{name}.js').read_text();exp=re.findall(r'export\s+(?:const|let|function|class)\s+([A-Za-z_$][\w$]*)',s)
 if name=='data':exp.append('H')
 s=re.sub(r'^import\s+\{([^}]+)\}\s+from\s+[\'\"]\./([\w-]+)\.js[\'\"];?\s*$',lambda m:'const {'+m.group(1)+'}=modules['+json.dumps(m.group(2))+'];',s,flags=re.M)
 s=re.sub(r'\bexport\s+(?=(?:const|let|function|class)\b)','',s)
 # Test harness only: don't register a service worker on the opaque in-memory origin.
 if name=='ui':s=s.replace("if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});",'');s+='\nwindow.__qa={render,profile:()=>p,replaceProfile:q=>{p=q;view=q.run?"run":"camp";selected=-1;render();}};'
 script+='modules['+json.dumps(name)+']=(()=>{'+s+'\nreturn {'+','.join(exp)+'};})();\n'
script+='window.__modules=modules;'
fixture='''(chapter=0)=>{const {engine:e,data:d,terrain:t,storage:s}=window.__modules;const p=e.freshProfile();p.bank={wood:1000,stone:1000,food:1000,essence:1000};for(const id of Object.keys(d.buildings))e.build(p,id);p.deck=Object.keys(d.cards);p.unlocked=chapter??0;e.startRun(p,'sentinel',chapter??0,42);const r=p.run;const cluster=(id,size,pref)=>{let cells=[];const coords=[];for(let y=0;y<d.H;y++)for(let x=0;x<d.W;x++)if(e.canPlace(r,id,x,y))coords.push([x,y]);coords.sort((a,b)=>Math.hypot(a[0]-pref[0],a[1]-pref[1])-Math.hypot(b[0]-pref[0],b[1]-pref[1]));while(cells.length<size){const i=coords.findIndex(c=>e.canPlace(r,id,...c)&&(!cells.length||cells.some(a=>Math.abs(a[0]-c[0])+Math.abs(a[1]-c[1])===1)));if(i<0)break;const c=coords.splice(i,1)[0];r.hand=[id];if(e.place(p,0,...c))cells.push(c);}return cells;};const built={wood:cluster('wood',6,[4,3]),rock:cluster('rock',5,[8,5]),field:cluster('field',4,[6,2]),canal:cluster('canal',3,[4,6])};for(const id of ['hamlet','cairn','beacon','tower','ward','altar','bastion']){outer:for(let y=0;y<d.H;y++)for(let x=0;x<d.W;x++)if(e.canPlace(r,id,x,y)){r.hand=[id];e.place(p,0,x,y);break outer;}}r.hand=['wood','field','rock','canal','hamlet','beacon'];r.paused=true;window.__qa.replaceProfile(p);return {built,formations:t.terrainFormations(r.tiles),valid:s.valid(p)};}'''
errors=[];results={}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or (str(Path('/usr/bin/chromium')) if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':1440,'height':1000},reduced_motion='reduce');p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(html);p.evaluate(script);p.wait_for_selector('.hero');p.locator('.hero').screenshot(path=str(out/'camp-premium.png'));f=p.evaluate(fixture);print(f);assert f['valid'] and len(f['formations'])>=3;results['fixture']=f
 p.locator('.board').screenshot(path=str(out/'board-premium.png'));p.screenshot(path=str(out/'expedition-premium.png'),full_page=True);assert p.locator('.formation-entry').count()==len(f['formations']);assert p.locator('.premium-card-art').count()==6;assert p.locator('.premium-canal').count()==3;assert p.locator('.premium-landmark').count()>=3;assert p.locator('.premium-road-landmark').count()>=2;assert p.locator('.route-base').count()>=30;assert p.locator('.route-base').first.get_attribute('src').startswith('data:image/png')
 p.locator('[data-action=card]').first.click();assert p.locator('.tile.legal').count()>0;assert p.locator('.tile.formation-preview').count()>0;p.screenshot(path=str(out/'placement-preview.png'),full_page=True);p.locator('[data-action=card]').first.click()
 before=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=art-mode]').click();assert p.locator('.eternal-preview').count()==0;assert p.locator('.route-base').first.get_attribute('src').startswith('data:image/svg+xml');assert p.locator('.premium-card-art').count()==0;assert p.locator('.premium-canal').count()==0;p.locator('.board').screenshot(path=str(out/'board-classic.png'));p.locator('[data-action=art-mode]').click();assert p.locator('.eternal-preview').count()==1;assert p.evaluate('JSON.stringify(window.__qa.profile())')==before;results['art_toggle']='passed; save state unchanged'
 for w,h in [(1280,800),(1920,1080),(2560,1440),(390,844)]:
  p.set_viewport_size({'width':w,'height':h});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth'),(w,h);p.locator('.board').screenshot(path=str(out/f'board-{w}x{h}.png'));results[f'{w}x{h}']='rendered; no horizontal overflow'
 # Preview 19: actual HUD and hand layout.
 p.set_viewport_size({'width':1280,'height':800});assert p.locator('.expedition-layout').count()==1
 assert p.locator('.expedition-map .board').bounding_box()['width']>=500
 assert p.locator('.expedition-hand .card').count()==6
 assert p.locator('.expedition-hand .card').first.get_attribute('aria-pressed')=='false'
 p.locator('.expedition-hand .card').first.click();assert p.locator('.expedition-hand .card').first.get_attribute('aria-pressed')=='true';assert p.locator('.tile.legal').count()>0;p.locator('.expedition-hand .card').first.click()
 for w,h in [(1280,800),(1920,1080),(2560,1440),(390,844)]:
  p.set_viewport_size({'width':w,'height':h});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.evaluate('window.scrollTo(0,0)');p.screenshot(path=str(out/f'hud-{w}x{h}.png'))
  if w==1280: assert p.locator('.expedition-hand .card').first.bounding_box()['y']+p.locator('.expedition-hand .card').first.bounding_box()['height']<=h+2, 'First hand row must be visible at 1280x800'
 p.set_viewport_size({'width':390,'height':844});p.evaluate('()=>{const q=window.__qa.profile();q.settings.largeText=true;q.settings.highContrast=true;window.__qa.render()}');assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.screenshot(path=str(out/'hud-accessible-mobile.png'),full_page=True)
 p.evaluate('()=>{const q=window.__qa.profile();q.settings.largeText=false;q.settings.highContrast=false;window.__qa.render()}');results['hud_preview19']='4 viewport screenshots; minimum 500px map at 1280x800; card selection and aria-pressed; mobile large text and high contrast no overflow'
 assert p.locator('.hero-tile .premium-unit').count()==1;assert p.locator('.hero-portrait.premium-unit').count()==1
 assert p.locator('.hero-tile .premium-unit').get_attribute('src').startswith('data:image/png')
 # Exercise every hero and normal enemy in live UI, with classic battle animations retained.
 p.set_viewport_size({'width':1440,'height':1000})
 p.evaluate("""()=>{const {engine:e,data:d}=window.__modules;const q=e.freshProfile();q.bank={wood:1000,stone:1000,food:1000,essence:1000};for(const id of Object.keys(d.buildings))e.build(q,id);e.startRun(q,'sentinel',0,42);e.beginBattle(q,['bone','beast','wraith']);window.__qa.replaceProfile(q)}""")
 assert p.locator('.combat-strip').count()==4;assert p.locator('.combat-portrait').count()==0
 snapshot=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=combat-art]').click();assert p.locator('.combat-portrait').count()==4;assert p.evaluate('JSON.stringify(window.__qa.profile())')==snapshot
 p.locator('.battle').screenshot(path=str(out/'combat-illustrated.png'))
 p.locator('[data-action=combat-art]').click();assert p.locator('.combat-strip').count()==4;assert p.evaluate('JSON.stringify(window.__qa.profile())')==snapshot
 p.locator('.battle').screenshot(path=str(out/'combat-classic.png'))
 # All 16 candidate files appear via class selection / unlocked codex, and all four guardians keep classic atlas.
 p.evaluate("""()=>{const {engine:e,data:d}=window.__modules;const q=e.freshProfile();q.bank={wood:1000,stone:1000,food:1000,essence:1000};for(const id of Object.keys(d.buildings))e.build(q,id);q.seen=Object.keys(d.enemies);window.__qa.replaceProfile(q)}""")
 for id in ['sentinel','stalker','medium','warden','alchemist']:
  p.locator('#class-select').select_option(id);assert p.locator('.class-preview .premium-unit').count()==1;assert p.locator('.class-preview .premium-unit').get_attribute('src').startswith('data:image/png')
 assert p.locator('.deck .premium-card-art').count()==31
 assert p.locator('.building-visual .premium-card-art').count()==6
 p.locator('[data-view=codex]').click();assert p.locator('.list-card .premium-unit').count()==15
 assert p.locator('.list-card .premium-card-art').count()==31
 assert p.locator('.list-card .premium-card-art').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode().then(()=>i.naturalWidth>=64))).then(v=>v.every(Boolean))')
 p.locator('.camp-grid').nth(1).screenshot(path=str(out/'atlas-cards.png'))
 for chapter in range(4):
  p.evaluate("""c=>{const {engine:e,data:d}=window.__modules;const q=e.freshProfile();q.unlocked=c;q.bank={wood:1000,stone:1000,food:1000,essence:1000};for(const id of Object.keys(d.buildings))e.build(q,id);q.deck=Object.keys(d.cards);e.startRun(q,'sentinel',c,42);q.run.hand=['nest','library','garden','furnace','obelisk','well','bastion','orchard','rift','sundial'];window.__qa.replaceProfile(q)}""",chapter)
  assert p.locator('.hand .premium-card-art').count()==10
  assert p.locator('.hand .premium-card-art').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode().then(()=>i.naturalWidth>=64))).then(v=>v.every(Boolean))')
  snapshot=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=art-mode]').click();assert p.locator('.hand .premium-card-art').count()==0;p.locator('[data-action=art-mode]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==snapshot
  if chapter==3:p.locator('.hand').screenshot(path=str(out/'advanced-hand-chapter4.png'))
 placed=p.evaluate("""()=>{const {engine:e,data:d,storage:s}=window.__modules;const q=e.freshProfile();q.bank={wood:1000,stone:1000,food:1000,essence:1000};for(const id of Object.keys(d.buildings))e.build(q,id);q.deck=Object.keys(d.cards);e.startRun(q,'sentinel',0,42);const r=q.run;const ids=['nest','library','garden','furnace','obelisk','well','bastion','orchard','rift','sundial','ossuary','quarry','crossing','desert'];let done=[];for(const id of ids){outer:for(let y=0;y<d.H;y++)for(let x=0;x<d.W;x++)if(e.canPlace(r,id,x,y)){r.hand=[id];if(e.place(q,0,x,y))done.push(id);break outer;}}r.hand=['ossuary','quarry','crossing','desert','erase'];window.__qa.replaceProfile(q);return {done,valid:s.valid(q)}}""")
 assert placed['valid'] and len(placed['done'])==14,placed
 for id in placed['done']:
  assert p.locator('.tile[data-terrain='+id+'] img').evaluate_all('(imgs)=>imgs.some(i=>i.classList.contains("premium-landmark")||i.classList.contains("premium-road-landmark"))'),id
 assert p.locator('.hand .premium-card-art').count()==5
 p.locator('.board').screenshot(path=str(out/'advanced-landmarks.png'))
 p.screenshot(path=str(out/'advanced-expedition.png'),full_page=True)
 results['card_ui']='31 cards in camp deck and codex; 10 advanced cards decoded in every chapter; all 14 advanced landmarks placed and validated; visual toggle does not mutate profile'
 p.locator('[data-view=codex]').click()
 p.locator('.camp-grid').first.screenshot(path=str(out/'bestiary.png'))
 for chapter,id in enumerate(['keeper','choir','judge','null']):
  p.evaluate("""([chapter,id])=>{const {engine:e,data:d}=window.__modules;const q=e.freshProfile();q.unlocked=chapter;e.startRun(q,'sentinel',chapter,42);e.beginBattle(q,[id]);window.__qa.replaceProfile(q)}""",[chapter,id]);assert p.locator('.enemy-fighter .combat-strip').count()==1;assert p.locator('.guardian-cue').count()==1
  snap=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=combat-art]').click();assert p.locator('.enemy-fighter .illustrated-guardian img').count()==1;assert p.locator('.enemy-fighter .illustrated-guardian img').evaluate('(el)=>el.decode().then(()=>el.naturalWidth===192)');assert p.locator('.guardian-cue').count()==1
  assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
  assert p.locator('.battle.eternal-arena .arena').evaluate('(el)=>getComputedStyle(el).backgroundImage.includes("data:image/png")')
  p.locator('.battle').screenshot(path=str(out/f'guardian-{id}.png'))
  p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.locator('.battle').screenshot(path=str(out/f'guardian-{id}-mobile.png'));p.set_viewport_size({'width':1440,'height':1000})
  p.locator('[data-action=combat-art]').click();assert p.locator('.enemy-fighter .combat-strip').count()==1;assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
 results['unit_ui']='5 class previews, 15 unlocked enemies in codex, normal combat portraits, all 4 guardian illustrations at 192px, original cues, desktop/mobile layout and unchanged save on both combat toggles passed'
 for chapter in range(4):
  f=p.evaluate(fixture,chapter);assert f['valid']
  assert p.locator('.board.chapter-'+str(chapter)+'.eternal-preview').count()==1
  assert p.locator('.route-base').first.get_attribute('src').startswith('data:image/png')
  assert p.locator('.premium-canal').count()==3
  assert p.locator('.premium-landmark').count()>=3
  # Validate actual selected background bytes, not merely the chapter class.
  for terrain in ['void','field','wood','rock']:
   loc=p.locator('.board .tile[data-terrain="'+terrain+'"]');assert loc.count()>0,terrain
   expected=[assets['assets/art/masterpiece/tilesets/regional/'+str(chapter)+'-'+terrain+('-'+str(v) if terrain=='void' else '')+'.png'] for v in (range(4) if terrain=='void' else [0])]
   assert loc.evaluate_all('(els,urls)=>els.every(el=>urls.some(url=>getComputedStyle(el).backgroundImage.includes(url)))',expected),(chapter,terrain)
  assert p.locator('.board .tile[data-terrain="wood"]').first.evaluate('(el)=>getComputedStyle(el).filter')=='none'
  for id in ['hamlet','altar','tower','bastion']:
   loc=p.locator('.board .tile[data-terrain="'+id+'"] .regional-landmark');assert loc.count()==1,(chapter,id)
   expected=assets['assets/art/masterpiece/landmarks/regional/'+str(chapter)+'-'+id+('-road' if id in ['hamlet','altar'] else '')+'.png']
   assert loc.get_attribute('src')==expected,(chapter,id)
   assert loc.evaluate('(el)=>el.decode().then(()=>el.naturalWidth===64&&getComputedStyle(el).filter==="none")')
  p.locator('.board').screenshot(path=str(out/f'region-{chapter+1}.png'))
  p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.locator('.board').screenshot(path=str(out/f'region-{chapter+1}-mobile.png'));p.set_viewport_size({'width':1440,'height':1000})
  before=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=art-mode]').click();assert p.locator('.route-base').first.get_attribute('src').startswith('data:image/svg+xml');p.locator('[data-action=art-mode]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==before
 results['regional_board']='4/4 regional boards; correct per-tile computed backgrounds for void/field/wood/rock; no chromatic filter on wood; 16 regional structures verified by exact decoded asset in live UI; shared routes/canals and other landmarks; mobile layout and reversible classic mode; valid unchanged profile'
 # Preview 7: actual timer-driven round animation; no replay on render or mode change.
 p.emulate_media(reduced_motion='no-preference')
 pilot_fixture="""()=>{const {engine:e,storage:s}=window.__modules;const q=e.freshProfile();e.startRun(q,'sentinel',0,42);e.beginBattle(q,['bone','bone','bone']);window.__qa.replaceProfile(q);return s.valid(q)}"""
 assert p.evaluate(pilot_fixture)
 before=p.evaluate('JSON.stringify(window.__qa.profile())')
 p.locator('[data-action=pilot-art]').click();assert p.locator('.pilot-strip').count()==4
 assert p.locator('.pilot-strip').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode().then(()=>i.naturalWidth===768&&i.naturalHeight===192))).then(v=>v.every(Boolean))')
 assert p.evaluate('JSON.stringify(window.__qa.profile())')==before
 assert p.locator('.pilot-strip').first.evaluate('(el)=>getComputedStyle(el).animationName')=='none'
 p.locator('.battle').screenshot(path=str(out/'pilot-idle.png'))
 for speed,seconds in [(1,.62),(2,.31),(4,.155)]:
  assert p.evaluate(pilot_fixture)
  p.locator('[data-action=speed][data-id="'+str(speed)+'"]').click()
  p.locator('[data-action=toggle]').click()
  p.wait_for_function("""()=>document.querySelector('.battle.pilot-round')&&document.querySelector('.hero-fighter .pilot-strip').getAnimations().length>0""",timeout=5000)
  observation=p.evaluate("""()=>({round:window.__qa.profile().run.battle.round,duration:parseFloat(getComputedStyle(document.querySelector('.hero-fighter .pilot-strip')).animationDuration),animations:document.querySelector('.hero-fighter .pilot-strip').getAnimations().length})""")
  assert observation['round']>=1 and abs(observation['duration']-seconds)<.001 and observation['animations']==1,observation
  if speed==1:
   # Freeze the CSS presentation only for a reproducible capture of frame 3.
   p.evaluate("""()=>{for(const i of document.querySelectorAll('.pilot-strip'))for(const a of i.getAnimations()){a.pause();a.currentTime=245;}}""")
   p.locator('.battle').screenshot(path=str(out/'pilot-strike.png'))
  p.locator('[data-action=toggle]').click()
  assert p.locator('.pilot-strip').first.evaluate('(el)=>getComputedStyle(el).animationName')=='none'
  assert p.locator('.battle.pilot-round').count()==0
 assert p.evaluate(pilot_fixture)
 p.locator('[data-action=pilot-art]').click();assert p.locator('.combat-strip').count()==4
 p.locator('[data-action=pilot-art]').click();assert p.locator('.pilot-strip').count()==4
 p.evaluate("""()=>{const {engine:e}=window.__modules;const q=e.freshProfile();q.unlocked=2;e.startRun(q,'sentinel',2,42);e.beginBattle(q,['judge']);window.__qa.replaceProfile(q)}""")
 assert p.locator('.hero-fighter .pilot-strip').count()==1 and p.locator('.enemy-fighter .pilot-strip').count()==1
 p.emulate_media(reduced_motion='reduce');assert p.locator('.pilot-strip').first.evaluate('(el)=>getComputedStyle(el).animationName')=='none'
 p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
 p.locator('.battle').screenshot(path=str(out/'pilot-mobile.png'))
 results['pilot_animation']='two decoded 768x192 atlases, mode switch preserves save, real timer-driven rounds at 1x/2x/4x, paused idle, classic mode, mobile layout and reduced-motion idle checked'
 # Preview 8: unlocked classes and timer-driven new atlases, one fixture per class.
 p.set_viewport_size({'width':1440,'height':1000});p.emulate_media(reduced_motion='no-preference')
 more_fixture="""id=>{const {engine:e,data:d,storage:s}=window.__modules;const q=e.freshProfile();q.bank={wood:1000,stone:1000,food:1000,essence:1000};for(const k of Object.keys(d.buildings))e.build(q,k);e.startRun(q,id,0,42);e.beginBattle(q,['bone','bone','bone']);window.__qa.replaceProfile(q);return s.valid(q)}"""
 for id in ['stalker','medium','warden','alchemist']:
  assert p.evaluate(more_fixture,id)
  assert p.locator('.hero-fighter .pilot-combat.combat-'+id+' .pilot-strip').count()==1
  assert p.locator('.hero-fighter .pilot-strip').evaluate('(el)=>el.decode().then(()=>el.naturalWidth===768&&el.naturalHeight===192)')
  snap=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=pilot-art]').click();assert p.locator('.hero-fighter .combat-strip').count()==1;p.locator('[data-action=pilot-art]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
  p.locator('[data-action=speed][data-id="1"]').click();p.locator('[data-action=toggle]').click()
  p.wait_for_function("""()=>document.querySelector('.battle.pilot-round')&&document.querySelector('.hero-fighter .pilot-strip').getAnimations().length>0""",timeout=5000)
  p.evaluate("""()=>{for(const i of document.querySelectorAll('.pilot-strip'))for(const a of i.getAnimations()){a.pause();a.currentTime=245;}}""");p.locator('.battle').screenshot(path=str(out/('animation-'+id+'.png')))
  p.locator('[data-action=toggle]').click();assert p.locator('.hero-fighter .pilot-strip').evaluate('(el)=>getComputedStyle(el).animationName')=='none'
  p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.set_viewport_size({'width':1440,'height':1000})
 results['extended_animation']='Acechador, Medium, Custodio and Alquimista: decode, actual timed round, paused idle, mode toggle without save mutation, mobile layout; original pilot regression also passed'

 # Preview 10: mixed animated and legacy enemies, actual round and reduced motion.
 p.set_viewport_size({'width':1440,'height':1000});p.emulate_media(reduced_motion='no-preference')
 mixed="""()=>{const {engine:e,storage:s}=window.__modules;const q=e.freshProfile();e.startRun(q,'sentinel',0,42);e.beginBattle(q,['shade','beast','cantor']);window.__qa.replaceProfile(q);return s.valid(q)}"""
 assert p.evaluate(mixed)
 for id in ['shade','beast']:
  loc=p.locator('.enemy-fighter .combat-'+id+' .pilot-strip');assert loc.count()==1;assert loc.evaluate('(el)=>el.decode().then(()=>el.naturalWidth===768&&el.naturalHeight===192)')
 assert p.locator('.enemy-fighter .combat-strip').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').count()==3
 snap=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=pilot-art]').click();assert p.locator('.enemy-fighter .combat-strip').count()==3;p.locator('[data-action=pilot-art]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
 p.locator('[data-action=speed][data-id="1"]').click();p.locator('[data-action=toggle]').click()
 p.wait_for_function("""()=>document.querySelector('.battle.pilot-round')&&document.querySelector('.enemy-fighter .combat-shade .pilot-strip').getAnimations().length>0&&document.querySelector('.enemy-fighter .combat-beast .pilot-strip').getAnimations().length>0""",timeout=5000)
 p.evaluate("""()=>{for(const i of document.querySelectorAll('.pilot-strip'))for(const a of i.getAnimations()){a.pause();a.currentTime=390;}}""");p.locator('.battle').screenshot(path=str(out/'animation-shade-beast.png'))
 p.locator('[data-action=toggle]').click();assert p.locator('.battle.pilot-round').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.locator('.battle').screenshot(path=str(out/'animation-shade-beast-mobile.png'))
 p.emulate_media(reduced_motion='reduce');assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 results['enemy_animation']='Sombra and Fauces decoded, real round animation, three animated enemies, mode switches preserve save, pause, mobile and reduced motion checked'
 # Preview 11: both new enemies, three animated enemies, real timed round.
 p.set_viewport_size({'width':1440,'height':1000});p.emulate_media(reduced_motion='no-preference')
 assert p.evaluate(mixed.replace("'shade','beast','cantor'","'larva','wraith','cantor'"))
 for id in ['larva','wraith']:
  loc=p.locator('.enemy-fighter .combat-'+id+' .pilot-strip');assert loc.count()==1;assert loc.evaluate('(el)=>el.decode().then(()=>el.naturalWidth===768&&el.naturalHeight===192)')
 assert p.locator('.enemy-fighter .combat-strip').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').count()==3
 snap=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=pilot-art]').click();assert p.locator('.enemy-fighter .combat-strip').count()==3;p.locator('[data-action=pilot-art]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
 p.locator('[data-action=speed][data-id="1"]').click();p.locator('[data-action=toggle]').click()
 p.wait_for_function("""()=>document.querySelector('.battle.pilot-round')&&['larva','wraith'].every(id=>document.querySelector('.enemy-fighter .combat-'+id+' .pilot-strip').getAnimations().length>0)""",timeout=5000)
 p.evaluate("""()=>{for(const i of document.querySelectorAll('.pilot-strip'))for(const a of i.getAnimations()){a.pause();a.currentTime=390;}}""");p.locator('.battle').screenshot(path=str(out/'animation-larva-wraith.png'))
 p.locator('[data-action=toggle]').click();assert p.locator('.battle.pilot-round').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.locator('.battle').screenshot(path=str(out/'animation-larva-wraith-mobile.png'))
 p.emulate_media(reduced_motion='reduce');assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 results['enemy_animation_11']='Larva and Espectro decoded, real round animation, three animated enemies, pause, mode toggle without save mutation, mobile layout and reduced motion checked'
 # Preview 12: both new enemies, three animated enemies, real timed round.
 p.set_viewport_size({'width':1440,'height':1000});p.emulate_media(reduced_motion='no-preference')
 assert p.evaluate(mixed.replace("'shade','beast','cantor'","'thornling','leech','cantor'"))
 for id in ['thornling','leech']:
  loc=p.locator('.enemy-fighter .combat-'+id+' .pilot-strip');assert loc.count()==1;assert loc.evaluate('(el)=>el.decode().then(()=>el.naturalWidth===768&&el.naturalHeight===192)')
 assert p.locator('.enemy-fighter .combat-strip').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').count()==3
 snap=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=pilot-art]').click();assert p.locator('.enemy-fighter .combat-strip').count()==3;p.locator('[data-action=pilot-art]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
 p.locator('[data-action=speed][data-id="1"]').click();p.locator('[data-action=toggle]').click()
 p.wait_for_function("""()=>document.querySelector('.battle.pilot-round')&&['thornling','leech'].every(id=>document.querySelector('.enemy-fighter .combat-'+id+' .pilot-strip').getAnimations().length>0)""",timeout=5000)
 p.evaluate("""()=>{for(const i of document.querySelectorAll('.pilot-strip'))for(const a of i.getAnimations()){a.pause();a.currentTime=390;}}""");p.locator('.battle').screenshot(path=str(out/'animation-thornling-leech.png'))
 p.locator('[data-action=toggle]').click();assert p.locator('.battle.pilot-round').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.locator('.battle').screenshot(path=str(out/'animation-thornling-leech-mobile.png'))
 p.emulate_media(reduced_motion='reduce');assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 results['enemy_animation_12']='Espina and Sanguijuela decoded, real round animation, three animated enemies, pause, mode toggle without save mutation, mobile layout and reduced motion checked'
 # Preview 13: both new enemies, three animated enemies, real timed round.
 p.set_viewport_size({'width':1440,'height':1000});p.emulate_media(reduced_motion='no-preference')
 assert p.evaluate(mixed.replace("'shade','beast','cantor'","'wing','husk','cantor'"))
 for id in ['wing','husk']:
  loc=p.locator('.enemy-fighter .combat-'+id+' .pilot-strip');assert loc.count()==1;assert loc.evaluate('(el)=>el.decode().then(()=>el.naturalWidth===768&&el.naturalHeight===192)')
 assert p.locator('.enemy-fighter .combat-strip').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').count()==3
 snap=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=pilot-art]').click();assert p.locator('.enemy-fighter .combat-strip').count()==3;p.locator('[data-action=pilot-art]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
 p.locator('[data-action=speed][data-id="1"]').click();p.locator('[data-action=toggle]').click()
 p.wait_for_function("""()=>document.querySelector('.battle.pilot-round')&&['wing','husk'].every(id=>document.querySelector('.enemy-fighter .combat-'+id+' .pilot-strip').getAnimations().length>0)""",timeout=5000)
 p.evaluate("""()=>{for(const i of document.querySelectorAll('.pilot-strip'))for(const a of i.getAnimations()){a.pause();a.currentTime=390;}}""");p.locator('.battle').screenshot(path=str(out/'animation-wing-husk.png'))
 p.locator('[data-action=toggle]').click();assert p.locator('.battle.pilot-round').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.locator('.battle').screenshot(path=str(out/'animation-wing-husk-mobile.png'))
 p.emulate_media(reduced_motion='reduce');assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 results['enemy_animation_13']='Alado and Desollador decoded, real round animation, three animated enemies, pause, mode toggle without save mutation, mobile layout and reduced motion checked'
 # Preview 14: both new enemies, three animated enemies, real timed round.
 p.set_viewport_size({'width':1440,'height':1000});p.emulate_media(reduced_motion='no-preference')
 assert p.evaluate(mixed.replace("'shade','beast','cantor'","'cantor','colossus','bone'"))
 for id in ['cantor','colossus']:
  loc=p.locator('.enemy-fighter .combat-'+id+' .pilot-strip');assert loc.count()==1;assert loc.evaluate('(el)=>el.decode().then(()=>el.naturalWidth===768&&el.naturalHeight===192)')
 assert p.locator('.enemy-fighter .combat-strip').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').count()==3
 snap=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=pilot-art]').click();assert p.locator('.enemy-fighter .combat-strip').count()==3;p.locator('[data-action=pilot-art]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
 p.locator('[data-action=speed][data-id="1"]').click();p.locator('[data-action=toggle]').click()
 p.wait_for_function("""()=>document.querySelector('.battle.pilot-round')&&['cantor','colossus'].every(id=>document.querySelector('.enemy-fighter .combat-'+id+' .pilot-strip').getAnimations().length>0)""",timeout=5000)
 p.evaluate("""()=>{for(const i of document.querySelectorAll('.pilot-strip'))for(const a of i.getAnimations()){a.pause();a.currentTime=390;}}""");p.locator('.battle').screenshot(path=str(out/'animation-cantor-colossus.png'))
 p.locator('[data-action=toggle]').click();assert p.locator('.battle.pilot-round').count()==0
 assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.locator('.battle').screenshot(path=str(out/'animation-cantor-colossus-mobile.png'))
 p.emulate_media(reduced_motion='reduce');assert p.locator('.enemy-fighter .pilot-strip').evaluate_all('(imgs)=>imgs.every(i=>getComputedStyle(i).animationName==="none")')
 results['enemy_animation_14']='Cantor and Coloso decoded, real round animation, three animated enemies, pause, mode toggle without save mutation, mobile layout and reduced motion checked'
 # Preview 15: two guardian atlases, real round and unchanged cues, reversible modes.
 for chapter,id in [(0,'keeper'),(1,'choir'),(2,'judge'),(3,'null')]:
  p.set_viewport_size({'width':1440,'height':1000});p.emulate_media(reduced_motion='no-preference')
  assert p.evaluate("""([chapter,id])=>{const {engine:e,storage:s}=window.__modules;const q=e.freshProfile();q.unlocked=chapter;e.startRun(q,'sentinel',chapter,42);e.beginBattle(q,[id]);window.__qa.replaceProfile(q);return s.valid(q)}""",[chapter,id])
  loc=p.locator('.enemy-fighter .pilot-guardian .pilot-strip');assert loc.count()==1;assert loc.evaluate('(el)=>el.decode().then(()=>el.naturalWidth===768&&el.naturalHeight===192)');assert p.locator('.guardian-cue').count()==1
  snap=p.evaluate('JSON.stringify(window.__qa.profile())');p.locator('[data-action=pilot-art]').click();assert p.locator('.enemy-fighter .combat-strip').count()==1;p.locator('[data-action=pilot-art]').click();assert p.evaluate('JSON.stringify(window.__qa.profile())')==snap
  p.locator('[data-action=speed][data-id="1"]').click();p.locator('[data-action=toggle]').click()
  p.wait_for_function("""()=>document.querySelector('.battle.pilot-round')&&document.querySelector('.enemy-fighter .pilot-guardian .pilot-strip').getAnimations().length>0""",timeout=5000)
  p.evaluate("""()=>{for(const i of document.querySelectorAll('.pilot-strip'))for(const a of i.getAnimations()){a.pause();a.currentTime=390;}}""");p.locator('.battle').screenshot(path=str(out/('animation-'+id+'.png')))
  p.locator('[data-action=toggle]').click();assert p.locator('.battle.pilot-round').count()==0;assert loc.evaluate('(el)=>getComputedStyle(el).animationName')=='none'
  p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth');p.locator('.battle').screenshot(path=str(out/('animation-'+id+'-mobile.png')))
  p.emulate_media(reduced_motion='reduce');assert loc.evaluate('(el)=>getComputedStyle(el).animationName')=='none'
 results['guardian_animation_16']='All four guardians decoded; actual timed rounds, original cue, pause, mode toggle without save mutation, mobile layout and reduced motion checked'
 assert p.evaluate('''async()=>{for(const i of document.images){await i.decode();if(i.naturalWidth<=0)return false;}return true;}''');assert not errors,errors;results['page_errors']=errors;results['mode']='Chromium in-memory render, real modules/UI and assets; HTTP/SW not tested in this harness';b.close()
(out/'QA-RESULTS.json').write_text(json.dumps(results,indent=2,ensure_ascii=False));print('QA passed')
imgs=[]
for label,file in [('Clásico — tablero real',out/'board-classic.png'),('Eternal Loop Preview 19 — interfaz',out/'board-premium.png')]:
 im=Image.open(file).convert('RGB');im.thumbnail((800,600));imgs.append((label,im))
w=sum(i.width for _,i in imgs)+36;h=max(i.height for _,i in imgs)+62;canvas=Image.new('RGB',(w,h),(18,20,23));d=ImageDraw.Draw(canvas);x=12
for label,im in imgs:d.text((x,14),label,fill=(235,223,199));canvas.paste(im,(x,42));x+=im.width+12
canvas.save(out/'comparativa-real.jpg',quality=92)
