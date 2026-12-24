import {random,mix,smooth} from './util.js';

// The hull is a real frame of plates: an outer shell, decks, a keel web and
// bulkheads. Every plate is a quad between four nodes, so the same list
// carries the physics, the tears and the drawing.
//
// Lengths are metres and masses kilograms for a hull 1200 m long. Any other
// size is a replica: the same strains at the same speeds, only later.
export const KIND={shell:0,deck:1,web:2,bulkhead:3,cap:4};
export const reference=1200;
const areal=3600;
const share=[1,.62,.75,.8,1];

const ship={
  // Station along the hull 0..1: half width, half height, centre height.
  knots:[[0,92,64,0],[.125,104,72,0],[.14,72,50,0],[.215,68,48,0],[.235,118,54,0],[.4,128,64,2],
    [.62,120,60,2],[.7,104,52,0],[.715,80,40,-3],[.79,76,38,-3],[.81,98,40,-3],[.93,62,27,-5],[1,24,12,-8]],
  corner:1.6,taper:.16,
};
const spine={
  knots:[[0,84,84,0],[.09,84,84,0],[.1,62,62,0],[.3,62,62,0],[.31,92,92,0],[.42,92,92,0],[.43,64,64,0],
    [.57,64,64,0],[.58,92,92,0],[.69,92,92,0],[.7,62,62,0],[.9,62,62,0],[.91,84,84,0],[1,84,84,0]],
  corner:1.3,
};
export const designs={ship,spine};

export const tiers={
  high:{stations:72,wide:10,tall:6,every:6,decks:[2,4],skin:6,plate:3},
  medium:{stations:60,wide:8,tall:6,every:6,decks:[2,4],skin:5,plate:2},
  low:{stations:46,wide:6,tall:4,every:5,decks:[2],skin:3,plate:2},
};

function profile(design,u){
  const k=design.knots;
  let i=1;while(i<k.length-1&&u>k[i][0])i++;
  const a=k[i-1],b=k[i],t=(u-a[0])/(b[0]-a[0]);
  return {w:mix(a[1],b[1],t),h:mix(a[2],b[2],t),y:mix(a[3],b[3],t)};
}

export function buildHull({design='ship',tier='high',length=reference,seed='hull',stations}={}){
  const d=designs[design],q=tiers[tier],r=random(seed);
  const K=stations??q.stations,W=q.wide,H=design==='spine'?q.wide:q.tall;
  const decks=design==='spine'?[Math.floor(W/2)]:q.decks,web=W/2;
  // Stations sit on the profile's knots where they can, so steps stay sharp.
  const us=Array.from({length:K+1},(_,k)=>k/K);
  for(const [u] of d.knots){
    const k=Math.round(u*K);
    if(Math.abs(us[k]-u)<.6/K)us[k]=u;
  }
  const at=new Map(),rest=[],grid=[];
  const P=2*(W+H);
  const ring=p=>{
    p=(p%P+P)%P;
    if(p<W)return [p,0];
    if(p<W+H)return [W,p-W];
    if(p<2*W+H)return [2*W+H-p,H];
    return [0,P-p];
  };
  const jig=new Map();
  const node=(i,j,k)=>{
    const key=(k*64+j)*64+i;
    let n=at.get(key);
    if(n===undefined){
      const f=profile(d,us[k]);
      const a=2*i/W-1,b=2*j/H-1,sum=Math.abs(a)+Math.abs(b),cut=Math.min(1,d.corner/Math.max(sum,1e-6));
      const edge=k===0||k===K||q.every&&k%q.every===0;
      // Uneven plates: cracks wander instead of following a ruler.
      if(!jig.has(key))jig.set(key,edge?0:r.range(-.2,.2));
      const x=(us[k]-.5)*length+jig.get(key)*length/K;
      n=rest.length/3;
      rest.push(x,f.y+b*cut*f.h,a*cut*f.w*(1-(d.taper??0)*b));
      grid.push([i,j,k]);at.set(key,n);
    }
    return n;
  };
  const quads=[],kind=[],bay=[],tint=[];
  const bayOf=k=>Math.min(Math.floor(k/q.every),Math.ceil(K/q.every)-1);
  const add=(a,b,c,e,type,k)=>{quads.push(a,b,c,e);kind.push(type);bay.push(bayOf(k));tint.push(r());};
  // Sorted by station: neighbours in space are neighbours in memory.
  for(let k=0;k<=K;k++){
    if(k===0||k===K||k%q.every===0){
      const type=k===0||k===K?KIND.cap:KIND.bulkhead;
      for(let j=0;j<H;j++)for(let i=0;i<W;i++){
        const c=[node(i,j,k),node(i+1,j,k),node(i+1,j+1,k),node(i,j+1,k)];
        if(k===0)c.reverse();
        add(...c,type,k);
      }
    }
    if(k===K)break;
    for(let p=0;p<P;p++){
      const [i,j]=ring(p),[m,n]=ring(p+1);
      add(node(i,j,k),node(m,n,k),node(m,n,k+1),node(i,j,k+1),KIND.shell,k);
    }
    for(const j of decks)for(let i=0;i<W;i++)
      add(node(i,j,k),node(i+1,j,k),node(i+1,j,k+1),node(i,j,k+1),KIND.deck,k);
    for(let j=0;j<H;j++)
      add(node(web,j,k),node(web,j+1,k),node(web,j+1,k+1),node(web,j,k+1),KIND.web,k);
  }
  const bays=Math.ceil(K/q.every);
  return finish({rest,quads,kind,bay,tint,bays,perimeter:P,stations:K,length,design,every:q.every,us,
    profile:u=>profile(d,u)});
}

// Several hulls become one list. Each keeps its own place through `body`.
export function merge(hulls){
  const out={rest:[],quads:[],kind:[],bay:[],tint:[],body:[],hulls,bays:0};
  hulls.forEach((h,b)=>{
    const base=out.rest.length/3;
    for(const x of h.rest)out.rest.push(x);
    for(const n of h.quads)out.quads.push(n+base);
    for(const x of h.kind)out.kind.push(x);
    for(const x of h.bay)out.bay.push(x+out.bays);
    for(const x of h.tint)out.tint.push(x);
    for(let i=0;i<h.rest.length/3;i++)out.body.push(b);
    h.firstNode=base;h.firstBay=out.bays;h.firstQuad=out.quads.length/4-h.quads.length/4;
    out.bays+=h.bays;
  });
  return finish(out);
}

function finish(s){
  const Q=s.quads.length/4,N=s.rest.length/3;
  s.Q=Q;s.N=N;
  s.rest=Float64Array.from(s.rest);s.quads=Int32Array.from(s.quads);
  s.kind=Uint8Array.from(s.kind);s.bay=Int16Array.from(s.bay);
  s.body=s.body?Uint8Array.from(s.body):new Uint8Array(N);
  const x=s.rest,q=s.quads;
  // Outward side of the shell.
  s.normal=new Float64Array(Q*3);s.area=new Float64Array(Q);s.centre=new Float64Array(Q*3);
  s.mass=new Float64Array(N);s.quadMass=new Float64Array(Q);
  for(let i=0;i<Q;i++){
    const [a,b,c,d]=[0,1,2,3].map(j=>q[i*4+j]*3);
    const v=[0,1,2].map(m=>x[c+m]-x[a+m]),w=[0,1,2].map(m=>x[d+m]-x[b+m]);
    const n=[v[1]*w[2]-v[2]*w[1],v[2]*w[0]-v[0]*w[2],v[0]*w[1]-v[1]*w[0]].map(e=>e/2);
    const area=Math.hypot(...n)||1;
    s.area[i]=area;
    for(let m=0;m<3;m++){s.normal[i*3+m]=n[m]/area;s.centre[i*3+m]=(x[a+m]+x[b+m]+x[c+m]+x[d+m])/4;}
    s.quadMass[i]=area*areal*share[s.kind[i]];
    for(let j=0;j<4;j++)s.mass[q[i*4+j]]+=s.quadMass[i]/4;
  }
  // Across each edge, the plate that carries on: the same kind if there is one.
  const edges=new Map();
  for(let i=0;i<Q;i++)for(let e=0;e<4;e++){
    const a=q[i*4+e],b=q[i*4+(e+1)%4],key=Math.min(a,b)*1e6+Math.max(a,b);
    if(!edges.has(key))edges.set(key,[]);
    edges.get(key).push(i*4+e);
  }
  s.next=new Int32Array(Q*4).fill(-1);s.nextA=new Uint8Array(Q*4);s.nextB=new Uint8Array(Q*4);
  for(const list of edges.values())for(const m of list){
    const i=m>>2,skin=t=>t===KIND.shell||t===KIND.cap;
    let best=-1,score=-9;
    for(const o of list){
      if(o===m)continue;
      const j=o>>2;
      const turn=[0,1,2].reduce((t,c)=>t+s.normal[i*3+c]*s.normal[j*3+c],0);
      const v=(s.kind[i]===s.kind[j]?4:0)+(skin(s.kind[i])&&skin(s.kind[j])?3:0)+Math.abs(turn);
      if(v>score){score=v;best=o;}
    }
    if(best<0)continue;
    const j=best>>2,a=q[i*4+(m&3)];
    const first=[0,1,2,3].find(c=>q[j*4+c]===a),second=[0,1,2,3].find(c=>q[j*4+c]===q[i*4+((m&3)+1)%4]);
    s.next[m]=j;s.nextA[m]=first;s.nextB[m]=second;
  }
  return s;
}
export {smooth};
