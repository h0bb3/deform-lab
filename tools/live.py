"""Run the page as a visitor does and report fps and cost. live.py [w h] [--cpu N] [--query q]"""
from playwright.sync_api import sync_playwright
import argparse,json
a=argparse.ArgumentParser();a.add_argument('--size',default='1440x810');a.add_argument('--cpu',type=float,default=1);a.add_argument('--query',default='');a.add_argument('--secs',type=float,default=9);a.add_argument('--dpr',type=float,default=1);a.add_argument('--label',default='live');a.add_argument('--url',default='http://127.0.0.1:8788/');a.add_argument('--measure',action='store_true')
o=a.parse_args();w,h=map(int,o.size.split('x'))
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True,args=['--ignore-gpu-blocklist','--enable-gpu'])
    c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=o.dpr,has_touch=w<900,is_mobile=w<900);p=c.new_page()
    p.on('console',lambda m:print(m.type,m.text[:900]) if m.type in('error','warning') else None);p.on('pageerror',lambda e:print('ERROR',e))
    if o.cpu>1:c.new_cdp_session(p).send('Emulation.setCPUThrottlingRate',{'rate':o.cpu})
    p.goto(o.url+'?'+o.query);p.wait_for_function('window.lab')
    if o.measure:
        p.click('#measure');p.wait_for_function("!document.querySelector('#measure').disabled",timeout=150000)
    else:p.wait_for_timeout(o.secs*1000)
    print(o.label,p.evaluate("""()=>{const m=l=>l&&l.length?+[...l].sort((a,b)=>a-b)[l.length>>1].toFixed(2):null,q=l=>l&&l.length?+[...l].sort((a,b)=>a-b)[l.length*.95|0].toFixed(2):null;const gl=lab.stage.gl;
      return JSON.stringify({gpu:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),tier:lab.tier(),t:+lab.state.t.toFixed(2),fps:document.querySelector('#fps').textContent,fine:document.querySelector('#fine').textContent,costs:Object.fromEntries(Object.entries(lab.costs).map(([k,c])=>[k,Object.fromEntries(Object.entries(c).map(([n,l])=>[n,[m(l),q(l)]]))]))})}"""))
    p.screenshot(path=f'shots/{o.label}.png');b.close()
