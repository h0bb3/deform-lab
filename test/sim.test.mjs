import test from 'node:test';
import assert from 'node:assert/strict';
import {buildHull,merge} from '../src/structure.js';
import {Sim} from '../src/sim.js';
import {Skin} from '../src/skin.js';
import {LiveRun,BakedRun} from '../src/runs.js';
import {ChunkRun} from '../src/chunks.js';
import {buildDamageCsv} from '../src/damage.js';
import {Effects} from '../src/fx.js';
import {scenarios} from '../src/scenarios.js';

const hull=def=>merge((def?.hulls??[{design:'ship'}]).map(h=>buildHull({design:h.design,tier:'low'})));
const plain={strength:1,ductility:1,energy:1};
const total=a=>a.reduce((x,y)=>x+y,0);
const push=sim=>{const p=[0,0,0];for(let i=0;i<sim.N;i++)for(let c=0;c<3;c++)p[c]+=sim.m[i]*sim.v[i*3+c];return p;};
const finite=run=>{for(let i=0;i<run.N*3;i++)if(!Number.isFinite(run.x[i]))return false;return true;};

test('a hull left alone stays whole and still',()=>{
  for(const design of ['ship','spine']){
    const s=merge([buildHull({design,tier:'low'})]),sim=new Sim(s);sim.advance(480);
    assert.equal(sim.tears,0,`${design} tore at rest`);
    let most=0;for(let i=0;i<sim.N*3;i++)most=Math.max(most,Math.abs(sim.x[i]-s.rest[i]));
    assert.ok(most<.01,`${design} moved ${most} m`);
  }
});
test('collision tears only after impact, independent of step chunking, and rewound tear count matches events',()=>{
  const def=scenarios.collision,s=hull(def);
  const runWith=chunks=>{
    const r=new LiveRun(s,def,plain);
    let left=720,i=0;
    while(left>0){const k=Math.min(left,chunks[i++%chunks.length]);r.run(k);left-=k;}
    return r;
  };
  const a=runWith([1,3,5,7,2,11]),b=runWith([16]),c=runWith([48]);
  const first=a.sim.events.find(e=>e.type==='tear');
  assert.ok(first,'expected a tear event');
  assert.ok(first.time>=a.sim.firstHit,`first tear ${first.time} before impact ${a.sim.firstHit}`);
  assert.equal(a.sim.tears,b.sim.tears);assert.equal(a.sim.tears,c.sim.tears);
  assert.equal(b.sim.events[0].time,first.time);assert.equal(c.sim.events[0].time,first.time);
  assert.deepEqual(a.sim.x.subarray(0,a.sim.N*3),b.sim.x.subarray(0,b.sim.N*3));
  assert.deepEqual(a.sim.x.subarray(0,a.sim.N*3),c.sim.x.subarray(0,c.sim.N*3));
  const atFirst=Math.ceil((first.time+1e-6)*1000)/1000;
  b.to(atFirst);
  const exact=b.sim.events.filter(e=>e.time<=atFirst+1e-9).length;
  assert.equal(b.tears,exact);assert.ok(exact>=1&&exact<b.sim.tears);
});
for(const name of ['strike','twist','reactor'])test(name+' tears the hull and keeps its mass',()=>{
  const def=scenarios[name],s=hull(def),run=new LiveRun(s,def,plain),mass=total([...run.sim.m.subarray(0,run.sim.N)]);
  run.to(6);
  assert.ok(run.sim.tears>20,`${run.sim.tears} tears`);assert.ok(finite(run));
  assert.ok(Math.abs(total([...run.sim.m.subarray(0,run.sim.N)])/mass-1)<1e-6);
});
test('two hulls that meet keep their momentum, and stick more than they bounce',()=>{
  const def=scenarios.collision,s=hull(def),run=new LiveRun(s,def,plain),{sim}=run;
  const mass=total([...sim.m.subarray(0,sim.N)]),before=push(sim);
  // Speed at which the two whole hulls close in on each other.
  const cut=s.hulls[1].firstNode,speed=()=>{let a=0,b=0,A=0,B=0;for(let i=0;i<sim.N;i++){const m=sim.m[i];if(sim.origin[i]<cut){a+=m*sim.v[i*3];A+=m;}else{b+=m*sim.v[i*3];B+=m;}}return a/A-b/B;};
  const closing=speed();run.to(8);const after=push(sim),left=speed();
  for(let c=0;c<3;c++)assert.ok(Math.abs(after[c]-before[c])/mass<.05,`drift ${(after[c]-before[c])/mass} m/s`);
  assert.ok(left<closing*.75&&left>-closing*.15,`closing ${closing.toFixed(1)} m/s, then ${left.toFixed(1)}`);
});
test('the same start gives the same wreck',()=>{
  const go=()=>{const def=scenarios.reactor,run=new LiveRun(hull(def),def,plain);run.to(2);return run;};
  const a=go(),b=go();assert.equal(a.sim.tears,b.sim.tears);assert.deepEqual(a.sim.x.subarray(0,a.N*3),b.sim.x.subarray(0,b.N*3));
});
test('a stronger hull tears less',()=>{
  const def=scenarios.reactor,go=strength=>{const r=new LiveRun(hull(def),def,{...plain,strength});r.to(2);return r.sim.tears;};
  const weak=go(.6),strong=go(2.5);assert.ok(strong<weak,`${strong} against ${weak}`);
});
test('time runs backwards from the tape',()=>{
  const def=scenarios.strike,run=new LiveRun(hull(def),def,plain);
  run.to(1);const then=run.x.slice(0,run.N*3),n=run.N;run.to(3);run.to(1);
  assert.equal(run.N>=n,true);let most=0;for(let i=0;i<n*3;i++)most=Math.max(most,Math.abs(run.x[i]-then[i]));
  assert.ok(most<1.5,`off by ${most.toFixed(2)} m`);
});
test('baked playback follows the solver',()=>{
  const def=scenarios.strike,s=hull(def),live=new LiveRun(s,def,plain),baked=new BakedRun(s,def,plain);
  while(!baked.bake(1e9));live.to(2);baked.to(2);
  let sum=0;const n=Math.min(live.N,baked.N);for(let i=0;i<n*3;i++)sum+=(live.x[i]-baked.x[i])**2;
  assert.ok(Math.sqrt(sum/n)<2,`rms ${Math.sqrt(sum/n).toFixed(2)} m`);
});
for(const name in scenarios)for(const bent of [false,true])test(`${bent?'bent':'rigid'} sections play ${name}`,()=>{
  const def=scenarios[name],s=hull(def),run=new ChunkRun(s,def,{...plain,bent}),skin=new Skin(s,run.N);
  for(const t of [-1,0,.5,2,6]){run.to(t);assert.ok(finite(run),`t=${t}`);skin.pose({x:run.x,q:run.q,N:run.N,origin:run.origin,heat:run.heat});}
  assert.ok(skin.opened.length>10);
  for(const v of skin.nodes)if(!Number.isFinite(v))assert.fail('bone is not a number');
});

test('every effect fills its slot, through the late charges too',()=>{
  const def=scenarios.reactor,run=new LiveRun(hull(def),def,plain),fx=new Effects({},{sparks:300,plates:60,puffs:80});
  run.to(6);assert.ok(run.gas.flash.filter(f=>f.time>2.5).length>=2);
  for(const f of run.gas.flash){assert.equal(f.at.length,3);fx.blast(f.at,[0,0,0],f.time,f.energy);}
  assert.throws(()=>fx.spark([0,0,0,9],[0,0,0],1,1,1));
});
test('a broken hull does not pass through itself',()=>{
  const def=scenarios.strike,s=hull(def),run=new LiveRun(s,def,plain);
  for(const t of [10,12,14]){
    run.to(t);let close=0;const x=run.sim.x,o=run.sim.origin,X=i=>s.rest[o[i]*3];
    for(let i=0;i<run.N;i++)if(X(i)<-250)for(let j=0;j<run.N;j++)if(X(j)>150&&Math.hypot(x[i*3]-x[j*3],x[i*3+1]-x[j*3+1],x[i*3+2]-x[j*3+2])<12)close++;
    assert.ok(close<12,`${close} points inside each other at ${t} s`);
  }
});
test('going back brings the old tear count back',()=>{
  const def=scenarios.strike,run=new LiveRun(hull(def),def,plain);run.to(3);const n=run.tears;run.to(-1);assert.equal(run.tears,0);run.to(3);assert.equal(run.tears,n);
});
test('baked and rewound playback keep the bay gas pressure of that moment',()=>{
  const def=scenarios.reactor,s=hull(def),live=new LiveRun(s,def,plain),baked=new BakedRun(s,def,plain);
  while(!baked.bake(1e9));
  assert.ok(Math.max(...baked.gas.p)<1e3,'post-bake gas pressure has already vented');
  for(const t of [.2,.5,3.2]){
    live.to(t);baked.to(t);
    const topLive=Math.max(...live.p),topBaked=Math.max(...baked.p);
    assert.ok(topLive>2e5,`live pressure ${topLive} at ${t} s`);
    assert.ok(Math.abs(topBaked-topLive)/topLive<.25,`baked ${topBaked} vs live ${topLive} at ${t} s`);
  }
  live.to(6);live.to(.2);
  assert.ok(Math.max(...live.p)>1e6,'rewound live run lost gas pressure');
});
test('damage telemetry tracks tears, strain and spread across Live, Baked, Bent and Rigid',()=>{
  const def=scenarios.reactor,s=hull(def);
  const live=new LiveRun(s,def,plain),baked=new BakedRun(s,def,plain);
  const bent=new ChunkRun(s,def,{...plain,bent:true}),rigid=new ChunkRun(s,def,{...plain,bent:false});
  assert.deepEqual(live.damageAt(-1),{t:-1,tears:0,strain:0,meanStrain:0,spread:1});
  assert.deepEqual(live.damageAt(0),{t:0,tears:0,strain:0,meanStrain:0,spread:1});
  live.to(3);
  const ls=live.damageSeries();
  assert.ok(ls.length>20,'expected dense live series');
  for(let i=1;i<ls.length;i++)assert.ok(ls[i].t>ls[i-1].t,'monotonic time');
  const d3=live.damageAt(3);
  assert.equal(d3.tears,live.sim.tears);assert.ok(d3.tears>100&&d3.strain>.2&&d3.meanStrain>0&&d3.spread>1);
  // Rewinding preserves solved history and matches exact tear count at first tear.
  const first=live.sim.events.find(e=>e.type==='tear'),atFirst=Math.ceil((first.time+1e-6)*1000)/1000;
  live.to(atFirst);
  assert.equal(live.damageAt(atFirst).tears,live.tears);
  assert.ok(live.tears>=1&&live.tears<d3.tears);
  assert.ok(live.damageSeries().at(-1).t>=2.99,'rewinding must not drop solved history');
  // Baked spans the entire clip and agrees with Live at t=2.
  while(!baked.bake(1e9));
  const bs=baked.damageSeries();
  assert.ok(bs.at(-1).t>=def.end-1e-3,'baked series covers clip end');
  const lb2=live.damageAt(2),bb2=baked.damageAt(2);
  assert.equal(bb2.tears,lb2.tears);
  assert.ok(Math.abs(bb2.strain-lb2.strain)<.15,`baked strain ${bb2.strain} vs live ${lb2.strain}`);
  assert.ok(Math.abs(bb2.spread-lb2.spread)<.05,`baked spread ${bb2.spread} vs live ${lb2.spread}`);
  // Rigid has zero strain, high spread, and backfills intermediate points on a direct jump.
  rigid.to(-1);rigid.to(5);
  const rs=rigid.damageSeries(),r5=rigid.damageAt(5);
  assert.ok(rs.length>=10,`rigid backfill expected >=10, got ${rs.length}`);
  assert.equal(r5.tears,0);assert.equal(r5.strain,0);assert.equal(r5.meanStrain,0);assert.ok(r5.spread>3,`rigid spread ${r5.spread}`);
  rigid.to(1);assert.ok(rigid.damageSeries().at(-1).t>=4.99);
  // Bent deforms plates (non-zero strain), backfills on a direct jump, and restores exact final pose.
  bent.to(-1);bent.to(5);
  const b5=bent.damageAt(5),bentRef=new ChunkRun(s,def,{...plain,bent:true});
  bentRef.to(5);
  assert.ok(bent.damageSeries().length>=10);
  assert.equal(b5.tears,0);assert.ok(b5.strain>.2&&b5.spread>1.2);
  assert.deepEqual(bent.x,bentRef.x);
  // Jumping to the end and rewinding to 0.4 s matches a direct open at 0.4 s for both Bent and Rigid.
  for(const isBent of [true,false]){
    const jumped=new ChunkRun(s,def,{...plain,bent:isBent}),direct=new ChunkRun(s,def,{...plain,bent:isBent});
    jumped.to(-1);jumped.to(def.end);jumped.to(.4);
    direct.to(-1);direct.to(.4);
    const dj=jumped.damageAt(.4),dd=direct.damageAt(.4);
    assert.ok(Math.abs(dj.strain-dd.strain)<1e-6,`bent=${isBent} jumped strain ${dj.strain} vs direct ${dd.strain}`);
    assert.ok(Math.abs(dj.spread-dd.spread)<1e-6,`bent=${isBent} jumped spread ${dj.spread} vs direct ${dd.spread}`);
  }
  // Collision with spine corner quads stays finite across all techniques.
  const cdef=scenarios.collision,cs=hull(cdef);
  for(const run of [new LiveRun(cs,cdef,plain),new ChunkRun(cs,cdef,{...plain,bent:true}),new ChunkRun(cs,cdef,{...plain,bent:false})]){
    run.to(-1);run.to(3);
    const d=run.damageAt(3);
    for(const k of ['tears','strain','meanStrain','spread'])assert.ok(Number.isFinite(d[k]),`non-finite ${k}`);
  }
});
test('material presets stay finite and separate brittle Glass from Armour and ductile Alloy',()=>{
  const def=scenarios.reactor,s=hull(def);
  const runPreset=(strength,ductility)=>{
    const r=new LiveRun(s,def,{strength:2**((strength-50)/25),ductility:2**((ductility-50)/30),energy:1});
    r.to(2);
    assert.ok(finite(r),`preset ${strength}/${ductility} produced non-finite coords`);
    return r;
  };
  const steel=runPreset(50,50),armour=runPreset(80,45),glass=runPreset(40,12),alloy=runPreset(28,82);
  assert.ok(glass.sim.tears>steel.sim.tears,`glass ${glass.sim.tears} should tear more than steel ${steel.sim.tears}`);
  assert.ok(steel.sim.tears>armour.sim.tears,`steel ${steel.sim.tears} should tear more than armour ${armour.sim.tears}`);
  assert.ok(glass.sim.tears>alloy.sim.tears,`brittle glass ${glass.sim.tears} should tear more than ductile alloy ${alloy.sim.tears}`);
  assert.ok(alloy.damageAt(2).strain>armour.damageAt(2).strain,`ductile alloy strain ${alloy.damageAt(2).strain} should exceed armour ${armour.damageAt(2).strain}`);
});
test('buildDamageCsv formats single and A/B series cleanly without clamping past solved end',()=>{
  const def=scenarios.reactor,s=hull(def);
  const live=new LiveRun(s,def,plain),bent=new ChunkRun(s,def,{...plain,bent:true}),baked=new BakedRun(s,def,plain);
  live.to(2);bent.to(2);while(!baked.bake(1e9));
  const entry=(tech,run)=>({tech,hasSim:Boolean(run.sim),series:run.damageSeries(),at:t=>run.damageAt(t)});
  // Single Live view
  const csv1=buildDamageCsv([entry('live',live)],1);
  const rows1=csv1.trim().split('\n');
  assert.equal(rows1[0],'time_s,tears,peak_strain,spread');
  assert.ok(rows1.length>20);
  let prevT=-1;
  for(let i=1;i<rows1.length;i++){
    const c=rows1[i].split(',');
    assert.equal(c.length,4);
    const t=+c[0];assert.ok(t>prevT,`non-monotonic time ${t} <= ${prevT}`);prevT=t;
    assert.match(c[1],/^\d+$/);assert.ok(Number.isFinite(+c[2])&&Number.isFinite(+c[3]));
  }
  // Length scaling doubles time_s while keeping damage columns identical.
  const csv2=buildDamageCsv([entry('live',live)],2).trim().split('\n');
  assert.equal(csv2.length,rows1.length);
  const last1=rows1.at(-1).split(','),last2=csv2.at(-1).split(',');
  assert.ok(Math.abs(+last2[0]-+last1[0]*2)<1e-3);
  assert.deepEqual(last2.slice(1),last1.slice(1));
  // Single Bent view leaves tears column empty.
  const bentRows=buildDamageCsv([entry('bent',bent)],1).trim().split('\n');
  assert.equal(bentRows[0],'time_s,tears,peak_strain,spread');
  assert.equal(bentRows.at(-1).split(',')[1],'');
  assert.ok(+bentRows.at(-1).split(',')[2]>0);
  // A/B Live vs Bent merges timestamps and leaves bent_tears empty.
  const abRows=buildDamageCsv([entry('live',live),entry('bent',bent)],1).trim().split('\n');
  assert.equal(abRows[0],'time_s,live_tears,live_peak_strain,live_spread,bent_tears,bent_peak_strain,bent_spread');
  assert.ok(abRows.length>=rows1.length);
  const abLast=abRows.at(-1).split(',');
  assert.equal(abLast.length,7);
  assert.equal(+abLast[1],live.sim.tears);
  assert.equal(abLast[4],'');
  assert.ok(+abLast[5]>0&&+abLast[6]>1);
  // A/B Live vs Bent at a sub-tick timestamp (2.003 s): last row must populate both views.
  const liveSub=new LiveRun(s,def,plain),bentSub=new ChunkRun(s,def,{...plain,bent:true});
  liveSub.to(2.003);bentSub.to(2.003);
  const subRows=buildDamageCsv([entry('live',liveSub),entry('bent',bentSub)],1).trim().split('\n');
  const subLast=subRows.at(-1).split(',');
  assert.equal(subLast.length,7);
  assert.ok(Math.abs(+subLast[0]-2.003)<1e-3);
  assert.equal(+subLast[1],liveSub.sim.tears);
  assert.ok(subLast[2]!==''&&subLast[3]!=='');
  assert.equal(subLast[4],'');
  assert.ok(+subLast[5]>0&&+subLast[6]>1);
  // A/B Live (to 2s) vs Baked (to 15s) leaves live columns blank after 2s.
  const lbRows=buildDamageCsv([entry('live',live),entry('baked',baked)],1).trim().split('\n');
  assert.equal(lbRows[0],'time_s,live_tears,live_peak_strain,live_spread,baked_tears,baked_peak_strain,baked_spread');
  const mid=lbRows.find(r=>+r.split(',')[0]>1.0&&+r.split(',')[0]<1.9).split(',');
  assert.ok(mid[1]!==''&&mid[4]!=='');
  const tail=lbRows.at(-1).split(',');
  assert.ok(+tail[0]>10);
  assert.deepEqual(tail.slice(1,4),['','','']);
  assert.ok(+tail[4]>0&&+tail[5]>0&&+tail[6]>1);
});
