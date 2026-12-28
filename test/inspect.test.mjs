import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from 'three';
import {buildHull,merge,KIND} from '../src/structure.js';
import {LiveRun,BakedRun} from '../src/runs.js';
import {ChunkRun} from '../src/chunks.js';
import {Skin} from '../src/skin.js';
import {scenarios} from '../src/scenarios.js';
import {pickPlate,inspectPlate,hiddenPlate,plateDelta,rankHotPlates,splitBefore} from '../src/inspect.js';

const hull=def=>merge((def?.hulls??[{design:'ship'}]).map(h=>buildHull({design:h.design,tier:'low'})));
const plain={strength:1,ductility:1,energy:1};

function mockView(def,tech,run){
  const s=run.s,skin=new Skin(s,run.sim?run.sim.cap:run.N);
  return {s,def,tech,run,skin};
}

test('pickPlate hits visible outer shell plates, misses empty sky, and respects cutaway clipping',()=>{
  const def=scenarios.reactor,s=hull(def),run=new LiveRun(s,def,plain);
  run.to(0);
  const v=mockView(def,'live',run);
  v.skin.pose({x:run.x,q:run.q,N:run.N,origin:run.origin,heat:run.heat});
  const cam=new PerspectiveCamera(38,16/9,6,60000);
  cam.position.set(0,40,1200);cam.lookAt(0,0,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();

  // Center ray hits a front-facing outer shell plate (z > 0).
  const hit=pickPlate(v,cam,0,0);
  assert.ok(hit!==null,'expected a hit at hull center');
  assert.equal(s.kind[hit],KIND.shell);
  assert.ok(s.centre[hit*3+2]>0,`expected front z>0 shell plate, got z=${s.centre[hit*3+2]}`);

  // Corner of the viewport (empty space) misses.
  assert.equal(pickPlate(v,cam,.95,.95),null);

  // Side cutaway at z = -7.5 clips the front z > 0 shell and reveals interior plates.
  const cutHit=pickPlate(v,cam,0,0,[0,0,1,-7.5]);
  assert.ok(cutHit!==null,'expected a cutaway hit');
  assert.notEqual(cutHit,hit,'cutaway must skip clipped front shell plate');
  assert.ok(s.centre[cutHit*3+2]<=-7.4||s.kind[cutHit]!==KIND.shell,'cutaway hit must lie behind cut plane');
});

test('inspectPlate tracks Intact -> Yielded -> Torn/Detached across Live, rewound Live, Baked, Bent and Rigid',()=>{
  const def=scenarios.reactor,s=hull(def);
  const live=new LiveRun(s,def,plain);
  live.to(0);
  const lv=mockView(def,'live',live);

  // Pick a shell plate right over the reactor blast source.
  let near=0,bestD=Infinity;
  for(let i=0;i<s.Q;i++)if(s.kind[i]===KIND.shell){
    const d=Math.hypot(s.centre[i*3]-def.source[0],s.centre[i*3+1]-def.source[1],s.centre[i*3+2]-def.source[2]);
    if(d<bestD){bestD=d;near=i;}
  }
  const d0=inspectPlate(lv,near,1200);
  assert.equal(d0.index,near);
  assert.equal(d0.id,near+1);
  assert.equal(d0.status,'Intact');
  assert.equal(d0.strain,0);
  assert.equal(d0.heat,0);
  assert.equal(d0.tornSeams,0);
  assert.ok(d0.tearLimit>0.1&&d0.tearLimit<0.4,`expected realistic tearLimit, got ${d0.tearLimit}`);
  assert.ok(Math.abs(d0.distance-bestD)<1,`distance ${d0.distance} vs ${bestD}`);
  assert.match(d0.zone,/^Outer hull · Bay \d+$/);
  assert.equal(d0.note,null);

  // Advance live solve into the blast so nearby plates tear and heat up.
  live.to(2.5);
  const d2=inspectPlate(lv,near,1200);
  assert.ok(d2.status==='Torn'||d2.status==='Detached'||d2.status==='Yielded',`unexpected status ${d2.status}`);
  assert.ok(d2.distance>d0.distance,'plate should blow outward from blast');

  // Verify we can observe all four states across the hull at t=2.5 (or Detached by t=6).
  live.to(6);
  const seen=new Set();
  for(let i=0;i<s.Q;i++)seen.add(inspectPlate(lv,i,1200).status);
  assert.ok(seen.has('Torn'),'expected Torn plates');
  assert.ok(seen.has('Yielded')||seen.has('Intact'),'expected Yielded or Intact plates');

  // Length scaling scales distance proportionally while keeping strain identical.
  const dScale=inspectPlate(lv,near,2400);
  assert.ok(Math.abs(dScale.distance-inspectPlate(lv,near,1200).distance*2)<1e-6);
  assert.equal(dScale.strain,inspectPlate(lv,near,1200).strain);

  // Rewinding Live back to t = 0 must reset status back to Intact (never leak frontier sim.L / sim.q!).
  live.to(0);
  const rewound=inspectPlate(lv,near,1200);
  assert.equal(rewound.status,'Intact');
  assert.equal(rewound.strain,0);
  assert.equal(rewound.tornSeams,0);
  assert.equal(rewound.heat,0);

  // Baked at t = 0 must also report Intact, and Torn/Yielded once damaged at t = 2.5.
  const baked=new BakedRun(s,def,plain);
  while(!baked.bake(1e9));
  const bv=mockView(def,'baked',baked);
  baked.to(0);
  const b0=inspectPlate(bv,near,1200);
  assert.equal(b0.status,'Intact');
  assert.equal(b0.tornSeams,0);
  baked.to(2.5);
  const b2=inspectPlate(bv,near,1200);
  assert.ok(b2.status==='Torn'||b2.status==='Detached'||b2.status==='Yielded');

  // Rigid and Bent provide clear explanatory notes and valid metrics.
  const rigid=new ChunkRun(s,def,{...plain,bent:false}),bent=new ChunkRun(s,def,{...plain,bent:true});
  rigid.to(2.5);bent.to(2.5);
  const rv=inspectPlate(mockView(def,'rigid',rigid),near,1200);
  const btv=inspectPlate(mockView(def,'bent',bent),near,1200);
  assert.equal(rv.hasSim,false);assert.equal(rv.strain,0);assert.equal(rv.tearLimit,null);assert.ok(rv.note&&rv.note.includes('Rigid'));
  assert.equal(btv.hasSim,false);assert.equal(btv.tearLimit,null);assert.ok(btv.note&&btv.note.includes('Bent'));
});

test('inspectPlate identifies Ship vs Station and stays finite on Slow collision',()=>{
  const def=scenarios.collision,s=hull(def),live=new LiveRun(s,def,plain);
  const v=mockView(def,'live',live);
  // Both bodies start away from the origin. The station is also rotated.
  live.to(.1);
  for(const [i,h] of s.hulls.entries()){
    const info=inspectPlate(v,h.firstQuad);
    assert.ok(Math.abs(info.move-.1*Math.hypot(...def.hulls[i].v))<1e-4);
    assert.equal(inspectPlate(v,h.firstQuad,2400).move,2*info.move);
  }
  live.to(3);
  const shipInfo=inspectPlate(v,0,1200);
  const stationInfo=inspectPlate(v,s.hulls[1].firstQuad,1200);
  assert.match(shipInfo.zone,/^Ship · /);
  assert.match(stationInfo.zone,/^Station · /);
  assert.ok(Number.isFinite(shipInfo.strain)&&Number.isFinite(shipInfo.distance));
  assert.ok(Number.isFinite(stationInfo.strain)&&Number.isFinite(stationInfo.distance));
});

test('splitBefore binary search matches exact tear event time',()=>{
  const def=scenarios.collision,s=hull(def),live=new LiveRun(s,def,plain);
  live.to(4);
  const ev=live.sim.events[0];
  assert.ok(ev,'expected tear event');
  assert.equal(splitBefore(live.sim.events,ev.other,ev.time-0.01),false);
  assert.equal(splitBefore(live.sim.events,ev.other,ev.time),true);
  assert.equal(splitBefore(live.sim.events,ev.other,ev.time+1),true);
});

test('all Q plates match status and tearLimit across Live frontier, rewound Live, and Baked',()=>{
  for(const name of ['reactor','strike']){
    const def=scenarios[name],s=hull(def);
    const fresh0=new LiveRun(s,def,plain);fresh0.to(0);
    const live=new LiveRun(s,def,plain);live.to(1.8);
    const baked=new BakedRun(s,def,plain);while(!baked.bake(1e9));
    const fv0=mockView(def,'live',fresh0),lv=mockView(def,'live',live),bv=mockView(def,'baked',baked);

    // 1. Baked at t=0 must match fresh Live at t=0 for EVERY plate (no future tear0/yieldAt leak!).
    baked.to(0);
    for(let i=0;i<s.Q;i++){
      const a=inspectPlate(fv0,i,1200),b=inspectPlate(bv,i,1200);
      assert.equal(b.status,a.status,`${name} t=0 plate ${i} status ${b.status} != ${a.status}`);
      assert.equal(b.tearLimit,a.tearLimit,`${name} t=0 plate ${i} tearLimit ${b.tearLimit} != ${a.tearLimit}`);
    }

    // 2. Capture Live frontier at t=1.8, then advance to t=3.0 and rewind to t=1.8, and compare against Baked at t=1.8.
    const frontier=[];
    for(let i=0;i<s.Q;i++)frontier.push(inspectPlate(lv,i,1200));
    live.to(3.0);live.to(1.8);
    baked.to(1.8);
    let yieldedCount=0,tornCount=0,overLimitUntorn=0;
    for(let i=0;i<s.Q;i++){
      const f=frontier[i],r=inspectPlate(lv,i,1200),b=inspectPlate(bv,i,1200);
      assert.equal(r.status,f.status,`${name} plate ${i} rewind status ${r.status} != frontier ${f.status}`);
      assert.equal(r.tornSeams,f.tornSeams,`${name} plate ${i} rewind seams ${r.tornSeams} != frontier ${f.tornSeams}`);
      assert.equal(r.tearTime,f.tearTime);
      assert.equal(b.tearTime,f.tearTime);
      assert.equal(f.tearTime!==null,f.tornSeams>0);
      assert.equal(b.status,f.status,`${name} plate ${i} baked status ${b.status} != frontier ${f.status}`);
      assert.equal(b.tornSeams,f.tornSeams,`${name} plate ${i} baked seams ${b.tornSeams} != frontier ${f.tornSeams}`);
      if(f.status==='Yielded')yieldedCount++;
      if(f.status==='Torn'||f.status==='Detached')tornCount++;
      if((f.status==='Intact'||f.status==='Yielded')&&f.strain>f.tearLimit+.02)overLimitUntorn++;
    }
    assert.ok(yieldedCount>20&&tornCount>20,`${name} expected both Yielded (${yieldedCount}) and Torn (${tornCount})`);
    assert.ok(overLimitUntorn<=3,`${name} had ${overLimitUntorn} untorn plates with strain > tearLimit + 2%`);
  }
});

test('rankHotPlates puts the worst drawn plates first and agrees with the inspector',()=>{
  const def=scenarios.strike,s=hull(def),run=new LiveRun(s,def,plain),v=mockView(def,'live',run);
  const pose=()=>v.skin.pose({x:run.x,q:run.q,N:run.N,origin:run.origin,heat:run.heat});
  run.to(0);pose();
  assert.deepEqual(rankHotPlates(v),[],'nothing is strained at rest');
  run.to(3);pose();
  const hot=rankHotPlates(v),all=rankHotPlates(v,{limit:s.Q});
  assert.equal(hot.length,5);
  assert.deepEqual(hot,all.slice(0,5));
  for(let i=1;i<all.length;i++)assert.ok(all[i-1].score>=all[i].score);
  for(const {plate,score} of all.slice(0,20)){
    const info=inspectPlate(v,plate);
    assert.ok(Math.abs(score-info.strain/info.tearLimit)<1e-9,`plate ${plate}: ${score} vs card`);
  }
  // Rewinding ranks what is shown, not the solver's frontier.
  run.to(1);pose();const before=rankHotPlates(v);
  assert.notDeepEqual(before,hot);
  run.to(3);pose();run.to(1);pose();
  assert.deepEqual(rankHotPlates(v),before);
});

test('rankHotPlates lists the first torn plates in Tears mode, on Live and Baked alike',()=>{
  for(const name of ['reactor','salvo','collision']){
    const def=scenarios[name],s=hull(def),run=new LiveRun(s,def,plain),v=mockView(def,'live',run);
    run.to(2.5);v.skin.bays.fill(1);
    const list=rankHotPlates(v,{mode:'tears',limit:s.Q}),first=run.sim.events[0];
    assert.equal(list[0].time,first.time,name);
    for(const {plate,time} of list)assert.equal(inspectPlate(v,plate).tearTime,time);
    for(let i=1;i<list.length;i++)assert.ok(list[i-1].time<=list[i].time);
    const torn=Array.from({length:s.Q},(_,i)=>i).filter(i=>inspectPlate(v,i).tornSeams>0);
    assert.deepEqual(list.map(p=>p.plate).sort((a,b)=>a-b),torn,`${name}: the list is exactly the torn plates`);
    // Before the first tear it falls back to strain, also when the tape already knows better.
    run.to(first.time-.02);
    assert.ok(rankHotPlates(v,{mode:'tears'}).every(p=>p.mode==='strain'));
    const baked=new BakedRun(s,def,plain);while(!baked.bake(1e9));
    baked.to(2.5);const bv=mockView(def,'baked',baked);bv.skin.bays.fill(1);
    assert.deepEqual(rankHotPlates(bv,{mode:'tears'}),list.slice(0,5));
  }
});

test('A/B uses first seam time, scales seconds and metres, and never counts a pre-cut gap as a tear',()=>{
  const def=scenarios.reactor,s=hull(def),live=new LiveRun(s,def,plain);
  const a=mockView(def,'live',live);
  live.to(2);
  a.skin.bays.fill(1);
  const first=live.sim.events[0];
  const neighbour=rankHotPlates(a,{mode:'tears',limit:s.Q}).find(p=>p.time===first.time&&p.plate!==first.quad);
  assert.ok(neighbour,'the same tear opened a neighbouring plate');
  const i=neighbour.plate,info=inspectPlate(a,i,2400);
  assert.equal(info.tearTime,first.time*2);
  assert.ok(info.move>0);
  for(const tech of ['rigid','bent']){
    const run=new ChunkRun(s,def,{...plain,bent:tech==='bent'}),b=mockView(def,tech,run);
    run.to(2);
    const other=inspectPlate(b,i,2400),ab=plateDelta(info,other),ba=plateDelta(other,info);
    assert.equal(other.tearTime,null);
    assert.equal(ab.only,'A');assert.equal(ba.only,'B');assert.equal(ab.tear,null);
    for(const metric of ['strain','move','heat']){
      assert.equal(ab[metric],other[metric]-info[metric]);
      assert.ok(ba[metric]===-ab[metric]);
    }
    const gap=Array.from({length:s.Q},(_,j)=>inspectPlate(b,j)).find(p=>p.tornSeams>0);
    assert.equal(gap.status,'Section seam');assert.equal(gap.tearTime,null);
  }
  live.to(first.time-.001);
  const before=inspectPlate(a,i);
  assert.equal(before.tearTime,null,'the tape knows the future but the card does not');
  assert.equal(plateDelta(info,before),null,'no deltas during catch-up');
  live.to(first.time);
  assert.equal(inspectPlate(a,i).tearTime,first.time);
  live.to(0);
  assert.equal(inspectPlate(a,i).move,0);
});

test('A/B distinguishes equal tear times, later tears, intact steel and hidden plates',()=>{
  const def=scenarios.well,s=hull(def),run=new ChunkRun(s,def,plain),v=mockView(def,'rigid',run);
  run.to(0);
  const i=run.well.outer.indexOf(Math.min(...run.well.outer)),a=inspectPlate(v,i);
  assert.deepEqual(plateDelta(a,a),{strain:0,move:0,heat:0,tear:null,only:null});
  assert.equal(plateDelta(a,inspectPlate(v,i+1)),null);
  const torn={...a,tearTime:.5},later={...a,tearTime:.75};
  assert.equal(plateDelta(torn,torn).tear,0);
  assert.equal(plateDelta(torn,later).tear,.25);
  assert.equal(plateDelta(later,torn).tear,-.25);
  const corners=Array.from(s.quads.slice(i*4,i*4+4),n=>s.rest[n*3]);
  const min=Math.min(...corners),max=Math.max(...corners);
  assert.ok(max>min);
  const clipped=inspectPlate(v,i,1200,[1,0,0,min-1]);
  assert.equal(clipped.hidden,'Clipped');assert.equal(plateDelta(a,clipped),null);
  assert.equal(inspectPlate(v,i,1200,[1,0,0,(min+max)/2]).hidden,null);
  run.to(3);
  const gone=inspectPlate(v,i);
  assert.equal(gone.hidden,'Swallowed');assert.equal(plateDelta(gone,gone),null);
  run.to(0);assert.equal(inspectPlate(v,i).hidden,null);
});

test('a well can swallow just the part left by Cutaway in one view',()=>{
  const s={quads:[0,1,2,3],rest:[0,-1,0, 3,-1,0, 3,1,0, 0,1,0]};
  const well={cut:t=>t,outer:[Math.sqrt(10)],contains:(x,y,z,r)=>Math.hypot(x,y,z)<r};
  const a={s,run:{well,t:1}},b={s,run:{well,t:2}},cut=[1,0,0,1];
  assert.equal(hiddenPlate(a,0,cut),null);
  assert.equal(hiddenPlate(b,0,cut),'Clipped');
  assert.equal(hiddenPlate(b,0,[1,0,0,2]),null,'a new corner lies outside the sphere');
  assert.equal(hiddenPlate(b,0,null),null);
});

test('rankHotPlates skips closed bays, steel behind the cut and steel the well took',()=>{
  const def=scenarios.well,s=hull(def),run=new LiveRun(s,def,plain),v=mockView(def,'live',run);
  run.to(4);
  assert.ok(rankHotPlates(v,{limit:s.Q}).every(p=>s.kind[p.plate]===KIND.shell||s.kind[p.plate]===KIND.cap),'closed bays hide decks');
  v.skin.bays.fill(1);
  const all=rankHotPlates(v,{limit:s.Q});
  assert.ok(all.some(p=>s.kind[p.plate]!==KIND.shell&&s.kind[p.plate]!==KIND.cap));
  const r=run.well.cut(4);
  assert.ok(r>50&&all.every(p=>run.well.outer[p.plate]>=r));
  const cut=rankHotPlates(v,{cut:[0,0,1,-7.5],limit:s.Q});
  assert.ok(cut.length&&cut.every(p=>s.centre[p.plate*3+2]<=-7.4));
  const rigid=new ChunkRun(s,def,{...plain,bent:false}),bent=new ChunkRun(s,def,{...plain,bent:true});
  rigid.to(4);bent.to(4);
  assert.deepEqual(rankHotPlates(mockView(def,'rigid',rigid)),[]);
  assert.equal(rankHotPlates(mockView(def,'bent',bent),{mode:'tears'})[0].mode,'strain');
});
