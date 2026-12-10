from pathlib import Path
import argparse,json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1];R=json.loads((ROOT/'integration/route-map.json').read_text())
p=argparse.ArgumentParser();p.add_argument('--base',default='http://localhost:3000');args=p.parse_args();base=args.base.rstrip('/')
with sync_playwright() as w:
 b=w.chromium.launch();
 for width,height in [(1440,900),(1280,800),(768,1024),(390,844),(360,800)]:
  page=b.new_page(viewport={'width':width,'height':height},reduced_motion='reduce');errors=[];page.on('pageerror',lambda err:errors.append(str(err)));page.on('response',lambda res:errors.append(f'{res.status} {res.url}') if res.status>=400 else None)
  for slug,record in R.items():
   page.goto(base+'/services/');page.locator(f'[data-service-link="{slug}"]').click();page.wait_for_url('**/services/'+slug+'/');
   def check(key):
    assert page.locator('main').get_attribute('data-service')==key
    imgs=page.locator('main img');assert imgs.count()==len(R[key]['assets']);
    for im in imgs.all():
     im.scroll_into_view_if_needed();im.evaluate('(im)=>im.decode()');assert im.evaluate('(im)=>im.naturalWidth>0');assert im.get_attribute('src').startswith('/vordec-services/'+key+'/')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   check(slug);page.reload();check(slug);other=next(k for k in R if k!=slug);page.locator(f'.vd-discover a[href="/services/{other}/"]').click();check(other);page.go_back();check(slug)
   assert page.locator('h1').evaluate('(el)=>{let r=document.createRange();r.selectNodeContents(el);let s=getSelection();s.removeAllRanges();s.addRange(r);let ok=s.toString().length>0;s.removeAllRanges();return ok}');assert not errors,errors
  page.close();print('PASS',width,height)
 page=b.new_page();assert page.goto(base+'/services/unknown-service/').status==404;page.close();b.close()
