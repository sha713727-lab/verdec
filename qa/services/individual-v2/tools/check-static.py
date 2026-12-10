from pathlib import Path
from html.parser import HTMLParser
import json,hashlib,struct
ROOT=Path(__file__).resolve().parents[1]
ROUTES=json.loads((ROOT/'integration/route-map.json').read_text()); M=json.loads((ROOT/'integration/image-manifest.json').read_text())
class Scan(HTMLParser):
 def __init__(self):super().__init__();self.images=[];self.links=[];self.markers=[]
 def handle_starttag(self,tag,attrs):
  d=dict(attrs)
  if tag=='img':self.images.append(d)
  if tag=='a':self.links.append(d.get('href',''))
  if tag=='main':self.markers.append(d.get('data-service'))
def scan(path):
 s=Scan();s.feed(path.read_text());return s
assert len({x['sha256'] for x in M})==len(M),'duplicate photos'
for item in M:
 p=ROOT/'public'/item['src'].lstrip('/');assert p.is_file(),p;assert hashlib.sha256(p.read_bytes()).hexdigest()==item['sha256'];assert p.read_bytes()[:4]==b'RIFF'
 try:
  from PIL import Image
  with Image.open(p) as im:assert im.size==(item['width'],item['height']);im.verify()
 except ImportError:pass
for slug,r in ROUTES.items():
 s=scan(ROOT/'preview'/r['canonicalPath'].lstrip('/')/'index.html');assert s.markers==[slug];expected=[x['src'] for x in r['assets'].values()];assert sorted(i['src'] for i in s.images)==sorted(expected);assert len(set(i['src'] for i in s.images))==len(s.images);assert all(i['src'].startswith('/vordec-services/'+slug+'/') for i in s.images);assert all('/services/'+k+'/' in s.links for k in ROUTES if k!=slug)
 for i in s.images:
  x=next(a for a in M if a['src']==i['src']);assert (int(i['width']),int(i['height']))==(x['width'],x['height']) and i['alt']
 print('PASS',slug,len(s.images),'unique bound images')
s=scan(ROOT/'preview/services/index.html');assert all('/services/'+k+'/' in s.links for k in ROUTES);assert sorted(i['src'] for i in s.images)==sorted(r['assets']['hero']['src'] for r in ROUTES.values());print('PASS listing: four correct hero links and assets; manifest',len(M),'distinct files')
