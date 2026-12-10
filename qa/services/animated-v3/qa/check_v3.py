from pathlib import Path
import json, xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; html=(root/'preview/standalone.html').read_text(); lab=(root/'preview/svg-motion-lab.html').read_text()
for f in (root/'assets/icons').glob('*.svg'): ET.parse(f)
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [1426,1024,1023,768,600,599,390,320]:
  page=b.new_page(viewport={'width':w,'height':850},reduced_motion='reduce'); page.set_content(html)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert page.locator('.service-card').count()==4
  cols=page.locator('.services-grid').evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length")
  assert cols==(4 if w>=1024 else 2 if w>=600 else 1)
  assert page.locator('.signal').evaluate_all("els=>els.every(e=>getComputedStyle(e).animationName==='none')")
  if w in [1426,390]: page.screenshot(path=str(root/'qa'/('desktop.png' if w==1426 else 'mobile.png')),full_page=True)
  results.append({'width':w,'columns':cols,'overflow':False,'reduced_motion':True});page.close()
 page=b.new_page(viewport={'width':1426,'height':800});page.set_content(lab);page.screenshot(path=str(root/'qa'/'vector-gallery.png'))
 for i,sel in enumerate(['.aircraft','.truck','.rack1','.front']):
  c=page.locator('.service-card').nth(i);g=c.locator(sel);original=g.evaluate('e=>getComputedStyle(e).transform');box=c.bounding_box();c.hover();page.wait_for_timeout(740)
  assert original!=g.evaluate('e=>getComputedStyle(e).transform')
  assert c.locator('.signal').evaluate_all("es=>es.every(e=>getComputedStyle(e).animationPlayState==='running')")
  assert c.bounding_box()==box
  if i==2:page.screenshot(path=str(root/'qa'/'vector-gallery-active.png'))
  page.mouse.move(1,1);page.wait_for_timeout(740);assert g.evaluate('e=>getComputedStyle(e).transform')==original
  assert c.locator('.signal').evaluate_all("es=>es.every(e=>getComputedStyle(e).animationPlayState==='paused')")
  results.append({'card':i,'motion_and_reversal':'pass'})
 page.set_content(html);page.wait_for_timeout(1100);page.locator('.service-card').nth(2).hover();page.wait_for_timeout(740);page.screenshot(path=str(root/'qa'/'hover.png'))
 b.close()
(root/'qa/results.json').write_text(json.dumps(results,indent=2))
print('All checks passed')
