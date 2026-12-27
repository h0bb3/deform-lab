import {random,clamp,smooth} from './util.js';
import {KIND} from './structure.js';

// Live deformation. A lattice of plates solved with one XPBD pass in each
// of many small steps. Every bar stretches elastically, then flows, then
// tears. A tear splits a node in two, so mass and momentum are untouched.
// Bare steel carries sound at 5000 m/s. Most of a ship is dead weight hung on
// the frame, which slows the built-up hull down and leaves it weaker.
export const sound=2400;       // m/s
export const step=1/240;       // s
const pairs=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]];
const maxFan=16;

export class Sim{
  constructor(s,{strength=1,ductility=1,seed='steel',capacity=3}={}){
    this.s=s;this.r=random(seed);this.time=0;this.sweep=0;
    this.strength=strength;this.ductility=ductility;
    const {N,Q}=s,cap=this.cap=N*capacity|0;
    this.N=N;this.Q=Q;
    this.x=new Float64Array(cap*3);this.p=new Float64Array(cap*3);this.v=new Float64Array(cap*3);
    this.f=new Float64Array(cap*3);this.w=new Float64Array(cap);this.m=new Float64Array(cap);
    this.x.set(s.rest);this.origin=new Int32Array(cap);this.body=new Uint8Array(cap);
    this.heat=new Float32Array(cap);this.parent=new Int32Array(cap).fill(-1);
    for(let i=0;i<N;i++){this.m[i]=s.mass[i];this.w[i]=1/s.mass[i];this.origin[i]=i;this.body[i]=s.body[i];}
    this.q=Int32Array.from(s.quads);
    this.fan=new Int32Array(cap*maxFan);this.fans=new Uint8Array(cap);
    for(let i=0;i<Q*4;i++){const n=this.q[i];this.fan[n*maxFan+this.fans[n]++]=i;}
    // Bars: four edges and two diagonals for each plate.
    const B=this.B=Q*6;
    this.a=new Int32Array(B);this.b=new Int32Array(B);
    this.L=new Float64Array(B);this.L0=new Float64Array(B);
    this.y=new Float64Array(B);this.y0=new Float64Array(B);this.tear=new Float64Array(B);this.soft=new Float64Array(B);
    this.yieldAt=new Float32Array(Q).fill(-1);
    const x=s.rest,hh=step*step;
    const dist=(a,b)=>Math.hypot(x[a*3]-x[b*3],x[a*3+1]-x[b*3+1],x[a*3+2]-x[b*3+2]);
    for(let i=0;i<Q;i++){
      const kind=s.kind[i];
      // Welds at the bulkheads are a little weaker than the plates between.
      const grain=(.72+.56*this.r())*(kind===KIND.bulkhead?.62:kind===KIND.deck?.7:kind===KIND.web?1.1:1);
      for(let j=0;j<6;j++){
        const n=i*6+j,a=this.q[i*4+pairs[j][0]],b=this.q[i*4+pairs[j][1]],l=dist(a,b);
        this.a[n]=a;this.b[n]=b;this.L[n]=this.L0[n]=l;
        const k=l<1e-6?0:(this.m[a]+this.m[b])*.5*sound*sound/(l*l)*.45;
        this.soft[n]=l<1e-6?0:1/(k*hh);
        this.y[n]=this.y0[n]=.0028*strength*grain;
        this.tear[n]=1+(j<4?.2:.34)*ductility*(.7+.6*this.r());
      }
    }
    this.tear0=Float64Array.from(this.tear);
    // Bending: a bar over each seam, from the far edge of one plate to the next.
    const bends=[],seen=new Set();
    for(let i=0;i<Q;i++)for(let e=0;e<4;e++){
      const m=i*4+e,o=s.next[m];
      if(o<=i||s.kind[o]!==s.kind[i])continue;
      const a0=(e+3)%4,a1=(e+2)%4;
      const cA=s.nextA[m],cB=s.nextB[m];
      const step1=(cA-cB+4)%4;
      const b0=(cA+step1)%4,b1=(cB-step1+8)%4;
      for(const [c,d] of [[a0,b0],[a1,b1]]){
        const a=this.q[i*4+c],b=this.q[o*4+d],key=Math.min(a,b)*1e6+Math.max(a,b);
        if(!seen.has(key)){seen.add(key);bends.push([i,c,o,d,m]);}
      }
    }
    const D=this.D=bends.length;
    this.ba=new Int32Array(D);this.bb=new Int32Array(D);this.bL=new Float64Array(D);this.bL0=new Float64Array(D);
    this.by=new Float64Array(D);this.bs=new Float64Array(D);this.bend=bends;
    this.near=Array.from({length:Q},()=>[]);
    bends.forEach(([i,c,o,d],n)=>{
      const a=this.q[i*4+c],b=this.q[o*4+d],l=dist(a,b);
      this.ba[n]=a;this.bb[n]=b;this.bL[n]=this.bL0[n]=l;
      this.by[n]=.0035*strength;
      this.bs[n]=1/((this.m[a]+this.m[b])*.5*sound*sound/(l*l)*.4*hh);
      this.near[i].push(n);this.near[o].push(n);
    });
    this.glow=.5;         // how hot a tear comes out
    this.torn=[];this.events=[];this.tears=0;
    this.fields=[];       // forces, called once for each step
    this.touch=null;      // contact radius, when bodies can meet
    this.contactAt=0;
    this.hits=0;
  }
  // Move a whole hull into place before the clock starts.
  place(body,fn){
    for(let i=0;i<this.N;i++)if(this.body[i]===body)fn(this.x,this.v,i*3);
  }
  advance(steps){
    for(let i=0;i<steps;i++){
      if(this.touch&&this.contactAt++%4===0)this.findPairs(4);
      this.tick();
    }
  }
  // Retire a complete plate without renumbering the tape. Remove its corners
  // from the fans too, so a later split cannot weld a vanished plate back on.
  consume(i){
    this.a.fill(-1,i*6,i*6+6);
    for(const k of this.near[i])this.ba[k]=-1;
    for(let o=i*4;o<i*4+4;o++){
      const n=this.q[o],start=n*maxFan,end=start+this.fans[n];
      for(let j=start;j<end;j++)if(this.fan[j]===o){
        this.fan[j]=this.fan[end-1];this.fans[n]--;break;
      }
      if(this.fans[n]){
        this.m[n]-=this.s.quadMass[i]/4;this.w[n]=1/this.m[n];
      }else{
        this.m[n]=this.w[n]=0;
        this.v.fill(0,n*3,n*3+3);
      }
    }
  }
  tick(){
    const {x,p,v,f,w,N}=this,h=step;
    f.fill(0,0,N*3);
    for(const field of this.fields)field(this,h);
    for(let i=0,j=0;i<N;i++,j+=3){
      const k=w[i]*h;
      p[j]=x[j];p[j+1]=x[j+1];p[j+2]=x[j+2];
      x[j]+=(v[j]+=f[j]*k)*h;x[j+1]+=(v[j+1]+=f[j+1]*k)*h;x[j+2]+=(v[j+2]+=f[j+2]*k)*h;
    }
    this.solve();
    if(this.touch&&this.pairs)this.collide();
    const inv=1/h;
    for(let j=0,n=N*3;j<n;j++)v[j]=(x[j]-p[j])*inv;
    this.time+=h;
    if(this.torn.length)this.rip();
  }
  solve(){
    const {x,p,w,a,b,L,L0,y,y0,tear,soft,B}=this;
    // Damping takes the ringing out of the bars but not the motion of a piece.
    const damp=.5;
    const back=this.sweep++&1;
    for(let n=0;n<B;n++){
      const i=back?B-1-n:n;
      if(L0[i]<1e-6||a[i]<0)continue;
      const m=a[i],o=b[i],j=m*3,k=o*3;
      const dx=x[k]-x[j],dy=x[k+1]-x[j+1],dz=x[k+2]-x[j+2];
      const l=Math.sqrt(dx*dx+dy*dy+dz*dz)+1e-9;
      let r=L[i],C=l-r,lim=r*y[i];
      if(C>lim){
        r+=C-lim;
        const e=r/L0[i]-1;
        // Work hardening first, then a neck forms and the bar gives way.
        y[i]=y0[i]*(e<.05?1+e*9:Math.max(.4,1.45-(e-.05)*5));
        L[i]=r;C=lim;
        const qid=i/6|0;if(this.yieldAt[qid]<0)this.yieldAt[qid]=this.time+step;
        if(r>L0[i]*tear[i])this.torn.push(i);
      }else if(C<-lim){
        const e=1-r/L0[i];
        // A plate carries little once it has buckled, until it is packed solid.
        if(e<.72){r+=C+lim;L[i]=r;y[i]=y0[i]*(e<.45?Math.max(.38,1-e*4):.38+(e-.45)*9);const qid=i/6|0;if(this.yieldAt[qid]<0)this.yieldAt[qid]=this.time+step;}
        C=-lim;
      }
      const wa=w[m],wb=w[o],al=soft[i];
      const slip=((x[k]-p[k]-x[j]+p[j])*dx+(x[k+1]-p[k+1]-x[j+1]+p[j+1])*dy+(x[k+2]-p[k+2]-x[j+2]+p[j+2])*dz)/l;
      const s=(C+damp*slip*.5)/(l*((1+damp*.5)*(wa+wb)+al));
      const sa=s*wa,sb=s*wb;
      x[j]+=dx*sa;x[j+1]+=dy*sa;x[j+2]+=dz*sa;
      x[k]-=dx*sb;x[k+1]-=dy*sb;x[k+2]-=dz*sb;
    }
    const {ba,bb,bL,bL0,by,bs,D}=this;
    for(let i=0;i<D;i++){
      const m=ba[i];if(m<0)continue;
      const o=bb[i],j=m*3,k=o*3;
      const dx=x[k]-x[j],dy=x[k+1]-x[j+1],dz=x[k+2]-x[j+2];
      const l=Math.sqrt(dx*dx+dy*dy+dz*dz)+1e-9;
      let r=bL[i],C=l-r;const lim=bL0[i]*by[i];
      if(C>lim){bL[i]=r+C-lim;C=lim;}
      else if(C<-lim){if(r>bL0[i]*.3)bL[i]=r+C+lim;C=-lim;}
      const s=C/(l*(w[m]+w[o]+bs[i])),sa=s*w[m],sb=s*w[o];
      x[j]+=dx*sa;x[j+1]+=dy*sa;x[j+2]+=dz*sa;
      x[k]-=dx*sb;x[k+1]-=dy*sb;x[k+2]-=dz*sb;
    }
  }
  centroid(i,out){
    const {q,x}=this;
    for(let m=0;m<3;m++)out[m]=(x[q[i*4]*3+m]+x[q[i*4+1]*3+m]+x[q[i*4+2]*3+m]+x[q[i*4+3]*3+m])/4;
    return out;
  }
  rip(){
    const list=this.torn,budget=Math.max(6,this.Q>>7);
    let done=0;
    for(const i of list){
      if(done>=budget)break;
      if(this.split(i))done++;
    }
    list.length=0;
  }
  // Rims of a plate that are already free.
  loose(i){
    const {s,q}=this;let n=0;
    for(let e=0;e<4;e++){
      const m=i*4+e,o=s.next[m];
      if(o<0||q[m]!==q[o*4+s.nextA[m]]&&q[i*4+((e+1)&3)]!==q[o*4+s.nextB[m]])n++;
    }
    return n;
  }
  split(bar){
    // Steel comes off in strips and slabs, not in confetti: a plate that is
    // free on two sides just stretches on.
    const own=bar/6|0;
    if(this.loose(own)>1&&this.r()<.93){this.tear[bar]*=1.35;return false;}
    const {a,b,x,fan,fans}=this;
    const ends=[a[bar],b[bar]],dir=[0,1,2].map(m=>x[b[bar]*3+m]-x[a[bar]*3+m]);
    let best=null;
    for(const n of ends){
      if(this.N+3>=this.cap)return false;
      const count=fans[n];
      if(count<2)continue;
      const c=[0,0,0],front=[],rear=[];
      for(let j=0;j<count;j++){
        const at=fan[n*maxFan+j];
        this.centroid(at>>2,c);
        const side=(c[0]-x[n*3])*dir[0]+(c[1]-x[n*3+1])*dir[1]+(c[2]-x[n*3+2])*dir[2];
        (side>0?front:rear).push(at);
      }
      if(!front.length||!rear.length)continue;
      // A crack runs on from its own tip: a node with few plates left goes first.
      const score=count+this.r()*1.5;
      if(!best||score<best.score)best={n,front,rear,score};
    }
    if(!best)return false;
    const {n,front,rear}=best;
    const groups=[...this.islands(n,rear),...this.islands(n,front)];
    fans[n]=0;
    const dirty=new Set();
    groups.forEach((g,index)=>{
      const id=index?this.N++:n;if(!index)this.heat[n]=Math.max(this.heat[n],this.glow);
      if(index){
        for(let m=0;m<3;m++){x[id*3+m]=x[n*3+m];this.v[id*3+m]=this.v[n*3+m];this.p[id*3+m]=this.p[n*3+m];}
        this.origin[id]=this.origin[n];this.parent[id]=n;this.body[id]=this.body[n];
      }
      if(index)this.heat[id]=Math.max(this.heat[n],this.glow);
      let mass=0;fans[id]=0;
      for(const at of g){
        fan[id*maxFan+fans[id]++]=at;this.q[at]=id;mass+=this.s.quadMass[at>>2]/4;dirty.add(at>>2);
      }
      this.m[id]=mass;this.w[id]=1/mass;
    });
    for(const i of dirty){
      for(let j=0;j<6;j++){a[i*6+j]=this.q[i*4+pairs[j][0]];b[i*6+j]=this.q[i*4+pairs[j][1]];}
    }
    for(const i of dirty)for(const k of this.near[i]){
      if(this.ba[k]<0)continue;
      const [m,c,o,d,e]=this.bend[k];
      const A=this.q[m*4+(e&3)]===this.q[o*4+this.s.nextA[e]],Z=this.q[m*4+((e&3)+1)%4]===this.q[o*4+this.s.nextB[e]];
      if(A&&Z){this.ba[k]=this.q[m*4+c];this.bb[k]=this.q[o*4+d];}
      else this.ba[k]=-1;
    }
    this.tears++;
    this.events.push({type:'tear',time:this.time,node:n,other:this.N-1,quad:bar/6|0,dir});
    return true;
  }
  // Plates that only meet in a point are not joined.
  islands(n,list){
    const out=[],left=new Set(list);
    while(left.size){
      const [first]=left;left.delete(first);
      const g=[first];
      for(let i=0;i<g.length;i++)for(const o of left)if(this.share(g[i]>>2,o>>2,n)){left.delete(o);g.push(o);}
      out.push(g);
    }
    return out;
  }
  share(i,o,n){
    for(let c=0;c<4;c++){
      const m=this.q[i*4+c];
      if(m!==n)for(let d=0;d<4;d++)if(this.q[o*4+d]===m)return true;
    }
    return false;
  }
  findPairs(steps){
    const {x,v,N}=this,R=this.touch,size=R*1.6;
    const cells=this.cells??=new Map();cells.clear();
    const key=(a,b,c)=>((a+512)*1024+(b+512))*1024+(c+512);
    const list=this.pairs??=[];list.length=0;
    const rest=this.s.rest;
    let fast=0;
    for(let i=0;i<N*3;i++)if(Math.abs(v[i])>fast)fast=Math.abs(v[i]);
    const reach=R+Math.min(R*.6,fast*step*steps*2),rr=reach*reach;
    for(let i=0;i<N;i++){
      const a=Math.floor(x[i*3]/size),b=Math.floor(x[i*3+1]/size),c=Math.floor(x[i*3+2]/size);
      for(let da=-1;da<=1;da++)for(let db=-1;db<=1;db++)for(let dc=-1;dc<=1;dc++){
        const others=cells.get(key(a+da,b+db,c+dc));
        if(!others)continue;
        for(const o of others){
          const dx=x[i*3]-x[o*3],dy=x[i*3+1]-x[o*3+1],dz=x[i*3+2]-x[o*3+2];
          if(dx*dx+dy*dy+dz*dz>rr)continue;
          if(this.body[i]===this.body[o]){
            const m=this.origin[i]*3,n=this.origin[o]*3;
            const ex=rest[m]-rest[n],ey=rest[m+1]-rest[n+1],ez=rest[m+2]-rest[n+2];
            if(ex*ex+ey*ey+ez*ez<R*R*4.8)continue;
          }
          list.push(i,o);
        }
      }
      const k=key(a,b,c),home=cells.get(k);
      if(home)home.push(i);else cells.set(k,[i]);
    }
  }
  collide(){
    const {x,p,w,pairs:list,heat}=this,R=this.touch,grip=.35;
    for(let n=0;n<list.length;n+=2){
      const i=list[n],o=list[n+1],j=i*3,k=o*3;
      const dx=x[k]-x[j],dy=x[k+1]-x[j+1],dz=x[k+2]-x[j+2],l2=dx*dx+dy*dy+dz*dz;
      if(l2>=R*R||l2<1e-6)continue;
      const l=Math.sqrt(l2),ws=w[i]+w[o],nx=dx/l,ny=dy/l,nz=dz/l;
      // Never push harder than the plates can take in one step.
      const s=Math.min(R-l,.35)/ws;
      x[j]-=nx*s*w[i];x[j+1]-=ny*s*w[i];x[j+2]-=nz*s*w[i];
      x[k]+=nx*s*w[o];x[k+1]+=ny*s*w[o];x[k+2]+=nz*s*w[o];
      // Friction: torn steel grips and is dragged along.
      let tx=x[k]-p[k]-x[j]+p[j],ty=x[k+1]-p[k+1]-x[j+1]+p[j+1],tz=x[k+2]-p[k+2]-x[j+2]+p[j+2];
      const nn=tx*nx+ty*ny+tz*nz;tx-=nx*nn;ty-=ny*nn;tz-=nz*nn;
      const g=grip/ws;
      x[j]+=tx*g*w[i];x[j+1]+=ty*g*w[i];x[j+2]+=tz*g*w[i];
      x[k]-=tx*g*w[o];x[k+1]-=ty*g*w[o];x[k+2]-=tz*g*w[o];
      if(this.body[i]!==this.body[o]){
        this.hits++;
        const rub=Math.hypot(tx,ty,tz)/step;
        if(rub>25){heat[i]=Math.min(1,heat[i]+rub*2e-5);heat[o]=Math.min(1,heat[o]+rub*2e-5);}
        if(this.firstHit===undefined){this.firstHit=this.time;this.hitAt=[(x[j]+x[k])/2,(x[j+1]+x[k+1])/2,(x[j+2]+x[k+2])/2];}
      }
    }
  }
  momentum(){
    const {m,v,x,N}=this,P=[0,0,0],A=[0,0,0];
    let mass=0;
    for(let i=0;i<N;i++){
      const j=i*3,k=m[i];mass+=k;
      for(let c=0;c<3;c++)P[c]+=k*v[j+c];
      A[0]+=k*(x[j+1]*v[j+2]-x[j+2]*v[j+1]);A[1]+=k*(x[j+2]*v[j]-x[j]*v[j+2]);A[2]+=k*(x[j]*v[j+1]-x[j+1]*v[j]);
    }
    return {P,A,mass};
  }
}
export {clamp,smooth};
