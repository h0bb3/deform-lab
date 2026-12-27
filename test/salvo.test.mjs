import test from 'node:test';
import assert from 'node:assert/strict';
import {buildHull,merge} from '../src/structure.js';
import {LiveRun,BakedRun} from '../src/runs.js';
import {ChunkRun} from '../src/chunks.js';
import {buildDamageCsv} from '../src/damage.js';
import {inspectPlate} from '../src/inspect.js';
import {scenarios} from '../src/scenarios.js';

const s=merge([buildHull({tier:'low'})]),def=scenarios.salvo;
const steel={energy:1,strength:1,ductility:1};
const finite=run=>run.x.subarray(0,run.N*3).every(v=>Number.isFinite(v)&&Math.abs(v)<40000);
const [bow,mid,stern]=def.hits;
const before=[mid.time-.02,stern.time-.02];

test('three rounds land on the skin, from bow to stern',()=>{
  assert.deepEqual(def.hits.map(h=>h.time),[0,1.8,3.6]);
  assert.ok(bow.at[0]>mid.at[0]&&mid.at[0]>stern.at[0]);
  for(const {at} of def.hits){
    let near=1e9;
    for(let i=0;i<s.Q;i++)if(s.kind[i]===0)near=Math.min(near,Math.hypot(...[0,1,2].map(m=>s.centre[i*3+m]-at[m])));
    assert.ok(near<30,`${near} m from the plating`);
  }
});

test('Live tears in three steps, each around its own round, and Baked matches it',()=>{
  const live=new LiveRun(s,def,steel),baked=new BakedRun(s,def,steel);
  const mass=live.sim.momentum().mass;
  while(!baked.bake(1e9));
  live.to(def.end);assert.ok(finite(live));
  assert.ok(Math.abs(live.sim.momentum().mass/mass-1)<1e-8);
  const events=live.sim.events;
  assert.deepEqual(events,baked.sim.events);
  // Most of what tears right after a round lies close to where it hit.
  for(const {at,time} of def.hits){
    const own=events.filter(e=>e.time>=time&&e.time<time+.6);
    assert.ok(own.length>12,`${own.length} tears after ${time} s`);
    const local=own.filter(e=>Math.abs(s.centre[e.quad*3]-at[0])<210).length;
    assert.ok(local>own.length*.6,`${local} of ${own.length} near ${at[0]} m`);
    if(time){
      const calm=events.filter(e=>e.time>=time-.6&&e.time<time).length;
      assert.ok(own.length>calm*2,`${own.length} after, ${calm} before ${time} s`);
    }
  }
  for(const t of [...before,5,.4]){
    live.to(t);baked.to(t);assert.equal(live.tears,baked.tears);
  }
  // The room behind a round stays dark until it lands, on the tape as well.
  for(const {at,time} of [mid,stern])for(const run of [live,baked]){
    const bay=run.gas.nearest([at[0],at[1]*.5,at[2]*.45]);
    run.to(time-.01);const dark=run.p[bay];run.to(time+.03);
    assert.ok(dark<2e5&&run.p[bay]>dark+5e5,`${dark} then ${run.p[bay]} Pa at ${time} s`);
  }
  const rows=buildDamageCsv([{tech:'live',hasSim:true,series:live.damageSeries(),at:t=>live.damageAt(t)}]).trim().split('\n');
  assert.ok(rows.length>100&&!rows.some(r=>/NaN|Inf/.test(r)));
});

for(const bent of [false,true])test(`${bent?'Bent':'Rigid'} sections answer every round at its time, and the same on a jump`,()=>{
  const run=new ChunkRun(s,def,{...steel,bent}),again=new ChunkRun(s,def,{...steel,bent});
  run.to(-1);again.to(-1);again.to(def.end);
  const shift=(from,to,at)=>{
    run.to(from);const a=run.x.slice();run.to(to);let sum=0,n=0;
    for(let i=0;i<run.N;i++)if(Math.abs(s.rest[run.origin[i]*3]-at)<120){sum+=Math.hypot(...[0,1,2].map(m=>run.x[i*3+m]-a[i*3+m]));n++;}
    return sum/n;
  };
  run.to(0);const still=run.x.slice();
  assert.ok(still.every((v,i)=>Math.abs(v-s.rest[run.origin[i/3|0]*3+i%3])<1e-9));
  for(const {at,time} of [mid,stern]){
    const calm=shift(time-.4,time,at[0]),hit=shift(time,time+.4,at[0]);
    assert.ok(hit>calm*1.5&&hit>1.5,`${hit} m after, ${calm} m before ${time} s`);
  }
  for(const t of [1,2.5,5,def.end]){
    run.to(t);again.to(t);assert.ok(finite(run));assert.deepEqual(run.x,again.x);
    const [a,b]=[run,again].map(r=>r.damageAt(t));
    assert.equal(a.strain,b.strain);assert.equal(a.strain>0,bent);
  }
});

test('the load scales with energy and material, and stays finite at every extreme',()=>{
  const go=(energy,strength,ductility,end=6)=>{
    const r=new LiveRun(s,def,{energy,strength,ductility});r.to(end);assert.ok(finite(r));
    assert.ok(r.gas.p.every(p=>p>=0&&p<4e7),`bay pressure ${Math.max(...r.gas.p)}`);
    return r.sim.tears;
  };
  const normal=go(1,1,1),armour=go(1,2.3,.89),glass=go(1,.76,.42);
  assert.ok(glass>normal&&normal>armour,`${glass}, ${normal}, ${armour}`);
  assert.ok(go(4,1,1)>normal);
  go(4,.25,.32,def.end);go(.25,4,3.17);go(4,.25,3.17);
});

test('gas between rooms evens out instead of growing in the narrow bow',()=>{
  const run=new LiveRun(s,scenarios.reactor,{energy:4,strength:.25,ductility:.32});
  let top=0,low=0;
  for(let i=0;i<9*240;i+=8){run.run(8);top=Math.max(top,...run.gas.p);low=Math.min(low,...run.gas.p);}
  assert.ok(low>=0&&top<4e7,`${low} to ${top} Pa`);assert.ok(run.sim.x.every(Number.isFinite));
});

test('the inspector measures from the nearest round',()=>{
  const run=new LiveRun(s,def,steel);run.to(0);
  for(const {at} of def.hits){
    let best=0,near=1e9;
    for(let i=0;i<s.Q;i++){const d=Math.hypot(...[0,1,2].map(m=>s.centre[i*3+m]-at[m]));if(d<near){near=d;best=i;}}
    const info=inspectPlate({s,def,run,tech:'live'},best);
    assert.equal(info.distLabel,'From impact');assert.ok(Math.abs(info.distance-near)<1);
  }
});
