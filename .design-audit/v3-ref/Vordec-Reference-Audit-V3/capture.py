"""Capture actual computed geometry and interaction evidence; run on your own PC."""
import argparse, json, re, time
from pathlib import Path
from urllib.parse import urljoin, urlparse
from playwright.sync_api import sync_playwright

REF='https://www.hotel6000.ch/en'
SIZES=[(1440,900),(1280,800),(768,1024),(390,844)]
GEOMETRY=r'''() => {
 const props=['display','position','overflow','overflowX','overflowY','objectFit','objectPosition','aspectRatio','borderRadius','width','height','maxWidth','minHeight','margin','padding','gap','gridTemplateColumns','gridTemplateRows','alignItems','justifyContent','transform','opacity','clipPath','transitionProperty','transitionDuration','transitionDelay','transitionTimingFunction','animationName','animationDuration','animationTimingFunction','zIndex','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','backgroundColor','color','scrollSnapType','scrollSnapAlign','userSelect'];
 const path=e=>{let a=[];while(e&&e.nodeType===1){const p=e.parentElement;let i=p?[...p.children].indexOf(e)+1:1;a.unshift(e.tagName.toLowerCase()+':nth-child('+i+')');e=p}return a.join(' > ')};
 const box=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {selector:path(e),tag:e.tagName,id:e.id,classes:typeof e.className==='string'?e.className:'',rect:{x:r.x,y:r.y,documentX:r.x+scrollX,documentY:r.y+scrollY,w:r.width,h:r.height},css:Object.fromEntries(props.map(k=>[k,s[k]]))}};
 const assets=[...document.querySelectorAll('img,video, [style*="background-image"]')].map(e=>({...box(e),src:e.currentSrc||e.src||getComputedStyle(e).backgroundImage,alt:e.alt||'',natural:[e.naturalWidth||e.videoWidth||0,e.naturalHeight||e.videoHeight||0],ancestors:(()=>{let p=e.parentElement,a=[];for(let i=0;p&&i<5;i++,p=p.parentElement)a.push(box(p));return a})()}));
 const backgrounds=[...document.querySelectorAll('main *,section,header')].filter(e=>!e.matches('img,video,[style*="background-image"]')&&getComputedStyle(e).backgroundImage.includes('url(')).map(e=>({...box(e),src:getComputedStyle(e).backgroundImage}));
 const headings=[...document.querySelectorAll('h1,h2,h3')].map(e=>({...box(e),text:e.textContent.trim(),parent:e.parentElement?box(e.parentElement):null}));
 const sections=[...document.querySelectorAll('main,section,[role="region"], [data-image-slot]')].map(box);
 return {url:location.href,viewport:[innerWidth,innerHeight],scrollY,documentHeight:document.documentElement.scrollHeight,documentWidth:document.documentElement.scrollWidth,assets,backgrounds,headings,sections,fonts:[...document.fonts].map(f=>({family:f.family,status:f.status,weight:f.weight})),selection:{bg:getComputedStyle(document.body,'::selection').backgroundColor,fg:getComputedStyle(document.body,'::selection').color}};
}'''

def save(path,data): path.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')

def capture(page,folder,*,motion=True):
 folder.mkdir(parents=True,exist_ok=True)
 page.evaluate('document.fonts.ready')
 page.wait_for_timeout(1200)
 # Native scrolling rather than hiding/replacing styles. Capture actual state each step.
 height=page.viewport_size['height']; y=0; index=0; records=[]
 while index<80:
  page.evaluate('(y)=>window.scrollTo({top:y,behavior:"instant"})',y)
  page.wait_for_timeout(500)
  a=page.evaluate(GEOMETRY)
  if motion:
   page.wait_for_timeout(650)
   b=page.evaluate(GEOMETRY)
  else: b=a
  page.screenshot(path=str(folder/f'scroll-{index:02d}.png'))
  save(folder/f'scroll-{index:02d}.json',{'early':a,'settled':b})
  records.append({'index':index,'y':b['scrollY'],'documentHeight':b['documentHeight']})
  bottom=max(0,b['documentHeight']-height)
  if b['scrollY']>=bottom-3: break
  next_y=min(y+round(height*.72),bottom)
  if next_y<=y: break
  y=next_y; index+=1
 save(folder/'scroll-index.json',records)
 page.evaluate('window.scrollTo({top:0,behavior:"instant"})');page.wait_for_timeout(500)
 page.screenshot(path=str(folder/'full-page.png'),full_page=True)
 save(folder/'geometry-top.json',page.evaluate(GEOMETRY))
 # Actual pointer hover, sample computed styles for image/link and ancestors at intervals.
 if page.viewport_size['width']>=1024:
  candidates=page.locator('main a, main button, main img, section a, section button, section img, h1')
  taken=0
  for i in range(min(candidates.count(),250)):
   e=candidates.nth(i)
   if not e.is_visible(): continue
   try:
    e.scroll_into_view_if_needed(timeout=2500);page.wait_for_timeout(300)
    r=e.bounding_box()
    if not r or r['width']<30 or r['height']<15: continue
    page.mouse.move(1,1);page.wait_for_timeout(350)
    read=lambda: e.evaluate('e=>[e,e.parentElement,...e.querySelectorAll("img,svg,span")].slice(0,12).map(n=>({tag:n.tagName,classes:String(n.className),transform:getComputedStyle(n).transform,scale:getComputedStyle(n).scale,opacity:getComputedStyle(n).opacity,color:getComputedStyle(n).color,background:getComputedStyle(n).backgroundColor,clipPath:getComputedStyle(n).clipPath,transition:getComputedStyle(n).transition,rect:n.getBoundingClientRect().toJSON()}))')
    before=read();e.hover(timeout=2000);samples=[]
    start=time.monotonic()
    for delay in [0,100,200,400,800]:
     remaining=delay-(time.monotonic()-start)*1000
     if remaining>0: page.wait_for_timeout(remaining)
     samples.append({'ms':round((time.monotonic()-start)*1000),'state':read()})
    save(folder/f'hover-{taken:02d}.json',{'before':before,'samples':samples,'text':(e.inner_text(timeout=1000) or '')[:100]})
    page.screenshot(path=str(folder/f'hover-{taken:02d}.png'));taken+=1
    if taken>=16: break
   except Exception as ex: print('hover skipped',str(ex)[:120])
 # Native pointer selection on first usable text heading. Record actual selection and screenshot.
 try:
  h=page.locator('h1').first;h.scroll_into_view_if_needed();page.wait_for_timeout(300)
  r=h.bounding_box(); x=r['x']+min(10,r['width']/4); yy=r['y']+min(20,r['height']/2)
  page.mouse.move(x,yy);page.mouse.down();page.mouse.move(min(r['x']+r['width']-5,page.viewport_size['width']-5),yy,steps=18);page.mouse.up()
  save(folder/'selection.json',page.evaluate('()=>({text:getSelection().toString(), styles:[...document.querySelectorAll("h1,h2,p,a")].slice(0,40).map(e=>({tag:e.tagName, text:e.textContent.trim().slice(0,60),bg:getComputedStyle(e,"::selection").backgroundColor,fg:getComputedStyle(e,"::selection").color,userSelect:getComputedStyle(e).userSelect}))})'))
  page.screenshot(path=str(folder/'selection.png'))
 except Exception as ex: save(folder/'selection-error.json',{'error':str(ex)})

def main():
 ap=argparse.ArgumentParser();ap.add_argument('--local',default='http://localhost:3000/services');ap.add_argument('--out',default='audit-capture');ap.add_argument('--reference-only',action='store_true');ap.add_argument('--local-only',action='store_true');ap.add_argument('--headed',action='store_true');ap.add_argument('--quick',action='store_true');ap.add_argument('--browser-path');args=ap.parse_args();out=Path(args.out);out.mkdir(parents=True,exist_ok=True);fail=[]
 with sync_playwright() as p:
  opts={'headless':not args.headed}
  if args.browser_path:opts['executable_path']=args.browser_path
  browser=p.chromium.launch(**opts)
  for w,h in (SIZES[:1] if args.quick else SIZES):
   ctx=browser.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=w<768,is_mobile=w<768)
   page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:errors.append(f'HTTP {r.status} {r.url}') if r.status>=400 else None)
   targets=[]
   if not args.local_only:targets.append(('reference',REF))
   if not args.reference_only:targets.append(('local-listing',args.local))
   for name,url in targets:
    folder=out/f'{w}x{h}'/name;folder.mkdir(parents=True,exist_ok=True);errors.clear()
    try:
     page.goto(url,wait_until='domcontentloaded',timeout=45000)
     capture(page,folder,motion=not args.quick)
     if name=='local-listing':
      links=page.locator('a[href]').evaluate_all('es=>es.map(e=>({href:e.href,text:e.innerText.trim()}))');base=urlparse(args.local);prefix=base.path.rstrip('/')+'/'
      routes=list(dict.fromkeys(l['href'].split('#')[0] for l in links if urlparse(l['href']).netloc==base.netloc and urlparse(l['href']).path.startswith(prefix) and urlparse(l['href']).path.rstrip('/')!=base.path.rstrip('/')))
      save(folder/'detail-routes.json',routes)
      if len(routes)!=4:fail.append({'viewport':w,'error':f'Expected four detail hrefs, found {len(routes)}. Review detail-routes.json; use real listing card selectors.'})
      for j,route in enumerate(routes):
       dest=out/f'{w}x{h}'/f'local-detail-{j+1:02d}';dest.mkdir(parents=True,exist_ok=True);errors.clear()
       try:
        page.goto(args.local,wait_until='domcontentloaded')
        anchors=page.locator('a[href]');matched=False
        for k in range(anchors.count()):
         el=anchors.nth(k)
         if el.evaluate('e=>e.href.split("#")[0]')==route and el.is_visible():el.click(timeout=5000);matched=True;break
        if not matched:raise RuntimeError('No visible card anchor for '+route)
        page.wait_for_url(lambda u:u.rstrip('/')==route.rstrip('/'),timeout=15000);capture(page,dest,motion=not args.quick)
        page.reload(wait_until='domcontentloaded');page.wait_for_timeout(900);save(dest/'after-reload.json',page.evaluate(GEOMETRY))
       except Exception as e:fail.append({'route':route,'viewport':w,'error':str(e)})
       finally:save(dest/'browser-errors.json',errors)
    except Exception as e:fail.append({'url':url,'viewport':w,'error':str(e)})
    finally:save(folder/'browser-errors.json',errors)
   ctx.close()
  browser.close()
 save(out/'failures.json',fail);print(f'Capture saved to {out.resolve()}; {len(fail)} failures. Review screenshots and JSON before implementation.')
 if fail:raise SystemExit(1)
if __name__=='__main__':main()
