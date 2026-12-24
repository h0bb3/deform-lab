export const clamp=(x,a,b)=>x<a?a:x>b?b:x;
export const mix=(a,b,t)=>a+(b-a)*t;
export const smooth=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
// Small seeded generator: the same seed always breaks the same way.
export function random(seed){
  let h=2166136261;
  for(const c of String(seed)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}
  const next=()=>{
    h=h+0x6D2B79F5|0;
    let t=Math.imul(h^h>>>15,1|h);
    t=t+Math.imul(t^t>>>7,61|t)^t;
    return((t^t>>>14)>>>0)/4294967296;
  };
  next.range=(a,b)=>a+(b-a)*next();
  next.pick=list=>list[Math.floor(next()*list.length)];
  return next;
}
