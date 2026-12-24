import * as T from 'three';
import {random} from './util.js';
import {debrisVertex,debrisFragment,sparkVertex,sparkFragment,puffVertex,puffFragment} from './shaders.js';

// Sparks, plates and gas. In a vacuum they all fly straight and keep their
// spin, so each is a birth and a velocity, and the clock can run backwards.
export class Effects{
  constructor(shared,{sparks=5000,plates=1300,puffs=2600}={}){
    this.r=random('fx');
    const layer=(geo,attrs,n,vs,fs,opts)=>{
      const g=new T.InstancedBufferGeometry();g.index=geo.index;
      for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);
      const data={};
      for(const k in attrs){
        const b=new T.InstancedBufferAttribute(new Float32Array(n*attrs[k]),attrs[k]);
        b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);data[k]=b;
      }
      data.a.array.fill(1e9);g.instanceCount=n;
      const m=new T.Mesh(g,new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:vs,fragmentShader:fs,uniforms:shared,side:T.DoubleSide,...opts}));
      m.frustumCulled=false;
      return {m,data,n,at:0,low:Infinity,high:-1};
    };
    const quad=new T.PlaneGeometry(2,2);
    const plate=new T.BoxGeometry(2,.5,2,3,1,2);
    const add={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor};
    this.sparks=layer(quad,{a:4,b:4,c:2},sparks,sparkVertex,sparkFragment,add);
    this.plates=layer(plate,{a:4,b:4,c:4,d:4},plates,debrisVertex,debrisFragment,{});
    this.puffs=layer(quad,{a:4,b:4,c:4,d:2},puffs,puffVertex,puffFragment,
      {transparent:true,depthWrite:false,depthTest:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor});
    this.layers=[this.sparks,this.plates,this.puffs];
  }
  clear(){for(const l of this.layers){l.data.a.array.fill(1e9);l.at=0;for(const k in l.data){l.data[k].clearUpdateRanges();l.data[k].needsUpdate=true;}l.low=Infinity;l.high=-1;}this.r=random('fx');}
  put(l,values){
    const i=l.at++%l.n;
    for(const k in values){
      if(values[k].length!==l.data[k].itemSize)throw new Error(`effect ${k} has ${values[k].length} values`);
      l.data[k].array.set(values[k],i*l.data[k].itemSize);
    }
    l.low=Math.min(l.low,i);l.high=Math.max(l.high,i);
  }
  flush(){
    for(const l of this.layers)if(l.high>=0){
      for(const k in l.data){const b=l.data[k];b.clearUpdateRanges();b.addUpdateRange(l.low*b.itemSize,(l.high-l.low+1)*b.itemSize);b.needsUpdate=true;}
      l.low=Infinity;l.high=-1;
    }
  }
  spark(p,v,t,life,size,heat=1){this.put(this.sparks,{a:[...p,t],b:[...v,size],c:[life,heat]});}
  plate(p,v,t,size,cool=.25,heat=1){
    const r=this.r;
    this.put(this.plates,{a:[...p,t],b:[...v,cool],c:[r()-.5,r()-.5,r()-.5,(r()<.5?-1:1)*r.range(.15,2.6)],d:[size*r.range(.4,1.3),size*r.range(.1,.3),size*r.range(.3,1),r()]});void heat;
  }
  puff(p,v,t,life,size,grow,dense,kind){
    const r=this.r;
    this.put(this.puffs,{a:[...p,t],b:[...v,life],c:[size,grow,dense,kind],d:[r(),r.range(-.12,.12)]});
  }
  // A seam opens at p, moving with v. out: away from the hull. power: 0..1
  // how much gas is waiting behind it.
  tear(p,v,out,t,power,hot,burning){
    const r=this.r,j=k=>[r.range(-k,k),r.range(-k,k),r.range(-k,k)];
    const go=(speed,spread)=>{const q=j(spread);return [0,1,2].map(m=>v[m]+out[m]*speed+q[m]);};
    const n=1+Math.floor((power*4+r()*2)*hot);
    for(let i=0;i<n;i++)this.spark(p.map(e=>e+r.range(-5,5)),go(r.range(10,60+150*power),18+60*power),t+r()*.25,r.range(.8,3.6),r.range(.16,.5),hot*r.range(.5,1.1));
    if(r()<.2+.3*power)this.plate(p.map(e=>e+r.range(-4,4)),go(r.range(4,30+80*power),9+22*power),t,Math.pow(r(),2.2)*4.4+.7,r.range(.35,.9),hot*.8);
    if(power<=.04)return;
    // One jet: a train of small puffs down the same line.
    if(r()<.42){
      const dir=go(r.range(70,140+190*power),12),k=5+Math.floor(power*6+r()*3),dense=r.range(.25,.55)*Math.min(1,.45+power);
      for(let i=0;i<k;i++){
        const d=i*r.range(.03,.055),q=j(7);
        this.puff(p.map((e,m)=>e+v[m]*d),dir.map((e,m)=>e*(1-i*.06)+q[m]),t+d,r.range(1.6,3.8),r.range(1.6,4)+i*.5,r.range(10,20+16*power),dense,1);
      }
    }
    if(burning>.12&&r()<.55)for(let i=0;i<3;i++)
      this.puff(p.map((e,m)=>e-out[m]*r()*12),go(r.range(30,60+170*burning),14),t+.08+r()*.8,r.range(.6,2.1),r.range(3,8),r.range(14,38),r.range(.3,.7),0);
  }
  blast(p,v,t,energy){
    const r=this.r,k=Math.cbrt(energy/6e13),n=Math.round(34*Math.min(1.4,k));
    for(let i=0;i<n;i++){
      const a=r()*6.2832,z=r.range(-1,1),q=Math.sqrt(1-z*z),d=[z*.7,q*Math.cos(a),q*Math.sin(a)],s=r.range(.15,1)*230*k;
      this.puff(p.map((e,m)=>e+d[m]*r()*26*k),d.map((e,m)=>e*s+v[m]),t+.25+r()*1.1,r.range(1.6,5),r.range(8,22)*k,r.range(18,52)*k,r.range(.35,.8),0);
    }
    for(let i=0;i<n*.6;i++){
      const a=r()*6.2832,z=r.range(-1,1),q=Math.sqrt(1-z*z),d=[z,q*Math.cos(a),q*Math.sin(a)],s=r.range(.3,1)*120*k;
      this.puff([...p],d.map((e,m)=>e*s+v[m]),t+r.range(.8,2.4),r.range(5,10),r.range(20,36)*k,r.range(18,34)*k,r.range(.12,.3),2);
    }
    for(let i=0;i<n*9;i++){
      const a=r()*6.2832,z=r.range(-1,1),q=Math.sqrt(1-z*z),d=[z,q*Math.cos(a),q*Math.sin(a)],s=r.range(60,420)*k;
      this.spark([...p],d.map((e,m)=>e*s+v[m]),t+.12+r()*.9,r.range(2,7),r.range(.4,1.3),r.range(.7,1.2));
    }
  }
}
