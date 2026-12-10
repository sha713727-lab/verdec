"""Run from any directory: python tools/serve.py --port 3000. No SPA fallback."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import argparse, urllib.parse
ROOT=Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT/'preview'),**kwargs)
    def translate_path(self,path):
        decoded=urllib.parse.unquote(urllib.parse.urlsplit(path).path)
        if decoded.startswith('/vordec-services/'):
            rel=decoded.lstrip('/'); target=(ROOT/'public'/rel).resolve()
            if target.is_relative_to(ROOT/'public'):return str(target)
        return super().translate_path(path)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--port',type=int,default=3000);a=p.parse_args();print(f'Preview: http://localhost:{a.port}/services/',flush=True);ThreadingHTTPServer(('127.0.0.1',a.port),Handler).serve_forever()
