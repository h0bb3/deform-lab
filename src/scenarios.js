import {KIND} from './structure.js';
import {Gas} from './gas.js';
import {Well} from './well.js';
import {smooth,random} from './util.js';

// Each scenario sets the hulls in place, gives the live solver its
// forces and tells the simpler techniques where the damage starts.
export const turn=(yaw,pitch=0)=>{const c=Math.cos(yaw),s=Math.sin(yaw),k=Math.cos(pitch),z=Math.sin(pitch);
  return (x,y,w)=>{const a=x*k-y*z,b=x*z+y*k;return [a*c+w*s,b,-a*s+w*c];};};

// Straight in from a point on the skin.
export const inward=([,y,z])=>{const l=Math.hypot(y,z)||1;return [0,-y/l,-z/l];};

// Contact radius of a node: wide enough that no other node slips between.
const reachOf=(s,hulls=1)=>Math.min(31,Math.max(20,26*Math.sqrt(4181/Math.max(1200,s.N/hulls))));

// A round that lands on the skin at its own moment. The load follows each
// node's place in the whole hull and its mass now, so halves of a node that has
// already split share the blow and the total push stays the same.
function round(sim,{at,time,push},energy,{wide=70,deep=150,long=.22}={}){
  const {s}=sim,in_=inward(at),weight=new Float64Array(s.N);
  let sum=0;
  for(let i=0;i<s.N;i++){
    const dx=s.rest[i*3]-at[0],dy=s.rest[i*3+1]-at[1],dz=s.rest[i*3+2]-at[2];
    const into=dy*in_[1]+dz*in_[2],side2=dx*dx+dy*dy+dz*dz-into*into;
    const w=Math.exp(-side2/(wide*wide))*(1-smooth(into,10,deep));
    if(w>.01){weight[i]=w;sum+=w*s.mass[i];}
  }
  sim.fields.push(a=>{
    const t=a.time-time;
    if(t<0||t>long)return;
    const k=push*energy/long/sum*1.5708*Math.sin(t/long*3.1416);
    for(let i=0;i<a.N;i++){
      const w=weight[a.origin[i]];
      if(w){a.f[i*3+1]+=w*k*a.m[i]*in_[1];a.f[i*3+2]+=w*k*a.m[i]*in_[2];}
    }
  });
}

export const scenarios={
  reactor:{
    name:'Reactor blast',short:'Blast',movable:true,
    line:'The reactor bursts amidships. Gas runs from room to room, the skin swells between its frames, then splits and vents.',
    hulls:[{design:'ship'}],source:[-95,4,6],
    end:15,camera:{yaw:.56,pitch:.17,dist:1290,target:[-20,0,0]},
    pace:[[-1.6,1],[-.1,1],[.02,.15],[.45,.2],[1.3,.42],[3,.62],[7,1]],
    // Bent sections: where each one goes. c: its centre. Metres a second and
    // radians a second, picked by hand instead of solved.
    glide(c,r){
      const d=[c.x-this.source[0],c.y*2.2,c.z*1.7],l=Math.hypot(...d)||1,near=Math.exp(-(l*l)/(330*330));
      const v=(9+44*near)*(1+r()*.5);
      return {v:[d[0]/l*v*.8+Math.sign(d[0])*5,d[1]/l*v,d[2]/l*v],w:[r.range(-.03,.03),-Math.sign(d[0])*d[2]/l*.12*near,Math.sign(d[0])*d[1]/l*.12*near]};
    },
    build(sim,{energy}){
      const gas=new Gas(sim,{at:this.source,energy:6.2e13*energy});
      // Fuel aft and a magazine forward cook off later.
      gas.charge(Math.max(0,gas.first-3),2.1e13*energy,2.9);
      gas.charge(Math.min(sim.s.bays-2,gas.first+4),1.9e13*energy,5.2);
      sim.fields.push((s,h)=>gas.apply(s,h));
      return gas;
    },
  },
  strike:{
    name:'Broken back',short:'Break',movable:true,
    line:'A slug hits the flank. The middle goes first, the ends lag behind on their own weight, and the hull folds until the far side rips.',
    hulls:[{design:'ship'}],source:[10,8,122],
    end:16,camera:{yaw:.34,pitch:.46,dist:1480,target:[0,0,-60]},
    pace:[[-1.6,1],[-.1,1],[.05,.4],[1.4,.45],[4,.8],[7,1]],
    glide(c,r){
      const e=(c.x-this.source[0])/270,g=Math.exp(-e*e),n=inward(this.source),v=78*g-14,turn=78*2*e*g/270;
      return {v:[-Math.sign(e)*4,n[1]*v+r.range(-3,3),n[2]*v+r.range(-3,3)],w:[r.range(-.03,.03),n[2]*turn,-n[1]*turn]};
    },
    build(sim,{energy}){
      const [X,Y,Z]=this.source,{s}=sim,in_=inward(this.source),push=1.75e11*energy,long=.8,list=[];
      let sum=0;
      for(let i=0;i<s.N;i++){
        const dx=s.rest[i*3]-X,dy=s.rest[i*3+1]-Y,dz=s.rest[i*3+2]-Z;
        const deep=dy*in_[1]+dz*in_[2],side2=dy*dy+dz*dz-deep*deep;
        const w=Math.exp(-(dx*dx)/(105*105)-side2/(120*120))*(1-smooth(deep,20,430))*sim.m[i];
        if(w>sim.m[i]*.01){list.push([i,w]);sum+=w;}
      }
      sim.fields.push(a=>{
        // The halves swing round and meet again. Contact costs, so not before.
        if(a.time>2.5&&!a.touch)a.touch=reachOf(s);
        if(a.time>long)return;
        const k=push/long/sum*1.5708*Math.sin(a.time/long*3.1416);
        for(const [i,w] of list){a.f[i*3+1]+=w*k*in_[1];a.f[i*3+2]+=w*k*in_[2];}
      });
      return null;
    },
  },
  twist:{
    name:'Runaway drive',short:'Twist',
    line:'The stern thrusters jam and wring the hull like a cloth. Slanting folds run along the waist before the welds let go.',
    hulls:[{design:'ship'}],source:[-330,0,0],
    end:18,camera:{yaw:-.55,pitch:.2,dist:1300,target:[-150,0,0]},
    pace:[[-1.2,1],[2,1],[3,.6],[7,.7],[10,1]],
    glide(c,r){
      const k=c.x<-300?.42:c.x<-120?.2:-.035;
      return {v:[(c.x<-300?-7:2)+r.range(-1,1),c.x>-300&&c.x<-120?r.range(-8,8):0,c.x>-300&&c.x<-120?r.range(-8,8):0],w:[k,r.range(-.01,.01),r.range(-.01,.01)]};
    },
    build(sim,{energy}){
      const {s}=sim,aft=[],fore=[];let a2=0,b2=0;
      for(let i=0;i<s.N;i++){
        const x=s.rest[i*3],r2=s.rest[i*3+1]**2+s.rest[i*3+2]**2,m=sim.m[i];
        if(x<-445){aft.push(i);a2+=m*r2;}else if(x>-150){fore.push(i);b2+=m*r2;}
      }
      const torque=2.6e12*energy;
      sim.fields.push(z=>{
        const k=torque*smooth(z.time,0,1.4)*(1-smooth(z.time,4.2,5.4));
        if(k<=0)return;
        for(const [list,I,g] of [[aft,a2,k],[fore,b2,-k]])for(const i of list){
          const j=i*3,m=sim.m[i]*g/I;
          z.f[j+1]-=m*z.x[j+2];z.f[j+2]+=m*z.x[j+1];
        }
      });
      return null;
    },
  },
  collision:{
    name:'Slow collision',short:'Ram',
    line:'A ship of four million tonnes drifts into a station. The bow crumples, plates fold up and the two grind together.',
    hulls:[
      {design:'ship',at:[-655,-14,24],yaw:0,v:[62,0,0]},
      {design:'spine',at:[118,0,-140],yaw:1.36,pitch:.05,v:[-48,0,0]},
    ],
    source:[20,0,0],end:17,camera:{yaw:.30,pitch:.78,dist:1300,target:[-120,0,-20]},
    pace:[[-1.2,1],[.2,1],[.8,.5],[4,.62],[8,1]],
    build(sim){
      sim.glow=.42;
      sim.touch=reachOf(sim.s,2);
      return null;
    },
  },
  well:{
    name:'Gravity well',short:'Well',movable:true,
    line:'A black hole latches onto the hull. Plates curl inward and bulkheads shear. Gas vents as the well fades.',
    hulls:[{design:'ship'}],source:[-86,35,110],
    end:9,camera:{yaw:.42,pitch:.32,dist:1360,target:[-40,0,0]},
    pace:[[-1.2,1],[-.12,.85],[.18,.32],[1.35,.38],[2.5,.58],[4,1]],
    glide(c,r){
      const x=this.source[0]-c.x,y=this.source[1]-c.y,z=this.source[2]-c.z;
      const d=Math.hypot(x,y,z),k=Math.exp(-d*d/(190*190)),v=k*56/(d+30);
      return {v:[x*v,y*v,z*v],w:[r.range(-.16,.16)*k,.19*k,-x*v*.004]};
    },
    makeWell(s,energy){return new Well(s,this.source,energy);},
    build(sim,{energy}){
      const well=sim.well=this.makeWell(sim.s,energy);
      sim.glow=.83;
      sim.fields.push((s,h)=>well.apply(s,h));
      return null;
    },
  },
  salvo:{
    name:'Broadside salvo',short:'Salvo',
    line:'Three heavy rounds walk the flank from bow to stern, 1.8 seconds apart. Each one finds steel the last has already strained.',
    // hits: every blow in order. at: on the skin, time: when it lands, push:
    // newton seconds, burst: joules behind the plating.
    hulls:[{design:'ship'}],source:[40,6,130],
    hits:[{at:[400,-2,95],time:0,push:4.4e10,burst:.6e13},{at:[40,6,130],time:1.8,push:9e10,burst:1.5e13},{at:[-320,2,112],time:3.6,push:7e10,burst:1.2e13}],
    end:13,camera:{yaw:.38,pitch:.24,dist:1360,target:[-20,0,0],fill:.8},
    pace:[[-1.2,1],[-.1,1],[.04,.25],[.9,.5],[1.72,.6],[1.84,.25],[2.7,.5],[3.52,.6],[3.64,.25],[4.6,.5],[7,1]],
    glide(c,r,{at}){
      const e=(c.x-at[0])/210,g=Math.exp(-e*e),n=inward(at),v=30*g*(c.z>30?1.25:c.z<-30?.8:1);
      return {v:[Math.sign(e)*5*g,n[1]*v+(c.y>20?9:-3)*g+r.range(-4,4)*g,n[2]*v+r.range(-4,4)*g],
        w:[r.range(-.05,.05)*g,n[2]*.16*e*g,r.range(-.03,.03)*g]};
    },
    build(sim,{energy}){
      const [first,...rest]=this.hits,inside=({at})=>[at[0],at[1]*.5,at[2]*.45];
      // The round goes through the plating and bursts in the bay behind it.
      const gas=new Gas(sim,{at:inside(first),energy:first.burst*energy});
      for(const h of rest)gas.charge(gas.nearest(inside(h)),h.burst*energy,h.time,inside(h));
      for(const h of this.hits)round(sim,h,energy);
      sim.fields.push((s,h)=>gas.apply(s,h));
      return gas;
    },
  },
};
export function place(def,s,energy,x,v){
  def.hulls.forEach((h,b)=>{
    if(!h.at)return;
    const f=turn(h.yaw??0,h.pitch??0),k=Math.sqrt(energy);
    for(let i=0;i<s.N;i++)if(s.body[i]===b){
      const p=f(s.rest[i*3],s.rest[i*3+1],s.rest[i*3+2]);
      for(let m=0;m<3;m++){x[i*3+m]=p[m]+h.at[m];if(v)v[i*3+m]=h.v[m]*k;}
    }
  });
}
export {KIND,random};
