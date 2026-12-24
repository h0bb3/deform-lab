"""Walk the controls on phone and desktop. ui.py [url] [walk|desk|long|phone|side|again ...]
The parts do not depend on each other: run them side by side to save time."""
from playwright.sync_api import sync_playwright
import sys
args=sys.argv[1:];url=next((a for a in args if '://' in a),'http://127.0.0.1:8788/')
parts=[a for a in args if '://' not in a] or ['walk','desk','long','phone','side','again']
def note(p,n):
    p.on('pageerror',lambda e:print(n,'ERROR',e));p.on('console',lambda m:print(n,m.type,m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text else None)
# Pause in the middle of the damage: every change of comparison must end on that same moment.
now="()=>({t:lab.state.t,runs:lab.views.map(v=>v.run.t),tech:lab.views.map(v=>v.tech),play:lab.state.playing,clock:clock.textContent,bar:document.getElementById('time').value,size:lab.state.size,energy:lab.state.energy})"
ready="()=>lab.goal===null&&document.getElementById('note').hidden&&lab.views.every(v=>!v.run.bake||v.run.ready>=1)"
failed=0
def settle(p):
    p.wait_for_function(ready,timeout=90000);p.wait_for_timeout(400);return p.evaluate(now)
def slide(p,k,v):p.evaluate("([k,v])=>{const e=document.getElementById(k);e.value=v;e.dispatchEvent(new Event('input'))}",[k,v])
def same(name,a,b,tech):
    global failed
    ok=b['tech']==tech and all(abs(v-a['t'])<1e-6 for v in [b['t'],*b['runs']]) and all(a[k]==b[k] for k in('clock','bar','size','energy','play'))
    failed+=not ok;print('  same moment' if ok else '  MOVED',name,b['clock'],b['tech'],'' if ok else (a,b))
def check(name,ok):
    global failed
    failed+=not ok;print('  ok' if ok else '  FAILED',name)
def moment(b,size,length,**phone):
    p=b.new_context(viewport={'width':size[0],'height':size[1]},**phone).new_page();note(p,'compare');p.goto(url+'?scene=reactor&detail=low');p.wait_for_function('window.lab')
    narrow=min(size)<481
    slide(p,'energy',60);p.wait_for_timeout(400);slide(p,'size',length)
    p.wait_for_function('lab.state.t>1.1');p.click('#play');p.wait_for_timeout(300);a=p.evaluate(now);print('paused at',a['clock'],size)
    if narrow:p.click('#more');p.wait_for_timeout(500)
    tick=lambda on:p.locator('#compare').set_checked(on,force=True)
    shot=lambda n:(narrow and p.click('#more'),p.wait_for_timeout(500),p.screenshot(path=f'shots/cmp-{size[0]}-{length}-{n}.png'),narrow and (p.click('#more'),p.wait_for_timeout(500)))
    shot('1-paused')
    p.evaluate("window.first=lab.views[0];window.moved=0;(function look(){if(window.first){if(lab.views[0]!==first||first.run.t!==lab.state.t)moved++;requestAnimationFrame(look);}})()")
    tick(True);same('on',a,settle(p),['live','rigid']);shot('2-rigid')
    p.select_option('#other','baked');same('to baked',a,settle(p),['live','baked']);shot('3-baked')
    p.select_option('#other','rigid');same('to rigid',a,settle(p),['live','rigid'])
    tick(False);same('off',a,settle(p),['live'])
    check('the paused hull stood still all along',p.evaluate('()=>{first=null;return moved}')==0)
    # Faster than it can solve, also in the middle of a bake.
    tick(True)
    for k in('baked','rigid','bent','baked','bent','baked'):p.select_option('#other',k);p.wait_for_timeout(60)
    tick(False);p.wait_for_timeout(30);tick(True);same('quick changes',a,settle(p),['live','baked'])
    # A drag on the timeline that has not arrived yet decides the moment.
    slide(p,'time',700);want=p.evaluate('lab.goal');p.select_option('#other','rigid');c=settle(p)
    check(f"unfinished drag to {want:.2f}: {c['t']:.2f}",abs(c['t']-want)<1e-6 and all(abs(v-want)<1e-6 for v in c['runs']))
    slide(p,'time',300);p.wait_for_timeout(30);want=p.evaluate('lab.goal??lab.state.t');p.select_option('#other','bent');c=settle(p)
    check(f"drag backwards to {want:.2f}",all(abs(v-want)<1e-6 for v in [c['t'],*c['runs']]))
    p.click('#play');p.wait_for_timeout(700);d=p.evaluate(now);check('Play goes on from there',d['play'] and want<d['t']<want+2 and d['runs'][0]==d['runs'][1])
    tick(False);p.wait_for_function(ready,timeout=90000);e=p.evaluate(now);check('changed while playing: keeps time and plays',e['play'] and d['t']<=e['t']<d['t']+3)
    tick(True);p.click('#play');f=settle(p);check('Pause while solving keeps the moment',not f['play'] and f['t']>=e['t'])
    p.click('#again');p.wait_for_timeout(300);g=p.evaluate(now);check('Replay starts over',g['play'] and g['t']<0 and len(g['tech'])==2)
    p.click('#play');slide(p,'time',900);p.wait_for_timeout(60);p.click('#again');p.wait_for_timeout(200);check('Replay during a drag leaves no message',p.evaluate("document.getElementById('note').hidden"))
    p.evaluate("document.querySelector('#scenes button:nth-child(2)').click()");p.wait_for_timeout(200);h=p.evaluate(now);check('new scene starts over',h['play'] and h['t']<0)
    p.close()
def again(b):
    """The same moment is the same wreck, tear for tear, however one gets there."""
    wreck="()=>lab.views.filter(v=>v.tech==='live').map(v=>[v.run.sim.tears,v.run.x.slice(0,v.run.N*3).reduce((a,x)=>a+x*x,0)])[0]"
    def drag(scene,early):
        p=b.new_page(viewport={'width':900,'height':600});note(p,'again');p.goto(url+f'?scene={scene}&detail=low&with=rigid');p.wait_for_function('window.lab');p.click('#play')
        slide(p,'time',900)
        if not early:settle(p)
        p.uncheck('#compare');settle(p);w=p.evaluate(wreck);p.close();return w
    for scene in('strike','collision'):
        l,e=drag(scene,False),drag(scene,True);check(f'{scene}: comparison off after and during a drag {l[0]} {e[0]}',l==e)
    p=b.new_page(viewport={'width':900,'height':600});note(p,'again');p.goto(url+'?scene=strike&tech=bent&detail=low');p.wait_for_function('window.lab');p.click('#play');slide(p,'time',900);settle(p);found=[]
    for size in(50,0,100):
        slide(p,'size',size);p.select_option('#other','live');settle(p);found.append(p.evaluate(wreck));p.uncheck('#compare');settle(p)
    check(f'three hull lengths {[f[0] for f in found]}',found[0]==found[1]==found[2]);p.close()
wide="()=>document.documentElement.scrollWidth-innerWidth"
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True,args=['--ignore-gpu-blocklist','--enable-gpu'])
    if 'walk' in parts:
        p=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True).new_page();note(p,'phone')
        p.goto(url);p.wait_for_function('window.lab');p.wait_for_timeout(2500)
        p.tap('#more');p.wait_for_timeout(500);p.screenshot(path='shots/u1.png')
        p.locator('#compare').check(force=True);p.wait_for_timeout(300);p.tap('#more');p.tap('#scenes button:nth-child(2)');p.wait_for_timeout(5000);p.screenshot(path='shots/u2.png')
        print('phone overflow',p.evaluate(wide),'small targets',p.evaluate("()=>[...document.querySelectorAll('button,select,input')].filter(e=>e.offsetParent).map(e=>[e.id||e.textContent.slice(0,12),e.getBoundingClientRect()]).filter(([,r])=>r.height<32&&r.width>0).map(([n,r])=>n+' '+Math.round(r.width)+'x'+Math.round(r.height))"))
        p.tap('#again');p.wait_for_timeout(300);p.touchscreen.tap(250,205);p.wait_for_timeout(90);p.touchscreen.tap(250,205);p.wait_for_timeout(600);print('source after double tap',p.evaluate('lab.scenarios.strike.source.map(Math.round)'))
        # Status pill on portrait phone must stay above the open sheet and let taps pass through.
        p.goto(url+'?scene=reactor&tech=bent&detail=medium');p.wait_for_function('window.lab')
        p.click('#play');slide(p,'time',800);settle(p)
        p.tap('#more');p.wait_for_timeout(400);p.evaluate("document.getElementById('panel').scrollTop=137")
        p.select_option('#other','live');p.wait_for_function("!document.getElementById('note').hidden",timeout=15000)
        pill=p.evaluate("(()=>{const n=note.getBoundingClientRect(),pn=panel.getBoundingClientRect(),o=other.getBoundingClientRect();return {above:n.bottom<=pn.top+1,pe:getComputedStyle(note).pointerEvents,hit:document.elementFromPoint(o.left+o.width/2,o.top+o.height/2)?.id}})()")
        check(f"phone status pill over hull, not sheet {pill}",pill['above'] and pill['pe']=='none' and pill['hit']=='other')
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
        # Replay and scene switch with Baked must reset clock and slider while baking.
        p.click('#again');p.wait_for_timeout(60)
        r0=p.evaluate("({clock:clock.textContent,bar:document.getElementById('time').value,note:note.textContent,hidden:note.hidden})")
        check(f"Baked replay resets clock during bake {r0}",r0['bar']=='0' and r0['clock'].startswith('−'))
        p.click('#scenes button:nth-child(1)');p.wait_for_timeout(60)
        r1=p.evaluate("({clock:clock.textContent,bar:document.getElementById('time').value,note:note.textContent,hidden:note.hidden})")
        check(f"Baked scene switch resets clock during bake {r1}",r1['bar']=='0' and r1['clock'].startswith('−'))
        print('desk overflow',p.evaluate(wide));p.close()
    touch=dict(device_scale_factor=2,has_touch=True,is_mobile=True)
    if 'desk' in parts:moment(b,(1440,900),50)
    if 'long' in parts:moment(b,(1440,900),85)
    if 'phone' in parts:moment(b,(390,844),20,**touch)
    if 'side' in parts:moment(b,(844,390),50,**touch)
    if 'again' in parts:again(b)
    b.close()
print(failed,'failed');sys.exit(1 if failed else 0)
