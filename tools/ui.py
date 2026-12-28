"""Walk the controls on phone and desktop. ui.py [url] [walk|desk|long|phone|side|again|share|tear|step|hull|idle|panel|png|cam|orbit|plates|wipe|swap|damage|cutaway|materials|loop|inspect|compare-plate|peak|peak-phone|peak-side|well|salvo|bay|bay-phone|bay-side ...]
The parts do not depend on each other: run them side by side to save time."""
from playwright.sync_api import sync_playwright
import os, struct, sys, zlib
args=sys.argv[1:];url=next((a for a in args if '://' in a),'http://127.0.0.1:8788/')
parts=[a for a in args if '://' not in a] or ['walk','desk','long','phone','side','again','share','tear','step','hull','idle','panel','png','cam','orbit','plates','wipe','swap','damage','cutaway','materials','loop','inspect','compare-plate','peak','peak-phone','peak-side','well','salvo','bay','bay-phone','bay-side']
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
def share(b):
    """Copy a link to a paused comparison and reopen the exact same moment and setup."""
    snap="()=>({scene:lab.state.scene,tech:lab.views.map(v=>v.tech),compare:lab.state.compare,t:lab.state.t,runs:lab.views.map(v=>v.run.t),play:lab.state.playing,clock:clock.textContent,bar:document.getElementById('time').value,size:lab.state.size,strength:lab.state.strength,ductility:lab.state.ductility,energy:lab.state.energy,speed:lab.state.speed,pace:lab.state.pace,stress:lab.state.stress,quality:lab.state.quality,vals:['size','strength','ductility','energy','speed'].map(k=>+document.getElementById(k).value),url:location.href})"
    ctx=b.new_context(viewport={'width':1440,'height':810},permissions=['clipboard-read','clipboard-write'])
    p=ctx.new_page();note(p,'share');p.goto(url+'?detail=low');p.wait_for_function('window.lab')
    p.click('#scenes button[data-scene=collision]')
    for k,v in (('size',70),('strength',35),('ductility',65),('energy',60),('speed',75)):slide(p,k,v)
    p.wait_for_timeout(300);p.check('#stress');p.click('#pace button[data-pace=real]')
    p.click('#play');slide(p,'time',220);want=p.evaluate('lab.goal')
    p.locator('#compare').set_checked(True);p.select_option('#other','bent')
    # Copy while still solving: must capture goal, not an intermediate time.
    p.click('#share');p.wait_for_timeout(120)
    clip=p.evaluate('navigator.clipboard.readText()')
    check('share button confirms copy and updates aria-label',p.text_content('#share')=='Copied' and p.get_attribute('#share','aria-label')=='Link copied' and p.text_content('#announced')=='Link copied')
    check('copied link carries goal while solving',f't={round(want,3):g}' in clip and 'scene=collision' in clip and 'with=bent' in clip)
    settle(p);a=p.evaluate(snap)
    check('address bar reflects paused comparison',f't={round(a["t"],3):g}' in a['url'] and 'with=bent' in a['url'])
    # Ctrl+R / Meta+R must not trigger restart() or wipe t= before reload.
    p.evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'r',ctrlKey:true,bubbles:true}));window.dispatchEvent(new KeyboardEvent('keydown',{key:'r',metaKey:true,bubbles:true}))")
    p.wait_for_timeout(100)
    check('Ctrl+R and Cmd+R keep paused moment and t in URL',not p.evaluate('lab.state.playing') and f't={round(a["t"],3):g}' in p.evaluate('location.search'))
    # Reopen in a fresh page: must land paused on the same moment with both techniques and all sliders.
    p2=ctx.new_page();note(p2,'reopen');p2.goto(clip);p2.wait_for_function('window.lab')
    settle(p2);c=p2.evaluate(snap)
    same_setup=all(a[k]==c[k] for k in('scene','tech','compare','play','clock','bar','size','strength','ductility','energy','speed','pace','stress','quality','vals'))
    same_t=all(abs(v-round(want,3))<1e-6 for v in [c['t'],*c['runs']])
    check(f'reopened link matches paused comparison ({c["clock"]} {c["tech"]})',same_setup and same_t and not c['play'])
    # Replay drops t= from the address bar and resumes playing.
    p2.click('#again');p2.wait_for_timeout(250)
    check('replay clears t from address bar','t=' not in p2.evaluate('location.search') and p2.evaluate('lab.state.playing'))
    # Baked + live paused link must finish baking and land on goal.
    p3=ctx.new_page();note(p3,'baked-link');p3.goto(url+'?scene=reactor&tech=baked&with=live&detail=low&t=1.2');p3.wait_for_function('window.lab')
    settle(p3);d=p3.evaluate(snap)
    check(f'baked+live link lands paused at 1.2 ({d["runs"]})',not d['play'] and d['tech']==['baked','live'] and all(abs(v-1.2)<1e-6 for v in [d['t'],*d['runs']]))
    # Duplicate with= and bogus t= degrade cleanly.
    p4=ctx.new_page();note(p4,'bad-link');p4.goto(url+'?tech=bent&with=bent&t=nope&detail=low');p4.wait_for_function('window.lab');p4.wait_for_timeout(200)
    check('duplicate with= and invalid t= degrade cleanly',p4.evaluate('lab.views.map(v=>v.tech)')==['bent','rigid'] and p4.evaluate('lab.state.playing'))
    ctx.close()
    # Phone 390 and 360: reopened link fits cleanly in 2 footer rows with zero overflow.
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,permissions=['clipboard-read','clipboard-write'])
    pp=pctx.new_page();note(pp,'phone-share');pp.goto(clip);pp.wait_for_function('window.lab');settle(pp)
    rows=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    check('phone 390 link label and no overflow',pp.text_content('#share')=='Link' and pp.evaluate(wide)==0 and rows(pp)==2)
    pp.tap('#share');pp.wait_for_timeout(120)
    check('phone 390 tap copies link without wrapping',pp.text_content('#share')=='Copied' and 'scene=collision' in pp.evaluate('navigator.clipboard.readText()') and rows(pp)==2)
    pp.set_viewport_size({'width':360,'height':740});pp.wait_for_timeout(200)
    check('phone 360 stays in 2 footer rows with no overflow',pp.evaluate(wide)==0 and rows(pp)==2)
    pp.set_viewport_size({'width':667,'height':375});pp.wait_for_timeout(200)
    single_line=pp.evaluate('[...document.querySelectorAll("footer button")].filter(e=>e.offsetParent).every(e=>e.getBoundingClientRect().height<=48)')
    check('landscape phone 667x375 keeps Real time on one line with no overflow',pp.evaluate(wide)==0 and rows(pp)==1 and single_line)
    pctx.close()
def tear(b):
    """Jump to the first tear in Slow collision, follow hull strength and length, keep timeline steady on drag, and check mobile layouts."""
    ctx=b.new_context(viewport={'width':1440,'height':810},permissions=['clipboard-read','clipboard-write'])
    p=ctx.new_page();note(p,'tear');p.goto(url+'?scene=collision&tech=live&with=bent&t=2.5&detail=low');p.wait_for_function('window.lab')
    settle(p)
    before=p.evaluate("({at:lab.firstTear(),btn:firstTear.hidden,mark:tearMark.hidden,cur:firstTear.getAttribute('aria-current'),text:firstTear.textContent,tears:lab.views[0].run.tears})")
    check('first tear control and mark appear after collision tears',before['at'] is not None and not before['btn'] and not before['mark'] and before['cur'] is None and before['tears']>10)
    p.click('#firstTear');a=settle(p)
    after=p.evaluate("({cur:firstTear.getAttribute('aria-current'),tears:lab.views[0].run.tears,url:location.href,fine:fine.textContent})")
    check(f'jump pauses both techniques at first tear ({a["clock"]}, {after["tears"]} tears)',not a['play'] and a['tech']==['live','bent'] and all(abs(v-before['at'])<1e-6 for v in [a['t'],*a['runs']]) and after['cur']=='time' and 0<after['tears']<before['tears'] and f't={round(before["at"],3):g}' in after['url'])
    # Reopening a copied link at the first tear lands on the exact same tick with the same tear count.
    p.click('#share');p.wait_for_timeout(100);clip=p.evaluate('navigator.clipboard.readText()')
    p2=ctx.new_page();note(p2,'tear-link');p2.goto(clip);p2.wait_for_function('window.lab');b2=settle(p2)
    check('copied first-tear link reopens paused at first tear with same tear count',not b2['play'] and all(abs(v-before['at'])<1e-6 for v in [b2['t'],*b2['runs']]) and p2.evaluate("lab.firstTear()===lab.state.t&&firstTear.getAttribute('aria-current')==='time'&&lab.views[0].run.tears") == after['tears'])
    p2.close()
    # Playing from the start (live frame-rate steps), pressing T, and opening the link must land on the exact same tear.
    for qs in ('scene=collision&tech=live&with=bent&detail=low','scene=collision&tech=live&with=bent&detail=low&strength=25'):
        p3=ctx.new_page();note(p3,'play-tear');p3.goto(url+'?'+qs);p3.wait_for_function('window.lab')
        p3.wait_for_function('lab.firstTear()!==null&&lab.state.t>lab.firstTear()+0.2',timeout=30000)
        p3.keyboard.press('t');settle(p3)
        played=p3.evaluate("({at:lab.firstTear(),t:lab.state.t,tears:lab.views[0].run.tears,link:lab.link(true)})")
        p4=ctx.new_page();note(p4,'reopen-played');p4.goto(played['link']);p4.wait_for_function('window.lab');settle(p4)
        reopened=p4.evaluate("({at:lab.firstTear(),t:lab.state.t,tears:lab.views[0].run.tears,cur:firstTear.getAttribute('aria-current')})")
        check(f'played->T->link matches exact first tear ({qs}, {played["at"]} vs {reopened["at"]})',played['at']==reopened['at'] and abs(reopened['t']-played['at'])<1e-6 and reopened['tears']==played['tears']>0 and reopened['cur']=='time')
        p4.close();p3.close()
    # Dragging the timeline past the first tear must not shrink the track under the pointer.
    pd=ctx.new_page();note(pd,'drag-desk');pd.goto(url+'?scene=collision&tech=live&with=bent&detail=low&t=0');pd.wait_for_function('window.lab');settle(pd)
    box=pd.locator('#timeline').bounding_box()
    pd.mouse.move(box['x']+box['width']*0.07,box['y']+box['height']/2);pd.mouse.down()
    pd.mouse.move(box['x']+box['width']*0.16,box['y']+box['height']/2,steps=10)
    pd.wait_for_function('lab.firstTear()!==null&&lab.goal===null',timeout=30000)
    during=pd.evaluate("({w:timeline.getBoundingClientRect().width,btn:firstTear.hidden,mark:tearMark.hidden})")
    pd.mouse.up();pd.wait_for_timeout(100)
    released=pd.evaluate("({btn:firstTear.hidden,mark:tearMark.hidden})")
    check(f'desktop drag keeps timeline width steady until release ({box["width"]:.0f} vs {during["w"]:.0f})',abs(during['w']-box['width'])<0.5 and during['btn'] and not during['mark'] and not released['btn'])
    pd.close()
    # Length slider scales the displayed time on the button to match the clock.
    slide(p,'size',75);p.wait_for_timeout(120)
    scaled=p.evaluate("({clock:clock.textContent,text:firstTear.textContent})")
    check(f'length scales first-tear time ({scaled})',scaled['clock'] in scaled['text'] and scaled['clock']!=a['clock'])
    slide(p,'size',50);p.wait_for_timeout(100)
    # Changing strength resets the hull and follows the new hull's own first tear.
    slide(p,'strength',100);p.wait_for_timeout(260)
    check('strength change clears old first tear on rebuild',p.evaluate("firstTear.hidden&&tearMark.hidden"))
    p.wait_for_function("lab.firstTear()!==null&&lab.state.t>lab.firstTear()+0.3",timeout=30000)
    strong_at=p.evaluate("lab.firstTear()")
    p.click('#firstTear');s=settle(p)
    check(f'stronger hull jumps to its own first tear ({strong_at:.3f} vs {before["at"]:.3f})',strong_at!=before['at'] and not s['play'] and all(abs(v-strong_at)<1e-6 for v in [s['t'],*s['runs']]))
    # Switching to Rigid + Bent hides the first-tear control.
    p.click('#techniques button[data-tech=rigid]');p.wait_for_timeout(200)
    check('Rigid + Bent hides first-tear control',p.evaluate("firstTear.hidden&&tearMark.hidden"))
    ctx.close()
    # Phone 390, 360 and landscape 667x375: visible first-tear button fits with zero overflow, and drag stays steady.
    rows=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'phone-tear');pp.goto(url+'?scene=collision&tech=live&with=bent&t=0&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pbox=pp.locator('#timeline').bounding_box()
    pp.mouse.move(pbox['x']+pbox['width']*0.07,pbox['y']+pbox['height']/2);pp.mouse.down()
    pp.mouse.move(pbox['x']+pbox['width']*0.18,pbox['y']+pbox['height']/2,steps=8)
    pp.wait_for_function('lab.firstTear()!==null&&lab.goal===null',timeout=30000)
    pduring=pp.evaluate("({w:timeline.getBoundingClientRect().width,btn:firstTear.hidden,mark:tearMark.hidden})")
    pp.mouse.up();pp.wait_for_timeout(100)
    check(f'phone 390 drag keeps timeline width steady until release ({pbox["width"]:.0f} vs {pduring["w"]:.0f})',abs(pduring['w']-pbox['width'])<0.5 and pduring['btn'] and not pduring['mark'] and not pp.evaluate('firstTear.hidden'))
    check('phone 390 with first tear fits 2 rows with no overflow',not pp.evaluate('firstTear.hidden') and pp.evaluate(wide)==0 and rows(pp)==2)
    pp.tap('#firstTear');m=settle(pp)
    check('phone 390 tap jumps both techniques to first tear',not m['play'] and abs(m['t']-pp.evaluate('lab.firstTear()'))<1e-6 and m['runs'][0]==m['runs'][1])
    pp.set_viewport_size({'width':360,'height':740});pp.wait_for_timeout(200)
    check('phone 360 with first tear fits 2 rows with no overflow',pp.evaluate(wide)==0 and rows(pp)==2)
    pp.set_viewport_size({'width':667,'height':375});pp.wait_for_timeout(200)
    single_line=pp.evaluate('[...document.querySelectorAll("footer button")].filter(e=>e.offsetParent).every(e=>e.getBoundingClientRect().height<=48)')
    check('landscape 667x375 with first tear fits 1 row with no overflow',pp.evaluate(wide)==0 and rows(pp)==1 and single_line)
    pctx.close()
def step(b):
    """Step time forward and backward with buttons and arrow keys in compare and single views, on desktop and phone."""
    rows=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    ctx=b.new_context(viewport={'width':1440,'height':810})
    p=ctx.new_page();note(p,'step');p.goto(url+'?scene=collision&tech=live&with=bent&t=2.5&detail=low');p.wait_for_function('window.lab')
    settle(p);p.click('#firstTear');a=settle(p);at=a['t']
    p.screenshot(path='shots/step-desk-tear.png')
    # Button step forward (+0.1 s) in compare mode.
    p.click('#stepFwd');s1=settle(p);t1=round(at+0.1,3)
    check(f'button + steps both views +0.1 s ({a["clock"]} -> {s1["clock"]})',not s1['play'] and all(abs(v-t1)<1e-6 for v in [s1['t'],*s1['runs']]) and f't={t1:g}' in p.evaluate('location.search') and s1['clock']!=a['clock'] and p.get_attribute('#firstTear','aria-current') is None)
    # Shift+ArrowRight (even while button has focus) steps +0.02 s and shows 2 decimals.
    p.keyboard.press('Shift+ArrowRight');s2=settle(p);t2=round(t1+0.02,3)
    check(f'Shift+ArrowRight steps both views +0.02 s ({s2["clock"]})',not s2['play'] and all(abs(v-t2)<1e-6 for v in [s2['t'],*s2['runs']]) and f't={t2:g}' in p.evaluate('location.search') and len(s2['clock'].split('.')[1])==4)
    p.screenshot(path='shots/step-desk-fine.png')
    # Shift+ArrowLeft steps back -0.02 s, then ArrowLeft steps back -0.1 s to exact first tear.
    p.keyboard.press('Shift+ArrowLeft');s3=settle(p)
    check(f'Shift+ArrowLeft steps back -0.02 s ({s3["clock"]})',all(abs(v-t1)<1e-6 for v in [s3['t'],*s3['runs']]) and f't={t1:g}' in p.evaluate('location.search'))
    p.keyboard.press('ArrowLeft');s4=settle(p)
    check(f'ArrowLeft returns to exact first tear ({s4["clock"]})',all(abs(v-at)<1e-6 for v in [s4['t'],*s4['runs']]) and p.get_attribute('#firstTear','aria-current')=='time' and f't={at:g}' in p.evaluate('location.search'))
    # Arrow keys on #time itself step cleanly (0.1 s / 0.02 s with Shift), while other sliders keep native behavior.
    p.focus('#time');p.keyboard.press('ArrowRight');st1=settle(p)
    check('ArrowRight on #time steps +0.1 s',abs(st1['t']-t1)<1e-6)
    p.keyboard.press('Shift+ArrowLeft');st2=settle(p)
    check('Shift+ArrowLeft on #time steps -0.02 s',abs(st2['t']-round(t1-0.02,3))<1e-6)
    p.click('#firstTear');settle(p)
    # Arrow keys must not step time when another form control or radiogroup has focus.
    p.focus('#size');p.keyboard.press('ArrowRight');p.wait_for_timeout(120)
    check('ArrowRight on range input does not step time',abs(p.evaluate('lab.state.t')-at)<1e-6)
    p.focus('#pace button[data-pace=cinematic]');p.keyboard.press('ArrowLeft');p.wait_for_timeout(120)
    check('ArrowLeft in pace radiogroup changes pace instead of stepping time',p.evaluate('lab.state.pace')=='real' and abs(p.evaluate('lab.state.t')-at)<1e-6)
    # Stepping while playing pauses playback and writes t= to URL.
    p.click('#play');p.wait_for_timeout(250);p.locator('#view').focus();before_step=p.evaluate('lab.state.t')
    p.keyboard.press('ArrowRight');sp=settle(p)
    check('ArrowRight while playing pauses and steps forward',not sp['play'] and sp['t']>=before_step+0.09 and sp['runs'][0]==sp['runs'][1] and 't=' in p.evaluate('location.search'))
    # Single view: clamp at start and end, keep focus on aria-disabled boundary buttons so Space never resumes/restarts.
    p2=ctx.new_page();note(p2,'step-bounds');p2.goto(url+'?scene=reactor&tech=live&detail=low&t=-1.45');p2.wait_for_function('window.lab');settle(p2)
    p2.focus('#stepBack');p2.keyboard.press('Space');p2.keyboard.press('Space');p2.keyboard.press('Space');sb=settle(p2)
    check('Space past start clamps, keeps focus, and stays paused',abs(sb['t']-(-1.6))<1e-6 and not sb['play'] and p2.evaluate("stepBack.getAttribute('aria-disabled')==='true'&&!stepFwd.hasAttribute('aria-disabled')&&document.activeElement===stepBack"))
    p2.goto(url+'?scene=reactor&tech=bent&detail=low&t=14.85');p2.wait_for_function('window.lab');settle(p2)
    p2.focus('#stepFwd');p2.keyboard.press('Space');p2.keyboard.press('Space');p2.keyboard.press('Space');se=settle(p2)
    check('Space past end clamps, keeps focus, and does not restart',abs(se['t']-15.0)<1e-6 and not se['play'] and p2.evaluate("stepFwd.getAttribute('aria-disabled')==='true'&&!stepBack.hasAttribute('aria-disabled')&&document.activeElement===stepFwd"))
    p2.click('#stepBack');se2=settle(p2)
    check('step back from end re-enables stepFwd',abs(se2['t']-14.9)<1e-6 and p2.evaluate("!stepFwd.hasAttribute('aria-disabled')&&!stepBack.hasAttribute('aria-disabled')"))
    # Two-decimal URL opens with 2 decimals, and short hull fine step shows 3 decimals.
    p2.goto(url+'?scene=reactor&tech=bent&detail=low&t=1.62');p2.wait_for_function('window.lab');f2=settle(p2)
    check(f'2-decimal t= link displays 2 decimals ({f2["clock"]})',f2['clock']=='1.62 s')
    slide(p2,'size',0);p2.keyboard.press('Shift+ArrowRight');f3=settle(p2)
    check(f'240 m hull Shift+ArrowRight displays 3 decimals ({f3["clock"]})',len(f3['clock'].split('.')[1])==5)
    p2.close();ctx.close()
    # Phone 390, 360 (including wide DejaVu Sans) and landscape 667x375: tap step buttons cleanly, no overflow, good target size.
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'phone-step');pp.goto(url+'?scene=collision&tech=live&with=bent&t=2.5&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.tap('#firstTear');pa=settle(pp)
    pp.tap('#stepFwd');pb=settle(pp);pt1=round(pa['t']+0.1,3)
    pp.screenshot(path='shots/step-phone-390.png')
    play_row2=lambda page:page.evaluate('play.getBoundingClientRect().top>=timeline.getBoundingClientRect().bottom-1')
    check('phone 390 tap + steps both views and updates URL',not pb['play'] and all(abs(v-pt1)<1e-6 for v in [pb['t'],*pb['runs']]) and f't={pt1:g}' in pp.evaluate('location.search') and pp.evaluate(wide)==0 and rows(pp)==2 and play_row2(pp))
    pp.tap('#stepBack');pc=settle(pp)
    check('phone 390 tap − steps back to first tear',all(abs(v-pa['t'])<1e-6 for v in [pc['t'],*pc['runs']]) and pp.get_attribute('#firstTear','aria-current')=='time')
    min_h=pp.evaluate('Math.min(stepBack.getBoundingClientRect().height,stepFwd.getBoundingClientRect().height)')
    gap_tear=pp.evaluate('step.getBoundingClientRect().left-firstTear.getBoundingClientRect().right')
    check(f'phone 390 step buttons height >= 42px ({min_h:.0f}) and separated from firstTear ({gap_tear:.0f}px)',min_h>=42 and gap_tear>=5)
    pp.set_viewport_size({'width':360,'height':740});pp.wait_for_timeout(200)
    pp.screenshot(path='shots/step-phone-360.png')
    check('phone 360 with step + first tear fits 2 rows with no overflow',pp.evaluate(wide)==0 and rows(pp)==2 and play_row2(pp))
    pp.evaluate("document.documentElement.style.fontFamily='\"DejaVu Sans\",sans-serif'");pp.wait_for_timeout(100)
    check('phone 360 with DejaVu Sans fits 2 rows with no overflow',pp.evaluate(wide)==0 and rows(pp)==2 and play_row2(pp))
    pp.evaluate("document.documentElement.style.fontFamily=''")
    pp.set_viewport_size({'width':667,'height':375});pp.wait_for_timeout(200)
    pp.screenshot(path='shots/step-phone-667.png')
    single_line=pp.evaluate('[...document.querySelectorAll("footer button")].filter(e=>e.offsetParent).every(e=>e.getBoundingClientRect().height<=48)')
    check('landscape 667x375 with step + first tear fits 1 row with no overflow',pp.evaluate(wide)==0 and rows(pp)==1 and single_line)
    pctx.close()
def hull(b):
    """Reset hull sliders and strike point with one click, keeping non-hull settings intact, on desktop and phone."""
    info="()=>({size:lab.state.size,strength:lab.state.strength,ductility:lab.state.ductility,energy:lab.state.energy,speed:lab.state.speed,stress:lab.state.stress,pace:lab.state.pace,compare:lab.state.compare,other:lab.state.other,outs:[sizeOut.textContent,strengthOut.textContent,ductilityOut.textContent,energyOut.textContent],src:[...lab.scenarios[lab.state.scene].source],disabled:resetHull.getAttribute('aria-disabled')==='true',playing:lab.state.playing,t:lab.state.t,search:location.search})"
    p=b.new_page(viewport={'width':1440,'height':810});note(p,'hull')
    p.goto(url+'?detail=low');p.wait_for_function('window.lab');p.wait_for_timeout(150)
    d0=p.evaluate(info)
    check('default hull disables Reset hull',d0['disabled'] and d0['outs']==['1.2 km','1.00×','20 %','1.00×'])
    p.goto(url+'?scene=reactor&size=80&strength=25&detail=low');p.wait_for_function('window.lab');p.wait_for_timeout(200)
    d1=p.evaluate(info)
    check('modified URL enables Reset hull',not d1['disabled'] and d1['size']==80 and d1['strength']==25)
    p.locator('#resetHull').scroll_into_view_if_needed();p.wait_for_timeout(100)
    p.screenshot(path='shots/hull-desk-active.png')
    # Space twice on focused Reset hull resets, keeps focus, and must not pause playback.
    p.focus('#resetHull');p.keyboard.press('Space');p.wait_for_timeout(100);p.keyboard.press('Space');p.wait_for_timeout(150)
    d2=p.evaluate(info)
    kept_focus=p.evaluate('document.activeElement===resetHull')
    check('Space twice on Reset hull restores defaults, keeps focus, stays playing and clears URL params',kept_focus and d2['disabled'] and d2['playing'] and d2['t']<0 and d2['outs']==['1.2 km','1.00×','20 %','1.00×'] and all(d2[k]==50 for k in('size','strength','ductility','energy')) and d2['src']==[-95,4,6] and all(k+'=' not in d2['search'] for k in('size','strength','ductility','energy','at','t')) and 'detail=low' in d2['search'])
    p.screenshot(path='shots/hull-desk-disabled.png')
    # Strike point moved via ?at= alone enables Reset hull, and switching to a non-movable scene disables it.
    p.goto(url+'?scene=reactor&at=120,10,10&detail=low');p.wait_for_function('window.lab');p.wait_for_timeout(200)
    check('moved strike point (?at=) enables Reset hull',p.evaluate("resetHull.getAttribute('aria-disabled')===null") and p.evaluate("new URLSearchParams(location.search).get('at')")=='120,10,10')
    p.click('#scenes button[data-scene=twist]');p.wait_for_timeout(150)
    check('switching to non-movable scene with default sliders disables Reset hull',p.evaluate("resetHull.getAttribute('aria-disabled')==='true'"))
    p.click('#scenes button[data-scene=reactor]');p.wait_for_timeout(150)
    check('returning to scene with moved strike point re-enables Reset hull',p.evaluate("resetHull.getAttribute('aria-disabled')===null"))
    p.click('#resetHull');p.wait_for_timeout(200)
    d3=p.evaluate(info)
    check('Reset hull restores homeSource and clears at=',d3['disabled'] and d3['src']==[-95,4,6] and 'at=' not in d3['search'])
    # Double-click on hull moves strike point, plus non-hull controls stay preserved on reset.
    p.goto(url+'?scene=strike&with=bent&speed=75&stress=1&pace=real&detail=low');p.wait_for_function('window.lab');p.wait_for_timeout(250)
    p.mouse.click(280,380);p.wait_for_timeout(70);p.mouse.click(280,380);p.wait_for_timeout(250)
    dc=p.evaluate(info)
    check('double-click on hull moves strike point and enables Reset hull',not dc['disabled'] and dc['src']!=[10,8,122] and 'at=' in dc['search'])
    for k,v in (('size',75),('strength',30),('ductility',80),('energy',65)):slide(p,k,v)
    p.wait_for_timeout(250)
    p.click('#resetHull');p.wait_for_timeout(200)
    d4=p.evaluate(info)
    check('Reset hull keeps non-hull settings (compare, speed, stress, pace) intact',d4['disabled'] and d4['src']==[10,8,122] and d4['compare'] and d4['other']=='bent' and d4['speed']==75 and d4['stress'] and d4['pace']=='real' and all(k+'=' not in d4['search'] for k in('size','strength','ductility','energy','at')) and 'with=bent' in d4['search'] and 'speed=75' in d4['search'])
    p.close()
    # Phone 390: open Controls sheet, verify active/disabled Reset hull and zero overflow.
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'phone-hull')
    pp.goto(url+'?scene=reactor&size=80&strength=25&detail=low');pp.wait_for_function('window.lab');pp.wait_for_timeout(250)
    pp.tap('#more');pp.wait_for_timeout(450)
    pp.locator('#resetHull').scroll_into_view_if_needed();pp.wait_for_timeout(150)
    check('phone 390 Reset hull enabled and zero overflow',pp.evaluate("resetHull.getAttribute('aria-disabled')===null") and pp.evaluate(wide)==0)
    pp.screenshot(path='shots/hull-phone-active.png')
    pp.tap('#resetHull');pp.wait_for_timeout(250)
    pm=pp.evaluate(info)
    check('phone 390 tap Reset hull restores defaults and clears URL',pm['disabled'] and pm['outs']==['1.2 km','1.00×','20 %','1.00×'] and 'size=' not in pm['search'] and 'strength=' not in pm['search'] and pp.evaluate(wide)==0)
    pp.screenshot(path='shots/hull-phone-disabled.png')
    pctx.close()
def idle(b):
    """Stop rendering when paused and settled or hidden, and wake immediately on any interaction."""
    hook="""()=>{
      window._c={render:0,pose:0,upload:0};
      const R=lab.stage.render.bind(lab.stage);
      lab.stage.render=(...a)=>{window._c.render++;return R(...a);};
      window._hookViews=()=>{
        for(const v of lab.views){
          if(!v.skin._h){const P=v.skin.pose.bind(v.skin);v.skin.pose=(...a)=>{window._c.pose++;return P(...a);};v.skin._h=1;}
          if(!v.model._h){const U=v.model.upload.bind(v.model);v.model.upload=(...a)=>{window._c.upload++;return U(...a);};v.model._h=1;}
        }
      };
      window._hookViews();
    }"""
    reset="()=>{window._hookViews();window._c={render:0,pose:0,upload:0};}"
    counts="()=>({...window._c})"
    def quiet(page,ms=900):
        page.evaluate(reset);page.wait_for_timeout(ms);return page.evaluate(counts)
    p=b.new_page(viewport={'width':1440,'height':810});note(p,'idle')
    p.goto(url+'?scene=reactor&t=1.2');p.wait_for_function('window.lab');settle(p)
    p.wait_for_timeout(1200);p.evaluate(hook)
    q0=quiet(p,1000)
    check(f'paused ?scene=reactor&t=1.2 renders 0 at rest ({q0}, fps={p.text_content("#fps")})',q0=={'render':0,'pose':0,'upload':0} and p.text_content('#fps')=='–')
    p.screenshot(path='shots/idle-desk-rest.png')
    # Camera drag wakes immediately, then returns to 0.
    p.evaluate(reset)
    p.mouse.move(500,400);p.mouse.down();p.mouse.move(620,360,steps=4);p.mouse.up()
    p.wait_for_timeout(120);c_drag=p.evaluate(counts)
    check(f'camera drag wakes immediately ({c_drag})',c_drag['render']>0)
    q_drag=quiet(p,700)
    check(f'camera drag returns to 0 at rest ({q_drag})',q_drag=={'render':0,'pose':0,'upload':0})
    # Wheel zoom & Reset camera wake immediately, then settle to 0.
    p.evaluate(reset);p.mouse.move(500,400);p.mouse.wheel(0,-120);p.wait_for_timeout(120);c_wh=p.evaluate(counts)
    check(f'wheel zoom wakes immediately ({c_wh})',c_wh['render']>0)
    check('wheel zoom settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    p.evaluate(reset);p.click('#home');p.wait_for_timeout(120);c_hm=p.evaluate(counts)
    check(f'Reset camera wakes immediately ({c_hm})',c_hm['render']>0)
    check('Reset camera settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    # Time step (+ / -) wakes immediately and settles back to 0.
    p.evaluate(reset);p.click('#stepFwd');settle(p);c_st=p.evaluate(counts)
    check(f'step + wakes immediately ({c_st})',c_st['render']>0 and c_st['pose']>0 and c_st['upload']>0)
    p.wait_for_timeout(800);check('step + settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    p.evaluate(reset);p.click('#stepBack');settle(p);c_sb=p.evaluate(counts)
    check(f'step - wakes immediately ({c_sb})',c_sb['render']>0 and c_sb['pose']>0 and c_sb['upload']>0)
    p.wait_for_timeout(800);check('step - settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    # Show strain wakes immediately, updates visuals, and settles after exposure adapts.
    p.evaluate(reset);p.check('#stress');p.wait_for_timeout(80);c_str=p.evaluate(counts)
    check(f'Show strain wakes immediately ({c_str})',c_str['render']>0)
    p.wait_for_timeout(1100);q_str=quiet(p,700)
    check(f'Show strain settles to 0 ({q_str})',q_str=={'render':0,'pose':0,'upload':0})
    p.screenshot(path='shots/idle-desk-strain.png')
    p.uncheck('#stress');p.wait_for_timeout(1100);check('Show strain off settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    # H key and resize wake immediately and settle to 0.
    p.evaluate('document.activeElement?.blur()')
    p.evaluate(reset);p.keyboard.press('h');p.wait_for_timeout(120);c_h=p.evaluate(counts)
    check(f'H key wakes immediately ({c_h})',p.evaluate("document.body.classList.contains('plain')") and c_h['render']>0)
    check('H key settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    p.keyboard.press('h');p.wait_for_timeout(120)
    p.evaluate(reset);p.set_viewport_size({'width':1280,'height':720});p.wait_for_timeout(120);c_rs=p.evaluate(counts)
    check(f'resize wakes immediately ({c_rs})',c_rs['render']>0)
    check('resize settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    # Compare with + First tear wake and settle to 0.
    p.check('#compare');settle(p);p.wait_for_timeout(1100)
    check('Compare with settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    p.evaluate(reset);p.click('#firstTear');settle(p);c_ft=p.evaluate(counts)
    check(f'First tear wakes immediately ({c_ft})',c_ft['render']>0)
    p.wait_for_timeout(1100);check('First tear settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    p.uncheck('#compare');settle(p)
    # Playing renders continuously, hidden tab stops rendering, visible tab resumes.
    p.click('#play');p.wait_for_timeout(100);p.evaluate(reset);p.wait_for_timeout(400);c_play=p.evaluate(counts)
    check(f'playing renders normally ({c_play})',c_play['render']>=10 and c_play['pose']>=10)
    p.evaluate("(()=>{let h=true;Object.defineProperty(document,'hidden',{configurable:true,get:()=>h});window._setHidden=v=>{h=v;document.dispatchEvent(new Event('visibilitychange'));};window._setHidden(true);})()")
    p.wait_for_timeout(100);q_hid=quiet(p,600)
    check(f'hidden tab stops rendering while playing ({q_hid})',q_hid=={'render':0,'pose':0,'upload':0})
    p.evaluate("window._setHidden(false)");p.wait_for_timeout(400);c_vis=p.evaluate(counts)
    check(f'visible tab resumes playback ({c_vis})',c_vis['render']>=10)
    p.click('#play');p.wait_for_timeout(1200)
    check('Pause after playback settles to 0',quiet(p,700)=={'render':0,'pose':0,'upload':0})
    # Baked playback must never spawn duplicate rAF loops (e.g. when meter() downscales via layout()->wake()).
    p.goto(url+'?tech=baked');p.wait_for_function('window.lab')
    p.wait_for_function("document.getElementById('note').hidden&&lab.state.t>0.3",timeout=60000)
    p.evaluate(hook)
    bk=p.evaluate("""()=>new Promise(done=>{
      window._c={render:0,pose:0,upload:0};
      let ticks=0;
      const tick=()=>{ticks++;if(ticks===10)dispatchEvent(new Event('resize'));if(ticks>=45)done({ticks,render:window._c.render,fps:document.getElementById('fps').textContent,costs:document.getElementById('costs').textContent});else requestAnimationFrame(tick);};
      requestAnimationFrame(tick);
    })""")
    check(f'baked playback stays at <=1 render/frame with no Infinity ({bk})',bk['render']<=bk['ticks']+1 and 'Infinity' not in bk['costs'] and 'Infinity' not in bk['fps'])
    # End of clip stops rendering automatically.
    p.goto(url+'?scene=reactor&tech=bent&detail=low&t=14.8');p.wait_for_function('window.lab');settle(p)
    p.click('#play');p.wait_for_function('!lab.state.playing',timeout=15000);p.wait_for_timeout(1000);p.evaluate(hook)
    q_end=quiet(p,700)
    check(f'finished clip renders 0 at rest ({q_end})',q_end=={'render':0,'pose':0,'upload':0})
    # test mode lab.seek and lab.draw still render directly.
    p.goto(url+'?test&scene=reactor&detail=low');p.wait_for_function('window.lab');p.evaluate(hook)
    p.evaluate('lab.seek(1.2)');c_sk=p.evaluate(counts)
    p.evaluate(reset);p.evaluate('lab.draw(0)');c_dr=p.evaluate(counts)
    check(f'lab.seek and lab.draw unchanged ({c_sk}, {c_dr})',c_sk['render']==1 and c_dr['render']==1 and c_dr['pose']==1 and c_dr['upload']==1)
    p.close()
    # Phone 390: paused link rests at 0, Controls drawer + step wake cleanly and settle back to 0.
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'phone-idle')
    pp.goto(url+'?scene=reactor&t=1.2');pp.wait_for_function('window.lab');settle(pp)
    pp.wait_for_timeout(1200);pp.evaluate(hook)
    pq0=quiet(pp,900)
    check(f'phone 390 ?scene=reactor&t=1.2 renders 0 at rest ({pq0})',pq0=={'render':0,'pose':0,'upload':0} and pp.evaluate(wide)==0)
    pp.screenshot(path='shots/idle-phone-390.png')
    pp.evaluate(reset);pp.tap('#more');pp.wait_for_timeout(200);pc_m=pp.evaluate(counts)
    check(f'phone 390 Controls open wakes ({pc_m})',pc_m['render']>0)
    check('phone 390 Controls open settles to 0',quiet(pp,600)=={'render':0,'pose':0,'upload':0})
    pp.tap('#more');pp.wait_for_timeout(200)
    pp.evaluate(reset);pp.tap('#stepFwd');settle(pp);pc_s=pp.evaluate(counts)
    check(f'phone 390 step + wakes ({pc_s})',pc_s['render']>0 and pc_s['pose']>0)
    pp.wait_for_timeout(800);check('phone 390 step + settles to 0',quiet(pp,700)=={'render':0,'pose':0,'upload':0})
    pctx.close()
def panel(b):
    """Mobile Controls drawer: Close button, Escape key, focus return, active Controls button, and desktop no-op."""
    rows=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    # Desktop 1440x900: Close button hidden, panel always visible, Escape does not interfere.
    p=b.new_page(viewport={'width':1440,'height':900});note(p,'panel-desk')
    p.goto(url+'?scene=reactor&t=1.2&detail=low');p.wait_for_function('window.lab');settle(p)
    desk_hidden=p.evaluate("getComputedStyle(panelBar).display==='none'&&closePanel.offsetParent===null&&more.offsetParent===null&&getComputedStyle(panel).visibility==='visible'&&panel.getBoundingClientRect().width>200")
    check('desktop 1440x900 hides mobile Close bar and keeps sidebar visible',desk_hidden)
    p.focus('#size');p.keyboard.press('Escape');p.wait_for_timeout(100)
    check('desktop Escape leaves focus on control and sidebar untouched',p.evaluate("document.activeElement===size&&getComputedStyle(panel).visibility==='visible'&&!document.body.classList.contains('open')"))
    p.screenshot(path='shots/panel-desk.png')
    p.close()
    # Portrait phone 390x844: Close button, Escape from controls, active #more styling, idle wake, and scroll stickiness.
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'panel-portrait')
    pp.goto(url+'?scene=reactor&t=1.2&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.wait_for_timeout(1000)
    pp.evaluate("(()=>{window._renders=0;const R=lab.stage.render.bind(lab.stage);lab.stage.render=(...a)=>{window._renders++;return R(...a);};})()")
    more_idle=pp.evaluate("({bg:getComputedStyle(more).backgroundColor,sh:getComputedStyle(more).boxShadow,exp:more.getAttribute('aria-expanded')})")
    pp.tap('#more');pp.wait_for_timeout(350)
    open_info=pp.evaluate("(()=>{const cb=closePanel.getBoundingClientRect(),pn=panel.getBoundingClientRect();return {open:document.body.classList.contains('open'),exp:more.getAttribute('aria-expanded'),bg:getComputedStyle(more).backgroundColor,sh:getComputedStyle(more).boxShadow,cbVis:closePanel.offsetParent!==null&&cb.height>=44,cbTop:cb.top>=pn.top-1&&cb.bottom<=pn.top+70,text:closePanel.textContent.trim()}})()")
    check(f'phone 390 open shows Close button and active Controls highlight ({open_info})',open_info['open'] and open_info['exp']=='true' and open_info['cbVis'] and open_info['cbTop'] and open_info['text']=='Close' and open_info['sh']!=more_idle['sh'] and open_info['bg']!=more_idle['bg'] and pp.evaluate(wide)==0 and rows(pp)==2)
    pp.screenshot(path='shots/panel-phone-portrait-open.png')
    # Sticky Close bar stays visible when panel is scrolled.
    pp.evaluate("panel.scrollTop=300");pp.wait_for_timeout(100)
    sticky_ok=pp.evaluate("(()=>{const cb=closePanel.getBoundingClientRect(),pn=panel.getBoundingClientRect();return panel.scrollTop>100&&cb.top>=pn.top-1&&cb.bottom<=pn.top+70})()")
    check('phone 390 Close bar stays pinned while panel scrolls',sticky_ok)
    # Close button closes drawer, wakes paused render, and returns focus to #more.
    pp.evaluate("window._renders=0")
    pp.tap('#closePanel');pp.wait_for_timeout(350)
    after_close=pp.evaluate("({open:document.body.classList.contains('open'),exp:more.getAttribute('aria-expanded'),focus:document.activeElement===more,renders:window._renders})")
    check(f'phone 390 Close button closes drawer, returns focus to #more, and wakes render ({after_close})',not after_close['open'] and after_close['exp']=='false' and after_close['focus'] and after_close['renders']>0 and pp.evaluate(wide)==0)
    pp.screenshot(path='shots/panel-phone-portrait-closed.png')
    # Reopen, focus a control inside #panel, press Escape -> closes, wakes render, returns focus to #more.
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.focus('#size');pp.evaluate("window._renders=0")
    pp.keyboard.press('Escape');pp.wait_for_timeout(350)
    after_esc=pp.evaluate("({open:document.body.classList.contains('open'),exp:more.getAttribute('aria-expanded'),focus:document.activeElement===more,renders:window._renders})")
    check(f'phone 390 Escape from inner slider closes drawer, returns focus to #more, and wakes render ({after_esc})',not after_esc['open'] and after_esc['exp']=='false' and after_esc['focus'] and after_esc['renders']>0)
    # Compact 360x740 stays in 2 footer rows with active Controls highlight and zero overflow.
    pp.set_viewport_size({'width':360,'height':740});pp.wait_for_timeout(200)
    pp.tap('#more');pp.wait_for_timeout(300)
    check('phone 360 open drawer stays in 2 footer rows with zero overflow',pp.evaluate("document.body.classList.contains('open')&&closePanel.offsetParent!==null") and pp.evaluate(wide)==0 and rows(pp)==2)
    pp.tap('#closePanel');pp.wait_for_timeout(300)
    # Landscape phone 844x390: Close button, Escape from inner control, #note left of drawer, zero overflow.
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(250)
    pp.tap('#more');pp.wait_for_timeout(350)
    land_info=pp.evaluate("(()=>{const cb=closePanel.getBoundingClientRect(),pn=panel.getBoundingClientRect();return {open:document.body.classList.contains('open'),exp:more.getAttribute('aria-expanded'),cbVis:closePanel.offsetParent!==null&&cb.height>=36&&cb.top>=0,cbTop:cb.top>=pn.top-1&&cb.bottom<=pn.top+60}})()")
    check(f'landscape 844x390 open shows Close button and active Controls ({land_info})',land_info['open'] and land_info['exp']=='true' and land_info['cbVis'] and land_info['cbTop'] and pp.evaluate(wide)==0 and rows(pp)==1)
    pp.screenshot(path='shots/panel-phone-landscape-open.png')
    # Verify landscape Close button stays on screen with real-phone safe-area insets (bottom + top).
    cdp=pctx.new_cdp_session(pp)
    cdp.send('Emulation.setSafeAreaInsetsOverride',{'insets':{'top':12,'bottom':21,'left':0,'right':0}})
    pp.wait_for_timeout(120)
    sa=pp.evaluate("(()=>{const cb=closePanel.getBoundingClientRect(),pn=panel.getBoundingClientRect();return {pnTop:Math.round(pn.top),cbTop:Math.round(cb.top),cbH:Math.round(cb.height)}})()")
    cdp.send('Emulation.setSafeAreaInsetsOverride',{'insets':{'top':0,'bottom':0,'left':0,'right':0}})
    pp.wait_for_timeout(80)
    check(f'landscape 844x390 with safe-area insets keeps Close fully on screen ({sa})',sa['pnTop']>=11 and sa['cbTop']>=12 and sa['cbH']>=36)
    # Verify #note stays left of open drawer in landscape (no collision).
    pp.evaluate("note.hidden=false;note.textContent='Solving to 1.2 s'")
    land_note=pp.evaluate("note.getBoundingClientRect().right<=panel.getBoundingClientRect().left+1")
    pp.evaluate("note.hidden=true")
    check('landscape 844x390 #note stays left of open drawer',land_note)
    pp.tap('#closePanel');pp.wait_for_timeout(350)
    check('landscape 844x390 Close button closes drawer and returns focus to #more',pp.evaluate("!document.body.classList.contains('open')&&more.getAttribute('aria-expanded')==='false'&&document.activeElement===more"))
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.focus('#quality');pp.keyboard.press('Escape');pp.wait_for_timeout(350)
    check('landscape 844x390 Escape from inner select closes drawer and returns focus to #more',pp.evaluate("!document.body.classList.contains('open')&&more.getAttribute('aria-expanded')==='false'&&document.activeElement===more"))
    # Resizing an open mobile drawer up to desktop clears body.open, hides Close bar, and keeps inner control focus.
    pp.tap('#more');pp.wait_for_timeout(300);pp.focus('#size')
    pp.set_viewport_size({'width':1440,'height':900});pp.wait_for_timeout(200)
    check('resizing open mobile drawer to desktop clears body.open, hides Close bar, and keeps focus',pp.evaluate("!document.body.classList.contains('open')&&more.getAttribute('aria-expanded')==='false'&&closePanel.offsetParent===null&&getComputedStyle(panel).visibility==='visible'&&panel.getBoundingClientRect().width>200&&document.activeElement===size"))
    pctx.close()
def read_png(path):
    data=open(path,'rb').read()
    if data[:8]!=b'\x89PNG\r\n\x1a\n':raise ValueError('bad png signature')
    pos,idat,w,h,bd,ct,ended=8,bytearray(),0,0,0,0,False
    while pos<len(data):
        ln=struct.unpack('>I',data[pos:pos+4])[0];tag=data[pos+4:pos+8];chunk=data[pos+8:pos+8+ln];pos+=12+ln
        if tag==b'IHDR':w,h,bd,ct=struct.unpack('>IIBB',chunk[:10])
        elif tag==b'IDAT':idat.extend(chunk)
        elif tag==b'IEND':ended=True;break
    if not ended or bd!=8 or ct not in(2,6) or w<1 or h<1:raise ValueError(f'bad png header {w}x{h} bd={bd} ct={ct}')
    bpp=4 if ct==6 else 3;raw=zlib.decompress(bytes(idat));stride=w*bpp
    if len(raw)!=h*(stride+1):raise ValueError('unexpected decompressed size')
    rows=[];prev=bytes(stride)
    for y in range(h):
        o=y*(stride+1);ft=raw[o];cur=bytearray(raw[o+1:o+1+stride])
        if ft==1:
            for i in range(bpp,stride):cur[i]=(cur[i]+cur[i-bpp])&255
        elif ft==2:
            for i in range(stride):cur[i]=(cur[i]+prev[i])&255
        elif ft==3:
            for i in range(stride):cur[i]=(cur[i]+(((cur[i-bpp] if i>=bpp else 0)+prev[i])>>1))&255
        elif ft==4:
            for i in range(stride):
                a=cur[i-bpp] if i>=bpp else 0;b=prev[i];c=prev[i-bpp] if i>=bpp else 0
                p=a+b-c;pa=abs(p-a);pb=abs(p-b);pc=abs(p-c)
                cur[i]=(cur[i]+(a if pa<=pb and pa<=pc else b if pb<=pc else c))&255
        elif ft!=0:raise ValueError(f'unsupported png filter {ft}')
        rows.append(cur);prev=cur
    return w,h,bpp,rows
def png_nonblank(w,h,bpp,rows):
    lum=[];colors=set()
    for y in range(0,h,max(1,h//60)):
        r=rows[y]
        for x in range(0,w,max(1,w//80)):
            i=x*bpp;c=(r[i],r[i+1],r[i+2]);lum.append((c[0]+c[1]+c[2])/3);colors.add((c[0]>>3,c[1]>>3,c[2]>>3))
    return max(lum)>100 and (max(lum)-min(lum))>80 and len(colors)>20
def png_has_text(bpp,rows,x0,y0,x1,y1):
    hits=0
    for y in range(max(0,y0),min(len(rows),y1)):
        r=rows[y]
        for x in range(max(0,x0),min(len(r)//bpp,x1)):
            i=x*bpp
            if r[i]>175 and r[i+1]>170 and r[i+2]>160:hits+=1
    return hits>=12
def png(b):
    """Save PNG in single and Compare with views on desktop and mobile; verify valid non-blank PNG, divider, labels, and no state/camera shift."""
    os.makedirs('shots',exist_ok=True)
    snap="()=>({t:lab.state.t,runs:lab.views.map(v=>v.run.t),play:lab.state.playing,yaw:lab.orbit.yaw,pitch:lab.orbit.pitch,dist:lab.orbit.dist,target:lab.orbit.target.toArray(),idle:lab.orbit.idle})"
    rows_fn=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    # Desktop 1440x900: single view (paused) and Compare with view (paused + playing).
    ctx=b.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
    p=ctx.new_page();note(p,'png-desk')
    p.goto(url+'?scene=reactor&t=1.2&detail=low');p.wait_for_function('window.lab');settle(p);p.wait_for_timeout(1100)
    p.locator('#savePng').scroll_into_view_if_needed();p.wait_for_timeout(100)
    p.screenshot(path='shots/png-desk-ui.png')
    before=p.evaluate(snap)
    with p.expect_download(timeout=15000) as dl:
        p.click('#savePng')
    d1=dl.value;f1='shots/png-desk-single.png';d1.save_as(f1)
    after=p.evaluate(snap)
    saved_ui=p.evaluate("({text:savePng.textContent,aria:savePng.getAttribute('aria-label'),ann:announced.textContent})")
    w1,h1,bpp1,r1=read_png(f1)
    check(f'desktop single PNG valid & non-blank ({d1.suggested_filename}, {w1}x{h1})',d1.suggested_filename=='deform-reactor-live-1.2s.png' and w1>=1140 and h1>=836 and png_nonblank(w1,h1,bpp1,r1))
    check(f'desktop single Save PNG keeps time, camera and paused state unchanged ({saved_ui})',before==after and saved_ui=={'text':'Saved','aria':'PNG saved','ann':'PNG saved'})
    # Verify idle loop stays stopped after Save PNG on paused settled frame.
    p.evaluate("()=>{window._r=0;const R=lab.stage.render.bind(lab.stage);lab.stage.render=(...a)=>{window._r++;return R(...a);};}")
    p.wait_for_timeout(700)
    check('paused idle render stays at 0 after Save PNG',p.evaluate('window._r')==0)
    # Compare with view (desktop side-by-side).
    p.goto(url+'?scene=collision&tech=live&with=bent&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    p.locator('#savePng').scroll_into_view_if_needed();p.wait_for_timeout(100)
    before2=p.evaluate(snap)
    with p.expect_download(timeout=15000) as dl:
        p.click('#savePng')
    d2=dl.value;f2='shots/png-desk-compare.png';d2.save_as(f2)
    after2=p.evaluate(snap)
    w2,h2,bpp2,r2=read_png(f2)
    mid=w2//2
    div_diff=sum(((r2[y][mid*bpp2]+r2[y][mid*bpp2+1]+r2[y][mid*bpp2+2])/3)-((r2[y][(mid-6)*bpp2]+r2[y][(mid+6)*bpp2])/2) for y in range(20,h2-60,4))/len(range(20,h2-60,4))
    lbl_l=png_has_text(bpp2,r2,mid-160,h2-44,mid-8,h2-8)
    lbl_r=png_has_text(bpp2,r2,mid+8,h2-44,mid+180,h2-8)
    check(f'desktop compare PNG valid, non-blank, divider (+{div_diff:.0f}) & labels ({d2.suggested_filename}, {w2}x{h2})',d2.suggested_filename=='deform-collision-live-vs-bent-2.5s.png' and w2>=1140 and h2>=836 and png_nonblank(w2,h2,bpp2,r2) and div_diff>12 and lbl_l and lbl_r)
    check('desktop compare Save PNG keeps time and camera unchanged',before2==after2 and p.evaluate(wide)==0)
    # Save PNG while playing must not pause playback.
    p.click('#play');p.wait_for_timeout(200)
    with p.expect_download(timeout=15000) as dl:
        p.click('#savePng')
    d3=dl.value;f3='shots/png-desk-playing.png';d3.save_as(f3)
    w3,h3,bpp3,r3=read_png(f3)
    check(f'Save PNG while playing stays playing and outputs valid PNG ({d3.suggested_filename})',p.evaluate('lab.state.playing') and png_nonblank(w3,h3,bpp3,r3))
    # Negative time avoids double hyphen in filename.
    p.goto(url+'?scene=reactor&t=-1.2&detail=low');p.wait_for_function('window.lab');settle(p)
    with p.expect_download(timeout=15000) as dl:
        p.click('#savePng')
    dm=dl.value
    check(f'negative time uses m-prefix instead of -- ({dm.suggested_filename})',dm.suggested_filename=='deform-reactor-live-m1.2s.png')
    # Mid-compare catch-up disables Save PNG until all views reach the same moment.
    p.goto(url+'?scene=reactor&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    downloads=[];p.on('download',lambda d:downloads.append(d))
    p.locator('#compare').set_checked(True)
    mid_cmp=p.evaluate("({dis:savePng.getAttribute('aria-disabled'),runs:lab.views.map(v=>v.run.t),t:lab.state.t})")
    p.click('#savePng',force=True);p.wait_for_timeout(60)
    mid_click=p.evaluate("({text:savePng.textContent,focus:document.activeElement===savePng})")
    check(f'mid-compare catch-up disables Save PNG without downloading ({mid_cmp}, dl={len(downloads)})',mid_cmp['dis']=='true' and len(downloads)==0 and mid_click['text']=='Save PNG' and mid_click['focus'])
    settle(p)
    with p.expect_download(timeout=15000) as dl:
        p.click('#savePng')
    dc=dl.value;fc='shots/png-desk-catchup.png';dc.save_as(fc)
    wc,hc,bppc,rc=read_png(fc)
    check(f'Save PNG re-enables once catch-up finishes ({dc.suggested_filename})',p.get_attribute('#savePng','aria-disabled') is None and dc.suggested_filename=='deform-reactor-live-vs-rigid-2.5s.png' and png_nonblank(wc,hc,bppc,rc))
    # Mid-bake disables Save PNG until baking completes and lands on goal.
    p2=ctx.new_page();note(p2,'png-bake')
    dl_bake=[];p2.on('download',lambda d:dl_bake.append(d))
    p2.goto(url+'?tech=baked&t=2.5&detail=medium');p2.wait_for_function('window.lab')
    bake_dis=p2.evaluate("({dis:savePng.getAttribute('aria-disabled'),ready:lab.views[0].run.ready})")
    if bake_dis['ready']<1:
        p2.click('#savePng',force=True);p2.wait_for_timeout(80)
    bake_after=p2.evaluate("({ready:lab.views[0].run.ready,text:savePng.textContent})")
    check(f'mid-bake disables Save PNG without downloading ({bake_dis}, after={bake_after}, dl={len(dl_bake)})',bake_dis['ready']<1 and bake_dis['dis']=='true' and len(dl_bake)==0 and bake_after['text']=='Save PNG')
    settle(p2)
    with p2.expect_download(timeout=15000) as dl:
        p2.click('#savePng')
    db=dl.value;fb='shots/png-desk-baked.png';db.save_as(fb)
    wb,hb,bppb,rb=read_png(fb)
    check(f'Save PNG re-enables after bake finishes ({db.suggested_filename})',p2.get_attribute('#savePng','aria-disabled') is None and db.suggested_filename=='deform-reactor-baked-2.5s.png' and png_nonblank(wb,hb,bppb,rb))
    p2.close()
    ctx.close()
    # Phone portrait 390x844 and landscape 844x390 with open Controls drawer in Compare with view.
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,accept_downloads=True)
    pp=pctx.new_page();note(pp,'png-phone')
    pp.goto(url+'?scene=collision&tech=live&with=bent&t=2.5&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.locator('#savePng').scroll_into_view_if_needed();pp.wait_for_timeout(150)
    pp.screenshot(path='shots/png-phone-portrait-ui.png')
    p_before=pp.evaluate(snap)
    with pp.expect_download(timeout=15000) as dl:
        pp.tap('#savePng')
    dp=dl.value;fp='shots/png-phone-portrait-compare.png';dp.save_as(fp)
    p_after=pp.evaluate(snap)
    # Wait for Saved label to revert, then compare panel region to confirm zero ghost image behind #panel.
    pp.wait_for_timeout(2000)
    pp.evaluate("document.activeElement?.blur()")
    pp.screenshot(path='shots/png-phone-portrait-after.png')
    wb0,hb0,b0,rb0=read_png('shots/png-phone-portrait-ui.png')
    wa0,ha0,a0,ra0=read_png('shots/png-phone-portrait-after.png')
    pbox,sbox=pp.evaluate("(()=>{const r=panel.getBoundingClientRect(),s=savePng.getBoundingClientRect();return [[Math.round(r.left*2),Math.round(r.top*2),Math.round(r.right*2),Math.round(r.bottom*2)],[Math.round(s.left*2)-4,Math.round(s.top*2)-4,Math.round(s.right*2)+4,Math.round(s.bottom*2)+4]]})()")
    ghost_max=0
    for y in range(max(0,pbox[1]+4),min(hb0,pbox[3]-4),4):
        for x in range(max(0,pbox[0]+4),min(wb0,pbox[2]-4),4):
            if sbox[0]<=x<=sbox[2] and sbox[1]<=y<=sbox[3]:continue
            ib=x*b0;ia=x*a0
            d=max(abs(rb0[y][ib]-ra0[y][ia]),abs(rb0[y][ib+1]-ra0[y][ia+1]),abs(rb0[y][ib+2]-ra0[y][ia+2]))
            if d>ghost_max:ghost_max=d
    check(f'phone 390 panel background has no ghost image after Save PNG (max diff={ghost_max})',ghost_max<=3)
    wp,hp,bppp,rp=read_png(fp)
    pmid=hp//2
    pdiv=sum(((rp[pmid][x*bppp]+rp[pmid][x*bppp+1]+rp[pmid][x*bppp+2])/3)-((rp[pmid-8][x*bppp]+rp[pmid+8][x*bppp])/2) for x in range(20,wp-20,6))/len(range(20,wp-20,6))
    pl_top=png_has_text(bppp,rp,10,pmid-70,300,pmid-8)
    pl_bot=png_has_text(bppp,rp,10,pmid+8,300,pmid+70)
    check(f'phone 390 compare PNG full portrait height, non-blank, divider (+{pdiv:.0f}) & labels ({dp.suggested_filename}, {wp}x{hp})',dp.suggested_filename=='deform-collision-live-vs-bent-2.5s.png' and hp>wp and hp>=1000 and png_nonblank(wp,hp,bppp,rp) and pdiv>12 and pl_top and pl_bot)
    check('phone 390 Save PNG keeps time, camera, 2 footer rows and zero overflow',p_before==p_after and pp.evaluate(wide)==0 and rows_fn(pp)==2)
    # Landscape 844x390.
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(300)
    pp.locator('#savePng').scroll_into_view_if_needed();pp.wait_for_timeout(150)
    pp.screenshot(path='shots/png-phone-landscape-ui.png')
    with pp.expect_download(timeout=15000) as dl:
        pp.tap('#savePng')
    dl_l=dl.value;fl='shots/png-phone-landscape-compare.png';dl_l.save_as(fl)
    wl,hl,bppl,rl=read_png(fl)
    lmid=wl//2
    ldiv=sum(((rl[y][lmid*bppl]+rl[y][lmid*bppl+1]+rl[y][lmid*bppl+2])/3)-((rl[y][(lmid-8)*bppl]+rl[y][(lmid+8)*bppl])/2) for y in range(20,hl-80,4))/len(range(20,hl-80,4))
    ll_l=png_has_text(bppl,rl,lmid-260,hl-75,lmid-10,hl-10)
    ll_r=png_has_text(bppl,rl,lmid+10,hl-75,lmid+300,hl-10)
    check(f'phone 844x390 compare PNG valid landscape, non-blank, divider (+{ldiv:.0f}) & labels ({dl_l.suggested_filename}, {wl}x{hl})',dl_l.suggested_filename=='deform-collision-live-vs-bent-2.5s.png' and wl>hl and png_nonblank(wl,hl,bppl,rl) and ldiv>12 and ll_l and ll_r and pp.evaluate(wide)==0 and rows_fn(pp)==1)
    pctx.close()
def cam(b):
    """Camera angle presets (Quarter / Side / Top / Bow) and keyboard shortcuts reference on desktop and phone."""
    # Desktop 1440x900
    p=b.new_page(viewport={'width':1440,'height':900});note(p,'cam-desk')
    p.goto(url+'?scene=reactor&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    p.evaluate("""(()=>{
      window.__camRenders=0;
      const orig=lab.stage.render.bind(lab.stage);
      lab.stage.render=function(...a){window.__camRenders++;return orig(...a);};
    })()""")
    p.wait_for_timeout(150)
    init=p.evaluate("""({
      pressed:[...document.querySelectorAll('#angles button')].map(b=>[b.dataset.angle,b.getAttribute('aria-pressed')]),
      keysVis:getComputedStyle(keys).display!=='none',
      keysRole:keys.getAttribute('role'),
      keysText:keys.textContent,
      wide:document.documentElement.scrollWidth-innerWidth
    })""")
    check(f'desktop initial Quarter active and shortcuts readable ({init["keysVis"]}, role={init["keysRole"]})',
          init['pressed']==[['quarter','true'],['side','false'],['top','false'],['bow','false']]
          and init['keysVis'] and init['keysRole']=='group' and all(k in init['keysText'] for k in ('Space','←/→','T','R','H')) and init['wide']==0)
    # Paused angle switches wake on-demand render, stay paused at exact time, and update framing.
    t0=p.evaluate('lab.state.t')
    for a,exp_yaw,exp_pitch in (('side',0.0,0.0),('top',0.0,1.48),('bow',1.5708,0.16),('quarter',0.56,0.17)):
        p.evaluate('window.__camRenders=0')
        p.click(f'#angles button[data-angle={a}]');p.wait_for_timeout(180)
        st=p.evaluate("""({
          angle:lab.orbit.angle,preset:lab.orbit.preset,yaw:lab.orbit.yaw,pitch:lab.orbit.pitch,
          t:lab.state.t,play:lab.state.playing,renders:window.__camRenders,
          fitted:lab.views.map(v=>v.fitted),
          pressed:[...document.querySelectorAll('#angles button')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.angle)
        })""")
        p.evaluate('window.__camRenders=0');p.wait_for_timeout(200)
        still=p.evaluate('window.__camRenders')
        check(f'desktop paused {a}: wakes render ({st["renders"]}), settles ({still}), fits {st["fitted"]}',
              st['angle']==a and st['preset']==a and st['pressed']==[a]
              and abs(st['yaw']-exp_yaw)<1e-2 and abs(st['pitch']-exp_pitch)<1e-2
              and abs(st['t']-t0)<1e-6 and not st['play'] and st['renders']>=1 and still==0
              and all(f.startswith(a+'|') for f in st['fitted']))
    # Drag clears active preset highlight; Reset camera restores Quarter.
    p.click('#angles button[data-angle=side]');p.wait_for_timeout(120)
    p.mouse.move(500,450);p.mouse.down();p.mouse.move(560,420,steps=4);p.mouse.up();p.wait_for_timeout(120)
    dragged=p.evaluate("""({angle:lab.orbit.angle,preset:lab.orbit.preset,pressed:[...document.querySelectorAll('#angles button')].filter(b=>b.getAttribute('aria-pressed')==='true').length})""")
    check(f'drag clears active angle highlight while keeping preset stable ({dragged})',dragged['angle'] is None and dragged['preset']=='side' and dragged['pressed']==0)
    p.click('#home');p.wait_for_timeout(120)
    reset_st=p.evaluate("({angle:lab.orbit.angle,preset:lab.orbit.preset,q:document.querySelector('#angles button[data-angle=quarter]').getAttribute('aria-pressed')})")
    check(f'Reset camera restores Quarter ({reset_st})',reset_st['angle']=='quarter' and reset_st['preset']=='quarter' and reset_st['q']=='true')
    # Compare with preserves selected angle and frames both views identically.
    p.click('#angles button[data-angle=top]');p.wait_for_timeout(120)
    p.locator('#compare').set_checked(True);settle(p)
    cmp_st=p.evaluate("({angle:lab.orbit.angle,preset:lab.orbit.preset,fitted:lab.views.map(v=>v.fitted),t:lab.state.t,runs:lab.views.map(v=>v.run.t),play:lab.state.playing})")
    check(f'Compare with preserves Top angle on both panes ({cmp_st})',
          cmp_st['angle']=='top' and cmp_st['preset']=='top' and len(cmp_st['fitted'])==2
          and all(f.startswith('top|') for f in cmp_st['fitted']) and not cmp_st['play']
          and all(abs(r-t0)<1e-6 for r in [cmp_st['t'],*cmp_st['runs']]))
    # Switching to Bow in compare mode keeps both views synced and paused.
    p.click('#angles button[data-angle=bow]');p.wait_for_timeout(150)
    cmp_bow=p.evaluate("({angle:lab.orbit.angle,fitted:lab.views.map(v=>v.fitted),runs:lab.views.map(v=>v.run.t)})")
    check(f'Compare with Bow updates both panes cleanly ({cmp_bow})',
          cmp_bow['angle']=='bow' and all(f.startswith('bow|') for f in cmp_bow['fitted'])
          and all(abs(r-t0)<1e-6 for r in cmp_bow['runs']))
    # Playing in Side keeps idle drift at 0 (no drifting off broadside).
    p.click('#angles button[data-angle=side]');p.click('#play');p.wait_for_timeout(450)
    side_idle=p.evaluate('({idle:lab.orbit.idle,yaw:lab.orbit.yaw,play:lab.state.playing})')
    check(f'Side stays steady while playing in Cinematic ({side_idle})',side_idle['play'] and side_idle['idle']==0 and abs(side_idle['yaw'])<1e-6)
    # H, T, R shortcuts work immediately after clicking an angle button (no blur needed), while Space keeps button activation.
    p.click('#play');p.wait_for_timeout(120)
    p.click('#angles button[data-angle=side]');p.wait_for_timeout(100)
    p.keyboard.press('Space');p.wait_for_timeout(100)
    sp_btn=p.evaluate("({play:lab.state.playing,focus:document.activeElement?.dataset?.angle})")
    p.keyboard.press('H');p.wait_for_timeout(80);plain1=p.evaluate("document.body.classList.contains('plain')")
    p.keyboard.press('H');p.wait_for_timeout(80);plain2=p.evaluate("document.body.classList.contains('plain')")
    p.click('#angles button[data-angle=top]');p.wait_for_timeout(80)
    p.keyboard.press('T');settle(p)
    t_btn=p.evaluate("({t:lab.state.t,ft:lab.firstTear(),play:lab.state.playing})")
    p.click('#angles button[data-angle=bow]');p.wait_for_timeout(80)
    p.keyboard.press('R');p.wait_for_timeout(200)
    r_btn=p.evaluate("({t:lab.state.t,play:lab.state.playing})")
    check(f'button focus keeps Space on button while H/T/R work directly ({sp_btn}, H={plain1}/{plain2}, T={t_btn}, R={r_btn})',
          not sp_btn['play'] and sp_btn['focus']=='side' and plain1 and not plain2
          and t_btn['ft'] is not None and abs(t_btn['t']-t_btn['ft'])<1e-3 and not t_btn['play']
          and r_btn['play'] and r_btn['t']<0)
    # Slow collision Bow uses elevated forward-bow angle over the station with W=0.9 framing.
    p.goto(url+'?scene=collision&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    p.click('#angles button[data-angle=bow]');p.wait_for_timeout(150)
    cb=p.evaluate("({angle:lab.orbit.angle,yaw:lab.orbit.yaw,pitch:lab.orbit.pitch,fitted:lab.views[0].fitted})")
    check(f'Slow collision Bow uses clear forward-elevated framing ({cb})',
          cb['angle']=='bow' and abs(cb['yaw']-1.12)<1e-2 and abs(cb['pitch']-0.48)<1e-2 and cb['fitted'].startswith('bow|'))
    p.close()
    # Phone 390x844 portrait + 844x390 landscape
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'cam-phone')
    pp.goto(url+'?scene=strike&tech=live&with=rigid&t=3.0&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.locator('#angles').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    ph=pp.evaluate("""({
      keysDisp:getComputedStyle(keys).display,
      minH:Math.min(...[...document.querySelectorAll('#angles button')].map(b=>b.getBoundingClientRect().height)),
      wide:document.documentElement.scrollWidth-innerWidth,
      cbTop:closePanel.getBoundingClientRect().top,
      pnTop:panel.getBoundingClientRect().top
    })""")
    rows_p=len({round(c/16) for c in pp.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    check(f'phone 390 angles touch targets >=44px, keys hidden, clean drawer/footer ({ph}, rows={rows_p})',
          ph['keysDisp']=='none' and ph['minH']>=44 and ph['wide']==0 and ph['cbTop']>=ph['pnTop']-1 and rows_p==2)
    pt0=pp.evaluate('lab.state.t')
    for a in ('side','top','bow','quarter'):
        pp.tap(f'#angles button[data-angle={a}]');pp.wait_for_timeout(150)
        pst=pp.evaluate("({angle:lab.orbit.angle,fitted:lab.views.map(v=>v.fitted),t:lab.state.t,play:lab.state.playing})")
        check(f'phone 390 compare paused {a} ({pst["fitted"]})',pst['angle']==a and not pst['play'] and abs(pst['t']-pt0)<1e-6 and all(f.startswith(a+'|') for f in pst['fitted']))
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(300)
    pp.locator('#angles').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    pl=pp.evaluate("({minH:Math.min(...[...document.querySelectorAll('#angles button')].map(b=>b.getBoundingClientRect().height)),wide:document.documentElement.scrollWidth-innerWidth})")
    rows_l=len({round(c/16) for c in pp.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    check(f'phone 844x390 landscape angles >=36px, zero overflow, 1 footer row ({pl}, rows={rows_l})',pl['minH']>=36 and pl['wide']==0 and rows_l==1)
    pctx.close()
def orbit(b):
    """Turntable moves only the camera and keeps the two views on the same frame."""
    os.makedirs('shots',exist_ok=True)
    errors=[]
    hook="""()=>{
      const render=lab.stage.render.bind(lab.stage),v=lab.views[0],pose=v.skin.pose.bind(v.skin);
      window.renders=window.poses=0;
      window.pairs=[];
      v.skin.pose=(...a)=>{poses++;return pose(...a)};
      lab.stage.render=(view,...a)=>{
        render(view,...a);renders++;
        const cam=lab.stage.camera;
        const sample={yaw:lab.orbit.yaw,eye:cam.position.toArray(),rot:cam.quaternion.toArray()};
        if(view===lab.views[0])window.firstView=sample;
        else pairs.push([firstView,sample]);
      };
    }"""
    on="""lab.state.orbitAuto&&lab.orbit()&&document.getElementById('orbit').checked&&
        new URLSearchParams(location.search).get('orbit')==='1'&&!document.querySelector('#angles [aria-pressed=true]')"""
    off="""!lab.state.orbitAuto&&!lab.orbit()&&!document.getElementById('orbit').checked&&
        !new URLSearchParams(location.search).has('orbit')"""
    for w,h in [(1440,900),(390,844)]:
        mobile=w==390
        ctx=b.new_context(viewport={'width':w,'height':h},permissions=['clipboard-read','clipboard-write'],
                          reduced_motion='no-preference',**(touch if mobile else {}))
        p=ctx.new_page()
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
        act=p.tap if mobile else p.click
        def moving(label,playing=False):
            yaw,t=p.evaluate('[lab.orbit.yaw,lab.state.t]')
            p.wait_for_function('y=>lab.orbit.yaw>y+.035',arg=yaw,timeout=5000)
            st=p.evaluate(now)
            check(f'{w} {label}',p.evaluate(on) and st['play']==playing and
                  (st['t']>t if playing else st['t']==t and all(r==t for r in st['runs'])))
        def quiet(label):
            # A preset or a media change wakes one final frame. The fps meter
            # may still show a dash if the turn lasted less than half a second.
            p.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
            p.wait_for_function("document.getElementById('fps').textContent==='–'")
            sample='[lab.orbit.yaw,lab.state.t,renders]'
            before=p.evaluate(sample);p.wait_for_timeout(350);after=p.evaluate(sample)
            check(f'{w} {label} ({before} -> {after})',after==before and p.evaluate(off))
        def controls():
            if mobile:act('#more');p.wait_for_timeout(280)
            p.evaluate('panel.scrollTop=panel.scrollHeight')
        p.goto(url+'?detail=low&cut=side&t=1.5');p.wait_for_function('window.lab');settle(p)
        p.evaluate(hook)
        quiet('off by default with zero idle renders')
        controls();act('#orbit')
        moving('checkbox turns a paused hull')
        check(f'{w} Turntable, angle buttons and shortcuts fit',p.evaluate("""mobile=>{
          const box=document.querySelector('#orbit').parentElement,r=box.getBoundingClientRect();
          return r.height>=(mobile?44:36)&&r.bottom<=angles.getBoundingClientRect().top&&
            box.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))&&
            panel.scrollWidth===panel.clientWidth&&document.documentElement.scrollWidth===innerWidth&&
            (mobile?keys.offsetHeight===0:[...keys.querySelectorAll('kbd')].some(k=>k.textContent==='O'&&k.offsetWidth));
        }""",mobile))
        p.screenshot(path=f'shots/orbit-{w}-view.png',scale='css')
        p.evaluate('window.poses=0')
        moving('continues rotating at the same moment')
        check(f'{w} settled rotation reuses the posed hull',p.evaluate('poses===0'))
        p.keyboard.press('o')
        quiet('O stops without leaving a render loop')
        act('#cutaway')
        if mobile:p.focus('#cutaway')
        p.keyboard.press('o')
        moving('O works immediately after clicking Cutaway')
        p.keyboard.press('Space')
        check(f'{w} Space toggles only the focused checkbox',p.evaluate('lab.state.cutaway&&lab.orbit()&&!lab.state.playing'))
        act('#angles [data-angle=bow]')
        p.focus('#speed');p.keyboard.press('o')
        check(f'{w} O leaves other inputs alone',p.evaluate(off))
        if mobile:act('#closePanel')
        p.focus('#play')
        p.keyboard.press('Shift+o')
        moving('O starts with button focus')
        act('#play');moving('single view during playback',True);act('#play')
        if mobile:
            session=ctx.new_cdp_session(p)
            # Release at rest so Chromium doesn't consume the next tap to cancel a fling.
            for kind,x in [('touchStart',90),('touchMove',110),('touchMove',130),('touchMove',150),('touchEnd',None)]:
                session.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':x,'y':305}] if x else []})
                p.wait_for_timeout(170 if x==150 else 45)
        else:
            p.mouse.move(350,400);p.mouse.down()
            check('mouse grab stops before the first move',p.evaluate(off))
            p.mouse.move(420,400,steps=4);p.mouse.up()
        quiet('manual drag stops rotation')
        p.keyboard.press('o');moving('resumes after drag')
        # Advance only the camera by a quarter turn from the hand-adjusted Bow.
        check(f'{w} broadside fits after Bow, drag and O',p.evaluate("""()=>{
          lab.draw(7.5);
          const v=lab.views[0],go=v.drift(),cam=lab.stage.camera;
          return lab.orbit.preset==='bow'&&v.points.every(q=>{
            const p=q.clone();p.x+=go[0];p.y+=go[1];p.z+=go[2];p.project(cam);
            return Math.abs(p.x)<.94&&Math.abs(p.y)<.82;
          });
        }"""))
        p.screenshot(path=f'shots/orbit-{w}-bow-drag.png',scale='css')
        p.locator('#view').dispatch_event('wheel',{'deltaY':-240})
        quiet('wheel zoom stops the turn')
        check(f'{w} restarting preserves deliberate zoom',p.evaluate("""()=>{
          const o=lab.orbit,d=o.dist,scale=o.turnScale;
          o(true);lab.draw(7.5);
          return o()&&o.dist===d&&o.turnScale===scale;
        }"""))
        controls();act('#angles [data-angle=side]')
        quiet('preset stops rotation')
        check(f'{w} Side stays selected',p.evaluate("lab.orbit.angle==='side'&&lab.orbit.yaw===0"))
        act('#orbit');act('#compare');settle(p)
        moving('both side-by-side views rotate while paused')
        act('#play');moving('side-by-side playback',True);act('#play')
        check(f'{w} both views get the same yaw',p.evaluate('pairs.length>1&&pairs.every(([a,b])=>a.yaw===b.yaw)'))
        act('#compareMode [data-mode=curtain]')
        if mobile:act('#closePanel');p.wait_for_timeout(300)
        p.evaluate('window.pairs=[]')
        moving('paused Curtain')
        p.screenshot(path=f'shots/orbit-{w}-curtain.png',scale='css')
        act('#play');moving('playing Curtain',True)
        check(f'{w} Curtain cameras stay locked',p.evaluate('pairs.length>1&&pairs.every(([a,b])=>JSON.stringify(a)===JSON.stringify(b))'))
        act('#play');t=p.evaluate('lab.state.t')
        with p.expect_download():
            saved=p.evaluate("""()=>{
              const yaw=lab.orbit.yaw,t=lab.state.t;
              lab.savePng();
              return lab.orbit.yaw===yaw&&lab.state.t===t&&lab.orbit();
            }""")
        check(f'{w} Save PNG keeps rotation and time unchanged during capture',saved)
        act('#share');p.wait_for_function("share.getAttribute('aria-label')==='Link copied'")
        link=p.evaluate('navigator.clipboard.readText()')
        check(f'{w} copied the paused turn with both views',link==p.evaluate('lab.link(true)') and 'orbit=1' in link and 'wipe=1' in link)
        p.goto(link);p.wait_for_function('window.lab');settle(p);p.evaluate(hook)
        moving('reopened link turns with time paused')
        check(f'{w} link preserves the moment',abs(p.evaluate('lab.state.t')-t)<.001)
        p.evaluate("""()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});
          document.dispatchEvent(new Event('visibilitychange'));window.renders=0}""")
        p.wait_for_timeout(350)
        check(f'{w} hidden tab sleeps even with Turntable on',p.evaluate('renders===0&&lab.orbit()'))
        p.evaluate("()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))}")
        moving('visible tab resumes rotation')
        p.emulate_media(reduced_motion='reduce')
        quiet('switching to reduced motion stops rotation')
        p.goto(link);p.wait_for_function('window.lab');settle(p);p.evaluate(hook)
        quiet('reduced motion ignores incoming orbit=1')
        p.keyboard.press('o');moving('explicit opt-in overrides reduced motion')
        p.evaluate('lab.controls()')
        quiet('Reset camera stops rotation')
        ctx.close()
    check(f'Turntable has no page or console errors {errors}',not errors)

def png_diff_ratio(path_a,path_b,x0=0,x1=None):
    wa,ha,ba,ra=read_png(path_a);wb,hb,bb,rb=read_png(path_b)
    if (wa,ha)!=(wb,hb):return 1.0
    if x1 is None:x1=wa
    changed=total=0
    step_y=max(1,ha//180);step_x=max(1,(x1-x0)//240)
    for y in range(0,ha,step_y):
        a=ra[y];b=rb[y]
        for x in range(x0,x1,step_x):
            ia=x*ba;ib=x*bb;total+=1
            if max(abs(a[ia]-b[ib]),abs(a[ia+1]-b[ib+1]),abs(a[ia+2]-b[ib+2]))>18:changed+=1
    return changed/max(1,total)
def plates(b):
    """Show plates overlay: desktop & mobile toggles, idle wake, Show strain combo, Compare with, shared ?plates=1 link, Reset hull preservation, and Save PNG."""
    os.makedirs('shots',exist_ok=True)
    rows_fn=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    ctx=b.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
    p=ctx.new_page();note(p,'plates-desk')
    p.goto(url+'?scene=reactor&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    p.wait_for_timeout(1100)
    p.locator('#plates').scroll_into_view_if_needed();p.wait_for_timeout(100)
    p.evaluate("""(()=>{
      window.__plRenders=0;
      const orig=lab.stage.render.bind(lab.stage);
      lab.stage.render=function(...a){window.__plRenders++;return orig(...a);};
    })()""")
    init=p.evaluate("({st:lab.state.plates,chk:plates.checked,u:lab.stage.u.uPlateGrid.value,leg:plateLegend.hidden,q:location.search,wide:document.documentElement.scrollWidth-innerWidth})")
    check(f'desktop default Show plates off and URL clean ({init})',not init['st'] and not init['chk'] and init['u']==0 and init['leg'] and 'plates=' not in init['q'] and init['wide']==0)
    # Save two baseline PNGs with plates off (negative control) to verify repeat renders stay identical.
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_off='shots/plates-desk-png-off.png';dl.value.save_as(f_off)
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_off2='shots/plates-desk-png-off2.png';dl.value.save_as(f_off2)
    diff_neg=png_diff_ratio(f_off,f_off2)
    check(f'desktop Save PNG negative control (off vs off diff={diff_neg:.4f})',diff_neg<0.001)
    # Toggle Show plates on while paused & settled -> wakes render, updates uniform/URL/legend, and settles back to 0 renders.
    t0=p.evaluate('lab.state.t')
    p.evaluate('window.__plRenders=0')
    p.check('#plates');p.wait_for_timeout(180)
    on_st=p.evaluate("({st:lab.state.plates,chk:plates.checked,u:lab.stage.u.uPlateGrid.value,leg:plateLegend.hidden,strain:plateLegend.classList.contains('strain'),q:location.search,t:lab.state.t,play:lab.state.playing,renders:window.__plRenders})")
    p.evaluate('window.__plRenders=0');p.wait_for_timeout(600)
    settled=p.evaluate('window.__plRenders')
    check(f'desktop paused Show plates on wakes ({on_st["renders"]}), settles ({settled}), syncs URL/legend',
          on_st['st'] and on_st['chk'] and on_st['u']==1 and not on_st['leg'] and not on_st['strain']
          and 'plates=1' in on_st['q'] and abs(on_st['t']-t0)<1e-6 and not on_st['play'] and on_st['renders']>=1 and settled==0)
    p.screenshot(path='shots/plates-desk-on.png')
    # Save PNG with plates on -> must visually differ from baseline off PNG on the exact same moment.
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_on='shots/plates-desk-png-on.png';dl.value.save_as(f_on)
    w_on,h_on,b_on,r_on=read_png(f_on);diff_on=png_diff_ratio(f_off,f_on)
    check(f'desktop Save PNG includes plate grid (diff={diff_on:.4f}, {w_on}x{h_on})',png_nonblank(w_on,h_on,b_on,r_on) and diff_on>0.01)
    # Combine with Show strain -> plateLegend picks up strain styling and both stay active.
    p.check('#stress');p.wait_for_timeout(200)
    both=p.evaluate("({stress:lab.state.stress,plates:lab.state.plates,uS:lab.stage.u.uStressView.value,uP:lab.stage.u.uPlateGrid.value,legS:legend.hidden,legP:plateLegend.hidden,cls:plateLegend.classList.contains('strain'),splitVis:getComputedStyle(plateLegend.querySelector('.splitKey')).display!=='none',q:location.search})")
    check(f'Show plates + Show strain both active and hide duplicate torn-seam key ({both})',both['stress'] and both['plates'] and both['uS']==1 and both['uP']==1 and not both['legS'] and not both['legP'] and both['cls'] and not both['splitVis'] and 'stress=1' in both['q'] and 'plates=1' in both['q'])
    p.screenshot(path='shots/plates-desk-both.png')
    p.uncheck('#stress');p.wait_for_timeout(150)
    # Compare with preserves Show plates across both panes and Save PNG captures both panes with plate lines.
    p.locator('#compare').set_checked(True);p.select_option('#other','bent');settle(p)
    cmp_st=p.evaluate("({plates:lab.state.plates,u:lab.stage.u.uPlateGrid.value,tech:lab.views.map(v=>v.tech),t:lab.state.t,runs:lab.views.map(v=>v.run.t),play:lab.state.playing,q:location.search})")
    check(f'Compare with preserves Show plates at paused moment ({cmp_st})',cmp_st['plates'] and cmp_st['u']==1 and cmp_st['tech']==['live','bent'] and not cmp_st['play'] and all(abs(r-t0)<1e-6 for r in [cmp_st['t'],*cmp_st['runs']]) and 'plates=1' in cmp_st['q'])
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_cmp_on='shots/plates-desk-cmp-on.png';dl.value.save_as(f_cmp_on)
    p.uncheck('#plates');p.wait_for_timeout(150)
    check('toggling Show plates off removes plates=1 from URL',not p.evaluate('lab.state.plates') and 'plates=' not in p.evaluate('location.search') and p.evaluate('plateLegend.hidden'))
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_cmp_off='shots/plates-desk-cmp-off.png';dl.value.save_as(f_cmp_off)
    wc,hc,_,_=read_png(f_cmp_on)
    diff_cmp_l=png_diff_ratio(f_cmp_off,f_cmp_on,0,wc//2)
    diff_cmp_r=png_diff_ratio(f_cmp_off,f_cmp_on,wc//2,wc)
    check(f'Compare with Save PNG reflects Show plates on both halves (L={diff_cmp_l:.4f}, R={diff_cmp_r:.4f})',diff_cmp_l>0.01 and diff_cmp_r>0.01)
    # Copy link with plates=1 and reopen in a fresh page -> lands paused at exact moment with Show plates enabled.
    p.check('#plates');p.wait_for_timeout(150)
    p.click('#share');p.wait_for_timeout(120)
    clip=p.evaluate('navigator.clipboard.readText()')
    check('Copy link carries plates=1', 'plates=1' in clip and 'with=bent' in clip)
    p2=ctx.new_page();note(p2,'plates-link');p2.goto(clip);p2.wait_for_function('window.lab');settle(p2)
    re=p2.evaluate("({plates:lab.state.plates,chk:plates.checked,u:lab.stage.u.uPlateGrid.value,leg:plateLegend.hidden,tech:lab.views.map(v=>v.tech),t:lab.state.t,runs:lab.views.map(v=>v.run.t),play:lab.state.playing})")
    check(f'reopened ?plates=1 link restores Show plates paused ({re})',re['plates'] and re['chk'] and re['u']==1 and not re['leg'] and re['tech']==['live','bent'] and not re['play'] and all(abs(r-t0)<1e-6 for r in [re['t'],*re['runs']]))
    # Reset hull preserves Show plates; ?plates=0 / ?plates=false stay off.
    slide(p2,'size',75);p2.wait_for_timeout(120);p2.click('#resetHull');p2.wait_for_timeout(200)
    check('Reset hull keeps Show plates active',p2.evaluate('lab.state.plates&&plates.checked') and 'plates=1' in p2.evaluate('location.search'))
    p2.goto(url+'?plates=0&detail=low');p2.wait_for_function('window.lab');p2.wait_for_timeout(150)
    check('?plates=0 keeps Show plates off',not p2.evaluate('lab.state.plates') and 'plates=' not in p2.evaluate('location.search'))
    p2.close();ctx.close()
    # Phone 390x844 portrait and 844x390 landscape: open Controls drawer, toggle Show plates, verify touch target >= 44/36, Save PNG, zero overflow.
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,accept_downloads=True)
    pp=pctx.new_page();note(pp,'plates-phone')
    pp.goto(url+'?scene=strike&tech=live&with=bent&t=3.0&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.locator('#plates').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    with pp.expect_download(timeout=15000) as dl:pp.tap('#savePng')
    pf_off='shots/plates-phone-off.png';dl.value.save_as(pf_off)
    pp.locator('label.check:has(#plates)').tap();pp.wait_for_timeout(200)
    pst=pp.evaluate("""({
      plates:lab.state.plates,chk:plates.checked,u:lab.stage.u.uPlateGrid.value,leg:plateLegend.hidden,
      q:location.search,wide:document.documentElement.scrollWidth-innerWidth,
      h:document.querySelector('label.check:has(#plates)').getBoundingClientRect().height
    })""")
    check(f'phone 390 Show plates toggle, >=44px target, zero overflow ({pst})',pst['plates'] and pst['chk'] and pst['u']==1 and not pst['leg'] and 'plates=1' in pst['q'] and pst['h']>=44 and pst['wide']==0 and rows_fn(pp)==2)
    pp.screenshot(path='shots/plates-phone-portrait.png')
    with pp.expect_download(timeout=15000) as dl:pp.tap('#savePng')
    pf_on='shots/plates-phone-on.png';dl.value.save_as(pf_on)
    pdiff=png_diff_ratio(pf_off,pf_on)
    check(f'phone 390 Save PNG includes Show plates (diff={pdiff:.4f})',pdiff>0.01)
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(300)
    pp.locator('#plates').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    pl=pp.evaluate("({h:document.querySelector('label.check:has(#plates)').getBoundingClientRect().height,wide:document.documentElement.scrollWidth-innerWidth})")
    check(f'phone 844x390 landscape Show plates >=36px, zero overflow, 1 footer row ({pl})',pl['h']>=36 and pl['wide']==0 and rows_fn(pp)==1)
    pctx.close()
def wipe(b):
    """Swipeable A/B Curtain comparison mode on desktop, portrait phone, and landscape phone: toggle, drag, keyboard, dblclick, retake, idle wake, ?wipe=1 link, and Save PNG."""
    os.makedirs('shots',exist_ok=True)
    rows_fn=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    # Desktop 1440x900
    ctx=b.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
    p=ctx.new_page();note(p,'wipe-desk')
    p.goto(url+'?scene=reactor&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    check('desktop #compareMode hidden when Compare with is off',p.evaluate('compareMode.hidden&&curtain.hidden&&!split.classList.contains("wipe")'))
    p.locator('#compare').set_checked(True);p.select_option('#other','bent');settle(p)
    p.wait_for_timeout(1100)
    t0=p.evaluate('lab.state.t')
    init=p.evaluate("""({
      vis:!compareMode.hidden,
      splitChk:document.querySelector('#compareMode button[data-mode=split]').getAttribute('aria-checked'),
      curtChk:document.querySelector('#compareMode button[data-mode=curtain]').getAttribute('aria-checked'),
      curtainHid:curtain.hidden,
      q:location.search
    })""")
    check(f'desktop Compare with shows Side by side default ({init})',init['vis'] and init['splitChk']=='true' and init['curtChk']=='false' and init['curtainHid'] and 'wipe=' not in init['q'])
    p.evaluate("""(()=>{
      window.__wRenders=0;
      const orig=lab.stage.render.bind(lab.stage);
      lab.stage.render=function(...a){window.__wRenders++;return orig(...a);};
    })()""")
    # Switch Side by side -> Curtain while paused.
    p.evaluate('window.__wRenders=0')
    p.click('#compareMode button[data-mode=curtain]');p.wait_for_timeout(200)
    on_st=p.evaluate("""(()=>{
      const h=document.querySelector('header').getBoundingClientRect(),
            sc=scenes.getBoundingClientRect(),
            pn=panel.getBoundingClientRect(),
            na=nameA.getBoundingClientRect(),
            nb=nameB.getBoundingClientRect();
      return {
        wipe:lab.state.wipe,cut:lab.state.cut,t:lab.state.t,play:lab.state.playing,
        runs:lab.views.map(v=>v.run.t),
        rects:lab.views.map(v=>v.rect),scissors:lab.views.map(v=>v.scissor),
        role:curtain.getAttribute('role'),label:curtain.getAttribute('aria-label'),
        now:curtain.getAttribute('aria-valuenow'),curtHid:curtain.hidden,
        q:location.search,renders:window.__wRenders,wide:document.documentElement.scrollWidth-innerWidth,
        aClear:na.top>=Math.max(h.bottom,sc.bottom)-1,
        bClear:nb.top>=h.bottom-1&&nb.right<=pn.left+1&&nb.left>na.right+12
      };
    })()""")
    p.evaluate('window.__wRenders=0');p.wait_for_timeout(500)
    settled=p.evaluate('window.__wRenders')
    same_rect=on_st['rects'][0]==on_st['rects'][1] and on_st['rects'][0][2]>=1140
    comp_scis=on_st['scissors'][0][0]==0 and on_st['scissors'][1][0]==on_st['scissors'][0][2] and on_st['scissors'][0][2]+on_st['scissors'][1][2]==on_st['rects'][0][2]
    check(f'desktop Curtain keeps paused moment, full rect, complementary scissors, clear labels, wakes ({on_st["renders"]}) & settles ({settled})',
          on_st['wipe'] and on_st['cut']==50 and not on_st['play'] and all(abs(v-t0)<1e-6 for v in [on_st['t'],*on_st['runs']])
          and same_rect and comp_scis and on_st['role']=='slider' and on_st['label']=='Comparison curtain'
          and on_st['now']=='50' and not on_st['curtHid'] and 'wipe=1' in on_st['q']
          and on_st['renders']>=2 and settled==0 and on_st['wide']==0 and on_st['aClear'] and on_st['bClear'])
    p.screenshot(path='shots/wipe-desk-50.png')
    # Drag curtain handle in paused mode -> wakes render, moves cut, does NOT rotate camera, settles back to 0 renders.
    cam0=p.evaluate('({yaw:lab.orbit.yaw,pitch:lab.orbit.pitch})')
    sp_box=p.locator('#split').bounding_box()
    c_box=p.locator('#curtain').bounding_box()
    p.evaluate('window.__wRenders=0')
    p.mouse.move(c_box['x']+c_box['width']/2,c_box['y']+c_box['height']/2)
    p.mouse.down()
    p.mouse.move(sp_box['x']+sp_box['width']*0.35,c_box['y']+c_box['height']/2,steps=8)
    p.mouse.up()
    p.wait_for_timeout(200)
    dragged=p.evaluate('({cut:lab.state.cut,now:curtain.getAttribute("aria-valuenow"),yaw:lab.orbit.yaw,pitch:lab.orbit.pitch,renders:window.__wRenders,s0:lab.views[0].scissor[2],w:lab.views[0].rect[2]})')
    p.evaluate('window.__wRenders=0');p.wait_for_timeout(500)
    drag_still=p.evaluate('window.__wRenders')
    check(f'desktop curtain drag moves to ~35%, wakes ({dragged["renders"]}), settles ({drag_still}), no camera rotation',
          33<=dragged['cut']<=37 and abs(int(dragged['now'])-round(dragged['cut']))<=1
          and abs(dragged['yaw']-cam0['yaw'])<1e-6 and abs(dragged['pitch']-cam0['pitch'])<1e-6
          and dragged['renders']>=2 and drag_still==0 and abs(dragged['s0']/dragged['w']-dragged['cut']/100)<0.01)
    p.screenshot(path='shots/wipe-desk-35.png')
    # Save PNG at 35% curtain position -> verify divider at ~35% (not 50%) and top-left / top-right labels.
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_wipe='shots/wipe-desk-png-35.png';dl.value.save_as(f_wipe)
    ww,hw,bppw,rw=read_png(f_wipe)
    cut_x=round(ww*dragged['cut']/100)
    wdiv=sum(((rw[y][cut_x*bppw]+rw[y][cut_x*bppw+1]+rw[y][cut_x*bppw+2])/3)-((rw[y][(cut_x-8)*bppw]+rw[y][(cut_x+8)*bppw])/2) for y in range(60,hw-40,4))/len(range(60,hw-40,4))
    w_tl=png_has_text(bppw,rw,8,8,220,56)
    w_tr=png_has_text(bppw,rw,ww-220,8,ww-8,56)
    check(f'desktop Curtain Save PNG valid, divider at {cut_x} (+{wdiv:.0f}), top corner labels ({dl.value.suggested_filename}, {ww}x{hw})',
          dl.value.suggested_filename=='deform-reactor-live-vs-bent-2.5s.png' and ww>=1140 and hw>=836
          and png_nonblank(ww,hw,bppw,rw) and wdiv>18 and w_tl and w_tr)
    # Wheel zoom and contextmenu suppression work directly over #curtain; off-center drag does not jump.
    c_box2=p.locator('#curtain').bounding_box()
    cx2,cy2=c_box2['x']+c_box2['width']/2,c_box2['y']+c_box2['height']/2
    d_before=p.evaluate('lab.orbit.dist')
    p.mouse.move(cx2,cy2);p.mouse.wheel(0,180);p.wait_for_timeout(120)
    d_after=p.evaluate('lab.orbit.dist')
    ctx_prev=p.evaluate("(()=>{const e=new MouseEvent('contextmenu',{bubbles:true,cancelable:true});curtain.dispatchEvent(e);return e.defaultPrevented;})()")
    check(f'wheel zoom & contextmenu suppression work over #curtain (dist {d_before:.0f}->{d_after:.0f}, ctx={ctx_prev})',d_after>d_before*1.05 and ctx_prev)
    p.click('#home');p.wait_for_timeout(100)
    cut_pre=p.evaluate('lab.state.cut')
    p.mouse.move(cx2+12,cy2);p.mouse.down();p.mouse.move(cx2+17,cy2,steps=3);p.mouse.up();p.wait_for_timeout(80)
    cut_post=p.evaluate('lab.state.cut')
    check(f'off-center grab (+12px) + 5px drag does not jump ({cut_pre} -> {cut_post})',0.1<=cut_post-cut_pre<=0.9)
    # #note in Curtain mode clears the centered grip.
    note_clear=p.evaluate("(()=>{note.hidden=false;note.textContent='Baking 9 %';const ok=note.getBoundingClientRect().bottom<curtain.querySelector('.grip').getBoundingClientRect().top;note.hidden=true;return ok;})()")
    check('Curtain #note clears centered grip',note_clear)
    # Keyboard control on focused curtain slider does not step time; Save PNG at 0%/100% hides invisible technique label; double-click resets to 50%.
    p.focus('#curtain')
    c0=p.evaluate('lab.state.cut')
    p.keyboard.press('ArrowRight');p.wait_for_timeout(80)
    c1=p.evaluate('({cut:lab.state.cut,t:lab.state.t})')
    p.keyboard.press('Shift+ArrowLeft');p.wait_for_timeout(80)
    c2=p.evaluate('({cut:lab.state.cut,t:lab.state.t})')
    p.keyboard.press('Home');p.wait_for_timeout(80)
    c_home=p.evaluate('({cut:lab.state.cut,s0:lab.views[0].scissor[2],s1:lab.views[1].scissor[2],dimA:nameA.classList.contains("dim")})')
    with p.expect_download(timeout=15000) as dl0:p.click('#savePng')
    f_w0='shots/wipe-desk-png-0.png';dl0.value.save_as(f_w0)
    w0,h0,b0,r0=read_png(f_w0)
    check('Curtain Save PNG at 0% omits hidden A label and keeps B label',not png_has_text(b0,r0,8,8,180,56) and png_has_text(b0,r0,w0-220,8,w0-8,56))
    p.focus('#curtain');p.keyboard.press('End');p.wait_for_timeout(80)
    c_end=p.evaluate('({cut:lab.state.cut,s0:lab.views[0].scissor[2],s1:lab.views[1].scissor[2],dimB:nameB.classList.contains("dim")})')
    with p.expect_download(timeout=15000) as dl100:p.click('#savePng')
    f_w100='shots/wipe-desk-png-100.png';dl100.value.save_as(f_w100)
    w100,h100,b100,r100=read_png(f_w100)
    check('Curtain Save PNG at 100% keeps A label and omits hidden B label',png_has_text(b100,r100,8,8,180,56) and not png_has_text(b100,r100,w100-220,8,w100-8,56))
    check(f'curtain keyboard arrows/Shift/Home/End move slider without stepping time',
          abs(c1['cut']-(c0+5))<0.2 and abs(c1['t']-t0)<1e-6
          and abs(c2['cut']-(c1['cut']-1))<0.2 and abs(c2['t']-t0)<1e-6
          and c_home['cut']==0 and c_home['s0']==0 and c_home['dimA']
          and c_end['cut']==100 and c_end['s1']==0 and c_end['dimB'])
    p.locator('#curtain').dblclick();p.wait_for_timeout(120)
    check('double-click on curtain resets to 50%',p.evaluate('lab.state.cut===50&&curtain.getAttribute("aria-valuenow")==="50"'))
    # retake() preserves Curtain mode and paused moment; Copy link carries ?wipe=1 and reopens in Curtain mode.
    p.select_option('#other','rigid');ret=settle(p)
    check(f'retake preserves Curtain mode and paused moment ({ret["tech"]})',
          ret['tech']==['live','rigid'] and not ret['play'] and all(abs(v-t0)<1e-6 for v in [ret['t'],*ret['runs']])
          and p.evaluate('lab.state.wipe&&!curtain.hidden') and 'wipe=1' in p.evaluate('location.search'))
    p.click('#share');p.wait_for_timeout(120)
    clip=p.evaluate('navigator.clipboard.readText()')
    check('Copy link carries wipe=1 and with=rigid','wipe=1' in clip and 'with=rigid' in clip)
    p2=ctx.new_page();note(p2,'wipe-link');p2.goto(clip);p2.wait_for_function('window.lab');settle(p2)
    re=p2.evaluate("({wipe:lab.state.wipe,cut:lab.state.cut,tech:lab.views.map(v=>v.tech),t:lab.state.t,runs:lab.views.map(v=>v.run.t),play:lab.state.playing,curtHid:curtain.hidden})")
    check(f'reopened ?wipe=1 link lands paused in Curtain mode ({re})',
          re['wipe'] and re['cut']==50 and re['tech']==['live','rigid'] and not re['play']
          and not re['curtHid'] and all(abs(v-t0)<1e-6 for v in [re['t'],*re['runs']]))
    # Switching back to Side by side removes wipe=1 from URL and keeps paused moment.
    p2.click('#compareMode button[data-mode=split]');p2.wait_for_timeout(150)
    check('switching back to Side by side clears wipe=1 and keeps moment',
          p2.evaluate('!lab.state.wipe&&curtain.hidden&&!split.classList.contains("wipe")&&!lab.state.playing')
          and 'wipe=' not in p2.evaluate('location.search') and abs(p2.evaluate('lab.state.t')-t0)<1e-6)
    # Playing in Curtain mode advances both views cleanly while dragging curtain.
    p2.click('#compareMode button[data-mode=curtain]');p2.click('#play');p2.wait_for_timeout(350)
    p2.evaluate('lab.cut(65)');p2.wait_for_timeout(200)
    pl_st=p2.evaluate('({play:lab.state.playing,t:lab.state.t,runs:lab.views.map(v=>v.run.t),cut:lab.state.cut})')
    check(f'playing in Curtain advances synced views with custom cut ({pl_st})',pl_st['play'] and pl_st['t']>t0 and abs(pl_st['runs'][0]-pl_st['runs'][1])<1e-6 and pl_st['cut']==65)
    p2.close();ctx.close()
    # Phone portrait 390x844 + landscape 844x390
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,accept_downloads=True)
    pp=pctx.new_page();note(pp,'wipe-phone')
    pp.goto(url+'?scene=strike&tech=live&with=bent&t=3.0&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.tap('#more');pp.wait_for_timeout(350)
    cm_h=pp.evaluate('Math.min(...[...document.querySelectorAll("#compareMode button")].map(b=>b.getBoundingClientRect().height))')
    pp.tap('#compareMode button[data-mode=curtain]');pp.wait_for_timeout(200)
    check(f'phone 390 Curtain toggle >=44px target, zero overflow, 2 footer rows (h={cm_h:.0f})',
          cm_h>=44 and pp.evaluate('lab.state.wipe') and 'wipe=1' in pp.evaluate('location.search') and pp.evaluate(wide)==0 and rows_fn(pp)==2)
    pp.screenshot(path='shots/wipe-phone-panel.png')
    pp.tap('#closePanel');pp.wait_for_timeout(350)
    pp.screenshot(path='shots/wipe-phone-390.png')
    # Verify labels clear of header, scenes, and each other on 390x844, then drag curtain.
    mob_lay=pp.evaluate("""(()=>{
      const h=document.querySelector('header').getBoundingClientRect(),
            sc=scenes.getBoundingClientRect(),
            na=nameA.getBoundingClientRect(),
            nb=nameB.getBoundingClientRect(),
            g=curtain.querySelector('.grip').getBoundingClientRect();
      return {
        aClear:na.top>=Math.max(h.bottom,sc.bottom)-1,
        bClear:nb.top>=Math.max(h.bottom,sc.bottom)-1,
        noOverlap:na.right+8<=nb.left,
        grip:Math.min(g.width,g.height),
        wide:document.documentElement.scrollWidth-innerWidth
      };
    })()""")
    check(f'phone 390 Curtain labels & grip clean ({mob_lay})',mob_lay['aClear'] and mob_lay['bClear'] and mob_lay['noOverlap'] and mob_lay['grip']>=40 and mob_lay['wide']==0)
    mcam0=pp.evaluate('({yaw:lab.orbit.yaw,pitch:lab.orbit.pitch})')
    msp=pp.locator('#split').bounding_box();mc=pp.locator('#curtain').bounding_box()
    pp.mouse.move(mc['x']+mc['width']/2,mc['y']+mc['height']/2);pp.mouse.down()
    pp.mouse.move(msp['x']+msp['width']*0.35,mc['y']+mc['height']/2,steps=6);pp.mouse.up();pp.wait_for_timeout(180)
    mdrag=pp.evaluate("""({
      cut:lab.state.cut,yaw:lab.orbit.yaw,pitch:lab.orbit.pitch,
      lineBg:getComputedStyle(split,'::before').backgroundColor,
      lineTop:parseFloat(getComputedStyle(split,'::before').top),
      hdrBot:document.querySelector('header').getBoundingClientRect().bottom
    })""")
    check(f'phone 390 curtain drag moves cut to ~35% without rotating camera, no sticky orange hover, line below header ({mdrag})',
          32<=mdrag['cut']<=38 and abs(mdrag['yaw']-mcam0['yaw'])<1e-6 and abs(mdrag['pitch']-mcam0['pitch'])<1e-6
          and '240, 122, 53' not in mdrag['lineBg'] and mdrag['lineTop']>=mdrag['hdrBot']-1)
    # Open Controls drawer and Save PNG -> full portrait height, divider at ~35%, top labels, zero ghost behind #panel.
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.locator('#savePng').scroll_into_view_if_needed();pp.wait_for_timeout(150)
    pp.screenshot(path='shots/wipe-phone-before-png.png')
    with pp.expect_download(timeout=15000) as dl:pp.tap('#savePng')
    f_mp='shots/wipe-phone-png-35.png';dl.value.save_as(f_mp)
    pp.wait_for_timeout(2000);pp.evaluate('document.activeElement?.blur()')
    pp.screenshot(path='shots/wipe-phone-after-png.png')
    wb0,hb0,b0,rb0=read_png('shots/wipe-phone-before-png.png')
    wa0,ha0,a0,ra0=read_png('shots/wipe-phone-after-png.png')
    pbox,sbox=pp.evaluate("(()=>{const r=panel.getBoundingClientRect(),s=savePng.getBoundingClientRect();return [[Math.round(r.left*2),Math.round(r.top*2),Math.round(r.right*2),Math.round(r.bottom*2)],[Math.round(s.left*2)-4,Math.round(s.top*2)-4,Math.round(s.right*2)+4,Math.round(s.bottom*2)+4]]})()")
    ghost_max=0
    for y in range(max(0,pbox[1]+4),min(hb0,pbox[3]-4),4):
        for x in range(max(0,pbox[0]+4),min(wb0,pbox[2]-4),4):
            if sbox[0]<=x<=sbox[2] and sbox[1]<=y<=sbox[3]:continue
            ib=x*b0;ia=x*a0
            d=max(abs(rb0[y][ib]-ra0[y][ia]),abs(rb0[y][ib+1]-ra0[y][ia+1]),abs(rb0[y][ib+2]-ra0[y][ia+2]))
            if d>ghost_max:ghost_max=d
    wmp,hmp,bppmp,rmp=read_png(f_mp)
    mcut_x=round(wmp*mdrag['cut']/100)
    mdiv=sum(((rmp[y][mcut_x*bppmp]+rmp[y][mcut_x*bppmp+1]+rmp[y][mcut_x*bppmp+2])/3)-((rmp[y][(mcut_x-10)*bppmp]+rmp[y][(mcut_x+10)*bppmp])/2) for y in range(90,hmp-60,6))/len(range(90,hmp-60,6))
    check(f'phone 390 Curtain Save PNG full height, divider at {mcut_x} (+{mdiv:.0f}), labels, no ghost (diff={ghost_max})',
          hmp>wmp and hmp>=1000 and png_nonblank(wmp,hmp,bppmp,rmp) and mdiv>18
          and png_has_text(bppmp,rmp,10,10,320,90) and png_has_text(bppmp,rmp,wmp-320,10,wmp-10,90) and ghost_max<=3)
    # Landscape 844x390
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(300)
    lm_h=pp.evaluate('Math.min(...[...document.querySelectorAll("#compareMode button")].map(b=>b.getBoundingClientRect().height))')
    pp.tap('#closePanel');pp.wait_for_timeout(300)
    land_lay=pp.evaluate("""(()=>{
      const h=document.querySelector('header').getBoundingClientRect(),
            sc=scenes.getBoundingClientRect(),
            na=nameA.getBoundingClientRect(),
            nb=nameB.getBoundingClientRect();
      return {aClear:na.top>=h.bottom-1&&na.bottom<=sc.top+1,bClear:nb.top>=h.bottom-1&&nb.bottom<=sc.top+1,noOverlap:na.right+12<=nb.left,wide:document.documentElement.scrollWidth-innerWidth};
    })()""")
    pp.screenshot(path='shots/wipe-phone-landscape.png')
    check(f'phone 844x390 landscape Curtain clean ({land_lay}, btn_h={lm_h:.0f}, rows={rows_fn(pp)})',
          lm_h>=36 and land_lay['aClear'] and land_lay['bClear'] and land_lay['noOverlap'] and land_lay['wide']==0 and rows_fn(pp)==1)
    pctx.close()
def swap(b):
    """Swap existing A/B runs in place, including the chart, shared link and downloads."""
    os.makedirs('shots',exist_ok=True)
    errors=[]
    snapshot="""()=>({
      state:{...lab.state},orbit:{...lab.orbit},clock:clock.textContent,goal:lab.goal,
      boxes:lab.views.map(v=>[v.rect,v.scissor]),runs:lab.views.map(v=>v.run.t),
      labels:[nameA.textContent,nameB.textContent],
      stats:[...damageStats.tBodies[0].rows].map(r=>r.textContent),
      curves:[dmgLineA,dmgLineB].map(line=>line.getAttribute('d')),
      picks:[document.querySelector('#techniques [aria-checked=true]').dataset.tech,other.value],
      query:Object.fromEntries(new URLSearchParams(location.search))
    })"""
    for w,h in [(1440,900),(390,844),(844,390)]:
        mobile=w!=1440
        p=b.new_page(viewport={'width':w,'height':h},accept_downloads=True,**(touch if mobile else {}))
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
        p.goto(url+'?tech=live&with=rigid&t=1.24&strength=80&ductility=45&stress=1&plates=1&cut=side-63&loop=1&detail=low')
        p.wait_for_function('window.lab');settle(p)
        act=p.tap if mobile else p.click
        if mobile:act('#more');p.wait_for_timeout(300)
        p.evaluate("""()=>{
          lab.angle('side');
          const render=lab.stage.render.bind(lab.stage),text=CanvasRenderingContext2D.prototype.fillText;
          window.rendered=[];window.labels=[];
          lab.stage.render=(v,...a)=>{rendered.push(v.tech);return render(v,...a)};
          CanvasRenderingContext2D.prototype.fillText=function(s,...a){labels.push(s);return text.call(this,s,...a)};
        }""")
        p.wait_for_timeout(900)
        for mode in ('split','curtain'):
            case=f'{w}x{h} {mode}'
            if mode=='curtain':
                act('#compareMode [data-mode=curtain]');p.evaluate('lab.cut(34.5)');p.wait_for_timeout(200)
            p.locator('#swapCompare').scroll_into_view_if_needed()
            check(f'{case} Swap and layout controls fit and are clickable',p.evaluate("""min=>{
              const a=compareMode.getBoundingClientRect(),b=swapCompare.getBoundingClientRect();
              return a.right<b.left&&a.top===b.top&&a.height===b.height&&b.height>=min&&
                panel.scrollWidth===panel.clientWidth&&document.documentElement.scrollWidth===innerWidth&&
                !swapCompare.closest('[role=radiogroup]')&&[...compareMode.children,swapCompare].every(el=>{
                  const r=el.getBoundingClientRect();
                  return el.scrollWidth<=el.clientWidth&&el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
                });
            }""",44 if w==390 else 36))
            before=p.evaluate(snapshot)
            csv=p.evaluate('lab.damageCsv()')
            p.evaluate('()=>{window.prev=lab.views.slice();rendered.length=labels.length=0}')
            act('#swapCompare')
            p.wait_for_function('rendered.length>0');p.wait_for_timeout(350)
            after=p.evaluate(snapshot)
            tech,other=before['picks'][::-1]
            check(f'{case} reuses both views, preserves exact moment, camera, cut and settings',
                  p.evaluate('lab.views[0]===prev[1]&&lab.views[1]===prev[0]') and
                  after['state']==dict(before['state'],tech=tech,other=other) and
                  all(after[k]==before[k] for k in ('clock','goal','runs','boxes','orbit')))
            check(f'{case} techniques, chart, stats and URL follow A/B',
                  all(after[k]==before[k][::-1] for k in ('labels','picks','stats','curves')) and
                  after['query']=={**before['query'],'tech':tech,'with':other} and
                  p.evaluate('lab.link(true)===location.href'))
            check(f'{case} renders one frame in swapped order and then idles',p.evaluate('rendered')==[tech,other] and p.text_content('#fps')=='–')
            p.screenshot(path=f'shots/swap-{w}-{mode}.png')
            # Check the labels actually painted into the PNG and all CSV values, including blank cells.
            with p.expect_download() as save:act('#savePng')
            png=save.value
            base=f'deform-reactor-{tech}-vs-{other}'
            check(f'{case} Save PNG follows A/B',png.suggested_filename==base+'-1.24s.png' and
                  p.evaluate('labels')==after['labels'] and png_nonblank(*read_png(png.path())))
            with p.expect_download() as export:act('#exportCsv')
            rows=[line.split(',') for line in csv.splitlines()]
            check(f'{case} Export CSV follows A/B',export.value.suggested_filename==base+'.csv' and
                  export.value.path().read_text().splitlines()==[','.join(r[:1]+r[4:]+r[1:4]) for r in rows])
        if not mobile:
            # With Cutaway off the two techniques draw different numbers of triangles.
            p.uncheck('#cutaway');p.wait_for_timeout(200)
            p.focus('#swapCompare');p.keyboard.press('Space');p.wait_for_timeout(200)
            check('Space swaps without playing and the triangle count follows A',p.evaluate("""()=>{
              const [a,b]=lab.views.map(v=>Math.round(v.model.triangles/1000));
              return !lab.state.playing&&lab.state.tech==='rigid'&&a!==b&&fine.textContent.includes(a+'k triangles');
            }"""))
            p.keyboard.press('Space')
            p.click('#play')
            check('Swap while playing preserves the clock and syncs URL immediately',p.evaluate("""()=>{
              const t=lab.state.t;lab.swapCompare();
              return lab.state.playing&&lab.state.t===t&&location.href===lab.link(false)&&lab.state.tech==='rigid';
            }"""))
            p.wait_for_function('lab.state.t>1.3');p.click('#play');settle(p)
            check('both views continue together',p.evaluate('lab.views.every(v=>v.run.t===lab.state.t)'))
            check('Swap preserves an unfinished bake and seek',p.evaluate("""()=>{
              other.value='baked';other.dispatchEvent(new Event('change'));
              const v=lab.views[1],goal=lab.goal;lab.swapCompare();
              return goal!==null&&lab.goal===goal&&lab.views[0]===v&&v.run.ready<1;
            }"""))
            landed=settle(p)
            check('bake lands in swapped order at the same moment',landed['tech']==['baked','rigid'] and
                  landed['runs']==[landed['t']]*2 and not landed['play'])
            p.uncheck('#compare');settle(p)
            check('single view hides Swap and ignores the API',p.evaluate("""()=>{
              const v=lab.views[0],href=location.href;lab.swapCompare();
              return swapCompare.hidden&&lab.views.length===1&&lab.views[0]===v&&location.href===href;
            }"""))
        p.close()
    check(f'no Swap console or page errors ({errors})',not errors)

def damage(b):
    """Damage over time chart: single & A/B curves, metric tabs, click/drag/keyboard scrub, idle 0-render, and mobile layouts."""
    rows_fn=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    hook="""()=>{if(window._dmgHooked)return;window._dmgHooked=true;window._dc={render:0};
      const R=lab.stage.render.bind(lab.stage);lab.stage.render=(...a)=>{window._dc.render++;return R(...a);};}"""
    quiet=lambda page,ms=650:page.evaluate(f"()=>new Promise(done=>{{window._dc.render=0;setTimeout(()=>done(window._dc.render),{ms});}})")
    # Desktop 1440x900: single view, metric tabs (zero WebGL wake), A/B compare, click/drag/keyboard scrub, length scale, collapse.
    p=b.new_page(viewport={'width':1440,'height':900});note(p,'damage-desk')
    p.goto(url+'?scene=reactor&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    p.wait_for_timeout(1000);p.evaluate(hook)
    st0=p.evaluate("""(()=>{
      const rows=[...damageStats.tBodies[0].rows].map(r=>[...r.cells].map(c=>c.textContent.trim()));
      const vis=el=>!el.hasAttribute('hidden')&&getComputedStyle(el).display!=='none';
      return {
        open:damageDetails.open,
        rows,
        tears:lab.views[0].run.tears,
        dA:dmgLineA.getAttribute('d'),
        bVis:vis(dmgLineB),
        tearVis:vis(dmgTear),
        refVis:vis(dmgRef),
        headX:parseFloat(dmgHead.getAttribute('x1')),
        wide:document.documentElement.scrollWidth-innerWidth
      };
    })()""")
    check(f'desktop single view shows open chart, Live stats, tears path and first-tear mark ({st0["rows"]})',
          st0['open'] and len(st0['rows'])==1 and st0['rows'][0][0]=='Live'
          and st0['rows'][0][1]==f'{st0["tears"]:,}' and st0['rows'][0][2].endswith('%') and st0['rows'][0][3].endswith('×')
          and 'L' in st0['dA'] and not st0['bVis'] and st0['tearVis'] and not st0['refVis'] and st0['headX']>40 and st0['wide']==0)
    p.screenshot(path='shots/damage-desk-single.png')
    # Switching metric tabs updates chart without waking WebGL renders.
    p.evaluate('window._dc.render=0')
    p.click('#damageMetric button[data-metric=strain]');p.wait_for_timeout(80)
    d_strain=p.evaluate('({d:dmgLineA.getAttribute("d"),refVis:!dmgRef.hasAttribute("hidden")&&getComputedStyle(dmgRef).display!=="none",chk:document.querySelector("#damageMetric button[data-metric=strain]").getAttribute("aria-checked"),r:window._dc.render})')
    p.click('#damageMetric button[data-metric=spread]');p.wait_for_timeout(80)
    d_spread=p.evaluate('({d:dmgLineA.getAttribute("d"),refVis:!dmgRef.hasAttribute("hidden")&&getComputedStyle(dmgRef).display!=="none",areaVis:!dmgAreaA.hasAttribute("hidden")&&getComputedStyle(dmgAreaA).display!=="none",chk:document.querySelector("#damageMetric button[data-metric=spread]").getAttribute("aria-checked"),r:window._dc.render})')
    p.click('#damageMetric button[data-metric=tears]');p.wait_for_timeout(80)
    check(f'metric tabs switch cleanly with 0 idle WebGL renders ({d_strain["r"]}, {d_spread["r"]})',
          d_strain['chk']=='true' and not d_strain['refVis'] and d_strain['r']==0
          and d_spread['chk']=='true' and d_spread['refVis'] and not d_spread['areaVis'] and d_spread['r']==0
          and d_strain['d']!=d_spread['d'])
    # Compare with Bent: A/B curves (orange + cyan) and 2-row live stats.
    p.check('#compare');p.select_option('#other','bent');settle(p)
    p.click('#damageMetric button[data-metric=strain]');p.wait_for_timeout(120)
    ab_strain=p.evaluate("""(()=>{
      const rows=[...damageStats.tBodies[0].rows].map(r=>[...r.cells].map(c=>c.textContent.trim()));
      const vis=el=>!el.hasAttribute('hidden')&&getComputedStyle(el).display!=='none';
      return {rows,dA:dmgLineA.getAttribute('d'),dB:dmgLineB.getAttribute('d'),bVis:vis(dmgLineB),dotBVis:vis(dmgDotB),cA:getComputedStyle(dmgLineA).stroke,cB:getComputedStyle(dmgLineB).stroke};
    })()""")
    check(f'compare Live vs Bent renders both curves and 2 stat rows ({ab_strain["rows"]})',
          len(ab_strain['rows'])==2 and ab_strain['rows'][0][0]=='Live' and ab_strain['rows'][1][0]=='Bent' and ab_strain['rows'][1][1]=='–'
          and ab_strain['bVis'] and ab_strain['dotBVis'] and 'L' in ab_strain['dA'] and 'L' in ab_strain['dB']
          and ab_strain['dA']!=ab_strain['dB'] and ab_strain['cA']!=ab_strain['cB'])
    p.screenshot(path='shots/damage-desk-ab-strain.png')
    # Compare with Rigid on Spread: Rigid diverges dramatically from Live.
    p.select_option('#other','rigid');settle(p)
    p.click('#damageMetric button[data-metric=spread]');p.wait_for_timeout(120)
    ab_spread=p.evaluate("({rows:[...damageStats.tBodies[0].rows].map(r=>[...r.cells].map(c=>c.textContent.trim())),dA:dmgLineA.getAttribute('d'),dB:dmgLineB.getAttribute('d')})")
    check(f'compare Live vs Rigid on Spread separates curves ({ab_spread["rows"]})',
          ab_spread['rows'][1][0]=='Rigid' and float(ab_spread['rows'][1][3].rstrip('×'))>2.0 and ab_spread['dA']!=ab_spread['dB'])
    p.screenshot(path='shots/damage-desk-ab-spread.png')
    # Click & drag chart to scrub time forward and backward, syncing ?t= and settling back to 0 renders.
    p.wait_for_timeout(900);check('paused compare chart rests at 0 renders',quiet(p)==0)
    p.locator('#damageChart').scroll_into_view_if_needed();p.wait_for_timeout(80)
    box=p.locator('#damageChart').bounding_box()
    px_at=lambda frac:box['x']+box['width']*(34+216*frac)/256
    py_mid=box['y']+box['height']*0.45
    p.evaluate('window._dc.render=0')
    p.mouse.click(px_at(0.55),py_mid)
    # While Live is solving forward toward goal, dotA must stay attached to the curve tip, not float at goal.
    p.wait_for_timeout(40)
    mid=p.evaluate("""(()=>{
      const d=dmgLineA.getAttribute('d')||'',m=d.match(/([0-9.]+),[0-9.]+$/);
      return {goal:lab.goal,dotX:parseFloat(dmgDotA.getAttribute('cx')),tipX:m?parseFloat(m[1]):0,headX:parseFloat(dmgHead.getAttribute('x1'))};
    })()""")
    settle(p)
    sc1=p.evaluate('({t:lab.state.t,runs:lab.views.map(v=>v.run.t),play:lab.state.playing,qs:location.search,r:window._dc.render,headX:parseFloat(dmgHead.getAttribute("x1"))})')
    check(f'click on chart scrubs both views forward, keeps dot on curve while solving, wakes render, syncs ?t= ({sc1}, mid={mid})',
          abs(mid['dotX']-mid['tipX'])<=2.0 and not sc1['play'] and 6.5<=sc1['t']<=8.5 and abs(sc1['runs'][0]-sc1['runs'][1])<1e-6 and 't=' in sc1['qs'] and sc1['r']>0 and sc1['headX']>140)
    p.wait_for_timeout(900);check('chart click settles back to 0 renders',quiet(p)==0)
    # Drag backward on chart: rewinds time while keeping solved history intact.
    p.mouse.move(px_at(0.55),py_mid);p.mouse.down();p.mouse.move(px_at(0.22),py_mid,steps=8);p.mouse.up();settle(p)
    sc2=p.evaluate('({t:lab.state.t,histEnd:lab.views[0].run.damageSeries().at(-1).t,qs:location.search})')
    check(f'drag backward rewinds while preserving solved curve ({sc2})',
          1.2<=sc2['t']<=3.2 and sc2['histEnd']>sc2['t']+2.5 and 't=' in sc2['qs'])
    # Keyboard ArrowRight on focused chart steps +0.1 s.
    t_before=sc2['t']
    p.focus('#damageChart');p.keyboard.press('ArrowRight');settle(p)
    t_after=p.evaluate('lab.state.t')
    check(f'chart ArrowRight steps +0.1 s ({t_before:.3f} -> {t_after:.3f})',abs(t_after-round(t_before+0.1,3))<1e-6)
    # Length slider scales X-axis labels; collapse/reopen <details> keeps zero overflow.
    x2_base=p.text_content('#dmgX2')
    slide(p,'size',80);p.wait_for_timeout(100)
    x2_big=p.text_content('#dmgX2')
    check(f'hull length scales chart X-axis ({x2_base} -> {x2_big})',x2_base!=x2_big)
    slide(p,'size',50);p.wait_for_timeout(80)
    p.click('#damageDetails summary');p.wait_for_timeout(80)
    collapsed=p.evaluate('!damageDetails.open')
    p.click('#damageDetails summary');p.wait_for_timeout(80)
    check('details collapses and reopens cleanly',collapsed and p.evaluate('damageDetails.open&&document.documentElement.scrollWidth-innerWidth===0'))
    # Uncheck Compare with -> returns to single curve and 1 row.
    p.uncheck('#compare');settle(p)
    check('unchecking Compare hides curve B and row B',p.evaluate('dmgLineB.hasAttribute("hidden")&&dmgDotB.hasAttribute("hidden")&&damageStats.tBodies[0].rows.length===1'))
    # Playing live advances playhead smoothly.
    hx0=p.evaluate('parseFloat(dmgHead.getAttribute("x1"))')
    p.click('#play');p.wait_for_timeout(700)
    hx1=p.evaluate('parseFloat(dmgHead.getAttribute("x1"))')
    check(f'playing advances chart playhead ({hx0:.1f} -> {hx1:.1f})',hx1>hx0+1)
    p.close()
    # Auto-metric on Rigid-only (spread) and Bent-only (strain).
    pr=b.new_page(viewport={'width':1440,'height':900});note(pr,'damage-auto')
    pr.goto(url+'?scene=reactor&tech=rigid&t=2.0&detail=low');pr.wait_for_function('window.lab');settle(pr)
    rigid_auto=pr.evaluate('document.querySelector("#damageMetric button[aria-checked=true]")?.dataset.metric')
    pr.goto(url+'?scene=reactor&tech=bent&t=2.0&detail=low');pr.wait_for_function('window.lab');settle(pr)
    bent_auto=pr.evaluate('document.querySelector("#damageMetric button[aria-checked=true]")?.dataset.metric')
    check(f'auto-metric picks spread for Rigid ({rigid_auto}) and strain for Bent ({bent_auto})',rigid_auto=='spread' and bent_auto=='strain')
    pr.close()
    # Phone portrait 390x844, 360x740, and landscape 844x390.
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'damage-phone')
    pp.goto(url+'?scene=reactor&tech=live&with=bent&t=2.5&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.locator('#damageSection').scroll_into_view_if_needed();pp.wait_for_timeout(150)
    pp.click('#damageMetric button[data-metric=strain]');pp.wait_for_timeout(120)
    mob=pp.evaluate("""(()=>{
      const btns=[...document.querySelectorAll('#damageMetric button')].map(b=>b.getBoundingClientRect().height);
      const sum=damageDetails.querySelector('summary').getBoundingClientRect().height;
      const ch=damageChart.getBoundingClientRect(),pn=panel.getBoundingClientRect();
      return {minBtn:Math.min(...btns),sum,fits:ch.left>=pn.left-1&&ch.right<=pn.right+1&&ch.width>200,wide:document.documentElement.scrollWidth-innerWidth};
    })()""")
    check(f'phone 390 damage chart fits sheet with >=44px targets and zero overflow ({mob})',
          mob['minBtn']>=44 and mob['sum']>=44 and mob['fits'] and mob['wide']==0 and rows_fn(pp)==2)
    pp.screenshot(path='shots/damage-phone-portrait.png')
    # Vertical touch swipe on chart must not hijack scroll into a scrub; clean touch tap scrubs.
    mbox=pp.locator('#damageChart').bounding_box()
    t_before_swipe=pp.evaluate('lab.state.t')
    pp.evaluate("""([x,y])=>{
      const c=document.getElementById('damageChart');
      c.dispatchEvent(new PointerEvent('pointerdown',{pointerId:7,pointerType:'touch',clientX:x,clientY:y,bubbles:true}));
      c.dispatchEvent(new PointerEvent('pointermove',{pointerId:7,pointerType:'touch',clientX:x+2,clientY:y-48,bubbles:true}));
      c.dispatchEvent(new PointerEvent('pointerup',{pointerId:7,pointerType:'touch',clientX:x+2,clientY:y-48,bubbles:true}));
    }""",[mbox['x']+mbox['width']*0.75,mbox['y']+mbox['height']*0.5])
    pp.wait_for_timeout(120)
    t_after_swipe=pp.evaluate('lab.state.t')
    check(f'phone 390 vertical touch swipe on chart preserves time ({t_before_swipe:.2f} -> {t_after_swipe:.2f})',abs(t_after_swipe-t_before_swipe)<1e-6 and pp.evaluate('getComputedStyle(damageChart).touchAction')=='pan-y')
    pp.touchscreen.tap(mbox['x']+mbox['width']*(34+216*0.45)/256,mbox['y']+mbox['height']*0.45);settle(pp)
    mt=pp.evaluate('lab.state.t')
    check(f'phone 390 chart touch tap scrubs time to {mt:.2f} s',4.5<=mt<=7.5 and 't=' in pp.evaluate('location.search'))
    # Compact 360x740 stays clean.
    pp.set_viewport_size({'width':360,'height':740});pp.wait_for_timeout(200)
    check('phone 360 damage section zero overflow & 2 footer rows',pp.evaluate(wide)==0 and rows_fn(pp)==2)
    # Landscape 844x390.
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(250)
    pp.locator('#damageSection').scroll_into_view_if_needed();pp.wait_for_timeout(150)
    lmob=pp.evaluate("""(()=>{
      const btns=[...document.querySelectorAll('#damageMetric button')].map(b=>b.getBoundingClientRect().height);
      const ch=damageChart.getBoundingClientRect(),pn=panel.getBoundingClientRect();
      return {minBtn:Math.min(...btns),fits:ch.left>=pn.left-1&&ch.right<=pn.right+1,wide:document.documentElement.scrollWidth-innerWidth};
    })()""")
    pp.screenshot(path='shots/damage-phone-landscape.png')
    check(f'landscape 844x390 damage chart fits cleanly ({lmob})',lmob['minBtn']>=36 and lmob['fits'] and lmob['wide']==0 and rows_fn(pp)==1)
    pctx.close()
def cutaway(b):
    """GPU Cutaway (Side/Slice + depth slider + interior bays & gas pressure) on desktop & mobile: toggle, mode/depth, idle wake/settle, combos, Compare/Curtain, URL sharing, Save PNG."""
    os.makedirs('shots',exist_ok=True)
    rows_fn=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    # Desktop 1440x900
    ctx=b.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
    p=ctx.new_page();note(p,'cutaway-desk')
    errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    p.goto(url+'?scene=reactor&t=0.8&detail=low');p.wait_for_function('window.lab');settle(p)
    p.wait_for_timeout(1100)
    init=p.evaluate("""({
      on:lab.state.cutaway,axis:lab.state.cutAxis,depth:lab.state.cutDepth,
      chk:cutaway.checked,ctrlHid:cutControls.hidden,
      u:[lab.stage.u.uCut.value.x,lab.stage.u.uCut.value.y,lab.stage.u.uCut.value.z,lab.stage.u.uCut.value.w],
      q:location.search,wide:document.documentElement.scrollWidth-innerWidth
    })""")
    check(f'desktop Cutaway off by default ({init})',not init['on'] and not init['chk'] and init['ctrlHid'] and init['u']==[0,0,0,0] and 'cut=' not in init['q'] and init['wide']==0)
    # Baseline Save PNG with Cutaway OFF
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_off='shots/cutaway-desk-png-off.png';dl.value.save_as(f_off)
    p.evaluate("""(()=>{
      window.__cRenders=0;
      const orig=lab.stage.render.bind(lab.stage);
      lab.stage.render=function(...a){window.__cRenders++;return orig(...a);};
    })()""")
    t0=p.evaluate('lab.state.t')
    tris_off=p.evaluate('lab.views[0].model.triangles')
    # Toggle Cutaway ON while paused & settled -> wakes render, reveals controls, draws all bays, updates URL, settles to 0 renders.
    p.locator('#cutaway').scroll_into_view_if_needed();p.wait_for_timeout(80)
    p.evaluate('window.__cRenders=0')
    p.check('#cutaway');p.wait_for_timeout(200)
    on_st=p.evaluate("""({
      on:lab.state.cutaway,chk:cutaway.checked,ctrlHid:cutControls.hidden,
      sideChk:document.querySelector('#cutAxis button[data-axis=side]').getAttribute('aria-checked'),
      sliceChk:document.querySelector('#cutAxis button[data-axis=slice]').getAttribute('aria-checked'),
      depth:lab.state.cutDepth,out:cutDepthOut.textContent,
      u:[lab.stage.u.uCut.value.x,lab.stage.u.uCut.value.y,lab.stage.u.uCut.value.z,lab.stage.u.uCut.value.w],
      tris:lab.views[0].model.triangles,q:location.search,t:lab.state.t,play:lab.state.playing,renders:window.__cRenders
    })""")
    p.evaluate('window.__cRenders=0');p.wait_for_timeout(600)
    settled=p.evaluate('window.__cRenders')
    check(f'desktop Cutaway on wakes ({on_st["renders"]}), settles ({settled}), draws all bays ({tris_off}->{on_st["tris"]}), syncs URL/UI',
          on_st['on'] and on_st['chk'] and not on_st['ctrlHid'] and on_st['sideChk']=='true' and on_st['sliceChk']=='false'
          and on_st['depth']==55 and on_st['out']=='55 %' and on_st['u'][2]==1 and on_st['tris']>tris_off
          and 'cut=side' in on_st['q'] and abs(on_st['t']-t0)<1e-6 and not on_st['play'] and on_st['renders']>=1 and settled==0)
    p.screenshot(path='shots/cutaway-desk-side.png')
    # Save PNG with Cutaway ON -> differs clearly from OFF baseline, and zero magenta pixels from negative fire light.
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_side='shots/cutaway-desk-png-side.png';dl.value.save_as(f_side)
    ws,hs,bs,rs=read_png(f_side);diff_side=png_diff_ratio(f_off,f_side)
    mags=sum(1 for row in rs for x in range(0,ws*bs,bs) if row[x]>120 and row[x+2]>100 and row[x+1]<60)
    check(f'desktop Save PNG reflects Side cutaway (diff={diff_side:.4f}, magenta={mags})',png_nonblank(ws,hs,bs,rs) and diff_side>0.02 and mags==0)
    # Switch plane to Slice & test keyboard arrow navigation in #cutAxis without stepping time.
    p.evaluate('window.__cRenders=0')
    p.click('#cutAxis button[data-axis=slice]');p.wait_for_timeout(180)
    sl_st=p.evaluate("({axis:lab.state.cutAxis,u:[lab.stage.u.uCut.value.x,lab.stage.u.uCut.value.z],q:location.search,t:lab.state.t,renders:window.__cRenders})")
    p.focus('#cutAxis button[data-axis=slice]');p.keyboard.press('ArrowLeft');p.wait_for_timeout(100)
    kb_back=p.evaluate('({axis:lab.state.cutAxis,t:lab.state.t})')
    p.keyboard.press('ArrowRight');p.wait_for_timeout(100)
    kb_fwd=p.evaluate('({axis:lab.state.cutAxis,t:lab.state.t})')
    check(f'Slice mode & radiogroup keyboard navigation preserve moment ({sl_st})',
          sl_st['axis']=='slice' and sl_st['u']==[1,0] and 'cut=slice' in sl_st['q'] and abs(sl_st['t']-t0)<1e-6 and sl_st['renders']>=1
          and kb_back['axis']=='side' and kb_fwd['axis']=='slice' and abs(kb_fwd['t']-t0)<1e-6)
    # Adjust depth slider -> wakes render, updates output, uniform, URL, and Save PNG differs from Side.
    p.evaluate('window.__cRenders=0')
    slide(p,'cutDepth',35);p.wait_for_timeout(200)
    dp_st=p.evaluate("({depth:lab.state.cutDepth,out:cutDepthOut.textContent,w:lab.stage.u.uCut.value.w,q:location.search,renders:window.__cRenders})")
    p.evaluate('window.__cRenders=0');p.wait_for_timeout(500)
    dp_still=p.evaluate('window.__cRenders')
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_slice='shots/cutaway-desk-png-slice.png';dl.value.save_as(f_slice)
    diff_slice=png_diff_ratio(f_side,f_slice)
    check(f'Cut depth slider updates uniform/output/URL, wakes ({dp_st["renders"]}), settles ({dp_still}), PNG diff={diff_slice:.4f}',
          dp_st['depth']==35 and dp_st['out']=='35 %' and dp_st['w']>150 and 'cut=slice-35' in dp_st['q'] and dp_st['renders']>=1 and dp_still==0 and diff_slice>0.02)
    p.screenshot(path='shots/cutaway-desk-slice.png')
    # Combos: Cutaway + Show strain + Show plates
    p.click('#cutAxis button[data-axis=side]');slide(p,'cutDepth',55);p.wait_for_timeout(150)
    p.check('#stress');p.check('#plates');p.wait_for_timeout(180)
    combo=p.evaluate("({cut:lab.state.cutaway,stress:lab.state.stress,plates:lab.state.plates,q:location.search})")
    check(f'Cutaway combines cleanly with Show strain and Show plates ({combo})',
          combo['cut'] and combo['stress'] and combo['plates'] and 'cut=side' in combo['q'] and 'stress=1' in combo['q'] and 'plates=1' in combo['q'])
    p.uncheck('#stress');p.uncheck('#plates');p.wait_for_timeout(120)
    # Compare with (Side by side and Curtain) across techniques: Cutaway affects BOTH halves in Save PNG.
    p.locator('#compare').set_checked(True);p.select_option('#other','bent');settle(p)
    p.screenshot(path='shots/cutaway-desk-split.png')
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_cmp_on='shots/cutaway-desk-cmp-on.png';dl.value.save_as(f_cmp_on)
    p.uncheck('#cutaway');p.wait_for_timeout(150)
    with p.expect_download(timeout=15000) as dl:p.click('#savePng')
    f_cmp_off='shots/cutaway-desk-cmp-off.png';dl.value.save_as(f_cmp_off)
    wc,hc,_,_=read_png(f_cmp_on)
    dl_cmp=png_diff_ratio(f_cmp_off,f_cmp_on,0,wc//2);dr_cmp=png_diff_ratio(f_cmp_off,f_cmp_on,wc//2,wc)
    check(f'Compare Side by side Save PNG shows Cutaway on both halves (L={dl_cmp:.4f}, R={dr_cmp:.4f})',dl_cmp>0.02 and dr_cmp>0.02)
    # Curtain mode + Copy link with non-default depth -> reopen restores exact Cutaway + Curtain + moment.
    p.check('#cutaway');slide(p,'cutDepth',40);p.click('#compareMode button[data-mode=curtain]');p.wait_for_timeout(200)
    p.screenshot(path='shots/cutaway-desk-curtain.png')
    p.click('#share');p.wait_for_timeout(120)
    clip=p.evaluate('navigator.clipboard.readText()')
    check(f'Copy link carries cut=side-40 and wipe=1 ({clip})','cut=side-40' in clip and 'wipe=1' in clip and 'with=bent' in clip)
    p2=ctx.new_page();note(p2,'cutaway-link');p2.on('pageerror',lambda e:errs.append(str(e)))
    p2.goto(clip);p2.wait_for_function('window.lab');settle(p2)
    re=p2.evaluate("({on:lab.state.cutaway,axis:lab.state.cutAxis,depth:lab.state.cutDepth,ctrlHid:cutControls.hidden,wipe:lab.state.wipe,u:[lab.stage.u.uCut.value.x,lab.stage.u.uCut.value.z,lab.stage.u.uCut.value.w],tech:lab.views.map(v=>v.tech),t:lab.state.t,runs:lab.views.map(v=>v.run.t),play:lab.state.playing})")
    check(f'reopened ?cut=side-40 link restores Cutaway + Curtain paused ({re})',
          re['on'] and re['axis']=='side' and re['depth']==40 and not re['ctrlHid'] and re['wipe']
          and re['u'][1]==1 and abs(re['u'][2]-30)<0.1 and re['tech']==['live','bent'] and not re['play']
          and all(abs(r-t0)<1e-6 for r in [re['t'],*re['runs']]))
    # Reset hull preserves Cutaway; Rigid & Baked work cleanly; pre-tear bay gas pressure is 0 before t=0 and >0.5 at t=0.15.
    slide(p2,'size',75);p2.wait_for_timeout(120);p2.click('#resetHull');p2.wait_for_timeout(200)
    check('Reset hull preserves Cutaway state',p2.evaluate('lab.state.cutaway&&lab.state.cutAxis==="side"&&lab.state.cutDepth===40') and 'cut=side-40' in p2.evaluate('location.search'))
    p2.goto(url+'?scene=reactor&tech=baked&with=rigid&cut=1&t=0.15&detail=low');p2.wait_for_function('window.lab');settle(p2)
    br=p2.evaluate("({on:lab.state.cutaway,axis:lab.state.cutAxis,depth:lab.state.cutDepth,tech:lab.views.map(v=>v.tech),gasA:Math.max(...lab.views[0].model.gas),gasB:Math.max(...lab.views[1].model.gas),trisA:lab.views[0].model.triangles,trisB:lab.views[1].model.triangles})")
    check(f'Baked + Rigid with ?cut=1 at t=0.15 shows interior bays & Baked gas pressure ({br})',
          br['on'] and br['axis']=='side' and br['depth']==55 and br['tech']==['baked','rigid'] and br['gasA']>0.5 and br['gasB']==0 and br['trisA']>100000 and br['trisB']==br['trisA'])
    p2.goto(url+'?scene=reactor&cut=side&t=-0.5&detail=low');p2.wait_for_function('window.lab');settle(p2)
    pre=p2.evaluate('({gas:Math.max(...lab.views[0].model.gas),tris:lab.views[0].model.triangles})')
    check(f'pre-ignition t=-0.5 has zero gas glow and draws all interior bays ({pre})',pre['gas']==0 and pre['tris']>100000)
    for badq in ('cut=0','cut=false','cut=bogus'):
        p2.goto(url+f'?{badq}&detail=low');p2.wait_for_function('window.lab');p2.wait_for_timeout(120)
        check(f'?{badq} keeps Cutaway off',not p2.evaluate('lab.state.cutaway') and 'cut=' not in p2.evaluate('location.search'))
    p2.close();ctx.close()
    # Phone 390x844 portrait and 844x390 landscape
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,accept_downloads=True)
    pp=pctx.new_page();note(pp,'cutaway-phone');pp.on('pageerror',lambda e:errs.append(str(e)))
    pp.goto(url+'?scene=reactor&t=0.8&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.locator('#cutaway').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    with pp.expect_download(timeout=15000) as dl:pp.tap('#savePng')
    pf_off='shots/cutaway-phone-off.png';dl.value.save_as(pf_off)
    pp.locator('label.check:has(#cutaway)').tap();pp.wait_for_timeout(200)
    pp.locator('#cutDepth').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    pst=pp.evaluate("""({
      on:lab.state.cutaway,chk:cutaway.checked,ctrlHid:cutControls.hidden,q:location.search,
      wide:document.documentElement.scrollWidth-innerWidth,
      chkH:document.querySelector('label.check:has(#cutaway)').getBoundingClientRect().height,
      btnH:Math.min(...[...document.querySelectorAll('#cutAxis button')].map(b=>b.getBoundingClientRect().height))
    })""")
    check(f'phone 390 Cutaway toggle, >=44px targets, zero overflow ({pst})',
          pst['on'] and pst['chk'] and not pst['ctrlHid'] and 'cut=side' in pst['q'] and pst['chkH']>=44 and pst['btnH']>=44 and pst['wide']==0 and rows_fn(pp)==2)
    pp.screenshot(path='shots/cutaway-phone-open.png')
    with pp.expect_download(timeout=15000) as dl:pp.tap('#savePng')
    pf_on='shots/cutaway-phone-on.png';dl.value.save_as(pf_on)
    pdiff=png_diff_ratio(pf_off,pf_on)
    check(f'phone 390 Save PNG includes Cutaway (diff={pdiff:.4f})',pdiff>0.02)
    pp.tap('#closePanel');pp.wait_for_timeout(300)
    pp.screenshot(path='shots/cutaway-phone-portrait.png')
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(300)
    pp.tap('#more');pp.wait_for_timeout(300)
    pp.locator('#cutDepth').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    pl=pp.evaluate("""({
      chkH:document.querySelector('label.check:has(#cutaway)').getBoundingClientRect().height,
      btnH:Math.min(...[...document.querySelectorAll('#cutAxis button')].map(b=>b.getBoundingClientRect().height)),
      wide:document.documentElement.scrollWidth-innerWidth
    })""")
    pp.screenshot(path='shots/cutaway-phone-landscape.png')
    check(f'phone 844x390 landscape Cutaway >=36px targets, zero overflow, 1 footer row ({pl})',pl['chkH']>=36 and pl['btnH']>=36 and pl['wide']==0 and rows_fn(pp)==1)
    check(f'zero page errors during cutaway suite ({errs})',len(errs)==0)
    pctx.close()
def materials(b):
    """Material presets (Steel / Armour / Glass / Alloy) and Damage over time CSV export (0 idle renders) on desktop & mobile."""
    os.makedirs('shots',exist_ok=True)
    rows_fn=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    hook="""()=>{if(window._matHooked)return;window._matHooked=true;window._mc={render:0};
      const R=lab.stage.render.bind(lab.stage);lab.stage.render=(...a)=>{window._mc.render++;return R(...a);};}"""
    mstate="()=>({str:lab.state.strength,duc:lab.state.ductility,sOut:strengthOut.textContent,dOut:ductilityOut.textContent,pressed:[...document.querySelectorAll('#materials button')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.material),dis:[...document.querySelectorAll('#materials button')].every(b=>b.getAttribute('aria-disabled')==='true'),resetDis:resetHull.getAttribute('aria-disabled')==='true',play:lab.state.playing,t:lab.state.t,qs:location.search})"
    errs=[]
    # Desktop 1440x900
    ctx=b.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
    p=ctx.new_page();note(p,'materials-desk');p.on('pageerror',lambda e:errs.append(str(e)))
    p.goto(url+'?scene=reactor&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    p.wait_for_timeout(1000);p.evaluate(hook)
    init=p.evaluate("""({
      role:document.getElementById('materials').getAttribute('role'),
      label:document.getElementById('materials').getAttribute('aria-label'),
      names:[...document.querySelectorAll('#materials button')].map(b=>b.textContent),
      wide:document.documentElement.scrollWidth-innerWidth
    })""")
    s0=p.evaluate(mstate)
    check(f'desktop default material is Steel ({init}, {s0})',
          init['role']=='group' and init['label']=='Material preset' and init['names']==['Steel','Armour','Glass','Alloy']
          and init['wide']==0 and s0['pressed']==['steel'] and s0['str']==50 and s0['duc']==50 and s0['resetDis'] and not s0['dis'])
    # Export CSV in single view while paused & settled -> 0 idle WebGL renders!
    p.locator('#exportCsv').scroll_into_view_if_needed();p.wait_for_timeout(80)
    p.evaluate('window._mc.render=0')
    with p.expect_download(timeout=15000) as dl:p.click('#exportCsv')
    f1='shots/deform-reactor-live.csv';dl.value.save_as(f1)
    btn_saved=p.evaluate("({txt:exportCsv.textContent,lbl:exportCsv.getAttribute('aria-label'),cls:exportCsv.classList.contains('saved'),ann:announced.textContent,r:window._mc.render})")
    p.wait_for_timeout(650)
    r_after=p.evaluate('window._mc.render')
    csv1=open(f1,encoding='utf-8').read().strip().splitlines()
    last1=csv1[-1].split(',')
    check(f'desktop single CSV export filename, Saved feedback, 0 idle renders ({dl.value.suggested_filename}, rows={len(csv1)}, r={btn_saved["r"]}/{r_after})',
          dl.value.suggested_filename=='deform-reactor-live.csv' and btn_saved['txt']=='Saved'
          and btn_saved['lbl']=='CSV saved' and btn_saved['cls'] and btn_saved['ann']=='CSV saved'
          and btn_saved['r']==0 and r_after==0 and csv1[0]=='time_s,tears,peak_strain,spread'
          and len(csv1)>20 and abs(float(last1[0])-2.5)<0.08 and int(last1[1])>50 and float(last1[2])>0.1 and float(last1[3])>1.0)
    # Length scaling stretches time_s in CSV without changing damage values.
    slide(p,'size',80);p.wait_for_timeout(120)
    with p.expect_download(timeout=15000) as dl_len:p.click('#exportCsv')
    f_len='shots/deform-reactor-live-long.csv';dl_len.value.save_as(f_len)
    csv_len=open(f_len,encoding='utf-8').read().strip().splitlines()
    last_len=csv_len[-1].split(',')
    len_scale=p.evaluate('(Math.round(1200*5**((lab.state.size-50)/50)/10)*10)/1200')
    check(f'CSV time_s scales with hull length ({last1[0]} -> {last_len[0]}, x{len_scale:.2f})',
          len(csv_len)==len(csv1) and abs(float(last_len[0])-float(last1[0])*len_scale)<0.01 and last_len[1:]==last1[1:])
    slide(p,'size',50);p.wait_for_timeout(80)
    # Compare with Bent -> A/B CSV export at 0 idle renders!
    p.check('#compare');p.select_option('#other','bent');settle(p)
    p.wait_for_timeout(1000);p.evaluate('window._mc.render=0')
    with p.expect_download(timeout=15000) as dl2:p.click('#exportCsv')
    f2='shots/deform-reactor-live-vs-bent.csv';dl2.value.save_as(f2)
    p.wait_for_timeout(650)
    r_ab=p.evaluate('window._mc.render')
    csv2=open(f2,encoding='utf-8').read().strip().splitlines()
    last2=csv2[-1].split(',')
    check(f'desktop A/B CSV export (Live vs Bent) has 7 columns, empty bent_tears, 0 idle renders ({dl2.value.suggested_filename}, r={r_ab})',
          dl2.value.suggested_filename=='deform-reactor-live-vs-bent.csv' and r_ab==0
          and csv2[0]=='time_s,live_tears,live_peak_strain,live_spread,bent_tears,bent_peak_strain,bent_spread'
          and len(csv2)>20 and len(last2)==7 and int(last2[1])>50 and last2[4]=='' and float(last2[5])>0.05 and float(last2[6])>1.0)
    # Capture desktop screenshot showing Damage over time + Export CSV + Hull + Material presets together.
    p.locator('#materials').scroll_into_view_if_needed();p.wait_for_timeout(100)
    p.screenshot(path='shots/materials-desk-csv.png')
    p.uncheck('#compare');settle(p)
    # Click Armour, Glass, Alloy presets -> sliders, URL, Reset hull, restart.
    for key,exp_s,exp_d,exp_so,exp_do in (
        ('armour',80,45,'2.30×','18 %'),
        ('glass',40,12,'0.76×','8 %'),
        ('alloy',28,82,'0.54×','42 %'),
    ):
        p.click(f'#materials button[data-material={key}]');p.wait_for_timeout(150)
        st=p.evaluate(mstate)
        check(f'desktop preset {key} sets {exp_s}/{exp_d}, restarts, syncs URL & Reset hull ({st})',
              st['pressed']==[key] and st['str']==exp_s and st['duc']==exp_d and st['sOut']==exp_so and st['dOut']==exp_do
              and not st['resetDis'] and st['play'] and st['t']<0 and f'strength={exp_s}' in st['qs'] and f'ductility={exp_d}' in st['qs'])
    p.screenshot(path='shots/materials-desk-alloy.png')
    # Active material preset keeps orange-tinted background even under hover.
    alloy_bg=p.evaluate('getComputedStyle(document.querySelector("#materials button[data-material=alloy]")).backgroundColor')
    check(f'hovered active material keeps orange tint ({alloy_bg})','240, 122, 53' in alloy_bg)
    # Manual drag on strength slider un-presses preset; dragging back re-presses it.
    slide(p,'strength',29);p.wait_for_timeout(60)
    unp=p.evaluate(mstate)
    slide(p,'strength',28);p.wait_for_timeout(60)
    rep=p.evaluate(mstate)
    check(f'manual slider drag un-presses Alloy and returning re-presses it ({unp["pressed"]} -> {rep["pressed"]})',
          unp['pressed']==[] and rep['pressed']==['alloy'])
    # Reset hull restores Steel (50/50) and clears URL params.
    p.click('#resetHull');p.wait_for_timeout(150)
    rst=p.evaluate(mstate)
    check(f'Reset hull restores Steel (50/50) and clears strength/ductility URL params ({rst})',
          rst['pressed']==['steel'] and rst['str']==50 and rst['duc']==50 and rst['resetDis']
          and 'strength=' not in rst['qs'] and 'ductility=' not in rst['qs'])
    # Opening URL with Glass values highlights Glass; Rigid-only disables #materials, Bent enables it.
    p.goto(url+'?scene=reactor&strength=40&ductility=12&detail=low&t=1.2');p.wait_for_function('window.lab');settle(p)
    g_url=p.evaluate(mstate)
    check(f'URL ?strength=40&ductility=12 highlights Glass ({g_url["pressed"]})',g_url['pressed']==['glass'] and not g_url['resetDis'])
    p.click('#techniques button[data-tech=rigid]');p.wait_for_timeout(150)
    rig=p.evaluate(mstate)
    p.click('#materials button[data-material=armour]',force=True);p.wait_for_timeout(100)
    rig_after=p.evaluate(mstate)
    p.click('#techniques button[data-tech=bent]');p.wait_for_timeout(150)
    bnt=p.evaluate(mstate)
    check(f'Rigid disables material presets cleanly and Bent re-enables them (rig={rig["dis"]}, bnt={bnt["dis"]})',
          rig['dis'] and rig_after['str']==40 and rig_after['duc']==12 and not bnt['dis'])
    p.close();ctx.close()
    # Phone portrait 390x844, 360x740 and landscape 844x390
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,accept_downloads=True)
    pp=pctx.new_page();note(pp,'materials-phone');pp.on('pageerror',lambda e:errs.append(str(e)))
    pp.goto(url+'?scene=reactor&tech=live&with=bent&t=2.0&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.wait_for_timeout(900);pp.evaluate(hook)
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.locator('#exportCsv').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    pp.evaluate('window._mc.render=0')
    with pp.expect_download(timeout=15000) as mdl:pp.tap('#exportCsv')
    mf='shots/phone-deform.csv';mdl.value.save_as(mf)
    pp.wait_for_timeout(450)
    m_csv_r=pp.evaluate('window._mc.render')
    pp.locator('#materials').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    mob=pp.evaluate("""({
      matH:Math.min(...[...document.querySelectorAll('#materials button')].map(b=>b.getBoundingClientRect().height)),
      csvH:exportCsv.getBoundingClientRect().height,
      wide:document.documentElement.scrollWidth-innerWidth
    })""")
    check(f'phone 390 CSV export (0 idle renders) & >=44px touch targets ({mob}, r={m_csv_r})',
          mdl.value.suggested_filename=='deform-reactor-live-vs-bent.csv' and m_csv_r==0
          and mob['matH']>=44 and mob['csvH']>=44 and mob['wide']==0 and rows_fn(pp)==2)
    pp.tap('#materials button[data-material=glass]');pp.wait_for_timeout(200)
    mg=pp.evaluate(mstate)
    glass_bg=pp.evaluate('getComputedStyle(document.querySelector("#materials button[data-material=glass]")).backgroundColor')
    pp.screenshot(path='shots/materials-phone-portrait.png')
    pp.locator('#resetHull').scroll_into_view_if_needed();pp.wait_for_timeout(100)
    pp.tap('#resetHull');pp.wait_for_timeout(200)
    mr=pp.evaluate(mstate)
    check(f'phone 390 Glass tap (orange bg={glass_bg}) and Reset hull -> Steel ({mg["pressed"]} -> {mr["pressed"]})',
          mg['pressed']==['glass'] and '240, 122, 53' in glass_bg and mg['str']==40 and mg['duc']==12 and mr['pressed']==['steel'] and mr['resetDis'])
    pp.set_viewport_size({'width':360,'height':740});pp.wait_for_timeout(200)
    check('phone 360 materials + CSV zero overflow & 2 footer rows',pp.evaluate(wide)==0 and rows_fn(pp)==2)
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(250)
    pp.locator('#materials').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    lm=pp.evaluate("""({
      matH:Math.min(...[...document.querySelectorAll('#materials button')].map(b=>b.getBoundingClientRect().height)),
      csvH:exportCsv.getBoundingClientRect().height,
      wide:document.documentElement.scrollWidth-innerWidth
    })""")
    pp.screenshot(path='shots/materials-phone-landscape.png')
    check(f'phone 844x390 landscape >=36px targets, zero overflow, 1 footer row ({lm})',
          lm['matH']>=36 and lm['csvH']>=36 and lm['wide']==0 and rows_fn(pp)==1)
    check(f'zero page errors during materials suite ({errs})',len(errs)==0)
    pctx.close()
def loop(b):
    """Loop mode: toggle with 0 idle renders, seamless wrap at clip end (single, Baked, Curtain compare), URL sharing, Reset hull/tech/compare preservation, and responsive layouts."""
    os.makedirs('shots',exist_ok=True)
    rows_fn=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    hook="""()=>{if(window._loopHooked)return;window._loopHooked=true;window._lc={render:0,raf:0};
      const R=lab.stage.render.bind(lab.stage);lab.stage.render=(...a)=>{window._lc.render++;return R(...a);};
      const origRaf=window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame=cb=>{window._lc.raf++;return origRaf(cb);};}"""
    errs=[]
    # Desktop 1440x900
    ctx=b.new_context(viewport={'width':1440,'height':900},permissions=['clipboard-read','clipboard-write'])
    p=ctx.new_page();note(p,'loop-desk');p.on('pageerror',lambda e:errs.append(str(e)))
    p.goto(url+'?scene=reactor&pace=real&speed=100&detail=low&t=14.4');p.wait_for_function('window.lab');settle(p)
    p.wait_for_timeout(800);p.evaluate(hook)
    # Default off + side-by-side layout next to Cutaway + 0 idle renders when toggling while paused.
    init=p.evaluate("""(()=>{
      const c=document.querySelector('label.check:has(#cutaway)').getBoundingClientRect();
      const l=document.querySelector('label.check:has(#loop)').getBoundingClientRect();
      return {on:lab.state.loop,chk:loop.checked,qs:location.search,sameRow:Math.abs(c.top-l.top)<2,noOverlap:c.right<=l.left+1,wide:document.documentElement.scrollWidth-innerWidth};
    })()""")
    check(f'desktop Loop off by default beside Cutaway, zero overflow ({init})',
          not init['on'] and not init['chk'] and 'loop=' not in init['qs'] and init['sameRow'] and init['noOverlap'] and init['wide']==0)
    # Playing to end with Loop OFF stops at def.end as before.
    p.click('#play')
    p.wait_for_function('!lab.state.playing',timeout=15000)
    off_end=p.evaluate('({t:lab.state.t,end:lab.scenarios[lab.state.scene].end,play:lab.state.playing})')
    check(f'Loop off stops at clip end ({off_end})',not off_end['play'] and off_end['t']>=off_end['end']-0.01)
    # Wait for idle settle, then toggle Loop ON via checkbox & lab.loop() -> 0 idle WebGL renders!
    p.wait_for_timeout(800);p.evaluate('window._lc.render=0')
    p.locator('#loop').scroll_into_view_if_needed();p.wait_for_timeout(80)
    p.check('#loop');p.wait_for_timeout(450)
    t1=p.evaluate("({on:lab.state.loop,chk:loop.checked,qs:location.search,play:lab.state.playing,r:window._lc.render})")
    api_off=p.evaluate("lab.loop(false)")
    p.wait_for_timeout(150)
    api_on=p.evaluate("lab.loop(true)")
    p.wait_for_timeout(200)
    r_idle=p.evaluate('window._lc.render')
    check(f'toggling Loop while paused updates URL and stays at 0 idle renders ({t1}, r={r_idle})',
          t1['on'] and t1['chk'] and 'loop=1' in t1['qs'] and not t1['play'] and t1['r']==0 and api_off is False and api_on is True and r_idle==0)
    # Single view automatic loop wrap at def.end, preserving View instance (zero GPU re-alloc), camera, Cutaway, Alloy, Show strain/plates, single rAF!
    p.goto(url+'?scene=reactor&pace=real&speed=100&detail=low&cut=side-45&stress=1&plates=1&strength=28&ductility=82&loop=1&t=14.4')
    p.wait_for_function('window.lab');settle(p)
    p.click('#angles button[data-angle=side]');p.wait_for_timeout(150)
    p.evaluate("window._v0=lab.views[0];window._cam={yaw:lab.orbit.yaw,pitch:lab.orbit.pitch,dist:lab.orbit.dist,preset:lab.orbit.preset,angle:lab.orbit.angle};")
    p.evaluate(hook)
    p.click('#play')
    # Wait for wrap back into negative pre-blast time (< 0), then advance past t > 0.3 on loop 2.
    p.wait_for_function('lab.state.playing&&lab.state.t<0',timeout=15000)
    p.wait_for_function('lab.state.playing&&lab.state.t>0.3',timeout=15000)
    p.evaluate('window._lc.raf=0')
    p.wait_for_timeout(400)
    single=p.evaluate("""({
      sameView:lab.views[0]===window._v0,play:lab.state.playing,t:lab.state.t,runT:lab.views[0].run.t,
      replayed:Boolean(lab.views[0].run.replayed),
      camSame:lab.orbit.yaw===window._cam.yaw&&lab.orbit.pitch===window._cam.pitch&&lab.orbit.dist===window._cam.dist&&lab.orbit.preset==='side'&&lab.orbit.angle==='side',
      keep:lab.state.loop&&lab.state.cutaway&&lab.state.cutDepth===45&&lab.state.stress&&lab.state.plates&&lab.state.strength===28&&lab.state.ductility===82,
      raf:window._lc.raf
    })""")
    check(f'single view wraps cleanly without reallocating View or losing camera/options ({single})',
          single['sameView'] and single['play'] and single['t']>0.3 and abs(single['runT']-single['t'])<0.1
          and single['replayed'] and single['camSame'] and single['keep'] and 1<=single['raf']<=45)
    # Pause while looping -> settles to 0 idle renders!
    p.click('#play');p.wait_for_timeout(1100);p.evaluate('window._lc.render=0');p.wait_for_timeout(600)
    paused_r=p.evaluate('({play:lab.state.playing,r:window._lc.render,qs:location.search})')
    check(f'pausing during Loop settles to 0 idle renders and syncs loop=1&t= ({paused_r})',
          not paused_r['play'] and paused_r['r']==0 and 'loop=1' in paused_r['qs'] and 't=' in paused_r['qs'])
    # Cinematic pace resets untouched orbit.idle on wrap so Quarter framing stays centered on lap 2+, while dragged camera (orbit.held) stays put.
    p.goto(url+'?scene=collision&pace=cinematic&speed=100&detail=low&loop=1&t=16.5')
    p.wait_for_function('window.lab');settle(p)
    p.evaluate('lab.orbit.idle=18;')
    p.click('#play')
    p.wait_for_function('lab.state.playing&&lab.state.t<0',timeout=15000)
    cine=p.evaluate('({idle:lab.orbit.idle,held:lab.orbit.held,angle:lab.orbit.angle,t:lab.state.t})')
    check(f'Cinematic loop resets untouched orbit.idle on wrap ({cine})',not cine['held'] and cine['angle']=='quarter' and cine['idle']<2 and cine['t']<0)
    p.goto(url+'?scene=collision&pace=cinematic&speed=100&detail=low&loop=1&t=16.5')
    p.wait_for_function('window.lab');settle(p)
    p.mouse.move(500,400);p.mouse.down();p.mouse.move(580,370,steps=5);p.mouse.up();p.wait_for_timeout(100)
    p.evaluate('window._dragged={yaw:lab.orbit.yaw,pitch:lab.orbit.pitch,idle:lab.orbit.idle,held:lab.orbit.held};')
    p.click('#play')
    p.wait_for_function('lab.state.playing&&lab.state.t<0',timeout=15000)
    dragged=p.evaluate('({held:lab.orbit.held,same:lab.orbit.yaw===window._dragged.yaw&&lab.orbit.pitch===window._dragged.pitch&&lab.orbit.idle===window._dragged.idle})')
    check(f'Cinematic loop preserves user-dragged camera across wrap ({dragged})',dragged['held'] and dragged['same'])
    # Compare Curtain mode (Live vs Bent) + Cutaway + Show plates loops both views together without reallocating!
    p.goto(url+'?scene=reactor&tech=live&with=bent&wipe=1&pace=real&speed=100&detail=low&cut=side&plates=1&loop=1&t=14.4')
    p.wait_for_function('window.lab');settle(p)
    p.evaluate("lab.cut(35);window._va=lab.views[0];window._vb=lab.views[1];")
    p.click('#play')
    p.wait_for_function('lab.state.playing&&lab.state.t<0',timeout=15000)
    p.wait_for_function('lab.state.playing&&lab.state.t>0.3',timeout=15000)
    cmp_res=p.evaluate("""({
      sameViews:lab.views[0]===window._va&&lab.views[1]===window._vb,
      play:lab.state.playing,t:lab.state.t,runs:lab.views.map(v=>v.run.t),
      keep:lab.state.loop&&lab.state.compare&&lab.state.wipe&&lab.state.cut===35&&lab.state.cutaway&&lab.state.plates
    })""")
    check(f'Curtain compare view wraps both views cleanly in lockstep ({cmp_res})',
          cmp_res['sameViews'] and cmp_res['play'] and cmp_res['t']>0.3
          and abs(cmp_res['runs'][0]-cmp_res['runs'][1])<0.05 and cmp_res['keep'])
    p.click('#play');p.wait_for_timeout(200)
    p.locator('#loop').scroll_into_view_if_needed();p.wait_for_timeout(80)
    p.screenshot(path='shots/loop-desk.png')
    # Baked view loops without re-baking!
    p.goto(url+'?scene=reactor&tech=baked&pace=real&speed=100&detail=low&loop=1&t=14.4')
    p.wait_for_function('window.lab');settle(p)
    p.evaluate("window._vbake=lab.views[0];")
    p.click('#play')
    p.wait_for_function('lab.state.playing&&lab.state.t<0',timeout=15000)
    p.wait_for_function('lab.state.playing&&lab.state.t>0.2',timeout=15000)
    bk=p.evaluate("({same:lab.views[0]===window._vbake,ready:lab.views[0].run.ready,noteHid:note.hidden,play:lab.state.playing})")
    check(f'Baked view loops instantaneously without re-baking ({bk})',bk['same'] and bk['ready']==1 and bk['noteHid'] and bk['play'])
    # URL sharing (?loop=1&t=...) + Reset hull + technique switch + Compare with all preserve Loop!
    p.click('#play');p.wait_for_timeout(150);p.click('#share');p.wait_for_timeout(120)
    clip=p.evaluate('navigator.clipboard.readText()')
    p2=ctx.new_page();note(p2,'loop-reopen');p2.on('pageerror',lambda e:errs.append(str(e)))
    p2.goto(clip);p2.wait_for_function('window.lab');settle(p2)
    p2.wait_for_timeout(900);p2.evaluate(hook);p2.evaluate('window._lc.render=0');p2.wait_for_timeout(450)
    re=p2.evaluate("({on:lab.state.loop,chk:loop.checked,play:lab.state.playing,r:window._lc.render,qs:location.search})")
    check(f'reopened ?loop=1&t= link stays paused with Loop checked and 0 idle renders ({re})',
          re['on'] and re['chk'] and not re['play'] and re['r']==0 and 'loop=1' in re['qs'])
    slide(p2,'size',75);p2.wait_for_timeout(100);p2.click('#resetHull');p2.wait_for_timeout(150)
    check('Reset hull preserves Loop',p2.evaluate('lab.state.loop&&loop.checked') and 'loop=1' in p2.evaluate('location.search'))
    p2.click('#techniques button[data-tech=bent]');p2.wait_for_timeout(150)
    check('Technique switch preserves Loop',p2.evaluate('lab.state.loop&&loop.checked') and 'loop=1' in p2.evaluate('location.search'))
    p2.check('#compare');p2.wait_for_timeout(150)
    check('Compare with preserves Loop',p2.evaluate('lab.state.loop&&loop.checked') and 'loop=1' in p2.evaluate('location.search'))
    for badq in ('loop=0','loop=false'):
        p2.goto(url+f'?{badq}&detail=low');p2.wait_for_function('window.lab');p2.wait_for_timeout(100)
        check(f'?{badq} keeps Loop off',not p2.evaluate('lab.state.loop') and 'loop=' not in p2.evaluate('location.search'))
    p2.close();p.close();ctx.close()
    # Phone 390x844 portrait, 360x740, and 844x390 landscape
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'loop-phone');pp.on('pageerror',lambda e:errs.append(str(e)))
    pp.goto(url+'?scene=reactor&t=1.2&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.tap('#more');pp.wait_for_timeout(350)
    pp.locator('#loop').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    pp.locator('label.check:has(#loop)').tap();pp.wait_for_timeout(150)
    pm=pp.evaluate("""(()=>{
      const c=document.querySelector('label.check:has(#cutaway)').getBoundingClientRect();
      const l=document.querySelector('label.check:has(#loop)').getBoundingClientRect();
      return {on:lab.state.loop,chk:loop.checked,qs:location.search,h:l.height,sameRow:Math.abs(c.top-l.top)<2,noOverlap:c.right<=l.left+1,wide:document.documentElement.scrollWidth-innerWidth};
    })()""")
    pp.screenshot(path='shots/loop-phone-portrait.png')
    check(f'phone 390x844 Loop tap, >=44px target, aligned beside Cutaway, zero overflow ({pm})',
          pm['on'] and pm['chk'] and 'loop=1' in pm['qs'] and pm['h']>=44 and pm['sameRow'] and pm['noOverlap'] and pm['wide']==0 and rows_fn(pp)==2)
    pp.set_viewport_size({'width':360,'height':740});pp.wait_for_timeout(200)
    check('phone 360x740 Loop zero overflow & 2 footer rows',pp.evaluate(wide)==0 and rows_fn(pp)==2)
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(250)
    pp.locator('#loop').scroll_into_view_if_needed();pp.wait_for_timeout(120)
    pl=pp.evaluate("""(()=>{
      const c=document.querySelector('label.check:has(#cutaway)').getBoundingClientRect();
      const l=document.querySelector('label.check:has(#loop)').getBoundingClientRect();
      return {h:l.height,sameRow:Math.abs(c.top-l.top)<2,noOverlap:c.right<=l.left+1,wide:document.documentElement.scrollWidth-innerWidth};
    })()""")
    pp.screenshot(path='shots/loop-phone-landscape.png')
    check(f'phone 844x390 landscape Loop >=36px target, aligned beside Cutaway, zero overflow, 1 footer row ({pl})',
          pl['h']>=36 and pl['sameRow'] and pl['noOverlap'] and pl['wide']==0 and rows_fn(pp)==1)
    check(f'zero page errors during loop suite ({errs})',len(errs)==0)
    pctx.close()
def inspect(b):
    """Click/tap hull plates to inspect live strain, tear limit, status, and distance on desktop and mobile."""
    os.makedirs('shots',exist_ok=True)
    errs=[]
    rows_fn=lambda page:len({round(c/16) for c in page.evaluate('[...document.querySelectorAll("footer > *")].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2})')})
    hook="""()=>{
      window._ic={render:0,pose:0};
      const R=lab.stage.render.bind(lab.stage);
      lab.stage.render=(...a)=>{window._ic.render++;return R(...a);};
      for(const v of lab.views){
        if(!v.skin._ih){const P=v.skin.pose.bind(v.skin);v.skin.pose=(...a)=>{window._ic.pose++;return P(...a);};v.skin._ih=1;}
      }
    }"""
    # Desktop 1440x900
    ctx=b.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
    p=ctx.new_page();note(p,'inspect-desk');p.on('pageerror',lambda e:errs.append(str(e)))
    p.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None)
    p.goto(url+'?scene=reactor&t=1.8&detail=low');p.wait_for_function('window.lab');settle(p);p.wait_for_timeout(1100)
    p.screenshot(path='shots/inspect-desk-before.png')
    # Drag-orbit must NOT open the inspector.
    p.mouse.move(570,420);p.mouse.down();p.mouse.move(660,390,steps=5);p.mouse.up();p.wait_for_timeout(350)
    check('drag-orbit does not open inspector',p.evaluate('inspector.hidden&&lab.inspect()===null'))
    p.click('#home');p.wait_for_timeout(150)
    # Single-click hull center (movable scene waits ~250ms so double-click can cancel).
    p.evaluate(hook);p.evaluate('window._ic={render:0,pose:0}')
    p.mouse.click(572,420);p.wait_for_timeout(450)
    d1=p.evaluate("""(()=>{
      const ir=inspector.getBoundingClientRect(),sr=scenes.getBoundingClientRect(),pr=panel.getBoundingClientRect(),fr=document.querySelector('footer').getBoundingClientRect();
      return {
        hidden:inspector.hidden,info:lab.inspect(),id:insId.textContent,status:insStatus.textContent,
        zone:insZone.textContent,strain:insStrain.textContent,limit:insLimit.textContent,heat:insHeat.textContent,
        dist:insDist.textContent,noteHidden:insNote.hidden,renders:window._ic.render,
        noOverlap:ir.right<=pr.left+1&&ir.bottom<=fr.top+1&&ir.top>=sr.bottom-1,
        wide:document.documentElement.scrollWidth-innerWidth,
      };
    })()""")
    p.screenshot(path='shots/inspect-desk-live.png')
    diff_hi=png_diff_ratio('shots/inspect-desk-before.png','shots/inspect-desk-live.png',0,1140)
    check(f'desktop single-click opens inspector with 3D highlight ({d1["id"]}, {d1["status"]}, diff={diff_hi:.4f})',
          not d1['hidden'] and d1['info'] is not None and d1['id'].startswith('Plate #') and
          d1['status'] in ('Intact','Yielded','Torn','Detached') and 'Bay ' in d1['zone'] and
          d1['strain'].endswith('%') and d1['limit'].endswith('%') and d1['heat'].endswith('%') and
          d1['dist'].endswith(' m') and d1['noteHidden'] and d1['renders']>=1 and d1['noOverlap'] and d1['wide']==0 and diff_hi>0.0005)
    # Yielded status stays identical across stepFwd -> stepBack (no frontier-only plastic drift).
    p.evaluate("lab.inspect(229)")
    p.wait_for_timeout(80)
    y0=p.evaluate("insStatus.textContent")
    p.click('#stepFwd');settle(p)
    p.click('#stepBack');settle(p)
    y1=p.evaluate("insStatus.textContent")
    check(f'Yielded plate #230 keeps status after stepFwd/stepBack ({y0} -> {y1})',y0==y1 and y0=='Yielded')
    # Re-select original plate before idle check.
    p.mouse.click(572,420);p.wait_for_timeout(400)
    # Must settle immediately back to 0 idle renders!
    p.wait_for_timeout(700);p.evaluate('window._ic={render:0,pose:0}');p.wait_for_timeout(700)
    idle_on=p.evaluate('({r:window._ic.render,fps:fps.textContent})')
    check(f'paused inspector settles to 0 idle renders ({idle_on})',idle_on['r']==0 and idle_on['fps']=='–')
    # Stepping forward & rewinding to t=0 updates inspector live.
    p.click('#stepFwd');settle(p)
    p.evaluate("const e=document.getElementById('time');e.value=0;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))");settle(p)
    d0=p.evaluate('({status:insStatus.textContent,strain:insStrain.textContent,heat:insHeat.textContent})')
    check(f'rewinding to pre-blast resets inspected plate to Intact 0.0% ({d0})',d0['status']=='Intact' and d0['strain']=='0.0%' and d0['heat']=='0%')
    # Play briefly and verify inspector updates live while playing.
    p.click('#play');p.wait_for_timeout(600);p.click('#play');p.wait_for_timeout(200)
    check('inspector stays open and tracks during playback',not p.evaluate('inspector.hidden') and p.evaluate('lab.inspect()!==null'))
    # H hides HUD + inspector + 3D highlight cleanly in Save PNG.
    p.evaluate("const e=document.getElementById('time');e.value=220;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))");settle(p)
    p.evaluate('document.activeElement?.blur()');p.keyboard.press('h');p.wait_for_timeout(150)
    h_vis=p.evaluate("getComputedStyle(inspector).display")
    with p.expect_download(timeout=15000) as dl:
        p.evaluate('lab.savePng()')
    dl.value.save_as('shots/inspect-plain-png.png')
    p.keyboard.press('h');p.wait_for_timeout(150)
    check(f'H hides inspector card ({h_vis}) and restores on second H',h_vis=='none' and p.evaluate("getComputedStyle(inspector).display!=='none'"))
    # Escape closes inspector and returns to 0 idle renders.
    p.keyboard.press('Escape');p.wait_for_timeout(200)
    check('Escape closes inspector',p.evaluate('inspector.hidden&&lab.inspect()===null'))
    p.wait_for_timeout(700);p.evaluate('window._ic={render:0,pose:0}');p.wait_for_timeout(500)
    check('closed inspector settles to 0 idle renders',p.evaluate('window._ic.render===0'))
    # Click plate, then click empty sky corner -> closes inspector; click plate, then click × -> closes inspector.
    p.mouse.click(572,420);p.wait_for_timeout(400)
    check('re-clicking hull reopens inspector',not p.evaluate('inspector.hidden'))
    p.mouse.click(40,300);p.wait_for_timeout(400)
    check('clicking empty background closes inspector',p.evaluate('inspector.hidden&&lab.inspect()===null'))
    p.mouse.click(572,420);p.wait_for_timeout(400)
    p.click('#closeInspect');p.wait_for_timeout(120)
    check('close × button closes inspector',p.evaluate('inspector.hidden&&lab.inspect()===null'))
    # Also click a torn plate near the blast crater and verify Torn/Detached readout + screenshot.
    torn_pt=p.evaluate("""(()=>{
      const v=lab.views[0],s=v.s,x=v.run.x,q=v.run.q,cam=lab.stage.camera;
      const r=v.rect,dpr=lab.stage.dpr;
      let best=null,bestD=1e9;
      for(let i=0;i<s.Q;i++){
        if(s.kind[i]!==0)continue;
        let open=0;
        for(let e=0;e<4;e++){const m=i*4+e,k=s.next[m];if(k>=0&&(q[m]!==q[k*4+s.nextA[m]]||q[i*4+((e+1)&3)]!==q[k*4+s.nextB[m]]))open++;}
        if(!open)continue;
        const n0=q[i*4]*3,n1=q[i*4+1]*3,n2=q[i*4+2]*3,n3=q[i*4+3]*3;
        const p3=cam.position.clone().set((x[n0]+x[n1]+x[n2]+x[n3])/4,(x[n0+1]+x[n1+1]+x[n2+1]+x[n3+1])/4,(x[n0+2]+x[n1+2]+x[n2+2]+x[n3+2])/4);
        const d=p3.distanceTo(cam.position);
        p3.project(cam);
        if(Math.abs(p3.x)<.85&&Math.abs(p3.y)<.75&&d<bestD){
          const cx=(r[0]+(p3.x*.5+.5)*r[2])/dpr,cy=innerHeight-(r[1]+(p3.y*.5+.5)*r[3])/dpr;
          if(lab.inspectAt(cx,cy)!==null&&['Torn','Detached'].includes(lab.inspect()?.status)){bestD=d;best=[cx,cy];}
        }
      }
      lab.inspect(null);
      return best;
    })()""")
    p.wait_for_timeout(120)
    if torn_pt:
        p.mouse.click(torn_pt[0],torn_pt[1]);p.wait_for_timeout(420)
        ti_torn=p.evaluate('({status:insStatus.textContent,zone:insZone.textContent,strain:insStrain.textContent,heat:insHeat.textContent,bar:insBar.className})')
        p.screenshot(path='shots/inspect-desk-torn.png')
        check(f'clicking torn plate shows Torn/Detached readout ({ti_torn})',ti_torn['status'] in ('Torn','Detached') and 'seam' in ti_torn['zone'])
    else:
        check('found clickable torn plate near blast crater',False)
    p.click('#closeInspect');p.wait_for_timeout(120)
    # Double-click on movable hull still moves strike point and restarts (without opening inspector).
    src_before=p.evaluate('[...lab.scenarios.reactor.source]')
    p.mouse.click(640,415);p.wait_for_timeout(70);p.mouse.click(640,415);p.wait_for_timeout(400)
    dbl=p.evaluate('({src:[...lab.scenarios.reactor.source],hid:inspector.hidden,play:lab.state.playing})')
    check(f'double-click moves strike point and keeps inspector closed ({src_before} -> {dbl["src"]})',
          dbl['src']!=src_before and dbl['hid'] and dbl['play'])
    # Rigid and Bent show explanatory note and valid readout.
    find_hull_pt="""(()=>{
      const v=lab.views[0],r=v.rect,dpr=lab.stage.dpr;
      for(let dy=0;dy<=180;dy+=20)for(let dx=-240;dx<=240;dx+=30){
        for(const sy of dy?[dy,-dy]:[0]){
          const cx=(r[0]+r[2]/2)/dpr+dx,cy=innerHeight-(r[1]+r[3]/2)/dpr+sy;
          if(lab.inspectAt(cx,cy)!==null){lab.inspect(null);return [cx,cy];}
        }
      }
      return null;
    })()"""
    for tech in ('rigid','bent'):
        p.goto(url+f'?scene=reactor&tech={tech}&t=2.0&detail=low');p.wait_for_function('window.lab');settle(p)
        pt=p.evaluate(find_hull_pt);p.wait_for_timeout(120)
        if pt:p.mouse.click(pt[0],pt[1]);p.wait_for_timeout(400)
        ti=p.evaluate('({hid:inspector.hidden,noteHid:insNote.hidden,note:insNote.textContent,limit:insLimit.textContent,meterHid:insMeter.hidden})')
        check(f'{tech} shows plate readout with explanatory note ({ti["limit"]})',
              pt is not None and not ti['hid'] and not ti['noteHid'] and tech.capitalize() in ti['note'] and ti['limit']=='–' and ti['meterHid'])
        if tech=='bent':p.screenshot(path='shots/inspect-desk-bent.png')
    # Compare mode (Side by side + Curtain + Swap): clicking left/right switches tech & dot, no UI overlap across desktop widths.
    p.goto(url+'?scene=reactor&tech=live&with=bent&t=1.8&detail=low');p.wait_for_function('window.lab');settle(p)
    p.mouse.click(286,420);p.wait_for_timeout(400)
    cmp_a=p.evaluate('({tech:lab.inspect()?.tech,twHid:insTechWrap.hidden,swCls:insSw.className,techTxt:insTech.textContent})')
    p.screenshot(path='shots/inspect-desk-compare.png')
    # Check narrow desktop 960px side-by-side: card must NOT overlap #nameB!
    p.set_viewport_size({'width':960,'height':720});p.wait_for_timeout(200)
    ov960=p.evaluate("""(()=>{
      const ir=inspector.getBoundingClientRect(),nb=nameB.getBoundingClientRect(),pr=panel.getBoundingClientRect();
      const overlap=!(ir.right<=nb.left||ir.left>=nb.right||ir.bottom<=nb.top||ir.top>=nb.bottom);
      return {overlap,inside:ir.right<=pr.left+1,ir:[Math.round(ir.left),Math.round(ir.top),Math.round(ir.right),Math.round(ir.bottom)],nb:[Math.round(nb.left),Math.round(nb.top),Math.round(nb.right),Math.round(nb.bottom)]};
    })()""")
    p.screenshot(path='shots/inspect-desk-960-compare.png')
    check(f'desktop 960px side-by-side compare clears #nameB ({ov960})',not ov960['overlap'] and ov960['inside'])
    p.set_viewport_size({'width':1440,'height':900});p.wait_for_timeout(150)
    p.click('#swapCompare');p.wait_for_timeout(150)
    cmp_sw=p.evaluate('({tech:lab.inspect()?.tech,swCls:insSw.className,techTxt:insTech.textContent})')
    p.click('#compareMode button[data-mode=curtain]');p.wait_for_timeout(150)
    p.screenshot(path='shots/inspect-desk-curtain.png')
    check(f'Compare + Swap tracks inspected technique, label and swatch ({cmp_a} -> {cmp_sw})',
          cmp_a['tech']=='live' and not cmp_a['twHid'] and cmp_a['swCls']=='sw a' and cmp_a['techTxt']=='Live' and
          cmp_sw['tech']=='live' and cmp_sw['swCls']=='sw b' and cmp_sw['techTxt']=='Live')
    # Switching detail tier clears selection cleanly (different hull structure s).
    p.select_option('#quality','medium');p.wait_for_timeout(250)
    check('changing detail tier clears stale plate selection',p.evaluate('inspector.hidden&&lab.inspect()===null'))
    # Cutaway lets user inspect interior bulkheads/decks behind the cut plane!
    p.goto(url+'?scene=reactor&cut=side&t=1.5&detail=low');p.wait_for_function('window.lab');settle(p)
    p.mouse.click(572,420);p.wait_for_timeout(400)
    cut_info=p.evaluate('lab.inspect()')
    p.screenshot(path='shots/inspect-desk-cutaway.png')
    check(f'Cutaway picks interior/rear plate cleanly ({cut_info["zone"] if cut_info else None})',cut_info is not None)
    # Slow collision (non-movable -> instant single-click, Ship/Station zone).
    p.goto(url+'?scene=collision&t=2.5&detail=low');p.wait_for_function('window.lab');settle(p)
    col_pt=p.evaluate(find_hull_pt);p.wait_for_timeout(80)
    if col_pt:p.mouse.click(col_pt[0],col_pt[1]);p.wait_for_timeout(80)
    col_info=p.evaluate('lab.inspect()')
    check(f'Slow collision opens immediately and labels Ship/Station ({col_info["zone"] if col_info else None})',
          col_info is not None and (col_info['zone'].startswith('Ship · ') or col_info['zone'].startswith('Station · ')))
    p.close();ctx.close()

    # Phone portrait 390x844, 360x740 and landscape 844x390
    pctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pp=pctx.new_page();note(pp,'inspect-phone');pp.on('pageerror',lambda e:errs.append(str(e)))
    pp.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None)
    pp.goto(url+'?scene=reactor&t=1.8&detail=low');pp.wait_for_function('window.lab');settle(pp);pp.wait_for_timeout(500)
    pp.touchscreen.tap(195,380);pp.wait_for_timeout(450)
    pm=pp.evaluate("""(()=>{
      const ir=inspector.getBoundingClientRect(),hr=document.querySelector('header').getBoundingClientRect(),
            sr=scenes.getBoundingClientRect(),cb=closeInspect.getBoundingClientRect();
      return {
        hid:inspector.hidden,id:insId.textContent,status:insStatus.textContent,
        belowScenes:ir.top>=sr.bottom-1,belowHeader:ir.top>=hr.bottom-1,
        closeMin:Math.min(cb.width,cb.height),wide:document.documentElement.scrollWidth-innerWidth,
      };
    })()""")
    pp.screenshot(path='shots/inspect-phone-390.png')
    check(f'phone 390x844 tap opens inspector cleanly below scenes ({pm})',
          not pm['hid'] and pm['id'].startswith('Plate #') and pm['belowScenes'] and pm['belowHeader'] and pm['closeMin']>=44 and pm['wide']==0 and rows_fn(pp)==2)
    # Opening Controls sheet hides inspector cleanly; closing restores it.
    pp.tap('#more');pp.wait_for_timeout(300)
    check('phone 390 opening Controls hides inspector',pp.evaluate("getComputedStyle(inspector).visibility==='hidden'"))
    pp.tap('#closePanel');pp.wait_for_timeout(300)
    check('phone 390 closing Controls restores inspector',pp.evaluate("getComputedStyle(inspector).visibility==='visible'"))
    # 360x740 narrow phone check
    pp.set_viewport_size({'width':360,'height':740});pp.wait_for_timeout(200)
    check('phone 360x740 inspector zero overflow & 2 footer rows',pp.evaluate(wide)==0 and rows_fn(pp)==2)
    # 844x390 landscape phone check (top-right, clear of header & scenes).
    pp.set_viewport_size({'width':844,'height':390});pp.wait_for_timeout(250)
    pl=pp.evaluate("""(()=>{
      const ir=inspector.getBoundingClientRect(),hr=document.querySelector('header').getBoundingClientRect(),
            sr=scenes.getBoundingClientRect(),cb=closeInspect.getBoundingClientRect();
      return {hid:inspector.hidden,aboveScenes:ir.bottom<=sr.top+1,clearHeader:ir.left>=hr.right-1,closeMin:Math.min(cb.width,cb.height),wide:document.documentElement.scrollWidth-innerWidth};
    })()""")
    pp.screenshot(path='shots/inspect-phone-844.png')
    check(f'phone 844x390 landscape inspector fits cleanly ({pl})',
          not pl['hid'] and pl['aboveScenes'] and pl['clearHeader'] and pl['closeMin']>=36 and pl['wide']==0 and rows_fn(pp)==1)
    # 667x375 landscape compare: inspector clears #nameA/#nameB cleanly!
    pp.goto(url+'?scene=reactor&tech=live&with=bent&t=1.8&detail=low');pp.wait_for_function('window.lab');settle(pp)
    pp.set_viewport_size({'width':667,'height':375});pp.wait_for_timeout(250)
    pp.evaluate('lab.inspect(963,"live")');pp.wait_for_timeout(120)
    pl667=pp.evaluate("""(()=>{
      const ir=inspector.getBoundingClientRect(),na=nameA.getBoundingClientRect(),nb=nameB.getBoundingClientRect(),hr=document.querySelector('header').getBoundingClientRect();
      const ov=(a,b)=>!(a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom);
      return {ovA:ov(ir,na),ovB:ov(ir,nb),ovH:ov(ir,hr),wide:document.documentElement.scrollWidth-innerWidth};
    })()""")
    pp.screenshot(path='shots/inspect-phone-667-compare.png')
    check(f'phone 667x375 landscape compare clears #nameA, #nameB and header ({pl667})',
          not pl667['ovA'] and not pl667['ovB'] and not pl667['ovH'] and pl667['wide']==0)
    # Stacked comparison keeps both hulls clear, even when picking the bottom one.
    pp.set_viewport_size({'width':390,'height':844});pp.wait_for_timeout(250)
    pp.evaluate('lab.inspect(963,"bent")');pp.wait_for_timeout(150)
    ps_bot=pp.evaluate("""(()=>{
      const ir=inspector.getBoundingClientRect(),na=nameA.getBoundingClientRect(),nb=nameB.getBoundingClientRect();
      return {between:ir.top>=na.bottom-1&&ir.bottom<=nb.top+1,source:lab.inspect().tech};
    })()""")
    pp.screenshot(path='shots/inspect-phone-390-compare-bot.png')
    check(f'phone 390x844 bottom pick stays between both labels ({ps_bot})',ps_bot['between'] and ps_bot['source']=='bent')
    pp.tap('#closeInspect');pp.wait_for_timeout(150)
    check('phone tap × closes inspector',pp.evaluate('inspector.hidden&&lab.inspect()===null'))
    check(f'zero page/console errors during inspect suite ({errs})',len(errs)==0)
    pctx.close()
def compare_plate(b):
    """One material plate, two independent poses. Use the actual picks, controls and WebGL passes."""
    os.makedirs('shots',exist_ok=True)
    hook="""()=>{
      window.drawn=[];
      const render=lab.stage.render.bind(lab.stage);
      lab.stage.render=(v,opt)=>{
        drawn.push([v.tech,lab.stage.u.uPick.value,v.outline.visible]);
        render(v,opt);
        const [x,y,w,h]=v.rect,{camera,dpr}=lab.stage,a=v.outline.ringAt;
        const at=camera.position.clone().set(a.x,a.y,a.z).project(camera);
        v.marker=[(x+(at.x+1)*w/2)/dpr,innerHeight-(y+(at.y+1)*h/2)/dpr];
      };
    }"""
    read="""()=>{
      const i=lab.inspect(),r=inspector.getBoundingClientRect(),rows=[...insCompare.rows].map(tr=>[...tr.cells].slice(1).map(c=>c.textContent));
      const marked=lab.views.every(({run,outline:o})=>{
        const centre=[0,1,2].map(m=>[0,1,2,3].reduce((n,k)=>n+run.x[3*run.q[i.index*4+k]+m]/4,0));
        return o.visible&&o.ring.visible&&o.ghost.visible&&centre.every((x,j)=>Math.abs(x-o.ringAt.getComponent(j))<1e-6);
      });
      const fits=r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=document.querySelector('footer').getBoundingClientRect().top
        &&inspector.scrollWidth<=inspector.clientWidth+1&&[nameA,nameB,scenes,...(lab.state.wipe?[curtain.querySelector('.grip')]:[])].every(el=>{
          const b=el.getBoundingClientRect();return b.right<=r.left||b.left>=r.right||b.bottom<=r.top||b.top>=r.bottom;
        });
      return {id:i.id,tech:i.tech,rows,marked,fits,next:insNext.textContent,open:!inspector.hidden&&!insCompare.hidden&&insId.textContent==='Plate #'+i.id};
    }"""
    for w,h in [(1440,900),(390,844),(844,390)]:
        mobile=w!=1440;errors=[]
        ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if mobile else 1,is_mobile=mobile,has_touch=mobile)
        p=ctx.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda c:errors.append(c.text[:300]) if c.type=='error' else None)
        click=p.tap if mobile else p.click
        def load(q):
            p.goto(url+'?detail=low&'+q);p.wait_for_function('window.lab');settle(p);p.evaluate(hook)
        def look():
            p.wait_for_timeout(180);return p.evaluate(read)
        def idle_after(label):
            p.wait_for_function("fps.textContent==='–'");p.evaluate('drawn.length=0');p.wait_for_timeout(500)
            check(f'plate {w} {label} 0 idle renders',p.evaluate('drawn.length===0'))
        def deltas(rows):
            number=lambda s:float(s.split()[0].replace('−','-').rstrip('%'))
            for i in [1,3,4]:
                a,b,d=map(number,rows[i])
                if abs(b-a-d)>1e-6:return False
            return True
        load('scene=reactor&tech=live&with=bent&t=1.8')
        for side,tech in [(1,'bent'),(0,'live')]:
            xy=p.evaluate("i=>{const [x,y,w,h]=lab.views[i].rect,d=lab.stage.dpr;return [(x+w/2)/d,innerHeight-(y+h/2)/d]}",side)
            (p.touchscreen.tap if mobile else p.mouse.click)(*xy)
            p.wait_for_function('tech=>lab.inspect()?.tech===tech',arg=tech,timeout=5000)
            a=look()
            check(f'plate {w} pick {tech} marks both poses and fits',a['open'] and a['marked'] and a['fits'] and a['rows'][0]==['A Live','B Bent','Δ B − A'])
        if mobile:click('#more');p.wait_for_timeout(300)
        click('#inspectPeak');a=look();rows=a['rows']
        check(f'plate {w} first tear and delta {rows}',a['marked'] and a['fits'] and a['next']=='1/5 ›' and
              rows[2][0].startswith('Torn at ') and rows[2][2]=='A only' and rows[1][2].endswith(' pp') and rows[4][0].endswith('%') and deltas(rows))
        p.screenshot(path=f'shots/plate-{w}-split.png')
        click('#insNext');n=look()
        check(f'plate {w} Next moves both rings',n['marked'] and n['id']!=a['id'] and n['next']=='2/5 ›')
        p.evaluate('swapCompare.click()');s=look()
        check(f'plate {w} Swap reverses columns and tear side',s['marked'] and s['id']==n['id'] and s['next']==n['next']
              and s['rows'][0]==['A Bent','B Live','Δ B − A'] and s['rows'][2][2]=='B only'
              and all(r[:2]==q[1::-1] for r,q in zip(s['rows'][1:],n['rows'][1:])) and deltas(s['rows']))
        idle_after('split after Swap')
        click('#stepFwd');settle(p);f=look()
        check(f'plate {w} step updates both poses',f['marked'] and f['id']==s['id'] and f['next']=='Peak ›' and f['rows'][3]!=s['rows'][3])
        slide(p,'time',0);settle(p);z=look()
        check(f'plate {w} no future tear on rewind',z['marked'] and z['rows'][1]==['0.0%','0.0%','0.0 pp']
              and z['rows'][2]==['Intact','Intact','–'] and z['rows'][3]==['0.0']*3)
        slide(p,'time',205);settle(p);p.evaluate("lab.compareMode('curtain');lab.cut(50)");c=look()
        grip=p.locator('#curtain .grip').bounding_box();x=grip['x']+grip['width']/2;y=grip['y']+grip['height']/2
        p.mouse.move(x,y);p.mouse.down();p.mouse.move(x*1.35,y,steps=6);p.mouse.up();d=look()
        check(f'plate {w} curtain drag keeps the same readings and two markers',d['fits'] and d['marked'] and d['rows']==c['rows']
              and d['id']==n['id'] and p.evaluate('lab.state.cut>65&&lab.views[0].scissor[2]===lab.views[1].scissor[0]'))
        p.screenshot(path=f'shots/plate-{w}-curtain.png')
        # With the curtain moved, the same screen point belongs to the opposite technique.
        for cut,tech in [(75,'bent'),(25,'live')]:
            p.evaluate('cut=>lab.cut(cut)',cut);p.wait_for_timeout(150)
            (p.touchscreen.tap if mobile else p.mouse.click)(x,y)
            p.wait_for_timeout(450);picked=look()
            check(f'plate {w} curtain pick {tech}',picked['tech']==tech and picked['marked'] and picked['fits'] and deltas(picked['rows']))
        idle_after('curtain')
        p.evaluate("document.activeElement?.blur()");p.keyboard.press('h');p.wait_for_timeout(250)
        check(f'plate {w} H hides both markers and table',p.evaluate("getComputedStyle(inspector).display==='none'&&lab.views.every(v=>!v.outline.visible)"))
        p.keyboard.press('h');p.wait_for_timeout(250)
        if w!=844:
            if mobile:click('#more');p.wait_for_timeout(450)
            p.evaluate('drawn.length=0')
            with p.expect_download() as dl:p.evaluate('lab.savePng()')
            dl.value.save_as(f'shots/plate-{w}-clean.png')
            check(f'plate {w} PNG omits both markers and restores them on screen',p.evaluate("drawn.slice(0,2).every(([,i,on])=>i===-1&&!on)&&drawn.length===4&&drawn.slice(2).every(([,i,on])=>i===lab.inspect().index&&on)"))
            if mobile:click('#closePanel');p.wait_for_timeout(350)
        if not mobile:
            p.evaluate("lab.swapCompare();lab.inspectPeak()");a=look()
            def replace_b(tech):
                return p.evaluate("""tech=>{
                  other.value=tech;other.dispatchEvent(new Event('change'));
                  const rows=[...insCompare.tBodies[0].rows];
                  return [rows[1].cells[2].textContent,rows.every(r=>r.cells[3].textContent==='–')];
                }""",tech)
            p.evaluate("lab.inspect(lab.inspect().index,'bent')")
            check('plate B masks deltas while baking',replace_b('baked')==['Baking…',True])
            settle(p);baked=look()
            check('plate change to Baked keeps B selected and compares the same first tear',baked['marked'] and baked['id']==a['id'] and baked['tech']=='baked' and baked['rows'][0][1]=='B Baked'
                  and baked['rows'][2][0]==baked['rows'][2][1] and baked['rows'][2][2]=='0.00 s')
            p.click('#swapCompare')
            check('plate B masks deltas while joining',replace_b('rigid')==['Syncing…',True])
            settle(p);rigid=look()
            check('plate Baked vs Rigid has no invented fracture',rigid['marked'] and rigid['rows'][0][0:2]==['A Baked','B Rigid'] and rigid['rows'][2][2]=='A only')
            p.evaluate("lab.cutaway(true,'side',100)");p.wait_for_timeout(250)
            check('plate Cutaway hides both contours and deltas',p.evaluate("lab.views.every(v=>!v.outline.visible)&&[...insCompare.rows[2].cells].slice(1).map(c=>c.textContent).join()==='Clipped,Clipped,–'"))
            p.evaluate('lab.cutaway(false)');check('plate cut restored',look()['marked'])
            p.uncheck('#compare');settle(p)
            check('plate single card restored',p.evaluate("insCompare.hidden&&!insStatus.hidden&&!inspector.querySelector('.insGrid').hidden&&lab.inspect().tech==='baked'"))
            load('scene=well&tech=live&with=rigid&t=3')
            p.evaluate('const a=lab.views[0].run.well.outer;lab.inspect(a.indexOf(Math.min(...a)))');p.wait_for_timeout(200)
            check('plate well hides swallowed steel',p.evaluate("lab.views.every(v=>!v.outline.visible)&&[...insCompare.rows[2].cells].slice(1).map(c=>c.textContent).join()==='Swallowed,Swallowed,–'"))
            slide(p,'time',0);settle(p)
            check('plate well rewind restores both sides',look()['marked'])
            idle_after('well rewind')
        if w==844:
            # Pan so plate #651 is under the default card in Live but clear in Bent.
            load('scene=reactor&tech=bent&with=live&t=1.8')
            p.evaluate("lab.orbit.target.y+=180;lab.inspect(650,'bent')")
            for swapped in [False,True]:
                if swapped:p.click('#more');p.click('#swapCompare');p.click('#closePanel')
                p.wait_for_timeout(350)
                free=p.evaluate("""()=>{
                  const r=inspector.getBoundingClientRect();
                  return lab.views.every(v=>{
                    const [x,y]=v.marker;
                    return v.outline.visible&&(x<r.left-15||x>r.right+15||y<r.top-15||y>r.bottom+15);
                  })&&lab.inspect().id===651&&lab.inspect().tech==='bent';
                }""")
                check(f'plate landscape leaves both markers clear after {"Swap" if swapped else "pick"}',free)
                p.screenshot(path=f'shots/plate-844-{"swapped" if swapped else "aside"}.png')
        check(f'plate {w} no browser errors {errors}',not errors)
        ctx.close()

def bay(b,*sizes):
    """Bow-to-stern log, from a paused comparison into the inspector and back to the first tear."""
    os.makedirs('shots',exist_ok=True)
    for w,h in sizes:
        mobile=w<1000;well=w==390;errors=[]
        ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if mobile else 1,has_touch=mobile,is_mobile=mobile)
        p=ctx.new_page()
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda c:errors.append(c.text[:300]) if c.type=='error' else None)
        def press(sel):
            p.locator(sel).first.evaluate("el=>el.scrollIntoView({block:'center'})")
            (p.tap if mobile else p.click)(sel)
        def drawer():
            if mobile and not p.evaluate("document.body.classList.contains('open')"):
                p.tap('#more');p.wait_for_timeout(350)
        def still():
            p.wait_for_function("lab.goal===null&&fps.textContent==='–'",timeout=90000)
            p.wait_for_timeout(300)
        scene='well' if well else 'salvo'
        peer='' if well else '&with='+('bent' if mobile else 'baked')
        try:
            p.goto(url+'?scene='+scene+'&detail=low&t='+('2.6' if well else '5')+peer)
            p.wait_for_function('window.lab');settle(p);drawer();still()
            check(f'By bay {w} closed by default, no rows built',p.evaluate('!bayDetails.open&&!bayStats.tBodies[0].rows.length'))
            p.evaluate("""()=>{window.draws=window.changes=0;const render=lab.stage.render.bind(lab.stage);
              lab.stage.render=(...args)=>{draws++;return render(...args)};
              new MutationObserver(()=>changes++).observe(bayStats,{attributes:true,childList:true,subtree:true})}""")
            press('#bayDetails summary');p.wait_for_selector('#bayStats .bayPick')
            check(f'By bay {w} bow first, numbers, counts and targets fit',p.evaluate("""()=>{
              const rows=[...bayStats.tBodies[0].rows],buttons=[...bayStats.querySelectorAll('button')].filter(b=>b.offsetWidth);
              const sum=[...bayStats.querySelectorAll('[data-tech="live"] .bayCounts span')].reduce((n,e)=>n+Number(e.textContent),0);
              return rows.length===lab.views[0].s.bays&&rows.every((r,i)=>+r.cells[0].textContent===rows.length-i)
                &&sum===lab.views[0].s.Q&&panel.scrollWidth===panel.clientWidth&&buttons.every(b=>b.offsetHeight>=36&&b.scrollWidth<=b.clientWidth+1);
            }"""))
            if well:
                check('By bay well distinguishes lost plates',p.evaluate("""()=>{
                  const r=lab.views[0].run,n=[...r.well.outer].filter(d=>d<r.well.cut(r.t)).length;
                  return n>0&&n===[...bayStats.querySelectorAll('tbody .bayCounts span:last-child')].reduce((n,e)=>n+Number(e.textContent),0)
                }"""))
            if not mobile:
                check('By bay Live/Baked agree for each bay',p.evaluate("""[...bayStats.tBodies[0].rows].every(r=>r.cells[1].innerText===r.cells[2].innerText)"""))
            p.screenshot(path=f'shots/bay-{w}.png')
            press('#bayDetails summary');p.wait_for_timeout(180)
            if mobile:press('#bayDetails summary')
            else:p.focus('#bayDetails summary');p.keyboard.press('Space')
            p.wait_for_timeout(250)
            check(f'By bay {w} toggles with zero paused renders',p.evaluate('bayDetails.open&&draws===0&&!lab.state.playing'))
            if not well:
                before=p.evaluate("[...bayStats.tBodies[0].rows].map(r=>r.cells[1].innerText)")
                press('#swapCompare');still()
                check(f'By bay {w} Swap follows technique',p.evaluate("""before=>bayStats.tHead.rows[0].cells[2].textContent==='B Live'
                  &&[...bayStats.tBodies[0].rows].every((r,i)=>r.cells[2].dataset.tech==='live'&&r.cells[2].innerText===before[i])""",before))
                p.evaluate("lab.compareMode('curtain');lab.cut(100)");still()
                if mobile:check('By bay Bent has peak strain, pre-cut labels and no first tear',p.evaluate("""[...bayStats.querySelectorAll('[data-tech=bent]')].every(c=>c.querySelector('.bayTime').hidden&&c.querySelector('.bayPeak').textContent.endsWith('%')&&c.querySelector('.bayCounts').textContent==='Pre-cut')"""))
            if well:p.evaluate("lab.cutaway(true,'side',50)");still()
            select='#bayStats [data-tech=live] .bayTime[data-at]:not([data-at=""])'
            cell=p.locator(select).first.locator('..')
            plate=int(cell.locator('.bayPick').get_attribute('data-plate'))
            cell.locator('.bayPick').evaluate("b=>b.scrollIntoView({block:'center'})")
            (cell.locator('.bayPick').tap if mobile else cell.locator('.bayPick').click)()
            still()
            check(f'By bay {w} inspects visible Live plate with ring',p.evaluate("""id=>lab.inspect()?.index===id&&lab.inspect().tech==='live'&&!lab.inspect().hidden
              &&!inspector.hidden&&insNext.hidden&&!document.body.classList.contains('open')
              &&lab.views.find(v=>v.tech==='live').outline.ring.visible&&(!lab.state.compare||lab.state.cut<100)""",plate))
            p.screenshot(path=f'shots/bay-pick-{w}.png')
            if not mobile:
                press('#swapCompare');still()
                p.focus('#closeInspect');p.keyboard.press('Enter');still()
                check('By bay close returns focus to the same technique after Swap',p.evaluate("""id=>document.activeElement.closest('td')?.dataset.tech==='live'&&+document.activeElement.dataset.plate===id""",plate))
            else:p.keyboard.press('Escape');drawer();still()
            if not mobile:
                p.evaluate("lab.cutaway(true,'slice',96)");still()
                check('By bay wholly clipped bow has no selectable plate',p.evaluate("""bayStats.querySelector('.bayPick').getAttribute('aria-disabled')==='true'"""))
                p.evaluate("lab.cutaway(false)");slide(p,'size',75);still()
            btn=p.locator(select).first
            at=float(btn.get_attribute('data-at'));shown=float(btn.text_content()[:-1])
            bay_id=btn.evaluate("e=>e.closest('tr').dataset.bay")
            press(select);still()
            check(f'By bay {w} pauses both runs at the chosen tear, updates URL and settles',p.evaluate("""at=>!lab.state.playing&&lab.views.every(v=>v.run.t===at)
              &&Number(new URL(location.href).searchParams.get('t'))===at&&!document.body.classList.contains('open')""",at)
              and abs(shown-at*(2680/1200 if not mobile else 1))<.003)
            if mobile:
                p.evaluate('changes=0;lab.step(-.1)');still()
                check(f'By bay {w} closed mobile sheet skips DOM writes',p.evaluate('changes===0'))
                drawer();still()
                check(f'By bay {w} rewound sheet refreshes on open',p.evaluate("""b=>!bayStats.querySelector('tr[data-bay="'+b+'"] td[data-tech=live] .bayTime').dataset.at""",bay_id))
            else:
                p.keyboard.press('h');still()
                check('By bay hidden by H',not p.locator('#bayDetails').is_visible())
                p.keyboard.press('h');still()
                with p.expect_download() as save:p.click('#savePng')
                check('By bay keeps PNG export working',save.value.suggested_filename.endswith('.png'))
                press('#bayDetails summary');p.wait_for_timeout(100);p.evaluate("changes=0;lab.step(-.1)");still()
                check('By bay skips DOM writes while collapsed',p.evaluate('changes===0'))
            p.evaluate('draws=0');p.wait_for_timeout(400)
            check(f'By bay {w} zero idle rendering and no errors {errors}',p.evaluate('draws===0') and not errors)
        finally:ctx.close()

def peak(b,*sizes):
    """Inspect peak finds the worst or first torn plate, and Next steps through the list."""
    os.makedirs('shots',exist_ok=True)
    hook="()=>{window._n=0;const R=lab.stage.render.bind(lab.stage);lab.stage.render=(...a)=>{window._n++;return R(...a);}}"
    look="()=>({hid:inspector.hidden,i:lab.inspect(),next:insNext.hidden?null:insNext.textContent,ring:lab.views.map(v=>v.outline.visible&&v.outline.ring.visible),t:lab.state.t,n:window._n})"
    for w,h in sizes:
        m=w!=1440;errs=[]
        ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if m else 1,has_touch=m,is_mobile=m)
        p=ctx.new_page();p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda c:errs.append(c.text[:300]) if c.type=='error' else None)
        def load(q):
            p.goto(url+q);p.wait_for_function('window.lab');settle(p);p.wait_for_timeout(700)
        def press():
            if m and not p.evaluate("document.body.classList.contains('open')"):p.tap('#more');p.wait_for_timeout(300)
            (p.tap if m else p.click)('#inspectPeak');p.wait_for_timeout(200);return p.evaluate(look)
        load('?scene=salvo&t=4&detail=low');p.evaluate(hook)
        if m:p.tap('#more');p.wait_for_timeout(700)
        p.locator('#inspectPeak').scroll_into_view_if_needed()
        row=p.evaluate("(()=>{const a=inspectPeak.getBoundingClientRect(),b=exportCsv.getBoundingClientRect();return {same:a.top===b.top&&a.height===b.height,h:a.height,fits:inspectPeak.scrollWidth<=inspectPeak.clientWidth&&exportCsv.scrollWidth<=exportCsv.clientWidth}})()")
        check(f'peak {w} buttons share one tidy row {row}',row['same'] and row['fits'] and row['h']>=(44 if w==390 else 32))
        p.evaluate('window._n=0');a=press();p.wait_for_timeout(500)
        check(f"peak {w} Tears opens a first torn plate with ring, one frame, then rest ({a['i'] and a['i']['id']}, {p.evaluate('window._n')} renders)",
              not a['hid'] and a['next']=='1/5 ›' and a['ring']==[True] and a['i']['tornSeams']>0 and p.evaluate('window._n')==1)
        if m:check(f'peak {w} closes the sheet and moves focus to Next',p.evaluate("!document.body.classList.contains('open')&&document.activeElement===insNext"))
        head=p.evaluate("(()=>{const r=e=>e.getBoundingClientRect(),c=r(inspector),n=r(insNext),x=r(closeInspect),s=r(insStatus);return s.right<=n.left&&n.right<=x.left+1&&x.right<=c.right&&n.top>=c.top})()")
        check(f'peak {w} card header fits without overlap',head and p.evaluate(wide)==0)
        p.screenshot(path=f'shots/peak-{w}-tears.png')
        seen=[a['i']['id']]
        for _ in range(5):
            (p.tap if m else p.click)('#insNext');p.wait_for_timeout(80);seen.append(p.evaluate('lab.inspect().id'))
        check(f'peak {w} Next walks five plates and wraps {seen}',len(set(seen))==5 and seen[0]==seen[5] and p.evaluate("insNext.textContent==='1/5 ›'"))
        # Escape from inside the card hands focus back, and the label follows the metric.
        p.focus('#insNext');p.keyboard.press('Escape');p.wait_for_timeout(100)
        check(f'peak {w} Escape in the card returns focus',p.evaluate("inspector.hidden&&document.activeElement.id")==('more' if m else 'inspectPeak'))
        p.evaluate("lab.damageMetric('strain');lab.inspectPeak()");lab1=p.evaluate("insNext.getAttribute('aria-label')")
        p.evaluate("lab.damageMetric('spread')");lab2=p.evaluate("insNext.textContent")
        p.evaluate("lab.inspect(null);lab.damageMetric('tears');lab.inspectPeak()");lab3=p.evaluate("insNext.getAttribute('aria-label')")
        check(f'peak {w} label follows the metric {[lab1,lab2,lab3]}','strained' in lab1 and lab2=='Peak ›' and 'to tear' in lab3)
        # A new metric or moment makes the list stale: Next then finds the peak anew.
        p.evaluate("document.querySelector('#damageMetric [data-metric=strain]').click()");p.wait_for_timeout(80)
        check(f'peak {w} new metric marks the list stale',p.evaluate("insNext.textContent==='Peak ›'"))
        (p.tap if m else p.click)('#insNext');p.wait_for_timeout(150);s=p.evaluate(look)
        worst=p.evaluate("(()=>{let r=0;for(let i=0;i<lab.views[0].s.Q;i++){const v=lab.views[0].run,s=v.sim;for(let j=0;j<6;j++){const b=i*6+j,P=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]][j],A=v.q[i*4+P[0]]*3,B=v.q[i*4+P[1]]*3,l=Math.hypot(v.x[A]-v.x[B],v.x[A+1]-v.x[B+1],v.x[A+2]-v.x[B+2]);if(s.L0[b]>1e-6)r=Math.max(r,(l/s.L0[b]-1)/(s.tear0[b]-1));}}return r})()")
        check(f"peak {w} Strain picks a plate near the hull's highest load ({s['i']['strain']/s['i']['tearLimit']:.2f} of {worst:.2f})",s['next']=='1/5 ›' and 1<s['i']['strain']/s['i']['tearLimit']<=worst+1e-6)
        p.evaluate('lab.step(.1)');settle(p)
        check(f'peak {w} stepping time marks the list stale',p.evaluate("insNext.textContent==='Peak ›'"))
        p.evaluate('lab.inspectPeak()');p.evaluate('lab.step(.1)');settle(p);p.evaluate('lab.step(-.1)');settle(p)
        check(f'peak {w} and stays stale on coming back',p.evaluate("insNext.textContent==='Peak ›'"))
        p.evaluate('document.activeElement.blur()');p.keyboard.press('h');p.wait_for_timeout(200)
        check(f'peak {w} H hides card and ring',p.evaluate("getComputedStyle(inspector).display==='none'&&!lab.views[0].outline.visible&&lab.inspectPeak()===null"))
        p.keyboard.press('h');p.wait_for_timeout(200)
        p.evaluate("lab.inspect(3)");check(f'peak {w} a plate picked by hand has no Next and no ring',p.evaluate('insNext.hidden'))
        # Nothing to rank: at rest, and with Rigid alone.
        load('?scene=reactor&tech=rigid&t=2&detail=low')
        off=p.evaluate("(()=>{inspectPeak.focus();inspectPeak.click();return {off:inspectPeak.getAttribute('aria-disabled'),tip:inspectPeak.title,hid:inspector.hidden}})()")
        check(f'peak {w} Rigid keeps the button off {off}',off['off']=='true' and off['hid'] and 'Rigid' in off['tip'])
        for q,tech in [('tech=bent&t=2','bent'),('tech=baked&t=2','baked'),('tech=rigid&with=live&t=2','live'),('tech=live&with=bent&wipe=1&t=2','live')]:
            load('?scene=reactor&detail=low&'+q);a=press()
            ok=a['i'] and a['i']['tech']==tech and all(a['ring'])
            if 'with' in q:
                p.evaluate('lab.swapCompare()');p.wait_for_timeout(150);c=p.evaluate(look)
                ok=ok and c['i']['tech']==tech and c['i']['id']==a['i']['id'] and c['next']==a['next']
            p.screenshot(path=f"shots/peak-{w}-{q.split('&t')[0].replace('&','-').replace('=','-')}.png")
            check(f'peak {w} {q} ranks {tech}',bool(ok))
        # The curtain opens for a plate it covers, from either side.
        for q,side in (('tech=live&with=rigid',0),('tech=rigid&with=live',1)):
            load(f'?scene=reactor&detail=low&wipe=1&t=2&{q}');got=[]
            for cut in (0,1,99,100):
                p.evaluate(f'lab.inspect(null);lab.cut({cut});lab.inspectPeak()');p.wait_for_timeout(120)
                got.append(p.evaluate("i=>{const v=lab.views[i],a=v.outline.ringAt,c=lab.stage.camera,x=(c.position.clone().set(a.x,a.y,a.z).project(c).x+1)/2*v.rect[2];return lab.inspect().tech==='live'&&x>v.scissor[0]&&x<v.scissor[0]+v.scissor[2]}",side))
            check(f'peak {w} {q} curtain never hides the listed plate {got}',all(got))
        p.evaluate("lab.compareMode('split')");p.locator('#compare').evaluate('e=>e.click()');settle(p)
        check(f'peak {w} no Next when only Rigid is left',p.evaluate('lab.views.length===1&&insNext.hidden'))
        load('?scene=salvo&tech=bent&t=1&detail=low');p.evaluate('lab.inspectPeak()')
        gap=p.evaluate("[insStatus.textContent,insNext.getBoundingClientRect().left-insStatus.getBoundingClientRect().right,closeInspect.getBoundingClientRect().right-inspector.getBoundingClientRect().right]")
        check(f'peak {w} the longest badge clears Next {gap}',gap[0]=='Section seam' and gap[1]>=6 and gap[2]<=0)
        # The card steps aside for the plate it would cover.
        load('?scene=salvo&tech=bent&t=1&detail=low');clear=[];sides=set()
        for ang in ('quarter','side','top','bow'):
            p.evaluate(f"lab.inspect(null);lab.angle('{ang}')");p.wait_for_timeout(200);p.evaluate('lab.inspectPeak()')
            for _ in range(5):
                p.wait_for_timeout(60)
                hit=p.evaluate("(()=>{const v=lab.views[0],a=v.outline.ringAt,q=lab.stage.camera.position.clone().set(a.x,a.y,a.z).project(lab.stage.camera),d=lab.stage.dpr,x=(v.rect[0]+(q.x+1)/2*v.rect[2])/d,y=innerHeight-(v.rect[1]+(q.y+1)/2*v.rect[3])/d,r=inspector.getBoundingClientRect();return {free:!(x>r.left&&x<r.right&&y>r.top&&y<r.bottom),side:inspector.className,in:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight}})()")
                clear.append(hit['free'] and hit['in'] and p.evaluate("getComputedStyle(document.querySelector('#scenes button')).visibility==='visible'"));sides.add(hit['side'])
                if 'left' in hit['side']:p.screenshot(path=f'shots/peak-{w}-left.png')
                p.evaluate('lab.nextPeak()')
        check(f'peak {w} the card never covers the listed plate {sides}',all(clear))
        for q in ('scene=reactor&cut=side&t=2','scene=reactor&cut=slice&t=2','scene=well&t=4'):
            load('?detail=low&'+q);a=press()
            drawn=p.evaluate("(()=>{const v=lab.views[0],s=v.s,i=lab.inspect().index,c=lab.stage.u.uCut.value,r=s.centre;return !lab.inspect().consumed&&(c.x*r[i*3]+c.y*r[i*3+1]+c.z*r[i*3+2]<=c.w+.5)})()")
            p.screenshot(path=f"shots/peak-{w}-{q.split('&t')[0].replace('&','-').replace('=','-')}.png")
            check(f'peak {w} {q} picks steel that is still drawn',a['i'] is not None and drawn)
        check(f'peak {w} no browser errors {errs}',not errs)
        ctx.close()
def well(b):
    """The fifth scene is reachable, shareable and visible on both layouts."""
    os.makedirs('shots',exist_ok=True)
    for w,h in [(1440,900),(390,844)]:
        mobile=w==390
        ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if mobile else 1,
                          has_touch=mobile,is_mobile=mobile,permissions=['clipboard-read','clipboard-write'])
        p=ctx.new_page();errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:250]) if m.type=='error' else None)
        def load(q):
            p.goto(url+'?scene=well'+q)
            p.wait_for_function('window.lab')
            if not q:p.evaluate('lab.restart(1.2)')
            return settle(p)
        for tech in ('live','rigid','bent','baked'):
            st=load('' if tech=='live' else f'&tech={tech}&t=1.2&detail=low')
            case=f'well {w} {tech}'
            box=p.evaluate("""()=>{
              const buttons=[...scenes.children],rects=buttons.map(b=>b.getBoundingClientRect());
              const v=lab.views[0],r=v.run,u=lab.stage.u.uWell.value;
              const p=lab.stage.camera.position.clone().fromArray(r.well.source).project(lab.stage.camera);
              return {
                fit:buttons.length===6&&rects.every((a,i)=>a.top===rects[0].top&&a.left>=0&&a.right<=innerWidth&&
                  a.top<100&&a.width>=44&&a.height>=(innerWidth<600?44:36)&&(!i||a.left>=rects[i-1].right-.1))&&
                  rects[5].right<=(innerWidth<600?innerWidth:panel.getBoundingClientRect().left),
                name:buttons[4].textContent,pressed:buttons[4].getAttribute('aria-pressed'),
                solved:r.t===1.2&&r.x.every(Number.isFinite)&&v.skin.nodes.every(Number.isFinite)&&
                  v.skin.cells.some((a,i)=>i%12===0&&a===-1)&&u.w===r.well.cut(r.t),
                core:[(p.x+1)*v.rect[2]/2/lab.stage.dpr,(1-p.y)*v.rect[3]/2/lab.stage.dpr],
                interactive:lab.link(true).includes('scene=well')&&lab.link(true).includes('t=1.2')
              };
            }""")
            check(case+' six buttons fit one row',box['fit'] and box['pressed']=='true' and
                  box['name']==('Well' if mobile else 'Gravity well') and p.evaluate(wide)==0)
            check(case+' paused on active pulse',st['tech']==[tech] and not st['play'] and box['solved'] and box['interactive'])
            # Check pixels of the rendered mouth, without any DOM text or controls.
            p.screenshot(path=f'shots/well-{w}-{tech}.png')
            cx,cy=map(round,box['core']);r=39 if mobile else 106
            path=f'shots/well-core-{w}-{tech}.png'
            p.screenshot(path=path,clip=dict(x=cx-r,y=cy-r,width=2*r,height=2*r),scale='css')
            _,_,bpp,rows=read_png(path)
            centre=rows[r][r*bpp:r*bpp+3]
            glowing=sum(row[i]>195 and row[i]>row[i+2]+45 for row in rows for i in range(0,len(row),bpp))
            check(case+' dark core, glowing rim and no click through the core',
                  max(centre)<120 and glowing>r and p.evaluate('xy=>lab.inspectAt(...xy)',[cx,cy]) is None)
        if not mobile:
            p.goto(url+'?scene=well&detail=low')
            p.wait_for_function('window.lab&&lab.state.t>1.08&&lab.views[0].run.tears>0',timeout=60000)
            p.evaluate("""()=>{
              const stage=lab.stage,render=stage.render.bind(stage);
              window.draws=0;
              stage.render=(...args)=>{draws++;return render(...args)};
              document.getElementById('play').click();
            }""")
            def paused_counts(action):
                settle(p)
                p.wait_for_function("document.getElementById('fps').textContent==='–'")
                p.evaluate('draws=0')
                p.wait_for_timeout(200)
                check('well tear counts agree at rest after '+action,p.evaluate("""()=>{
                  const count=lab.views[0].run.tears.toLocaleString('en');
                  return !lab.state.playing&&draws===0&&fine.textContent.includes(', '+count+' tear')&&
                    damageStats.tBodies[0].rows[0].cells[1].textContent===count;
                }"""))
            paused_counts('pause')
            slide(p,'time',275);paused_counts('scrub')
            p.click('#stepBack');paused_counts('step')
            p.click('#firstTear');paused_counts('first tear')
        load('&detail=low&t=2.6')
        p.screenshot(path=f'shots/well-{w}-after.png')
        tear=p.evaluate('lab.firstTear()')
        p.click('#firstTear');at=settle(p)
        check(f'well {w} first tear',0<tear<1 and at['t']==tear and p.evaluate('lab.views[0].run.tears>0'))
        # Pick an exposed plate on the bow, then double-tap it to relocate the well.
        x,y=(246,380) if mobile else (735,450)
        act=p.touchscreen.tap if mobile else p.mouse.click
        act(x,y);p.wait_for_timeout(500)
        check(f'well {w} inspector',p.evaluate("lab.inspect()?.distLabel==='From well'&&!inspector.hidden"))
        act(x,y);act(x,y)
        p.wait_for_function("location.search.includes('at=')")
        moved=p.evaluate('lab.views[0].run.well.source')
        p.evaluate('lab.restart(1.2)');settle(p)
        p.click('#share');p.wait_for_function("share.textContent==='Copied'")
        clip=p.evaluate('navigator.clipboard.readText()')
        p.goto(clip);p.wait_for_function('window.lab');at=settle(p)
        check(f'well {w} relocated link matches',all(s in clip for s in ['scene=well','at=','t=1.2'])
              and at['t']==1.2 and moved[0]>0 and p.evaluate('lab.views[0].run.well.source')==moved)
        if mobile:p.tap('#more');p.wait_for_timeout(350)
        p.select_option('#other','bent');st=settle(p)
        check(f'well {w} split',st['runs']==[1.2,1.2] and p.evaluate('lab.views[0].rect.join()!=lab.views[1].rect.join()'))
        p.click('#compareMode [data-mode=curtain]')
        for k in ('cutaway','stress','plates'):p.check('#'+k)
        p.wait_for_timeout(250)
        check(f'well {w} curtain, cutaway and overlays',p.evaluate("""()=>{
          const [a,b]=lab.views,u=lab.stage.u;
          return a.rect.join()===b.rect.join()&&[a,b].every(v=>v.run.t===1.2)&&
             u.uPlateGrid.value&&u.uStressView.value&&u.uCut.value.z&&u.uWell.value.w>0&&
             lab.link(true).includes('wipe=1')&&damageStats.textContent.includes('Live');
        }"""))
        with p.expect_download() as save:p.click('#exportCsv')
        csv=save.value.path().read_text()
        check(f'well {w} A/B damage CSV',save.value.suggested_filename=='deform-well-live-vs-bent.csv'
              and 'live_tears' in csv and 'bent_peak_strain' in csv and len(csv.splitlines())>5 and 'NaN' not in csv)
        if mobile:p.tap('#closePanel');p.wait_for_timeout(350)
        p.screenshot(path=f'shots/well-{w}-curtain.png')
        p.click('[data-scene=reactor]');p.wait_for_function("lab.stage.u.uWell.value.w===0")
        p.click('[data-scene=well]')
        check(f'well {w} scene switch',p.evaluate("lab.state.scene==='well'&&lab.state.playing&&lab.state.t<0"))
        check(f'well {w} no browser errors {errors}',not errors)
        ctx.close()
def salvo(b):
    """Three rounds, bow to stern: every technique answers each one, on both layouts."""
    os.makedirs('shots',exist_ok=True)
    for w,h in [(1440,900),(390,844)]:
        mobile=w==390
        ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if mobile else 1,
                          has_touch=mobile,is_mobile=mobile,permissions=['clipboard-read','clipboard-write'])
        p=ctx.new_page();errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text[:250]) if m.type=='error' else None)
        def load(q):
            p.goto(url+'?scene=salvo&detail=low'+q);p.wait_for_function('window.lab');return settle(p)
        for tech in ('live','baked','bent','rigid'):
            st=load(f'&tech={tech}&t=5');case=f'salvo {w} {tech}'
            box=p.evaluate("""()=>{
              const bs=[...scenes.children],r=bs.map(b=>b.getBoundingClientRect()),l=line.getBoundingClientRect(),v=lab.views[0],run=v.run;
              const at=[-.5,1.7,3.5,5].map(t=>run.damageAt(t));
              return {fit:bs.length===6&&r.every((a,i)=>a.top===r[0].top&&a.left>=0&&(!i||a.left>=r[i-1].right-.1)&&bs[i].scrollWidth<=bs[i].clientWidth)&&
                  r[5].right<=(innerWidth<600?innerWidth:panel.getBoundingClientRect().left)&&l.top>=r[0].bottom,
                name:bs[5].textContent,pressed:bs[5].getAttribute('aria-pressed'),struck:v.struck,
                finite:run.x.every(Number.isFinite)&&v.skin.nodes.every(Number.isFinite),
                tears:at.map(d=>d.tears),strain:at.map(d=>d.meanStrain),spread:at.map(d=>d.spread)};
            }""")
            check(case+' six buttons fit one row above the text',box['fit'] and box['pressed']=='true' and
                  box['name']==('Salvo' if mobile else 'Broadside salvo') and p.evaluate(wide)==0)
            curve=box['tears'] if tech in ('live','baked') else box['strain'] if tech=='bent' else box['spread']
            check(f'{case} answers all three rounds {[round(c,3) for c in curve]}',st['tech']==[tech] and not st['play'] and st['t']==5 and
                  box['struck']==3 and box['finite'] and all(a<z for a,z in zip(curve,curve[1:])))
            p.screenshot(path=f'shots/salvo-{w}-{tech}.png')
        # The strike effects land on their own moments, one at a time.
        st=load('&t=1');one=p.evaluate('lab.views[0].struck')
        p.evaluate('lab.restart(2.5)');settle(p);two=p.evaluate('lab.views[0].struck')
        check(f'salvo {w} rounds land in turn {one,two}',(one,two)==(1,2))
        p.click('#firstTear');at=settle(p)
        check(f'salvo {w} first tear',0<at['t']<1 and at['t']==p.evaluate('lab.firstTear()'))
        # The inspector measures from the round nearest to the plate.
        # Going back must bring the first fireball back, also at full energy.
        load('&energy=100&t=5');slide(p,'time',169);settle(p)
        check(f'salvo {w} keeps every spark for going back',p.evaluate('lab.views[0].effects.layers.every(l=>l.at<=l.n)'))
        p.screenshot(path=f'shots/salvo-{w}-back.png')
        load('&t=0')
        dist=p.evaluate("""()=>lab.scenarios.salvo.hits.map(({at})=>{
          const s=lab.views[0].s;let best=0,d=1e9;
          for(let i=0;i<s.Q;i++){const e=Math.hypot(...[0,1,2].map(m=>s.centre[i*3+m]-at[m]));if(s.kind[i]===0&&e<d){d=e;best=i;}}
          const n=lab.inspect(best);return [n.distLabel,Math.round(n.distance),n.status];
        })""")
        check(f'salvo {w} inspector {dist}',all(d[0]=='From impact' and d[1]<30 for d in dist) and p.evaluate('!inspector.hidden'))
        p.click('#closeInspect');p.evaluate('lab.restart(5)');settle(p)
        p.click('#share');p.wait_for_function("share.textContent==='Copied'")
        clip=p.evaluate('navigator.clipboard.readText()');n=p.evaluate('lab.views[0].run.tears')
        p.goto(clip);p.wait_for_function('window.lab');at=settle(p)
        check(f'salvo {w} link opens the same wreck',all(k in clip for k in ('scene=salvo','t=5')) and 'at=' not in clip and at['t']==5 and p.evaluate('lab.views[0].run.tears')==n)
        if mobile:p.tap('#more');p.wait_for_timeout(350)
        p.select_option('#other','bent');st=settle(p)
        check(f'salvo {w} split',st['runs']==[5,5] and p.evaluate('lab.views.every(v=>v.struck===3)&&lab.views[0].rect.join()!=lab.views[1].rect.join()'))
        p.click('#compareMode [data-mode=curtain]')
        for k in ('cutaway','plates'):p.check('#'+k)
        p.wait_for_timeout(250)
        check(f'salvo {w} curtain and cutaway',p.evaluate("lab.views[0].rect.join()===lab.views[1].rect.join()&&lab.stage.u.uCut.value.z&&lab.link(true).includes('wipe=1')"))
        p.locator('#damageDetails').screenshot(path=f'shots/salvo-{w}-curve.png')
        with p.expect_download() as save:p.click('#exportCsv')
        csv=save.value.path().read_text();rows=[r.split(',') for r in csv.splitlines()]
        check(f'salvo {w} A/B damage CSV',save.value.suggested_filename=='deform-salvo-live-vs-bent.csv' and rows[0][1]=='live_tears' and len(rows)>40 and 'NaN' not in csv
              and int(rows[-1][1])==n)
        if mobile:p.tap('#closePanel');p.wait_for_timeout(350)
        p.screenshot(path=f'shots/salvo-{w}-curtain.png')
        p.click('[data-scene=strike]');p.wait_for_function("lab.state.scene==='strike'&&lab.views[0].run.t>.05&&lab.views[0].struck===1",timeout=30000)
        p.click('[data-scene=salvo]')
        check(f'salvo {w} scene switch',p.evaluate("lab.state.scene==='salvo'&&lab.state.playing&&lab.state.t<0&&lab.views[0].struck===0"))
        check(f'salvo {w} no browser errors {errors}',not errors)
        ctx.close()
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
    if 'share' in parts:share(b)
    if 'tear' in parts:tear(b)
    if 'step' in parts:step(b)
    if 'hull' in parts:hull(b)
    if 'idle' in parts:idle(b)
    if 'panel' in parts:panel(b)
    if 'png' in parts:png(b)
    if 'cam' in parts:cam(b)
    if 'orbit' in parts:orbit(b)
    if 'plates' in parts:plates(b)
    if 'wipe' in parts:wipe(b)
    if 'swap' in parts:swap(b)
    if 'damage' in parts:damage(b)
    if 'cutaway' in parts:cutaway(b)
    if 'materials' in parts:materials(b)
    if 'loop' in parts:loop(b)
    if 'inspect' in parts:inspect(b)
    if 'compare-plate' in parts:compare_plate(b)
    if 'peak' in parts:peak(b,(1440,900))
    if 'peak-phone' in parts:peak(b,(390,844))
    if 'peak-side' in parts:peak(b,(844,390))
    if 'well' in parts:well(b)
    if 'salvo' in parts:salvo(b)
    if 'bay' in parts:bay(b,(1440,900))
    if 'bay-phone' in parts:bay(b,(390,844))
    if 'bay-side' in parts:bay(b,(844,390))
    b.close()
print(failed,'failed');sys.exit(1 if failed else 0)
