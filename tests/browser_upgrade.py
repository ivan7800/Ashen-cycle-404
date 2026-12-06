import threading,http.server,json,sys,os
from pathlib import Path
from playwright.sync_api import sync_playwright
if len(sys.argv)!=2:raise SystemExit('Usage: python tests/browser_upgrade.py /absolute/path/to/RC6.1')
baseline=Path(sys.argv[1]).resolve();os.chdir(Path(__file__).resolve().parents[1]);root={'path':str(baseline)}
class Handler(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=root['path'],**kw)
 def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8765),Handler);threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True);ctx=b.new_context(viewport={'width':1280,'height':800});ctx.add_init_script('Object.defineProperty(navigator,"getGamepads",{configurable:true,value:()=>[]})');p=ctx.new_page();p.goto('http://127.0.0.1:8765/');p.locator('#seed').fill('42');p.locator('[data-action=start]').click();p.evaluate('()=>navigator.serviceWorker.ready');p.wait_for_function('()=>!!navigator.serviceWorker.controller');before=p.evaluate("localStorage.getItem('ashen-cycle-404-v1')");print('Old shell',p.title(),flush=True)
 root['path']=str(Path('.').resolve())
 p.evaluate('''async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();const worker=r.installing;if(worker&&worker.state!=='installed')await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('new worker install timed out')),30000);worker.addEventListener('statechange',()=>{if(worker.state==='installed'){clearTimeout(timeout);resolve();}if(worker.state==='redundant'){clearTimeout(timeout);reject(Error('worker installation failed'));}});});return !!r.waiting;}''')
 p.reload();assert 'rc.6.1' in p.title();print('Old tab coherent while update waits',flush=True);p.close();p=ctx.new_page();p.wait_for_timeout(2000);p.goto('http://127.0.0.1:8765/');p.wait_for_selector('.board');print('New page',p.title(),flush=True);assert 'rc.8' in p.title();assert before==p.evaluate("localStorage.getItem('ashen-cycle-404-v1')");ctx.set_offline(True);p.reload();p.wait_for_selector('.board');assert 'rc.8' in p.title();print('RC6.1 -> RC8 upgrade, byte-identical save, offline PASS',flush=True);b.close()
s.shutdown()
