"""Play every scene to its end as a visitor sees it, and fail on any error. play.py [scene ...]"""
from playwright.sync_api import sync_playwright
import sys
bad=0
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True,args=['--ignore-gpu-blocklist','--enable-gpu'])
    for scene in [a for a in sys.argv[1:] if a[0]!="-"] or ['reactor','strike','twist','collision','well','salvo']:
        p=b.new_page(viewport={'width':1200,'height':675});errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)));p.goto(f'http://127.0.0.1:8788/?scene={scene}&detail={"high" if "--high" in sys.argv else "low"}&pace={"cinematic" if "--high" in sys.argv else "real"}');p.wait_for_function('window.lab')
        try:p.wait_for_function("!lab.state.playing",timeout=100000)
        except Exception:errors.append('did not finish: '+p.text_content('#clock'))
        print(scene,'ended at',p.text_content('#clock'),errors or 'no errors');bad+=len(errors)
        p.evaluate("()=>{const e=document.getElementById('time');e.value=40;e.dispatchEvent(new Event('input'))}");p.wait_for_timeout(1200);tears=p.evaluate("document.getElementById('fine').textContent");a=p.text_content('#clock')
        p.click('#again');p.wait_for_timeout(300);p.evaluate("()=>{const e=document.getElementById('time');e.value=800;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}")
        p.wait_for_timeout(200);p.wait_for_function("document.getElementById('note').hidden",timeout=30000);print('  back to',a,tears.split(',')[-1],'jump to 80 % from the start:',p.text_content('#clock'));p.close()
    b.close()
sys.exit(1 if bad else 0)
