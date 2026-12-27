// From node positions to what the graphics card needs. Every node is a bone
// with a full affine map, averaged from its plates. A plate is drawn by
// blending the maps of its four corners, so any detail bolted to it bends,
// shears and stretches along, and triangles never span a tear.
const wide=1024;

export class Skin{
  constructor(s,cap){
    this.s=s;this.cap=cap;
    this.nodeRows=Math.ceil(cap*4/wide);
    this.nodes=new Float32Array(this.nodeRows*wide*4);
    this.cellRows=Math.ceil(s.Q*3/wide);
    this.cells=new Float32Array(this.cellRows*wide*4);
    this.D=new Float64Array(cap*9);this.n=new Float32Array(cap);
    this.es=new Float32Array(cap);this.ex=new Float32Array(cap);
    this.inv=new Float64Array(s.Q*9);this.len=new Float64Array(s.Q*2);
    this.amp=new Float32Array(s.Q*8);this.opened=[];this.wasOpen=new Uint8Array(s.Q*4);this.bays=new Uint8Array(s.bays);
    const x=s.rest,q=s.quads;
    for(let i=0;i<s.Q;i++){
      const [a,b,c,d]=[0,1,2,3].map(j=>q[i*4+j]*3),u=[],v=[],n=[0,1,2].map(m=>s.normal[i*3+m]);
      for(let m=0;m<3;m++){u[m]=(x[b+m]+x[c+m]-x[a+m]-x[d+m])/2;v[m]=(x[d+m]+x[c+m]-x[a+m]-x[b+m])/2;}
      const cr=(p,r)=>[p[1]*r[2]-p[2]*r[1],p[2]*r[0]-p[0]*r[2],p[0]*r[1]-p[1]*r[0]];
      const vn=cr(v,n),nu=cr(n,u),uv=cr(u,v),det=u[0]*vn[0]+u[1]*vn[1]+u[2]*vn[2]||1;
      for(let m=0;m<3;m++){this.inv[i*9+m]=vn[m]/det;this.inv[i*9+3+m]=nu[m]/det;this.inv[i*9+6+m]=uv[m]/det;}
      this.len[i*2]=Math.hypot(...u);this.len[i*2+1]=Math.hypot(...v);
    }
  }
  reset(){this.wasOpen.fill(0);this.bays.fill(0);this.opened.length=0;}
  // x: positions, q: the four nodes of every plate, origin: node before tears
  pose({x,q,N,origin,heat,scorch,well,t}){
    const {s,D,n,es,ex,inv,len,nodes}=this,rest=s.rest,Q=s.Q;
    const cut=well?.cut(t)??0;
    D.fill(0,0,N*9);n.fill(0,0,N);es.fill(0,0,N);ex.fill(0,0,N);
    for(let i=0;i<Q;i++){
      if(cut&&well.outer[i]<cut)continue;
      const o=i*4,na=q[o],nb=q[o+1],nc=q[o+2],nd=q[o+3],a=na*3,b=nb*3,c=nc*3,d=nd*3,k=i*9;
      const ux=(x[b]+x[c]-x[a]-x[d])*.5,uy=(x[b+1]+x[c+1]-x[a+1]-x[d+1])*.5,uz=(x[b+2]+x[c+2]-x[a+2]-x[d+2])*.5;
      const vx=(x[d]+x[c]-x[a]-x[b])*.5,vy=(x[d+1]+x[c+1]-x[a+1]-x[b+1])*.5,vz=(x[d+2]+x[c+2]-x[a+2]-x[b+2])*.5;
      let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      const l=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)+1e-9);nx*=l;ny*=l;nz*=l;
      const p0=inv[k],p1=inv[k+1],p2=inv[k+2],r0=inv[k+3],r1=inv[k+4],r2=inv[k+5],t0=inv[k+6],t1=inv[k+7],t2=inv[k+8];
      const m0=ux*p0+vx*r0+nx*t0,m1=ux*p1+vx*r1+nx*t1,m2=ux*p2+vx*r2+nx*t2;
      const m3=uy*p0+vy*r0+ny*t0,m4=uy*p1+vy*r1+ny*t1,m5=uy*p2+vy*r2+ny*t2;
      const m6=uz*p0+vz*r0+nz*t0,m7=uz*p1+vz*r1+nz*t1,m8=uz*p2+vz*r2+nz*t2;
      const su=Math.sqrt(ux*ux+uy*uy+uz*uz)/len[i*2]-1,sv=Math.sqrt(vx*vx+vy*vy+vz*vz)/len[i*2+1]-1;
      for(let j=0;j<4;j++){
        const m=q[o+j],w=m*9;
        D[w]+=m0;D[w+1]+=m1;D[w+2]+=m2;D[w+3]+=m3;D[w+4]+=m4;D[w+5]+=m5;D[w+6]+=m6;D[w+7]+=m7;D[w+8]+=m8;
        n[m]++;es[m]+=su;ex[m]+=sv;
      }
    }
    for(let i=0;i<N;i++){
      const k=1/(n[i]||1),w=i*9,o=origin[i]*3,j=i*3,g=i*16;
      const X=rest[o],Y=rest[o+1],Z=rest[o+2];
      for(let r=0;r<3;r++){
        const A=D[w+r*3]*k,B=D[w+r*3+1]*k,C=D[w+r*3+2]*k;
        nodes[g+r*4]=A;nodes[g+r*4+1]=B;nodes[g+r*4+2]=C;nodes[g+r*4+3]=x[j+r]-A*X-B*Y-C*Z;
      }
      nodes[g+12]=es[i]*k;nodes[g+13]=ex[i]*k;nodes[g+14]=heat?heat[i]:0;nodes[g+15]=scorch?scorch[o/3]:0;
    }
    this.rims(x,q,well,cut);
  }
  // How far each plate's rim has parted from its neighbour, at both ends.
  rims(x,q,well,cut){
    const {s,amp,cells,wasOpen}=this,Q=s.Q,next=s.next,A=s.nextA,B=s.nextB;
    this.bays.fill(0);
    // The mouth can expose a bay before its first open seam.
    if(cut)for(let b=0;b<s.bays;b++)if(well.bayReach[b]<cut)this.bays[b]=1;
    for(let i=0;i<Q;i++){
      const g=i*12,o=i*4;
      if(cut&&well.outer[i]<cut){cells[g]=-1;continue;}
      cells[g]=q[o];cells[g+1]=q[o+1];cells[g+2]=q[o+2];cells[g+3]=q[o+3];
      for(let e=0;e<4;e++){
        const m=o+e,k=next[m];
        let u=0,v=0;
        if(k>=0&&!(cut&&well.outer[k]<cut)){
          const a=q[m],b=q[k*4+A[m]],c=q[o+((e+1)&3)],d=q[k*4+B[m]];
          if(a!==b)u=gap(x,a*3,b*3);
          if(c!==d)v=gap(x,c*3,d*3);
          if(u>0||v>0)this.bays[s.bay[i]]=1;
          if(u>.3&&v>.3&&!wasOpen[m]){wasOpen[m]=1;this.opened.push(m);}
        }
        cells[g+4+e*2]=amp[i*8+e*2]=u;cells[g+5+e*2]=amp[i*8+e*2+1]=v;
      }
    }
  }
}
function gap(x,a,b){
  const d=Math.sqrt((x[a]-x[b])**2+(x[a+1]-x[b+1])**2+(x[a+2]-x[b+2])**2)/11;
  return d>1?1:d;
}
export {wide};
