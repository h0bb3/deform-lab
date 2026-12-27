import * as T from 'three';
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
import * as S from './shaders.js';
import {panels,clouds,lettering} from './textures.js';
import {random} from './util.js';
import {wide} from './skin.js';

const raw=(vertexShader,fragmentShader,uniforms,opts={})=>new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader,fragmentShader,uniforms,...opts});
export const near=6,far=60000;

export class Stage{
  constructor(canvas,{low=false}={}){
    const r=this.renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false,stencil:false});
    r.autoClear=false;r.outputColorSpace=T.LinearSRGBColorSpace;r.toneMapping=T.NoToneMapping;
    this.low=low;this.gl=r.getContext();
    const ext=this.timer=this.gl.getExtension('EXT_disjoint_timer_query_webgl2');void ext;
    this.queries=[];
    const plate=panels(1024),cloud=clouds(256),mark=lettering();
    const sun=new T.Vector3(-.70,.55,.36).normalize(),planet=new T.Vector3(.36,-.62,-.70).normalize();
    this.u={
      uSun:{value:sun},uSunColor:{value:new T.Vector3(1.,.945,.87).multiplyScalar(8.6)},
      uPlanet:{value:planet},uPlanetColor:{value:new T.Vector3(.30,.46,.72).multiplyScalar(.62)},
      uFire:{value:[0,1,2,3].map(()=>new T.Vector4())},uTime:{value:0},uEye:{value:new T.Vector3()},
      tShadow:{value:null},uShadow:{value:new T.Matrix4()},uShadowStep:{value:1/2048},
      tPanel:{value:plate},tCloud:{value:cloud},tMark:{value:mark},
      uDetail:{value:1},uWave:{value:10},uSize:{value:1},uStressView:{value:0},uPlateGrid:{value:0},uPick:{value:-1},uPaint:{value:1},uCut:{value:new T.Vector4()},
      uPower:{value:new Float32Array(40).fill(1)},uGas:{value:new Float32Array(40)},uWell:{value:new T.Vector4(0,0,0,0)},
      tNode:{value:null},tCell:{value:null},tFixed:{value:null},
      uStreak:{value:.05},uPixel:{value:new T.Vector2()},uRight:{value:new T.Vector3()},uUp:{value:new T.Vector3()},
      tDepth:{value:null},uNearFar:{value:new T.Vector2(near,far)},uView:{value:new T.Vector2()},uRect:{value:new T.Vector4(0,0,1,1)},
      uUnproject:{value:new T.Matrix4()},uPoint:{value:1},
    };
    const n=low?1024:2048;
    this.shadow=new T.WebGLRenderTarget(n,n,{depthBuffer:true,generateMipmaps:false});
    this.shadow.depthTexture=new T.DepthTexture(n,n,T.UnsignedIntType);
    this.shadow.depthTexture.compareFunction=T.LessEqualCompare;
    this.shadow.depthTexture.minFilter=this.shadow.depthTexture.magFilter=T.LinearFilter;
    this.u.tShadow.value=this.shadow.depthTexture;this.u.uShadowStep.value=1/n;
    this.sunCamera=new T.OrthographicCamera(-1,1,1,-1,1,10);
    this.hullMaterial=raw(S.hullVertex,S.hullFragment,this.u,{side:T.FrontSide});
    this.depthMaterial=raw(S.depthVertex,S.depthFragment,this.u,{side:T.DoubleSide,colorWrite:false,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:4});
    this.sky=new FullScreenQuad(raw(S.quadVertex,S.skyFragment,this.u,{depthTest:false,depthWrite:false}));
    this.down=new FullScreenQuad(raw(S.quadVertex,S.downFragment,{t:{value:null},uTexel:{value:new T.Vector2()},uFirst:{value:0}},{depthTest:false,depthWrite:false}));
    this.up=new FullScreenQuad(raw(S.quadVertex,S.upFragment,{t:{value:null},tBase:{value:null},uTexel:{value:new T.Vector2()},uMix:{value:.9}},{depthTest:false,depthWrite:false}));
    this.merge=new FullScreenQuad(raw(S.quadVertex,S.mergeFragment,{tScene:{value:null},tPuff:{value:null}},{depthTest:false,depthWrite:false}));
    this.finish=new FullScreenQuad(raw(S.quadVertex,S.finishFragment,{t:{value:null},tBloom:{value:null},uExposure:{value:1},uTime:this.u.uTime,uBloom:{value:.11},uView:this.u.uView},{depthTest:false,depthWrite:false}));
    this.stars=this.makeStars();
    this.camera=new T.PerspectiveCamera(38,1,near,far);
    this.dpr=1;
  }
  makeStars(){
    const r=random('stars'),p=[],c=[];
    for(let i=0;i<2600;i++){
      const z=r.range(-1,1),a=r()*6.2832,q=Math.sqrt(1-z*z),m=Math.pow(r(),7)*2.3+.32,t=r();
      p.push(q*Math.cos(a),z,q*Math.sin(a));c.push(.8+.4*t,.92,1.25-.45*t,m);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('tint',new T.Float32BufferAttribute(c,4));
    const m=new T.Points(g,raw(S.starVertex,S.starFragment,this.u,{transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor}));
    m.frustumCulled=false;const s=new T.Scene();s.add(m);return s;
  }
  size(w,h,dpr){
    this.w=w;this.h=h;this.dpr=dpr;
    this.renderer.setPixelRatio(1);this.renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);
    for(const k of ['full','half'])this[k]?.dispose();
    this.chain?.forEach(t=>t.dispose());this.targets=null;
  }
  clear(){
    const R=this.renderer;
    R.setRenderTarget(null);R.setScissorTest(false);
    R.setViewport(0,0,this.gl.drawingBufferWidth,this.gl.drawingBufferHeight);
    R.setClearColor(0,1);R.clear(true,false,false);
  }
  // Buffers fit one view. In a comparison each view gets half the screen.
  buffers(w,h){
    if(this.targets===w+'x'+h)return;
    this.targets=w+'x'+h;
    this.full?.dispose();this.half?.dispose();this.sum?.dispose();this.chain?.forEach(t=>t.dispose());
    const o={type:T.HalfFloatType,generateMipmaps:false,depthBuffer:false};
    this.full=new T.WebGLRenderTarget(w,h,{...o,depthBuffer:true,samples:4});
    this.full.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
    const f=this.low?3:2;
    this.half=new T.WebGLRenderTarget(Math.ceil(w/f),Math.ceil(h/f),o);
    this.sum=new T.WebGLRenderTarget(w,h,o);
    this.chain=[];
    for(let i=1;i<=6;i++)this.chain.push(new T.WebGLRenderTarget(Math.max(2,w>>i),Math.max(2,h>>i),o),new T.WebGLRenderTarget(Math.max(2,w>>i),Math.max(2,h>>i),o));
  }
  begin(tag){
    if(!this.timer||this.queries.length>8)return;
    const q=this.gl.createQuery();this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,q);this.queries.push({q,tag});this.running=true;
  }
  end(){if(this.running){this.gl.endQuery(this.timer.TIME_ELAPSED_EXT);this.running=false;}}
  poll(done){
    while(this.queries.length){
      const {q,tag}=this.queries[0],gl=this.gl;
      if(!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)||this.running&&this.queries.length===1)break;
      if(!gl.getParameter(this.timer.GPU_DISJOINT_EXT))done(tag,gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6);
      gl.deleteQuery(q);this.queries.shift();
    }
  }
  // view: {model, effects, rect:[x,y,w,h] in pixels, scissor?:[x,y,w,h]}
  render(view,{focus,radius,exposure}){
    const {renderer:R,u,camera}=this,[x,y,w,h]=view.rect;
    const [sx,sy,sw,sh]=view.scissor??view.rect;
    if(sw<=0||sh<=0)return;
    this.buffers(w,h);
    camera.aspect=w/h;camera.updateProjectionMatrix();camera.updateMatrixWorld();
    const e=camera.matrixWorld.elements;
    u.uRight.value.set(e[0],e[1],e[2]);u.uUp.value.set(e[4],e[5],e[6]);u.uEye.value.copy(camera.position);
    u.uUnproject.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    u.uPixel.value.set(2/w,2/h);u.uPoint.value=Math.max(1,h/700);
    view.model.bind(u);
    const {well,t}=view.run;
    if(well)u.uWell.value.set(...well.source,well.cut(t));
    else u.uWell.value.set(0,0,0,0);
    // Sun shadows
    const s=this.sunCamera,k=radius;
    s.left=s.bottom=-k;s.right=s.top=k;s.near=1;s.far=k*4;
    s.position.copy(focus).addScaledVector(u.uSun.value,k*2);s.lookAt(focus);s.updateMatrixWorld();s.updateProjectionMatrix();
    u.uShadow.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);
    R.setRenderTarget(this.shadow);R.clear();
    view.model.show(this);R.render(view.model.shadeScene,s);
    // Hull, plates and sparks
    R.setRenderTarget(this.full);R.clear();
    this.sky.render(R);R.render(this.stars,camera);
    R.render(view.model.scene,camera);
    if(view.outline?.visible)R.render(view.outline.scene,camera);
    if(well){
      const radius=well.core(t,u.uCut.value.toArray());
      if(radius>.1){
        view.horizon.scene.scale.setScalar(radius);
        R.render(view.horizon.scene,camera);
      }
    }
    const bare=u.uStressView.value>.5;      // strain alone, without sparks and gas
    if(!bare)R.render(view.solids,camera);
    // Gas in fewer pixels, cut against the depth of the hull
    u.tDepth.value=this.full.depthTexture;u.uView.value.set(this.half.width,this.half.height);
    R.setRenderTarget(this.half);R.setClearColor(0,0);R.clear();if(!bare)R.render(view.gas,camera);
    this.merge.material.uniforms.tScene.value=this.full.texture;this.merge.material.uniforms.tPuff.value=this.half.texture;
    R.setRenderTarget(this.sum);this.merge.render(R);
    // Glare
    let from=this.sum;const D=this.down.material.uniforms,U=this.up.material.uniforms,n=this.chain.length/2;
    for(let i=0;i<n;i++){
      D.t.value=from.texture;D.uTexel.value.set(1/from.width,1/from.height);D.uFirst.value=i?0:1;
      R.setRenderTarget(this.chain[i*2]);this.down.render(R);from=this.chain[i*2];
    }
    for(let i=n-2;i>=0;i--){
      U.t.value=from.texture;U.tBase.value=this.chain[i*2].texture;U.uTexel.value.set(1/from.width,1/from.height);
      R.setRenderTarget(this.chain[i*2+1]);this.up.render(R);from=this.chain[i*2+1];
    }
    const F=this.finish.material.uniforms;
    F.t.value=this.sum.texture;F.tBloom.value=from.texture;F.uExposure.value=exposure;
    R.setRenderTarget(null);R.setViewport(x,y,w,h);R.setScissor(sx,sy,sw,sh);R.setScissorTest(true);
    this.finish.render(R);R.setScissorTest(false);
  }
}

// One drawn hull: the shared geometry and the textures of one technique.
export class Model{
  constructor(geometry,skin,s){
    this.s=s;this.geometry=geometry;
    this.mesh=new T.Mesh(geometry.hull);this.shade=new T.Mesh(geometry.shade);this.mesh.frustumCulled=this.shade.frustumCulled=false;
    this.shadeScene=new T.Scene();this.shadeScene.add(this.shade);
    this.scene=new T.Scene();this.scene.add(this.mesh);this.skin=skin;
    const tex=(data,rows)=>{const t=new T.DataTexture(data,wide,rows,T.RGBAFormat,T.FloatType);t.needsUpdate=true;return t;};
    this.node=tex(skin.nodes,skin.nodeRows);this.cell=tex(skin.cells,skin.cellRows);
    const rows=Math.ceil(s.Q*3/wide),fixed=new Float32Array(rows*wide*4),x=s.rest,q=s.quads;
    for(let i=0;i<s.Q;i++){
      const [a,b,c,d]=[0,1,2,3].map(j=>q[i*4+j]*3);
      for(let m=0;m<3;m++){
        fixed[i*12+m]=x[a+m];
        fixed[i*12+4+m]=(x[b+m]-x[a+m]+x[c+m]-x[d+m])/2;fixed[i*12+8+m]=(x[d+m]-x[a+m]+x[c+m]-x[b+m])/2;
      }
      fixed[i*12+3]=s.bay[i];
    }
    this.fixed=tex(fixed,rows);this.power=new Float32Array(40).fill(1);this.gas=new Float32Array(40);
    this.fires=[0,1,2,3].map(()=>new T.Vector4());
  }
  // Views share the geometry, so each picks its own open bays before drawing.
  show(stage){
    this.mesh.material=[stage.hullMaterial];this.shade.material=[stage.depthMaterial];
    const {s,skin}=this,open=skin.bays,see=new Uint8Array(s.bays),cut=stage.u.uCut.value;
    if(cut.x!==0||cut.y!==0||cut.z!==0)see.fill(1);
    else for(let b=0;b<s.bays;b++)if(open[b])for(let k=b-1;k<=b+1;k++)if(k>=0&&k<s.bays)see[k]=1;
    this.triangles=0;
    for(const g of [this.geometry.hull,this.geometry.shade]){
      const r=g.userData.range;g.clearGroups();
      let [from,n]=r[0];
      for(let b=0;b<s.bays;b++)if(see[b]){
        const [o,c]=r[b+1];
        if(o===from+n)n+=c;else{g.addGroup(from,n,0);from=o;n=c;}
      }
      g.addGroup(from,n,0);
      if(g===this.geometry.hull)this.triangles=g.groups.reduce((t,k)=>t+k.count/3,0);
    }
  }
  upload(){this.node.needsUpdate=true;this.cell.needsUpdate=true;}
  bind(u){
    u.tNode.value=this.node;u.tCell.value=this.cell;u.tFixed.value=this.fixed;u.uPower.value=this.power;u.uGas.value=this.gas;
    for(let i=0;i<4;i++)u.uFire.value[i].copy(this.fires[i]);
  }
  dispose(){this.node.dispose();this.cell.dispose();this.fixed.dispose();}
}
