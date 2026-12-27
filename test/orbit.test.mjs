import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from 'three';
import {stepOrbit,turnDistance} from '../src/orbit.js';
import {scenarios,place} from '../src/scenarios.js';
import {buildHull,merge} from '../src/structure.js';

test('one turn takes 30 seconds, independent of playback, time scale and frame rate',()=>{
  for(const fps of [15,60,144]){
    const o={yaw:.56,idle:3,turnTime:0,angle:null};
    const state={orbitAuto:true,playing:false,pace:'cinematic',speed:0,t:1.5};
    for(let i=0;i<30*fps;i++){
      if(i===10*fps)state.playing=true;
      if(i===20*fps){state.pace='real';state.speed=100;}
      stepOrbit(o,state,1/fps);
      assert.ok(Math.abs(o.yaw-(.56+2*Math.PI*(i+1)/(30*fps)))<1e-10);
    }
    assert.equal(o.idle,3);
    assert.equal(state.t,1.5);
  }
});

test('stopping a turn leaves the camera where it was, even in Cinematic',()=>{
  const o={yaw:.56,idle:0,turnTime:0,angle:'quarter'};
  const state={playing:true,pace:'cinematic',orbitAuto:false};
  stepOrbit(o,state,.1);
  assert.equal(o.idle,.1);
  o.angle=null;
  state.orbitAuto=true;
  stepOrbit(o,state,.1);
  const stopped={...o};
  state.orbitAuto=false;
  stepOrbit(o,state,.1);
  assert.deepEqual(o,stopped);
  o.held=true;
  state.orbitAuto=true;
  stepOrbit(o,state,.1);
  assert.ok(o.yaw>stopped.yaw,'a previous drag must not lock out the next turn');
});

test('the hull fits throughout a turn at a fixed pivot on desktop and phone',()=>{
  const def=scenarios.collision,s=merge(def.hulls.map(h=>buildHull({design:h.design,tier:'low'})));
  const x=Float64Array.from(s.rest);
  place(def,s,1,x);
  const points=Array.from({length:s.N},(_,i)=>new Vector3().fromArray(x,i*3));
  const pivot=new Vector3(...def.camera.target);
  for(const aspect of [1144/840,572/840,390/740]){
    const camera=new PerspectiveCamera(38,aspect,6,60000);
    for(const pitch of [0,.16,.78,1.48])for(let i=0;i<24;i++){
      const back=new Vector3().setFromSphericalCoords(1,Math.PI/2-pitch,i*Math.PI/12);
      const d=turnDistance(points,pivot,back,camera.fov,aspect);
      camera.position.copy(pivot).addScaledVector(back,d);
      camera.lookAt(pivot);camera.updateMatrixWorld();
      const p=new Vector3();
      for(const q of points){
        p.copy(q).project(camera);
        assert.ok(Math.abs(p.x)<.921&&Math.abs(p.y)<.801&&Math.abs(p.z)<1);
      }
    }
  }
});
