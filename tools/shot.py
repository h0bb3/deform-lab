"""Stills at chosen times. python tools/shot.py --scene reactor --tech live --times 0.5,2,6"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import argparse
a=argparse.ArgumentParser()
for k,d in dict(scene='reactor',tech='live',other='',times='0.4,1.5,4,9',size='1440x810',label='',detail='high',url='http://127.0.0.1:8788/',yaw='',pitch='',dist='',target='',set='').items():a.add_argument('--'+k,default=d)
a.add_argument('--plain',action='store_true');a.add_argument('--stress',action='store_true');a.add_argument('--plates',action='store_true');a.add_argument('--cut',default='')
import sys;o=a.parse_args([x for x in sys.argv[1:]]);out=Path('shots');out.mkdir(exist_ok=True)
w,h=map(int,o.size.split('x'))
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True,args=['--ignore-gpu-blocklist','--enable-gpu','--force-color-profile=srgb'])
    p=b.new_page(viewport={'width':w,'height':h},has_touch=w<600,is_mobile=w<600)
    p.on('console',lambda m:print(m.type,m.text[:1500],flush=True) if m.type in('error','warning') else None)
    p.on('pageerror',lambda e:print('ERROR',e,flush=True))
    p.goto(f"{o.url}?test&dpr=1&scene={o.scene}&tech={o.tech}&detail={o.detail}"+(f"&with={o.other}" if o.other else '')+(f"&cut={o.cut}" if o.cut else ''))
    p.wait_for_function("window.lab||!document.querySelector('#note').hidden",timeout=60000)
    if o.plain:p.evaluate("document.body.classList.add('plain');dispatchEvent(new Event('resize'))")
    if o.stress:p.evaluate("lab.state.stress=true")
    if o.plates:p.evaluate("lab.state.plates=true")
    if o.set:p.evaluate("s=>{Object.assign(lab.state,JSON.parse(s));lab.rebuild()}",o.set)
    for k in('yaw','pitch','dist'):
        if getattr(o,k):p.evaluate("([k,v])=>{lab.orbit[k]=v}",[k,float(getattr(o,k))])
    if o.target or o.dist:p.evaluate('lab.orbit.raw=true')
    if o.target:p.evaluate("v=>lab.orbit.target.set(...v)",list(map(float,o.target.split(','))))
    for t in map(float,o.times.split(',')):
        p.evaluate("t=>lab.seek(t)",t)
        f=out/f"{o.label or o.scene+'-'+o.tech}-{t:g}.png";p.screenshot(path=f);print(f,p.evaluate("lab.views.map(v=>[v.run.sim?.tears,v.run.N,v.run.cost.toFixed(1),v.skinCost.toFixed(2)])"),flush=True)
    b.close()
