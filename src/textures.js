import * as T from 'three';
import {random} from './util.js';

// Hull plating drawn once into a tile 160 m wide: relief as a normal in RG,
// tone in B, lit windows in A.
export function panels(size=1024){
  const r=random('plating'),H=new Float32Array(size*size).fill(1),tone=new Float32Array(size*size).fill(.5),lit=new Float32Array(size*size);
  const wrap=v=>((v%size)+size)%size;
  const fill=(buf,x,y,w,h,v,mode)=>{
    for(let b=0;b<h;b++)for(let a=0;a<w;a++){const k=wrap(y+b)*size+wrap(x+a);buf[k]=mode?buf[k]+v:v;}
  };
  const split=(x,y,w,h,depth)=>{
    const long=w>h?w/h:h/w;
    if(depth>0&&(Math.max(w,h)>150||r()<.86)&&Math.max(w,h)>26){
      const k=r.range(.3,.7);
      if(long>1.5?w>h:r()<.5){const c=Math.round(w*k);split(x,y,c,h,depth-1);split(x+c,y,w-c,h,depth-1);}
      else{const c=Math.round(h*k);split(x,y,w,c,depth-1);split(x,y+c,w,h-c,depth-1);}
      return;
    }
    const lift=r.range(-.5,.5),t=.5+(r()-.5)*(r()<.2?.95:.42);
    fill(H,x,y,w,h,1+lift);fill(tone,x,y,w,h,t);
    // Seam
    fill(H,x,y,w,1,.1);fill(H,x,y,1,h,.1);
    fill(tone,x,y,w,1,-.34,true);fill(tone,x,y,1,h,-.34,true);
    const kind=r();
    if(kind<.13&&w>20&&h>14){for(let b=4;b<h-4;b+=4)fill(H,x+4,y+b,w-8,2,.2);fill(tone,x+4,y+4,w-8,h-8,-.16,true);}
    else if(kind<.24&&w>22&&h>16){fill(H,x+5,y+5,w-10,h-10,1.8+lift);fill(tone,x+5,y+5,w-10,h-10,.07,true);}
    else if(kind<.33&&w>30&&h>12){
      // Rows of lit ports
      const rows=h>34?2:1;
      for(let q=0;q<rows;q++){
        const yy=y+Math.round(h*(q+1)/(rows+1));
        for(let a=6;a<w-7;a+=7){fill(H,x+a,yy,3,5,.3);if(r()<.7)fill(lit,x+a,yy,3,5,r.range(.4,1));}
      }
    }else if(kind<.42)for(let k=0;k<4;k++)fill(H,x+3+Math.floor(r()*Math.max(1,w-10)),y+3+Math.floor(r()*Math.max(1,h-10)),r.range(2,7)|0,r.range(2,7)|0,2.2+lift);
  };
  const half=size/2;
  for(const a of [0,half])for(const b of [0,half])split(a,b,half,half,7);
  // Stains run and fade across the plates.
  const px=new Uint8Array(size*size*4);
  const noise=field(size,r);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const k=y*size+x,dx=H[y*size+wrap(x+1)]-H[y*size+wrap(x-1)],dy=H[wrap(y+1)*size+x]-H[wrap(y-1)*size+x];
    px[k*4]=128-dx*52;px[k*4+1]=128-dy*52;
    px[k*4+2]=Math.max(0,Math.min(255,(tone[k]+(noise[k]-.5)*.42)*255));
    px[k*4+3]=lit[k]*255;
  }
  return texture(px,size);
}
// Tiling cloud noise.
function field(size,r){
  const out=new Float32Array(size*size);let sum=0;
  for(let o=3;o<9;o++){
    const n=1<<o,g=Float32Array.from({length:n*n},r),a=.62**(o-3);sum+=a;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const u=x/size*n,v=y/size*n,i=u|0,j=v|0;let f=u-i,h=v-j;f=f*f*(3-2*f);h=h*h*(3-2*h);
      const p=(a2,b2)=>g[(b2%n)*n+a2%n];
      out[y*size+x]+=a*((p(i,j)*(1-f)+p(i+1,j)*f)*(1-h)+(p(i,j+1)*(1-f)+p(i+1,j+1)*f)*h);
    }
  }
  for(let i=0;i<out.length;i++)out[i]/=sum;
  return out;
}
export function clouds(size=256){
  const a=field(size,random('a')),b=field(size,random('b')),c=field(size,random('c')),px=new Uint8Array(size*size*4);
  const stretch=v=>Math.max(0,Math.min(255,((v-.5)*2.1+.5)*255));
  for(let i=0;i<a.length;i++){px[i*4]=stretch(a[i]);px[i*4+1]=stretch(b[i]);px[i*4+2]=stretch(c[i]);px[i*4+3]=255;}
  return texture(px,size);
}
function texture(px,size){
  const t=new T.DataTexture(px,size,size);
  t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
  t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;
  return t;
}
export function lettering(){
  const c=document.createElement('canvas');c.width=1024;c.height=256;
  const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1024,256);
  g.fillStyle='#fff';g.font='700 200px "Arial Narrow", "Roboto Condensed", Arial, sans-serif';g.textBaseline='middle';
  g.fillText('ITHACA',30,136,960);
  const t=new T.CanvasTexture(c);t.anisotropy=8;return t;
}
