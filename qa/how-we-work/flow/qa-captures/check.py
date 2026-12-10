from pathlib import Path
from playwright.sync_api import sync_playwright
import threading, http.server, os, json, base64, re
root=Path(__file__).resolve().parents[1]; os.chdir(root)
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler);threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/index.html'; results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']); page=browser.new_page(viewport={'width':1440,'height':771},device_scale_factor=1); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=(root/'index.html').read_text()
 for path in ['src/preview-theme.css','src/how-we-work.css']:
  html=html.replace(f'<link rel="stylesheet" href="{path}">',f'<style>{(root/path).read_text()}</style>')
 html=html.replace('<script type="module" src="src/how-we-work.js"></script>','')
 for path in (root/'assets/svg').glob('*.svg'):
  html=html.replace(f'src="assets/svg/{path.name}"',f'src="data:image/svg+xml;base64,{base64.b64encode(path.read_bytes()).decode()}"')
 page.set_content(html);page.add_script_tag(content=(root/'src/how-we-work.js').read_text().replace('export function','function'));page.wait_for_timeout(900)
 snap='''()=>{let r=e=>e.getBoundingClientRect();let q=s=>document.querySelector(s);let cards=[...document.querySelectorAll('.ww-feature-card')], ms=[...document.querySelectorAll('.ww-marker')],steps=[...document.querySelectorAll('.ww-step-card')],rail=q('[data-part=rail]');let len=rail.getTotalLength(), vis=len-parseFloat(rail.style.strokeDashoffset),svg=r(q('.ww-ribbon')), y=rail.getPointAtLength(Math.max(0,vis)).y+svg.top;return {scroll:scrollY,viewport:[innerWidth,innerHeight],wrap:[r(q('.ww-wrap')).x,r(q('.ww-wrap')).width],feature:[r(cards[0]).x,r(cards[0]).top,r(cards[0]).width,r(cards[0]).height],gap:r(cards[1]).x-r(cards[0]).right,sticky:r(q('.ww-sticky')).top,markerError:Math.max(...ms.map((m,i)=>Math.abs(r(m).top+r(m).height/2-r(steps[i]).top-r(steps[i]).height/2))),railXError:Math.max(...ms.map(m=>Math.abs(r(m).left+r(m).width/2-(svg.left+rail.getPointAtLength(0).x)))),railVisible:vis,railLength:len,railFront:y,overflow:document.documentElement.scrollWidth>innerWidth,assets:[...document.images].every(x=>x.complete&&x.naturalWidth>0)}}'''
 def capture(name,scroll=None,shot=True):
  if scroll is not None:page.evaluate('(y)=>scrollTo(0,y)',scroll);page.wait_for_timeout(110)
  data=page.evaluate(snap); data['name']=name;results.append(data)
  if shot:page.screenshot(path=str(root/'qa'/f'{name}.png'))
  return data
 capture('A-opening');
 y=page.locator('.ww-feature-card').nth(0).evaluate('(e)=>e.getBoundingClientRect().bottom+scrollY-128');capture('B-row-transition',y)
 y=page.locator('.ww-feature-card').nth(3).evaluate('(e)=>e.getBoundingClientRect().bottom+scrollY-120');capture('C-merge',y)
 y=page.locator('.ww-marker').nth(1).evaluate('(e)=>e.getBoundingClientRect().top+e.offsetHeight/2+scrollY-457');d=capture('D-sticky-middle',y)
 y=page.locator('.ww-marker').nth(2).evaluate('(e)=>e.getBoundingClientRect().top+e.offsetHeight/2+scrollY-205');e=capture('E-sticky-late',y)
 y=page.locator('.ww-marker').nth(3).evaluate('(e)=>e.getBoundingClientRect().top+e.offsetHeight/2+scrollY-200');capture('F-exit',y);capture('G-reverse',d['scroll'])
 for w,h in [(1920,1080),(1280,800),(1024,768),(768,1024),(390,844),(360,800),(844,390)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(150);capture(f'{w}x{h}',0,shot=w in (768,390));y=page.locator('.ww-marker').nth(1).evaluate('(e)=>e.getBoundingClientRect().top+e.offsetHeight/2+scrollY-innerHeight*.5');capture(f'{w}x{h}-timeline',y,shot=w==390)
 page.emulate_media(reduced_motion='reduce');page.wait_for_timeout(150);capture('reduced-motion',0,False)
 browser.close()
report={'browser':'Chromium headless / device scale factor 1','pageErrors':errors,'checks':results,'limitations':['No actual VORDECH repo, rules fonts, or brand tokens supplied.','No live reference playback or performance trace comparison.','Automated scroll positions and visual checkpoint screenshots, not real trackpad/touch or 200% zoom testing.']};(root/'qa'/'results.json').write_text(json.dumps(report,indent=2)); print(json.dumps({'errors':errors,'checks':len(results),'overflow':[(x['name'],x['overflow']) for x in results if x['overflow']],'markerErrors':max(x['markerError'] for x in results),'railXError':max(x['railXError'] for x in results),'sticky':[d['sticky'],e['sticky']],'railFront':[d['railFront'],e['railFront']],'assets':all(x['assets'] for x in results)},indent=2))
