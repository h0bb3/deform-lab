import {Vector3,Scene} from 'three';
import {buildHull,merge} from './structure.js';
import {tiers} from './structure.js';
import {Sim} from './sim.js';
import {Skin} from './skin.js';
import {buildMesh} from './hullmesh.js';
import {Stage,Model} from './stage.js';
import {Effects,WellEffect} from './fx.js';
import {scenarios,inward,place} from './scenarios.js';
import {LiveRun,BakedRun,Story} from './runs.js';
import {ChunkRun} from './chunks.js';
import {buildDamageCsv,bayBreakdown} from './damage.js';
import {pickPlate,inspectPlate,hiddenPlate,plateDelta,rankHotPlates,drawnPlates,canRank,PlateOutline} from './inspect.js';
import {stepOrbit,turnDistance} from './orbit.js';
import {clamp,mix,smooth} from './util.js';

const $=id=>document.getElementById(id),query=new URLSearchParams(location.search);
const techniques={
  rigid:{name:'Rigid sections',short:'Rigid',line:'A dozen pieces that stay stiff'},
  bent:{name:'Bent sections',short:'Bent',line:'Pieces that bend before they part'},
  baked:{name:'Baked',short:'Baked',line:'Solved once, then played back'},
  live:{name:'Live plates',short:'Live',line:'Every plate stretches, buckles and tears'},
};
const materials={
  steel:{strength:50,ductility:50,title:'Balanced hull steel (1.00× strength, 20% stretch)'},
  armour:{strength:80,ductility:45,title:'Heavy armour plate (2.30× strength, 18% stretch)'},
  glass:{strength:40,ductility:12,title:'Brittle shattering hull (0.76× strength, 8% stretch)'},
  alloy:{strength:28,ductility:82,title:'Soft ductile alloy (0.54× strength, 42% stretch)'},
};
const small=matchMedia('(max-width:820px),(max-height:480px)'),narrow=matchMedia('(max-width:560px),(max-width:740px) and (max-height:480px)'),shortTear=matchMedia('(max-width:740px) and (max-height:480px)'),touch=matchMedia('(pointer:coarse)').matches;
const motionPreference=matchMedia('(prefers-reduced-motion:reduce)');
// Polling .matches in the render loop can swallow the change event in Chromium.
let reducedMotion=motionPreference.matches;
const pick=(v,list,other)=>list.includes(v)?v:other;
const techList=Object.keys(techniques);
const homeSource=Object.fromEntries(Object.entries(scenarios).map(([k,s])=>[k,[...s.source]]));
const slider=(k,d)=>{const v=query.get(k);return v!==null&&v!==''&&Number.isFinite(+v)?Math.round(clamp(+v,0,100)):d;};
const startTech=pick(query.get('tech'),techList,'live'),startCompare=query.has('with');
let startOther=pick(query.get('with'),techList,startTech==='rigid'?'live':'rigid');
if(startCompare&&startOther===startTech)startOther=startTech==='rigid'?'live':'rigid';
const CUT_DEFAULT=55;
function parseCut(raw){
  if(raw===null||raw==='')return {cutaway:false,cutAxis:'side',cutDepth:CUT_DEFAULT};
  const s=raw.trim().toLowerCase();
  if(s==='0'||s==='false')return {cutaway:false,cutAxis:'side',cutDepth:CUT_DEFAULT};
  if(s==='1'||s==='true')return {cutaway:true,cutAxis:'side',cutDepth:CUT_DEFAULT};
  const m=/^(side|slice)(?:[-,:](-?\d+(?:\.\d+)?))?$/.exec(s);
  if(!m)return {cutaway:false,cutAxis:'side',cutDepth:CUT_DEFAULT};
  return {cutaway:true,cutAxis:m[1],cutDepth:m[2]!==undefined?Math.round(clamp(+m[2],0,100)):CUT_DEFAULT};
}
const startCut=parseCut(query.get('cut'));
const flag=k=>query.has(k)&&!['0','false'].includes((query.get(k)??'').trim().toLowerCase());
const state={
  scene:pick(query.get('scene'),Object.keys(scenarios),'reactor'),
  tech:startTech,
  other:startOther,compare:startCompare,wipe:flag('wipe'),cut:50,
  size:slider('size',50),strength:slider('strength',50),ductility:slider('ductility',50),energy:slider('energy',50),speed:slider('speed',60),
  pace:query.get('pace')==='real'?'real':'cinematic',stress:flag('stress'),plates:flag('plates'),
  ...startCut,loop:flag('loop'),quality:pick(query.get('detail'),['low','medium','high'],'auto'),
  orbitAuto:flag('orbit')&&!reducedMotion,t:-1.6,playing:true,
};
const rawAt=query.get('at');
if(rawAt&&scenarios[state.scene].movable){
  const a=rawAt.split(',').map(Number);
  if(a.length===3&&a.every(Number.isFinite))scenarios[state.scene].source=[clamp(a[0],-700,700),clamp(a[1],-200,200),clamp(a[2],-200,200)];
}
const rawT=query.get('t'),startAt=rawT!==null&&rawT!==''&&Number.isFinite(+rawT)?clamp(+rawT,scenarios[state.scene].pace[0][0],scenarios[state.scene].end):null;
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
    const p=params();this.load=JSON.stringify(p);
    this.run=tech==='live'?new LiveRun(s,def,p):tech==='baked'?new BakedRun(s,def,p):new ChunkRun(s,def,{...p,bent:tech==='bent'});
    const cap=this.run.sim?this.run.sim.cap:this.run.N;
    this.skin=new Skin(s,cap);this.model=new Model(geometry,this.skin,s);
    this.story=new Story(s,def,this.run);
    // Three rounds fill the rings three times over. An overwritten birth is
    // missing for good when the clock runs back, so a salvo gets room for all.
    const low=tier==='low';
    this.effects=new Effects(stage.u,def.hits?low?{sparks:7000,plates:1100,puffs:4000}:{sparks:15000,plates:2700,puffs:13000}:low?{sparks:2400,plates:600,puffs:900}:{});
    if(this.run.well)this.horizon=new WellEffect(stage.u,this.run.well);
    this.outline=new PlateOutline(stage.u.uCut,stage.u.uWell);
    this.solids=new Scene();this.solids.add(this.effects.sparks.m,this.effects.plates.m);
    this.gas=new Scene();this.gas.add(this.effects.puffs.m);
    this.shown=0;this.struck=0;this.seen=-9;this.before=new Float64Array(cap*3);this.rect=[0,0,1,1];this.scissor=[0,0,1,1];
    this.bayOpen=new Float32Array(s.bays);this.run.to(-1);this.spread();
    // A few hundred points of the hulls at the moment it starts, to frame them.
    const x=Float64Array.from(s.rest);place(def,s,1,x);this.points=[];
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
    for(let i=0;i<s.N;i+=11){
      const px=x[i*3],py=x[i*3+1],pz=x[i*3+2];
      this.points.push(new Vector3(px,py,pz));
      if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;if(pz<z0)z0=pz;if(pz>z1)z1=pz;
    }
    this.centre=new Vector3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
  }
  reset(){this.effects.clear();this.skin.reset();this.shown=0;this.seen=-9;this.count=0;this.met=false;this.struck=0;this.joins=false;this.bayOpen.fill(0);}
  to(t,limit){
    const {run,skin,model,story}=this;
    run.to(t,limit);
    const now=run.t,a=performance.now();
    skin.pose({x:run.x,q:run.q,N:run.N,origin:run.origin,heat:run.heat,scorch:story.soot(now),well:run.well,t:now});
    this.skinCost=performance.now()-a;
    if(now>this.seen)this.spawn(now);
    story.lights(now,model.fires,model.power);
    if(run.p&&now>0){
      const ramp=smooth(now,0,.06);
      for(let b=0;b<this.s.bays&&b<40;b++)model.gas[b]=clamp(run.p[b]/4e6,0,1)*ramp;
    }else model.gas.fill(0);
    model.upload();this.effects.flush();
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
      if(run.well){
        const well=run.well;
        if(t<1.6){
          effects.accrete(p,t,well);
          // Vapour escapes the torn bays as the pull dies away.
          if(shell&&this.bayOpen[bay]<5&&well.contains(...p,well.radius*1.45)){
            this.bayOpen[bay]++;
            const r=effects.r;
            effects.puff(p,o.map(u=>u/l*45),1.6+r()*.45,2.4,4,26,.36,1);
          }
          continue;
        }
        if(well.contains(...p,well.core(t)))continue;
      }
      let power=run.p?clamp(run.p[bay]/4e6,0,1):this.def.name==='Reactor blast'?Math.exp(-t/2):0;
      if(!run.p&&this.def.hits)for(const h of this.def.hits)if(t>=h.time)power=Math.max(power,.3*Math.exp((h.time-t)/1.2)*Math.exp(-(((p[0]-h.at[0])/170)**2)));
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
    const blows=this.def.hits??(this.def.name==='Broken back'?[{at:this.def.source,time:0}]:[]);
    while(this.struck<blows.length&&t>=blows[this.struck].time){
      const {at,time}=blows[this.struck++],r=effects.r,p=at.map((v,i)=>i?v*1.04:v),out=inward(at).map(v=>-v);
      shake=Math.max(shake,.8);
      const spray=(a,b,s)=>{const k=r.range(a,b);return out.map((e,i)=>e*k+r.range(-s,s));};
      for(let i=0;i<420;i++)effects.spark(p.map(e=>e+r.range(-22,22)),spray(30,330,150),time,r.range(1.4,5),r.range(.4,1.3),r.range(.7,1.2));
      // Thrown back out of the hole as a ragged cone, thin and fast.
      for(let i=0;i<54;i++){const s=r()**.6;effects.puff(p.map(e=>e+r.range(-14,14)),spray(15,260*s,26+80*s),time+r()*.35,r.range(.8,3.4),r.range(4,11),r.range(12,46),r.range(.18,.55),i%3===0?0:i%3);}
      for(let i=0;i<46;i++)effects.plate(p.map(e=>e+r.range(-34,34)),spray(20,150,70),time+r()*.3,r.range(1.5,7),.25);
    }
    for(let i=0;i<run.N*3;i++)before[i]=x[i];
    this.count=run.N;this.seen=t;
  }
  // How far the wreck as a whole has moved. The camera goes with it.
  drift(){
    const {run,s}=this,x=run.x,sum=[0,0,0];let n=0;
    for(let i=0;i<s.N;i+=5){n++;for(let c=0;c<3;c++)sum[c]+=x[i*3+c];}
    for(let c=0;c<3;c++)sum[c]/=n;
    this.home??=sum;return sum.map((v,c)=>v-this.home[c]);
  }
  // Distance and shift that put every point inside the picture.
  frame(cam,preset='quarter'){
    const spec=angleSpec(preset,this.def),[,,w,h]=this.rect,key=preset+'|'+w+'x'+h;
    if(this.fitted===key)return;this.fitted=key;
    const T=Math.tan(cam.fov*Math.PI/360),A=w/h,back=new Vector3(Math.sin(spec.yaw)*Math.cos(spec.pitch),Math.sin(spec.pitch),Math.cos(spec.yaw)*Math.cos(spec.pitch));
    const right=new Vector3(0,1,0).cross(back).normalize(),up=back.clone().cross(right);
    const baseAt=spec.target?new Vector3(...spec.target):this.centre.clone(),at=baseAt.clone(),p=new Vector3();
    const W=preset==='quarter'?this.def.camera.fill??(this.def.hulls.length>1?1.06:.9):.9,H=.72;
    let front=0;
    if(preset!=='quarter')for(const q of this.points)front=Math.max(front,p.copy(q).sub(baseAt).dot(back));
    const minD=preset!=='quarter'?front+460:0;
    let d=Math.max(900,minD);
    for(let n=0;n<14;n++){
      let l=9,r=-9,b=9,t=-9;
      for(const q of this.points){p.copy(q).sub(at);const z=Math.max(50,d-p.dot(back)),X=p.dot(right)/z/T/A,Y=p.dot(up)/z/T;l=Math.min(l,X);r=Math.max(r,X);b=Math.min(b,Y);t=Math.max(t,Y);}
      at.addScaledVector(right,(l+r)/2*T*A*d).addScaledVector(up,(b+t)/2*T*d);
      d=Math.max(minD,d*(1+(Math.max((r-l)/2/W,(t-b)/2/H)-1)*.8));
    }
    this.base={scale:d/spec.dist,shift:at.sub(baseAt)};
  }
  // How much wider the wreck has become than the hull was.
  spread(){
    const {run,s}=this,x=run.x,go=this.drift();let a=0;
    for(let i=0;i<s.N;i+=5)for(let c=0;c<3;c++)a+=(x[i*3+c]-go[c]-this.home[c])**2;
    a=Math.sqrt(a);this.wide??=a;return a/this.wide;
  }
  rub(r){
    const list=this.run.sim?.pairs;
    if(!list?.length)return this.run.hitAt?this.run.hitAt.map(v=>v+r.range(-40,40)):null;
    const i=list[Math.floor(r()*list.length/2)*2]*3,x=this.run.x;return [x[i],x[i+1],x[i+2]];
  }
  dispose(){this.model.dispose();this.outline.dispose();this.horizon?.dispose();for(const l of this.effects.layers){l.m.geometry.dispose();l.m.material.dispose();}}
}
function rebuild(keep=[]){
  views.forEach(v=>keep.includes(v)||v.dispose());
  views=[state.tech,...(state.compare?[state.other]:[])].map(t=>keep.find(v=>v.tech===t)??new View(t));
  if(inspected&&(!views[0]||views[0].s!==inspected.s||inspected.plate>=views[0].s.Q))clearInspect(false);
  stage.u.uWave.value=views[0].wave;layout();
  if(!stage.lost)$('note').hidden=true;
}
// Other techniques, same moment. What is already on screen stays untouched,
// and only the new hull has to be solved up to it.
function retake(){
  state.t=goal??=state.t;kept=true;
  const used=[state.tech,...(state.compare?[state.other]:[])],now=JSON.stringify(params());
  if(inspected&&state.compare&&inspected.tech===views[1]?.tech&&!used.includes(inspected.tech))inspected.tech=state.other;
  rebuild(views.filter(v=>used.includes(v.tech)&&v.load===now));sync();
}
function sourceMoved(scene=state.scene){
  const def=scenarios[scene],base=homeSource[scene];
  return Boolean(def.movable&&def.source.some((v,i)=>Math.abs(v-base[i])>.05));
}
function hullChanged(){
  return state.size!==50||state.strength!==50||state.ductility!==50||state.energy!==50||sourceMoved();
}
const activeMaterial=()=>Object.keys(materials).find(k=>materials[k].strength===state.strength&&materials[k].ductility===state.ductility)??null;
function setMaterial(name){
  const m=materials[name];if(!m)return;
  const used=[state.tech,...(state.compare?[state.other]:[])];
  if(used.every(t=>t==='rigid'))return;
  if(state.strength===m.strength&&state.ductility===m.ductility)return;
  clearTimeout(pending);
  state.strength=m.strength;state.ductility=m.ductility;
  restart();
  pushUrl(true);
}
function resetHull(){
  if(!hullChanged())return;
  clearTimeout(pending);
  state.size=state.strength=state.ductility=state.energy=50;
  scenarios[state.scene].source=[...homeSource[state.scene]];
  restart();
  pushUrl(true);
}
function linkFor(includeTime=false){
  const u=new URL(location.href),q=new URLSearchParams(),def=scenarios[state.scene];
  if(state.scene!=='reactor')q.set('scene',state.scene);
  if(state.tech!=='live'||state.compare)q.set('tech',state.tech);
  if(state.compare)q.set('with',state.other);
  if(state.compare&&state.wipe)q.set('wipe','1');
  if(state.size!==50)q.set('size',String(state.size));
  if(state.strength!==50)q.set('strength',String(state.strength));
  if(state.ductility!==50)q.set('ductility',String(state.ductility));
  if(state.energy!==50)q.set('energy',String(state.energy));
  if(state.speed!==60)q.set('speed',String(state.speed));
  if(state.pace!=='cinematic')q.set('pace',state.pace);
  if(state.stress)q.set('stress','1');
  if(state.plates)q.set('plates','1');
  if(state.cutaway)q.set('cut',state.cutDepth===CUT_DEFAULT?state.cutAxis:`${state.cutAxis}-${state.cutDepth}`);
  if(state.loop)q.set('loop','1');
  if(state.orbitAuto)q.set('orbit','1');
  if(state.quality!=='auto')q.set('detail',state.quality);
  if(sourceMoved())q.set('at',def.source.map(v=>+v.toFixed(1)).join(','));
  if(includeTime){
    const moment=clamp(goal??state.t,def.pace[0][0],def.end);
    q.set('t',String(+moment.toFixed(3)));
  }
  const s=q.toString();
  u.search=s?'?'+s:'';u.hash='';
  return u.href;
}
let urlTimer=0,urlAt=0,lastUrl='',measuring=false,copyTimer=0,saveTimer=0,csvTimer=0,peakTimer=0;
function writeUrl(url){
  if(test||measuring||url===lastUrl)return;
  clearTimeout(urlTimer);lastUrl=url;urlAt=performance.now();
  try{history.replaceState(null,'',url);}catch{}
}
function pushUrl(immediate=false){
  if(test||measuring)return;
  const url=linkFor(!state.playing);
  if(url===lastUrl)return;
  clearTimeout(urlTimer);
  const wait=immediate?0:Math.max(0,150-(performance.now()-urlAt));
  if(!wait)writeUrl(url);else urlTimer=setTimeout(()=>writeUrl(linkFor(!state.playing)),wait);
}
function shareLabel(){return narrow.matches?'Link':'Copy link';}
async function copyLink(){
  const url=linkFor(true);
  if(!state.playing)writeUrl(url);
  let ok=false;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);ok=true;}}catch{}
  if(!ok){
    const prev=document.activeElement;
    try{
      const el=document.createElement('textarea');
      el.value=url;el.setAttribute('readonly','');el.style.cssText='position:fixed;top:-9999px;opacity:0';
      document.body.append(el);el.select();ok=document.execCommand('copy');el.remove();
    }catch{}
    prev?.focus?.({preventScroll:true});
  }
  if(!ok)writeUrl(url);
  clearTimeout(copyTimer);
  const btn=$('share'),say=ok?'Link copied':'Link updated in address bar';
  btn.textContent=ok?'Copied':'Use URL';
  btn.setAttribute('aria-label',say);
  btn.classList.add('copied');
  $('announced').textContent=say;
  copyTimer=setTimeout(()=>{btn.textContent=shareLabel();btn.setAttribute('aria-label','Copy link');btn.classList.remove('copied');$('announced').textContent='';},1800);
}
function restart(at=null,digits=1){
  clearTimeout(pending);
  const def=scenarios[state.scene];
  if(fewer){tier=fewer;fewer=null;for(const k in costs)delete costs[k];}
  shake=0;clockDigits=digits;
  if(typeof at!=='number'){
    goal=null;kept=false;state.t=def.pace[0][0];state.playing=true;
  }else{
    goal=at;kept=true;state.t=at;state.playing=false;
    $('time').value=Math.round((at-def.pace[0][0])/(def.end-def.pace[0][0])*1000);
  }
  rebuild();sync();
}
function loopRestart(){
  const def=scenarios[state.scene];
  shake=0;clockDigits=1;goal=null;kept=false;
  if(!orbit.held&&orbit.angle==='quarter')orbit.idle=0;
  state.t=def.pace[0][0];state.playing=true;
  for(const v of views)v.reset();
  readout(state.t);
}
function setLoop(on){
  if(typeof on==='boolean'&&on!==state.loop){
    state.loop=on;
    sync(false);
    pushUrl(true);
  }
  return state.loop;
}
let pending=0;
function later(){clearTimeout(pending);pending=setTimeout(()=>restart(),180);}

const isWipe=()=>views.length>1&&state.wipe;
function viewBox(ignoreSheet=false){
  const w=innerWidth,h=innerHeight,d=stage.dpr;
  const plain=document.body.classList.contains('plain');
  const right=small.matches||plain?0:296,
    // On a phone the open sheet takes the lower part, and the ship moves up.
    open=!ignoreSheet&&small.matches&&!plain&&document.body.classList.contains('open'),
    foot=document.querySelector('footer').offsetHeight,
    sheet=open&&h>w?$('panel').offsetHeight:0,
    bottom=plain?0:foot+sheet;
  const W=Math.min(view.width,Math.max(1,Math.round((w-right)*d))),y=Math.round(bottom*d),H=Math.max(1,view.height-y);
  const wipe=isWipe();
  const stacked=!wipe&&views.length>1&&small.matches&&h>w;
  let rects,scissors;
  if(views.length<2){
    rects=[[0,y,W,H]];scissors=rects;
  }else if(wipe){
    const cut=clamp(Math.round(W*state.cut/100),0,W);
    rects=[[0,y,W,H],[0,y,W,H]];
    scissors=[[0,y,cut,H],[cut,y,W-cut,H]];
  }else if(stacked){
    rects=[[0,y+(H>>1),W,H-(H>>1)],[0,y,W,H>>1]];scissors=rects;
  }else{
    rects=[[0,y,W>>1,H],[W>>1,y,W-(W>>1),H]];scissors=rects;
  }
  return {x:0,y,W,H,wipe,stacked,rects,scissors,open,foot};
}
function positionSplit(){
  const hr=document.querySelector('header').getBoundingClientRect();
  if(hr.height>0)document.documentElement.style.setProperty('--split-top',Math.max(16,Math.round(hr.bottom+10))+'px');
}
function syncCurtain(){
  const on=state.compare&&state.wipe,pct=state.cut,shown=Math.round(pct);
  $('split').classList.toggle('wipe',on);
  $('split').style.setProperty('--cut',pct+'%');
  const c=$('curtain');c.hidden=!on;
  c.setAttribute('aria-valuenow',String(shown));
  c.setAttribute('aria-valuetext',shown+'%');
  $('nameA').classList.toggle('dim',on&&pct<=1);
  $('nameB').classList.toggle('dim',on&&pct>=99);
}
function setCut(pct){
  const next=clamp(Math.round(pct*10)/10,0,100);
  if(next===state.cut)return;
  state.cut=next;
  syncCurtain();
  const box=viewBox(false);
  views.forEach((v,i)=>v.scissor=box.scissors[i]);
  if(inspected)inspected.placed=false;
  wake();
}
function setCompareMode(mode){
  const next=mode==='curtain';
  if(next===state.wipe)return;
  state.wipe=next;
  layout();sync();
}
function swapCompare(){
  if(!state.compare||views.length!==2)return;
  // Keep the runs and any pending seek or bake. Only their screen positions change.
  [state.tech,state.other]=[state.other,state.tech];
  views=[views[1],views[0]];
  layout();sync(false);pushUrl(true);
  updateFine();
  $('announced').textContent=`Technique A is now ${techniques[state.tech].name}. Technique B is now ${techniques[state.other].name}.`;
}
function layout(){
  const w=innerWidth,h=innerHeight,most=tier==='low'?1.6:tier==='medium'?1.5:2;
  let d=Math.min(devicePixelRatio||1,most);
  if(w*h*d*d>3.4e6)d=Math.sqrt(3.4e6/(w*h));
  d*=scale;
  if(test&&query.has('dpr'))d=+query.get('dpr');
  if(stage.w!==w||stage.h!==h||stage.dpr!==d)stage.size(w,h,d);
  const box=viewBox(false);
  if(box.open&&h>480)document.documentElement.style.setProperty('--note-y',Math.round((h-box.foot-$('panel').offsetHeight)/2)+'px');
  else document.documentElement.style.removeProperty('--note-y');
  views.forEach((v,i)=>{v.rect=box.rects[i];v.scissor=box.scissors[i];});
  positionSplit();
  if(inspected)inspected.placed=false;
  updateInspect();
  wake();
}
function pngName(){
  const real=state.t*metres()/1200,val=Math.abs(real)<5e-4?0:real;
  return `deform-${state.scene}-${state.tech}${views.length>1?'-vs-'+state.other:''}-${val<0?'m':''}${Math.abs(val).toFixed(clockDigits)}s.png`;
}
const canSave=()=>views.length>0&&!stage?.lost&&!baking()&&views.every(v=>v.seen>=-8&&Math.abs(v.run.t-state.t)<1e-3);
function syncSave(){
  const btn=$('savePng'),ok=canSave();
  if(ok)btn.removeAttribute('aria-disabled');else btn.setAttribute('aria-disabled','true');
  btn.title=ok?(state.compare?(state.wipe?'Save curtain comparison as PNG':'Save side-by-side comparison as PNG'):'Save current view as PNG'):'Waiting for all views to reach the same moment';
}
const canExportCsv=()=>views.length>0&&!baking();
function syncCsv(){
  const btn=$('exportCsv'),ok=canExportCsv();
  if(ok)btn.removeAttribute('aria-disabled');else btn.setAttribute('aria-disabled','true');
  btn.title=ok?(views.length>1?'Export A/B damage curves as CSV':'Export damage curve as CSV'):'Waiting for bake to finish';
}
function csvName(){
  return `deform-${state.scene}-${state.tech}${views.length>1?'-vs-'+state.other:''}.csv`;
}
function damageCsv(){
  return buildDamageCsv(views.map(v=>({tech:v.tech,hasSim:Boolean(v.run.sim),series:v.run.damageSeries(),at:t=>v.run.damageAt(t)})),metres()/1200);
}
function exportCsv(){
  if(!canExportCsv())return;
  const csv=damageCsv(),filename=csvName();
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});
  const href=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=href;a.download=filename;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(href),30000);
  clearTimeout(csvTimer);
  const btn=$('exportCsv');
  btn.textContent='Saved';btn.setAttribute('aria-label','CSV saved');btn.classList.add('saved');
  $('announced').textContent='CSV saved';
  csvTimer=setTimeout(()=>{btn.textContent='Export CSV';btn.setAttribute('aria-label','Export CSV');btn.classList.remove('saved');$('announced').textContent='';},1800);
}
function shadowRadius(){
  const v=views[0],box=v.run,k=orbit.target,d0=v.drift();
  v.frame(stage.camera,orbit.preset);
  const go=orbit.raw?d0:[v.base.shift.x+d0[0],v.base.shift.y+d0[1],v.base.shift.z+d0[2]];
  let far=300;
  for(let i=0;i<box.N;i+=7){const d=Math.hypot(box.x[i*3]-k.x-go[0],box.x[i*3+1]-k.y-go[1],box.x[i*3+2]-k.z-go[2]);if(d>far)far=d;}
  return Math.min(far+40,1500);
}
function cutPlane(){
  if(!state.cutaway)return [0,0,0,0];
  return state.cutAxis==='slice'?[1,0,0,mix(560,-560,state.cutDepth/100)]:[0,0,1,mix(130,-120,state.cutDepth/100)];
}
function applyCut(){
  const [x,y,z,w]=cutPlane();
  stage.u.uCut.value.set(x,y,z,w);
}
function renderStill(dt=0,clean=false){
  const k=orbit.target,far=shadowRadius();
  stage.u.uStressView.value=state.stress?1:0;
  stage.u.uPlateGrid.value=state.plates?1:0;
  applyCut();
  stage.u.uDetail.value=clamp(metres()/1200,.35,5);
  stage.u.uStreak.value=.05;
  stepCamera(dt,dt===0);
  for(const v of views){
    stage.u.uTime.value=v.run.t;aim(state.t,v);applyInspectVisual(v,clean);
    const [,,sw,sh]=v.scissor??v.rect;
    if(sw>0&&sh>0)stage.render(v,{focus:k.clone().add(new Vector3(...v.off)),radius:far,exposure});
  }
}
function savePng(){
  if(!canSave())return;
  const shot=viewBox(true),prevR=views.map(v=>v.rect),prevS=views.map(v=>v.scissor);
  const swapped=prevR.some((r,i)=>r.some((n,j)=>n!==shot.rects[i][j]))||prevS.some((s,i)=>!s||s.some((n,j)=>n!==shot.scissors[i][j]));
  if(swapped)views.forEach((v,i)=>{v.rect=shot.rects[i];v.scissor=shot.scissors[i];});
  const omitMarkers=views.length>1&&activePlate()>=0;
  renderStill(0,omitMarkers);
  const sy=Math.max(0,view.height-(shot.y+shot.H)),sw=Math.min(shot.W,view.width-shot.x),sh=Math.min(shot.H,view.height-sy);
  const out=document.createElement('canvas');out.width=sw;out.height=sh;
  const ctx=out.getContext('2d');
  ctx.drawImage(view,shot.x,sy,sw,sh,0,0,sw,sh);
  if(swapped){stage.clear();views.forEach((v,i)=>{v.rect=prevR[i];v.scissor=prevS[i];});}
  if(swapped||omitMarkers)renderStill();
  if(views.length>1){
    const dpr=stage.dpr,lw=Math.max(1,Math.round(dpr));
    const nameA=techniques[views[0].tech].name,nameB=techniques[views[1].tech].name;
    ctx.save();
    const drawText=()=>{
      ctx.font=`600 ${Math.round(14*dpr)}px "Inter",system-ui,-apple-system,"Segoe UI",sans-serif`;
      ctx.fillStyle='#e9e6df';ctx.shadowColor='#000';ctx.shadowBlur=8*dpr;ctx.shadowOffsetY=1*dpr;
    };
    if(shot.wipe){
      const cut=shot.scissors[0][2];
      if(cut>0&&cut<sw){
        ctx.fillStyle='rgba(255,255,255,0.45)';
        ctx.fillRect(cut-Math.floor(lw/2),0,lw,sh);
      }
      drawText();
      ctx.textBaseline='top';
      if(cut>0){ctx.textAlign='left';ctx.fillText(nameA,16*dpr,16*dpr);}
      if(cut<sw){ctx.textAlign='right';ctx.fillText(nameB,sw-16*dpr,16*dpr);}
    }else if(shot.stacked){
      const mid=sh-shot.rects[1][3];
      ctx.fillStyle='rgba(255,255,255,0.25)';
      ctx.fillRect(0,mid-Math.floor(lw/2),sw,lw);
      drawText();
      ctx.textAlign='left';ctx.textBaseline='bottom';ctx.fillText(nameA,16*dpr,mid-10*dpr);
      ctx.textBaseline='top';ctx.fillText(nameB,16*dpr,mid+10*dpr);
    }else{
      const mid=shot.rects[1][0];
      ctx.fillStyle='rgba(255,255,255,0.25)';
      ctx.fillRect(mid-Math.floor(lw/2),0,lw,sh);
      drawText();
      ctx.textBaseline='bottom';
      ctx.textAlign='right';ctx.fillText(nameA,mid-14*dpr,sh-16*dpr);
      ctx.textAlign='left';ctx.fillText(nameB,mid+14*dpr,sh-16*dpr);
    }
    ctx.restore();
  }
  const filename=pngName();
  const finish=href=>{
    const a=document.createElement('a');a.href=href;a.download=filename;
    document.body.append(a);a.click();a.remove();
    if(href.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(href),30000);
    clearTimeout(saveTimer);
    const btn=$('savePng');
    btn.textContent='Saved';btn.setAttribute('aria-label','PNG saved');btn.classList.add('saved');
    $('announced').textContent='PNG saved';
    saveTimer=setTimeout(()=>{btn.textContent='Save PNG';btn.setAttribute('aria-label','Save PNG');btn.classList.remove('saved');$('announced').textContent='';},1800);
  };
  if(out.toBlob)out.toBlob(b=>finish(b?URL.createObjectURL(b):out.toDataURL('image/png')),'image/png');
  else finish(out.toDataURL('image/png'));
}
function pace(t){
  const real=1200/metres();
  return state.pace==='real'?real:real*slowed(t);
}
function slowed(t){
  const list=scenarios[state.scene].pace;let i=1;
  while(i<list.length-1&&t>list[i][0])i++;
  const [a,b]=[list[i-1],list[i]];
  return mix(a[1],b[1],smooth(t,a[0],b[0]));
}

const angleList=['quarter','side','top','bow'];
function angleSpec(name,def){
  if(name==='side')return {yaw:0,pitch:0,dist:def.camera.dist,target:null};
  if(name==='top')return {yaw:0,pitch:1.48,dist:def.camera.dist,target:null};
  if(name==='bow')return def.hulls.length>1?{yaw:1.12,pitch:.48,dist:def.camera.dist,target:null}:{yaw:Math.PI/2,pitch:.16,dist:def.camera.dist,target:null};
  return def.camera;
}
function syncAngles(){
  document.querySelectorAll('#angles button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.angle===orbit?.angle)));
}
function clearAngle(){
  if(inspected)inspected.placed=false;
  if(orbit?.angle){orbit.angle=null;syncAngles();}
}
function setOrbit(on){
  if(typeof on==='boolean'&&on!==state.orbitAuto){
    state.orbitAuto=$('orbit').checked=on;
    if(on){
      orbit.turnFrom=orbit.turnScale;orbit.turnTime=0;
      clearAngle();wake();
    }
    pushUrl(true);
  }
  return state.orbitAuto;
}
function setAngle(name='quarter'){
  if(inspected)inspected.placed=false;
  if(orbit)setOrbit(false);
  const preset=angleList.includes(name)?name:'quarter';
  const def=scenarios[state.scene],spec=angleSpec(preset,def);
  const target=spec.target?new Vector3(...spec.target):views[0]?.centre.clone()??new Vector3(...def.camera.target);
  // Keep the writable lab.orbit.yaw, .target and .raw API for still scripts.
  orbit=Object.assign(on=>setOrbit(on),{
    yaw:spec.yaw,pitch:spec.pitch,dist:spec.dist,target,held:false,push:0,idle:0,
    turnTime:0,turnFrom:1,turnScale:1,manualFraming:false,preset,angle:state.orbitAuto?null:preset,
  });
  syncAngles();
  wake();
}
// Look around: drag to turn, pinch or wheel to come closer, right drag to move.
function controls(){setAngle('quarter');}
function closePanel(returnFocus=false){
  if(!document.body.classList.contains('open'))return;
  document.body.classList.remove('open');
  $('more').setAttribute('aria-expanded','false');
  if(returnFocus&&small.matches&&!document.body.classList.contains('plain'))$('more').focus({preventScroll:true});
  else if(small.matches&&$('panel').contains(document.activeElement))document.activeElement.blur();
  layout();
}
const fingers=new Map();
let clickDown=null,wasMulti=false,inspectTimer=0;
view.addEventListener('pointerdown',e=>{
  setOrbit(false);
  const hadPanel=small.matches&&document.body.classList.contains('open');
  if(hadPanel)closePanel();
  view.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY,e.button]);orbit.held=true;
  if(fingers.size>1){wasMulti=true;clickDown=null;clearTimeout(inspectTimer);inspectTimer=0;}
  else if(e.button===0&&!hadPanel&&!document.body.classList.contains('plain')){wasMulti=false;clickDown={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};}
  else clickDown=null;
});
view.addEventListener('pointercancel',e=>{
  fingers.delete(e.pointerId);
  if(clickDown&&e.pointerId===clickDown.id)clickDown=null;
  if(!fingers.size)wasMulti=false;
});
view.addEventListener('pointermove',e=>{
  const p=fingers.get(e.pointerId);if(!p)return;
  const dx=e.clientX-p[0],dy=e.clientY-p[1];
  if(!dx&&!dy)return;
  if(clickDown&&e.pointerId===clickDown.id&&Math.hypot(e.clientX-clickDown.x,e.clientY-clickDown.y)>6){
    clickDown.moved=true;clearTimeout(inspectTimer);inspectTimer=0;
  }
  if(fingers.size===2){
    const [o]=[...fingers].filter(([k])=>k!==e.pointerId).map(([,v])=>v);
    const a=Math.hypot(p[0]-o[0],p[1]-o[1]),b=Math.hypot(e.clientX-o[0],e.clientY-o[1]);
    orbit.dist=clamp(orbit.dist*a/Math.max(b,1),130,9000);pan(dx/2,dy/2);
  }else if(p[2]===2||e.shiftKey)pan(dx,dy);
  else{orbit.yaw-=dx*.005;orbit.pitch=clamp(orbit.pitch+dy*.005,-1.5,1.5);}
  p[0]=e.clientX;p[1]=e.clientY;
  clearAngle();
  wake();
});
function pan(dx,dy){
  orbit.manualFraming=true;
  const k=orbit.dist/innerHeight*.7;
  orbit.target.addScaledVector(stage.u.uRight.value,-dx*k).addScaledVector(stage.u.uUp.value,dy*k);
}
function onWheel(e){
  e.preventDefault();setOrbit(false);orbit.held=true;orbit.manualFraming=true;
  orbit.dist=clamp(orbit.dist*Math.exp(e.deltaY*.001),130,9000);clearAngle();wake();
}
view.addEventListener('contextmenu',e=>e.preventDefault());
view.addEventListener('wheel',onWheel,{passive:false});

// Single click: inspect a plate. Double click / double tap: hit the hull there instead.
let tapped=0,tapAt=[0,0];
view.addEventListener('pointerup',e=>{
  fingers.delete(e.pointerId);
  const clean=clickDown&&e.pointerId===clickDown.id&&!clickDown.moved&&!wasMulti;
  if(clickDown&&e.pointerId===clickDown.id)clickDown=null;
  if(!fingers.size)wasMulti=false;
  if(!clean)return;
  const now=performance.now(),close=Math.hypot(e.clientX-tapAt[0],e.clientY-tapAt[1])<24;
  if(now-tapped<360&&close){
    clearTimeout(inspectTimer);inspectTimer=0;tapped=0;
    if(scenarios[state.scene].movable)strikeAt(e.clientX,e.clientY);
    else inspectAt(e.clientX,e.clientY);
  }else{
    tapped=now;tapAt=[e.clientX,e.clientY];
    if(scenarios[state.scene].movable){
      clearTimeout(inspectTimer);
      // Raycast at pointerup so moving hulls pick the exact plate under the click;
      // defer only showing the card so a double-click strike cancels cleanly.
      const picked=pickAt(e.clientX,e.clientY);
      inspectTimer=setTimeout(()=>{inspectTimer=0;commitInspect(picked);},250);
    }else inspectAt(e.clientX,e.clientY);
  }
});
let inspected=null,inspectKey='';
function inspectView(){
  if(!inspected||!views.length)return null;
  let v=views.find(k=>k.tech===inspected.tech);
  if(!v){v=views[0];inspected.tech=v.tech;}
  return v;
}
function activePlate(){
  if(!inspected||document.body.classList.contains('plain')||!views[0]||views[0].s!==inspected.s||inspected.plate>=views[0].s.Q)return -1;
  return inspected.plate;
}
function applyInspectVisual(v,clean=false){
  const p=clean?-1:activePlate();
  const show=p>=0&&v.seen>=-8&&!hiddenPlate(v,p,cutPlane());
  stage.u.uPick.value=show?p:-1;
  if(show)v.outline.update(v,p,stage.camera.position,state.stress,listedPlate()?[v.rect[2],v.rect[3],stage.dpr]:null);
  else v.outline.hide();
}
const listedPlate=()=>views.length>1||inspected?.peak||inspected?.byBay;
function clearInspect(redraw=true){
  clearTimeout(inspectTimer);inspectTimer=0;
  if(!inspected)return;
  inspected=null;inspectKey='';
  $('inspector').hidden=true;
  $('inspector').classList.remove('top','left');
  for(const v of views)v.outline.hide();
  if(redraw)wake();
}
// Closed by the visitor: focus inside the card goes back to where the card came from.
function closeInspector(){
  const inside=$('inspector').contains(document.activeElement),peak=inspected?.peak;
  let back;
  if(inside&&inspected?.byBay){
    const row=$('bayStats').querySelector(`tr[data-bay="${inspected.s.bay[inspected.plate]}"]`);
    back=row?.querySelector(`td[data-tech="${inspected.tech}"] .bayPick`);
    if(!back?.offsetWidth)back=$('bayDetails').querySelector('summary');
  }
  clearInspect(true);$('announced').textContent='Plate inspector closed';
  if(inside)(small.matches?$('more'):peak?$('inspectPeak'):back)?.focus({preventScroll:!back});
}
function setInspect(plate,tech=null){
  clearTimeout(inspectTimer);inspectTimer=0;
  if(plate===null||plate===false){clearInspect(true);return null;}
  const v=(tech&&views.find(k=>k.tech===tech))??views[0];
  if(!v||!Number.isInteger(plate)||plate<0||plate>=v.s.Q)return null;
  inspected={plate,tech:v.tech,s:v.s};inspectKey='';
  updateInspect(true);
  wake();
  return inspectPlate(v,plate,metres(),cutPlane());
}
function signed(value,digits=1){
  const n=Math.abs(value).toFixed(digits);
  return (+n===0?'':value>0?'+':'−')+n;
}
// Subtract at display precision so the numbers in the two columns add up.
function plateReading(info,v){
  const waiting=(v.run.ready??1)<1?'Baking…':v.seen<-8||v.joins&&Math.abs(v.run.t-state.t)>1e-6?'Syncing…':null;
  return {
    ...info,hidden:waiting||info.hidden,
    strain:Math.round(info.strain*1000)/1000,heat:Math.round(info.heat*100)/100,
    move:Math.round(info.move*10)/10,tearTime:info.tearTime===null?null:Math.round(info.tearTime*100)/100,
  };
}
function compareReadout(pair){
  const readings=pair.map((info,i)=>plateReading(info,views[i])),delta=plateDelta(...readings);
  const values=readings.map(info=>{
    if(info.hidden)return ['–',info.hidden,'–','–'];
    const status=info.tearTime===null?info.status:`Torn at ${info.tearTime.toFixed(2)}s`;
    return [signed(100*info.strain)+'%',status,info.move.toFixed(1),Math.round(100*info.heat)+'%'];
  });
  const diff=delta?[
    signed(delta.strain*100)+' pp',
    delta.only?delta.only+' only':delta.tear===null?'–':signed(delta.tear,2)+' s',
    signed(delta.move),signed(delta.heat*100,0)+' pp',
  ]:['–','–','–','–'];
  const table=$('insCompare');
  for(const [i,info] of pair.entries()){
    const name=$(i?'insB':'insA'),tech=techniques[info.tech];
    if(name.textContent!==tech.short){name.textContent=tech.short;name.title=tech.name;}
  }
  // Keep the table and row headers stable during playback.
  [...values,diff].forEach((column,c)=>column.forEach((text,r)=>{
    const cell=table.tBodies[0].rows[r].cells[c+1];
    if(cell.textContent===text)return;
    cell.textContent=text;
    cell.className=text==='–'?'na':r===0?(text.startsWith('+')?'insPull':text.startsWith('−')?'insPress':''):
      r===1&&text.startsWith('Torn')?'insHot':'';
  }));
}
function updateInspect(force=false){
  if(!inspected){$('inspector').hidden=true;return;}
  const v=inspectView();
  if(!v||v.s!==inspected.s||inspected.plate>=v.s.Q){clearInspect(false);return;}
  syncNext();
  const multi=views.length>1,viewIdx=views.indexOf(v),cut=cutPlane(),length=metres();
  const pair=views.map(view=>inspectPlate(view,inspected.plate,length,cut)),info=pair[viewIdx];
  const card=$('inspector'),upright=small.matches&&innerHeight>innerWidth;
  const away=Boolean(inspected.away&&listedPlate());
  card.classList.toggle('top',away&&upright);
  card.classList.toggle('left',away&&!upright);
  card.classList.toggle('compare',multi);
  card.hidden=false;
  $('insCompare').hidden=!multi;
  $('insTechWrap').hidden=!multi;
  $('insStatus').hidden=multi;
  if(multi){
    compareReadout(pair);
    const key=`pair|${info.id}|${viewIdx}|${info.tech}|${info.zone}`;
    if(!force&&key===inspectKey)return;
    inspectKey=key;
    $('insId').textContent=`Plate #${info.id}`;
    $('insSw').className=viewIdx?'sw b':'sw a';$('insTech').textContent=techniques[v.tech].short;
    $('insZoneText').textContent=info.zone;
    card.querySelector('.insGrid').hidden=$('insMeter').hidden=$('insNote').hidden=true;
    return;
  }
  const strainPct=Math.abs(info.strain)*100;
  const strainTxt=strainPct<.05?'0.0%':(info.strain>0?'+':'−')+(strainPct<99.95?strainPct.toFixed(1):Math.round(strainPct))+'%';
  const strainCls=strainPct<.05?'':info.strain>0?'insPull':'insPress';
  const limitTxt=info.hasSim?(info.tearLimit*100).toFixed(1)+'%':'–';
  const heatPct=Math.round(info.heat*100),heatTxt=heatPct+'%';
  const distTxt=Math.round(info.distance).toLocaleString('en')+' m';
  const seamsTxt=!info.consumed&&info.hasSim&&info.tornSeams>0?` · ${info.tornSeams}/${info.joinedSeams} seams torn`:'';
  const zoneTxt=info.zone+seamsTxt;
  const barPct=info.hasSim?Math.round(info.tearRatio*100):0;
  const barCls=info.statusKey==='torn'||info.statusKey==='detached'?'torn':info.tearRatio>=.5?'warn':'';
  const key=`${info.id}|${info.status}|${zoneTxt}|${strainTxt}|${limitTxt}|${heatTxt}|${distTxt}|${info.distLabel}|${barPct}|${barCls}|${info.note??''}`;
  if(!force&&key===inspectKey)return;
  inspectKey=key;
  $('insId').textContent=`Plate #${info.id}`;
  const st=$('insStatus');st.textContent=info.status;st.dataset.status=info.statusKey;
  $('insZoneText').textContent=zoneTxt;
  $('inspector').querySelector('.insGrid').hidden=!!info.consumed;
  $('insMeter').hidden=!info.hasSim||!!info.consumed;
  const bar=$('insBar');bar.style.width=barPct+'%';bar.className=barCls;
  const sEl=$('insStrain');sEl.textContent=strainTxt;sEl.className=strainCls;
  const lEl=$('insLimit');lEl.textContent=limitTxt;lEl.className=info.hasSim?'':'na';
  const hEl=$('insHeat');hEl.textContent=heatTxt;hEl.className=heatPct>=10?'insHot':'';
  $('insDistLabel').textContent=info.distLabel;
  $('insDist').textContent=distTxt;
  const noteEl=$('insNote');noteEl.hidden=!info.note;if(info.note)noteEl.textContent=info.note;
}
function pickAt(cx,cy,shellOnly=false){
  if(baking()||document.body.classList.contains('plain'))return {skip:true};
  const X=cx*stage.dpr,Y=(innerHeight-cy)*stage.dpr;
  const v=views.find(v=>{const r=v.scissor??v.rect;return X>=r[0]&&X<r[0]+r[2]&&Y>=r[1]&&Y<r[1]+r[3];});
  if(!v||v.seen<-8)return {skip:true};
  stepCamera(0,true);aim(state.t,v);
  const cam=stage.camera;cam.aspect=v.rect[2]/v.rect[3];cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const mx=(X-v.rect[0])/v.rect[2]*2-1,my=(Y-v.rect[1])/v.rect[3]*2-1;
  const hit=pickPlate(v,cam,mx,my,cutPlane(),6,shellOnly);
  return {hit,tech:v.tech,s:v.s};
}
// The list behind Next holds for one moment of one run, seen one way.
const peakMode=()=>damageMetric==='tears'?'tears':'strain';
const peakKey=v=>[v.run.t,...cutPlane(),damageMetric].join();
const peakFresh=()=>{
  const p=inspected?.peak,v=p&&inspectView();
  // Once left it stays stale: a moment come back to on the tape is not quite the solver's own.
  if(p&&!p.stale)p.stale=v!==peakView()||p.run!==v.run||p.key!==peakKey(v);
  return Boolean(p&&!p.stale);
};
function peakView(){
  const list=views.filter(v=>canRank(v)&&v.seen>=-8);
  return list.find(v=>v.tech===inspected?.tech)??list.find(v=>(v.scissor??v.rect)[2]>0)??list[0]??null;
}
// Draw the curtain past a newly listed plate. Manual picks leave it where it is.
function uncover(v,plate){
  if(!isWipe())return;
  stepCamera(0,true);aim(state.t,v);
  const cam=stage.camera,at=new Vector3(),{x,q}=v.run;
  cam.aspect=v.rect[2]/v.rect[3];cam.updateProjectionMatrix();cam.updateMatrixWorld();
  for(let k=0;k<4;k++){const n=q[plate*4+k]*3;at.x+=x[n]/4;at.y+=x[n+1]/4;at.z+=x[n+2]/4;}
  at.project(cam);
  const pct=(at.x+1)*50,room=2600/innerWidth;
  setCut(v===views[0]?Math.max(state.cut,pct+room):Math.min(state.cut,pct-room));
}
// Sample each ring with its own camera immediately after drawing. Only move
// the card on a pick, a layout or camera change, or a completed seek.
function ringBounds(v){
  const {camera,dpr}=stage,[x,y,w,h]=v.rect,[sx,,sw]=v.scissor;
  const a=v.outline.ringAt,p=new Vector3(a.x,a.y,a.z).applyMatrix4(camera.matrixWorldInverse);
  const radius=Math.max(15*dpr,camera.projectionMatrix.elements[5]*a.w*h/(-2*p.z))+3*dpr;
  p.applyMatrix4(camera.projectionMatrix);
  const cx=x+(p.x+1)*w/2,cy=innerHeight*dpr-y-(p.y+1)*h/2;
  return {left:Math.max(sx,cx-radius)/dpr,right:Math.min(sx+sw,cx+radius)/dpr,
    top:(cy-radius)/dpr,bottom:(cy+radius)/dpr,source:v.tech===inspected.tech};
}
function placeInspector(rings){
  inspected.placed=true;
  const upright=small.matches&&innerHeight>innerWidth;
  if(upright&&views.length>1&&!isWipe())return; // Stacked views have a dedicated gap.
  const card=$('inspector'),side=upright?'top':'left';
  const grip=isWipe()&&$('curtain').firstElementChild.getBoundingClientRect();
  const covered=()=>{
    const r=card.getBoundingClientRect();
    if(grip&&r.left<grip.right&&r.right>grip.left&&r.top<grip.bottom&&r.bottom>grip.top)return Infinity;
    return rings.reduce((sum,b)=>sum+Math.max(0,Math.min(r.right,b.right)-Math.max(r.left,b.left))
      *Math.max(0,Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top))*(b.source?2:1),0);
  };
  card.classList.remove(side);
  const here=covered();
  if(here){
    card.classList.add(side);
    if(covered()>=here)card.classList.remove(side);
  }
  inspected.away=card.classList.contains(side);
}
function syncPeak(){
  const btn=$('inspectPeak'),v=peakView(),ok=Boolean(v&&!baking()&&v.run.t>0);
  if(ok)btn.removeAttribute('aria-disabled');else btn.setAttribute('aria-disabled','true');
  btn.title=ok?(peakMode()==='tears'&&v.run.sim?'Inspect the plate that tore first':'Inspect the most strained plate right now'):
    baking()?'Waiting for bake to finish':views.some(canRank)?'Nothing is strained yet':'Rigid sections do not strain or tear';
}
function syncNext(){
  const btn=$('insNext'),p=inspected?.peak;
  btn.hidden=!p||!peakView();$('inspector').classList.toggle('peak',Boolean(p));
  if(!p)return;
  const fresh=peakFresh(),title=fresh?(p.mode==='tears'?'Next plate to tear':'Next most strained plate'):'Find the peak plate at this moment';
  const label=fresh?`${title} (${p.rank} of ${p.count})`:title;
  if(btn.getAttribute('aria-label')===label)return;
  btn.textContent=fresh?`${p.rank}/${p.count} ›`:'Peak ›';
  btn.title=title;btn.setAttribute('aria-label',label);
}
function inspectPeak(rank=1){
  if(document.body.classList.contains('plain')||baking())return null;
  const v=peakView();if(!v)return null;
  const list=rankHotPlates(v,{cut:cutPlane(),mode:peakMode()});
  if(!list.length){
    const btn=$('inspectPeak');clearTimeout(peakTimer);
    btn.textContent=$('announced').textContent='No strain yet';
    peakTimer=setTimeout(()=>{btn.textContent='Inspect peak';$('announced').textContent='';},1800);
    return null;
  }
  const at=((rank-1)%list.length+list.length)%list.length,hot=list[at];
  const sheet=small.matches&&document.body.classList.contains('open');
  closePanel();
  commitInspect({hit:hot.plate,tech:v.tech,s:v.s},{run:v.run,key:peakKey(v),mode:hot.mode,rank:at+1,count:list.length});
  uncover(v,hot.plate);
  if(sheet)$('insNext').focus({preventScroll:true});
  return hot.plate;
}
const nextPeak=()=>inspectPeak(peakFresh()?inspected.peak.rank+1:1);
function commitInspect(picked,peak=null){
  if(!picked||picked.skip||document.body.classList.contains('plain')||baking())return null;
  if(picked.hit===null){clearInspect(true);return null;}
  const v=views.find(k=>k.tech===picked.tech&&k.s===picked.s)??(views[0]?.s===picked.s?views[0]:null);
  if(!v||picked.hit>=v.s.Q)return null;
  inspected={plate:picked.hit,tech:v.tech,s:v.s,peak,byBay:picked.byBay};inspectKey='';
  updateInspect(true);
  wake();
  const info=inspectPlate(v,picked.hit,metres(),cutPlane());
  const status=views.length>1?views.map((view,i)=>techniques[view.tech].name+' '+$('insCompare').rows[2].cells[i+1].textContent).join(', '):info.status;
  $('announced').textContent=`${peak?`${peak.rank} of ${peak.count}: `:''}Plate #${info.id}, ${info.zone}, ${status}`;
  return picked.hit;
}
function inspectAt(cx,cy){return commitInspect(pickAt(cx,cy));}
function strikeAt(cx,cy){
  const def=scenarios[state.scene];if(!def.movable)return;
  if(def.makeWell){
    const {hit,s}=pickAt(cx,cy,true);
    if(hit==null)return;
    clearInspect(false);
    def.source=[0,1,2].map(m=>+s.centre[hit*3+m].toFixed(1));
    restart();
    return;
  }
  const X=cx*stage.dpr,Y=(innerHeight-cy)*stage.dpr,v=views.find(v=>{const r=v.scissor??v.rect;return X>=r[0]&&X<r[0]+r[2]&&Y>=r[1]&&Y<r[1]+r[3];});if(!v)return;
  stepCamera(0,true);aim(0,v);const cam=stage.camera,p=new Vector3();
  cam.aspect=v.rect[2]/v.rect[3];cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const mx=(X-v.rect[0])/v.rect[2]*2-1,my=(Y-v.rect[1])/v.rect[3]*2-1;
  let best=null,score=.004;
  // The nearest shell plate under the pointer, where it is now.
  const X3=v.run.x,q=v.run.q,[px,py,pz,pw]=cutPlane(),cutOn=state.cutaway;
  for(let i=0;i<v.s.Q;i++)if(v.s.kind[i]===0){
    if(cutOn&&v.s.centre[i*3]*px+v.s.centre[i*3+1]*py+v.s.centre[i*3+2]*pz>pw)continue;
    p.set(0,0,0);for(let j=0;j<4;j++){const n=q[i*4+j]*3;p.x+=X3[n]/4;p.y+=X3[n+1]/4;p.z+=X3[n+2]/4;}const far=p.distanceTo(cam.position);p.project(cam);
    const d=(p.x-mx)**2*cam.aspect**2+(p.y-my)**2,k=d+far*1e-6;
    if(d<.004&&k<score){score=k;best=i;}
  }
  if(best===null)return;
  clearInspect(false);
  const c=[0,1,2].map(m=>v.s.centre[best*3+m]);
  def.source=def.short==='Blast'?[c[0],c[1]*.3,c[2]*.3]:c;
  restart();
}
let camJitter=[0,0];
function stepCamera(dt,steady=false){
  if(!steady)stepOrbit(orbit,state,dt);
  if(!steady&&dt>0){shake*=Math.exp(-dt*1.6);if(shake<5e-3)shake=0;}
  const s=!steady&&state.pace==='cinematic'&&!reducedMotion?shake*shake*7:0,n=performance.now()*.001;
  camJitter=[Math.sin(n*31)*s,Math.sin(n*37+1)*s];
}
function aim(t,v){
  const base=isWipe()?views[0]:v,go=base.drift(),raw=orbit.raw;
  const o=orbit,cam=stage.camera;
  // The untouched camera drifts round the wreck and comes a little closer.
  const drift=o.idle*.021,close=1-.08*smooth(o.idle,0,16);
  base.frame(cam,o.preset);
  if(base!==v)v.frame(cam,o.preset);
  // Both cameras step back together when pieces fly apart.
  const apart=o.held?o.apart??1:o.apart=clamp(Math.max(...views.map(v=>v.spread())),1,1.5);
  const yaw=o.yaw+drift,pitch=o.pitch,d=raw?o.dist:o.dist*close*base.base.scale*apart;
  cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
  // A grab freezes the framing. Resume fitting after a turn by hand, but
  // preserve a deliberate close-up or pan until the next camera preset.
  if(o.turnTime&&!raw&&!o.manualFraming&&(!o.held||state.orbitAuto)){
    const min=turnDistance(base.points,o.target.clone().add(base.base.shift),cam.position,cam.fov,base.rect[2]/base.rect[3]);
    o.turnScale=mix(o.turnFrom,Math.max(1,min/d),smooth(o.turnTime,0,.6));
  }
  cam.position.multiplyScalar(raw?d:d*o.turnScale).add(o.target);
  const at=o.target.clone();
  const off=raw?go:[base.base.shift.x+go[0],base.base.shift.y+go[1],base.base.shift.z+go[2]];v.off=off;
  for(const p of [cam.position,at]){p.x+=off[0];p.y+=off[1];p.z+=off[2];}
  at.x+=camJitter[0];at.y+=camJitter[1];
  cam.lookAt(at);void t;
}

let last=0,frames=0,since=0,fps=0,slow=0,scale=1,fewer=null,goal=null,kept=false,exposureTarget=1,dirty=true,raf=0,inFrame=false;
const baking=()=>views.some(v=>v.run.bake&&v.run.ready<1);
const shaking=()=>shake>0&&state.pace==='cinematic'&&!reducedMotion;
const active=()=>state.playing||goal!==null||baking()||shaking()||Math.abs(exposureTarget-exposure)>=1e-3;
function wake(){
  dirty=true;
  if(!inFrame&&!raf&&!test&&!document.hidden&&!stage?.lost&&views.length)raf=requestAnimationFrame(frame);
}
function stopLoop(){
  if(raf){cancelAnimationFrame(raf);raf=0;}
  last=0;frames=0;since=0;
  $('fps').textContent='–';
}
function frame(now){
  raf=0;
  if(document.hidden||stage.lost){stopLoop();return;}
  const settled=!dirty&&!active();
  if(settled&&!state.orbitAuto){stopLoop();return;}
  dirty=false;inFrame=true;
  try{
    const dt=last?Math.min(.1,(now-last)/1000):.016;last=now;
    if(!since)since=now;
    // A rotating, paused hull already has its pose and textures on the GPU.
    if(settled)renderStill(dt);else draw(dt);
    if(views.length===1&&!state.compare&&dt<.1)tally(views[0].tech,{fps:1/dt});
    frames++;if(now-since>500){fps=frames*1000/(now-since);frames=0;since=now;meter();}
  }finally{inFrame=false;}
  if(!document.hidden&&!stage.lost&&(dirty||state.orbitAuto||active()))raf||=requestAnimationFrame(frame);
  else stopLoop();
}
function tearSource(){
  return views.find(v=>v.tech==='live')??views.find(v=>v.run.sim&&(v.run.ready??1)>=1)??null;
}
function firstTear(){
  const v=tearSource(),e=v?.run.sim?.events.find(e=>e.type==='tear');
  return e?tearMoment(e.time):null;
}
function tearMoment(time){
  const def=scenarios[state.scene];
  return clamp(Math.ceil((time+1e-6)*1000)/1000,def.pace[0][0],def.end);
}
let tearKey='',scrubbing=false;
function updateTear(){
  const def=scenarios[state.scene],at=firstTear(),btn=$('firstTear'),mark=$('tearMark');
  const active=at!==null&&!state.playing&&Math.abs((goal??state.t)-at)<1e-3;
  const showBtn=at!==null&&(!scrubbing||!btn.hidden);
  const scale=metres()/1200,key=at===null?'':`${at}|${scale}|${active?1:0}|${showBtn?1:0}|${shortTear.matches?1:0}|${state.scene}`;
  if(key===tearKey)return;
  tearKey=key;
  if(at===null){btn.hidden=mark.hidden=true;btn.removeAttribute('aria-current');return;}
  const u=clamp((at-def.pace[0][0])/(def.end-def.pace[0][0]),0,1);
  const secs=(at*scale).toFixed(1)+' s';
  mark.style.setProperty('--at',u.toFixed(4));
  mark.hidden=false;
  if(!showBtn)return;
  btn.hidden=false;
  if(active)btn.setAttribute('aria-current','time');else btn.removeAttribute('aria-current');
  btn.setAttribute('aria-label',`Jump to first tear at ${secs}`);
  btn.title=`First tear at ${secs} (T)`;
  const span=document.createElement('span');span.className='at';span.textContent=secs;
  btn.replaceChildren(document.createTextNode((shortTear.matches?'Tear':'First tear')+' '),span);
}
const STEP=.1,FINE_STEP=.02;
let clockDigits=1,damageMetric='tears',damageAuto=true,damageKey='';
const fmtStep=s=>{const v=s*metres()/1200;return (v>=1?v.toFixed(1):v>=.095?+v.toFixed(2):+v.toFixed(3))+' s';};
function autoDamageMetric(){
  if(!damageAuto)return damageMetric;
  if(views.some(v=>v.run.sim))return 'tears';
  if(views.some(v=>v.tech==='bent'))return 'strain';
  return 'spread';
}
function setDamageMetric(m,manual=true){
  if(!['tears','strain','spread'].includes(m))return;
  if(manual)damageAuto=false;
  damageMetric=m;
  document.querySelectorAll('#damageMetric button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.metric===damageMetric)));
  updateDamage(goal??state.t,true);
  updateInspect();syncPeak();
}
function niceMax(v,minTop){
  if(v<=minTop)return minTop;
  const target=v*1.06,pow=10**Math.floor(Math.log10(target)),n=target/pow;
  for(const s of [1,1.5,2,2.5,3,4,5,6,8,10])if(n<=s)return s*pow;
  return 10*pow;
}
const fmtStrain=s=>{const p=s*100;return p<.05?'0%':p<9.95?p.toFixed(1)+'%':Math.round(p)+'%';};
const fmtAxisY=(v,m)=>m==='tears'?(v>=1000?(v/1000).toFixed(v%1000===0?0:1)+'k':String(Math.round(v))):m==='strain'?Math.round(v)+'%':(v>=10?v.toFixed(0):v.toFixed(1))+'×';
const fmtAxisX=(t,sc)=>{const s=t*sc,a=Math.abs(s);return (s<-.05?'−':'')+(a>=10?Math.round(a):a<.05?'0':a.toFixed(1))+' s';};
// Reuse cells on every frame so time jumps and keyboard inspection keep focus.
let bayLayout='',bayCells=[];
function buildBayTable(rows){
  const table=$('bayStats'),head=table.tHead.rows[0],body=table.tBodies[0],pair=views.length>1;
  table.classList.toggle('pair',pair);
  head.replaceChildren(head.cells[0]);
  views.forEach((v,j)=>{
    const th=document.createElement('th');th.scope='col';
    if(pair){
      const letter=document.createElement('b');letter.textContent=j?'B':'A';
      th.append(letter,' '+techniques[v.tech].short);
    }else th.textContent=v.run.sim?'Torn / total · Peak bar strain · First tear':v.run.bent?'Plates · Peak bar strain':'Plates';
    head.append(th);
  });
  const simulated=views.some(v=>v.run.sim);
  table.tHead.rows[1].hidden=!simulated;
  table.tHead.rows[1].cells[0].colSpan=views.length+1;
  $('bayHint').textContent=simulated?(pair?'Torn / total and peak bar strain. ':'')+'Select a bay to inspect a plate or a time to jump to its first tear.':
    'Select a bay to inspect a plate. Pre-cut sections do not yield or tear.';
  body.replaceChildren();
  let prev;
  bayCells=rows.map(row=>{
    if(views[0].s.hulls.length>1&&prev!==row.body){
      const group=document.createElement('th');group.colSpan=views.length+1;
      group.textContent=prev=row.body;group.className='bayBody';body.insertRow().append(group);
    }
    const tr=body.insertRow(),th=document.createElement('th');
    tr.dataset.bay=row.bay;th.scope='row';th.textContent=row.number;tr.append(th);
    if(views[0].s.hulls.length>1)th.dataset.body=row.body==='Station'?'Stn':'Ship';
    return views.map((v,j)=>{
      const td=tr.insertCell();td.dataset.tech=v.tech;
      td.append($('bayCell').content.cloneNode(true));
      const pick=td.querySelector('.bayPick'),time=td.querySelector('.bayTime');
      time.hidden=!v.run.sim;td.firstElementChild.classList.toggle('pre',!v.run.sim);
      const label=(pair?(j?'B ':'A ')+techniques[v.tech].short+', ':'')+row.body+' bay '+row.number;
      return {label,pick,time,peak:td.querySelector('.bayPeak'),rate:td.querySelector('.bayRate'),
        bars:td.querySelectorAll('i'),counts:td.querySelectorAll('.bayCounts span')};
    });
  });
}
function updateBays(){
  if(!$('bayDetails').open||!$('damageDetails').open||document.body.classList.contains('plain')||
    small.matches&&!document.body.classList.contains('open')||!views.length)return;
  const scale=metres()/1200,cut=cutPlane(),busy=baking()||goal!==null;
  const layout=state.scene+'|'+tier+'|'+views.map(v=>v.tech).join();
  views.forEach((v,j)=>{
    const {run}=v,rows=bayBreakdown(run,run.t,scale),drawn=drawnPlates(v,cut);
    if(layout!==bayLayout){buildBayTable(rows);bayLayout=layout;}
    rows.forEach((r,i)=>{
      const c=bayCells[i][j],{pick,time}=c;
      let plate=r.plate;
      if(plate!==null&&!drawn(plate))plate=rankHotPlates(v,{cut,bay:r.bay,mode:'tears',limit:1})[0]?.plate??null;
      const peak=fmtStrain(r.peak),counts=[r.intact,r.yielded,r.torn,r.swallowed];
      const at=r.firstTear===null?null:tearMoment(r.firstTear/scale);
      const current=at!==null&&!state.playing&&Math.abs((goal??state.t)-at)<1e-6;
      const key=[...counts,peak,plate,r.firstTear,current,busy].join();
      if(key===c.key)return;
      c.key=key;
      c.rate.textContent=run.sim?r.torn+'/'+r.total:r.total+' plates';
      c.peak.textContent=canRank(v)?peak:'';
      if(run.sim){
        counts.forEach((n,k)=>{
          c.bars[k].style.flexGrow=n;c.counts[k].textContent=n;
          c.counts[k].classList.toggle('zero',!n);
        });
      }else{
        c.bars[0].style.flexGrow=r.total-r.swallowed;c.bars[3].style.flexGrow=r.swallowed;
        c.counts[0].textContent=r.swallowed?r.total-r.swallowed+' left':'Pre-cut';
        c.counts[3].textContent=r.swallowed?r.swallowed+' lost':'';
      }
      const action=plate===null?'No visible plate':'Inspect plate #'+(plate+1);
      const values=(run.sim?r.intact+' intact, '+r.yielded+' yielded, '+r.torn+' torn':r.total+' pre-cut plates')+', '+r.swallowed+' swallowed';
      pick.dataset.plate=plate??'';
      pick.title=action+' · '+c.label+' · '+values+(canRank(v)?' · '+peak+' peak bar strain':'');
      pick.setAttribute('aria-label',pick.title);
      pick.setAttribute('aria-disabled',String(busy||plate===null));
      if(!run.sim)return;
      const seconds=r.firstTear?.toFixed(3);
      time.textContent=seconds?seconds+'s':'–';
      time.title=c.label+(seconds?' · Jump to first tear at '+seconds+' s':' · No tears yet');
      time.setAttribute('aria-label',time.title);time.dataset.at=at??'';
      time.setAttribute('aria-disabled',String(busy||at===null));
      time.tabIndex=at===null?-1:0;
      if(current)time.setAttribute('aria-current','time');else time.removeAttribute('aria-current');
    });
  });
}
function chooseBay(e){
  const btn=e.target.closest('button');
  if(!btn||btn.getAttribute('aria-disabled')==='true'||goal!==null||baking())return;
  if(btn.classList.contains('bayTime')){
    closePanel(true);jumpToTear(+btn.dataset.at,3);return;
  }
  const v=views.find(view=>view.tech===btn.closest('td').dataset.tech),hit=+btn.dataset.plate;
  closePanel();
  commitInspect({hit,tech:v.tech,s:v.s,byBay:true});
  uncover(v,hit);
  if(small.matches)$('closeInspect').focus({preventScroll:true});
}
function updateDamage(t,force=false){
  if(!views.length)return;
  const nextM=autoDamageMetric();
  if(nextM!==damageMetric){
    damageMetric=nextM;
    document.querySelectorAll('#damageMetric button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.metric===damageMetric)));
  }
  if(!$('damageDetails')?.open||(small.matches&&!document.body.classList.contains('open')))return;
  updateBays();
  const def=scenarios[state.scene],start=def.pace[0][0],end=def.end,span=end-start||1,lenScale=metres()/1200;
  const ft=firstTear();
  const pack=views.map(v=>{
    const vt=goal!==null?v.run.t:t;
    return {v,vt,cur:v.run.damageAt(vt),series:v.run.damageSeries()};
  });
  const key=`${state.scene}|${damageMetric}|${lenScale.toFixed(4)}|${t.toFixed(3)}|${ft??''}|`+pack.map(({v,vt,cur,series})=>{
    const last=series[series.length-1];
    return `${v.tech}:${vt.toFixed(3)}:${cur.tears}:${series.length}:${last?last.t.toFixed(3):0}:${last?last.tears:0}`;
  }).join('|');
  if(!force&&key===damageKey)return;
  damageKey=key;
  // Update live numeric stats table.
  document.querySelectorAll('#damageStats thead th[data-col]').forEach(th=>th.classList.toggle('on',th.dataset.col===damageMetric));
  const tb=$('damageStats').tBodies[0];
  while(tb.rows.length>pack.length)tb.deleteRow(tb.rows.length-1);
  pack.forEach(({v,cur},i)=>{
    let tr=tb.rows[i];
    if(!tr){
      tr=tb.insertRow();
      const th=document.createElement('th');th.scope='row';
      const sw=document.createElement('i');sw.className=i?'sw b':'sw a';
      th.append(sw,document.createTextNode(''));
      tr.append(th,document.createElement('td'),document.createElement('td'),document.createElement('td'));
    }
    tr.cells[0].lastChild.nodeValue=techniques[v.tech].short;
    const hasSim=Boolean(v.run.sim);
    tr.cells[1].textContent=hasSim?cur.tears.toLocaleString('en'):'–';
    tr.cells[1].className=(damageMetric==='tears'?'on ':'')+(hasSim?'':'na');
    tr.cells[1].title=hasSim?'':'Pre-cut sections do not tear new plates';
    tr.cells[2].textContent=fmtStrain(cur.strain);
    tr.cells[2].className=damageMetric==='strain'?'on':'';
    tr.cells[3].textContent=cur.spread.toFixed(2)+'×';
    tr.cells[3].className=damageMetric==='spread'?'on':'';
  });
  // Compute Y scale across active views.
  const pickVal=d=>damageMetric==='tears'?d.tears:damageMetric==='strain'?d.strain*100:d.spread;
  const baseVal=damageMetric==='spread'?1:0;
  let minV=baseVal,maxV=baseVal;
  for(const {cur,series} of pack){
    const cv=pickVal(cur);if(cv<minV)minV=cv;if(cv>maxV)maxV=cv;
    for(let i=0;i<series.length;i++){const val=pickVal(series[i]);if(val<minV)minV=val;if(val>maxV)maxV=val;}
  }
  let yMin=0,yMax=10;
  if(damageMetric==='tears'){yMin=0;yMax=niceMax(maxV,10);}
  else if(damageMetric==='strain'){yMin=0;yMax=niceMax(maxV,20);}
  else{yMin=minV<.98?Math.max(0,Math.floor(minV*5)/5):.8;yMax=Math.max(1.2,niceMax(maxV,1.5));}
  const X0=34,W=216,Y0=7,Y1=77,H=70;
  const tx=time=>X0+clamp((time-start)/span,0,1)*W;
  const ty=val=>Y1-clamp((val-yMin)/(yMax-yMin||1),0,1)*H;
  const f1=n=>n.toFixed(1),showSvg=(el,on)=>el.toggleAttribute('hidden',!on);
  $('dmgYMax').textContent=fmtAxisY(yMax,damageMetric);
  $('dmgYMid').textContent=fmtAxisY((yMin+yMax)/2,damageMetric);
  $('dmgYMin').textContent=fmtAxisY(yMin,damageMetric);
  $('dmgX0').textContent=fmtAxisX(start,lenScale);
  $('dmgX1').textContent=fmtAxisX((start+end)/2,lenScale);
  $('dmgX2').textContent=fmtAxisX(end,lenScale);
  // Reference lines: 1.0x spread baseline, t=0 impact, first tear.
  const refEl=$('dmgRef');
  if(damageMetric==='spread'){const ry=f1(ty(1));refEl.setAttribute('y1',ry);refEl.setAttribute('y2',ry);showSvg(refEl,true);}
  else showSvg(refEl,false);
  const zeroEl=$('dmgZero');
  if(start<0){const zx=f1(tx(0));zeroEl.setAttribute('x1',zx);zeroEl.setAttribute('x2',zx);showSvg(zeroEl,true);}
  else showSvg(zeroEl,false);
  const tearEl=$('dmgTear'),tipEl=$('dmgTearTip');
  if(ft!==null){
    const fx=tx(ft),fxs=f1(fx);
    tearEl.setAttribute('x1',fxs);tearEl.setAttribute('x2',fxs);showSvg(tearEl,true);
    tipEl.setAttribute('points',`${f1(fx)},7 ${f1(fx+3)},10 ${f1(fx)},13 ${f1(fx-3)},10`);showSvg(tipEl,true);
  }else{showSvg(tearEl,false);showSvg(tipEl,false);}
  // Build SVG path for each view.
  const makePath=({v,vt,series})=>{
    const pts=[[start,baseVal]];
    const last=series[series.length-1];
    const endT=series.length>1?last.t:Math.max(start,Math.min(0,vt));
    if(start<0&&endT>=0)pts.push([0,baseVal]);
    else if(endT<0)pts.push([endT,baseVal]);
    if(series.length>1){
      const stride=Math.max(1,Math.ceil(series.length/96));
      for(let i=0;i<series.length;i+=stride){
        const p=series[i];
        if(i===0&&p.t===0&&pts[pts.length-1][0]===0)continue;
        pts.push([p.t,pickVal(p)]);
      }
      if(pts[pts.length-1][0]<last.t)pts.push([last.t,pickVal(last)]);
    }
    let d='',lx=X0,ly=Y1;
    for(let i=0;i<pts.length;i++){
      lx=tx(pts[i][0]);ly=ty(pts[i][1]);
      d+=(i?'L':'M')+f1(lx)+','+f1(ly);
    }
    return {d,lx,ly,flat:damageMetric==='tears'&&!v.run.sim};
  };
  const A=makePath(pack[0]),lineA=$('dmgLineA'),areaA=$('dmgAreaA'),dotA=$('dmgDotA');
  lineA.setAttribute('d',A.d);lineA.classList.toggle('flat',A.flat);
  if(damageMetric==='spread'||A.flat){showSvg(areaA,false);}
  else{areaA.setAttribute('d',`${A.d}L${f1(A.lx)},${Y1}L${X0},${Y1}Z`);showSvg(areaA,true);}
  dotA.setAttribute('cx',f1(tx(pack[0].vt)));dotA.setAttribute('cy',f1(ty(pickVal(pack[0].cur))));
  const lineB=$('dmgLineB'),dotB=$('dmgDotB');
  if(pack.length>1){
    const B=makePath(pack[1]);
    lineB.setAttribute('d',B.d);lineB.classList.toggle('flat',B.flat);showSvg(lineB,true);
    dotB.setAttribute('cx',f1(tx(pack[1].vt)));dotB.setAttribute('cy',f1(ty(pickVal(pack[1].cur))));showSvg(dotB,true);
  }else{showSvg(lineB,false);showSvg(dotB,false);}
  // Playhead line and accessible slider readout.
  const hx=tx(t),hxs=f1(hx);
  $('dmgHead').setAttribute('x1',hxs);$('dmgHead').setAttribute('x2',hxs);
  $('dmgHeadTip').setAttribute('points',`${f1(hx-3)},3 ${f1(hx+3)},3 ${hxs},7`);
  const chart=$('damageChart'),u=Math.round(clamp((t-start)/span,0,1)*1000);
  chart.setAttribute('aria-valuenow',String(u));
  const summary=pack.map(({v,cur})=>`${techniques[v.tech].short} ${damageMetric==='tears'?(v.run.sim?cur.tears+' tears':'no plate tears'):damageMetric==='strain'?fmtStrain(cur.strain)+' peak strain':cur.spread.toFixed(2)+'x spread'}`).join(', ');
  chart.setAttribute('aria-valuetext',`${$('clock').textContent}, ${summary}`);
}
function stepTime(delta,fine=false,immediate=true){
  const def=scenarios[state.scene],start=def.pace[0][0],end=def.end;
  const base=goal??state.t,next=clamp(Math.round((base+delta)*1000)/1000,start,end);
  const disp=Math.abs(delta*metres()/1200);
  if(fine||disp<.095)clockDigits=Math.max(clockDigits,disp<.0095?3:2);
  state.playing=false;kept=false;
  for(const v of views)v.joins=false;
  if(Math.abs(next-state.t)>1e-6||goal!==null){
    goal=next;
    $('time').value=Math.round((next-start)/(end-start)*1000);
  }
  sync();
  pushUrl(immediate);
}
function jumpFirstTear(){
  const at=firstTear();if(at===null)return;
  jumpToTear(at,1);
}
function jumpToTear(at,digits){
  const def=scenarios[state.scene];
  clockDigits=digits;state.playing=false;kept=false;goal=at;
  for(const v of views)v.joins=false;
  $('time').value=Math.round((at-def.pace[0][0])/(def.end-def.pace[0][0])*1000);
  $('note').hidden=true;
  sync();pushUrl(true);
}
function readout(t){
  const def=scenarios[state.scene];
  if(goal===null)$('time').value=Math.round((t-def.pace[0][0])/(def.end-def.pace[0][0])*1000);
  const real=t*metres()/1200,shown=Math.abs(real).toFixed(clockDigits);
  $('clock').textContent=(real<0&&+shown>0?'−':'')+shown+' s';
  const at=goal??t,atStart=!state.playing&&at<=def.pace[0][0]+1e-6,atEnd=!state.playing&&at>=def.end-1e-6;
  if(atStart)$('stepBack').setAttribute('aria-disabled','true');else $('stepBack').removeAttribute('aria-disabled');
  if(atEnd)$('stepFwd').setAttribute('aria-disabled','true');else $('stepFwd').removeAttribute('aria-disabled');
  updateTear();
  updateFine(false);
  updateDamage(at);
  updateInspect();
  syncSave();
  syncCsv();
  syncPeak();
}
function draw(dt){
  const def=scenarios[state.scene];
  for(const v of views)if(v.run.bake&&v.run.ready<1){
    // Bake in slices so the page stays alive.
    const done=v.run.bake(test?1e9:24);failure(`Baking ${Math.round(v.run.ready*100)} %`);
    if(!done){if(kept)continue;readout(state.t);return;}
    $('note').hidden=true;
  }
  let step=state.playing?dt*pace(state.t)*speed():0;
  let t=Math.min(def.end,state.t+step);
  // A slow machine gets slow motion, never a spiral of missed steps.
  let limit=test?Infinity:14;
  // Someone moved the timeline: solve towards that moment, a slice at a time.
  if(goal!==null&&!kept){t=goal;limit=48;}
  // Changed comparison: the new hull catches up in steps like those of playback,
  // so that sparks and gas are as many and as old as if it had been there. The
  // same steps for every length. A drag under way goes on in its own steps.
  if(kept){
    const T0=performance.now(),late=()=>views.filter(v=>v.joins&&v.run.t<goal&&(v.run.ready??1)>=1);
    t=goal;shake=0;
    for(const v of views)if(v.seen<-8){v.joins=true;v.to(def.pace[0][0]);}else if(v.run.t>goal||!v.joins&&v.run.t<goal)v.to(goal,48);
    for(let l=late();l.length&&(test||performance.now()-T0<30);l=late())
      for(const v of l)v.to(Math.min(goal,v.run.t+slowed(v.run.t)/60));
    shake=0;
  }else for(const v of views){const got=v.to(t,limit);if(got<t)t=got;}
  if(!kept&&views.length>1&&views[0].run.t!==views[1].run.t)for(const v of views)if(v.run.t>t)v.to(t,limit);
  let landed=false;
  if(goal!==null){
    const ready=views.every(v=>(v.run.ready??1)>=1),there=ready&&views.every(v=>v.run.t>=goal-1e-6);
    if(there){goal=null;kept=false;for(const v of views)v.joins=false;landed=true;}
    $('note').hidden=there;if(!there&&ready)$('note').textContent=`Solving to ${(goal*metres()/1200).toFixed(1)} s`;
  }
  state.t=t;
  const k=orbit.target,far=shadowRadius();
  stage.u.uStressView.value=state.stress?1:0;
  stage.u.uPlateGrid.value=state.plates?1:0;
  applyCut();
  stage.u.uDetail.value=clamp(metres()/1200,.35,5);
  stage.u.uStreak.value=.05;
  const flash=Math.max(0,...views.filter(v=>!kept||v.run.t===t).map(v=>v.story.flash??0));
  exposureTarget=state.stress?1.1:1.06/(1+flash*.0035);
  if(dt>0){
    exposure+=(exposureTarget-exposure)*(1-Math.exp(-dt*7));
    if(Math.abs(exposureTarget-exposure)<1e-3)exposure=exposureTarget;
  }
  stepCamera(dt,false);
  const rings=inspected&&listedPlate()&&(!inspected.placed||landed)&&activePlate()>=0?[]:null;
  for(const v of views){
    stage.u.uTime.value=v.run.t;aim(t,v);applyInspectVisual(v);
    const a=performance.now(),[,,sw,sh]=v.scissor??v.rect;
    if(sw>0&&sh>0){stage.begin(v.tech);stage.render(v,{focus:k.clone().add(new Vector3(...v.off)),radius:far,exposure});stage.end();}
    if(rings&&sw>0&&sh>0&&v.outline.visible)rings.push(ringBounds(v));
    tally(v.tech,{...(v.tech==='live'&&v.run.replayed?{}:{solve:v.run.cost}),skin:v.skinCost,draw:performance.now()-a});
  }
  stage.poll((tech,ms)=>tally(tech,{gpu:ms}));
  if(landed){if(!state.playing)shake=0;meter();}
  if(state.playing&&goal===null&&!baking()&&t>=def.end-.001){
    if(state.loop&&!test&&!measuring){meter();loopRestart();return;}
    state.playing=false;meter();sync(false);
  }
  if(!state.playing&&goal===null&&(state.pace!=='cinematic'||reducedMotion))shake=0;
  readout(t);
  if(rings&&inspected)placeInspector(rings);
}
function tally(tech,m){
  // Only count frames after the damage starts.
  if(state.t<.1||!state.playing||goal!==null)return;
  const c=costs[state.scene+tech]??={};
  for(const k in m){const l=c[k]??=[];l.push(m[k]);if(l.length>240)l.shift();}
}
const middle=l=>l?.length?[...l].sort((a,b)=>a-b)[l.length>>1]:null;
function meter(){
  $('fps').textContent=Math.round(fps)+' fps';
  // Too many pixels for this graphics card? Draw fewer.
  const g=middle(costs[state.scene+state.tech]?.gpu?.slice(-30));
  slow=state.quality==='auto'&&state.playing&&goal===null&&!document.hidden&&(fps<42||g>17)&&fps>4?slow+1:0;
  // Too many plates for this processor? The next replay gets fewer.
  const c=costs[state.scene+state.tech],cpu=(middle(c?.solve?.slice(-60))??0)+(middle(c?.skin?.slice(-60))??0);
  if(state.quality==='auto'&&!fewer&&c?.solve?.length>60&&cpu>13&&tier!=='low')fewer=tier==='high'?'medium':'low';
  if(slow>4&&scale>.62){scale*=.86;slow=0;layout();}
  const body=$('costs').tBodies[0],num=v=>v===null?'–':v<.095?'<0.1':v<10?v.toFixed(1):Math.round(v);
  body.replaceChildren(...Object.entries(techniques).map(([k,t])=>{
    const c=costs[state.scene+k]??{},tr=document.createElement('tr');
    if(views.some(v=>v.tech===k))tr.className='now';
    const th=document.createElement('th');th.scope='row';th.textContent=t.short;tr.append(th);
    for(const f of ['fps','solve','skin','gpu']){const td=document.createElement('td');td.textContent=num(middle(c[f]));tr.append(td);}
    return tr;
  }));
  updateFine();
}
let lastFineTears;
function updateFine(force=true){
  const s=views[0]?.s,live=views.find(v=>v.run.sim),nTears=live?(live.run.tears??0):null;
  // The frame meter can go to sleep between the last tear and a pause.
  if(!force&&nTears===lastFineTears)return;
  lastFineTears=nTears;
  if(s)$('fine').textContent=`Milliseconds, median. ${s.Q.toLocaleString('en')} plates, ${((views[0].model.triangles||0)/1000).toFixed(0)}k triangles`+(live?`, ${nTears.toLocaleString('en')} tear${nTears===1?'':'s'}`:'')+(views.some(v=>v.tech==='baked')?`, ${(views.find(v=>v.tech==='baked').run.bytes()/1e6).toFixed(1)} MB of keys`:'')+'.'+(stage.timer?'':' This browser hides GPU time.');
}

function sync(redraw=true){
  const def=scenarios[state.scene];
  const action=touch?'Tap':'Click',again=touch?'Double-tap':'Double-click';
  const move=def.makeWell?'move the well':'move the strike point';
  $('line').textContent=def.line+` ${action} a plate to inspect it.`+(def.movable?` ${again} to ${move}.`:'');
  document.querySelectorAll('#scenes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===state.scene));
  document.querySelectorAll('#techniques button').forEach(b=>b.setAttribute('aria-checked',b.dataset.tech===state.tech));
  document.querySelectorAll('#pace button').forEach(b=>b.setAttribute('aria-checked',b.dataset.pace===state.pace));
  $('compare').checked=state.compare;$('other').value=state.other;$('quality').value=state.quality;$('stress').checked=state.stress;$('plates').checked=state.plates;
  $('cutaway').checked=state.cutaway;$('cutControls').hidden=!state.cutaway;
  $('loop').checked=state.loop;
  $('orbit').checked=state.orbitAuto;
  document.querySelectorAll('#cutAxis button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.axis===state.cutAxis)));
  $('cutDepth').value=state.cutDepth;$('cutDepthOut').textContent=state.cutDepth+' %';
  $('compareMode').hidden=$('swapCompare').hidden=!state.compare;
  document.querySelectorAll('#compareMode button').forEach(b=>b.setAttribute('aria-checked',String((b.dataset.mode==='curtain')===state.wipe)));
  for(const k of ['size','strength','ductility','energy','speed'])$(k).value=state[k];
  const p=params(),L=metres();
  $('sizeOut').textContent=L>=1000?(L/1000).toFixed(1)+' km':L+' m';
  $('strengthOut').textContent=p.strength.toFixed(2)+'×';$('ductilityOut').textContent=Math.round(p.ductility*20)+' %';
  $('energyOut').textContent=p.energy.toFixed(2)+'×';$('speedOut').textContent=speed().toFixed(2)+'×';
  $('split').hidden=!state.compare;$('nameA').textContent=techniques[state.tech].name;$('nameB').textContent=techniques[state.other].name;
  syncCurtain();positionSplit();
  // Sliders that do nothing for the chosen technique say so.
  const used=[state.tech,...(state.compare?[state.other]:[])],off={strength:used.every(t=>t==='rigid'),ductility:used.every(t=>t==='rigid'||t==='bent')};
  for(const k in off){$(k).disabled=off[k];$(k).parentElement.classList.toggle('off',off[k]);if(off[k])$(k+'Out').textContent='not used here';}
  const mat=activeMaterial(),matOff=off.strength&&off.ductility;
  $('materials').classList.toggle('off',matOff);
  document.querySelectorAll('#materials button').forEach(b=>{
    b.setAttribute('aria-pressed',String(b.dataset.material===mat));
    if(matOff){b.setAttribute('aria-disabled','true');b.title='Not used by rigid sections';}
    else{b.removeAttribute('aria-disabled');b.title=materials[b.dataset.material].title;}
  });
  const hullBtn=$('resetHull');
  if(hullChanged())hullBtn.removeAttribute('aria-disabled');else hullBtn.setAttribute('aria-disabled','true');
  hullBtn.title=def.movable?'Reset hull sliders and strike point':'Reset hull sliders';
  $('legend').hidden=!state.stress;
  $('plateLegend').hidden=!state.plates;
  $('plateLegend').classList.toggle('strain',state.stress);
  $('play').classList.toggle('paused',!state.playing);$('play').setAttribute('aria-label',state.playing?'Pause':'Play');
  const st=fmtStep(STEP),ft=fmtStep(FINE_STEP);
  $('stepBack').setAttribute('aria-label',`Step back ${st}`);$('stepBack').title=`Step back ${st} (←, Shift+← for ${ft})`;
  $('stepFwd').setAttribute('aria-label',`Step forward ${st}`);$('stepFwd').title=`Step forward ${st} (→, Shift+→ for ${ft})`;
  readout(state.t);
  pushUrl();
  if(redraw)wake();
}
function wire(){
  const compactScenes=matchMedia('(max-width:1200px),(max-height:480px)');
  for(const [k,s] of Object.entries(scenarios)){
    const b=document.createElement('button');b.type='button';b.dataset.scene=k;b.title=s.name;
    const label=()=>b.textContent=compactScenes.matches?s.short:s.name;
    label();compactScenes.addEventListener('change',label);
    b.onclick=()=>{state.scene=k;clearInspect(false);controls();restart();};$('scenes').append(b);
  }
  for(const [k,t] of Object.entries(techniques)){
    const b=document.createElement('button');b.type='button';b.dataset.tech=k;b.setAttribute('role','radio');
    b.textContent=t.name;const i=document.createElement('small');i.textContent=t.line;b.append(i);
    b.onclick=()=>{if(state.compare&&k===state.other)state.other=state.tech;state.tech=k;restart();};$('techniques').append(b);
    $('other').add(new Option(t.name,k));
  }
  for(const g of ['techniques','pace','compareMode','damageMetric','cutAxis'])$(g).addEventListener('keydown',e=>{
    const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;
    e.preventDefault();const l=[...$(g).querySelectorAll('button')],b=l[(l.indexOf(document.activeElement)+d+l.length)%l.length];b.focus();b.click();
  });
  $('compare').onchange=e=>{state.compare=e.target.checked;if(state.other===state.tech)state.other=state.tech==='rigid'?'live':'rigid';retake();};
  $('other').onchange=e=>{state.other=e.target.value;if(state.other===state.tech)state.tech=Object.keys(techniques).find(k=>k!==state.other);state.compare=true;retake();};
  $('swapCompare').onclick=swapCompare;
  document.querySelectorAll('#compareMode button').forEach(b=>b.onclick=()=>setCompareMode(b.dataset.mode));
  document.querySelectorAll('#damageMetric button').forEach(b=>b.onclick=()=>setDamageMetric(b.dataset.metric,true));
  $('damageDetails').addEventListener('toggle',()=>{
    if($('damageDetails').open)updateDamage(goal??state.t,true);
    if(small.matches&&document.body.classList.contains('open'))layout();
  });
  $('bayDetails').addEventListener('toggle',()=>{
    const box=$('bayDetails');
    if(!box.open)return;
    updateBays();
    if(box.getBoundingClientRect().bottom>$('panel').getBoundingClientRect().bottom)
      box.scrollIntoView({block:'start'});
  });
  $('bayStats').onclick=chooseBay;
  {
    const chart=$('damageChart');let dragId=null,dragging=false,downAt=[0,0];
    const scrubChart=(clientX,immediate=false)=>{
      const r=chart.getBoundingClientRect();if(r.width<=0)return;
      const svgX=(clientX-r.left)/r.width*256;
      const u=clamp((svgX-34)/216,0,1);
      const d=scenarios[state.scene],start=d.pace[0][0];
      clockDigits=1;state.playing=false;kept=false;
      for(const v of views)v.joins=false;
      goal=start+u*(d.end-start);
      $('time').value=Math.round(u*1000);
      sync();
      if(immediate)pushUrl(true);
    };
    chart.addEventListener('pointerdown',e=>{
      if(e.pointerType==='mouse'){
        if(e.button!==0)return;
        chart.setPointerCapture(e.pointerId);
        dragId=e.pointerId;dragging=true;scrubbing=true;
        scrubChart(e.clientX,false);
      }else{
        dragId=e.pointerId;dragging=false;downAt=[e.clientX,e.clientY];
      }
    });
    chart.addEventListener('pointermove',e=>{
      if(e.pointerId!==dragId)return;
      if(!dragging){
        const dx=e.clientX-downAt[0],dy=e.clientY-downAt[1];
        if(Math.abs(dy)>8&&Math.abs(dy)>=Math.abs(dx)){dragId=null;return;}
        if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){
          dragging=true;scrubbing=true;
          try{chart.setPointerCapture(e.pointerId);}catch{}
          scrubChart(e.clientX,false);
        }
        return;
      }
      scrubChart(e.clientX,false);
    });
    chart.addEventListener('pointerup',e=>{
      if(e.pointerId!==dragId)return;
      const wasDrag=dragging;
      dragId=null;dragging=false;
      if(wasDrag){endScrub();pushUrl(true);}
      else if(Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])<=10)scrubChart(e.clientX,true);
    });
    chart.addEventListener('pointercancel',e=>{
      if(e.pointerId!==dragId)return;
      const wasDrag=dragging;
      dragId=null;dragging=false;
      if(wasDrag){endScrub();pushUrl(true);}
    });
    chart.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      const d=scenarios[state.scene],start=d.pace[0][0];
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowDown'){
        const dir=e.key==='ArrowRight'||e.key==='ArrowUp'?1:-1;
        e.preventDefault();stepTime(dir*(e.shiftKey?FINE_STEP:STEP),e.shiftKey,!e.repeat);
      }else if(e.key==='PageDown'||e.key==='PageUp'){
        e.preventDefault();stepTime(e.key==='PageUp'?1:-1,false,!e.repeat);
      }else if(e.key==='Home'||e.key==='End'){
        e.preventDefault();stepTime((e.key==='Home'?start:d.end)-(goal??state.t),false,true);
      }
    });
  }
  {
    const c=$('curtain');let dragId=null,downAt=[0,0],dragOff=0,moved=false,lastTap=0;
    const atClient=x=>{
      const r=$('split').getBoundingClientRect();if(r.width<=0)return;
      if(x<=r.left+2){setCut(0);return;}
      if(x>=r.right-2){setCut(100);return;}
      setCut((x-dragOff-r.left)/r.width*100);
    };
    c.addEventListener('pointerdown',e=>{
      if(e.button!==0&&e.pointerType==='mouse')return;
      e.stopPropagation();
      if(e.pointerType!=='mouse')e.preventDefault();
      c.setPointerCapture(e.pointerId);
      const cr=c.getBoundingClientRect();
      dragId=e.pointerId;downAt=[e.clientX,e.clientY];dragOff=e.clientX-(cr.left+cr.width/2);moved=false;
      c.classList.add('dragging');
    });
    c.addEventListener('pointermove',e=>{
      if(e.pointerId!==dragId)return;
      if(!moved&&Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])<=3)return;
      moved=true;
      atClient(e.clientX);
    });
    const endDrag=e=>{
      if(e.pointerId!==dragId)return;
      dragId=null;c.classList.remove('dragging');
      if(e.type==='pointerup'&&!moved&&e.pointerType!=='mouse'){
        const now=performance.now();
        if(now-lastTap<360){lastTap=0;setCut(50);}else lastTap=now;
      }
    };
    c.addEventListener('pointerup',endDrag);
    c.addEventListener('pointercancel',endDrag);
    c.addEventListener('dblclick',e=>{e.stopPropagation();setCut(50);});
    c.addEventListener('contextmenu',e=>e.preventDefault());
    c.addEventListener('wheel',onWheel,{passive:false});
    c.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      const step=e.shiftKey?1:5;
      const next={ArrowLeft:state.cut-step,ArrowDown:state.cut-step,ArrowRight:state.cut+step,ArrowUp:state.cut+step,PageDown:state.cut-10,PageUp:state.cut+10,Home:0,End:100}[e.key];
      if(next===undefined)return;
      e.preventDefault();setCut(next);
    });
  }
  for(const k of ['size','speed'])$(k).oninput=e=>{state[k]=+e.target.value;if(k==='speed'&&Math.abs(state.speed-60)<3)state.speed=60;sync();};
  for(const k of ['strength','ductility','energy'])$(k).oninput=e=>{state[k]=+e.target.value;sync();later();};
  $('stress').onchange=e=>{state.stress=e.target.checked;sync();};
  $('plates').onchange=e=>{state.plates=e.target.checked;sync();};
  $('cutaway').onchange=e=>{state.cutaway=e.target.checked;sync();};
  $('loop').onchange=e=>setLoop(e.target.checked);
  $('orbit').onchange=e=>setOrbit(e.target.checked);
  document.querySelectorAll('#cutAxis button').forEach(b=>b.onclick=()=>{if(state.cutAxis!==b.dataset.axis){state.cutAxis=b.dataset.axis;sync();}});
  $('cutDepth').oninput=e=>{state.cutDepth=+e.target.value;sync();};
  $('quality').onchange=e=>{state.quality=e.target.value;clearInspect(false);choose();for(const k in costs)delete costs[k];restart();};
  document.querySelectorAll('#pace button').forEach(b=>b.onclick=()=>{state.pace=b.dataset.pace;sync();});
  const toggle=()=>{if(!state.playing&&state.t>=scenarios[state.scene].end-.01){restart();return;}state.playing=!state.playing;if(state.playing)clockDigits=1;if(goal!==null&&!kept){goal=null;$('note').hidden=true;}sync();};
  $('play').onclick=toggle;$('again').onclick=()=>restart();
  $('stepBack').onclick=e=>{if(e.currentTarget.getAttribute('aria-disabled')==='true')return;stepTime(-(e.shiftKey?FINE_STEP:STEP),e.shiftKey,true);};
  $('stepFwd').onclick=e=>{if(e.currentTarget.getAttribute('aria-disabled')==='true')return;stepTime(e.shiftKey?FINE_STEP:STEP,e.shiftKey,true);};
  $('share').textContent=shareLabel();
  narrow.addEventListener('change',()=>{if(!$('share').classList.contains('copied'))$('share').textContent=shareLabel();});
  $('share').onclick=copyLink;
  $('firstTear').onclick=jumpFirstTear;
  shortTear.addEventListener('change',updateTear);
  const endScrub=()=>{if(!scrubbing)return;scrubbing=false;updateTear();};
  $('time').addEventListener('pointerdown',()=>{scrubbing=true;});
  $('time').addEventListener('change',endScrub);
  $('time').addEventListener('blur',endScrub);
  addEventListener('pointerup',endScrub);
  addEventListener('pointercancel',endScrub);
  $('time').oninput=e=>{const d=scenarios[state.scene];clockDigits=1;state.playing=false;kept=false;goal=d.pace[0][0]+e.target.value/1000*(d.end-d.pace[0][0]);sync();};
  $('more').onclick=()=>{
    if(document.body.classList.contains('open'))closePanel(true);
    else{document.body.classList.add('open');$('more').setAttribute('aria-expanded','true');layout();updateDamage(goal??state.t,true);}
  };
  $('closePanel').onclick=()=>closePanel(true);
  $('closeInspect').onclick=closeInspector;
  small.addEventListener('change',()=>{if(!small.matches){closePanel();updateDamage(goal??state.t,true);}});
  $('measure').onclick=measure;$('exportCsv').onclick=exportCsv;
  $('inspectPeak').onclick=()=>{if($('inspectPeak').getAttribute('aria-disabled')!=='true')inspectPeak();};$('insNext').onclick=nextPeak;
  $('resetHull').onclick=resetHull;$('home').onclick=controls;$('savePng').onclick=savePng;
  document.querySelectorAll('#materials button').forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-disabled')==='true')return;setMaterial(b.dataset.material);});
  document.querySelectorAll('#angles button').forEach(b=>b.onclick=()=>setAngle(b.dataset.angle));
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='Escape'&&!e.defaultPrevented&&small.matches&&!document.body.classList.contains('plain')&&document.body.classList.contains('open')){
      e.preventDefault();closePanel(true);return;
    }
    if(e.key==='Escape'&&!e.defaultPrevented&&!document.body.classList.contains('plain')&&inspected){
      e.preventDefault();closeInspector();return;
    }
    if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.defaultPrevented&&(e.target.id==='time'||(!e.target.matches('input,select,textarea')&&!e.target.isContentEditable&&!e.target.closest('[role="radiogroup"],[role="slider"]')))){
      e.preventDefault();
      stepTime((e.key==='ArrowRight'?1:-1)*(e.shiftKey?FINE_STEP:STEP),e.shiftKey,!e.repeat);
      return;
    }
    const k=e.key.toLowerCase();
    const editing=e.target.matches('input,select,textarea')||e.target.isContentEditable;
    if(k==='o'&&!e.repeat&&(!editing||e.target.matches('input[type=checkbox]')))setOrbit(!state.orbitAuto);
    if(editing)return;
    if(e.key===' '){if(e.target.matches('button,summary'))return;e.preventDefault();toggle();}
    if(k==='r')restart();
    if(k==='t')jumpFirstTear();
    if(k==='h'){document.body.classList.toggle('plain');layout();}
  });
  addEventListener('resize',layout);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopLoop();else wake();});
  motionPreference.addEventListener('change',e=>{
    reducedMotion=e.matches;
    if(reducedMotion)setOrbit(false);
    wake();
  });
  view.addEventListener('webglcontextlost',e=>{e.preventDefault();stage.lost=true;stopLoop();syncSave();failure('The graphics card dropped the page. Reload to continue.');});
}
async function measure(){
  const keep={...state};$('measure').disabled=true;measuring=true;
  for(const k in costs)if(k.startsWith(state.scene))delete costs[k];
  for(const k of Object.keys(techniques)){
    $('measure').textContent=`Measuring ${techniques[k].name.toLowerCase()}`;
    Object.assign(state,{tech:k,compare:false,pace:'real',speed:60});restart();state.t=0;
    await new Promise(done=>{const T0=performance.now();const wait=()=>{if(state.t>4||performance.now()-T0>25000)done();else setTimeout(wait,100);};wait();});
  }
  measuring=false;
  Object.assign(state,{tech:keep.tech,compare:keep.compare,pace:keep.pace,speed:keep.speed});$('measure').disabled=false;$('measure').textContent='Measure all four';restart();
}
function choose(){
  fewer=null;
  if(state.quality!=='auto'){tier=state.quality;return;}
  const ms=rate();tier=touch||small.matches||ms>5?'low':ms>1.9?'medium':'high';
}
try{
  choose();
  stage=new Stage(view,{low:tier==='low'});
  wire();controls();restart(startAt,startAt!==null&&rawT&&/^-?\d+\.\d{2}$/.test(rawT.trim())?2:1);
  window.lab={state,stage,costs,scenarios,get views(){return views;},get goal(){return goal;},firstTear,jumpFirstTear,step:stepTime,restart,resetHull,material:setMaterial,controls,angle:setAngle,cut:setCut,compareMode:setCompareMode,swapCompare,damageMetric:setDamageMetric,damageCsv,exportCsv,loop:setLoop,inspect:(plate,tech)=>plate===undefined?(inspected&&inspectView()?inspectPlate(inspectView(),inspected.plate,metres(),cutPlane()):null):setInspect(plate,tech),inspectAt,inspectPeak,nextPeak,cutaway(on,axis,depth){if(typeof on==='boolean')state.cutaway=on;if(axis==='side'||axis==='slice')state.cutAxis=axis;if(typeof depth==='number'&&Number.isFinite(depth))state.cutDepth=Math.round(clamp(depth,0,100));sync();},link:linkFor,savePng,get orbit(){return orbit;},tier:()=>tier,
    // Tests step the clock by hand: small steps, so sparks are born in order.
    seek(t,dt=1/30){while(state.t<t-1e-6){state.t=Math.min(t,state.t+dt);for(const v of views){if(v.run.bake)v.run.bake(1e9);v.to(state.t);}}state.playing=false;draw(0);sync();},draw,sync,rebuild};
  wake();
}catch(e){console.error(e);failure('This page needs WebGL 2 with float textures.');}
