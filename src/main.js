import {Vector3,Scene} from 'three';
import {buildHull,merge} from './structure.js';
import {tiers} from './structure.js';
import {Sim} from './sim.js';
import {Skin} from './skin.js';
import {buildMesh} from './hullmesh.js';
import {Stage,Model} from './stage.js';
import {Effects} from './fx.js';
import {scenarios,inward} from './scenarios.js';
import {LiveRun,BakedRun,Story} from './runs.js';
import {ChunkRun} from './chunks.js';
import {clamp,mix,smooth} from './util.js';

const $=id=>document.getElementById(id),query=new URLSearchParams(location.search);
const techniques={
  rigid:{name:'Rigid sections',short:'Rigid',line:'As in Armada today: a dozen stiff pieces'},
  bent:{name:'Bent sections',short:'Bent',line:'Same pieces, bent and released in turn'},
  baked:{name:'Baked',short:'Baked',line:'Solved once, then played back'},
  live:{name:'Live plates',short:'Live',line:'Every plate stretches, buckles and tears'},
};
const small=matchMedia('(max-width:820px),(max-height:480px)'),touch=matchMedia('(pointer:coarse)').matches;
const pick=(v,list,other)=>list.includes(v)?v:other;
const state={
  scene:pick(query.get('scene'),Object.keys(scenarios),'reactor'),
  tech:pick(query.get('tech'),Object.keys(techniques),'live'),
  other:pick(query.get('with'),Object.keys(techniques),'rigid'),compare:query.has('with'),
  size:50,strength:50,ductility:50,energy:50,speed:60,
  pace:query.get('pace')==='real'?'real':'cinematic',stress:false,quality:pick(query.get('detail'),['low','medium','high'],'auto'),
  t:-1.6,playing:true,
};
const test=query.has('test');
const params=()=>({strength:2**((state.strength-50)/25),ductility:2**((state.ductility-50)/30),energy:2**((state.energy-50)/25)});
const metres=()=>Math.round(1200*5**((state.size-50)/50)/10)*10;
const speed=()=>state.speed===60?1:state.speed<60?.1*10**(state.speed/60):4**((state.speed-60)/40);

let stage,tier='medium',cache=new Map(),views=[],orbit,shake=0,exposure=1;
const costs={};
const view=$('view');

function failure(text){$('note').hidden=false;$('note').textContent=text;}

// How fast is this machine? A short solve decides the number of plates.
function rate(){
  const s=merge([buildHull({tier:'low'})]),sim=new Sim(s);
  sim.advance(30);const t=performance.now();sim.advance(60);
  return (performance.now()-t)/60*4;          // ms for one frame at full pace
}
function hullFor(def){
  // Two hulls share the plates that one would have had.
  const t=def.hulls.length>1?{high:'medium',medium:'low',low:'low'}[tier]:tier;
  const key=def.hulls.map(h=>h.design).join('+')+t;
  if(!cache.has(key)){
    const s=merge(def.hulls.map(h=>buildHull({design:h.design,tier:t,stations:h.design==='spine'?Math.round(tiers[t].stations*.8):undefined})));
    cache.set(key,{s,geometry:buildMesh(s,tiers[t],{detail:t==='low'?.55:1}),wave:1200/tiers[t].stations/(tiers[t].skin>3?2:1.4)});
  }
  return cache.get(key);
}
class View{
  constructor(tech){
    this.tech=tech;const def=this.def=scenarios[state.scene],{s,geometry,wave}=hullFor(def);
    this.s=s;this.wave=wave;
    const p=params();
    this.run=tech==='live'?new LiveRun(s,def,p):tech==='baked'?new BakedRun(s,def,p):new ChunkRun(s,def,{...p,bent:tech==='bent'});
    const cap=this.run.sim?this.run.sim.cap:this.run.N;
    this.skin=new Skin(s,cap);this.model=new Model(geometry,this.skin,s);
    this.story=new Story(s,def,this.run);
    this.effects=new Effects(stage.u,tier==='low'?{sparks:2400,plates:600,puffs:900}:{});
    this.solids=new Scene();this.solids.add(this.effects.sparks.m,this.effects.plates.m);
    this.gas=new Scene();this.gas.add(this.effects.puffs.m);
    this.shown=0;this.seen=-9;this.before=new Float64Array(cap*3);this.rect=[0,0,1,1];
    this.bayOpen=new Float32Array(s.bays);
  }
  reset(){this.effects.clear();this.skin.reset();this.shown=0;this.seen=-9;this.bayOpen.fill(0);}
  to(t,limit){
    const {run,skin,model,story,def}=this;
    run.to(t,limit);
    const now=run.t,a=performance.now();
    skin.pose({x:run.x,q:run.q,N:run.N,origin:run.origin,heat:run.heat,scorch:story.soot(now)});
    this.skinCost=performance.now()-a;
    if(now>this.seen)this.spawn(now);
    story.lights(now,model.fires,model.power);
    model.upload();this.effects.flush();
    void def;
    return now;
  }
  // New tears since the last frame throw sparks, plates and gas.
  spawn(t){
    const {run,skin,s,effects,before,story}=this,dt=Math.max(1e-3,t-this.seen),x=run.x,q=run.q;
    const first=this.seen<-8,vel=n=>{if(first||dt>.5)return [0,0,0];const k=n>=(this.count??0)?-1:n;
      return k<0?null:[0,1,2].map(m=>clamp((x[n*3+m]-before[n*3+m])/dt,-300,300));};
    const list=skin.opened;
    const quota=tier==='low'?70:160;const stepBy=Math.max(1,Math.ceil(list.length/quota));
    for(let i=0;i<list.length;i+=stepBy){
      const m=list[i],k=m>>2,e=m&3,a=q[m],b=q[k*4+(e+1)%4],c=q[k*4+(e+2)%4],bay=s.bay[k],kind=s.kind[k];
      const p=[0,1,2].map(j=>(x[a*3+j]+x[b*3+j])/2),v=vel(c)??vel(a)??[0,0,0];
      // Away from the hull: the plate's normal, turned with it.
      const D=skin.nodes,g=a*16,n=[0,1,2].map(j=>s.normal[k*3+j]),mid=story.mid[bay];
      const sign=(s.centre[k*3+1]-mid[1])*n[1]+(s.centre[k*3+2]-mid[2])*n[2]<0?-1:1;
      const o=[0,1,2].map(r=>(D[g+r*4]*n[0]+D[g+r*4+1]*n[1]+D[g+r*4+2]*n[2])*sign),l=Math.hypot(...o)||1;
      const shell=kind===0||kind===4;
      let power=run.gas?clamp(run.gas.p[bay]/4e6,0,1):this.def.name==='Reactor blast'?Math.exp(-t/2):0;
      if(shell&&this.bayOpen[bay]<14){power=Math.max(power,.42);this.bayOpen[bay]++;}
      if(!shell)power*=.4;
      effects.tear(p,v,o.map(h=>h/l),t,power,this.def.name==='Reactor blast'?1:.45,this.def.name==='Reactor blast'?power:0);
    }
    list.length=0;
    const fl=story.list();
    while(this.shown<fl.length&&fl[this.shown].time<=t){
      const f=fl[this.shown++];effects.blast(f.at,[0,0,0],Math.max(0,f.time),f.energy*(this.shown>1&&f.energy<1.5e13?.5:1));
      shake=Math.max(shake,Math.cbrt(f.energy/6e13));
    }
    const hits=run.sim?.hitAt??run.hitAt,h=run.sim?.firstHit??run.contact;
    if(this.def.hulls.length>1&&hits&&t>=h){
      if(!this.met){this.met=true;shake=Math.max(shake,.5);}
      // Grinding: a steady spray from where the hulls touch.
      const r=effects.r,rate=26*Math.exp(-(t-h)/5)*Math.min(dt,.1)*(tier==='low'?.5:1);
      for(let i=0;i<rate*8;i++){const p=this.rub(r);if(p)effects.spark(p,[r.range(-70,70),r.range(-90,90),r.range(-90,90)],t,r.range(1,3.5),r.range(.3,.9),r.range(.6,1));}
      for(let i=0;i<rate*.7;i++){const p=this.rub(r);if(p)effects.puff(p,[r.range(-22,22),r.range(-45,45),r.range(-45,45)],t,r.range(3,6),r.range(5,12),r.range(10,24),r.range(.12,.32),r()<.5?1:2);}
    }
    if(this.def.name==='Broken back'&&t>=0&&!this.struck){
      this.struck=true;shake=Math.max(shake,.8);const r=effects.r,p=this.def.source.map((v,i)=>i?v*1.04:v),out=inward(this.def.source).map(v=>-v);
      const spray=(a,b,s)=>{const k=r.range(a,b);return out.map((e,i)=>e*k+r.range(-s,s));};
      for(let i=0;i<420;i++)effects.spark(p.map(e=>e+r.range(-22,22)),spray(30,330,150),0,r.range(1.4,5),r.range(.4,1.3),r.range(.7,1.2));
      // Thrown back out of the hole as a ragged cone, thin and fast.
      for(let i=0;i<54;i++){const s=r()**.6;effects.puff(p.map(e=>e+r.range(-14,14)),spray(15,260*s,26+80*s),r()*.35,r.range(.8,3.4),r.range(4,11),r.range(12,46),r.range(.18,.55),i%3===0?0:i%3);}
      for(let i=0;i<46;i++)effects.plate(p.map(e=>e+r.range(-34,34)),spray(20,150,70),r()*.3,r.range(1.5,7),.25);
    }
    for(let i=0;i<run.N*3;i++)before[i]=x[i];
    this.count=run.N;this.seen=t;
  }
  rub(r){
    const list=this.run.sim?.pairs;
    if(!list?.length)return this.run.hitAt?this.run.hitAt.map(v=>v+r.range(-40,40)):null;
    const i=list[Math.floor(r()*list.length/2)*2]*3,x=this.run.x;return [x[i],x[i+1],x[i+2]];
  }
  dispose(){this.model.dispose();for(const l of this.effects.layers){l.m.geometry.dispose();l.m.material.dispose();}}
}
function rebuild(){
  views.forEach(v=>v.dispose());
  views=[state.tech,...(state.compare?[state.other]:[])].map(t=>new View(t));
  stage.u.uWave.value=views[0].wave;layout();
}
function restart(){if(fewer){tier=fewer;fewer=null;for(const k in costs)delete costs[k];}state.t=scenarios[state.scene].pace[0][0];state.playing=true;shake=0;rebuild();sync();}
let pending=0;
function later(){clearTimeout(pending);pending=setTimeout(restart,180);}

function layout(){
  const w=innerWidth,h=innerHeight,most=tier==='low'?1.6:tier==='medium'?1.5:2;
  let d=Math.min(devicePixelRatio||1,most);
  if(w*h*d*d>3.4e6)d=Math.sqrt(3.4e6/(w*h));
  d*=scale;
  if(test&&query.has('dpr'))d=+query.get('dpr');
  if(stage.w!==w||stage.h!==h||stage.dpr!==d)stage.size(w,h,d);
  const plain=document.body.classList.contains('plain');
  const right=small.matches||plain?0:296,
    // On a phone the open sheet takes the lower part, and the ship moves up.
    sheet=small.matches&&h>w&&document.body.classList.contains('open')?$('panel').offsetHeight:0,
    bottom=plain?0:document.querySelector('footer').offsetHeight+sheet;
  const W=Math.round((w-right)*d),H=Math.round((h-bottom)*d),y=Math.round(bottom*d),full=[0,y,W,H];
  if(views.length<2)views[0]&&(views[0].rect=full);
  else if(small.matches&&h>w){const k=H>>1;views[0].rect=[0,y+k,W,H-k];views[1].rect=[0,y,W,k];}
  else{const k=W>>1;views[0].rect=[0,y,k,H];views[1].rect=[k,y,W-k,H];}
}
function pace(t){
  const real=1200/metres();
  if(state.pace==='real')return real;
  const list=scenarios[state.scene].pace;let i=1;
  while(i<list.length-1&&t>list[i][0])i++;
  const [a,b]=[list[i-1],list[i]];
  return real*mix(a[1],b[1],smooth(t,a[0],b[0]));
}

// Look around: drag to turn, pinch or wheel to come closer, right drag to move.
function controls(){
  const c=scenarios[state.scene].camera;
  orbit={yaw:c.yaw,pitch:c.pitch,dist:c.dist,target:new Vector3(...c.target),held:false,push:0,idle:0};
}
const fingers=new Map();
view.addEventListener('pointerdown',e=>{view.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY,e.button]);orbit.held=true;if(document.body.classList.contains('open')){document.body.classList.remove('open');$('more').setAttribute('aria-expanded','false');layout();}});
for(const n of ['pointerup','pointercancel'])view.addEventListener(n,e=>fingers.delete(e.pointerId));
view.addEventListener('pointermove',e=>{
  const p=fingers.get(e.pointerId);if(!p)return;
  const dx=e.clientX-p[0],dy=e.clientY-p[1];
  if(fingers.size===2){
    const [o]=[...fingers].filter(([k])=>k!==e.pointerId).map(([,v])=>v);
    const a=Math.hypot(p[0]-o[0],p[1]-o[1]),b=Math.hypot(e.clientX-o[0],e.clientY-o[1]);
    orbit.dist=clamp(orbit.dist*a/Math.max(b,1),130,9000);pan(dx/2,dy/2);
  }else if(p[2]===2||e.shiftKey)pan(dx,dy);
  else{orbit.yaw-=dx*.005;orbit.pitch=clamp(orbit.pitch+dy*.005,-1.5,1.5);}
  p[0]=e.clientX;p[1]=e.clientY;
});
function pan(dx,dy){const k=orbit.dist/innerHeight*.7;orbit.target.addScaledVector(stage.u.uRight.value,-dx*k).addScaledVector(stage.u.uUp.value,dy*k);}
view.addEventListener('contextmenu',e=>e.preventDefault());
view.addEventListener('wheel',e=>{e.preventDefault();orbit.held=true;orbit.dist=clamp(orbit.dist*Math.exp(e.deltaY*.001),130,9000);},{passive:false});

// Double click or double tap: hit the hull there instead.
let tapped=0,tapAt=[0,0];
view.addEventListener('pointerup',e=>{
  const now=performance.now(),close=Math.hypot(e.clientX-tapAt[0],e.clientY-tapAt[1])<24;
  if(now-tapped<360&&close){tapped=0;strikeAt(e.clientX,e.clientY);}else{tapped=now;tapAt=[e.clientX,e.clientY];}
});
function strikeAt(cx,cy){
  const def=scenarios[state.scene];if(!def.movable)return;
  const X=cx*stage.dpr,Y=(innerHeight-cy)*stage.dpr,v=views.find(v=>X>=v.rect[0]&&X<v.rect[0]+v.rect[2]&&Y>=v.rect[1]&&Y<v.rect[1]+v.rect[3]);if(!v)return;
  aim(0,0,v.rect);const cam=stage.camera,p=new Vector3();
  cam.aspect=v.rect[2]/v.rect[3];cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const mx=(X-v.rect[0])/v.rect[2]*2-1,my=(Y-v.rect[1])/v.rect[3]*2-1;
  let best=null,score=.004;
  // The nearest shell plate under the pointer, on the hull as it was whole.
  for(let i=0;i<v.s.Q;i++)if(v.s.kind[i]===0){
    p.set(v.s.centre[i*3],v.s.centre[i*3+1],v.s.centre[i*3+2]);const far=p.distanceTo(cam.position);p.project(cam);
    const d=(p.x-mx)**2*cam.aspect**2+(p.y-my)**2,k=d+far*1e-6;
    if(d<.004&&k<score){score=k;best=i;}
  }
  if(best===null)return;
  const c=[0,1,2].map(m=>v.s.centre[best*3+m]);
  def.source=def.short==='Blast'?[c[0],c[1]*.3,c[2]*.3]:c;
  restart();
}
function aim(t,dt,rect){
  const o=orbit,cam=stage.camera;
  if(!o.held&&state.pace==='cinematic'&&state.playing)o.idle+=dt;
  // The untouched camera drifts round the wreck and comes a little closer.
  const drift=o.idle*.021,close=1-.16*smooth(o.idle,0,16);
  const wide=rect[2]/rect[3],fit=Math.max(1,1.3/wide);
  const yaw=o.yaw+drift,pitch=o.pitch,d=o.dist*close*Math.min(fit,2.15);
  shake*=Math.exp(-dt*1.6);
  const s=state.pace==='cinematic'&&!matchMedia('(prefers-reduced-motion:reduce)').matches?shake*shake*7:0,n=performance.now()*.001;
  cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(d).add(o.target);
  const at=o.target.clone();at.x+=Math.sin(n*31)*s;at.y+=Math.sin(n*37+1)*s;
  cam.lookAt(at);void t;
}

let last=0,frames=0,since=0,fps=0,slow=0,scale=1,fewer=null;
function frame(now){
  const dt=Math.min(.1,(now-last)/1000||.016);last=now;
  if(!stage.lost)draw(dt);
  frames++;if(now-since>500){fps=frames*1000/(now-since);frames=0;since=now;meter();}
  requestAnimationFrame(frame);
}
function draw(dt){
  const def=scenarios[state.scene];
  for(const v of views)if(v.run.bake&&v.run.ready<1){
    // Bake in slices so the page stays alive.
    const done=v.run.bake(test?1e9:24);failure(`Baking ${Math.round(v.run.ready*100)} %`);
    if(!done){return;}
    $('note').hidden=true;
  }
  let step=state.playing?dt*pace(state.t)*speed():0;
  let t=Math.min(def.end,state.t+step);
  // A slow machine gets slow motion, never a spiral of missed steps.
  const limit=dragging||test?Infinity:14;
  for(const v of views){const got=v.to(t,limit);if(got<t)t=got;}
  if(views.length>1&&views[0].run.t!==views[1].run.t)for(const v of views)if(v.run.t>t)v.to(t,limit);
  state.t=t;
  const box=views[0].run,k=orbit.target;let far=300;
  for(let i=0;i<box.N;i+=7){const d=Math.hypot(box.x[i*3]-k.x,box.x[i*3+1]-k.y,box.x[i*3+2]-k.z);if(d>far)far=d;}
  far=Math.min(far+40,1500);
  stage.u.uTime.value=t;stage.u.uStressView.value=state.stress?1:0;
  stage.u.uDetail.value=clamp(metres()/1200,.35,5);
  stage.u.uStreak.value=.05;
  const flash=Math.max(...views.map(v=>v.story.flash));
  exposure+=((state.stress?1.1:1.06/(1+flash*.0035))-exposure)*(1-Math.exp(-dt*7));
  for(const v of views){
    aim(t,dt/views.length,v.rect);
    const a=performance.now();
    stage.begin(v.tech);stage.render(v,{focus:k,radius:far,exposure});stage.end();
    tally(v.tech,{solve:v.run.cost,skin:v.skinCost,draw:performance.now()-a});
  }
  stage.poll((tech,ms)=>tally(tech,{gpu:ms}));
  if(state.playing&&t>=def.end-.001){state.playing=false;sync();}
  $('time').value=Math.round((t-def.pace[0][0])/(def.end-def.pace[0][0])*1000);
  const real=t*metres()/1200;$('clock').textContent=(real<0?'−':'')+Math.abs(real).toFixed(1)+' s';
}
function tally(tech,m){
  // Only count frames after the damage starts.
  if(state.t<.1||!state.playing)return;
  const c=costs[state.scene+tech]??={};
  for(const k in m){const l=c[k]??=[];l.push(m[k]);if(l.length>240)l.shift();}
}
const middle=l=>l?.length?[...l].sort((a,b)=>a-b)[l.length>>1]:null;
function meter(){
  $('fps').textContent=Math.round(fps)+' fps';
  // Too many pixels for this graphics card? Draw fewer.
  const g=middle(costs[state.scene+state.tech]?.gpu?.slice(-30));
  slow=state.quality==='auto'&&state.playing&&!document.hidden&&(fps<42||g>17)&&fps>4?slow+1:0;
  // Too many plates for this processor? The next replay gets fewer.
  const c=costs[state.scene+state.tech],cpu=(middle(c?.solve?.slice(-60))??0)+(middle(c?.skin?.slice(-60))??0);
  if(state.quality==='auto'&&!fewer&&c?.solve?.length>60&&cpu>13&&tier!=='low')fewer=tier==='high'?'medium':'low';
  if(slow>4&&scale>.62){scale*=.86;slow=0;layout();}
  const body=$('costs').tBodies[0],num=v=>v===null?'–':v<.095?'<0.1':v<10?v.toFixed(1):Math.round(v);
  body.replaceChildren(...Object.entries(techniques).map(([k,t])=>{
    const c=costs[state.scene+k]??{},tr=document.createElement('tr');
    if(views.some(v=>v.tech===k))tr.className='now';
    const th=document.createElement('th');th.scope='row';th.textContent=t.short;tr.append(th);
    for(const f of ['solve','skin','gpu']){const td=document.createElement('td');td.textContent=num(middle(c[f]));tr.append(td);}
    return tr;
  }));
  const s=views[0]?.s,live=views.find(v=>v.run.sim);
  if(s)$('fine').textContent=`Milliseconds, median. ${s.Q.toLocaleString('en')} plates, ${((views[0].model.triangles||0)/1000).toFixed(0)}k triangles`+(live?`, ${live.run.sim.tears.toLocaleString('en')} tears`:'')+(views.some(v=>v.tech==='baked')?`, ${(views.find(v=>v.tech==='baked').run.bytes()/1e6).toFixed(1)} MB of keys`:'')+'.'+(stage.timer?'':' This browser hides GPU time.');
}

function sync(){
  const def=scenarios[state.scene];
  $('line').textContent=def.line+(def.movable?(touch?' Double tap':' Double click')+' the hull to hit it somewhere else.':'');
  document.querySelectorAll('#scenes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===state.scene));
  document.querySelectorAll('#techniques button').forEach(b=>b.setAttribute('aria-checked',b.dataset.tech===state.tech));
  document.querySelectorAll('#pace button').forEach(b=>b.setAttribute('aria-checked',b.dataset.pace===state.pace));
  $('compare').checked=state.compare;$('other').value=state.other;$('quality').value=state.quality;$('stress').checked=state.stress;
  const p=params(),L=metres();
  $('sizeOut').textContent=L>=1000?(L/1000).toFixed(1)+' km':L+' m';
  $('strengthOut').textContent=p.strength.toFixed(2)+'×';$('ductilityOut').textContent=Math.round(p.ductility*20)+' %';
  $('energyOut').textContent=p.energy.toFixed(2)+'×';$('speedOut').textContent=speed().toFixed(2)+'×';
  $('split').hidden=!state.compare;$('nameA').textContent=techniques[state.tech].name;$('nameB').textContent=techniques[state.other].name;
  $('play').classList.toggle('paused',!state.playing);$('play').setAttribute('aria-label',state.playing?'Pause':'Play');
}
let dragging=false;
function wire(){
  for(const [k,s] of Object.entries(scenarios)){
    const b=document.createElement('button');b.type='button';b.dataset.scene=k;b.textContent=small.matches?s.short:s.name;
    small.addEventListener('change',()=>b.textContent=small.matches?s.short:s.name);
    b.onclick=()=>{state.scene=k;controls();restart();};$('scenes').append(b);
  }
  for(const [k,t] of Object.entries(techniques)){
    const b=document.createElement('button');b.type='button';b.dataset.tech=k;b.setAttribute('role','radio');
    b.textContent=t.name;const i=document.createElement('small');i.textContent=t.line;b.append(i);
    b.onclick=()=>{if(state.compare&&k===state.other)state.other=state.tech;state.tech=k;restart();};$('techniques').append(b);
    $('other').add(new Option(t.name,k));
  }
  for(const g of ['techniques','pace'])$(g).addEventListener('keydown',e=>{
    const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;
    e.preventDefault();const l=[...$(g).querySelectorAll('button')],b=l[(l.indexOf(document.activeElement)+d+l.length)%l.length];b.focus();b.click();
  });
  $('compare').onchange=e=>{state.compare=e.target.checked;if(state.other===state.tech)state.other=state.tech==='rigid'?'live':'rigid';restart();};
  $('other').onchange=e=>{state.other=e.target.value;if(state.other===state.tech)state.tech=Object.keys(techniques).find(k=>k!==state.other);state.compare=true;restart();};
  for(const k of ['size','speed'])$(k).oninput=e=>{state[k]=+e.target.value;if(k==='speed'&&Math.abs(state.speed-60)<3)state.speed=60;sync();};
  for(const k of ['strength','ductility','energy'])$(k).oninput=e=>{state[k]=+e.target.value;sync();later();};
  $('stress').onchange=e=>{state.stress=e.target.checked;};
  $('quality').onchange=e=>{state.quality=e.target.value;choose();for(const k in costs)delete costs[k];restart();};
  document.querySelectorAll('#pace button').forEach(b=>b.onclick=()=>{state.pace=b.dataset.pace;sync();});
  const toggle=()=>{if(!state.playing&&state.t>=scenarios[state.scene].end-.01){restart();return;}state.playing=!state.playing;sync();};
  $('play').onclick=toggle;$('again').onclick=restart;
  $('time').oninput=e=>{dragging=true;const d=scenarios[state.scene];state.playing=false;state.t=d.pace[0][0]+e.target.value/1000*(d.end-d.pace[0][0]);sync();};
  $('time').onchange=()=>{dragging=false;};
  $('more').onclick=()=>{const o=document.body.classList.toggle('open');$('more').setAttribute('aria-expanded',o);layout();};
  $('measure').onclick=measure;
  addEventListener('keydown',e=>{
    if(e.target.matches('input,select,button'))return;
    if(e.key===' '){e.preventDefault();toggle();}
    if(e.key==='r')restart();
    if(e.key==='h'){document.body.classList.toggle('plain');layout();}
  });
  addEventListener('resize',layout);
  view.addEventListener('webglcontextlost',e=>{e.preventDefault();stage.lost=true;failure('The graphics card dropped the page. Reload to continue.');});
}
async function measure(){
  const keep={...state};$('measure').disabled=true;
  for(const k in costs)if(k.startsWith(state.scene))delete costs[k];
  for(const k of Object.keys(techniques)){
    Object.assign(state,{tech:k,compare:false,pace:'real',speed:60});restart();state.t=0;
    await new Promise(done=>{const T0=performance.now();const wait=()=>{if(state.t>4||performance.now()-T0>25000)done();else setTimeout(wait,100);};wait();});
  }
  Object.assign(state,{tech:keep.tech,compare:keep.compare,pace:keep.pace,speed:keep.speed});$('measure').disabled=false;restart();
}
function choose(){
  fewer=null;
  if(state.quality!=='auto'){tier=state.quality;return;}
  const ms=rate();tier=touch||small.matches||ms>5?'low':ms>1.9?'medium':'high';
}
try{
  choose();
  stage=new Stage(view,{low:tier==='low'});
  wire();controls();restart();
  window.lab={state,stage,costs,scenarios,get views(){return views;},restart,controls,get orbit(){return orbit;},tier:()=>tier,
    // Tests step the clock by hand: small steps, so sparks are born in order.
    seek(t,dt=1/30){while(state.t<t-1e-6){state.t=Math.min(t,state.t+dt);for(const v of views){if(v.run.bake)v.run.bake(1e9);v.to(state.t);}}state.playing=false;draw(0);sync();},draw,sync,rebuild};
  if(!test)requestAnimationFrame(frame);
}catch(e){console.error(e);failure('This page needs WebGL 2 with float textures.');}
