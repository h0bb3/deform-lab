import {Vector3} from 'three';

// Use frame time, independent of the solver clock and the number of views.
export function stepOrbit(o,state,dt){
  if(state.orbitAuto){
    o.yaw+=dt*2*Math.PI/30;
    o.turnTime+=dt;
  }else if(!o.held&&o.angle==='quarter'&&state.playing&&state.pace==='cinematic'){
    o.idle+=dt;
  }
}

// A close bow view can be much too tight when the broadside comes around.
// Keep the pivot fixed and solve the frustum bounds for distance at this yaw.
export function turnDistance(points,pivot,back,fov,aspect){
  const right=new Vector3(0,1,0).cross(back).normalize(),up=back.clone().cross(right);
  const p=new Vector3(),tan=Math.tan(fov*Math.PI/360),w=tan*aspect*.92,h=tan*.8;
  let d=0;
  for(const q of points){
    p.copy(q).sub(pivot);
    d=Math.max(d,p.dot(back)+Math.max(460,Math.abs(p.dot(right))/w,Math.abs(p.dot(up))/h));
  }
  return d;
}
