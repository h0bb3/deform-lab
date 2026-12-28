// Shared material measurements. These read the run without advancing or posing it.
const pairs=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]];

export function dist3(x,a,b){
  const dx=x[a*3]-x[b*3],dy=x[a*3+1]-x[b*3+1],dz=x[a*3+2]-x[b*3+2];
  return Math.sqrt(dx*dx+dy*dy+dz*dz);
}

// Sim.split appends nodes monotonically, so the first tear event with
// ev.other >= nodeId is the exact tick when nodeId was created.
function splitIndex(events,nodeId){
  let lo=0,hi=events.length;
  while(lo<hi){
    const m=(lo+hi)>>1;
    if(events[m].other<nodeId)lo=m+1;else hi=m;
  }
  return lo;
}
export function splitTime(events,nodeId){
  return events?.[splitIndex(events,nodeId)]?.time??Infinity;
}
export function splitBefore(events,nodeId,t){
  return splitTime(events,nodeId)<=t+1e-6;
}

// Walk a split node back through sim.parent to the ancestor that existed at time t.
export function nodeAtTime(sim,node,t){
  const baseN=sim.s.N,ev=sim.events,parent=sim.parent;
  let cur=node;
  while(cur>=baseN&&splitTime(ev,cur)>t+1e-6){
    const p=parent[cur];
    if(p<0)break;
    cur=p;
  }
  return cur;
}

// Index of the tear event that first parted two nodes, or Infinity. Children
// always have higher ids than their parent, so climbing from the higher id
// meets at the common ancestor, and the oldest node passed made the split.
function partedAt(sim,u,v,t){
  if(u===v)return Infinity;
  u=nodeAtTime(sim,u,t);v=nodeAtTime(sim,v,t);
  let first=Infinity;
  while(u!==v){
    if(u<v)[u,v]=[v,u];
    if(u<sim.s.N)return Infinity;
    first=Math.min(first,splitIndex(sim.events,u));
    u=sim.parent[u];
  }
  return first;
}

// A later split cannot tear a seam against a neighbour already swallowed.
// Check the cut at the event, so earlier breaks survive in the log.
export function seamParting({s,run},plate,e){
  const {q,sim,t,well}=run,o=plate*4,m=o+e,k=s.next[m];
  if(k<0)return Infinity;
  const at=Math.min(partedAt(sim,q[m],q[k*4+s.nextA[m]],t),
    partedAt(sim,q[o+((e+1)&3)],q[k*4+s.nextB[m]],t));
  if(well&&at!==Infinity&&Math.min(well.outer[plate],well.outer[k])<well.cut(sim.events[at].time))return Infinity;
  return at;
}

// A tear can part several plates, including neighbours of the event's quad.
export function firstParting(view,plate){
  let at=Infinity;
  for(let e=0;e<4;e++)at=Math.min(at,seamParting(view,plate,e));
  return at===Infinity?null:at;
}

// Signed strain along all six bars. The log reads only the maximum magnitude
// on every sample, so read the four corners once and allocate nothing.
const strain=(x,y,z,l0)=>l0<1e-6?0:Math.sqrt(x*x+y*y+z*z)/l0-1;
export function plateStrain({s,run},plate,magnitudeOnly=false){
  const {x,q,sim}=run,o=4*plate,k=6*plate;
  if(!(run.t>0&&(sim||run.bent)))return magnitudeOnly?0:describe(sim,k,[0,0,0,0,0,0]);
  const a=q[o]*3,b=q[o+1]*3,c=q[o+2]*3,d=q[o+3]*3;
  const ax=x[a],ay=x[a+1],az=x[a+2],bx=x[b],by=x[b+1],bz=x[b+2];
  const cx=x[c],cy=x[c+1],cz=x[c+2],dx=x[d],dy=x[d+1],dz=x[d+2];
  const L=sim?sim.L0:barLengths(s);
  const ab=strain(bx-ax,by-ay,bz-az,L[k]),bc=strain(cx-bx,cy-by,cz-bz,L[k+1]);
  const cd=strain(dx-cx,dy-cy,dz-cz,L[k+2]),da=strain(ax-dx,ay-dy,az-dz,L[k+3]);
  const ac=strain(cx-ax,cy-ay,cz-az,L[k+4]),bd=strain(dx-bx,dy-by,dz-bz,L[k+5]);
  if(magnitudeOnly)return Math.max(Math.abs(ab),Math.abs(bc),Math.abs(cd),Math.abs(da),Math.abs(ac),Math.abs(bd));
  return describe(sim,k,[ab,bc,cd,da,ac,bd]);
}

const restBars=new WeakMap();
function barLengths(s){
  if(restBars.has(s))return restBars.get(s);
  const l=new Float64Array(s.Q*6);
  for(let i=0;i<s.Q;i++)for(let j=0;j<6;j++){
    const [a,b]=pairs[j];l[i*6+j]=dist3(s.rest,s.quads[i*4+a],s.quads[i*4+b]);
  }
  restBars.set(s,l);return l;
}

// In tension the governing bar has the highest stretch / tearLimit ratio.
// Use it for both the card's signed strain and its immutable tear limit.
function describe(sim,k,bars){
  const tearArr=sim?(sim.tear0??sim.tear):null;
  let strain=0,absStrain=0,stretch=0,compress=0,tearLimit=null,yieldLimit=null,load=0;
  let minEdgeLimit=null,govTensStrain=0,govTensLimit=null;
  for(let j=0;j<6;j++){
    const b=k+j,e=bars[j],ae=Math.abs(e);
    if(sim&&sim.L0[b]<1e-6)continue;
    let tl=null;
    if(sim){
      const yl=sim.y0[b];
      if(yieldLimit===null||yl<yieldLimit)yieldLimit=yl;
      tl=Math.max(1e-6,tearArr[b]-1);
      if(j<4&&(minEdgeLimit===null||tl<minEdgeLimit))minEdgeLimit=tl;
    }
    if(ae>absStrain){absStrain=ae;strain=e;}
    if(e>stretch)stretch=e;
    if(-e>compress)compress=-e;
    if(sim&&e>0){
      const r=e/tl;
      if(r>load){load=r;govTensStrain=e;govTensLimit=tl;}
    }
  }
  if(sim){
    if(govTensLimit!==null&&load>=.25){
      strain=govTensStrain;tearLimit=govTensLimit;
    }else if(compress>stretch){
      strain=-compress;tearLimit=minEdgeLimit??.2;
    }else{
      strain=stretch;tearLimit=minEdgeLimit??.2;
    }
  }
  return {strain,absStrain,stretch,compress,tearLimit,yieldLimit,load};
}
