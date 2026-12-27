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
  // Captured scraps have a finite flight time instead of a cooling rate.
  accrete(p,t,well){
    const r=this.r,[x,y,z]=p.map((a,i)=>a-well.source[i]),d=Math.hypot(x,y,z);
    if(d<well.core(t)||d>well.radius*1.65)return;
    const life=r.range(.42,.85),v=[z*.72,-y*.15,-x*.72];
    if(r()<.48){
      this.put(this.plates,{a:[...p,t],b:[...v,-life],c:[r()-.5,r()-.5,r()-.5,r.range(-4,4)],
        d:[r.range(4,11),.18,r.range(.55,2),r()]});
    }
    const f=r.range(.4,.8);
    this.spark(p,[x,y,z].map((e,i)=>-e/f+v[i]*.32),t,f,.48,.86);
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

// The horizon writes real depth. The inclined disc can pass in front of it,
// behind it, or behind the hull as the camera moves. All animation uses the
// displayed time, including on the baked tape and in a still capture.
export class WellEffect{
  constructor(uniforms,well){
    this.scene=new T.Scene();
    this.scene.position.set(...well.source);
    const vertexShader=`
      precision highp float;
      uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
      in vec3 position;
      out vec3 local,world;
      void main(){
        local=position;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`;
    const add=(geometry,shader,opts={})=>{
      const fragmentShader=`
        precision highp float;
        uniform vec3 uEye;
        uniform float uTime;
        uniform sampler2D tCloud;
        in vec3 local,world;
        out vec4 o;
        void main(){${shader}}`;
      const mesh=new T.Mesh(geometry,new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader,fragmentShader,uniforms,...opts}));
      this.scene.add(mesh);return mesh;
    };
    add(new T.SphereGeometry(1,80,48),`
      vec3 n=normalize(local);
      float mu=max(0.,dot(n,normalize(uEye-world)));
      float edge=exp(-mu*mu*19.);
      float angle=atan(n.y,n.x+1e-6);
      float strand=.68+.32*sin(4.*angle+2.*uTime+mu*13.);
      vec3 c=vec3(9.,3.8,1.3)*edge*strand+vec3(.44,.07,.015)*exp(-mu*mu*5.);
      o=vec4(c,1.);`);
    const disc=add(new T.PlaneGeometry(5,5),`
      float r=max(length(local.xy),.001);
      float a=atan(local.y,local.x+1e-6)/6.283185;
      float u=a+.22*uTime/max(1.,r*r)+r*.14;
      vec3 gas=texture(tCloud,vec2(u,r*.96)).rgb;
      float fine=texture(tCloud,vec2(2.*u,r*3.1)).g;
      float d=r+.052*(gas.b-.5);
      float band=smoothstep(.98,1.09,d)*(1.-smoothstep(1.1,2.4,d));
      float wisps=pow(.4*gas.r+.26*gas.g+.34*fine,2.);
      float light=(.93-.48*local.x/r)*(.14+3.1*wisps);
      vec3 c=mix(vec3(6.,3.35,1.35),vec3(1.8,.29,.045),smoothstep(1.05,1.74,d));
      o=vec4(c*band*light,1.);`,{transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending});
    disc.rotation.set(-1.42,.14,.12);
  }
  dispose(){for(const m of this.scene.children){m.geometry.dispose();m.material.dispose();}}
}
