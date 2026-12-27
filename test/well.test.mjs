import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera} from 'three';
import {buildHull,merge,KIND} from '../src/structure.js';
import {LiveRun,BakedRun} from '../src/runs.js';
import {ChunkRun} from '../src/chunks.js';
import {scenarios} from '../src/scenarios.js';
import {Skin} from '../src/skin.js';
import {pickPlate,inspectPlate} from '../src/inspect.js';

const s=merge([buildHull({tier:'low'})]),def=scenarios.well;
const steel={energy:1,strength:1,ductility:1};
const distance=(x,i,src)=>Math.hypot(x[i*3]-src[0],x[i*3+1]-src[1],x[i*3+2]-src[2]);
const bounded=(xs,n,max)=>xs.subarray(0,n).every(x=>Number.isFinite(x)&&Math.abs(x)<max);

test('the well pulls inward, shears the shell and bulkheads, then switches off',()=>{
  const run=new LiveRun(s,def,steel),{well,sim}=run;
  run.to(0);
  assert.equal(well.cut(0),0);assert.equal(well.core(0),0);
  assert.equal(sim.tears,0);
  run.to(.28);
  assert.equal(sim.tears,0);
  let inward=0,count=0;
  for(let i=0;i<s.N;i++){
    const r=distance(s.rest,i,def.source);
    if(r>45&&r<115){
      inward+=r-distance(run.x,i,def.source);count++;
    }
  }
  assert.ok(inward/count>1);
  assert.ok(run.damageAt(run.t).strain>.01);
  run.to(3);
  assert.ok(sim.events[0].time>.28&&sim.events[0].time<1);
  for(const kind of [KIND.shell,KIND.bulkhead])
    assert.ok(sim.events.some(e=>s.kind[e.quad]===kind&&distance(s.centre,e.quad,def.source)<well.radius*1.35));
  assert.equal(well.core(3),0);
  assert.equal(well.cut(3),well.radius);
  assert.ok(sim.f.every(v=>v===0));
  let mass=0,gone=0;
  for(let i=0;i<s.Q;i++){
    if(well.outer[i]<well.radius){
      gone++;
      assert.ok(sim.a[i*6]<0&&sim.near[i].every(j=>sim.ba[j]<0));
    }else mass+=s.quadMass[i];
  }
  assert.ok(gone>50&&gone<s.Q/4);
  assert.ok(Math.abs(sim.momentum().mass/mass-1)<1e-8);
});

test('one spherical cut for all views, including rewound Live and Baked',()=>{
  const live=new LiveRun(s,def,steel),baked=new BakedRun(s,def,steel);
  const runs=[live,baked,...[false,true].map(bent=>new ChunkRun(s,def,{...steel,bent}))];
  baked.bake(Infinity);
  for(const run of runs){
    const skin=new Skin(s,run.sim?.cap??run.N),{well}=run;
    const plate=well.outer.findIndex(r=>r<50);
    const view={s,def,run,skin};
    assert.ok(plate>=0);
    for(const t of [.5,1,1.5,2.4,4,def.end,1,0]){
      run.to(t);skin.pose(run);
      assert.ok(bounded(run.x,run.N*3,2000));
      assert.ok(skin.nodes.every(Number.isFinite));
      assert.ok(run.damageAt(t).strain<2);
      const consumed=t>=1;
      assert.equal(skin.cells[plate*12]===-1,consumed);
      assert.equal(inspectPlate(view,plate).status==='Consumed',consumed);
      assert.equal(well.cut(t),live.well.cut(t));
      if(t===1){
        let diff=0,n=0;
        for(let i=0;i<s.N;i++){
          const r=distance(s.rest,run.origin[i],def.source);
          if(r>90&&r<170){diff+=r-distance(run.x,i,def.source);n++;}
        }
        assert.ok(diff/n>4);
        assert.equal(run.damageAt(t).strain>0,!!(run.bent||run.sim));
      }
    }
  }
  assert.deepEqual(live.sim.events,baked.sim.events);
  assert.deepEqual(live.sim.x,baked.sim.x);
  for(const t of [.5,1.5,3]){
    live.to(t);baked.to(t);
    assert.equal(live.tears,baked.tears);
    assert.equal(live.tears,live.sim.events.filter(e=>e.time<=t+1e-9).length);
  }
});

test('the opaque core blocks picking and the cavity exposes deeper plates',()=>{
  const run=new ChunkRun(s,def,steel),skin=new Skin(s,run.N),view={s,def,run,skin};
  const camera=new PerspectiveCamera(38,1,6,60000);
  camera.position.set(def.source[0],def.source[1],1400);
  camera.lookAt(...def.source);camera.updateMatrixWorld();
  const pick=t=>{run.to(t);skin.pose(run);return pickPlate(view,camera,0,0);};
  const before=pick(0);
  assert.notEqual(before,null);
  assert.equal(pick(1),null);
  const after=pick(3);
  assert.notEqual(after,null);
  assert.notEqual(after,before);
  assert.ok(!inspectPlate(view,after).consumed);
  assert.equal(pick(0),before);
});

test('a relocated well remains finite through extreme loads, even centred on a node',()=>{
  const moved={...def,source:Array.from(s.rest.slice(0,3))};
  for(const params of [{energy:4,strength:.25,ductility:2**(-50/30)},{energy:.25,strength:4,ductility:2**(50/30)}]){
    const run=new LiveRun(s,moved,params),{sim}=run;
    let peak=0;
    for(let i=0;i<def.end*240;i+=6){
      run.run(6);
      assert.ok(bounded(sim.x,sim.N*3,3000)&&bounded(sim.v,sim.N*3,750));
      peak=Math.max(peak,run.headDamage().strain);
    }
    assert.ok(Number.isFinite(peak));
    assert.ok(run.well.contains(...moved.source,run.well.cut(def.end)));
    assert.ok(!run.well.contains(...def.source,run.well.cut(def.end)));
  }
});
