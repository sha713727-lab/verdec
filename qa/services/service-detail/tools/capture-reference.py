"""Run locally with network access: pip install playwright; playwright install chromium; python tools/capture-reference.py ."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys
out=Path(sys.argv[1] if len(sys.argv)>1 else '.')/'reference-capture';out.mkdir(exist_ok=True,parents=True)
url='https://www.hotel6000.ch/en'
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True)
 for name,w,h in [('desktop',1440,900),('tablet',768,1024),('mobile',390,844)]:
  page=browser.new_page(viewport={'width':w,'height':h},device_scale_factor=1,is_mobile=name=='mobile',has_touch=name=='mobile')
  page.goto(url,wait_until='domcontentloaded',timeout=60000);page.wait_for_timeout(1800);page.screenshot(path=str(out/f'{name}-initial.png'))
  data=page.evaluate('''() => ({url:location.href, viewport:[innerWidth,innerHeight], libraries:{gsap:!!window.gsap,scrollTrigger:!!window.ScrollTrigger,webflow:!!window.Webflow}, stylesheets:[...document.styleSheets].map(s=>s.href),scripts:[...document.scripts].map(s=>s.src).filter(Boolean), elements:[...document.querySelectorAll('h1,h2,h3,header,nav,section,footer,button,a,img')].slice(0,350).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e),sel=getComputedStyle(e,'::selection');return {tag:e.tagName,cls:String(e.className).slice(0,180),text:e.innerText?.trim().slice(0,90),rect:[r.x,r.y+scrollY,r.width,r.height],font:s.fontFamily,fontSize:s.fontSize,weight:s.fontWeight,lineHeight:s.lineHeight,letterSpacing:s.letterSpacing,color:s.color,background:s.backgroundColor,position:s.position,overflow:s.overflow,transform:s.transform,transition:s.transition,animation:s.animation,selection:{color:sel.color,background:sel.backgroundColor},dataWId:e.getAttribute('data-w-id'),src:e.currentSrc}})})''')
  samples=[];total=page.evaluate('document.documentElement.scrollHeight-innerHeight')
  for i in range(13):
   y=round(total*i/12);page.evaluate('(y)=>window.scrollTo({top:y,behavior:"instant"})',y);page.wait_for_timeout(400);page.screenshot(path=str(out/f'{name}-scroll-{i:02d}.png'));samples.append(page.evaluate('''() => ({y:scrollY, visible:[...document.querySelectorAll('h1,h2,h3,img,[data-w-id]')].filter(e=>{let r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).slice(0,60).map(e=>({text:e.innerText?.slice(0,60),className:String(e.className),transform:getComputedStyle(e).transform,opacity:getComputedStyle(e).opacity,clipPath:getComputedStyle(e).clipPath}))})'''))
  data['scrollSamples']=samples;page.evaluate('window.scrollTo({top:0,behavior:"instant"})');page.wait_for_timeout(500)
  if name=='desktop':
   for i,el in enumerate(page.locator('a:visible,button:visible').all()[:10]):
    try: el.hover(timeout=1500);page.wait_for_timeout(500);page.screenshot(path=str(out/f'desktop-hover-{i:02d}.png'))
    except Exception: pass
   page.evaluate('''()=>{let e=document.querySelector('h1');if(e){let r=document.createRange();r.selectNodeContents(e);let s=getSelection();s.removeAllRanges();s.addRange(r)}}''');page.screenshot(path=str(out/'desktop-selection.png'))
  (out/f'{name}.json').write_text(json.dumps(data,indent=2));page.close()
 browser.close()
