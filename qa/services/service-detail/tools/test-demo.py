from playwright.sync_api import sync_playwright
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading,json,shutil
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=shutil.which('chromium') or None,headless=True,args=['--no-sandbox'])
 for service in ['flight-booking','truck-dispatch','web-hosting','technology-services']:
  for w,h in [(1440,900),(390,844),(768,1024)]:
   page=browser.new_page(viewport={'width':w,'height':h},reduced_motion='reduce' if w==768 else 'no-preference');errors=[];bad=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:bad.append(r.url) if r.status>=400 else None)
   page.goto(f'http://127.0.0.1:{server.server_port}/?service={service}',wait_until='networkidle');page.locator('#rail').scroll_into_view_if_needed();page.wait_for_timeout(250);page.locator('#next').click();page.wait_for_timeout(800);rail=page.locator('#rail').evaluate('(e)=>e.scrollLeft');page.locator('#discover').scroll_into_view_if_needed();page.wait_for_timeout(300)
   state=page.evaluate('''()=>{let h=document.querySelector('h1'),r=document.createRange();r.selectNodeContents(h);getSelection().removeAllRanges();getSelection().addRange(r);return {overflow:document.documentElement.scrollWidth>innerWidth,title:h.textContent,selection:getSelection().toString(),selectionColor:getComputedStyle(h,'::selection').backgroundColor,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),reduced:matchMedia('(prefers-reduced-motion: reduce)').matches}}''');assert state['title']==state['selection'];assert not state['overflow'] and not state['broken'] and not errors and not bad and rail>0,(service,w,state,errors,bad,rail)
   results.append(dict(service=service,width=w,height=h,railMoved=rail>0,errors=errors,httpFailures=bad,**state));page.close()
 browser.close()
server.shutdown();(root/'docs'/'demo-test-results.json').write_text(json.dumps(results,indent=2));print(f'PASS: {len(results)} route/viewport combinations')
