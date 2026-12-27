import {smooth} from './util.js';

// A finite pulse attached to the original strike point. Distances are in the
// 1200 m model. The cut is a growing sphere in the steel's rest coordinates:
// a piece which has fallen in stays missing even when the wreck drifts away.
export class Well{
  constructor(s,source,energy){
    this.source=source;
    this.radius=148*energy**.2;
    // The wider cells on Low spread the peak load over more steel.
    this.pull=Math.sqrt(energy)*(s.N<2000?1.32:1);
    // A convex ball encloses a whole quad as soon as its last corner enters.
    // Keep these thresholds immutable for picking, rewinding and Baked.
    this.outer=new Float64Array(s.Q);
    this.bayReach=new Float64Array(s.bays).fill(Infinity);
    this.pending=[];
    const [X,Y,Z]=source;
    for(let i=0;i<s.Q;i++){
      let r=0,left=Infinity,right=-Infinity;
      for(let c=0;c<4;c++){
        const j=s.quads[i*4+c]*3;
        r=Math.max(r,Math.hypot(s.rest[j]-X,s.rest[j+1]-Y,s.rest[j+2]-Z));
        left=Math.min(left,s.rest[j]);right=Math.max(right,s.rest[j]);
      }
      const b=s.bay[i];
      this.bayReach[b]=Math.min(this.bayReach[b],Math.max(0,left-X,X-right));
      this.outer[i]=r;
      if(r<this.radius)this.pending.push(i);
    }
    this.pending.sort((a,b)=>this.outer[b]-this.outer[a]);
  }
  cut(t){return this.radius*smooth(t,.18,1.8);}
  core(t,cut){
    const [x,y,z]=this.source;
    if(cut&&x*cut[0]+y*cut[1]+z*cut[2]>cut[3])return 0;
    return this.radius*.39*smooth(t,0,.58)*(1-smooth(t,1.55,2.3));
  }
  contains(x,y,z,r){
    const [X,Y,Z]=this.source;
    return (x-X)**2+(y-Y)**2+(z-Z)**2<r*r;
  }

  // The field follows current positions, including new nodes born at a tear.
  // The steep shoulder stretches radial welds. A little angular drag winds
  // strips into the mouth, with a soft centre to avoid a singular force.
  apply(sim,h){
    const {x,v,m,f,N,time:t}=sim,[X,Y,Z]=this.source,R=this.radius;
    const r=this.cut(t+h);
    while(this.pending.length&&this.outer[this.pending.at(-1)]<r)sim.consume(this.pending.pop());
    const pulse=smooth(t,0,.28)*(1-smooth(t,.74,1.4));
    if(!pulse)return;
    for(let i=0;i<N;i++){
      const j=i*3,dx=x[j]-X,dy=x[j+1]-Y,dz=x[j+2]-Z;
      const d2=dx*dx+dy*dy+dz*dz;
      if(d2>4*R*R)continue;
      const u=Math.sqrt(d2)/R;
      const near=1-smooth(u,.50,.88),tail=1-smooth(u,.88,1.95);
      const a=(near*1270+tail*12)*this.pull/Math.sqrt(d2+24*24);
      const drag=near*(4+14*(1-smooth(u,.12,.6)))+2.6*tail;
      const spin=near*3.1*this.pull,k=m[i]*pulse;
      f[j]  +=k*(-dx*a-v[j]*drag+dz*spin);
      f[j+1]+=k*(-dy*a-v[j+1]*drag);
      f[j+2]+=k*(-dz*a-v[j+2]*drag-dx*spin);
    }
  }
}
