from playwright.sync_api import sync_playwright
import os
from pathlib import Path
ART=Path('qa-screenshots');ART.mkdir(exist_ok=True)
BASE=os.getenv("ASHEN_BASE","http://127.0.0.1:8765/")
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True)
 context=browser.new_context(viewport={'width':1366,'height':900},accept_downloads=True)
 page=context.new_page();errors=[];failed=[]
 page.on('pageerror',lambda e: errors.append(str(e)));page.on('response',lambda r:failed.append(str(r.status)+' '+r.url) if r.status>=400 else None)
 page.goto(BASE);page.wait_for_selector('[data-action=start]');assert page.locator('#class-select option').count()==5
 page.screenshot(path=str(ART/'camp-desktop.png'),full_page=True)
 page.locator('#seed').fill('42');page.locator('[data-action=start]').click();assert page.locator('.tile').count()==108
 assert page.locator('.route-base').count()>=30
 assert page.locator('.hero-tile img.unit').get_attribute('src').endswith('/sentinel.svg')
 assert page.evaluate('''() => Promise.all(Array.from(document.images, i => i.decode().then(()=>true,()=>false))).then(a=>a.every(Boolean))''')
 page.screenshot(path=str(ART/'expedition-desktop.png'),full_page=True)
 page.locator('[data-action=card]').first.click();page.locator('.tile.legal').first.click();assert page.locator('.card').count()==4
 page.locator('[data-action=card]').first.click();page.locator('[data-action=discard]').click();assert page.locator('.card').count()==3
 page.locator('[data-action=toggle]').click()
 page.wait_for_selector('.arena',timeout=20000)
 page.screenshot(path=str(ART/'combat-desktop.png'),full_page=True)
 page.locator('[data-action=speed][data-id="4"]').click();page.wait_for_timeout(1700)
 page.locator('[data-view=settings]').click();page.locator('[data-view=run]').click();page.reload();page.wait_for_selector('.board');assert page.locator('[data-action=toggle]').inner_text()=='▶ Marchar'
 page.locator('[data-view=settings]').click()
 with page.expect_download() as dl:page.locator('[data-action=export]').click()
 assert dl.value.suggested_filename=='ashen-cycle-save.json'
 page.locator('[data-view=codex]').click();assert page.locator('.list-card').count()==46
 page.locator('[data-view=run]').click();page.wait_for_function("navigator.serviceWorker.controller !== null",timeout=10000)
 context.set_offline(True);page.reload();page.wait_for_selector('.board');context.set_offline(False)
 mobile=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);mobile.on('pageerror',lambda e:errors.append(str(e)));mobile.goto(BASE);mobile.locator('[data-action=start]').click();assert mobile.locator('.tile').count()==108;assert mobile.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
 mobile.screenshot(path=str(ART/'expedition-mobile.png'),full_page=True)
 reduced=browser.new_context(reduced_motion='reduce');rp=reduced.new_page();rp.goto(BASE);rp.locator('[data-action=start]').click();rp.locator('[data-action=toggle]').click();assert rp.locator('.hero-tile .unit').evaluate('(el)=>getComputedStyle(el).animationName')=='none'
 print('Chromium desktop/mobile emulated: start, place, discard, run, navigation, reload, export, codex, offline, viewport: PASS');print('JS errors:',errors,'HTTP errors:',failed);assert not errors and not failed
 browser.close()
