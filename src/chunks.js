import {Quaternion,Vector3} from 'three';
import {random,smooth,clamp} from './util.js';
import {place} from './scenarios.js';
import {spreadRef,measureDamage,sampleSeries} from './damage.js';

// The cheap end. A hull is cut beforehand into a dozen sections and each gets
// one rigid transform (matching Armada's December 2026 formula). "Bent" adds what a vertex shader
// could do with the same few numbers: sections let go one by one as the wave
// arrives, stretch before they part, and stay bent, flared and twisted.
const V=(...a)=>new Vector3(...a);

export class ChunkRun{
  constructor(s,def,{energy=1,strength=1,bent=false,seed='chunks'}){
    this.s=s;this.def=def;this.bent=bent;this.end=def.end;this.energy=energy;
    this.well=def.makeWell?.(s,energy);
    if(this.well)this.flex=Math.pow(energy/(bent?strength:1),.25);
    const r=this.r=random(seed+def.name),hulls=s.hulls;
    this.parts=[];this.chunkOf=new Int16Array(s.Q);
    hulls.forEach((h,b)=>{
      const cols=5,cuts=[-.31,-.12,.075,.27].map(c=>(c+r.range(-.02,.02))*h.length),lean=r.range(.2,.5)*(r()<.5?-1:1);
      const ids=new Map();
      for(let i=h.firstQuad;i<h.firstQuad+h.quads.length/4;i++){
        const [x,y,z]=[0,1,2].map(m=>s.centre[i*3+m]);
        let c=0;while(c<cols-1&&x+lean*y-.2*z>cuts[c])c++;
        const band=y>24?3:z<-36?1:z>36?2:0;
        // Fold small neighbours together, about ten pieces for each hull.
        // Bent hulls that fold or twist only come apart where the load is.
        const whole=bent&&def.glide&&def.short!=='Blast',column=x=>cuts.filter(v=>x>v).length;
        const hot=!whole?[]:def.hits?def.hits.map(h=>column(h.at[0])):[column(def.source[0])+(def.short==='Twist'?1:0)];
        const key=whole?(hot.includes(c)?c*4+band:c*4):c===0?(band===3?1:0):c===4?(band===2?18:17):c===2?c*4+band:c*4+(band===3?3:band===1?1:0);
        if(!ids.has(key)){ids.set(key,this.parts.length);this.parts.push({hull:b,col:c,quads:0,min:V(1e9,1e9,1e9),max:V(-1e9,-1e9,-1e9),mass:0,nodes:[]});}
        const id=ids.get(key),g=this.parts[id];
        this.chunkOf[i]=id;g.quads++;g.mass+=s.quadMass[i];g.min.min(V(x,y,z));g.max.max(V(x,y,z));
      }
    });
    // Nodes on a cut are doubled from the start.
    const copy=new Map(),origin=[],home=[];
    this.q=new Int32Array(s.Q*4);
    for(let i=0;i<s.Q*4;i++){
      const n=s.quads[i],c=this.chunkOf[i>>2],key=n*256+c;
      if(!copy.has(key)){copy.set(key,origin.length);origin.push(n);home.push(c);this.parts[c].nodes.push(origin.length-1);}
      this.q[i]=copy.get(key);
    }
    this.N=origin.length;this.origin=Int32Array.from(origin);this.home=Int16Array.from(home);
    this.x=new Float64Array(this.N*3);this.heat=new Float32Array(this.N);
    // Distance to the nearest cut, and the section on its other side.
    const owners=new Map();origin.forEach((n,i)=>{if(!owners.has(n))owners.set(n,[]);owners.get(n).push(i);});
    this.edge=new Float32Array(this.N).fill(1e6);this.other=new Int16Array(this.N).fill(-1);
    const list=[];
    for(const o of owners.values())if(o.length>1)for(const i of o){this.edge[i]=0;this.other[i]=home[o.find(k=>k!==i)];list.push(i);}
    const ring=Array.from({length:this.N},()=>new Set());
    for(let i=0;i<s.Q;i++)for(let e=0;e<4;e++){const a=this.q[i*4+e],b=this.q[i*4+(e+1)%4];ring[a].add(b);ring[b].add(a);}
    for(let k=0;k<list.length;k++){
      const i=list[k];if(this.edge[i]>130)continue;
      for(const j of ring[i]){
        const a=origin[i]*3,b=origin[j]*3,d=this.edge[i]+Math.hypot(...[0,1,2].map(m=>s.rest[a+m]-s.rest[b+m]));
        if(d<this.edge[j]-.5){this.edge[j]=d;this.other[j]=this.other[i];list.push(j);}
      }
    }
    const src=V(...def.source),L=1200;
    const middle=c=>{let x=0,n=0;for(let i=0;i<s.Q;i++)if(this.parts[this.chunkOf[i]].col===c){x+=s.centre[i*3];n++;}return x/(n||1);};
    for(const g of this.parts){
      g.center=g.min.clone().add(g.max).multiplyScalar(.5);
      const span=g.max.clone().sub(g.min).divideScalar(L);g.radius=span.length()*L*.5;
      const weight=Math.max(.15,span.x*.78+span.z*.95+span.y*.42);
      const rad=g.center.clone().sub(src),dist=rad.length()/L;
      const out=rad.clone();out.y*=2.1;out.z*=1.45;out.normalize();
      const jit=V(r.range(-.24,.24),r.range(-.24,.24),r.range(-.24,.24));jit.addScaledVector(out,-jit.dot(out));
      g.dir=out.clone().add(jit).normalize();g.dist=dist*L;
      g.drift=g.dir.clone().multiplyScalar(L*energy*r.range(.046,.078)/(.38+dist*1.45)/weight);
      g.axis=V(r()-.5,r()-.5,r()-.5).normalize();g.spin=r.range(.14,.32)/weight;
      g.start=bent?.06+g.dist/1100+r.range(0,.12):.064+dist*.24+r.range(.024,.121);
      g.bendAxis=V(0,r.range(-1,1),r.range(-1,1)).normalize();
      g.bend=r.range(.5,1)*(r()<.5?-1:1)*Math.min(1.4,energy)*1.1e-3/Math.sqrt(strength);
      g.wring=r.range(-1,1)*1.5e-3*Math.min(1.5,energy)/Math.sqrt(strength);
      if(this.well){
        // Even the stiff blocks fall towards the well. Only Bent can yield
        // within a section, and only Bent depends on material strength.
        const k=this.flex,m=def.glide(g.center,r);
        g.drift.set(...m.v).multiplyScalar(k);
        g.axis.set(...m.w);g.spin=g.axis.length()*k;g.axis.normalize();
      }else if(def.hits){
        // One push for each round. They add up, so a section between two
        // strikes answers both, and nothing moves before the first lands.
        const k=Math.sqrt(energy/(bent?strength:1));
        g.kicks=def.hits.map(hit=>{
          const to=g.center.clone().sub(V(...hit.at)),d=to.length();
          if(bent){const m=def.glide(g.center,r,hit);return {start:hit.time+.05+d/1100+r.range(0,.08),v:V(...m.v).multiplyScalar(k),w:V(...m.w).multiplyScalar(k),near:Math.exp(-d*d/90000)};}
          const far=d/L,out=to;out.y*=2.1;out.z*=1.45;out.normalize();
          // Outwards along the hull, never into the neighbours.
          out.x=Math.abs(out.x)*Math.sign(g.center.x-src.x);
          return {start:hit.time+.03+far*.24+r.range(0,.06),v:out.multiplyScalar(L*energy*r.range(.009,.015)/(.38+far*1.45)/weight*Math.exp(-far*2.2)),
            w:g.axis.clone().multiplyScalar(g.spin*Math.exp(-far*3)*.6),near:Math.exp(-d*d/90000)};
        });
        g.start=Math.min(...g.kicks.map(p=>p.start));
      }else if(bent&&def.glide){
        const k=Math.sqrt(energy/strength),m=def.glide(def.short==='Blast'?g.center:V(middle(g.col),g.center.y,g.center.z),r);
        g.pivot=def.short==='Blast'?g.center:V(middle(g.col),0,0);g.arm=g.center.clone().sub(g.pivot);
        g.drift.set(...m.v).multiplyScalar(k);const w=Math.hypot(...m.w)||1e-6;g.axis.set(...m.w).divideScalar(w);g.spin=w*k;
      }
      g.pos=V();g.rot=new Quaternion();
    }
    this.power=1;this.dent=34*Math.min(1.7,Math.sqrt(energy/strength));
    this.history=[{t:0,tears:0,strain:0,meanStrain:0,spread:1}];this.maxSampled=0;this.damageRef=null;this._tip=null;this._cur=null;
    if(def.hulls.length>1)this.collide();
  }
  // Precomputed like Armada's wreck collisions: boxes of points that bounce.
  collide(){
    const {s,def,parts}=this,h=1/60,x=new Float64Array(s.N*3),rate=this.rate=30;
    place(def,s,1,x);
    const k=Math.sqrt(this.energy),hulls=def.hulls.map((d,b)=>{
      const own=parts.filter(g=>g.hull===b),o=s.hulls[b];
      const m=[0,0,0].map((_,c)=>V(x[(o.firstNode+0)*3],x[(o.firstNode)*3+1],x[(o.firstNode)*3+2]).getComponent(c));void m;
      const rot=new Quaternion().setFromAxisAngle(V(0,1,0),d.yaw??0).multiply(new Quaternion().setFromAxisAngle(V(0,0,1),d.pitch??0));
      return {own,at:V(...d.at),v:V(...d.v).multiplyScalar(k),rot};
    });
    const pts=parts.map(g=>g.nodes.filter((_,i)=>i%(s.N>3000?4:2)===0).map(i=>V(...[0,1,2].map(m=>s.rest[this.origin[i]*3+m])).sub(g.center)));
    for(const H of hulls)for(const g of H.own){g.body=H;g.p=g.center.clone().applyQuaternion(H.rot).add(H.at);g.o=H.rot.clone();g.v=H.v.clone();g.w=V();g.I=.4*g.mass*g.radius*g.radius;}
    this.frames=[];let broken=false;const size=34,T=V(),W=V();
    for(let n=0;n<=this.end*60;n++){
      if(n%2===0){const f=new Float32Array(parts.length*7);parts.forEach((g,i)=>f.set([g.p.x,g.p.y,g.p.z,g.o.x,g.o.y,g.o.z,g.o.w],i*7));this.frames.push(f);}
      const cells=new Map(),key=p=>(Math.floor(p.x/size)+500)*1e6+(Math.floor(p.y/size)+500)*1e3+Math.floor(p.z/size)+500;
      const world=pts.map((l,i)=>l.map(p=>p.clone().applyQuaternion(parts[i].o).add(parts[i].p)));
      parts.forEach((g,i)=>{if(g.hull===1)for(const p of world[i]){const c=key(p);if(!cells.has(c))cells.set(c,[]);cells.get(c).push([i,p]);}});
      const touch=new Map();
      parts.forEach((g,i)=>{if(g.hull===0)for(const p of world[i])for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){
        const l=cells.get(key(T.set(p.x+a*size,p.y+b*size,p.z+c*size)));if(!l)continue;
        for(const [j,q] of l){const d=q.distanceTo(p);if(d<size){const e=touch.get(i*99+j)??{i,j,n:V(),p:V(),k:0,deep:0};e.n.add(W.subVectors(q,p).divideScalar(d+.01));e.p.add(p);e.k++;e.deep=Math.max(e.deep,size-d);touch.set(i*99+j,e);}}
      }});
      if(touch.size&&!broken){
        broken=true;this.contact=n*h;const c=[...touch.values()][0],at=c.p.clone().divideScalar(c.k);this.hitAt=at.toArray();
        for(const g of parts){const o=g.p.clone().sub(at),d=o.length();g.start=this.contact+d/2600;if(d<520){const e=this.bent?.2:1;g.v.addScaledVector(o.normalize(),26*e*k*(1-d/520)*(1+this.r()));g.w.copy(g.axis).multiplyScalar(.22*e*(1-d/520));}}
      }
      for(const e of touch.values()){
        const A=parts[e.i],B=parts[e.j],nrm=e.n.normalize(),p=e.p.divideScalar(e.k),ra=p.clone().sub(A.p),rb=p.clone().sub(B.p);
        const rel=B.v.clone().add(W.crossVectors(B.w,rb)).sub(A.v).sub(T.crossVectors(A.w,ra)),vn=rel.dot(nrm);
        const ca=ra.clone().cross(nrm),cb=rb.clone().cross(nrm),inv=1/A.mass+1/B.mass+ca.lengthSq()/A.I+cb.lengthSq()/B.I;
        const push=Math.min(e.deep,2.5)*.25/(1/A.mass+1/B.mass);
        A.p.addScaledVector(nrm,-push/A.mass);B.p.addScaledVector(nrm,push/B.mass);
        if(vn<0){const J=-(this.bent?1:1.42)*vn/inv;A.v.addScaledVector(nrm,-J/A.mass);B.v.addScaledVector(nrm,J/B.mass);A.w.addScaledVector(ca,-J/A.I);B.w.addScaledVector(cb,J/B.I);}
        // Bent steel grips: the two are dragged along together.
        if(this.bent){const all=W.copy(A.v).multiplyScalar(A.mass).addScaledVector(B.v,B.mass).divideScalar(A.mass+B.mass);A.v.lerp(all,.05);B.v.lerp(all,.05);A.w.multiplyScalar(.985);B.w.multiplyScalar(.985);}
      }
      for(const g of parts){g.p.addScaledVector(g.v,h);const w=g.w.length();if(w>1e-6)g.o.premultiply(new Quaternion().setFromAxisAngle(W.copy(g.w).divideScalar(w),w*h));}
    }
  }
  move(t){
    const {parts,frames,bent}=this;
    if(frames){
      const u=clamp(t*this.rate,0,frames.length-1.001),i=Math.floor(u),f=u-i,a=frames[i],b=frames[i+1],Q=new Quaternion();
      parts.forEach((g,n)=>{const o=n*7;g.pos.set(...[0,1,2].map(m=>a[o+m]+(b[o+m]-a[o+m])*f));g.rot.set(a[o+3],a[o+4],a[o+5],a[o+6]).slerp(Q.set(b[o+3],b[o+4],b[o+5],b[o+6]),f);});
      return;
    }
    const turn=V();
    for(const g of parts){
      const a=Math.max(0,t-g.start);
      if(this.well){
        const k=smooth(a,0,1.35)+.052*Math.max(0,a-1.35);
        g.rot.setFromAxisAngle(g.axis,g.spin*k);
        g.pos.copy(g.center).addScaledVector(g.drift,k);
      }else if(g.kicks){
        g.pos.copy(g.center);turn.set(0,0,0);
        for(const p of g.kicks){
          const b=t-p.start;if(b<=0)continue;
          const shock=1-Math.exp(-b*15),e=b-.7*(1-Math.exp(-b/.7));
          g.pos.addScaledVector(p.v,bent?e:shock*1.02+b*.36);turn.addScaledVector(p.w,bent?e:shock*.65+b*.85);
        }
        const w=turn.length();g.rot.setFromAxisAngle(turn.divideScalar(w||1),w);
      }else if(bent){
        // Heavy: it gathers way over a second instead of jumping.
        const k=a-.9*(1-Math.exp(-a/.9));
        g.rot.setFromAxisAngle(g.axis,g.spin*k);g.pos.copy(g.arm).applyQuaternion(g.rot).add(g.pivot).addScaledVector(g.drift,k);
      }else{
        const shock=1-Math.exp(-a*15);
        g.pos.copy(g.center).addScaledVector(g.drift,shock*1.02+a*.36);
        g.rot.setFromAxisAngle(g.axis,g.spin*(shock*.65+a*.85));
      }
    }
  }
  evalPose(at){
    this.move(at);
    const {s,x,parts,home,origin,N,bent,edge,other,heat}=this,rest=s.rest,src=this.def.source;
    const M=parts.map(g=>{const {x:a,y:b,z:c,w}=g.rot;return [1-2*(b*b+c*c),2*(a*b-c*w),2*(a*c+b*w),2*(a*b+c*w),1-2*(a*a+c*c),2*(b*c-a*w),2*(a*c-b*w),2*(b*c+a*w),1-2*(a*a+b*b),g.pos.x,g.pos.y,g.pos.z];});
    for(let i=0;i<N;i++){
      const g=parts[home[i]],c=g.center,o=origin[i]*3,m=M[home[i]],j=i*3;
      let X=rest[o]-c.x,Y=rest[o+1]-c.y,Z=rest[o+2]-c.z;
      const age=at-g.start;
      heat[i]=edge[i]<2&&age>0?Math.exp(-age/2.6)*(this.def.short==='Blast'?.95:.5):0;
      if(g.kicks&&edge[i]<2){
        let h=0;for(const p of g.kicks)if(at>p.start)h=Math.max(h,p.near*Math.exp((p.start-at)/2.6));
        heat[i]=h*.8;
      }
      if(this.well)heat[i]*=Math.exp(-g.dist*g.dist/60000);
      if(bent){
        const f=this.shape(rest,o,g,at,edge[i],X,Y,Z,src);X=f[0];Y=f[1];Z=f[2];
      }
      let px=m[0]*X+m[1]*Y+m[2]*Z+m[9],py=m[3]*X+m[4]*Y+m[5]*Z+m[10],pz=m[6]*X+m[7]*Y+m[8]*Z+m[11];
      if(bent&&edge[i]<120&&other[i]>=0){
        // Two sections pull on the same plates until they let go.
        const k=other[i],q=M[k],d=parts[k].center,x1=X+c.x-d.x,y1=Y+c.y-d.y,z1=Z+c.z-d.z;
        const ax=q[0]*x1+q[1]*y1+q[2]*z1+q[9],ay=q[3]*x1+q[4]*y1+q[5]*z1+q[10],az=q[6]*x1+q[7]*y1+q[8]*z1+q[11];
        const gapNow=Math.hypot(ax-px,ay-py,az-pz),w=.5*Math.exp(-edge[i]/42)*(1-smooth(gapNow,16,52));
        px+=(ax-px)*w;py+=(ay-py)*w;pz+=(az-pz)*w;
      }
      x[j]=px;x[j+1]=py;x[j+2]=pz;
    }
  }
  to(t){
    this.t=t;const at=Math.max(0,t);
    const T0=performance.now();
    this.evalPose(at);
    this.cost=performance.now()-T0;
    this.recordDamage(at);
  }
  recordDamage(at){
    if(!this.damageRef){
      if(at<=0){this.damageRef=spreadRef(this.s,this.x);this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return;}
      this.evalPose(0);this.damageRef=spreadRef(this.s,this.x);this.evalPose(at);
    }
    if(at<=0){this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return;}
    const stepT=.15;
    if(at>this.maxSampled&&at-this.maxSampled>.35){
      let tau=this.maxSampled;
      while(true){
        const near=tau<(this.def.hits?.at(-1).time??0)+3||(this.contact!=null&&Math.abs(tau-this.contact)<2);
        const h=near?(this.bent?.2:.15):(this.bent?.45:.35);
        tau+=h;
        if(tau>=at-.05)break;
        this.evalPose(tau);
        this.history.push({t:tau,...measureDamage(this.s,this.x,this.q,this.damageRef,0,!this.bent,this.well,tau)});
      }
      this.evalPose(at);
    }
    const d={t:at,...measureDamage(this.s,this.x,this.q,this.damageRef,0,!this.bent,this.well,at)};
    this._cur=d;
    if(at>this.maxSampled){
      if(at>=this.maxSampled+stepT||at>=this.end-1e-3||this.history.length===1){
        this.history.push(d);this.maxSampled=at;this._tip=null;
      }else this._tip=d;
    }
  }
  damageSeries(){
    return this._tip&&this._tip.t>this.maxSampled?[...this.history,this._tip]:this.history;
  }
  damageAt(t){
    if(t<=0)return {t,tears:0,strain:0,meanStrain:0,spread:1};
    if(this._cur&&Math.abs(t-this._cur.t)<1e-6)return this._cur;
    return sampleSeries(this.damageSeries(),t,0);
  }
  shape(rest,o,g,t,edge,X,Y,Z,src){
    const wx=rest[o]-src[0],wy=rest[o+1]-src[1],wz=rest[o+2]-src[2],d=Math.hypot(wx,wy,wz);
    if(this.well){
      const k=.48*this.flex*smooth(t,.06,1.25)*(1-smooth(d/this.well.radius,.45,1.48));
      return [X-k*(wx-.24*wz),Y-k*wy,Z-k*(wz+.24*wx)];
    }
    if(this.def.hits)return this.battered(rest,o,g,t,edge,X,Y,Z);
    const near=this.frames?clamp((t-(this.contact??99))*.5,0,1)*Math.exp(-g.dist/500):1;
    const ramp=smooth(t-(this.frames?(g.start??99):d/520),0,1.9)*(this.frames?near*.8:1);
    if(ramp<=0)return [X,Y,Z];
    // Bend the section along its length, wring it, flare it at the cut.
    const b=g.bend*X*X*ramp*(this.frames?1.2:1),a=g.wring*X*ramp,c=Math.cos(a),s=Math.sin(a);
    let y=Y*c-Z*s+g.bendAxis.y*b,z=Y*s+Z*c+g.bendAxis.z*b;
    const rr=Math.hypot(rest[o+1],rest[o+2])+1,lip=Math.exp(-edge/46)*ramp*(9+15*Math.sin(rest[o+1]*.043+rest[o+2]*.037+g.dist));
    const swell=this.frames||this.def.short!=='Blast'?0:Math.exp(-d*d/(175*175))*40*ramp;
    y+=rest[o+1]/rr*(lip+swell);z+=rest[o+2]/rr*(lip+swell);
    const crumple=Math.exp(-edge/34)*ramp*4.5;
    return [X+Math.sin(rest[o+1]*.075+rest[o]*.05)*crumple,y+Math.sin(rest[o]*.07+rest[o+2]*.05)*crumple,z+Math.sin(rest[o]*.062+rest[o+1]*.07)*crumple];
  }
  // Several rounds: each leaves its own dent and bends the sections around it.
  // Steel that an earlier round strained gives more to the next.
  battered(rest,o,g,t,edge,X,Y,Z){
    const wx=rest[o],wy=rest[o+1],wz=rest[o+2],rr=Math.hypot(wy,wz)+1;
    let bend=0,y=Y,z=Z,worn=0;
    for(const {at,time} of this.def.hits){
      if(t<=time)break;
      const d=Math.hypot(wx-at[0],wy-at[1],wz-at[2]),k=smooth(t-time-d/1100,0,.9),reach=Math.exp(-d*d/90000)*k;
      if(k<=0)continue;
      const dent=this.dent*(1+worn)*Math.exp(-d*d/7200)*k,l=Math.hypot(at[1],at[2]);
      y-=at[1]/l*dent;z-=at[2]/l*dent;
      bend+=reach*(1+worn);worn+=.6*reach;
    }
    if(!bend)return [X,Y,Z];
    const b=g.bend*X*X*bend,a=g.wring*X*bend,c=Math.cos(a),s=Math.sin(a),y0=y*c-z*s,z0=y*s+z*c;
    const lip=Math.exp(-edge/46)*bend*(6+12*Math.sin(wy*.043+wz*.037+g.dist)),crumple=Math.exp(-edge/34)*bend*4.5;
    return [X+Math.sin(wy*.075+wx*.05)*crumple,y0+g.bendAxis.y*b+wy/rr*lip+Math.sin(wx*.07+wz*.05)*crumple,
      z0+g.bendAxis.z*b+wz/rr*lip+Math.sin(wx*.062+wy*.07)*crumple];
  }
  get pose(){return this;}
  bytes(){return this.parts.length*32;}
}
