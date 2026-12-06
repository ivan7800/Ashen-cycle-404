from pathlib import Path
import zipfile, hashlib, json, sys

archive=Path(sys.argv[1])
assert hashlib.sha256(archive.read_bytes()).hexdigest()=="b4dba07310c3970c8955e48d2709676752e4328ad500732b5be8e1ebd633cca5"
allowed={'index.html','style.css','sw.js','src/ui.js','ASSET-PROVENANCE.json','tools/verify-preview.mjs','tools/qa-render-example.py','README-PREVIEW.txt','QA-REPORT.json'}
with zipfile.ZipFile(archive) as z:
    names=z.namelist()
    assert len(names)==len(set(names))==212
    assert z.testzip() is None
    assert all(n in allowed or (n.startswith('assets/art/masterpiece/') and n.endswith('.png')) for n in names)
    assert allowed.issubset(names)
    manifest=json.loads(z.read('ASSET-PROVENANCE.json'))['assets']
    assert len(manifest)==203
    assert set(manifest)==set(names)-allowed
    for name in names:
        data=z.read(name)
        if name in manifest:
            assert hashlib.sha256(data).hexdigest()==manifest[name]['sha256'],name
        p=Path(name)
        assert not p.is_absolute() and '..' not in p.parts
        p.parent.mkdir(parents=True,exist_ok=True)
        p.write_bytes(data)
p=Path('src/ui.js')
s=p.read_text(encoding='utf-8')
old='let premiumArt=true,illustratedCombat=false,pilotCombat=false,pilotRound=false;'
assert s.count(old)==1
p.write_text(s.replace(old,"let premiumArt=new URLSearchParams(location.search).get('art')!=='classic',illustratedCombat=false,pilotCombat=false,pilotRound=false;"),encoding='utf-8')
p=Path('tests/browser_smoke.py')
s=p.read_text(encoding='utf-8')
old='BASE=os.getenv("ASHEN_BASE","http://127.0.0.1:8765/")'
assert s.count(old)==1
s=s.replace(old,old+'\nBASE += ("&" if "?" in BASE else "?") + "art=classic"')
p.write_text(s+'''

# Exercise Eternal mode separately, without relaxing the original classic assertions.
ETERNAL_BASE=os.getenv("ASHEN_BASE","http://127.0.0.1:8765/")
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True)
 ctx=browser.new_context(viewport={'width':1280,'height':800});page=ctx.new_page();errors=[];failed=[]
 page.on('pageerror',lambda e: errors.append(str(e)));page.on('response',lambda r:failed.append(str(r.status)+' '+r.url) if r.status>=400 else None)
 page.goto(ETERNAL_BASE);page.wait_for_selector('[data-action=start]');page.locator('#seed').fill('42');page.locator('[data-action=start]').click()
 assert page.locator('.tile').count()==108
 assert page.locator('.eternal-preview').count()==1
 assert page.locator('.expedition-layout').count()==1
 assert page.locator('.premium-card-art').count()>0
 assert page.locator('.route-base').first.get_attribute('src').endswith('.png')
 assert page.evaluate("() => Promise.all(Array.from(document.images,i=>i.decode().then(()=>true,()=>false))).then(a=>a.every(Boolean))")
 before=page.evaluate("localStorage.getItem('ashen-cycle-404-v1')")
 page.locator('[data-action=art-mode]').click();assert page.locator('.eternal-preview').count()==0
 page.locator('[data-action=art-mode]').click();assert page.evaluate("localStorage.getItem('ashen-cycle-404-v1')")==before
 page.screenshot(path=str(ART/'eternal-1280x800.png'),full_page=True)
 page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('!!navigator.serviceWorker.controller',timeout=60000)
 ctx.set_offline(True);page.reload();page.wait_for_selector('.board');assert page.locator('.premium-card-art').count()>0
 assert page.evaluate("() => Promise.all(Array.from(document.images,i=>i.decode().then(()=>true,()=>false))).then(a=>a.every(Boolean))")
 ctx.set_offline(False)
 assert not errors and not failed,(errors,failed)
 ctx.close()
 for chapter in range(4):
  fixture=browser.new_context(viewport={'width':1280,'height':800},service_workers='block',reduced_motion='reduce')
  fp=fixture.new_page();fp.on('pageerror',lambda e:errors.append(str(e)));fp.goto(ETERNAL_BASE);fp.wait_for_selector('[data-action=start]')
  fp.evaluate("""async chapter=>{const e=await import('./src/engine.js');const d=await import('./src/data.js');const p=e.freshProfile();p.unlocked=3;e.startRun(p,'sentinel',chapter,42);e.beginBattle(p,[d.chapters[chapter].boss]);localStorage.setItem('ashen-cycle-404-v1',JSON.stringify(p));}""",chapter)
  fp.reload();fp.wait_for_selector('.boss-arena.chapter-'+str(chapter))
  fp.locator('[data-action=pilot-art]').first.click()
  assert fp.locator('.pilot-strip').count()==2
  assert fp.locator('.guardian-cue').count()==1
  assert fp.locator('.pilot-strip').evaluate_all("(imgs)=>Promise.all(imgs.map(i=>i.decode().then(()=>i.naturalWidth===768&&i.naturalHeight===192))).then(v=>v.every(Boolean))")
  fp.screenshot(path=str(ART/('eternal-boss-'+str(chapter+1)+'.png')),full_page=True)
  fixture.close()
 assert not errors,errors
 print('Eternal mode: actual PNG decode, reversible art, offline and four animated guardians PASS')
 browser.close()
''',encoding='utf-8')
Path('tests/eternal-art.test.js').write_text("await import('../tools/verify-preview.mjs');\n",encoding='utf-8')
for name in ['README.md','CHANGELOG.md','QA.md']:
    p=Path(name)
    with p.open('a',encoding='utf-8') as f:
        f.write('\n\n## Eternal Loop — Art Preview 19 (candidato)\n203 recursos rasterizados, 31 cartas, 20 atlas de combate, 4 arenas, 28 terrenos y 16 construcciones regionales. HUD renovado. Se conserva el motor original. El arte clásico sigue disponible con el selector o ?art=classic. Ver README-PREVIEW.txt y QA-REPORT.json. Pruebas originales conservadas; se añade regresión Eternal HTTP/PWA y cuatro guardianes animados. La aceptación artística y partida humana siguen pendientes.\n')
p=Path('README-PREVIEW.txt')
s=p.read_text(encoding='utf-8')
s=s.replace('Candidato local basado en Art Preview 18.','Candidato de integración basado en Art Preview 18; el informe QA-REPORT.json conserva los resultados locales originales.').replace('Consulta QA-REPORT.json y qa/.','Consulta QA-REPORT.json; las capturas locales históricas se conservan en el ZIP de distribución. GitHub Actions genera capturas nuevas.').replace('No publicado en main. No es GOLD.','La publicación depende de las comprobaciones de GitHub Actions. No es GOLD.')
p.write_text(s,encoding='utf-8')
print('Imported 212 checked files; original tests retained and extended.')
