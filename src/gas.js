import {KIND} from './structure.js';
import {clamp} from './util.js';

// Burning gas inside the hull. Every bay between two bulkheads is a room
// with one pressure. A front crosses the room, pushes the plates, breaks the
// bulkhead and starts the next room. Torn plates let it out. There is no air
// outside, so nothing pushes back and there is no blast wave out there.
const front=1150;      // m/s through the rooms
const jet=900;         // m/s out through a tear

export class Gas{
  constructor(sim,{at,energy=1.5e13}){
    const s=sim.s;
    this.sim=sim;this.at=at;
    this.p=new Float64Array(s.bays);this.lit=new Float64Array(s.bays).fill(Infinity);
    this.leak=new Float64Array(s.bays);this.volume=new Float64Array(s.bays);
    this.from=Array.from({length:s.bays},()=>[0,0,0]);this.flash=[];
    this.skin=[];this.inner=[];this.walls=[];
    this.middle=Array.from({length:s.bays},()=>[0,0,0,0]);
    for(let i=0;i<s.Q;i++){
      const b=s.bay[i],k=s.kind[i];
      if(k===KIND.shell||k===KIND.cap){
        this.skin.push(i);
        // Divergence theorem on the shell gives the room's volume.
        const c=i*3;
        if(k===KIND.shell){
          this.volume[b]+=(s.centre[c+1]*s.normal[c+1]+s.centre[c+2]*s.normal[c+2])*s.area[i]/2;
          for(let m=0;m<3;m++)this.middle[b][m]+=s.centre[c+m]*s.area[i];
          this.middle[b][3]+=s.area[i];
        }
      }else if(k===KIND.bulkhead)this.walls.push(i);
      else this.inner.push(i);
    }
    for(const m of this.middle)for(let c=0;c<3;c++)m[c]/=m[3]||1;
    this.sign=new Int8Array(s.Q).fill(1);
    for(const i of this.skin){
      const m=this.middle[s.bay[i]];let d=0;
      for(let c=0;c<3;c++)d+=(s.centre[i*3+c]-m[c])*s.normal[i*3+c];
      this.sign[i]=d<0?-1:1;
    }
    this.gone=new Float32Array(s.Q);this.count=0;
    const b=this.first=this.nearest(at);
    this.wallTotal=new Float64Array(s.bays);this.wallGone=new Float64Array(s.bays);
    for(const i of this.walls)this.wallTotal[s.bay[i]]++;
    sim.glow=.95;
    this.ignite(b,at,energy,0);
  }
  ignite(bay,at,energy,time){
    // Pressure from energy density, with gamma 1.4.
    this.p[bay]+=energy*.4/Math.max(1e5,Math.abs(this.volume[bay]));
    this.flash.push({time,bay,at:[...at],energy});
    if(time<this.lit[bay]){this.lit[bay]=time;this.from[bay]=[...at];}
  }
  nearest(at){
    let b=0,best=Infinity;
    this.middle.forEach((m,i)=>{const d=Math.hypot(m[0]-at[0],m[1]-at[1],m[2]-at[2]);if(d<best){best=d;b=i;}});
    return b;
  }
  charge(bay,energy,time,at=null){(this.later??=[]).push({bay,energy,time,at});}
  open(i){
    // How much of a plate's rim has parted from its neighbours, 0 to 1.
    const {s,q,x}=this.sim;let v=0;
    for(let e=0;e<4;e++){
      const m=i*4+e,o=s.next[m];
      if(o<0)continue;
      const a=q[m]*3,b=q[o*4+s.nextA[m]]*3;
      if(a!==b)v+=Math.min(1,Math.hypot(x[a]-x[b],x[a+1]-x[b+1],x[a+2]-x[b+2])/14);
    }
    return v/4;
  }
  apply(sim,h){
    const {s,q,x,f}=sim,t=sim.time,p=this.p;
    if(this.later)for(const c of this.later)if(!c.done&&t>=c.time){
      c.done=true;const m=this.middle[c.bay];this.ignite(c.bay,c.at??m.slice(0,3),c.energy,t);
    }
    if(this.count++%8===0){
      this.leak.fill(0);
      for(const i of this.skin){
        const g=this.gone[i]=this.open(i);
        this.leak[s.bay[i]]+=g*s.area[i]*.55;
      }
      this.wallGone.fill(0);
      for(const i of this.walls)this.wallGone[s.bay[i]]+=this.open(i)>.12?1:0;
    }
    // Has the front in room b crossed to the wall between b and c yet?
    const there=(b,c)=>this.lit[b]<t&&front*(t-this.lit[b])>=Math.abs((this.middle[b][0]+this.middle[c][0])/2-this.from[b][0]);
    for(let b=0;b<p.length;b++){
      p[b]*=Math.exp(-h*(.12+this.leak[b]*jet/Math.max(1e5,this.volume[b])));
      if(b+1<p.length&&this.sameHull(b)&&there(p[b]>p[b+1]?b:b+1,p[b]>p[b+1]?b+1:b)){
        const hole=.012+(this.wallTotal[b+1]?this.wallGone[b+1]/this.wallTotal[b+1]:0);
        const area=1.8e4*Math.min(1,hole*1.6),flow=(p[b]-p[b+1])*area*700*h/Math.max(this.volume[b],1e5);
        // Never past the point where both rooms hold the same pressure. The bow
        // is tiny: overshooting there swings below zero and grows without end.
        const ratio=this.volume[b]/this.volume[b+1],even=Math.abs(p[b]-p[b+1])/(1+ratio);
        const limit=clamp(flow,-Math.min(p[b+1]*.4,even),Math.min(p[b]*.4,even));
        p[b]-=limit;p[b+1]+=limit*ratio;
        // The front goes through when it has crossed the room and the wall gives.
        for(const [near,far] of [[b,b+1],[b+1,b]])if(this.lit[near]<t&&this.lit[far]===Infinity&&p[far]>2.2e5){
          const wall=[(this.middle[b][0]+this.middle[b+1][0])/2,this.middle[near][1],this.middle[near][2]];
          this.lit[far]=t;this.from[far]=wall;this.flash.push({time:t,bay:far,at:wall,energy:p[far]*this.volume[far]/.4});
        }
      }
    }
    const push=(i,force)=>{
      const o=i*4,a=q[o]*3,b=q[o+1]*3,c=q[o+2]*3,d=q[o+3]*3;
      const ax=x[c]-x[a],ay=x[c+1]-x[a+1],az=x[c+2]-x[a+2],bx=x[d]-x[b],by=x[d+1]-x[b+1],bz=x[d+2]-x[b+2];
      const k=force*.125,nx=(ay*bz-az*by)*k,ny=(az*bx-ax*bz)*k,nz=(ax*by-ay*bx)*k;
      f[a]+=nx;f[a+1]+=ny;f[a+2]+=nz;f[b]+=nx;f[b+1]+=ny;f[b+2]+=nz;
      f[c]+=nx;f[c+1]+=ny;f[c+2]+=nz;f[d]+=nx;f[d+1]+=ny;f[d+2]+=nz;
    };
    const reach=(i,b)=>{
      const o=this.from[b],c=i*3;
      return front*(t-this.lit[b])-Math.hypot(s.centre[c]-o[0],s.centre[c+1]-o[1],s.centre[c+2]-o[2]);
    };
    for(const i of this.skin){
      const b=s.bay[i];
      if(p[b]<2e4||this.lit[b]>t)continue;
      const r=reach(i,b);
      if(r<=0)continue;
      // Reflected at the wall for a moment, then the pressure of the room.
      const hit=1+1.6*Math.exp(-r/55);
      const left=1-this.gone[i];
      push(i,p[b]*hit*left*left*this.sign[i]*Math.min(1,r/12));
    }
    for(const i of this.walls){
      const b=s.bay[i],d=b?p[b-1]*there(b-1,b)-p[b]*there(b,b-1):0;
      if(Math.abs(d)<2e4)continue;
      const left=1-this.open(i);
      push(i,d*left*left*(s.normal[i*3]>0?1:-1));
    }
    for(const i of this.inner){
      const b=s.bay[i];
      if(p[b]<2e4||this.lit[b]>t)continue;
      const r=reach(i,b);
      if(r<=0||r>160)continue;
      const o=this.from[b],c=i*3;
      const side=(s.centre[c]-o[0])*s.normal[c]+(s.centre[c+1]-o[1])*s.normal[c+1]+(s.centre[c+2]-o[2])*s.normal[c+2];
      push(i,p[b]*.9*Math.exp(-r/50)*(side>0?1:-1)*Math.min(1,Math.abs(side)/12));
    }
  }
  sameHull(b){
    for(const h of this.sim.s.hulls??[])if(b===h.firstBay+h.bays-1)return false;
    return true;
  }
}
