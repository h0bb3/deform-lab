"""Which pass costs what: GPU milliseconds with one thing left out at a time."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',headless=True,args=['--ignore-gpu-blocklist','--enable-gpu'])
    p=b.new_page(viewport={'width':1440,'height':810});p.on('pageerror',lambda e:print('ERROR',e))
    p.goto('http://127.0.0.1:8788/?test&dpr=1&detail='+(sys.argv[1] if len(sys.argv)>1 else 'high'));p.wait_for_function('window.lab');p.evaluate('lab.seek(2.6)')
    print(p.evaluate("""async()=>{
      const s=lab.stage,v=lab.views[0],R=s.renderer,out={};
      const go=async(name,on,off)=>{on?.();const l=[];
        for(let i=0;i<50;i++){lab.draw(0);await new Promise(requestAnimationFrame);}
        off?.();
        for(let i=0;i<5;i++)await new Promise(requestAnimationFrame);
        const q=[];const saved=s.poll;return new Promise(r=>r(null));};
      const times=[];const take=async(name,on,off)=>{on?.();times.length=0;
        for(let i=0;i<45;i++){
          const a=[0];s.begin(name);s.render(v,{focus:lab.orbit.target,radius:900,exposure:1});s.end();
          await new Promise(requestAnimationFrame);s.poll((t,ms)=>{if(t===name&&i>12)times.push(ms);});
        }
        off?.();out[name]=+times.sort((a,b)=>a-b)[times.length>>1]?.toFixed(1);};
      await take('all');
      const rr=R.render.bind(R);
      await take('no shadow',()=>{R.render=(sc,c)=>{if(c===s.sunCamera)return;rr(sc,c);}},()=>{R.render=rr;});
      await take('no hull',()=>{R.render=(sc,c)=>{if(sc===v.model.scene&&c!==s.sunCamera)return;rr(sc,c);}},()=>{R.render=rr;});
      await take('no gas',()=>{v.gas.visible=false;},()=>{v.gas.visible=true;});
      await take('no solids',()=>{v.solids.visible=false;},()=>{v.solids.visible=true;});
      const sk=s.sky.render;await take('no sky',()=>{s.sky.render=()=>{};},()=>{s.sky.render=sk;});
      const g=v.model.mesh.geometry;await take('tiny hull',()=>g.setDrawRange(0,300),()=>g.setDrawRange(0,Infinity));
      out.triangles=v.model.triangles;out.shadow=v.model.shade.geometry.groups.reduce((t,k)=>t+k.count/3,0);out.verts=g.attributes.position.count;
      return JSON.stringify(out);}"""));b.close()
