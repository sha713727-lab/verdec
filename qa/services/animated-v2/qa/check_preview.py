from pathlib import Path
from playwright.sync_api import sync_playwright
import json, math
root=Path(__file__).resolve().parents[1]
html=(root/'preview/index.html').read_text().replace('<link rel="stylesheet" href="services.css">','<style>'+ (root/'preview/services.css').read_text()+'</style>').replace('<script defer src="services.js"></script>', '<script>'+ (root/'preview/services.js').read_text()+'</script>')
# Embed the exact preview files; local file URLs are restricted in some runners.
html=html.replace('<script>', '<script>document.addEventListener("DOMContentLoaded",()=>{',1).replace('</script>','});</script>',1)
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [1440,1426,1280,1024,1023,768,600,599,390,320]:
  page=browser.new_page(viewport={'width':width,'height':900 if width>=1024 else 844},reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html)
  metrics=page.evaluate('''() => { const g=document.querySelector('.services-grid'), h=document.querySelector('h1'), cards=[...document.querySelectorAll('.service-card')];const r=cards[0].getBoundingClientRect();return {columns:getComputedStyle(g).gridTemplateColumns.split(' ').length,cardWidth:r.width,cardHeight:r.height,gutter:r.x,cardTop:r.y,headingTop:h.getBoundingClientRect().y,gap:parseFloat(getComputedStyle(g).gap),horizontalOverflow:document.documentElement.scrollWidth>innerWidth,allVisible:cards.every(c=>{const b=c.getBoundingClientRect(),t=c.querySelector('h2').getBoundingClientRect(),row=c.querySelector('.service-card__bottom').getBoundingClientRect();return t.bottom<row.top && row.right<=b.right && row.bottom<=b.bottom && getComputedStyle(c.parentElement).opacity==='1'})}}''')
  expected=4 if width>=1024 else 2 if width>=600 else 1
  assert metrics['columns']==expected and not metrics['horizontalOverflow'] and metrics['allVisible'] and not errors,(width,metrics,errors)
  if width==1426:
   assert abs(metrics['cardWidth']-323)<=2 and abs(metrics['cardHeight']-410)<=2 and abs(metrics['cardTop']-159)<=4
   page.screenshot(path=str(root/'qa/desktop-preview.png'),full_page=True)
  if width==390:page.screenshot(path=str(root/'qa/mobile-preview.png'),full_page=True)
  results.append({'width':width,**metrics,'status':'PASS'});page.close()
 page=browser.new_page(viewport={'width':1426,'height':800},reduced_motion='no-preference')
 page.set_content(html);page.wait_for_timeout(1100)
 cards=page.locator('.service-card');before=[c.bounding_box() for c in cards.all()]
 for i,c in enumerate(cards.all()):
  c.hover();page.wait_for_timeout(600)
  assert c.evaluate("e=>getComputedStyle(e).backgroundColor")=='rgb(180, 222, 44)'
  assert c.locator('.service-card__art').evaluate("e=>getComputedStyle(e).opacity")=='0.27'
  assert [x.bounding_box() for x in cards.all()]==before
  if i==1:page.screenshot(path=str(root/'qa/hover-preview.png'))
  page.mouse.move(3,650);page.wait_for_timeout(600)
  assert c.evaluate("e=>getComputedStyle(e).backgroundColor")=='rgb(237, 236, 231)'
  assert c.locator('.service-card__art').evaluate("e=>getComputedStyle(e).opacity")=='0.16'
 # Rapid hover reversal ends in rest, with unchanged card boxes.
 for i in range(16):cards.nth(i%4).hover();page.mouse.move(3,650)
 page.wait_for_timeout(650)
 assert [x.bounding_box() for x in cards.all()]==before
 assert all(c.evaluate("e=>getComputedStyle(e).backgroundColor")=='rgb(237, 236, 231)' for c in cards.all())
 for i in range(4):
  page.keyboard.press('Tab');assert cards.nth(i).evaluate('e=>e===document.activeElement && e.matches(\':focus-visible\')')
 assert page.locator('.services-picker').get_attribute('data-motion')=='revealed'
 page.evaluate('window.scrollTo(0,document.body.scrollHeight)');page.evaluate('window.scrollTo(0,0)')
 assert page.locator('.services-picker').get_attribute('data-motion')=='revealed'
 results.append({'hover_all_four':'PASS','rapid_hover_reversal':'PASS','keyboard_focus_order':'PASS','one_shot_reveal':'PASS'})
 page.close()
 page=browser.new_page(java_script_enabled=False,viewport={'width':390,'height':844});page.set_content(html)
 assert page.locator('.service-card').count()==4
 assert page.locator('.service-card').first.is_visible()
 results.append({'no_js_content':'PASS'});page.close();browser.close()
(root/'qa/results.json').write_text(json.dumps(results,indent=2)+'\n')
print(json.dumps(results,indent=2))
