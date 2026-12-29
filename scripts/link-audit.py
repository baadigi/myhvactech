# usage: python3 scripts/link-audit.py <live site> [other base, e.g. a staged build]
# Counts links into every guide, service, industry and blog page, and lists broken or redirected links.
# "sentence-in" = links inside running text (what we aim for: 3 or more). Read-only, about a minute.
import re,sys,json,urllib.request,concurrent.futures as cf,collections
from html.parser import HTMLParser
L=sys.argv[1].rstrip('/'); B=(sys.argv[2] if len(sys.argv)>2 else L).rstrip('/')
class NR(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a): return None
op=urllib.request.build_opener(NR)
def get(u,o=None):
    e=None
    for _ in range(3):
        try:
            r=(o or urllib.request).open(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=60) if o else urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=60)
            return r.status,r.read().decode('utf8','replace')
        except urllib.error.HTTPError as x: return x.code,x.headers.get('location','')
        except Exception as x: e=x
    return 0,str(e)
V={'br','img','input','meta','link','hr','source','path','circle','rect','line','polyline','polygon','col','wbr'}
class P(HTMLParser):
    def __init__(s): super().__init__(); s.main=0; s.blk=[]; s.a=None; s.out=[]; s.skip=0
    def handle_starttag(s,t,at):
        d=dict(at)
        if t=='main': s.main+=1
        if t in('script','style'): s.skip+=1
        if t in('p','li','td'): s.blk.append([t,'',[]])
        if t=='a' and s.main: s.a=[d.get('href') or '','']
    def handle_data(s,x):
        if s.skip: return
        if s.a: s.a[1]+=x
        if s.blk: s.blk[-1][1]+=x
    def handle_endtag(s,t):
        if t=='main': s.main-=1
        if t in('script','style'): s.skip-=1
        if t=='a' and s.a:
            s.out.append((s.a[0],s.a[1].strip(),s.blk[-1] if s.blk else None)); s.a=None
        if t in('p','li','td') and s.blk: s.blk.pop()
def norm(h):
    h=h.replace(L,'').split('#')[0].split('?')[0]
    return (h.rstrip('/') or '/') if h.startswith('/') and not h.startswith('//') else None
pages=[]
_,sm=get(L+'/sitemap.xml'); subs=re.findall(r'<sitemap>\s*<loc>(.*?)</loc>',sm)
for s in subs or [L+'/sitemap.xml']:
    if 'contractors' in s: continue
    for u in re.findall(r'<loc>(.*?)</loc>',get(s)[1]): pages.append(norm(u) or '/')
pages=[p for p in dict.fromkeys(pages) if not re.match(r'^/(providers|contractors)/.',p)]
K=re.compile(r'^/(guides|services|industries|blog|resources|best|compare)/.')
core=[p for p in pages if K.match(p)]
rest=[p for p in pages if not K.match(p)]
cities=[p for p in rest if p.count('/')>=2]; rest=[p for p in rest if p.count('/')<2]
import random; random.seed(1); samp=random.sample(cities,min(120,len(cities)))
IN=collections.defaultdict(set); CT=collections.defaultdict(set); OUT={}; tgt=collections.defaultdict(set); fail=[]
def run(p):
    c,h=get(B+p); q=P()
    if c==200: q.feed(h)
    return p,c,q.out
with cf.ThreadPoolExecutor(16) as ex:
    for p,c,o in ex.map(run,core+rest+samp):
        if c!=200: fail.append((p,c)); continue
        ctx=set()
        for h,t,b in o:
            n=norm(h)
            if not n: continue
            tgt[n].add(p)
            if n==p: continue
            IN[n].add(p)
            if b and len(b[1].strip())>len(t)+25: CT[n].add(p); ctx.add(n)
        OUT[p]=ctx
def st(n): return n,*get(B+n,op)
chk=[n for n in tgt if not re.match(r'^/(providers|contractors)/.',n) and n not in OUT]
bad=[]
with cf.ThreadPoolExecutor(16) as ex:
    for n,c,l in ex.map(st,chk):
        if c!=200: bad.append((c,n,l[:80] if c in(301,302,307,308) else '',len(tgt[n]),sorted(tgt[n])[:3]))
print(L,'sitemap',len(pages),'core',len(core),'crawled',len(OUT),'failed',fail[:5])
print('BROKEN/REDIRECTED',len(bad)); [print('  ',*b) for b in bad[:40]]
print('sentence-in | all-in | sentence-out | page')
for p in sorted(core,key=lambda p:(len(CT[p]),len(IN[p]))): print(f"{len(CT[p]):4} {len(IN[p]):5} {len(OUT.get(p,[])):5}  {p}")
