import test from 'node:test';
import assert from 'node:assert/strict';
import {buildHull,merge} from '../src/structure.js';
import {LiveRun,BakedRun} from '../src/runs.js';
import {ChunkRun} from '../src/chunks.js';
import {scenarios} from '../src/scenarios.js';
import {inspectPlate} from '../src/inspect.js';
import {bayBreakdown} from '../src/damage.js';
import {step} from '../src/sim.js';
import {firstParting} from '../src/plate.js';

const hull=def=>merge(def.hulls.map(h=>buildHull({design:h.design,tier:'low'})));
const plain={strength:1,ductility:1,energy:1};

// Independent grouping of the card readings, including neighbours of the
// plate whose bar actually broke and detached plates with several torn seams.
function checkCard(run,rows,scale){
  const {s,def,sim,t}=run,card={s,def,run},all=Array.from({length:s.Q},(_,i)=>inspectPlate(card,i,1200*scale));
  assert.equal(rows.reduce((n,r)=>n+r.total,0),s.Q);
  for(const r of rows){
    const group=all.filter(p=>s.bay[p.index]===r.bay),left=group.filter(p=>!p.consumed);
    assert.ok(group.every(p=>p.bay===r.number));
    assert.equal(r.total,group.length);
    assert.equal(r.swallowed,group.length-left.length);
    assert.equal(r.torn,left.filter(p=>p.tearTime!==null).length);
    assert.equal(r.yielded,left.filter(p=>p.status==='Yielded').length);
    assert.equal(r.total,r.intact+r.yielded+r.torn+r.swallowed);
    if(r.plate!==null)assert.ok(left.some(p=>p.index===r.plate));
    if(r.firstPlate!==null)assert.equal(all[r.firstPlate].tearTime,r.firstTear);
    assert.equal(r.firstTear,group.map(p=>p.tearTime).filter(t=>t!==null).sort((a,b)=>a-b)[0]??null);
    if(!sim||!run.replayed&&run.ticks%2===0&&Math.abs(t-run.ticks*step)<1e-9){
      const peak=left.reduce((best,p)=>Math.max(best,p.stretch,p.compress),0);
      assert.equal(r.peak,peak);
      if(left.length){
        const p=all[r.peakPlate];
        assert.equal(Math.max(p.stretch,p.compress),peak);
        if(!r.torn)assert.equal(r.plate,p.index);
      }
    }
  }
}

for(const scene of ['salvo','well'])test(scene+' bays match Live, Baked, rewind and another lap down to the winning plate',()=>{
  const def=scenarios[scene],s=hull(def),live=new LiveRun(s,def,plain),baked=new BakedRun(s,def,plain);
  baked.bake(Infinity);
  const frames=new Map();
  for(const t of [0,.16,.5,1.0837,1.8,2.05,2.25,4.125,5]){
    live.to(t);baked.to(t);
    if(t===2.05)assert.equal(live.ticks,492,'land on the exact tick despite rounding');
    const rows=bayBreakdown(live,t,2);
    checkCard(live,rows,2);
    assert.deepEqual(bayBreakdown(baked,t,2),rows);
    if(!t)assert.ok(rows.every(r=>r.intact===r.total&&r.peak===0&&r.firstTear===null));
    frames.set(t,rows);
  }
  const last=frames.get(5);
  assert.ok(last.some(r=>r.yielded)&&last.some(r=>r.torn)&&last.some(r=>r.peak>0));
  assert.equal(last.some(r=>r.swallowed>0),scene==='well');
  if(scene==='well')assert.ok(last.some(r=>r.firstPlate!==null&&r.plate!==r.firstPlate),'first tear survives consumption');
  else for(const hit of def.hits)assert.ok(last.some(r=>r.firstTear!==null&&r.firstTear/2>hit.time&&r.firstTear/2<hit.time+.6));
  const {sim}=live,positions=sim.x.slice(),quads=sim.q.slice(),events=structuredClone(sim.events);
  for(const [t,rows] of [...frames].reverse().concat([...frames])){
    live.to(t);assert.deepEqual(bayBreakdown(live,t,2),rows);
  }
  for(const r of last)if(r.firstTear!==null){
    const time=r.firstTear/2;
    baked.to(time-.001);assert.equal(bayBreakdown(baked).find(x=>x.bay===r.bay).firstTear,null);
    baked.to(time);assert.equal(bayBreakdown(baked).find(x=>x.bay===r.bay).firstTear,time);
  }
  assert.deepEqual(sim.x,positions);assert.deepEqual(sim.q,quads);assert.deepEqual(sim.events,events);
});

test('a later split against a swallowed neighbour is not a new tear',()=>{
  const s={N:3,next:[1,-1,-1,-1],nextA:[0],nextB:[1]};
  const sim={s,parent:[-1,-1,-1,0],events:[{time:1,other:3}]};
  const run={q:[3,1,2,2,0,1],sim,t:3,well:{outer:[2,.5],cut:t=>t}};
  assert.equal(firstParting({s,run},0),null);
  run.well.outer[1]=1.5;
  assert.equal(firstParting({s,run},0),0,'remember a break that preceded consumption');
});

test('bay order is bow to stern on each body with the inspector’s local numbering',()=>{
  const def=scenarios.collision,s=hull(def),run=new LiveRun(s,def,plain);
  run.to(2.5);
  const rows=bayBreakdown(run);
  for(const [k,h] of s.hulls.entries()){
    const group=rows.filter(r=>r.body===(k?'Station':'Ship'));
    assert.equal(group.length,h.bays);
    group.forEach((r,i)=>{
      assert.equal(r.number,h.bays-i);assert.equal(r.bay,h.firstBay+r.number-1);
    });
  }
  checkCard(run,rows,1);
});

test('pre-cut seams never count as yield or fracture, only Bent strains and both lose steel',()=>{
  const def=scenarios.well,s=hull(def);
  for(const bent of [false,true]){
    const run=new ChunkRun(s,def,{...plain,bent});
    run.to(3);
    const rows=bayBreakdown(run);
    assert.ok(rows.every(r=>r.torn===0&&r.yielded===0&&r.firstTear===null&&r.firstPlate===null));
    assert.equal(rows.some(r=>r.peak>0),bent);assert.ok(rows.some(r=>r.swallowed>0));
    checkCard(run,rows,1);
    run.to(-.1);assert.ok(bayBreakdown(run).every(r=>!r.peak&&!r.swallowed));
  }
});
