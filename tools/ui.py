"""Walk the controls on phone and desktop. ui.py [url]"""
from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8788/'
def note(p,n):
    p.on('pageerror',lambda e:print(n,'ERROR',e));p.on('console',lambda m:print(n,m.type,m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text else None)
wide="()=>document.documentElement.scrollWidth-innerWidth"
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True,args=['--ignore-gpu-blocklist','--enable-gpu'])
    p=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True).new_page();note(p,'phone')
    p.goto(url);p.wait_for_function('window.lab');p.wait_for_timeout(2500)
    p.tap('#more');p.wait_for_timeout(500);p.screenshot(path='shots/u1.png')
    p.locator('#compare').check(force=True);p.wait_for_timeout(300);p.tap('#more');p.tap('#scenes button:nth-child(2)');p.wait_for_timeout(5000);p.screenshot(path='shots/u2.png')
    print('phone overflow',p.evaluate(wide),'small targets',p.evaluate("()=>[...document.querySelectorAll('button,select,input')].filter(e=>e.offsetParent).map(e=>[e.id||e.textContent.slice(0,12),e.getBoundingClientRect()]).filter(([,r])=>r.height<32&&r.width>0).map(([n,r])=>n+' '+Math.round(r.width)+'x'+Math.round(r.height))"))
    p.tap('#again');p.wait_for_timeout(300);p.touchscreen.tap(250,205);p.wait_for_timeout(90);p.touchscreen.tap(250,205);p.wait_for_timeout(600);print('source after double tap',p.evaluate('lab.scenarios.strike.source.map(Math.round)'))
    p.set_viewport_size({'width':844,'height':390});p.wait_for_timeout(1500);p.screenshot(path='shots/u3.png')
    p.close()
    p=b.new_page(viewport={'width':1440,'height':810});note(p,'desk');p.goto(url+'?scene=strike');p.wait_for_function('window.lab')
    p.check('#stress');p.wait_for_timeout(4500);p.screenshot(path='shots/u4.png')
    p.uncheck('#stress')
    for k,v in (('strength',20),('energy',70),('size',90),('ductility',20),('speed',80)):
        p.evaluate("([k,v])=>{const e=document.getElementById(k);e.value=v;e.dispatchEvent(new Event('input'))}",[k,v])
    p.wait_for_timeout(5000);p.screenshot(path='shots/u5.png')
    p.evaluate("()=>{const e=document.getElementById('time');e.value=150;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}");p.wait_for_timeout(600);print('scrubbed to',p.text_content('#clock'))
    p.click('#pace button[data-pace=real]');p.click('#play');p.wait_for_timeout(1500);print('real time',p.text_content('#clock'),p.text_content('#fps'))
    p.click('#scenes button:nth-child(4)');p.click('#techniques button:nth-child(3)');p.wait_for_timeout(1000);print('note',p.evaluate("()=>[note.hidden,note.textContent]"));p.wait_for_function('note.hidden',timeout=60000);p.wait_for_timeout(5000);p.screenshot(path='shots/u6.png')
    print('desk overflow',p.evaluate(wide));b.close()
