import json, math, random
from collections import Counter
feed=json.load(open('/home/claude/colaeb-world-economies/investors/investors-feed-enriched.json'))
L=feed if isinstance(feed,list) else feed['investors']
# map box (right side)
mx0,mx1,my0,my1=590,1175,120,500
def P(lat,lon):
    return mx0+(lon+130)/(160+130)*(mx1-mx0), my0+(72-lat)/(72+48)*(my1-my0)
c=Counter((round(o['la'],0),round(o['lo'],0)) for o in L if o.get('la') is not None)
dots=[]
for (a,b),n in c.items():
    if not(-48<a<72 and -130<b<160): continue
    x,y=P(a,b); r=1.8+min(6,1.0*math.sqrt(n))
    col='#F37A23' if n>=3 else '#1B6E3F'
    op=0.9 if n>=3 else 0.55
    dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{col}" fill-opacity="{op}"/>')
# faint dotted land grid backdrop
grid=[]
for lat in range(-45,72,4):
    for lon in range(-128,160,4):
        x,y=P(lat,lon); grid.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="0.9" fill="#C9D3CC"/>')
hub=P(39.96,-83.0)  # Columbus
targets=[(37.77,-122.42),(40.71,-74.0),(51.5,-0.12),(6.52,3.38),(1.35,103.8),(-23.55,-46.6),(25.77,-80.19),(52.52,13.4)]
arcs=[]
for la,lo in targets:
    x,y=P(la,lo); hx,hy=hub
    mx,my=(x+hx)/2,(y+hy)/2-abs(x-hx)*0.28-20
    arcs.append(f'<path d="M{hx:.0f},{hy:.0f} Q{mx:.0f},{my:.0f} {x:.0f},{y:.0f}" fill="none" stroke="#0B1220" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="4 5"/>')
    arcs.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="5" fill="#FFF" stroke="#0B1220" stroke-width="2"/>')
hx,hy=hub
def card(la,lo,tag,city,dx,dy,rot):
    x,y=P(la,lo); return f'<div class="card" style="left:{x+dx:.0f}px;top:{y+dy:.0f}px;transform:rotate({rot}deg)"><small>{tag}</small><strong>{city}</strong></div>'
cards=card(37.77,-122.42,'PRE-SEED · AI','San Francisco',-20,-92,-3)+card(51.5,-0.12,'SEED · FINTECH','London',-60,-96,2)+card(1.35,103.8,'SERIES A · HEALTH','Singapore',-120,22,-2)
svg=f'''<svg width="1200" height="630" viewBox="0 0 1200 630" style="position:absolute;inset:0">{''.join(grid)}{''.join(dots)}{''.join(arcs)}
<circle cx="{hx:.0f}" cy="{hy:.0f}" r="16" fill="#2ECC71" fill-opacity=".25"/><circle cx="{hx:.0f}" cy="{hy:.0f}" r="7" fill="#1B6E3F" stroke="#fff" stroke-width="2.5"/></svg>'''
F='node_modules/@fontsource'
html=f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:NR;src:url({F}/newsreader/files/newsreader-latin-600-normal.woff2);font-weight:600}}
@font-face{{font-family:NR;src:url({F}/newsreader/files/newsreader-latin-500-italic.woff2);font-weight:500;font-style:italic}}
@font-face{{font-family:JB;src:url({F}/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2)}}
@font-face{{font-family:SS;src:url({F}/source-sans-3/files/source-sans-3-latin-400-normal.woff2)}}
@font-face{{font-family:SS;src:url({F}/source-sans-3/files/source-sans-3-latin-700-normal.woff2);font-weight:700}}
body{{margin:0}}
.c{{position:relative;width:1200px;height:630px;overflow:hidden;background:#FAF7F0;font-family:SS;color:#0B1220}}
.blob{{position:absolute;border-radius:50%;filter:blur(60px)}}
.l{{position:absolute;left:64px;top:58px;width:500px}}
.kick{{font:600 15px JB;letter-spacing:3px;color:#1B6E3F;text-transform:uppercase;display:flex;align-items:center;gap:10px}}
.kick i{{width:10px;height:10px;border-radius:50%;background:#2ECC71;box-shadow:0 0 0 5px rgba(46,204,113,.2)}}
h1{{font:600 64px/1.0 NR;letter-spacing:-1.5px;margin:22px 0 0}}
h1 em{{font-style:italic;font-weight:500;color:#F37A23}}
.sub{{font-size:23px;line-height:1.35;color:#3A4556;margin-top:18px;width:460px}}
.stats{{display:flex;gap:12px;margin-top:28px}}
.st{{background:#fff;border:1.5px solid #E2E6E0;border-radius:16px;padding:14px 18px;box-shadow:0 10px 24px rgba(11,18,32,.07)}}
.st b{{display:block;font:600 36px/1 NR}}.st span{{display:block;font:600 11.5px JB;letter-spacing:1.6px;color:#5A6575;margin-top:7px}}
.url{{position:absolute;left:64px;bottom:44px;font:600 17px JB;background:#0B1220;color:#fff;padding:12px 18px;border-radius:999px;display:flex;gap:0;align-items:center}}
.url b{{color:#2ECC71}}
.card{{position:absolute;background:#fff;border-radius:14px;padding:11px 15px;box-shadow:0 14px 34px rgba(11,18,32,.14);border:1px solid #EAEDE8;font-size:15px}}
.card small{{display:block;font:600 10.5px JB;letter-spacing:1.5px;color:#F37A23;margin-bottom:3px}}
.card strong{{font-weight:700}}
.match{{position:absolute;right:46px;bottom:40px;background:#2ECC71;color:#0B1220;border-radius:16px;padding:14px 18px;font-weight:700;font-size:18px;box-shadow:0 14px 30px rgba(46,204,113,.35);transform:rotate(-2deg)}}
.match span{{display:block;font:600 11px JB;letter-spacing:1.5px;opacity:.8;margin-bottom:2px}}
</style></head><body><div class="c">
<div class="blob" style="width:420px;height:420px;background:#CDEFD9;right:120px;top:-120px;opacity:.7"></div>
<div class="blob" style="width:380px;height:380px;background:#FFE0C7;right:-80px;bottom:-140px;opacity:.8"></div>
{svg}
{cards}
<div class="l">
<div class="kick"><i></i>Colaeb · Founder resources</div>
<h1>Find the investors <em>built for</em> your startup.</h1>
<div class="sub">A free, searchable map of VCs, angels and accelerators.</div>
<div class="stats"><div class="st"><b>15,000+</b><span>INVESTORS</span></div><div class="st"><b>140+</b><span>COUNTRIES</span></div><div class="st"><b>Free</b><span>TO SEARCH</span></div></div>
</div>
<div class="url">colaeb.com<b>/investors</b></div>
<div class="match"><span>INVESTOR MATCH</span>Get your best fits, free →</div>
</div></body></html>'''
open('og.html','w').write(html)
