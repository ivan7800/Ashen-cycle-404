"""Serve locally and run the real HTTP suites in the same process namespace."""
import argparse,functools,http.server,os,runpy,threading
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--layout',action='store_true');parser.add_argument('--no-physical-gamepad',action='store_true');parser.add_argument('--allow-missing-webkit',action='store_true');args=parser.parse_args()
os.chdir(Path(__file__).resolve().parents[1])
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',8765),Quiet);threading.Thread(target=server.serve_forever,daemon=True).start()
if args.no_physical_gamepad:
 # Local Linux sandbox denies udev sockets: leave synthetic controller tests intact.
 from playwright.sync_api import Browser
 original=Browser.new_context
 def context(self,*a,**kw):
  ctx=original(self,*a,**kw);ctx.add_init_script('Object.defineProperty(navigator,"getGamepads",{configurable:true,value:()=>[]})');return ctx
 Browser.new_context=context
 original_page=Browser.new_page
 def new_page(self,*a,**kw):
  page=original_page(self,*a,**kw);page.add_init_script('Object.defineProperty(navigator,"getGamepads",{configurable:true,value:()=>[]})');return page
 Browser.new_page=new_page
if args.allow_missing_webkit:os.environ['ASHEN_ALLOW_MISSING_WEBKIT']='1'
try:runpy.run_path('tests/browser_layout.py' if args.layout else 'tests/browser_smoke.py',run_name='__main__')
finally:server.shutdown()
