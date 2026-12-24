import * as T from 'three';
import {KIND} from './structure.js';
import {random} from './util.js';

// Everything drawn on the hull: skin, lining, ribs, decks, torn rims and
// fittings. Each vertex belongs to one plate and carries its place on it.
export const MAT={hull:0,lining:1,rim:2,deck:3,truss:4,fitting:5,engine:6,machine:7,glass:8};
const thick=3.2;

export function buildMesh(s,{skin,plate},{detail=1}={}){
  const pos=[],nor=[],cell=[],st=[],uv=[],mat=[];
  // Triangles by when they can be seen. The inside of a bay is only drawn once
  // that bay is open, and the shadow does without rims, lining and small parts.
  const outside=[],shade=[],inside=Array.from({length:s.bays},()=>[]),shadeIn=Array.from({length:s.bays},()=>[]);
  let index=outside,dark=null;
  const x=s.rest,q=s.quads;
  let count=0;
  const C=(i,j,m)=>x[q[i*4+j]*3+m];
  const bil=(i,a,b,m)=>(C(i,0,m)*(1-a)+C(i,1,m)*a)*(1-b)+(C(i,3,m)*(1-a)+C(i,2,m)*a)*b;
  const add=(i,p,n,a,b,type,edge,ao,rnd)=>{
    pos.push(p[0],p[1],p[2]);
    nor.push(Math.round(n[0]*127),Math.round(n[1]*127),Math.round(n[2]*127),0);
    cell.push(i);st.push(Math.round(Math.min(1,Math.max(0,a))*65535),Math.round(Math.min(1,Math.max(0,b))*65535));
    if(Math.abs(n[0])>.7)uv.push(p[2],p[1]);
    else if(Math.abs(n[1])>Math.abs(n[2]))uv.push(p[0],p[2]);
    else uv.push(p[0],p[1]);
    mat.push(type,edge,Math.round(ao*255),Math.round(rnd*255));
    return count++;
  };
  const tri=(a,b,c,flip)=>{const l=flip?[a,c,b]:[a,b,c];index.push(...l);dark?.push(...l);};
  // Grid over a plate, at height h over it.
  const sheet=(i,seg,h,type,ao,flip,n)=>{
    const first=count,N=flip?n.map(e=>-e):n;
    for(let b=0;b<=seg;b++)for(let a=0;a<=seg;a++){
      const u=a/seg,v=b/seg;
      add(i,[0,1,2].map(m=>bil(i,u,v,m)+n[m]*h),N,u,v,type,255,ao,s.tint[i]);
    }
    for(let b=0;b<seg;b++)for(let a=0;a<seg;a++){
      const o=first+b*(seg+1)+a;
      tri(o,o+1,o+seg+2,flip);tri(o,o+seg+2,o+seg+1,flip);
    }
  };
  const walls=(i,seg,top,bottom,n)=>{
    for(let e=0;e<4;e++){
      const first=count;
      const at=t=>e===0?[t,0]:e===1?[1,t]:e===2?[1-t,1]:[0,1-t];
      const mid=at(.5),out=[0,1,2].map(m=>bil(i,mid[0],mid[1],m)-s.centre[i*3+m]);
      const l=Math.hypot(...out)||1;for(let m=0;m<3;m++)out[m]/=l;
      for(let k=0;k<=seg;k++){
        const [u,v]=at(k/seg);
        for(const h of [top,bottom])
          add(i,[0,1,2].map(m=>bil(i,u,v,m)+n[m]*h),out,u,v,MAT.rim,e,1,s.tint[i]);
      }
      for(let k=0;k<seg;k++){const o=first+k*2;tri(o,o+1,o+3);tri(o,o+3,o+2);}
    }
  };
  // A box standing on a plate. a,b: place on it. w,l: size in metres.
  const box=(i,n,a,b,w,l,h,{type=MAT.fitting,base=0,ao=.55,rnd=.5,taper=0,turn=0}={})=>{
    const U=[0,1,2].map(m=>C(i,1,m)-C(i,0,m)),V=[0,1,2].map(m=>C(i,3,m)-C(i,0,m));
    const lu=Math.hypot(...U)||1,lv=Math.hypot(...V)||1;
    const keep=dark;if(h<4&&Math.min(w,l)<9)dark=null;
    const at=[0,1,2].map(m=>bil(i,a,b,m));
    // Lined up with the ship, whatever the plate's own edges do.
    let e=U.map(k=>k/lu);
    if(Math.abs(n[0])<.8){
      const c=[0,-n[2],n[1]],q=Math.hypot(...c),sg=c[1]*U[1]+c[2]*U[2]<0?-1:1;
      if(Math.abs(U[0])<lu*.5)e=c.map(k=>k/q*sg);
    }
    // Square to the plate normal.
    let g=[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]];
    const sign=(g[0]*V[0]+g[1]*V[1]+g[2]*V[2])<0?-1:1;g=g.map(k=>k*sign);
    if(turn){const c=Math.cos(turn),z=Math.sin(turn),e2=e.map((k,m)=>k*c+g[m]*z);g=g.map((k,m)=>k*c-e[m]*z);e=e2;}
    const P=(sx,sy,z)=>{
      const f=z>0?1-taper:1,p=[0,1,2].map(m=>at[m]+e[m]*sx*w*.5*f+g[m]*sy*l*.5*f+n[m]*(base+(z>0?h:-1)));
      return [p,a+sx*w*.5/lu,b+sy*l*.5/lv];
    };
    const face=(list,N,aos)=>{
      const o=count;
      list.forEach((v,k)=>add(i,v[0],N,v[1],v[2],type,255,aos[k],rnd));
      const c=[0,1,2].map(m=>list[1][0][m]-list[0][0][m]),d=[0,1,2].map(m=>list[2][0][m]-list[0][0][m]);
      const f=(c[1]*d[2]-c[2]*d[1])*N[0]+(c[2]*d[0]-c[0]*d[2])*N[1]+(c[0]*d[1]-c[1]*d[0])*N[2]<0;
      tri(o,o+1,o+2,f);tri(o,o+2,o+3,f);
    };
    const t=1;
    face([P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1)],n,[t,t,t,t]);
    for(const [k,sg] of [[0,1],[0,-1],[1,1],[1,-1]]){
      const N=(k?g:e).map(v=>v*sg);
      const c=k?[[-1,sg],[1,sg]]:[[sg,-1],[sg,1]];
      face([P(...c[0],0),P(...c[1],0),P(...c[1],1),P(...c[0],1)],N,[ao,ao,t,t]);
    }
    dark=keep;
  };
  // Engine bell: open cone with a hot throat.
  const bell=(i,n,a,b,r0,r1,h)=>{
    const at=[0,1,2].map(m=>bil(i,a,b,m)),k=18;
    const e=Math.abs(n[1])<.9?[0,1,0]:[1,0,0];
    const u=[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],l=Math.hypot(...u);for(let m=0;m<3;m++)u[m]/=l;
    const v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];
    for(const inside of [0,1])for(let j=0;j<2;j++){
      const first=count,rows=[[r0,0],[r0+(r1-r0)*.62,h*.4],[r1,h]].slice(j,j+2);
      for(const [r,z] of rows)for(let c=0;c<=k;c++){
        const f=c/k*6.2832,N=[0,1,2].map(m=>(u[m]*Math.cos(f)+v[m]*Math.sin(f))*(inside?-1:1)),rr=r-inside*1.2;
        add(i,[0,1,2].map(m=>at[m]+(u[m]*Math.cos(f)+v[m]*Math.sin(f))*rr+n[m]*z),N,a,b,inside?MAT.engine:MAT.fitting,255,inside?1-z/h:.8,.3);
      }
      for(let c=0;c<k;c++){const o=first+c;tri(o,o+1,o+k+2,inside);tri(o,o+k+2,o+k+1,inside);}
    }
  };
  const dome=(i,n,a,b,r)=>{
    const at=[0,1,2].map(m=>bil(i,a,b,m)),e=Math.abs(n[1])<.9?[0,1,0]:[1,0,0];
    const u=[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],l=Math.hypot(...u);for(let m=0;m<3;m++)u[m]/=l;
    const v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],first=count,k=12,rows=4;
    for(let j=0;j<=rows;j++)for(let c=0;c<=k;c++){
      const f=c/k*6.2832,g=j/rows*1.5708;
      const N=[0,1,2].map(m=>(u[m]*Math.cos(f)+v[m]*Math.sin(f))*Math.cos(g)+n[m]*Math.sin(g));
      add(i,[0,1,2].map(m=>at[m]+N[m]*r),N,a,b,MAT.fitting,255,.5+.5*j/rows,.8);
    }
    for(let j=0;j<rows;j++)for(let c=0;c<k;c++){const o=first+j*(k+1)+c;tri(o,o+1,o+k+2);tri(o,o+k+2,o+k+1);}
  };
  for(let i=0;i<s.Q;i++){
    const kind=s.kind[i],n=[0,1,2].map(m=>s.normal[i*3+m]);
    const body=s.hulls?.findLast(h=>i>=h.firstQuad)??s;
    const out_=()=>{index=outside;dark=shade;},in_=cast=>{index=inside[s.bay[i]];dark=cast?shadeIn[s.bay[i]]:null;};
    if(kind===KIND.shell||kind===KIND.cap){
      // Point the normal out of the hull.
      const [cx,cy,cz]=[0,1,2].map(m=>s.centre[i*3+m]);
      const u=cx/body.length+.5,f=body.profile(Math.min(1,Math.max(0,u)));
      const out=kind===KIND.cap?Math.sign(cx)*n[0]:(cy-f.y)*n[1]+cz*n[2];
      const flip=out<0;
      const N=flip?n.map(e=>-e):n;
      out_();sheetOn(i,skin,0,MAT.hull,1,flip,N,n);in_(false);
      sheetOn(i,Math.max(2,skin>>1),-thick,MAT.lining,.75,!flip,N,n,true);
      walls(i,skin,0,-thick,N);
      const r=random('fit'+body.design+Math.round(cx/9)+'/'+Math.round(cy/9)+'/'+Math.round(Math.abs(cz)/9));
      const mirror=cz<0,A=a=>mirror?1-a:a;
      if(kind===KIND.shell){
        // Frames and stringers inside the skin, seen where it opens.
        box(i,N.map(e=>-e),.5,.04,edgeLength(i,0)*.98,1.6,5.5,{type:MAT.lining,base:thick,ao:.6,rnd:.2});
        box(i,N.map(e=>-e),.04,.5,1.3,edgeLength(i,3)*.98,3.4,{type:MAT.lining,base:thick,ao:.6,rnd:.3});
        if(skin>3)box(i,N.map(e=>-e),.54,.5,1,edgeLength(i,3)*.98,2.4,{type:MAT.lining,base:thick,ao:.6,rnd:.4});
        out_();fittings(i,N,u,f,cy,cz,r,A,body);
      }else if(cx<0&&body.design==='ship'){
        out_();
        const near=[[0,0,27],[-52,18,17],[52,18,17],[-52,-22,17],[52,-22,17]];
        for(const [z,y,rad] of near)if(owns(i,z,y+f.y)){
          bell(i,N,...locate(i,z,y+f.y),rad*.5,rad,rad*1.5);
          box(i,N,...locate(i,z,y+f.y),rad*1.5,rad*1.5,5,{rnd:.2,turn:.78});
        }
      }else for(let k=(out_(),0);k<3*detail;k++)box(i,N,r(),r(),r.range(3,12),r.range(3,12),r.range(1,7),{rnd:r()});
    }else{
      const type=kind===KIND.deck?MAT.deck:MAT.truss,r=random('in'+i);
      in_(true);sheet(i,plate,.9,type,.8,false,n);in_(false);sheet(i,plate,-.9,type,.55,true,n);
      walls(i,plate,.9,-.9,n);
      if(kind===KIND.deck){
        const up=n[1]>0?n:n.map(e=>-e);
        for(let k=0;k<(detail>.7?3:1);k++){
          const tall=r()<.25;
          box(i,up,r.range(.15,.85),r.range(.15,.85),r.range(2.5,8),r.range(2.5,8),tall?r.range(9,19):r.range(1.5,6),{type:MAT.machine,base:.9,rnd:r()});
        }
        // Beams under the floor.
        box(i,up.map(e=>-e),.5,.5,edgeLength(i,0)*.98,1.4,3,{type:MAT.truss,base:.9,rnd:.5});
      }else if(kind===KIND.web||kind===KIND.bulkhead){
        box(i,n,.5,.5,1.6,edgeLength(i,3),2.2,{type:MAT.truss,base:.9,rnd:.5});
        box(i,n.map(e=>-e),.5,.5,edgeLength(i,0),1.6,2.2,{type:MAT.truss,base:.9,rnd:.5});
      }
    }
  }
  function sheetOn(i,seg,h,type,ao,flip,N,n,inside){
    const first=count;
    const V=inside?N.map(e=>-e):N;
    for(let b=0;b<=seg;b++)for(let a=0;a<=seg;a++)
      add(i,[0,1,2].map(m=>bil(i,a/seg,b/seg,m)+N[m]*h),V,a/seg,b/seg,type,255,ao,s.tint[i]);
    for(let b=0;b<seg;b++)for(let a=0;a<seg;a++){
      const o=first+b*(seg+1)+a;
      const keep=dark;if(seg%2===0)dark=null;
      tri(o,o+1,o+seg+2,flip);tri(o,o+seg+2,o+seg+1,flip);dark=keep;
      // Every other point is enough for a shadow.
      if(dark&&seg%2===0&&a%2===0&&b%2===0){
        const w=seg+1,l=[[o,o+2,o+2*w+2],[o,o+2*w+2,o+2*w]];
        for(const [p,q,r] of l)dark.push(...(flip?[p,r,q]:[p,q,r]));
      }
    }
  }
  function edgeLength(i,e){return Math.hypot(...[0,1,2].map(m=>C(i,e,m)-C(i,(e+1)%4,m)));}
  function owns(i,z,y){
    const zs=[0,1,2,3].map(j=>C(i,j,2)),ys=[0,1,2,3].map(j=>C(i,j,1));
    return z>=Math.min(...zs)&&z<Math.max(...zs)&&y>=Math.min(...ys)&&y<Math.max(...ys);
  }
  function locate(i,z,y){
    let best=[.5,.5],d=1e9;
    for(let a=0;a<=8;a++)for(let b=0;b<=8;b++){
      const e=(bil(i,a/8,b/8,2)-z)**2+(bil(i,a/8,b/8,1)-y)**2;if(e<d){d=e;best=[a/8,b/8];}
    }
    return best;
  }
  function mirror(z){return z<0;}
  function fittings(i,N,u,f,cy,cz,r,A,body){
    const w=edgeLength(i,0),l=edgeLength(i,3);
    const top=N[1]>.8,belly=N[1]<-.8,side=Math.abs(N[2])>.7,neck=body.design==='ship'?f.w<82&&u<.85:f.w<70;
    const long=l/body.length,band=side&&Math.abs(cy-f.y)<14,ridge=(top||belly)&&Math.abs(cz)<w*1.1;
    const boxes=(n,wide,deep,tall)=>{for(let k=0;k<n;k++){
      const W=r.range(1.5,wide),L=r.range(1.5,deep),H=r.range(.8,tall);
      box(i,N,A(r.range(.08,.92)),r.range(.08,.92),W,L,H,{rnd:r(),taper:r()<.25?.2:0});
    }};
    // Long low armour slabs, laid in even courses: calm fields that show
    // every bend.
    if(!neck&&!band){
      if(r()<.86)box(i,N,A(.5),.5,w*.93,l*r.pick([.95,.95,.62]),r.range(.7,1.7),{type:MAT.hull,ao:.7,rnd:r(),taper:.02});
      if(r()<.2*detail)boxes(2+r()*3,5,8,2.2);
      if(r()<.12*detail)box(i,N,A(r.range(.3,.7)),.5,w*.3,l*.7,r.range(2,3.4),{type:MAT.hull,ao:.6,rnd:r(),taper:.12});
    }
    // Machinery lies open in the waists and along the flank trench.
    if(neck){boxes((5+r()*6)*detail,6,8,5);if(r()<.4)box(i,N,A(.5),.5,w*.6,l*.8,r.range(3,6),{rnd:r(),taper:.1});}
    if(band){boxes((4+r()*4)*detail,5,6,2.6);}
    if((neck||band)&&detail>.5)for(let k=0;k<3;k++)box(i,N,A(r.range(.1,.9)),.5,r.range(.6,1.5),l*1.01,r.range(1,2.4),{rnd:r()});
    if((neck||ridge)&&r()<.06)box(i,N,A(r()),r(),.6,.6,r.range(10,26),{rnd:.9});
    if(body.design==='ship'){
      // Superstructure: a lit town along the spine gives a sense of size.
      if(top&&Math.abs(cz)<w*1.1&&u>.3&&u<.665){
        const rise=Math.max(0,1-Math.abs(u-.56)/.11),z=Math.max(rise*rise*46,7*r.range(.6,1.3));
        const a=A(.36),W=w*.8*(1-.15*rise);
        box(i,N,a,.5,W,l*.9,z*.55+3,{type:MAT.hull,rnd:r(),taper:.05,ao:.5});
        box(i,N,a-(mirror(cz)?-.05:.05),.5,W*.68,l*.74,z*.45+2,{base:z*.55+3,type:MAT.hull,rnd:r(),taper:.08,ao:.5});
        if(rise>.55){
          box(i,N,a,.5,W*.72,l*.4,5,{base:z+5,type:MAT.glass,rnd:.5});
          box(i,N,a,.5,W*.8,l*.5,2.4,{base:z+10,rnd:.4});
          box(i,N,a,.4,.9,.9,34*rise,{base:z+12,rnd:.9});
        }
        boxes(4*detail,3,4,2);
      }
      for(const g of [.27,.32,.62,.67])if((top||belly)&&Math.abs(u-g)<long*.5&&Math.abs(cz)>w*1.6&&Math.abs(cz)<w*2.7){
        box(i,N,.5,.5,17,16,3,{rnd:.3,taper:.1});box(i,N,.5,.5,13,14,6.5,{base:3,rnd:.6,taper:.28});
        for(const o of [-.12,.12])box(i,N,.5+o,1.05,1.5,30,1.7,{base:5,rnd:.1});
      }
    }else if(!neck&&r()<.1)dome(i,N,A(.5),.5,r.range(5,8));
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));
  g.setAttribute('normal',new T.BufferAttribute(new Int8Array(nor),4,true));
  g.setAttribute('cell',new T.BufferAttribute(new Float32Array(cell),1));
  g.setAttribute('st',new T.BufferAttribute(new Uint16Array(st),2,true));
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2));
  g.setAttribute('mat',new T.BufferAttribute(new Uint8Array(mat),4));
  const wire=(geo,first,bays)=>{
    let n=first.length;const range=[[0,n]];
    for(const b of bays){range.push([n,b.length]);n+=b.length;}
    const all=new Uint32Array(n);let o=0;for(const l of [first,...bays]){all.set(l,o);o+=l.length;}
    geo.setIndex(new T.BufferAttribute(all,1));geo.boundingSphere=new T.Sphere(new T.Vector3(),1e6);geo.userData.range=range;
  };
  wire(g,outside,inside);
  const d=new T.BufferGeometry();
  for(const k of ['position','normal','cell','st','uv','mat'])d.setAttribute(k,g.attributes[k]);
  wire(d,shade,shadeIn);
  return {hull:g,shade:d};
}
