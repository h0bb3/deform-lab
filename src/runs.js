import {Sim,step} from './sim.js';
import {place} from './scenarios.js';
import {random,smooth} from './util.js';
import {spreadRef,measureDamage,sampleSeries,sampleBayPeaks} from './damage.js';

// 2.05 / step is just below 492. Use the same tolerance as tearsAt.
const tickAt=t=>Math.floor((t+1e-9)/step),bayEvery=2;

// The solver, with a tape running beside it so time can go backwards.
export class LiveRun{
  constructor(s,def,params,{every=16}={}){
    this.s=s;this.def=def;this.end=def.end;this.every=every;
    const sim=this.sim=new Sim(s,{strength:params.strength,ductility:params.ductility});
    place(def,s,params.energy,sim.x,sim.v);sim.p.set(sim.x);
    this.gas=def.build(sim,params);
    this.well=sim.well;
    this.p=this.gas?Float32Array.from(this.gas.p):null;
    this.damageRef=spreadRef(s,sim.x);this.history=[];this._headTick=-1;this._headSample=null;
    this.tape=[];this.ticks=0;this.x=new Float64Array(sim.cap*3);this.q=sim.q;this.N=sim.N;this.origin=sim.origin;this.heat=new Float32Array(sim.cap);
    this.bayPeaks=[null];
    this.note();
  }
  note(){
    const {sim,tape,gas}=this,last=tape.at(-1),t=this.ticks*step;
    tape.push({t,N:sim.N,x:Float32Array.from(sim.x.subarray(0,sim.N*3)),heat:Uint8Array.from(sim.heat.subarray(0,sim.N),h=>h*255),
      p:gas?Float32Array.from(gas.p):null,
      tears:sim.tears,q:last&&last.tears===sim.tears?last.q:sim.s.N*3<65536?Uint16Array.from(sim.q):Int32Array.from(sim.q)});
    const d=this.ticks?measureDamage(this.s,sim.x,sim.q,this.damageRef,sim.tears,false,this.well,t):{tears:0,strain:0,meanStrain:0,spread:1};
    this.history.push({t,...d});
  }
  headDamage(){
    if(!this.history.length)return {t:0,tears:0,strain:0,meanStrain:0,spread:1};
    if(this.ticks%this.every===0)return this.history[this.history.length-1];
    if(this._headTick!==this.ticks){
      this._headTick=this.ticks;
      this._headSample={t:this.ticks*step,...measureDamage(this.s,this.sim.x,this.sim.q,this.damageRef,this.sim.tears,false,this.well,this.ticks*step)};
    }
    return this._headSample;
  }
  damageSeries(){
    if(!this.history.length||this.ticks%this.every===0)return this.history;
    return [...this.history,this.headDamage()];
  }
  damageAt(t){
    if(t<=0)return {t,tears:0,strain:0,meanStrain:0,spread:1};
    const head=this.ticks*step,tears=this.tearsAt(t);
    if(t>=head-1e-6)return {...this.headDamage(),t,tears};
    return sampleSeries(this.damageSeries(),t,tears);
  }
  bayPeaksAt(t){return this.bayPeaks[Math.floor(Math.min(this.ticks,tickAt(t))/bayEvery)];}
  run(n){
    const {sim}=this;
    while(n>0){
      const k=Math.min(n,this.every-this.ticks%this.every);
      // Subdivide only for telemetry. Heat still cools in the original blocks.
      const end=this.ticks+k;
      while(this.ticks<end){
        const n=Math.min(end-this.ticks,bayEvery-this.ticks%bayEvery);
        sim.advance(n);this.ticks+=n;
        if(this.ticks%bayEvery===0)this.bayPeaks.push(sampleBayPeaks(sim,this.ticks*step,bayEvery*step));
      }
      n-=k;
      const cool=Math.exp(-k*step/2.6);
      for(let i=0;i<sim.N;i++)sim.heat[i]*=cool;
      if(this.ticks%this.every===0)this.note();
    }
  }
  to(t,limit=Infinity){
    this.t=t;const T0=performance.now(),{sim}=this,want=Math.min(this.end,Math.max(0,t));
    let need=tickAt(want)-this.ticks;
    this.late=false;
    if(need>limit){need=limit;this.late=true;}
    if(need>0)this.run(need);
    if(this.late)this.t=this.ticks*step;
    const now=Math.max(0,Math.min(want,this.t)),head=this.ticks*step;
    this.replayed=now<head-1e-6;
    if(!this.replayed){
      const rest=Math.max(0,Math.min(step,now-head)),n=sim.N*3;
      for(let i=0;i<n;i++)this.x[i]=sim.x[i]+sim.v[i]*rest;
      this.q=sim.q;this.N=sim.N;this.heat.set(sim.heat.subarray(0,sim.N));if(this.p)this.p.set(this.gas.p);this.tears=sim.tears;
    }else this.play(now);
    this.cost=performance.now()-T0;
  }
  play(t){
    const {tape,every}=this,w=every*step,i=Math.min(tape.length-1,Math.floor(t/w)),a=tape[i],b=tape[i+1]??this.live();
    const f=b===a?0:Math.min(1,(t-a.t)/(b.t-a.t||1)),parent=this.sim.parent;
    // A crack appears on the later frame's plates and opens from nothing.
    const N=b.N,x=this.x;
    const p=tape[i-1]??a,z=tape[i+2]??b;
    for(let n=0;n<N;n++){
      let k=n;while(k>=a.N)k=parent[k];
      let m=k;while(m>=p.N)m=parent[m];
      for(let c=0;c<3;c++){
        const A=a.x[k*3+c],B=b.x[n*3+c];
        // Curved path through the four nearest keys.
        const va=(B-p.x[m*3+c])*.5,vb=n<z.N?(z.x[n*3+c]-A)*.5:B-A,g=f*f,h=g*f;
        x[n*3+c]=(2*h-3*g+1)*A+(h-2*g+f)*va+(3*g-2*h)*B+(h-g)*vb;
      }
      this.heat[n]=(n<a.N?a.heat[n]+(b.heat[n]-a.heat[n])*f:b.heat[n]*f)/255;
    }
    if(this.p){
      // A charge fires at one instant. Blending across it would light the room early.
      const c=this.gas.later?.find(c=>c.time>a.t&&c.time<=b.t),g=c?+(t>=c.time):f;
      const ap=a.p,bp=b.p;
      for(let j=0;j<this.p.length;j++)this.p[j]=ap[j]+(bp[j]-ap[j])*g;
    }
    this.N=N;this.q=b.q;this.tears=t<=0?0:this.tearsAt(t);
  }
  tearsAt(t){
    const ev=this.sim.events;let lo=0,hi=ev.length;
    while(lo<hi){const m=(lo+hi)>>1;if(ev[m].time<=t+1e-9)lo=m+1;else hi=m;}
    return lo;
  }
  live(){const {sim,gas}=this;return {t:this.ticks*step,N:sim.N,x:sim.x,tears:sim.tears,heat:Uint8Array.from(sim.heat.subarray(0,sim.N),h=>h*255),p:gas?gas.p:null,q:sim.q};}
  get pose(){return this;}
  bytes(){let n=0,q=null;for(const f of this.tape){n+=f.x.byteLength+f.heat.byteLength+(f.p?f.p.byteLength:0);if(f.q!==q)n+=f.q.byteLength;q=f.q;}return n;}
}
// Solved once, kept as sparse keys and played back.
export class BakedRun extends LiveRun{
  constructor(s,def,params){super(s,def,params,{every:30});this.ready=0;}
  bake(ms){
    const T0=performance.now(),total=Math.round(this.end/step);
    while(this.ticks<total&&performance.now()-T0<ms)this.run(Math.min(30,total-this.ticks));
    this.ready=this.ticks/total;return this.ready>=1;
  }
  to(t){
    this.t=t;const T0=performance.now();
    this.play(Math.min(this.end-1e-3,Math.max(0,t)));this.late=false;this.cost=performance.now()-T0;
  }
}

// A round strikes the skin: a hard flash just outside it.
const glare=(at,a)=>[150*Math.exp(-a/.25)+14*Math.exp(-a/1.3),at.map((v,i)=>i?v*1.25:v)];

// Fire, lamps and soot follow the same story in every technique.
export class Story{
  constructor(s,def,run){
    this.s=s;this.def=def;this.run=run;const r=random('lamps');
    const src=def.source,mid=Array.from({length:s.bays},()=>[0,0,0,0]);
    for(let i=0;i<s.Q;i++){const m=mid[s.bay[i]];for(let c=0;c<3;c++)m[c]+=s.centre[i*3+c];m[3]++;}
    this.mid=mid.map(m=>m.slice(0,3).map(v=>v/(m[3]||1)));
    this.dark=this.mid.map((m,b)=>{
      const second=s.hulls.length>1&&b>=s.hulls[1].firstBay;
      const d=def.hulls.length>1?(second?Math.abs(m[0]):Math.abs(m[0]-600)):Math.abs(m[0]-src[0]);
      if(def.hits)return Math.min(...def.hits.map(h=>h.time+Math.abs(m[0]-h.at[0])/330))+.12+r()*1.6;
      return (def.hulls.length>1?1+d/190:d/330+.12)+r()*1.6+(def===undefined?0:0);
    });
    this.scorch=new Float32Array(s.N);
    this.seed=this.dark.map(()=>r()*50);
    this.flashes=null;
  }
  list(){
    const g=this.run.gas;
    if(g)return g.flash;
    if(this.flashes)return this.flashes;
    if(this.def.hits)return this.flashes=this.def.hits.map(({at,time,burst})=>({time:Math.max(.02,time),at:[at[0],at[1]*.5,at[2]*.45],energy:burst*this.run.energy}));
    if(this.def.name==='Reactor blast')return this.flashes=[{time:.02,at:this.def.source,energy:6e13},{time:2.9,at:[-370,0,0],energy:2.4e13},{time:5.2,at:[310,0,0],energy:3e13}];
    return this.flashes=[];
  }
  lights(t,fires,power){
    const {s}=this;
    fires.forEach(f=>f.set(0,0,0,0));
    const all=[];
    for(const f of this.list()){
      const a=t-f.time;if(a<0)continue;
      const k=Math.cbrt(f.energy/6e13),I=(260*Math.exp(-a/.22)+70*Math.exp(-a/1.5)+13*Math.exp(-a/5.5))*k*(.86+.14*Math.sin(a*31+f.time*9)*Math.sin(a*13));
      all.push([I,f.at]);
    }
    const hit=this.hit(t);if(hit)all.push(hit);
    for(const {at,time} of this.def.hits??[])if(t>time&&t<time+4)all.push(glare(at,t-time));
    all.sort((a,b)=>b[0]-a[0]);
    all.slice(0,4).forEach(([I,p],i)=>fires[i].set(p[0],p[1],p[2],I));
    for(let b=0;b<s.bays&&b<40;b++){
      const a=t-this.dark[b],w=this.seed[b];
      power[b]=t<0?1:a>0?0:a>-.9?(Math.sin(t*47+w)*Math.sin(t*23+w*2)>.1?.85:.12):1;
    }
    this.flash=all.length?all[0][0]:0;
  }
  hit(t){
    if(this.run.well)return [this.run.well.core(t)*.32,this.def.source];
    if(this.def.name==='Broken back'&&t>0&&t<4)return glare(this.def.source,t);
    const p=this.run.sim?.hitAt??this.run.hitAt,h=this.run.sim?.firstHit??this.run.contact;
    if(this.def.hulls.length>1&&p&&t>h){const a=t-h;return [(26*Math.exp(-a/3.5))*(.6+.4*Math.sin(t*37)*Math.sin(t*61)),p];}
    return null;
  }
  soot(t){
    const {s,scorch,def}=this;
    if(def.hits){
      for(let i=0;i<s.N;i++){
        let v=0;
        for(const {at,time} of def.hits){
          if(t<=time)break;
          v=Math.max(v,Math.exp(-((s.rest[i*3]-at[0])**2+(s.rest[i*3+1]-at[1])**2+(s.rest[i*3+2]-at[2])**2)/6400)*smooth(t-time,0,.5));
        }
        scorch[i]=v;
      }
      return scorch;
    }
    const R=this.def.name==='Reactor blast'?165:this.def.name==='Broken back'?70:0;
    if(!R)return scorch;
    const fl=this.list().slice(0,6);
    for(let i=0;i<s.N;i++){
      let v=0;
      for(const f of fl){
        const a=t-f.time;if(a<=0)continue;
        const k=R*Math.cbrt(f.energy/6e13),d2=(s.rest[i*3]-f.at[0])**2+(s.rest[i*3+1]-f.at[1])**2+(s.rest[i*3+2]-f.at[2])**2;
        v=Math.max(v,Math.exp(-d2/(k*k))*smooth(a,0,1.4));
      }
      if(R===70&&t>0){const p=this.def.source;v=Math.exp(-((s.rest[i*3]-p[0])**2+(s.rest[i*3+1]-p[1])**2+(s.rest[i*3+2]-p[2])**2)/5200)*smooth(t,0,.5);}
      scorch[i]=v;
    }
    return scorch;
  }
}
