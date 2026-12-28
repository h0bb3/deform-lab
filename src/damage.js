// Lightweight damage telemetry shared across all four techniques.
// Pure read-only queries over node positions and plate connectivity so the
// simulation stays bit-for-bit identical.
import {firstParting,plateStrain} from './plate.js';

// Live extrapolates between ticks and the two tapes interpolate different
// keyframes. Keep the winning plate and absolute strain per bay at 120 Hz.
// A plate the well can take between samples competes separately.
export function sampleBayPeaks(sim,t,span){
  const {s,well,x,q}=sim,view={s,run:{x,q,sim,t}};
  const radius=well?.cut(t),next=well?.cut(t+span);
  const pairs=new Array(s.bays*2).fill(-1);
  for(let i=0;i<s.Q;i++){
    if(well&&well.outer[i]<radius)continue;
    const strain=plateStrain(view,i,true),j=s.bay[i]*2;
    if(well&&well.outer[i]<next)pairs.push(i,strain);
    else if(strain>pairs[j+1]){pairs[j]=i;pairs[j+1]=strain;}
  }
  return pairs;
}

// Count material, including the inside of closed bays. Cutaway only affects
// selection. Bay numbers start at the stern and restart on the station.
export function bayBreakdown(run,t=run.t,lengthScale=1){
  const {s,sim,well}=run,radius=well?.cut(t)??0;
  const view={s,run:sim?{sim,q:sim.q,t,well}:run};
  const rows=[],byBay=[];
  for(const h of s.hulls??[s]){
    for(let n=h.bays;n>0;n--){
      const bay=(h.firstBay??0)+n-1;
      const row={bay,number:n,body:h.design==='spine'?'Station':'Ship',
        total:0,intact:0,yielded:0,torn:0,swallowed:0,peak:0,peakPlate:null,
        firstTear:null,firstPlate:null,plate:null};
      byBay[bay]=row;rows.push(row);
    }
  }
  const winner=(i,strain)=>{
    const row=byBay[s.bay[i]];
    if(row.peakPlate===null||strain>row.peak||strain===row.peak&&i<row.peakPlate){
      row.peak=strain;row.peakPlate=i;
    }
  };
  const peaks=sim&&run.bayPeaksAt(t);
  if(peaks)for(let j=0;j<peaks.length;j+=2){
    const i=peaks[j];
    if(i>=0&&(!radius||well.outer[i]>=radius))winner(i,peaks[j+1]);
  }
  const first=new Array(s.bays).fill(Infinity),present=first.slice();
  for(let i=0;i<s.Q;i++){
    const b=s.bay[i],row=byBay[b],gone=radius&&well.outer[i]<radius;
    row.total++;
    const at=sim&&t>0?firstParting(view,i):null;
    if(at!==null){
      const event=sim.events[at],order=at*2+(event.quad===i?0:1);
      if(order<first[b]){
        first[b]=order;row.firstTear=event.time*lengthScale;row.firstPlate=i;
      }
      if(!gone&&order<present[b]){present[b]=order;row.plate=i;}
    }
    if(gone){row.swallowed++;continue;}
    if(at!==null)row.torn++;
    else if(sim&&t>0&&sim.yieldAt[i]>=0&&sim.yieldAt[i]<=t+1e-6)row.yielded++;
    else row.intact++;
    if(!peaks)winner(i,run.bent?plateStrain(view,i,true):0);
  }
  for(const row of rows)row.plate??=row.peakPlate;
  return rows;
}

const lenCache=new WeakMap();

export function plateLengths(s){
  let len=lenCache.get(s);
  if(len)return len;
  const x=s.rest,q=s.quads,Q=s.Q;
  len=new Float64Array(Q*2);
  for(let i=0;i<Q;i++){
    const o=i*4,a=q[o]*3,b=q[o+1]*3,c=q[o+2]*3,d=q[o+3]*3;
    const ux=(x[b]+x[c]-x[a]-x[d])*.5,uy=(x[b+1]+x[c+1]-x[a+1]-x[d+1])*.5,uz=(x[b+2]+x[c+2]-x[a+2]-x[d+2])*.5;
    const vx=(x[d]+x[c]-x[a]-x[b])*.5,vy=(x[d+1]+x[c+1]-x[a+1]-x[b+1])*.5,vz=(x[d+2]+x[c+2]-x[a+2]-x[b+2])*.5;
    len[i*2]=Math.sqrt(ux*ux+uy*uy+uz*uz);
    len[i*2+1]=Math.sqrt(vx*vx+vy*vy+vz*vz);
  }
  lenCache.set(s,len);
  return len;
}

export function spreadRef(s,x){
  let cx=0,cy=0,cz=0,n=0;
  for(let i=0;i<s.N;i+=5){const j=i*3;cx+=x[j];cy+=x[j+1];cz+=x[j+2];n++;}
  cx/=n||1;cy/=n||1;cz/=n||1;
  let a=0;
  for(let i=0;i<s.N;i+=5){
    const j=i*3,dx=x[j]-cx,dy=x[j+1]-cy,dz=x[j+2]-cz;
    a+=dx*dx+dy*dy+dz*dz;
  }
  return {wide:Math.sqrt(a)||1};
}

export function measureSpread(s,x,ref){
  let cx=0,cy=0,cz=0,n=0;
  for(let i=0;i<s.N;i+=5){const j=i*3;cx+=x[j];cy+=x[j+1];cz+=x[j+2];n++;}
  cx/=n||1;cy/=n||1;cz/=n||1;
  let a=0;
  for(let i=0;i<s.N;i+=5){
    const j=i*3,dx=x[j]-cx,dy=x[j+1]-cy,dz=x[j+2]-cz;
    a+=dx*dx+dy*dy+dz*dz;
  }
  return Math.sqrt(a)/ref.wide;
}

export function measureDamage(s,x,q,ref,tears=0,skipStrain=false,well,t){
  const spread=measureSpread(s,x,ref);
  if(skipStrain)return {tears,strain:0,meanStrain:0,spread};
  const len=plateLengths(s),Q=s.Q,cut=well?.cut(t)??0;
  let peak=0,sum=0,count=0;
  for(let i=0;i<Q;i++){
    if(cut&&well.outer[i]<cut)continue;
    const lu=len[i*2],lv=len[i*2+1];
    if(lu<1e-6||lv<1e-6)continue;
    const o=i*4,a=q[o]*3,b=q[o+1]*3,c=q[o+2]*3,d=q[o+3]*3;
    const ux=(x[b]+x[c]-x[a]-x[d])*.5,uy=(x[b+1]+x[c+1]-x[a+1]-x[d+1])*.5,uz=(x[b+2]+x[c+2]-x[a+2]-x[d+2])*.5;
    const vx=(x[d]+x[c]-x[a]-x[b])*.5,vy=(x[d+1]+x[c+1]-x[a+1]-x[b+1])*.5,vz=(x[d+2]+x[c+2]-x[a+2]-x[b+2])*.5;
    const su=Math.abs(Math.sqrt(ux*ux+uy*uy+uz*uz)/lu-1);
    const sv=Math.abs(Math.sqrt(vx*vx+vy*vy+vz*vz)/lv-1);
    const st=su>sv?su:sv;
    if(st>peak)peak=st;
    sum+=st;count++;
  }
  return {tears,strain:peak,meanStrain:count?sum/count:0,spread};
}

export function sampleSeries(series,t,exactTears=null){
  if(t<=0||!series.length)return {t,tears:exactTears??0,strain:0,meanStrain:0,spread:1};
  const last=series[series.length-1];
  if(t>=last.t)return {t,tears:exactTears??last.tears,strain:last.strain,meanStrain:last.meanStrain,spread:last.spread};
  let lo=0,hi=series.length-1;
  while(lo+1<hi){
    const m=(lo+hi)>>1;
    if(series[m].t<=t)lo=m;else hi=m;
  }
  const a=series[lo],b=series[hi],f=(t-a.t)/(b.t-a.t||1);
  return {
    t,
    tears:exactTears??Math.round(a.tears+(b.tears-a.tears)*f),
    strain:a.strain+(b.strain-a.strain)*f,
    meanStrain:a.meanStrain+(b.meanStrain-a.meanStrain)*f,
    spread:a.spread+(b.spread-a.spread)*f,
  };
}

export function buildDamageCsv(entries,lenScale=1){
  if(!entries?.length)return 'time_s,tears,peak_strain,spread\n';
  if(entries.length===1){
    const {hasSim,series}=entries[0];
    const lines=['time_s,tears,peak_strain,spread'];
    for(const p of series){
      lines.push(`${(p.t*lenScale).toFixed(4)},${hasSim?p.tears:''},${p.strain.toFixed(4)},${p.spread.toFixed(4)}`);
    }
    return lines.join('\n')+'\n';
  }
  const cols=['time_s'];
  for(const e of entries)cols.push(`${e.tech}_tears`,`${e.tech}_peak_strain`,`${e.tech}_spread`);
  const all=[];
  for(const e of entries)for(const p of e.series)all.push(p.t);
  all.sort((a,b)=>a-b);
  const times=[];
  for(const t of all)if(!times.length||t-times[times.length-1]>1e-4)times.push(t);
  const ends=entries.map(e=>e.series.length?e.series[e.series.length-1].t:-1);
  const lines=[cols.join(',')];
  for(const t of times){
    const row=[(t*lenScale).toFixed(4)];
    for(let i=0;i<entries.length;i++){
      const e=entries[i];
      if(!e.series.length||t>ends[i]+1/240+1e-4){row.push('','','');continue;}
      const d=e.at(t);
      row.push(e.hasSim?String(d.tears):'',d.strain.toFixed(4),d.spread.toFixed(4));
    }
    lines.push(row.join(','));
  }
  return lines.join('\n')+'\n';
}
