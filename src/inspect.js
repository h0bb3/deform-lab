import {Raycaster,Vector2,Vector3,Triangle,Sphere,BufferGeometry,BufferAttribute,LineLoop,RawShaderMaterial,Scene,GLSL3} from 'three';
import {KIND} from './structure.js';
import {clamp} from './util.js';
import {cuts} from './shaders.js';

const pairs=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]];
export const kindNames=['Outer hull','Deck','Keel web','Bulkhead','End cap'];

const _ray=new Raycaster(),_ndc=new Vector2(),_hit=new Vector3(),_bary=new Vector3();
const _v0=new Vector3(),_v1=new Vector3(),_v2=new Vector3(),_v3=new Vector3();
const _core=new Sphere();

function dist3(x,a,b){
  const dx=x[a*3]-x[b*3],dy=x[a*3+1]-x[b*3+1],dz=x[a*3+2]-x[b*3+2];
  return Math.sqrt(dx*dx+dy*dy+dz*dz);
}

// Sim.split appends nodes monotonically, so the first tear event with
// ev.other >= nodeId is the exact tick when nodeId was created.
export function splitTime(events,nodeId){
  if(!events?.length)return Infinity;
  let lo=0,hi=events.length;
  while(lo<hi){
    const m=(lo+hi)>>1;
    if(events[m].other<nodeId)lo=m+1;else hi=m;
  }
  return lo<events.length?events[lo].time:Infinity;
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

// Raycast against the currently deformed plate quads of a view, honoring
// both bay visibility (matching Model.show) and GPU Cutaway clipping.
export function pickPlate(view,camera,ndcX,ndcY,cut=[0,0,0,0],near=6,shellOnly=false){
  const {s,run,skin}=view,x=run.x,q=run.q,rest=s.rest,rq=s.quads,Q=s.Q;
  _ray.setFromCamera(_ndc.set(ndcX,ndcY),camera);
  const ray=_ray.ray,orig=ray.origin,minD2=near*near;
  const cutOn=cut[0]*cut[0]+cut[1]*cut[1]+cut[2]*cut[2]>.5;
  const radius=run.well?.cut(run.t)??0;
  const see=new Uint8Array(s.bays);
  if(cutOn)see.fill(1);
  else if(skin?.bays){
    for(let b=0;b<s.bays;b++)if(skin.bays[b])for(let k=b-1;k<=b+1;k++)if(k>=0&&k<s.bays)see[k]=1;
  }
  const clipped=(i,ia,ib,ic,va,vb,vc)=>{
    if(!cutOn&&!radius)return false;
    Triangle.getBarycoord(_hit,va,vb,vc,_bary);
    if(!Number.isFinite(_bary.x))return false;
    const ra=rq[i*4+ia]*3,rb=rq[i*4+ib]*3,rc=rq[i*4+ic]*3;
    const rx=_bary.x*rest[ra]+_bary.y*rest[rb]+_bary.z*rest[rc];
    const ry=_bary.x*rest[ra+1]+_bary.y*rest[rb+1]+_bary.z*rest[rc+1];
    const rz=_bary.x*rest[ra+2]+_bary.y*rest[rb+2]+_bary.z*rest[rc+2];
    return rx*cut[0]+ry*cut[1]+rz*cut[2]>cut[3]||radius>0&&run.well.contains(rx,ry,rz,radius);
  };
  let best=null,bestD2=Infinity;
  if(run.well){
    _core.center.fromArray(run.well.source);
    _core.radius=run.well.core(run.t,cut);
    if(_core.radius>.1&&ray.intersectSphere(_core,_hit))bestD2=_hit.distanceToSquared(orig);
  }
  for(let i=0;i<Q;i++){
    const kind=s.kind[i];
    if(kind!==KIND.shell&&kind!==KIND.cap&&(shellOnly||!see[s.bay[i]]))continue;
    const o=i*4,n0=q[o]*3,n1=q[o+1]*3,n2=q[o+2]*3,n3=q[o+3]*3;
    _v0.set(x[n0],x[n0+1],x[n0+2]);_v1.set(x[n1],x[n1+1],x[n1+2]);
    _v2.set(x[n2],x[n2+1],x[n2+2]);_v3.set(x[n3],x[n3+1],x[n3+2]);
    if(ray.intersectTriangle(_v0,_v1,_v2,false,_hit)){
      const d2=_hit.distanceToSquared(orig);
      if(d2>=minD2&&d2<bestD2&&!clipped(i,0,1,2,_v0,_v1,_v2)){bestD2=d2;best=i;}
    }
    if(ray.intersectTriangle(_v0,_v2,_v3,false,_hit)){
      const d2=_hit.distanceToSquared(orig);
      if(d2>=minD2&&d2<bestD2&&!clipped(i,0,2,3,_v0,_v2,_v3)){bestD2=d2;best=i;}
    }
  }
  return best;
}

// Pure read-only per-plate inspection snapshot at the view's displayed moment.
export function inspectPlate(view,plate,metresLen=1200){
  if(!view||plate==null||plate<0||plate>=view.s.Q)return null;
  const {s,def,run,tech}=view,x=run.x,q=run.q,sim=run.sim??null,hasSim=Boolean(sim);
  const t=run.t??0,kind=s.kind[plate],kindLabel=kindNames[kind]??'Plate';
  const hulls=s.hulls??[{design:s.design??'ship',firstQuad:0,firstBay:0,bays:s.bays}];
  let hull=hulls[0];
  for(let h=hulls.length-1;h>=0;h--)if(plate>=(hulls[h].firstQuad??0)){hull=hulls[h];break;}
  const bodyLabel=hulls.length>1?(hull.design==='spine'?'Station':'Ship'):null;
  const bay=s.bay[plate]-(hull.firstBay??0)+1;
  const zone=`${bodyLabel?bodyLabel+' · ':''}${kindLabel} · Bay ${bay}`;

  // Current deformed centroid and scaled distance from impact/blast/source origin.
  const o=plate*4,n0=q[o],n1=q[o+1],n2=q[o+2],n3=q[o+3];
  const cx=(x[n0*3]+x[n1*3]+x[n2*3]+x[n3*3])*.25;
  const cy=(x[n0*3+1]+x[n1*3+1]+x[n2*3+1]+x[n3*3+1])*.25;
  const cz=(x[n0*3+2]+x[n1*3+2]+x[n2*3+2]+x[n3*3+2])*.25;
  const hitAt=def.hulls.length>1&&(run.sim?.hitAt??run.hitAt);
  const hitTime=run.sim?.firstHit??run.contact??Infinity;
  // After a salvo, the round that landed closest on the whole hull.
  const from=h=>Math.hypot(...[0,1,2].map(m=>s.centre[plate*3+m]-h.at[m]));
  const near=def.hits?.reduce((a,b)=>from(b)<from(a)?b:a).at;
  const origin=near??(hitAt&&t>=hitTime?hitAt:def.source);
  const distance=Math.hypot(cx-origin[0],cy-origin[1],cz-origin[2])*(metresLen/1200);
  const distLabel=run.well?'From well':def.short==='Blast'?'From blast':def.short==='Twist'?'From source':'From impact';

  // Per-bar strain, yield check, and immutable initial tear limit (tear0).
  // When in tension, report strain and tear limit from the same governing bar
  // (highest stretch / tearLimit ratio) so an untorn diagonal never reads above an edge limit.
  const tearArr=sim?(sim.tear0??sim.tear):null;
  let strain=0,absStrain=0,stretch=0,compress=0,tearLimit=null,yieldLimit=null,tearRatio=0;
  let minEdgeLimit=null,govTensStrain=0,govTensLimit=null;
  const activeStrain=t>0&&(hasSim||run.bent);
  for(let j=0;j<6;j++){
    const b=plate*6+j,ia=pairs[j][0],ib=pairs[j][1];
    const l0=hasSim?sim.L0[b]:dist3(s.rest,s.quads[o+ia],s.quads[o+ib]);
    if(l0<1e-6)continue;
    let tl=null;
    if(hasSim){
      const yl=sim.y0[b];
      if(yieldLimit===null||yl<yieldLimit)yieldLimit=yl;
      tl=Math.max(1e-6,tearArr[b]-1);
      if(j<4&&(minEdgeLimit===null||tl<minEdgeLimit))minEdgeLimit=tl;
    }
    if(!activeStrain)continue;
    const l=dist3(x,q[o+ia],q[o+ib]),e=l/l0-1,ae=Math.abs(e);
    if(ae>absStrain){absStrain=ae;strain=e;}
    if(e>stretch)stretch=e;
    if(-e>compress)compress=-e;
    if(hasSim&&e>0){
      const r=e/tl;
      if(r>tearRatio){tearRatio=r;govTensStrain=e;govTensLimit=tl;}
    }
  }
  if(hasSim){
    if(govTensLimit!==null&&tearRatio>=.25){
      strain=govTensStrain;tearLimit=govTensLimit;
    }else if(compress>stretch){
      strain=-compress;tearLimit=minEdgeLimit??.2;
    }else{
      strain=stretch;tearLimit=minEdgeLimit??.2;
    }
  }

  // Yielded state from exact first-yield timestamp recorded in Sim.solve (identical across live, rewind, and Baked).
  const yielded=hasSim&&t>0&&(
    sim.yieldAt
      ?sim.yieldAt[plate]>=0&&sim.yieldAt[plate]<=t+1e-6
      :(yieldLimit!==null&&absStrain>yieldLimit)
  );

  // Torn / detached seam state at displayed time t using exact ancestor walk for Sim.
  let joinedSeams=0,tornSeams=0,openSeams=0;
  const endSplit=(u,v)=>{
    if(u===v||t<=0)return false;
    if(!hasSim)return dist3(x,u,v)>.05;
    return nodeAtTime(sim,u,t)!==nodeAtTime(sim,v,t);
  };
  for(let e=0;e<4;e++){
    const m=o+e,k=s.next[m];
    if(k<0)continue;
    joinedSeams++;
    const a=q[m],b=q[k*4+s.nextA[m]],c=q[o+((e+1)&3)],d=q[k*4+s.nextB[m]];
    const sA=endSplit(a,b),sB=endSplit(c,d);
    if(sA||sB)tornSeams++;
    if(sA&&sB)openSeams++;
  }

  let heat=0;
  if(t>0&&run.heat){
    heat=clamp(Math.max(run.heat[n0],run.heat[n1],run.heat[n2],run.heat[n3]),0,1);
  }

  let status='Intact',statusKey='intact',note=null;
  if(hasSim){
    if(joinedSeams>0&&openSeams===joinedSeams){status='Detached';statusKey='detached';tearRatio=1;}
    else if(tornSeams>0){status='Torn';statusKey='torn';tearRatio=1;}
    else if(yielded){status='Yielded';statusKey='yielded';}
    tearRatio=clamp(tearRatio,0,1);
  }else if(run.bent){
    if(t>0&&tornSeams>0){status='Section seam';statusKey='bent';}
    else if(absStrain>.003){status='Bent';statusKey='bent';}
    note='Bent pre-cut sections — switch to Live plates or Baked for yield and fracture.';
  }else{
    if(t>0&&tornSeams>0){status='Section seam';statusKey='intact';}
    note='Rigid pre-cut blocks — switch to Live plates or Baked for strain and fracture.';
  }

  const consumed=run.well&&run.well.outer[plate]<run.well.cut(t);
  if(consumed){
    status='Consumed';statusKey='detached';note='The whole plate has fallen into the well. Rewind to inspect it.';
  }
  return {
    index:plate,id:plate+1,total:s.Q,tech,kind,kindLabel,bodyLabel,bay,zone,hasSim,bent:Boolean(run.bent),
    strain,stretch,compress,tearLimit,tearRatio,yieldLimit,yielded,
    tornSeams,openSeams,joinedSeams,heat,distance,distLabel,status,statusKey,note,consumed,
    section:run.chunkOf?run.chunkOf[plate]+1:null,
  };
}

// Lightweight 3D quad contour loop around the selected plate's 4 corners,
// lifted slightly toward the camera so it clears armour slabs and clipped cleanly by Cutaway.
const SUB=4,VERTS=SUB*4;
const outlineVert=`precision highp float;
uniform mat4 viewMatrix,projectionMatrix;
in vec3 position,rest;
out vec3 vRest;
void main(){
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`;
const outlineFrag=`precision highp float;
${cuts}
uniform vec3 uColor;
in vec3 vRest;
out vec4 o;
void main(){
  if(clipped(vRest))discard;
  o=vec4(uColor,1.);
}`;

export class PlateOutline{
  constructor(uCut,uWell){
    this.pos=new Float32Array(VERTS*3);
    this.rest=new Float32Array(VERTS*3);
    const g=this.geometry=new BufferGeometry();
    g.setAttribute('position',new BufferAttribute(this.pos,3));
    g.setAttribute('rest',new BufferAttribute(this.rest,3));
    this.uColor={value:new Vector3(.45,.94,1.)};
    this.material=new RawShaderMaterial({
      glslVersion:GLSL3,vertexShader:outlineVert,fragmentShader:outlineFrag,
      uniforms:{uCut,uWell,uColor:this.uColor},depthTest:true,depthWrite:false,
    });
    this.line=new LineLoop(g,this.material);
    this.line.frustumCulled=false;
    this.scene=new Scene();
    this.scene.add(this.line);
    this.visible=false;
  }
  update(view,plate,camPos,stressView=false){
    const {s,run}=view;
    if(plate==null||plate<0||plate>=s.Q){this.visible=false;return;}
    const x=run.x,q=run.q,rest=s.rest,rq=s.quads,o=plate*4;
    const w=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],r=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]];
    let cx=0,cy=0,cz=0;
    for(let k=0;k<4;k++){
      const wi=q[o+k]*3,ri=rq[o+k]*3;
      w[k][0]=x[wi];w[k][1]=x[wi+1];w[k][2]=x[wi+2];
      r[k][0]=rest[ri];r[k][1]=rest[ri+1];r[k][2]=rest[ri+2];
      cx+=w[k][0]*.25;cy+=w[k][1]*.25;cz+=w[k][2]*.25;
    }
    const ux=w[2][0]-w[0][0],uy=w[2][1]-w[0][1],uz=w[2][2]-w[0][2];
    const vx=w[3][0]-w[1][0],vy=w[3][1]-w[1][1],vz=w[3][2]-w[1][2];
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
    const nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
    if((camPos.x-cx)*nx+(camPos.y-cy)*ny+(camPos.z-cz)*nz<0){nx=-nx;ny=-ny;nz=-nz;}
    const lift=s.kind[plate]===KIND.shell||s.kind[plate]===KIND.cap?2.2:1.1;
    let idx=0;
    for(let e=0;e<4;e++){
      const a=w[e],b=w[(e+1)&3],ra=r[e],rb=r[(e+1)&3];
      for(let k=0;k<SUB;k++){
        const f=k/SUB,g=1-f;
        this.pos[idx]=a[0]*g+b[0]*f+nx*lift;
        this.pos[idx+1]=a[1]*g+b[1]*f+ny*lift;
        this.pos[idx+2]=a[2]*g+b[2]*f+nz*lift;
        this.rest[idx]=ra[0]*g+rb[0]*f;
        this.rest[idx+1]=ra[1]*g+rb[1]*f;
        this.rest[idx+2]=ra[2]*g+rb[2]*f;
        idx+=3;
      }
    }
    this.geometry.attributes.position.needsUpdate=true;
    this.geometry.attributes.rest.needsUpdate=true;
    if(stressView)this.uColor.value.set(1.,1.,1.);
    else this.uColor.value.set(.48,.96,1.);
    this.visible=true;
  }
  hide(){this.visible=false;}
  dispose(){this.geometry.dispose();this.material.dispose();}
}
