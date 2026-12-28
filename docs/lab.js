/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hu=0,Ac=1,Wu=2;var Tr=1,qu=2,Ls=3,ti=0,un=1,Qe=2,Qi=0,Ds=1,Er=2,Tc=3,Ec=4,ji=5;var ts=100,Xu=101,Yu=102,$u=103,Zu=104,Mo=200,Gn=201,Ju=202,Ku=203,Cc=204,Ns=205,Qu=206,ju=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,ad=214,Va=0,Ga=1,Ha=2,ws=3,Wa=4,qa=5,Xa=6,Ya=7,Rc=0,od=1,ld=2,Fn=0,Pc=1,Ic=2,Lc=3,Dc=4,Nc=5,Fc=6,Uc=7;var Oc=300,es=301,Fs=302,So=303,bo=304,As=1e3,Kn=1001,$a=1002,$e=1003,cd=1004;var Cr=1005;var Ve=1006,wo=1007;var Hn=1008;var An=1009,Bc=1010,kc=1011,Us=1012,Ao=1013,_n=1014,Tn=1015,En=1016,To=1017,Eo=1018,ns=1020,zc=35902,Vc=35899,Gc=1021,Hc=1022,Cn=1023,ui=1026,fi=1027,Wc=1028,Co=1029,Fi=1030,Ro=1031;var Po=1033,Rr=33776,Pr=33777,Ir=33778,Lr=33779,Io=35840,Lo=35841,Do=35842,No=35843,Fo=36196,Uo=37492,Oo=37496,Bo=37488,ko=37489,Dr=37490,zo=37491,Vo=37808,Go=37809,Ho=37810,Wo=37811,qo=37812,Xo=37813,Yo=37814,$o=37815,Zo=37816,Jo=37817,Ko=37818,Qo=37819,jo=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,Nr=36285,al=36286;var lr=2300,Za=2301,ka=2302,xc=2303,vc=2400,_c=2401,yc=2402;var hd=3200;var qc=0,ud=1,pi="",Sn="srgb",Zi="srgb-linear",cr="linear",ye="srgb";var za=7680;var dd=519,fd=512,pd=513,md=514,Fr=515,gd=516,xd=517,Xc=518,Yc=519,vd=35044,$c=35048;var Un="300 es",Ln=2e3,hr=2001;function fm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=ur("canvas");return i.style.display="block",i}var gu={},Ts=null;function Zc(...i){let t="THREE."+i.shift();Ts?Ts("log",t,...i):console.log(t,...i)}function yd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=yd(i);let t="THREE."+i.shift();if(Ts)Ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=yd(i);let t="THREE."+i.shift();if(Ts)Ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function or(...i){let t=i.join(" ");t in gu||(gu[t]=!0,Yt(...i))}function Md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sd={[Va]:Va,[Ha]:Xa,[Wa]:Wa,[ws]:qa,[Ga]:Ga,[Xa]:Ha,[Ya]:Ya,[qa]:ws},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,Ja=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function mm(i,t){return(i%t+t)%t}function Jl(i,t,e){return(1-e)*i+e*t}function bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gm(i,t){if(t.constructor===Float32Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xm(i,t){if(t.constructor===Float32Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ie=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==p||u!==f){let m=l*h+c*p+u*f+d*x;m<0&&(h=-h,p=-p,f=-f,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+h*o,c=c*g+p*o,u=u*g+f*o,d=d*g+x*o}else{l=l*g+h*o,c=c*g+p*o,u=u*g+f*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+u*d+l*p-c*h,t[e+1]=l*f+u*h+c*d-o*p,t[e+2]=c*f+u*p+o*h-l*d,t[e+3]=u*f-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d-h*p*f;break;case"YXZ":this._x=h*u*d+c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d+h*p*f;break;case"ZXY":this._x=h*u*d-c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d-h*p*f;break;case"ZYX":this._x=h*u*d-c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d+h*p*f;break;case"YZX":this._x=h*u*d+c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d-h*p*f;break;case"XZY":this._x=h*u*d-c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d+h*p*f;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new X,xu=new an,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],f=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],b=s[2],S=s[5],_=s[8];return r[0]=a*x+o*v+l*b,r[3]=a*m+o*M+l*S,r[6]=a*g+o*y+l*_,r[1]=c*x+u*v+d*b,r[4]=c*m+u*M+d*S,r[7]=c*g+u*y+d*_,r[2]=h*x+p*v+f*b,r[5]=h*m+p*M+f*S,r[8]=h*g+p*y+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,f=e*d+n*h+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new Jt,vu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var le=vm();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=ur("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_m=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var ym=0,tc=new X,hn=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Ve,a=Hn,o=Cn,l=An,c=i.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Ur(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Oc;hn.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,b=(g+1)/2,S=(u+h)/4,_=(d+x)/4,w=(f+m)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,d,h,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,p,f,x,m)}set(t,e,n,s,r,a,o,l,c,u,d,h,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*d,f=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*d,f=c*u,x=c*d;e[0]=h+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-f,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*d,f=c*u,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*d,f=o*u,x=o*d;e[0]=l*u,e[4]=f*c-p,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*u,e[4]=x-h*d,e[8]=f*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+f,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=a*u,e[9]=p*d-f,e[2]=f*d-p,e[6]=o*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,Sm)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Mi.crossVectors(n,yn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Mi.crossVectors(n,yn)),Mi.normalize(),ma.crossVectors(yn,Mi),s[0]=Mi.x,s[4]=ma.x,s[8]=yn.x,s[1]=Mi.y,s[5]=ma.y,s[9]=yn.y,s[2]=Mi.z,s[6]=ma.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],b=n[15],S=s[0],_=s[4],w=s[8],C=s[12],E=s[1],R=s[5],P=s[9],D=s[13],I=s[2],F=s[6],z=s[10],H=s[14],j=s[3],Y=s[7],K=s[11],U=s[15];return r[0]=a*S+o*E+l*I+c*j,r[4]=a*_+o*R+l*F+c*Y,r[8]=a*w+o*P+l*z+c*K,r[12]=a*C+o*D+l*H+c*U,r[1]=u*S+d*E+h*I+p*j,r[5]=u*_+d*R+h*F+p*Y,r[9]=u*w+d*P+h*z+p*K,r[13]=u*C+d*D+h*H+p*U,r[2]=f*S+x*E+m*I+g*j,r[6]=f*_+x*R+m*F+g*Y,r[10]=f*w+x*P+m*z+g*K,r[14]=f*C+x*D+m*H+g*U,r[3]=v*S+M*E+y*I+b*j,r[7]=v*_+M*R+y*F+b*Y,r[11]=v*w+M*P+y*z+b*K,r[15]=v*C+M*D+y*H+b*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*h,M=o*p-c*d,y=o*h-l*d,b=a*p-c*u,S=a*h-l*u,_=a*d-o*u;return e*(x*v-m*M+g*y)-n*(f*v-m*b+g*S)+s*(f*M-x*b+g*_)-r*(f*y-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,y=e*c-r*a,b=n*l-s*o,S=n*c-r*o,_=s*c-r*l,w=u*x-d*f,C=u*m-h*f,E=u*g-p*f,R=d*m-h*x,P=d*g-p*x,D=h*g-p*m,I=v*D-M*P+y*R+b*E-S*C+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(o*D-l*P+c*R)*F,t[1]=(s*P-n*D-r*R)*F,t[2]=(x*_-m*S+g*b)*F,t[3]=(h*S-d*_-p*b)*F,t[4]=(l*E-a*D-c*C)*F,t[5]=(e*D-s*E+r*C)*F,t[6]=(m*y-f*_-g*M)*F,t[7]=(u*_-h*y+p*M)*F,t[8]=(a*P-o*E+c*w)*F,t[9]=(n*E-e*P-r*w)*F,t[10]=(f*S-x*y+g*v)*F,t[11]=(d*y-u*S-p*v)*F,t[12]=(o*C-a*R-l*w)*F,t[13]=(e*R-n*C+s*w)*F,t[14]=(x*M-f*b-m*v)*F,t[15]=(u*b-d*M+h*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,f=r*d,x=a*u,m=a*d,g=o*d,v=l*c,M=l*u,y=l*d,b=n.x,S=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(p+y)*b,s[2]=(f-M)*b,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(h+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(f+M)*_,s[9]=(m-v)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===Ln)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===hr)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===Ln)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===hr)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},us=new X,Bn=new be,Mm=new X(0,0,0),Sm=new X(1,1,1),Mi=new X,ma=new X,yn=new X,yu=new be,Mu=new an,Ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,Su=new X,ds=new an,ri=new be,ga=new X,nr=new X,wm=new X,Am=new an,bu=new X(1,0,0),wu=new X(0,1,0),Au=new X(0,0,1),Tu={type:"added"},Tm={type:"removed"},fs={type:"childadded",child:null},ec={type:"childremoved",child:null},xn=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Ti,n=new an,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Jt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(nr,ga,this.up):ri.lookAt(ga,nr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ri),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),fs.child=t,this.dispatchEvent(fs),fs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new X(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&h>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $i;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},xa={h:0,s:0,l:0};function nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=mm(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nc(a,r,t+1/3),this.g=nc(a,r,t),this.b=nc(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return le.workingToColorSpace(rn.copy(this),t),Math.round(ce(rn.r*255,0,255))*65536+Math.round(ce(rn.g*255,0,255))*256+Math.round(ce(rn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Sn){le.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(xa);let n=Jl(Si.h,xa.h,e),s=Jl(Si.s,xa.s,e),r=Jl(Si.l,xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new he;he.NAMES=wd;var vn=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new X,ai=new X,ic=new X,oi=new X,ps=new X,ms=new X,Eu=new X,sc=new X,rc=new X,ac=new X,oc=new me,lc=new me,cc=new me,Jn=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ai.subVectors(n,e),ic.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(ai),l=kn.dot(ic),c=ai.dot(ai),u=ai.dot(ic),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,f=(a*u-o*l)*h;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(oc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(cc,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ai.subVectors(t,e),kn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),kn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),sc.subVectors(t,n);let l=ps.dot(sc),c=ms.dot(sc);if(l<=0&&c<=0)return e.copy(n);rc.subVectors(t,s);let u=ps.dot(rc),d=ms.dot(rc);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(ps,a);ac.subVectors(t,r);let p=ps.dot(ac),f=ms.dot(ac);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(ms,o);let m=u*f-p*d;if(m<=0&&d-u>=0&&p-f>=0)return Eu.subVectors(r,s),o=(d-u)/(d-u+(p-f)),e.copy(s).addScaledVector(Eu,o);let g=1/(m+x+h);return a=x*g,o=h*g,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),_a.subVectors(this.max,ir),gs.subVectors(t.a,ir),xs.subVectors(t.b,ir),vs.subVectors(t.c,ir),bi.subVectors(xs,gs),wi.subVectors(vs,xs),Wi.subVectors(gs,vs);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Wi.y,Wi.x,0];return!hc(e,gs,xs,vs,_a)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,gs,xs,vs,_a))?!1:(ya.crossVectors(bi,wi),e=[ya.x,ya.y,ya.z],hc(e,gs,xs,vs,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new X,new X,new X,new X,new X,new X,new X,new X],zn=new X,va=new Ei,gs=new X,xs=new X,vs=new X,bi=new X,wi=new X,Wi=new X,ir=new X,_a=new X,ya=new X,qi=new X;function hc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Be=new X,Ma=new ie,Cm=0,Pe=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vd,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xm(t,this.array)}};var fr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rm=new Ei,sr=new X,uc=new X,Dn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(uc)),this.expandByPoint(sr.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pm=0,In=new be,dc=new xn,_s=new X,Mn=new Ei,rr=new Ei,Ye=new X,Le=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fm(t)?pr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(Mn.min,rr.min),Mn.expandByPoint(Ye),Ye.addVectors(Mn.max,rr.max),Mn.expandByPoint(Ye)):(Mn.expandByPoint(rr.min),Mn.expandByPoint(rr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ye.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Ye.add(_s)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new X,l[C]=new X;let u=new X,d=new X,h=new X,p=new ie,f=new ie,x=new ie,m=new X,g=new X;function v(C,E,R){c[C]=c[E]=c[R]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,R),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),x.fromBufferAttribute(r,R),d.sub(u),h.sub(u),f.sub(p),x.sub(p);let P=1/(f.x*x.y-x.x*f.y);isFinite(P)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(P),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(P),o[C].add(m),o[E].add(m),o[R].add(m),l[C].add(g),l[E].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,E=M.length;C<E;++C){let R=M[C],P=R.start,D=R.count;for(let I=P,F=P+D;I<F;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new X,b=new X,S=new X,_=new X;function w(C){S.fromBufferAttribute(s,C),_.copy(S);let E=o[C];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),b.crossVectors(_,E);let P=b.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,E=n.count;C<E;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,d=new X;if(t)for(let h=0,p=t.count;h<p;h+=3){let f=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let g=0;g<u;g++)h[f++]=c[p++]}return new Pe(h,u,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fc=new X,Im=new X,Lm=new Jt,Vn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fc.subVectors(n,e).cross(Im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lm.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dm=0,di=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Ds,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ns,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new X,pc=new X,Sa=new X,ba=new X,Ji=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=ba.dot(this.direction),l=-ba.dot(Sa),c=ba.lengthSq(),u=Math.abs(1-a*a),d,h,p,f;if(u>0)if(d=a*l-o,h=a*o-l,f=r*u,d>=0)if(h>=-f)if(h<=f){let x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-f?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=f?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pc).addScaledVector(Sa,h),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,p=t.z-a.z,f=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(u),_,w,C,E,R,P,D,I,F,z,H,j;if(y>=b&&y>=S?(C=l,P=d,F=f,j=g,l>=0?(_=c,w=u,E=h,R=p,D=x,I=m,z=v,H=M):(_=u,w=c,E=p,R=h,D=m,I=x,z=M,H=v)):b>=S?(C=c,P=h,F=x,j=v,c>=0?(_=u,w=l,E=p,R=d,D=m,I=f,z=M,H=g):(_=l,w=u,E=d,R=p,D=f,I=m,z=g,H=M)):(C=u,P=p,F=m,j=M,u>=0?(_=l,w=c,E=d,R=h,D=f,I=x,z=g,H=v):(_=c,w=l,E=h,R=d,D=x,I=f,z=v,H=g)),C===0)return null;let Y=_/C,K=w/C,U=1/C,O=E-Y*P,et=R-K*P,W=D-Y*F,rt=I-K*F,it=z-Y*j,q=H-K*j,Q=it*rt-q*W,pt=O*q-et*it,dt=W*et-rt*O;if(s){if(Q<0||pt<0||dt<0)return null}else if((Q<0||pt<0||dt<0)&&(Q>0||pt>0||dt>0))return null;let lt=Q+pt+dt;if(lt===0)return null;let ft=U*(Q*P+pt*F+dt*j);return(lt>0?ft<0:ft>0)?null:this.at(ft/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},to=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cu=new be,Xi=new Ji,wa=new Dn,Ru=new X,Aa=new X,Ta=new X,Ea=new X,mc=new X,Ca=new X,Pu=new X,Ra=new X,ze=class extends xn{constructor(t=new Le,e=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(mc.fromBufferAttribute(d,t),a?Ca.addScaledVector(mc,u):Ca.addScaledVector(mc.sub(e),u))}e.add(Ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(wa.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(wa,Ru)===null||Xi.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=h.length;f<x;f++){let m=h[f],g=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,b=M;y<b;y+=3){let S=o.getX(y),_=o.getX(y+1),w=o.getX(y+2);s=Pa(this,g,t,n,c,u,d,S,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Pa(this,a,t,n,c,u,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=h.length;f<x;f++){let m=h[f],g=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,b=M;y<b;y+=3){let S=y,_=y+1,w=y+2;s=Pa(this,g,t,n,c,u,d,S,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let v=m,M=m+1,y=m+2;s=Pa(this,a,t,n,c,u,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nm(i,t,e,n,s,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ti,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:i}}function Pa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Aa),i.getVertexPosition(l,Ta),i.getVertexPosition(c,Ea);let u=Nm(i,t,e,n,Aa,Ta,Ea,Pu);if(u){let d=new X;Jn.getBarycoord(Pu,Aa,Ta,Ea,d),s&&(u.uv=Jn.getInterpolatedAttribute(s,o,l,c,d,new ie)),r&&(u.uv1=Jn.getInterpolatedAttribute(r,o,l,c,d,new ie)),a&&(u.normal=Jn.getInterpolatedAttribute(a,o,l,c,d,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new X,materialIndex:0};Jn.getNormal(Aa,Ta,Ea,h.normal),u.face=h,u.barycoord=d}return u}var Ci=class extends hn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,u=$e,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Yi=new Dn,Fm=new ie(.5,.5),Ia=new X,Ki=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,p-u,g-f,b-v).normalize(),s[1].setComponents(c+a,p+u,g+f,b+v).normalize(),s[2].setComponents(c+o,p+d,g+x,b+M).normalize(),s[3].setComponents(c-o,p-d,g-x,b-M).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,p-h,g-m,b-y).normalize();else if(s[4].setComponents(c-l,p-h,g-m,b-y).normalize(),e===Ln)s[5].setComponents(c+l,p+h,g+m,b+y).normalize();else if(e===hr)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Fm.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new be,eo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var no=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},io=new X,so=new X,Lu=new be,ar=new Ji,La=new Dn,gc=new X,Du=new X,ro=class extends xn{constructor(t=new Le,e=new no){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)io.fromBufferAttribute(e,s-1),so.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=io.distanceTo(so);t.setAttribute("lineDistance",new Ie(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Lu.copy(s).invert(),ar.copy(t.ray).applyMatrix4(Lu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let g=u.getX(x),v=u.getX(x+1),M=Da(this,t,ar,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(f-1),m=u.getX(p),g=Da(this,t,ar,l,x,m,f-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let g=Da(this,t,ar,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Da(this,t,ar,l,f-1,p,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Da(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(io.fromBufferAttribute(o,s),so.fromBufferAttribute(o,r),e.distanceSqToSegment(io,so,gc,Du)>n)return;gc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(gc);if(!(c<t.near||c>t.far))return{distance:c,point:Du.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ps=class extends ro{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ao=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nu=new be,Mc=new Ji,Na=new Dn,Fa=new X,gr=class extends xn{constructor(t=new Le,e=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Nu.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(Nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=h,x=p;f<x;f++){let m=c.getX(f);Fa.fromBufferAttribute(d,m),Fu(Fa,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=h,x=p;f<x;f++)Fa.fromBufferAttribute(d,f),Fu(Fa,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fu(i,t,e,n,s,r,a){let o=Mc.distanceSqToPoint(i);if(o<e){let l=new X;Mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xr=class extends hn{constructor(t=[],e=es,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vr=class extends hn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Nn=class extends hn{constructor(t,e,n=_n,s,r,a,o=$e,l=$e,c,u=ui,d=1){if(u!==ui&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends Nn{constructor(t,e=_n,n=es,s,r,a=$e,o=$e,l,c=ui){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(d,2));function f(x,m,g,v,M,y,b,S,_,w,C){let E=y/_,R=b/w,P=y/2,D=b/2,I=S/2,F=_+1,z=w+1,H=0,j=0,Y=new X;for(let K=0;K<z;K++){let U=K*R-D;for(let O=0;O<F;O++){let et=O*E-P;Y[x]=et*v,Y[m]=U*M,Y[g]=I,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(O/_),d.push(1-K/w),H+=1}}for(let K=0;K<w;K++)for(let U=0;U<_;U++){let O=h+U+F*K,et=h+U+F*(K+1),W=h+(U+1)+F*(K+1),rt=h+(U+1)+F*K;l.push(O,et,rt),l.push(et,W,rt),j+=6}o.addGroup(p,j,C),p+=j,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pi=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*h-a;for(let M=0;M<c;M++){let y=M*d-r;f.push(y,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),b=v+1+c*(g+1),S=v+1+c*g;p.push(M,y,S),p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mr=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new X,h=new X,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,b=t*Math.cos(y),S=Math.sqrt(t*t-b*b),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let C=w/e,E=s+C*r;d.x=-S*Math.cos(E),d.y=b,d.z=S*Math.sin(E),f.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(C+_,1-M),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=u[g][v+1],y=u[g][v],b=u[g+1][v],S=u[g+1][v+1];(g!==0||a>0)&&p.push(M,y,S),(g!==n-1||l<Math.PI)&&p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uu(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Ad={clone:is,merge:on},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bn=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var oo=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lo=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},co=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=t,o=2*e-n;break;case yc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:a=t,l=2*n-e;break;case yc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),x=f*f,m=x*f,g=-h*m+2*h*x-h*f,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*f+1,M=(-1-p)*m+(1.5+p)*x+.5*f,y=p*m-p*x;for(let b=0;b!==o;++b)r[b]=g*a[u+b]+v*a[c+b]+M*a[l+b]+y*a[d+b];return r}},ho=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},uo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fo=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let f=(n-e)/(s-e),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let h=o*2,p=t-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],g=p*h+f*2,v=d[g],M=d[g+1],y=t*h+f*2,b=u[y],S=u[y+1],_=zm(n,e,v,b,s);r[f]=Td(_,x,M,S,m)}return r}};function Td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function km(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function zm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Td(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=km(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ua(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ua(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ua(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let f=0;f!==n;++f){let x=e[d+f];if(x!==e[h+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Za;var Li=class extends wn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=lr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="color";var mo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="number";var go=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends wn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=lr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="vector";var vo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new vo,_o=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oa=new X,Ba=new an,Zn=new X,br=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ba,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Oa,Ba,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new X,ku=new ie,zu=new ie,cn=class extends br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,ku,zu),e.subVectors(zu,ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ni=class extends br{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var wr=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ms=-90,Ss=1,Is=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new cn(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let a=new cn(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let o=new cn(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let l=new cn(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let c=new cn(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},yo=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qc="\\[\\]\\.:\\/",Vm=new RegExp("["+Qc+"]","g"),jc="[^"+Qc+"]",Gm="[^"+Qc.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",jc),Wm=/(WCOD+)?/.source.replace("WCOD",Gm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),Ym=new RegExp("^"+Hm+Wm+qm+Xm+"$"),$m=["material","materials","bones","map"],Sc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){let e=Ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Sc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var Vu=new be,Ar=class{constructor(t,e,n=0,s=1/0){this.ray=new Ji(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vu),this}intersectObject(t,e=!0,n=[]){return bc(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bc(t[s],this,n,e);return n.sort(Gu),n}};function Gu(i,t){return i.distance-t.distance}function bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bc(r[a],t,e,!0)}}var wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function th(i,t,e,n){let s=Zm(n);switch(e){case Gc:return i*t;case Wc:return i*t/s.components*s.byteLength;case Co:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Ro:return i*t*2/s.components*s.byteLength;case Hc:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Po:return i*t*4/s.components*s.byteLength;case Rr:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:case No:return Math.max(i,16)*Math.max(t,8)/4;case Io:case Do:return Math.max(i,8)*Math.max(t,8)/2;case Fo:case Uo:case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Dr:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nr:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zm(i){switch(i){case An:case Bc:return{byteLength:1,components:1};case Us:case kc:case En:return{byteLength:2,components:1};case To:case Eo:return{byteLength:2,components:4};case _n:case Ao:case Tn:return{byteLength:4,components:1};case zc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Km(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,f)=>p.start-f.start);let h=0;for(let p=1;p<d.length;p++){let f=d[h],x=d[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,f=d.length;p<f;p++){let x=d[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ug=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,o0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,U0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,X0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ax=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ux=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_x=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ax=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ex=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Qm,alphahash_pars_fragment:jm,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:vg,color_pars_vertex:_g,color_vertex:yg,common:Mg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:bg,displacementmap_vertex:wg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Tg,colorspace_fragment:Eg,colorspace_pars_fragment:Cg,envmap_fragment:Rg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Ig,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Hg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Fg,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:kg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Gg,lights_toon_fragment:Wg,lights_toon_pars_fragment:qg,lights_phong_fragment:Xg,lights_phong_pars_fragment:Yg,lights_physical_fragment:$g,lights_physical_pars_fragment:Zg,lights_fragment_begin:Jg,lights_fragment_maps:Kg,lights_fragment_end:Qg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:d0,morphtarget_pars_vertex:f0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:x0,normal_pars_vertex:v0,normal_vertex:_0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:w0,opaque_fragment:A0,packing:T0,premultiplied_alpha_fragment:E0,project_vertex:C0,dithering_fragment:R0,dithering_pars_fragment:P0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:N0,shadowmap_vertex:F0,shadowmask_pars_fragment:U0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:k0,skinnormal_vertex:z0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:H0,tonemapping_pars_fragment:W0,transmission_fragment:q0,transmission_pars_fragment:X0,uv_pars_fragment:Y0,uv_pars_vertex:$0,uv_vertex:Z0,worldpos_vertex:J0,background_vert:K0,background_frag:Q0,backgroundCube_vert:j0,backgroundCube_frag:tx,cube_vert:ex,cube_frag:nx,depth_vert:ix,depth_frag:sx,distance_vert:rx,distance_frag:ax,equirect_vert:ox,equirect_frag:lx,linedashed_vert:cx,linedashed_frag:hx,meshbasic_vert:ux,meshbasic_frag:dx,meshlambert_vert:fx,meshlambert_frag:px,meshmatcap_vert:mx,meshmatcap_frag:gx,meshnormal_vert:xx,meshnormal_frag:vx,meshphong_vert:_x,meshphong_frag:yx,meshphysical_vert:Mx,meshphysical_frag:Sx,meshtoon_vert:bx,meshtoon_frag:wx,points_vert:Ax,points_frag:Tx,shadow_vert:Ex,shadow_frag:Cx,sprite_vert:Rx,sprite_frag:Px},Rt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ni={basic:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:on([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:on([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:on([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:on([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:on([Rt.points,Rt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:on([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:on([Rt.common,Rt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:on([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:on([Rt.sprite,Rt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:on([Rt.common,Rt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:on([Rt.lights,Rt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ni.physical={uniforms:on([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var ol={r:0,b:0,g:0},Ix=new be,Jd=new Jt;Jd.set(-1,0,0,0,1,0,0,0,1);function Lx(i,t,e,n,s,r){let a=new he(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function f(v){let M=!1,y=p(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){let y=p(M);y&&y.isCubeTexture?(c===void 0&&(c=new ze(new Ri(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:is(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=le.getTransfer(y.colorSpace)!==ye,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ze(new Pi(2,2),new jn({name:"BackgroundMaterial",uniforms:is(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=le.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(ol,Kc(i)),e.buffers.color.setClear(ol.r,ol.g,ol.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:f,addToRenderList:x,dispose:g}}function Dx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(R,P,D,I,F){let z=!1,H=d(R,I,D,P);r!==H&&(r=H,c(r.object)),z=p(R,I,D,F),z&&f(R,I,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(R,P,D,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,P,D,I){let F=I.wireframe===!0,z=n[P.id];z===void 0&&(z={},n[P.id]=z);let H=R.isInstancedMesh===!0?R.id:0,j=z[H];j===void 0&&(j={},z[H]=j);let Y=j[D.id];Y===void 0&&(Y={},j[D.id]=Y);let K=Y[F];return K===void 0&&(K=h(l()),Y[F]=K),K}function h(R){let P=[],D=[],I=[];for(let F=0;F<e;F++)P[F]=0,D[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:I,object:R,attributes:{},index:null}}function p(R,P,D,I){let F=r.attributes,z=P.attributes,H=0,j=D.getAttributes();for(let Y in j)if(j[Y].location>=0){let U=F[Y],O=z[Y];if(O===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),U===void 0||U.attribute!==O||O&&U.data!==O.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function f(R,P,D,I){let F={},z=P.attributes,H=0,j=D.getAttributes();for(let Y in j)if(j[Y].location>=0){let U=z[Y];U===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(U=R.instanceColor));let O={};O.attribute=U,U&&U.data&&(O.data=U.data),F[Y]=O,H++}r.attributes=F,r.attributesNum=H,r.index=I}function x(){let R=r.newAttributes;for(let P=0,D=R.length;P<D;P++)R[P]=0}function m(R){g(R,0)}function g(R,P){let D=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;D[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),F[R]!==P&&(i.vertexAttribDivisor(R,P),F[R]=P)}function v(){let R=r.newAttributes,P=r.enabledAttributes;for(let D=0,I=P.length;D<I;D++)P[D]!==R[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function M(R,P,D,I,F,z,H){H===!0?i.vertexAttribIPointer(R,P,D,F,z):i.vertexAttribPointer(R,P,D,I,F,z)}function y(R,P,D,I){x();let F=I.attributes,z=D.getAttributes(),H=P.defaultAttributeValues;for(let j in z){let Y=z[j];if(Y.location>=0){let K=F[j];if(K===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),K!==void 0){let U=K.normalized,O=K.itemSize,et=t.get(K);if(et===void 0)continue;let W=et.buffer,rt=et.type,it=et.bytesPerElement,q=rt===i.INT||rt===i.UNSIGNED_INT||K.gpuType===Ao;if(K.isInterleavedBufferAttribute){let Q=K.data,pt=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,dt=K.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let lt=0;lt<Y.locationSize;lt++)g(Y.location+lt,Q.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let lt=0;lt<Y.locationSize;lt++)m(Y.location+lt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let lt=0;lt<Y.locationSize;lt++)M(Y.location+lt,O/Y.locationSize,rt,U,pt*it,(dt+O/Y.locationSize*lt)*it,q)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<Y.locationSize;Q++)g(Y.location+Q,K.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<Y.locationSize;Q++)m(Y.location+Q);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Q=0;Q<Y.locationSize;Q++)M(Y.location+Q,O/Y.locationSize,rt,U,O*it,O/Y.locationSize*Q*it,q)}}else if(H!==void 0){let U=H[j];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(Y.location,U);break;case 3:i.vertexAttrib3fv(Y.location,U);break;case 4:i.vertexAttrib4fv(Y.location,U);break;default:i.vertexAttrib1fv(Y.location,U)}}}}v()}function b(){C();for(let R in n){let P=n[R];for(let D in P){let I=P[D];for(let F in I){let z=I[F];for(let H in z)u(z[H].object),delete z[H];delete I[F]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let D in P){let I=P[D];for(let F in I){let z=I[F];for(let H in z)u(z[H].object),delete z[H];delete I[F]}}delete n[R.id]}function _(R){for(let P in n){let D=n[P];for(let I in D){let F=D[I];if(F[R.id]===void 0)continue;let z=F[R.id];for(let H in z)u(z[H].object),delete z[H];delete F[R.id]}}}function w(R){for(let P in n){let D=n[P],I=R.isInstancedMesh===!0?R.id:0,F=D[I];if(F!==void 0){for(let z in F){let H=F[z];for(let j in H)u(H[j].object),delete H[j];delete F[z]}delete D[I],Object.keys(D).length===0&&delete n[P]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Nx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Cn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==An&&_!==Tn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:S}}function Ux(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let f=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||f===null||f.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=u(f,h,M,p);for(let b=0;b!==M;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,f){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=p;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var kr=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ri(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Qi});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Ve),new Is(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Cd=256,Ox=3,Bx=20,Kd=256,Qd=16,kx=3,zx=new X,Vx=new he,cl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Is(1,10,null),this._boxMesh=new ze(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=zx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Vx));let m=new Is(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cd,bd(t))}_fromTexture(t,e){t.mapping===es||t.mapping===Fs?this._setSize(t.image.length===0?Cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rd(t,!1,!1),n=Math.log2(t)-Ox;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===es||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Hx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-kx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Rd(i,t,e){return new kr(i,{minFilter:Hn,generateMipmaps:t,type:En,colorSpace:Zi,depthBuffer:e})}function zr(i,t,e){return new jn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:un,blending:Qi,depthTest:!1,depthWrite:!1})}function Gx(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hx(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wx(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pd(){return zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Id(){return zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===So||p===bo)if(t.has(h)){let f=t.get(h).texture;return o(f,h.mapping)}else{let f=h.image;if(f&&f.height>0){let x=new kr(f.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,f=p===So||p===bo,x=p===es||p===Fs;if(f||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new cl(i)),m=f?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return f&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new cl(i)),m=f?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===So?h.mapping=es:p===bo&&(h.mapping=Fs),h}function l(h){let p=0,f=6;for(let x=0;x<f;x++)h[x]!==void 0&&p++;return p===f}function c(h){let p=h.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Xx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&or("WebGLRenderer: "+n+" extension not supported."),s}}}function Yx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(f){let x=f.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?pr:fr,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,C=0;w<v;w+=3){let E=_[w+0],R=_[w+1],P=_[w+2];b[C++]=E,b[C++]=R,b[C++]=R,b[C++]=P,b[C++]=P,b[C++]=E}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){let C=_+0,E=_+1,R=_+2;b[w++]=C,b[w++]=E,b[w++]=E,b[w++]=R,b[w++]=R,b[w++]=C}}y.version=g;let S=r.get(f);S&&t.remove(S),r.set(f,y)}function h(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function $x(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*a,p),e.update(h,n,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=h[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Zx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jx(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*d),_=new dr(S,y,b,d);_.type=Tn,_.needsUpdate=!0;let w=M*4;for(let E=0;E<d;E++){let R=m[E],P=g[E],D=v[E],I=y*b*4*E;for(let F=0;F<R.count;F++){let z=F*w;p===!0&&(s.fromBufferAttribute(R,F),S[I+z+0]=s.x,S[I+z+1]=s.y,S[I+z+2]=s.z,S[I+z+3]=0),f===!0&&(s.fromBufferAttribute(P,F),S[I+z+4]=s.x,S[I+z+5]=s.y,S[I+z+6]=s.z,S[I+z+7]=0),x===!0&&(s.fromBufferAttribute(D,F),S[I+z+8]=s.x,S[I+z+9]=s.y,S[I+z+10]=s.z,S[I+z+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new ie(y,b)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Kx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Qx={[Pc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Fc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function jx(i,t,e,n,s,r){let a=new ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Le;u.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let d=new bn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ze(u,d),p=new Ni(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(b,S){a.setSize(b,S),o!==null&&o.setSize(b,S),l!==null&&l.setSize(b,S);for(let _=0;_<M.length;_++){let w=M[_];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let S=a.width,_=a.height;M.length>0&&o===null&&(o=new ke(S,_,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new ke(S,_,{type:En,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Nn(S,_),r===!0&&(c.format=fi,c.type=ns)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<M.length;C++){let E=M[C];E.setSize&&E.setSize(S,_),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,S){if(m||b.toneMapping===Fn&&M.length===0)return!1;if(v=S,S!==null){let _=S.width,w=S.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Fn,!0},this.hasRenderPass=function(){return y},this.end=function(b,S){b.toneMapping=g,m=!0;let _=a,w=o;for(let C=0;C<M.length;C++){let E=M[C];E.enabled!==!1&&(E.render(b,w,_,S),E.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(f!==b.outputColorSpace||x!==b.toneMapping){f=b.outputColorSpace,x=b.toneMapping,d.defines={},le.getTransfer(f)===ye&&(d.defines.SRGB_TRANSFER="");let C=Qx[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(h,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var jd=new hn,tf=new Nn(1,1),ef=new _r(1),nf=new dr,sf=new ja,rf=new xr,Ld=[],Dd=[],Nd=new Float32Array(16),Fd=new Float32Array(9),Ud=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ul(i,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),He(e,n)}}function rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),He(e,n)}}function av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),He(e,n)}}function ov(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function dl(i){return i.version===0&&(i.compareFunction=Yc,i.needsUpdate=!0),i}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dl(tf):r=jd,e.setTexture2D(t||r,s)}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sf,s)}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dl(ef):r=rf,e.setTextureCube(t||r,s)}function vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nf,s)}function _v(i){switch(i){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return vv}}function yv(i,t){i.uniform1fv(this.addr,t)}function Mv(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Sv(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function bv(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function wv(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Av(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tv(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ev(i,t){i.uniform1iv(this.addr,t)}function Cv(i,t){i.uniform2iv(this.addr,t)}function Rv(i,t){i.uniform3iv(this.addr,t)}function Pv(i,t){i.uniform4iv(this.addr,t)}function Iv(i,t){i.uniform1uiv(this.addr,t)}function Lv(i,t){i.uniform2uiv(this.addr,t)}function Dv(i,t){i.uniform3uiv(this.addr,t)}function Nv(i,t){i.uniform4uiv(this.addr,t)}function Fv(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=dl(tf):a=jd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Uv(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sf,r[a])}function Ov(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=dl(ef):a=rf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bv(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nf,r[a])}function kv(i){switch(i){case 5126:return yv;case 35664:return Mv;case 35665:return Sv;case 35666:return bv;case 35674:return wv;case 35675:return Av;case 35676:return Tv;case 5124:case 35670:return Ev;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}var ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_v(e.type)}},sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kv(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Od(i,t){i.seq.push(t),i.map[t.id]=t}function zv(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Od(e,c===void 0?new ih(o,i,t):new sh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new rh(o),Od(e,d)),e=d}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vv=37297,Gv=0;function Hv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kd=new Jt;function Wv(i){le._getMatrix(kd,le.workingColorSpace,i);let t=`mat3( ${kd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case cr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hv(i.getShaderSource(t),o)}else return r}function qv(i,t){let e=Wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xv={[Pc]:"Linear",[Ic]:"Reinhard",[Lc]:"Cineon",[Dc]:"ACESFilmic",[Fc]:"AgX",[Uc]:"Neutral",[Nc]:"Custom"};function Yv(i,t){let e=Xv[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new X;function $v(){le.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Jv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Br(i){return i!==""}function Vd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(Qv,jv)}function jv(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ah(e)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(t_,e_)}function e_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var n_={[Tr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function i_(i){return n_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[Fs]:"ENVMAP_MODE_REFRACTION"};function r_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a_[i.combine]||"ENVMAP_BLENDING_NONE"}function l_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=i_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r_(e),d=o_(e),h=Zv(e),p=Jv(r),f=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Br).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Br).join(`
`),m.length>0&&(m+=`
`)):(x=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?se.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,qv("linearToOutputTexel",e.outputColorSpace),$v(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),a=ah(a),a=Vd(a,e),a=Gd(a,e),o=ah(o),o=Vd(o,e),o=Gd(o,e),a=Hd(a),o=Hd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Un?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Un?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,y=Bd(s,s.VERTEX_SHADER,v),b=Bd(s,s.FRAGMENT_SHADER,M);s.attachShader(f,y),s.attachShader(f,b),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function S(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(f)||"",P=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(b)||"",I=R.trim(),F=P.trim(),z=D.trim(),H=!0,j=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,y,b);else{let Y=zd(s,y,"vertex"),K=zd(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+Y+`
`+K)}else I!==""?Yt("WebGLProgram: Program Info Log:",I):(F===""||z==="")&&(j=!1);j&&(E.diagnostics={runnable:H,programLog:I,vertexShader:{log:F,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(y),s.deleteShader(b),_=new Os(s,f),w=Kv(s,f)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,Vv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=b,this}var c_=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lh(t),e.set(t,n)),n}},lh=class{constructor(t){this.id=c_++,this.code=t,this.usedTimes=0}};function h_(i){return i===Fi||i===Dr||i===Nr}function u_(i,t,e,n,s,r){let a=new Cs,o=new oh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,w,C,E,R,P){let D=E.fog,I=R.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||F,z),j=h[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Yt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,U=K!==void 0?K.length:0,O=0;I.morphAttributes.position!==void 0&&(O=1),I.morphAttributes.normal!==void 0&&(O=2),I.morphAttributes.color!==void 0&&(O=3);let et,W,rt,it;if(j){let Ct=ni[j];et=Ct.vertexShader,W=Ct.fragmentShader}else{et=_.vertexShader,W=_.fragmentShader;let Ct=o.getVertexShaderStage(_),Me=o.getFragmentShaderStage(_);o.update(_,Ct,Me),rt=Ct.id,it=Me.id}let q=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),pt=R.isInstancedMesh===!0,dt=R.isBatchedMesh===!0,lt=!!_.map,ft=!!_.matcap,wt=!!H,ht=wt&&H.isPMREMTexture===!0,Ft=!!_.aoMap,kt=!!_.lightMap,te=!!_.bumpMap&&_.wireframe===!1,Dt=!!_.normalMap,Zt=!!_.displacementMap,Nt=!!_.emissiveMap,Ht=!!_.metalnessMap,ve=!!_.roughnessMap,ue=_.anisotropy>0,G=_.clearcoat>0,Se=_.diffuseRoughness>0,Mt=_.dispersion>0,It=_.retroreflectivity>0,gt=_.iridescence>0,jt=_.sheen>0,Lt=_.transmission>0,Vt=ue&&!!_.anisotropyMap,N=G&&!!_.clearcoatMap,A=G&&!!_.clearcoatNormalMap,$=G&&!!_.clearcoatRoughnessMap,mt=Se&&!!_.diffuseRoughnessMap,ct=gt&&!!_.iridescenceMap,_t=gt&&!!_.iridescenceThicknessMap,Tt=jt&&!!_.sheenColorMap,st=jt&&!!_.sheenRoughnessMap,at=!!_.specularMap,St=!!_.specularColorMap,B=!!_.specularIntensityMap,ot=Lt&&!!_.transmissionMap,nt=Lt&&!!_.thicknessMap,bt=!!_.gradientMap,vt=!!_.alphaMap,yt=_.alphaTest>0,Gt=!!_.alphaHash,ne=!!_.extensions,xt=Fn;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Wt=ht?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ee={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:W,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:it,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:dt,batchingColor:dt&&R._colorsTexture!==null,instancing:pt,instancingColor:pt&&R.instanceColor!==null,instancingMorph:pt&&R.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:lt,matcap:ft,envMap:wt,envMapMode:wt&&H.mapping,envMapPMREM:ht,envMapMaxLod:ht?Wt.length-1:null,envMapSize:ht?Wt[0].width:null,aoMap:Ft,lightMap:kt,bumpMap:te,normalMap:Dt,displacementMap:Zt,emissiveMap:Nt,normalMapObjectSpace:Dt&&_.normalMapType===ud,normalMapTangentSpace:Dt&&_.normalMapType===qc,packedNormalMap:Dt&&_.normalMapType===qc&&h_(_.normalMap.format),metalnessMap:Ht,roughnessMap:ve,anisotropy:ue,anisotropyMap:Vt,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Se,diffuseRoughnessMap:mt,dispersion:Mt,retroreflection:It,iridescence:gt,iridescenceMap:ct,iridescenceThicknessMap:_t,sheen:jt,sheenColorMap:Tt,sheenRoughnessMap:st,specularMap:at,specularColorMap:St,specularIntensityMap:B,transmission:Lt,transmissionMap:ot,thicknessMap:nt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===Ds&&_.alphaToCoverage===!1,alphaMap:vt,alphaTest:yt,alphaHash:Gt,combine:_.combine,mapUv:lt&&p(_.map.channel),aoMapUv:Ft&&p(_.aoMap.channel),lightMapUv:kt&&p(_.lightMap.channel),bumpMapUv:te&&p(_.bumpMap.channel),normalMapUv:Dt&&p(_.normalMap.channel),displacementMapUv:Zt&&p(_.displacementMap.channel),emissiveMapUv:Nt&&p(_.emissiveMap.channel),metalnessMapUv:Ht&&p(_.metalnessMap.channel),roughnessMapUv:ve&&p(_.roughnessMap.channel),anisotropyMapUv:Vt&&p(_.anisotropyMap.channel),clearcoatMapUv:N&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(_.sheenRoughnessMap.channel),specularMapUv:at&&p(_.specularMap.channel),specularColorMapUv:St&&p(_.specularColorMap.channel),specularIntensityMapUv:B&&p(_.specularIntensityMap.channel),transmissionMapUv:ot&&p(_.transmissionMap.channel),thicknessMapUv:nt&&p(_.thicknessMap.channel),alphaMapUv:vt&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Dt||ue),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(lt||vt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Q,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:O,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:P.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:lt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===ye,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qe,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=h[_.type],C;if(w){let E=ni[w];C=Ad.clone(E.uniforms)}else C=_.uniforms;return C}function M(_,w){let C=u.get(w);return C!==void 0?++C.usedTimes:(C=new l_(i,w,_,s),c.push(C),u.set(w,C)),C}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function d_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,f,x,m,g){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:p,material:f,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[t]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=f,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=g),t++,v}function l(h,p,f,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(h,p,f,x,m,g);f.transmission>0?n.push(M):f.transparent===!0?s.push(M):e.push(M)}function c(h,p,f,x,m,g){let v=o(h,p,f,x,m,g);f.transmission>0?n.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,p){e.length>1&&e.sort(h||f_),n.length>1&&n.sort(p||qd),s.length>1&&s.sort(p||qd)}function d(){for(let h=t,p=i.length;h<p;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function p_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xd,i.set(n,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new he};break;case"SpotLight":e={position:new X,direction:new X,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function g_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x_=0;function v_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function __(i){let t=new m_,e=g_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new be,a=new be;function o(c){let u=0,d=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let p=0,f=0,x=0,m=0,g=0,v=0,M=0,y=0,b=0,S=0,_=0,w=0,C=0,E=0;c.sort(v_);for(let P=0,D=c.length;P<D;P++){let I=c[P],F=I.color,z=I.intensity,H=I.distance,j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Fi?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*z,d+=F.g*z,h+=F.b*z;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],z);E++}else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,U=e.get(I);U.shadowIntensity=K.intensity,U.shadowBias=K.bias,U.shadowNormalBias=K.normalBias,U.shadowRadius=K.radius,U.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[f]=U,n.sunShadowMap[f]=j;let O=K.getViewportCount();for(let et=0;et<O;et++)n.sunShadowMatrix[x+et]=K.getMatrix(et),n.sunShadowCascade[x+et]=K._cascadeData[et];x+=O,f++}n.sun[p]=Y,p++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,U=e.get(I);U.shadowIntensity=K.intensity,U.shadowBias=K.bias,U.shadowNormalBias=K.normalBias,U.shadowRadius=K.radius,U.shadowMapSize=K.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=Y,m++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(F).multiplyScalar(z),Y.distance=H,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[v]=Y;let K=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,K.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=K.matrix,I.castShadow){let U=e.get(I);U.shadowIntensity=K.intensity,U.shadowBias=K.bias,U.shadowNormalBias=K.normalBias,U.shadowRadius=K.radius,U.shadowMapSize=K.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=j,_++}v++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(F).multiplyScalar(z),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=Y,M++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let K=I.shadow,U=e.get(I);U.shadowIntensity=K.intensity,U.shadowBias=K.bias,U.shadowNormalBias=K.normalBias,U.shadowRadius=K.radius,U.shadowMapSize=K.mapSize,U.shadowCameraNear=K.camera.near,U.shadowCameraFar=K.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(z),Y.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[y]=Y,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==f||R.numDirectionalShadows!==b||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,R.sunLength=p,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=f,R.numDirectionalShadows=b,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=E,n.version=x_++)}function l(c,u){let d=0,h=0,p=0,f=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(y.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Yd(i){let t=new __(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function y_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yd(i),t.set(s,[o])):r>=a.length?(o=new Yd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],w_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],$d=new be,Or=new X,nh=new X;function A_(i,t,e){let n=new Ki,s=new ie,r=new ie,a=new me,o=new oo,l=new lo,c={},u=e.maxTextureSize,d={[ti]:un,[un]:ti,[Qe]:Qe},h=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:M_,fragmentShader:S_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let f=new Le;f.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(f,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let g=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===qu&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Qi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=S.length;I<F;I++){let z=S[I],H=z.shadow;if(H===void 0){Yt("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ls){if(z.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ke(s.x,s.y,{format:Fi,type:En,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new Nn(s.x,s.y,Tn),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=ui,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=$e,H.map.depthTexture.magFilter=$e}else z.isPointLight?(H.map=new kr(s.x),H.map.depthTexture=new _r(s.x,_n)):(H.map=new ke(s.x,s.y),H.map.depthTexture=new Nn(s.x,s.y,_n)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=ui,this.type===Tr?(H.map.depthTexture.compareFunction=Y?Xc:Fr,H.map.depthTexture.minFilter=Ve,H.map.depthTexture.magFilter=Ve):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=$e,H.map.depthTexture.magFilter=$e);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,w);let U=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let O=0;O<K;O++){let et=H.getCamera(O);if(z.isPointLight){let W=H.camera,rt=H.matrix,it=z.distance||W.far;it!==W.far&&(W.far=it,W.updateProjectionMatrix()),Or.setFromMatrixPosition(z.matrixWorld),W.position.copy(Or),nh.copy(W.position),nh.add(b_[O]),W.up.copy(w_[O]),W.lookAt(nh),W.updateMatrixWorld(),rt.makeTranslation(-Or.x,-Or.y,-Or.z),$d.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix($d,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,O),i.clear();else{O===0&&(i.setRenderTarget(H.map),i.clear());let W=H.getViewport(O);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),P.viewport(a)}n=H.getFrustum(O),y(_,w,et,z,U,this.type)}H.isPointLightShadow!==!0&&this.type===Ls&&v(H,w),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,R)};function v(S,_){let w=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new ke(s.x,s.y,{format:Fi,type:En}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,w,h,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,w,p,x,null)}function M(S,_,w,C){let E=null,R=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)E=R;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=E.uuid,D=_.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let F=I[D];F===void 0&&(F=E.clone(),I[D]=F,_.addEventListener("dispose",b)),E=F}if(E.visible=_.visible,E.wireframe=_.wireframe,C===Ls?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=w}return E}function y(S,_,w,C,E,R){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Ls)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=t.update(S),F=S.material;if(Array.isArray(F)){let z=I.groups;for(let H=0,j=z.length;H<j;H++){let Y=z[H],K=F[Y.materialIndex];if(K&&K.visible){let U=M(S,K,C,R);S.onBeforeShadow(i,S,_,w,I,U,Y),i.renderBufferDirect(w,null,I,U,S,Y),S.onAfterShadow(i,S,_,w,I,U,Y)}}}else if(F.visible){let z=M(S,F,C,R);S.onBeforeShadow(i,S,_,w,I,z,null),i.renderBufferDirect(w,null,I,z,S,null),S.onAfterShadow(i,S,_,w,I,z,null)}}let D=S.children;for(let I=0,F=D.length;I<F;I++)y(D[I],_,w,C,E,R)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let C=c[w],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function T_(i,t){function e(){let B=!1,ot=new me,nt=null,bt=new me(0,0,0,0);return{setMask:function(vt){nt!==vt&&!B&&(i.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){B=vt},setClear:function(vt,yt,Gt,ne,xt){xt===!0&&(vt*=ne,yt*=ne,Gt*=ne),ot.set(vt,yt,Gt,ne),bt.equals(ot)===!1&&(i.clearColor(vt,yt,Gt,ne),bt.copy(ot))},reset:function(){B=!1,nt=null,bt.set(-1,0,0,0)}}}function n(){let B=!1,ot=!1,nt=null,bt=null,vt=null;return{setReversed:function(yt){if(ot!==yt){let Gt=t.get("EXT_clip_control");yt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),ot=yt;let ne=vt;vt=null,this.setClear(ne)}},getReversed:function(){return ot},setTest:function(yt){yt?Q(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(yt){nt!==yt&&!B&&(i.depthMask(yt),nt=yt)},setFunc:function(yt){if(ot&&(yt=Sd[yt]),bt!==yt){switch(yt){case Va:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=yt}},setLocked:function(yt){B=yt},setClear:function(yt){vt!==yt&&(vt=yt,ot&&(yt=1-yt),i.clearDepth(yt))},reset:function(){B=!1,nt=null,bt=null,vt=null,ot=!1}}}function s(){let B=!1,ot=null,nt=null,bt=null,vt=null,yt=null,Gt=null,ne=null,xt=null;return{setTest:function(Wt){B||(Wt?Q(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Wt){ot!==Wt&&!B&&(i.stencilMask(Wt),ot=Wt)},setFunc:function(Wt,ee,Ct){(nt!==Wt||bt!==ee||vt!==Ct)&&(i.stencilFunc(Wt,ee,Ct),nt=Wt,bt=ee,vt=Ct)},setOp:function(Wt,ee,Ct){(yt!==Wt||Gt!==ee||ne!==Ct)&&(i.stencilOp(Wt,ee,Ct),yt=Wt,Gt=ee,ne=Ct)},setLocked:function(Wt){B=Wt},setClear:function(Wt){xt!==Wt&&(i.clearStencil(Wt),xt=Wt)},reset:function(){B=!1,ot=null,nt=null,bt=null,vt=null,yt=null,Gt=null,ne=null,xt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},p=new WeakMap,f=[],x=null,m=!1,g=null,v=null,M=null,y=null,b=null,S=null,_=null,w=new he(0,0,0),C=0,E=!1,R=null,P=null,D=null,I=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=j>=2);let K=null,U={},O=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),W=new me().fromArray(O),rt=new me().fromArray(et);function it(B,ot,nt,bt){let vt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(B,yt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<nt;Gt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ot+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return yt}let q={};q[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(ws),te(!1),Dt(Ac),Q(i.CULL_FACE),Ft(Qi);function Q(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function pt(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function dt(B,ot){return h[B]!==ot?(i.bindFramebuffer(B,ot),h[B]=ot,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function lt(B,ot){let nt=f,bt=!1;if(B){nt=p.get(ot),nt===void 0&&(nt=[],p.set(ot,nt));let vt=B.textures;if(nt.length!==vt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Gt=vt.length;yt<Gt;yt++)nt[yt]=i.COLOR_ATTACHMENT0+yt;nt.length=vt.length,bt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(nt)}function ft(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let wt={[ts]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};wt[$u]=i.MIN,wt[Zu]=i.MAX;let ht={[Mo]:i.ZERO,[Gn]:i.ONE,[Ju]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[Ns]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function Ft(B,ot,nt,bt,vt,yt,Gt,ne,xt,Wt){if(B===Qi){m===!0&&(pt(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),B!==ji){if(B!==g||Wt!==E){if((v!==ts||b!==ts)&&(i.blendEquation(i.FUNC_ADD),v=ts,b=ts),Wt)switch(B){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Er:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",B);break}else switch(B){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",B);break}M=null,y=null,S=null,_=null,w.set(0,0,0),C=0,g=B,E=Wt}return}vt=vt||ot,yt=yt||nt,Gt=Gt||bt,(ot!==v||vt!==b)&&(i.blendEquationSeparate(wt[ot],wt[vt]),v=ot,b=vt),(nt!==M||bt!==y||yt!==S||Gt!==_)&&(i.blendFuncSeparate(ht[nt],ht[bt],ht[yt],ht[Gt]),M=nt,y=bt,S=yt,_=Gt),(ne.equals(w)===!1||xt!==C)&&(i.blendColor(ne.r,ne.g,ne.b,xt),w.copy(ne),C=xt),g=B,E=!1}function kt(B,ot){B.side===Qe?pt(i.CULL_FACE):Q(i.CULL_FACE);let nt=B.side===un;ot&&(nt=!nt),te(nt),B.blending===Ds&&B.transparent===!1?Ft(Qi):Ft(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let bt=B.stencilWrite;o.setTest(bt),bt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Nt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(B){R!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),R=B)}function Dt(B){B!==Hu?(Q(i.CULL_FACE),B!==P&&(B===Ac?i.cullFace(i.BACK):B===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),P=B}function Zt(B){B!==D&&(H&&i.lineWidth(B),D=B)}function Nt(B,ot,nt){B?(Q(i.POLYGON_OFFSET_FILL),(I!==ot||F!==nt)&&(I=ot,F=nt,a.getReversed()&&(ot=-ot,nt=-nt),i.polygonOffset(ot,nt))):pt(i.POLYGON_OFFSET_FILL)}function Ht(B){B?Q(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function ve(B){B===void 0&&(B=i.TEXTURE0+z-1),K!==B&&(i.activeTexture(B),K=B)}function ue(B,ot,nt){nt===void 0&&(K===null?nt=i.TEXTURE0+z-1:nt=K);let bt=U[nt];bt===void 0&&(bt={type:void 0,texture:void 0},U[nt]=bt),(bt.type!==B||bt.texture!==ot)&&(K!==nt&&(i.activeTexture(nt),K=nt),i.bindTexture(B,ot||q[B]),bt.type=B,bt.texture=ot)}function G(){let B=U[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function It(){try{i.texSubImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function gt(){try{i.texSubImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function Vt(){try{i.texStorage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function N(){try{i.texStorage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function A(){try{i.texImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function $(){try{i.texImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function mt(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function ct(B,ot){d[B]!==ot&&(i.pixelStorei(B,ot),d[B]=ot)}function _t(B){W.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),W.copy(B))}function Tt(B){rt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),rt.copy(B))}function st(B,ot){let nt=c.get(ot);nt===void 0&&(nt=new WeakMap,c.set(ot,nt));let bt=nt.get(B);bt===void 0&&(bt=i.getUniformBlockIndex(ot,B.name),i.uniformBlockBinding(ot,bt,bt),nt.set(B,bt))}function at(B,ot,nt){let vt=c.get(ot).get(B);l[vt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,nt),l[vt]=nt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,U={},h={},l={},p=new WeakMap,f=[],x=null,m=!1,g=null,v=null,M=null,y=null,b=null,S=null,_=null,w=new he(0,0,0),C=0,E=!1,R=null,P=null,D=null,I=null,F=null,W.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:pt,bindFramebuffer:dt,drawBuffers:lt,useProgram:ft,setBlending:Ft,setMaterial:kt,setFlipSided:te,setCullFace:Dt,setLineWidth:Zt,setPolygonOffset:Nt,setScissorTest:Ht,activeTexture:ve,bindTexture:ue,unbindTexture:G,compressedTexImage2D:Se,compressedTexImage3D:Mt,texImage2D:A,texImage3D:$,pixelStorei:ct,getParameter:mt,updateUBOMapping:st,uniformBlockBinding:at,texStorage2D:Vt,texStorage3D:N,texSubImage2D:It,texSubImage3D:gt,compressedTexSubImage2D:jt,compressedTexSubImage3D:Lt,scissor:_t,viewport:Tt,reset:St}}function E_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,d=new Set,h,p=new WeakMap,f=new Set,x=new FinalizationRegistry(N=>f.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,A){return m?new OffscreenCanvas(N,A):ur("canvas")}function v(N,A,$){let mt=1,ct=Vt(N);if((ct.width>$||ct.height>$)&&(mt=$/Math.max(ct.width,ct.height)),mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _t=Math.floor(mt*ct.width),Tt=Math.floor(mt*ct.height);h===void 0&&(h=g(_t,Tt));let st=A?g(_t,Tt):h;return st.width=_t,st.height=Tt,st.getContext("2d").drawImage(N,0,0,_t,Tt),Yt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+_t+"x"+Tt+")."),st}else return"data"in N&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),N;return N}function M(N){return N.generateMipmaps}function y(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,A,$,mt,ct,_t=!1){if(N!==null){if(i[N]!==void 0)return i[N];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Tt;mt&&(Tt=t.get("EXT_texture_norm16"),Tt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=A;if(A===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8),$===i.UNSIGNED_SHORT&&Tt&&(st=Tt.R16_EXT),$===i.SHORT&&Tt&&(st=Tt.R16_SNORM_EXT)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),A===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8),$===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RG16_EXT),$===i.SHORT&&Tt&&(st=Tt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RGB16_EXT),$===i.SHORT&&Tt&&(st=Tt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),A===i.RGBA){let at=_t?cr:le.getTransfer(ct);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=at===ye?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RGBA16_EXT),$===i.SHORT&&Tt&&(st=Tt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(N,A){let $;return N?A===null||A===_n||A===ns?$=i.DEPTH24_STENCIL8:A===Tn?$=i.DEPTH32F_STENCIL8:A===Us&&($=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===_n||A===ns?$=i.DEPTH_COMPONENT24:A===Tn?$=i.DEPTH_COMPONENT32F:A===Us&&($=i.DEPTH_COMPONENT16),$}function w(N,A){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==$e&&N.minFilter!==Ve?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function C(N){let A=new WeakRef(N);n.get(N).__ref=A,f.add(A),x.register(N,A,A)}function E(N){let A=n.get(N).__ref;A!==void 0&&(f.delete(A),x.unregister(A))}function R(N){D(N.target)}function P(N){I(N.target)}function D(N){N.removeEventListener("dispose",R),E(N),z(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function I(N){N.removeEventListener("dispose",P),E(N),j(N)}function F(){for(let N of f){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):D(A))}f.clear(),d.clear()}function z(N){let A=n.get(N);if(A.__webglInit===void 0)return;let $=N.source,mt=p.get($);if(mt){let ct=mt[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&H(N),Object.keys(mt).length===0&&p.delete($)}n.remove(N)}function H(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let $=N.source,mt=p.get($);delete mt[A.__cacheKey],a.memory.textures--}function j(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=N.depthTexture;if($&&$.renderTarget===N&&D($),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(A.__webglFramebuffer[ct]))for(let _t=0;_t<A.__webglFramebuffer[ct].length;_t++)i.deleteFramebuffer(A.__webglFramebuffer[ct][_t]);else i.deleteFramebuffer(A.__webglFramebuffer[ct]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ct])}else{if(Array.isArray(A.__webglFramebuffer))for(let ct=0;ct<A.__webglFramebuffer.length;ct++)i.deleteFramebuffer(A.__webglFramebuffer[ct]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ct=0;ct<A.__webglColorRenderbuffer.length;ct++)A.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ct]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let mt=N.textures;for(let ct=0,_t=mt.length;ct<_t;ct++){let Tt=n.get(mt[ct]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(mt[ct])}n.remove(N)}let Y=0;function K(){Y=0}function U(){return Y}function O(N){Y=N}function et(){let N=Y;return N>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,N}function W(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function rt(N,A){let $=n.get(N);if(N.isVideoTexture&&jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let mt=N.image;if(mt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt($,N,A);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function it(N,A){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){kt($,N,A);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function q(N,A){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){kt($,N,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function Q(N,A){let $=n.get(N);if(N.version>0&&$.__version!==N.version){te($,N,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let pt={[As]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},dt={[$e]:i.NEAREST,[cd]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[wo]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},lt={[fd]:i.NEVER,[Yc]:i.ALWAYS,[pd]:i.LESS,[Fr]:i.LEQUAL,[md]:i.EQUAL,[Xc]:i.GEQUAL,[gd]:i.GREATER,[xd]:i.NOTEQUAL};function ft(N,A){if(A.type===Tn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ve||A.magFilter===wo||A.magFilter===Cr||A.magFilter===Hn||A.minFilter===Ve||A.minFilter===wo||A.minFilter===Cr||A.minFilter===Hn)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,pt[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,pt[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,pt[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,dt[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,dt[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==Cr&&A.minFilter!==Hn||A.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function wt(N,A){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",R),C(A));let mt=A.source,ct=p.get(mt);ct===void 0&&(ct={},p.set(mt,ct));let _t=W(A);if(_t!==N.__cacheKey){ct[_t]===void 0&&(ct[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ct[_t].usedTimes++;let Tt=ct[N.__cacheKey];Tt!==void 0&&(ct[N.__cacheKey].usedTimes--,Tt.usedTimes===0&&H(A)),N.__cacheKey=_t,N.__webglTexture=ct[_t].texture}return $}function ht(N,A,$){return Math.floor(Math.floor(N/$)/A)}function Ft(N,A,$,mt){let _t=N.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,mt,A.data);else{_t.sort((B,ot)=>B.start-ot.start);let Tt=0;for(let B=1;B<_t.length;B++){let ot=_t[Tt],nt=_t[B],bt=ot.start+ot.count,vt=ht(nt.start,A.width,4),yt=ht(ot.start,A.width,4);nt.start<=bt+1&&vt===yt&&ht(nt.start+nt.count-1,A.width,4)===vt?ot.count=Math.max(ot.count,nt.start+nt.count-ot.start):(++Tt,_t[Tt]=nt)}_t.length=Tt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let B=0,ot=_t.length;B<ot;B++){let nt=_t[B],bt=Math.floor(nt.start/4),vt=Math.ceil(nt.count/4),yt=bt%A.width,Gt=Math.floor(bt/A.width),ne=vt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Gt,ne,xt,$,mt,A.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function kt(N,A,$){let mt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=i.TEXTURE_3D);let ct=wt(N,A),_t=A.source;e.bindTexture(mt,N.__webglTexture,i.TEXTURE0+$);let Tt=n.get(_t);if(_t.version!==Tt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let xt=le.getPrimaries(le.workingColorSpace),Wt=A.colorSpace===pi?null:le.getPrimaries(A.colorSpace),ee=A.colorSpace===pi||xt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let at=v(A.image,!1,s.maxTextureSize);at=Lt(A,at);let St=r.convert(A.format,A.colorSpace),B=r.convert(A.type),ot=S(A.internalFormat,St,B,A.normalized,A.colorSpace,A.isVideoTexture);ft(mt,A);let nt,bt=A.mipmaps,vt=A.isVideoTexture!==!0,yt=Tt.__version===void 0||ct===!0,Gt=_t.dataReady,ne=w(A,at);if(A.isDepthTexture)ot=_(A.format===fi,A.type),yt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,ot,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ot,at.width,at.height,0,St,B,null));else if(A.isDataTexture)if(bt.length>0){vt&&yt&&e.texStorage2D(i.TEXTURE_2D,ne,ot,bt[0].width,bt[0].height);for(let xt=0,Wt=bt.length;xt<Wt;xt++)nt=bt[xt],vt?Gt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,St,B,nt.data):e.texImage2D(i.TEXTURE_2D,xt,ot,nt.width,nt.height,0,St,B,nt.data);A.generateMipmaps=!1}else vt?(yt&&e.texStorage2D(i.TEXTURE_2D,ne,ot,at.width,at.height),Gt&&Ft(A,at,St,B)):e.texImage2D(i.TEXTURE_2D,0,ot,at.width,at.height,0,St,B,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){vt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,ot,bt[0].width,bt[0].height,at.depth);for(let xt=0,Wt=bt.length;xt<Wt;xt++)if(nt=bt[xt],A.format!==Cn)if(St!==null)if(vt){if(Gt)if(A.layerUpdates.size>0){let ee=th(nt.width,nt.height,A.format,A.type);for(let Ct of A.layerUpdates){let Me=nt.data.subarray(Ct*ee/nt.data.BYTES_PER_ELEMENT,(Ct+1)*ee/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Ct,nt.width,nt.height,1,St,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,at.depth,St,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,ot,nt.width,nt.height,at.depth,0,nt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,at.depth,St,B,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,ot,nt.width,nt.height,at.depth,0,St,B,nt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{vt&&yt&&e.texStorage2D(i.TEXTURE_2D,ne,ot,bt[0].width,bt[0].height);for(let xt=0,Wt=bt.length;xt<Wt;xt++)nt=bt[xt],A.format!==Cn?St!==null?vt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,St,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,ot,nt.width,nt.height,0,nt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Gt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,St,B,nt.data):e.texImage2D(i.TEXTURE_2D,xt,ot,nt.width,nt.height,0,St,B,nt.data)}else if(A.isDataArrayTexture)if(vt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,ot,at.width,at.height,at.depth),Gt)if(A.layerUpdates.size>0){let xt=th(at.width,at.height,A.format,A.type);for(let Wt of A.layerUpdates){let ee=at.data.subarray(Wt*xt/at.data.BYTES_PER_ELEMENT,(Wt+1)*xt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,at.width,at.height,1,St,B,ee)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,B,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,at.width,at.height,at.depth,0,St,B,at.data);else if(A.isData3DTexture)vt?(yt&&e.texStorage3D(i.TEXTURE_3D,ne,ot,at.width,at.height,at.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,B,at.data)):e.texImage3D(i.TEXTURE_3D,0,ot,at.width,at.height,at.depth,0,St,B,at.data);else if(A.isFramebufferTexture){if(yt)if(vt)e.texStorage2D(i.TEXTURE_2D,ne,ot,at.width,at.height);else{let xt=at.width,Wt=at.height;for(let ee=0;ee<ne;ee++)e.texImage2D(i.TEXTURE_2D,ee,ot,xt,Wt,0,St,B,null),xt>>=1,Wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let xt=i.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),at.parentNode!==xt){xt.appendChild(at),d.add(A),xt.onpaint=Wt=>{let ee=Wt.changedElements;for(let Ct of d)ee.includes(Ct.image)&&(Ct.needsUpdate=!0)},xt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let ee=i.RGBA,Ct=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,Ct,Me,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(vt&&yt){let xt=Vt(bt[0]);e.texStorage2D(i.TEXTURE_2D,ne,ot,xt.width,xt.height)}for(let xt=0,Wt=bt.length;xt<Wt;xt++)nt=bt[xt],vt?Gt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,St,B,nt):e.texImage2D(i.TEXTURE_2D,xt,ot,St,B,nt);A.generateMipmaps=!1}else if(vt){if(yt){let xt=Vt(at);e.texStorage2D(i.TEXTURE_2D,ne,ot,xt.width,xt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,B,at)}else e.texImage2D(i.TEXTURE_2D,0,ot,St,B,at);M(A)&&A.mipmapsAutoUpdate===!0&&y(mt),Tt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function te(N,A,$){if(A.image.length!==6)return;let mt=wt(N,A),ct=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);let _t=n.get(ct);if(ct.version!==_t.__version||mt===!0){e.activeTexture(i.TEXTURE0+$);let Tt=le.getPrimaries(le.workingColorSpace),st=A.colorSpace===pi?null:le.getPrimaries(A.colorSpace),at=A.colorSpace===pi||Tt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,ot=[];for(let Ct=0;Ct<6;Ct++)!St&&!B?ot[Ct]=v(A.image[Ct],!0,s.maxCubemapSize):ot[Ct]=B?A.image[Ct].image:A.image[Ct],ot[Ct]=Lt(A,ot[Ct]);let nt=ot[0],bt=r.convert(A.format,A.colorSpace),vt=r.convert(A.type),yt=S(A.internalFormat,bt,vt,A.normalized,A.colorSpace),Gt=A.isVideoTexture!==!0,ne=_t.__version===void 0||mt===!0,xt=ct.dataReady,Wt=w(A,nt);ft(i.TEXTURE_CUBE_MAP,A);let ee;if(A.isDepthTexture){if(yt=_(A.format===fi,A.type),ne)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,nt.width,nt.height,0,bt,vt,null)}else if(St){Gt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,yt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){ee=ot[Ct].mipmaps;for(let Me=0;Me<ee.length;Me++){let qe=ee[Me];A.format!==Cn?bt!==null?Gt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me,0,0,qe.width,qe.height,bt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me,yt,qe.width,qe.height,0,qe.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me,0,0,qe.width,qe.height,bt,vt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me,yt,qe.width,qe.height,0,bt,vt,qe.data)}}}else{if(ee=A.mipmaps,Gt&&ne){ee.length>0&&Wt++;let Ct=Vt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,yt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(B){Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ot[Ct].width,ot[Ct].height,bt,vt,ot[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,ot[Ct].width,ot[Ct].height,0,bt,vt,ot[Ct].data);for(let Me=0;Me<ee.length;Me++){let _i=ee[Me].image[Ct].image;Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me+1,0,0,_i.width,_i.height,bt,vt,_i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me+1,yt,_i.width,_i.height,0,bt,vt,_i.data)}}else{Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,bt,vt,ot[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,bt,vt,ot[Ct]);for(let Me=0;Me<ee.length;Me++){let qe=ee[Me];Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me+1,0,0,bt,vt,qe.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me+1,yt,bt,vt,qe.image[Ct])}}}M(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),_t.__version=ct.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Dt(N,A,$,mt,ct,_t){let Tt=r.convert($.format,$.colorSpace),st=r.convert($.type),at=S($.internalFormat,Tt,st,$.normalized,$.colorSpace),St=n.get(A),B=n.get($);if(B.__renderTarget=A,!St.__hasExternalTextures){let ot=Math.max(1,A.width>>_t),nt=Math.max(1,A.height>>_t);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,_t,at,ot,nt,A.depth,0,Tt,st,null):e.texImage2D(ct,_t,at,ot,nt,0,Tt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ct,B.__webglTexture,0,It(A)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ct,B.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(N,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let mt=A.depthTexture,ct=mt&&mt.isDepthTexture?mt.type:null,_t=_(A.stencilBuffer,ct),Tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(A),_t,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(A),_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,N)}else{let mt=A.textures;for(let ct=0;ct<mt.length;ct++){let _t=mt[ct],Tt=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),at=S(_t.internalFormat,Tt,st,_t.normalized,_t.colorSpace);gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(A),at,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(A),at,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,at,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(N,A,$){let mt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(A.depthTexture);ct.__renderTarget=A;let _t=mt?A.depthTexture.image[0]:A.depthTexture.image;(!ct.__webglTexture||_t.width!==A.width||_t.height!==A.height)&&(_t.width=A.width,_t.height=A.height,A.depthTexture.needsUpdate=!0),mt?Q(A.depthTexture,0):rt(A.depthTexture,0);let Tt=ct.__webglTexture,st=It(A),at=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,St=A.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ui)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Tt,0);else if(A.depthTexture.format===fi)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(N){let A=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let mt=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){let ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",ct)};mt.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=mt}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let mt=0;mt<6;mt++)Nt(A.__webglFramebuffer[mt],N,mt);else N.texture.mipmaps.length>0?Nt(A.__webglFramebuffer[0],N,0):Nt(A.__webglFramebuffer,N,0);else if($){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=i.createRenderbuffer(),Zt(A.__webglDepthbuffer[mt],N,!1);else{let ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,_t)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Zt(A.__webglDepthbuffer,N,!1);else{let ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(N,A,$){let mt=n.get(N);A!==void 0&&Dt(mt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ht(N)}function ue(N){let A=N.texture,$=n.get(N),mt=n.get(A);N.addEventListener("dispose",P),C(N);let ct=N.textures,_t=N.isWebGLCubeRenderTarget===!0,Tt=ct.length>1;if(Tt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=A.version,a.memory.textures++),_t){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(A.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let at=0;at<A.mipmaps.length;at++)$.__webglFramebuffer[st][at]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<A.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let st=0,at=ct.length;st<at;st++){let St=n.get(ct[st]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&gt(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<ct.length;st++){let at=ct[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let St=r.convert(at.format,at.colorSpace),B=r.convert(at.type),ot=S(at.internalFormat,St,B,at.normalized,at.colorSpace,N.isXRRenderTarget===!0),nt=It(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ot,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),ft(i.TEXTURE_CUBE_MAP,A);for(let st=0;st<6;st++)if(A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Dt($.__webglFramebuffer[st][at],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else Dt($.__webglFramebuffer[st],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let st=0,at=ct.length;st<at;st++){let St=ct[st],B=n.get(St),ot=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,B.__webglTexture),ft(ot,St),Dt($.__webglFramebuffer,N,St,i.COLOR_ATTACHMENT0+st,ot,0),M(St)&&y(ot)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(st=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,mt.__webglTexture),ft(st,A),A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Dt($.__webglFramebuffer[at],N,A,i.COLOR_ATTACHMENT0,st,at);else Dt($.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,st,0);M(A)?y(st):A.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ht(N)}function G(N){let A=N.textures;for(let $=0,mt=A.length;$<mt;$++){let ct=A[$];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let _t=b(N),Tt=n.get(ct).__webglTexture;e.bindTexture(_t,Tt),y(_t),e.unbindTexture()}}}let Se=[];function Mt(N){if(N.samples>0){if(gt(N)===!1){let A=N.textures,$=N.width,mt=N.height,ct=i.COLOR_BUFFER_BIT,_t=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(N),st=A.length>1;if(st)for(let St=0;St<A.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<A.length;St++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let B=n.get(A[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,$,mt,0,0,$,mt,ct,i.NEAREST),l===!0&&(Se.length=0,Se.push(i.COLOR_ATTACHMENT0+St),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Se.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let St=0;St<A.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let B=n.get(A[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function It(N){return Math.min(s.maxSamples,N.samples)}function gt(N){let A=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(N){let A=a.render.frame;u.get(N)!==A&&(u.set(N,A),N.update())}function Lt(N,A){let $=N.colorSpace,mt=N.format,ct=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Zi&&$!==pi&&(le.getTransfer($)===ye?(mt!==Cn||ct!==An)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",$)),A}function Vt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=K,this.getTextureUnits=U,this.setTextureUnits=O,this.setTexture2D=rt,this.setTexture2DArray=it,this.setTexture3D=q,this.setTextureCube=Q,this.rebindTextures=ve,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=gt,this.dispose=F}function C_(i,t){function e(n,s=pi){let r,a=le.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===kc)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Ao)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Hc)return i.RGB;if(n===Cn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===Rr||n===Pr||n===Ir||n===Lr)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Lo||n===Do||n===No)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Uo||n===Oo||n===Bo||n===ko||n===Dr||n===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Uo)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Dr)return r.COMPRESSED_RG11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vo||n===Go||n===Ho||n===Wo||n===qo||n===Xo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===Qo||n===jo||n===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===Nr||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:R_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new ch,g={},v=e.getContextAttributes(),M=null,y=null,b=[],S=[],_=new ie,w=null,C=null,E=new cn;E.viewport=new me;let R=new cn;R.viewport=new me;let P=[E,R],D=new yo,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=b[W];return rt===void 0&&(rt=new Rs,b[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=b[W];return rt===void 0&&(rt=new Rs,b[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=b[W];return rt===void 0&&(rt=new Rs,b[W]=rt),rt.getHandSpace()};function z(W){let rt=S.indexOf(W.inputSource);if(rt===-1)return;let it=b[rt];it!==void 0&&(it.update(W.inputSource,W.frame,c||a),it.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let W=0;W<b.length;W++){let rt=S[W];rt!==null&&(S[W]=null,b[W].disconnect(rt))}I=null,F=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),p=null,h=null,d=null,s=null,y=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,q=null,Q=null;v.depth&&(Q=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?fi:ui,q=v.stencil?ns:_n);let pt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(pt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new ke(h.textureWidth,h.textureHeight,{format:Cn,type:An,depthTexture:new Nn(h.textureWidth,h.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ke(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(W){for(let rt=0;rt<W.removed.length;rt++){let it=W.removed[rt],q=S.indexOf(it);q>=0&&(S[q]=null,b[q].disconnect(it))}for(let rt=0;rt<W.added.length;rt++){let it=W.added[rt],q=S.indexOf(it);if(q===-1){for(let pt=0;pt<b.length;pt++)if(pt>=S.length){S.push(it),q=pt;break}else if(S[pt]===null){S[pt]=it,q=pt;break}if(q===-1)break}let Q=b[q];Q&&Q.connect(it)}}function Y(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let rt=W.near,it=W.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(it=m.depthFar)),D.near=R.near=E.near=rt,D.far=R.far=E.far=it,(I!==D.near||F!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,F=D.far),D.layers.mask=W.layers.mask|6,E.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;let q=W.parent,Q=D.cameras;Y(D,q);for(let pt=0;pt<Q.length;pt++)Y(Q[pt],q);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),K(W,D,q)};function K(W,rt,it){it===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(it.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ja*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(W){return g[W]};let U=null;function O(W,rt){if(u=rt.getViewerPose(c||a),f=rt,u!==null){let it=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let q=!1;it.length!==D.cameras.length&&(D.cameras.length=0,q=!0);for(let lt=0;lt<it.length;lt++){let ft=it[lt],wt=null;if(p!==null)wt=p.getViewport(ft);else{let Ft=d.getViewSubImage(h,ft);wt=Ft.viewport,lt===0&&(t.setRenderTargetTextures(y,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(y))}let ht=P[lt];ht===void 0&&(ht=new cn,ht.layers.enable(lt),ht.viewport=new me,P[lt]=ht),ht.matrix.fromArray(ft.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ft.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(wt.x,wt.y,wt.width,wt.height),lt===0&&(D.matrix.copy(ht.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),q===!0&&D.cameras.push(ht)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let lt=d.getDepthInformation(it[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,s.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let lt=0;lt<it.length;lt++){let ft=it[lt].camera;if(ft){let wt=g[ft];wt||(wt=new yr,g[ft]=wt);let ht=d.getCameraImage(ft);wt.sourceTexture=ht}}}}for(let it=0;it<b.length;it++){let q=S[it],Q=b[it];q!==null&&Q!==void 0&&Q.update(q,rt,c||a)}U&&U(W,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),f=null}let et=new Zd;et.setAnimationLoop(O),this.setAnimationLoop=function(W){U=W},this.dispose=function(){}}},I_=new be,af=new Jt;af.set(-1,0,0,0,1,0,0,0,1);function L_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Kc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(af),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,t,e,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(f(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,_=y.length;S<_;S++){let w=y[S];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)u(w[C],S,C,b);else u(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,y,b){if(h(v,M,y,b)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let C=0;C<_.length;C++){let E=_[C],R=x(E,!0);d(E,v.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function h(v,M,y,b){let S=v.value,_=M+"_"+y;if(Array.isArray(S)){b[_]===void 0&&(b[_]=[]);let w=b[_],C=!1;for(let E=0;E<S.length;E++)p(S[E],w,E)===!0&&(C=!0);return C}return p(S,b,_)}function p(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function f(v){let M=v.uniforms,y=0,b=16;for(let _=0,w=M.length;_<w;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,R=C.length;E<R;E++){let P=C[E],D=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(M[_])||Array.isArray(P.value),F=y;for(let H=0,j=D.length;H<j;H++){let Y=D[H],K=x(Y,I),U=y%b,O=U%K.boundary,et=U+O;y+=O,et!==0&&b-et<K.storage&&(y+=b-et),H===0&&(F=y),y+=K.storage}let z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((y-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function F_(){return ei===null&&(ei=new Ci(N_,16,16,Fi,En),ei.name="DFG_LUT",ei.minFilter=Ve,ei.magFilter=Ve,ei.wrapS=Kn,ei.wrapT=Kn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var hl=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=An}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=p,m=new Set([Po,Ro,Co]),g=new Set([An,_n,Us,ns,To,Eo]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,S=null,_=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,P=null,D=null,I=null,F=null;this._outputColorSpace=Sn;let z=0,H=0,j=null,Y=-1,K=null,U=new me,O=new me,et=null,W=new he(0),rt=0,it=e.width,q=e.height,Q=1,pt=null,dt=null,lt=new me(0,0,it,q),ft=new me(0,0,it,q),wt=!1,ht=new Ki,Ft=new eo,kt=!1,te=!1,Dt=new be,Zt=new X,Nt=new me,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ue(){return j===null?Q:1}let G=n;function Se(T,V){return e.getContext(T,V)}let Mt,It,gt,jt,Lt,Vt,N,A,$,mt,ct,_t,Tt,st,at,St,B,ot,nt,bt,vt,yt,Gt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),G===null){let V="webgl2";if(G=Se(V,T),G===null)throw Se(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(T){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),$t("WebGLRenderer: "+T.message),T}function ne(){Mt=new Xx(G),Mt.init(),vt=new C_(G,Mt),It=new Fx(G,Mt,t,vt),gt=new T_(G,Mt),It.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),D=G.createFramebuffer(),I=G.createFramebuffer(),F=G.createFramebuffer(),jt=new Zx(G),Lt=new d_,Vt=new E_(G,Mt,gt,Lt,It,vt,jt),N=new qx(E),A=new Km(G),yt=new Dx(G,A),$=new Yx(G,A,jt,yt),mt=new Kx(G,$,A,yt,jt),ot=new Jx(G,It,Vt),at=new Ux(Lt),ct=new u_(E,N,Mt,It,yt,at),_t=new L_(E,Lt),Tt=new p_,st=new y_(Mt),B=new Lx(E,N,gt,mt,f,l),St=new A_(E,mt,It),Gt=new D_(G,jt,It,gt),nt=new Nx(G,Mt,jt),bt=new $x(G,Mt,jt),jt.programs=ct.programs,E.capabilities=It,E.extensions=Mt,E.properties=Lt,E.renderLists=Tt,E.shadowMap=St,E.state=gt,E.info=jt}x!==An&&(C=new jx(x,e.width,e.height,o,s,r));let xt=new hh(E,G);this.xr=xt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(it,q,!1))},this.getSize=function(T){return T.set(it,q)},this.setSize=function(T,V,tt=!0){if(xt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,q=V,e.width=Math.floor(T*Q),e.height=Math.floor(V*Q),tt===!0&&(e.style.width=T+"px",e.style.height=V+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(it*Q,q*Q).floor()},this.setDrawingBufferSize=function(T,V,tt){it=T,q=V,Q=tt,e.width=Math.floor(T*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(x===An){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,V,tt,Z){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,V,tt,Z),gt.viewport(U.copy(lt).multiplyScalar(ue()).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,V,tt,Z){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,V,tt,Z),gt.scissor(O.copy(ft).multiplyScalar(ue()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){gt.setScissorTest(wt=T)},this.setOpaqueSort=function(T){pt=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,tt=!0){let Z=0;if(T){let J=!1;if(j!==null){let Et=j.texture.format;J=m.has(Et)}if(J){let Et=j.texture.type,Ut=g.has(Et),At=B.getClearColor(),Pt=B.getClearAlpha(),zt=At.r,Kt=At.g,ae=At.b;Ut?(v[0]=zt,v[1]=Kt,v[2]=ae,v[3]=Pt,G.clearBufferuiv(G.COLOR,0,v)):(M[0]=zt,M[1]=Kt,M[2]=ae,M[3]=Pt,G.clearBufferiv(G.COLOR,0,M))}else Z|=G.COLOR_BUFFER_BIT}V&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),B.dispose(),Tt.dispose(),st.dispose(),Vt.dispose(),Lt.dispose(),N.dispose(),mt.dispose(),$.dispose(),yt.dispose(),Gt.dispose(),ct.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",au),xt.removeEventListener("sessionend",ou),Vi.stop()};function Wt(T){T.preventDefault(),Zc("WebGLRenderer: Context Lost."),R=!0}function ee(){Zc("WebGLRenderer: Context Restored."),R=!1;let T=jt.autoReset,V=St.enabled,tt=St.autoUpdate,Z=St.needsUpdate,J=St.type;ne(),jt.autoReset=T,St.enabled=V,St.autoUpdate=tt,St.needsUpdate=Z,St.type=J}function Ct(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Me(T){let V=T.target;V.removeEventListener("dispose",Me),qe(V)}function qe(T){_i(T),Lt.remove(T)}function _i(T){let V=Lt.get(T).programs;V!==void 0&&(V.forEach(function(tt){ct.releaseProgram(tt)}),T.isShaderMaterial&&ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,tt,Z,J,Et){V===null&&(V=Ht);let Ut=J.isMesh&&J.matrixWorld.determinantAffine()<0,At=hm(T,V,tt,Z,J);gt.setMaterial(Z,Ut);let Pt=tt.index,zt=1;if(Z.wireframe===!0){if(Pt=$.getWireframeAttribute(tt),Pt===void 0)return;zt=2}let Kt=tt.drawRange,ae=tt.attributes.position,Ot=Kt.start*zt,oe=(Kt.start+Kt.count)*zt;Et!==null&&(Ot=Math.max(Ot,Et.start*zt),oe=Math.min(oe,(Et.start+Et.count)*zt)),Pt!==null?(Ot=Math.max(Ot,0),oe=Math.min(oe,Pt.count)):ae!=null&&(Ot=Math.max(Ot,0),oe=Math.min(oe,ae.count));let Oe=oe-Ot;if(Oe<0||Oe===1/0)return;yt.setup(J,Z,At,tt,Pt);let Ae,we=nt;if(Pt!==null&&(Ae=A.get(Pt),we=bt,we.setIndex(Ae)),J.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*ue()),we.setMode(G.LINES)):we.setMode(G.TRIANGLES);else if(J.isLine){let en=Z.linewidth;en===void 0&&(en=1),gt.setLineWidth(en*ue()),J.isLineSegments?we.setMode(G.LINES):J.isLineLoop?we.setMode(G.LINE_LOOP):we.setMode(G.LINE_STRIP)}else J.isPoints?we.setMode(G.POINTS):J.isSprite&&we.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))we.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let en=J._multiDrawStarts,Bt=J._multiDrawCounts,ln=J._multiDrawCount,_e=Pt?A.get(Pt).bytesPerElement:1,Gi=Lt.get(Z).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)Gi.setValue(G,"_gl_DrawID",nn),we.render(en[nn]/_e,Bt[nn])}else if(J.isInstancedMesh)we.renderInstances(Ot,Oe,J.count);else if(tt.isInstancedBufferGeometry){let en=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Bt=Math.min(tt.instanceCount,en);we.renderInstances(Ot,Oe,Bt)}else we.render(Ot,Oe)};function ru(T,V,tt,Z){P!==null&&T.isNodeMaterial&&P.setObject(Z,T),kt===!0&&at.setState(T,tt,!1),T.transparent===!0&&T.side===Qe&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,er(T,V,Z),T.side=ti,T.needsUpdate=!0,er(T,V,Z),T.side=Qe):er(T,V,Z)}this.compile=function(T,V,tt=null){tt===null&&(tt=T),P!==null&&P.renderStart(T,V,tt),S=st.get(tt),S.init(V),w.push(S),tt.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),T!==tt&&T.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),te=this.localClippingEnabled,kt=at.init(this.clippingPlanes,te),kt===!0&&at.setGlobalState(this.clippingPlanes,V),P!==null&&St.render(S.state.shadowsArray,tt,V);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Et=J.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let At=Et[Ut];ru(At,tt,V,J),Z.add(At)}else ru(Et,tt,V,J),Z.add(Et)}),S=w.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(T,V,tt=null){let Z=this.compile(T,V,tt);return new Promise(J=>{function Et(){if(Z.forEach(function(Ut){let Pt=Lt.get(Ut).currentProgram;(Pt===void 0||Pt.isReady())&&Z.delete(Ut)}),Z.size===0){J(T);return}setTimeout(Et,10)}Mt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Yl=null;function lm(T){Yl&&Yl(T)}function au(){Vi.stop()}function ou(){Vi.start()}let Vi=new Zd;Vi.setAnimationLoop(lm),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(T){Yl=T,xt.setAnimationLoop(T),T===null?Vi.stop():Vi.start()},xt.addEventListener("sessionstart",au),xt.addEventListener("sessionend",ou),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(T,V);let tt=xt.enabled===!0&&xt.isPresenting===!0,Z=C!==null&&(j===null||tt)&&C.begin(E,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(V),V=xt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,V,j),S=st.get(T,w.length),S.init(V),S.state.textureUnits=Vt.getTextureUnits(),w.push(S),Dt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ft.setFromArrayCamera(V):ht.setFromProjectionMatrix(Dt,Ln,V.reversedDepth),te=this.localClippingEnabled,kt=at.init(this.clippingPlanes,te),b=Tt.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Ut=E.xr.getDepthSensingMesh();Ut!==null&&$l(Ut,V,-1/0,E.sortObjects)}$l(T,V,0,E.sortObjects),b.finish(),P!==null&&P.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(pt,dt),ve=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ve&&B.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),kt===!0&&at.beginShadows();let J=S.state.shadowsArray;if(St.render(J,T,V),kt===!0&&at.endShadows(),(Z&&C.hasRenderPass())===!1){let Ut=b.opaque,At=b.transmissive;if(S.setupLights(),V.isArrayCamera){let Pt=V.cameras;if(At.length>0)for(let zt=0,Kt=Pt.length;zt<Kt;zt++){let ae=Pt[zt];cu(Ut,At,T,ae)}ve&&B.render(T);for(let zt=0,Kt=Pt.length;zt<Kt;zt++){let ae=Pt[zt];lu(b,T,ae,ae.viewport)}}else At.length>0&&cu(Ut,At,T,V),ve&&B.render(T),lu(b,T,V)}j!==null&&H===0&&(Vt.updateMultisampleRenderTarget(j),Vt.updateRenderTargetMipmap(j)),Z&&C.end(E),T.isScene===!0&&T.onAfterRender(E,T,V),yt.resetDefaultState(),Y=-1,K=null,w.pop(),w.length>0?(S=w[w.length-1],Vt.setTextureUnits(S.state.textureUnits),kt===!0&&at.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,P!==null&&P.renderEnd()};function $l(T,V,tt,Z){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Ut=V.isArrayCamera?Ft:ht;if(!T.frustumCulled||T.intersectsFrustum(Ut)){Z&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Dt);let At=mt.update(T),Pt=T.material;Pt.visible&&b.push(T,At,Pt,tt,Nt.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=V.isArrayCamera?Ft:ht;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let At=mt.update(T),Pt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(Dt)),Array.isArray(Pt)){let zt=At.groups;for(let Kt=0,ae=zt.length;Kt<ae;Kt++){let Ot=zt[Kt],oe=Pt[Ot.materialIndex];oe&&oe.visible&&b.push(T,At,oe,tt,Nt.z,Ot,V)}}else Pt.visible&&b.push(T,At,Pt,tt,Nt.z,null,V)}}}let Et=T.children;for(let Ut=0,At=Et.length;Ut<At;Ut++)$l(Et[Ut],V,tt,Z)}function lu(T,V,tt,Z){let{opaque:J,transmissive:Et,transparent:Ut}=T;S.setupLightsView(tt),kt===!0&&at.setGlobalState(E.clippingPlanes,tt),Z&&gt.viewport(U.copy(Z)),J.length>0&&fa(J,V,tt),Et.length>0&&fa(Et,V,tt),Ut.length>0&&fa(Ut,V,tt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function cu(T,V,tt,Z){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Ot=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new ke(1,1,{generateMipmaps:!0,type:Ot?En:An,minFilter:Hn,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let Et=S.state.transmissionRenderTarget[Z.id],Ut=Z.viewport||U;Et.setSize(Ut.z*E.transmissionResolutionScale,Ut.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),Pt=E.getActiveCubeFace(),zt=E.getActiveMipmapLevel();E.setRenderTarget(Et),E.getClearColor(W),rt=E.getClearAlpha(),rt<1&&E.setClearColor(16777215,.5),E.clear(),ve&&B.render(tt);let Kt=E.toneMapping;E.toneMapping=Fn;let ae=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),kt===!0&&at.setGlobalState(E.clippingPlanes,Z),fa(T,tt,Z),Vt.updateMultisampleRenderTarget(Et),Vt.updateRenderTargetMipmap(Et),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let oe=0,Oe=V.length;oe<Oe;oe++){let Ae=V[oe],{object:we,geometry:en,material:Bt,group:ln}=Ae;if(Bt.side===Qe&&we.layers.test(Z.layers)){let _e=Bt.side;Bt.side=un,Bt.needsUpdate=!0,hu(we,tt,Z,en,Bt,ln),Bt.side=_e,Bt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Vt.updateMultisampleRenderTarget(Et),Vt.updateRenderTargetMipmap(Et))}E.setRenderTarget(At,Pt,zt),E.setClearColor(W,rt),ae!==void 0&&(Z.viewport=ae),E.toneMapping=Kt}function fa(T,V,tt){let Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Et=T.length;J<Et;J++){let Ut=T[J],{object:At,geometry:Pt,group:zt}=Ut,Kt=Ut.material;Kt.allowOverride===!0&&Z!==null&&(Kt=Z),At.layers.test(tt.layers)&&hu(At,V,tt,Pt,Kt,zt)}}function hu(T,V,tt,Z,J,Et){P!==null&&J.isNodeMaterial&&P.setObject(T,J),T.onBeforeRender(E,V,tt,Z,J,Et),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(E,V,tt,Z,T,Et),J.transparent===!0&&J.side===Qe&&J.forceSinglePass===!1?(J.side=un,J.needsUpdate=!0,E.renderBufferDirect(tt,V,Z,J,T,Et),J.side=ti,J.needsUpdate=!0,E.renderBufferDirect(tt,V,Z,J,T,Et),J.side=Qe):E.renderBufferDirect(tt,V,Z,J,T,Et),T.onAfterRender(E,V,tt,Z,J,Et)}function uu(T){let V=0;for(let tt of T)tt.texture!==null&&V++;return V}function er(T,V,tt){V.isScene!==!0&&(V=Ht);let Z=Lt.get(T),J=S.state.lights,Et=S.state.shadowsArray,Ut=J.state.version,At=ct.getParameters(T,J.state,Et,V,tt,S.state.lightProbeGridArray),Pt=ct.getProgramCacheKey(At),zt=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let Kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=N.get(T.envMap||Z.environment,Kt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",Me),zt=new Map,Z.programs=zt,Z.programVariants=new Map);let ae=zt.get(Pt);if(ae!==void 0){if(Z.currentProgram===ae&&Z.lightsStateVersion===Ut)return fu(T,At),ae}else At.uniforms=ct.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,tt,At),T.onBeforeCompile(At,E),ae=ct.acquireProgram(At,Pt),zt.set(Pt,ae),Z.uniforms=At.uniforms;let Ot=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=at.uniform),fu(T,At),Z.needsLights=dm(T),Z.lightsStateVersion=Ut,Z.needsLights&&(Ot.ambientLightColor.value=J.state.ambient,Ot.lightProbe.value=J.state.probe,Ot.sunLights.value=J.state.sun,Ot.sunLightShadows.value=J.state.sunShadow,Ot.directionalLights.value=J.state.directional,Ot.directionalLightShadows.value=J.state.directionalShadow,Ot.spotLights.value=J.state.spot,Ot.spotLightShadows.value=J.state.spotShadow,Ot.rectAreaLights.value=J.state.rectArea,Ot.ltc_1.value=J.state.rectAreaLTC1,Ot.ltc_2.value=J.state.rectAreaLTC2,Ot.pointLights.value=J.state.point,Ot.pointLightShadows.value=J.state.pointShadow,Ot.hemisphereLights.value=J.state.hemi,Ot.sunShadowMatrix.value=J.state.sunShadowMatrix,Ot.sunShadowCascade.value=J.state.sunShadowCascade,Ot.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ot.spotLightMatrix.value=J.state.spotLightMatrix,Ot.spotLightMap.value=J.state.spotLightMap,Ot.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=uu(S.state.lightProbeGridArray),Z.currentProgram=ae,Z.uniformsList=null,ae}function cm(T,V,tt,Z,J){let Et=Lt.get(T),Ut=Et.currentProgram.id+","+Z+","+J,At=Et.programVariants.get(Ut);return At===void 0?(At=er(T,V,tt),Et.programVariants.set(Ut,At)):(Et.currentProgram=At,Et.uniformsList=null,Et.outputColorSpace=Z,Et.toneMapping=J),At}function du(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Os.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function fu(T,V){let tt=Lt.get(T);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function hm(T,V,tt,Z,J){V.isScene!==!0&&(V=Ht),Vt.resetTextureUnits();let Et=V.fog,Ut=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,At=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:le.workingColorSpace,Pt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,zt=N.get(Z.envMap||Ut,Pt),Kt=Z.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ae=!!tt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ot=!!tt.morphAttributes.position,oe=!!tt.morphAttributes.normal,Oe=!!tt.morphAttributes.color,Ae=Fn;Z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ae=E.toneMapping);let we=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,en=we!==void 0?we.length:0,Bt=Lt.get(Z),ln=S.state.lights;if(kt===!0&&(te===!0||T!==K)){let Re=T===K&&Z.id===Y;at.setState(Z,T,Re)}let _e=!1,Gi=!1;Z.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==ln.state.version||J.isBatchedMesh&&Bt.batching===!1||!J.isBatchedMesh&&Bt.batching===!0||J.isBatchedMesh&&Bt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Bt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Bt.instancing===!1||!J.isInstancedMesh&&Bt.instancing===!0||J.isSkinnedMesh&&Bt.skinning===!1||!J.isSkinnedMesh&&Bt.skinning===!0||J.isInstancedMesh&&Bt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Bt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Bt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Bt.instancingMorph===!1&&J.morphTexture!==null||Bt.envMap!==zt||Z.fog===!0&&Bt.fog!==Et||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==at.numPlanes||Bt.numIntersection!==at.numIntersection)||Bt.vertexAlphas!==Kt||Bt.vertexTangents!==ae||Bt.morphTargets!==Ot||Bt.morphNormals!==oe||Bt.morphColors!==Oe||Bt.morphTargetsCount!==en||Bt.numLightProbeGrids!==uu(S.state.lightProbeGridArray)?_e=!0:(Bt.outputColorSpace!==At||Bt.toneMapping!==Ae)&&(Gi=!0):(_e=!0,Bt.__version=Z.version);let nn=Bt.currentProgram;(_e===!0||Gi===!0)&&(nn=Gi===!0?cm(Z,V,J,At,Ae):er(Z,V,J),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,nn,Bt));let pa=!1,yi=!1,Hi=!1,de=nn.getUniforms(),Ke=Bt.uniforms;if(gt.useProgram(nn.program)&&(pa=!0,yi=!0,Hi=!0),Z.id!==Y&&(Y=Z.id,yi=!0),pa||K!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(G,"projectionMatrix",T.projectionMatrix),de.setValue(G,"viewMatrix",T.matrixWorldInverse);let Xe=de.map.cameraPosition;Xe!==void 0&&Xe.setValue(G,Zt.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&de.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&de.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,yi=!0,Hi=!0)}if(Bt.needsLights&&(ln.state.sunShadowMap.length>0&&de.setValue(G,"sunShadowMap",ln.state.sunShadowMap,Vt),ln.state.directionalShadowMap.length>0&&de.setValue(G,"directionalShadowMap",ln.state.directionalShadowMap,Vt),ln.state.spotShadowMap.length>0&&de.setValue(G,"spotShadowMap",ln.state.spotShadowMap,Vt),ln.state.pointShadowMap.length>0&&de.setValue(G,"pointShadowMap",ln.state.pointShadowMap,Vt)),J.isSkinnedMesh){de.setOptional(G,J,"bindMatrix"),de.setOptional(G,J,"bindMatrixInverse");let Re=J.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),de.setValue(G,"boneTexture",Re.boneTexture,Vt))}J.isBatchedMesh&&(de.setOptional(G,J,"batchingTexture"),de.setValue(G,"batchingTexture",J._matricesTexture,Vt),de.setOptional(G,J,"batchingIdTexture"),de.setValue(G,"batchingIdTexture",J._indirectTexture,Vt),de.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&de.setValue(G,"batchingColorTexture",J._colorsTexture,Vt));let On=tt.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ot.update(J,tt,nn),(yi||Bt.receiveShadow!==J.receiveShadow)&&(Bt.receiveShadow=J.receiveShadow,de.setValue(G,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(Ke.envMapIntensity.value=V.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=F_()),yi){if(de.setValue(G,"toneMappingExposure",E.toneMappingExposure),Bt.needsLights&&um(Ke,Hi),Et&&Z.fog===!0&&_t.refreshFogUniforms(Ke,Et),_t.refreshMaterialUniforms(Ke,Z,Q,q,S.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Re=y,Xe=0;for(let si of S.state.lightProbeGridArray)si.texture!==null&&(Re.textures[Xe]=si.texture,Re.min[Xe]=si.boundingBox.min,Re.max[Xe]=si.boundingBox.max,Re.resolution[Xe]=si.resolution,Xe++);for(let si in Re)Re[si].length=Xe;Ke.probesSH.value=Re.textures,Ke.probesMin.value=Re.min,Ke.probesMax.value=Re.max,Ke.probesResolution.value=Re.resolution}Os.upload(G,du(Bt),Ke,Vt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Os.upload(G,du(Bt),Ke,Vt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&de.setValue(G,"center",J.center),de.setValue(G,"modelViewMatrix",J.modelViewMatrix),de.setValue(G,"normalMatrix",J.normalMatrix),de.setValue(G,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Re=Z.uniformsGroups;for(let Xe=0,si=Re.length;Xe<si;Xe++){let mu=Re[Xe];Gt.update(mu,nn),Gt.bind(mu,nn)}}return nn}function um(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function dm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,V,tt){let Z=Lt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=V,Lt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:tt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let tt=Lt.get(T);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,tt=0){j=T,z=V,H=tt;let Z=null,J=!1,Et=!1;if(T){let At=Lt.get(T);if(At.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(G.FRAMEBUFFER,At.__webglFramebuffer),U.copy(T.viewport),O.copy(T.scissor),et=T.scissorTest,gt.viewport(U),gt.scissor(O),gt.setScissorTest(et),Y=-1;return}else if(At.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(At.__hasExternalTextures)Vt.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Kt=T.depthTexture;if(At.__boundDepthTexture!==Kt){if(Kt!==null&&Lt.has(Kt)&&(T.width!==Kt.image.width||T.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Et=!0);let zt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[V])?Z=zt[V][tt]:Z=zt[V],J=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?Z=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?Z=zt[tt]:Z=zt,U.copy(T.viewport),O.copy(T.scissor),et=T.scissorTest}else U.copy(lt).multiplyScalar(Q).floor(),O.copy(ft).multiplyScalar(Q).floor(),et=wt;if(tt!==0&&(Z=D),gt.bindFramebuffer(G.FRAMEBUFFER,Z)&&gt.drawBuffers(T,Z),gt.viewport(U),gt.scissor(O),gt.setScissorTest(et),J){let At=Lt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,tt)}else if(Et){let At=V;for(let Pt=0;Pt<T.textures.length;Pt++){let zt=Lt.get(T.textures[Pt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,tt,At)}}else if(T!==null&&tt!==0){let At=Lt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,tt)}Y=-1};function pu(T){let V=Lt.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=It.textureFormatReadable(T.format),V.__typeReadable=It.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,tt,Z,J,Et,Ut,At=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){gt.bindFramebuffer(G.FRAMEBUFFER,Pt);try{let zt=T.textures[At],Kt=zt.format,ae=zt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Ot=pu(zt);if(Ot.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Z&&tt>=0&&tt<=T.height-J&&G.readPixels(V,tt,Z,J,vt.convert(Kt),vt.convert(ae),Et)}finally{let zt=j!==null?Lt.get(j).__webglFramebuffer:null;gt.bindFramebuffer(G.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,V,tt,Z,J,Et,Ut,At=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(V>=0&&V<=T.width-Z&&tt>=0&&tt<=T.height-J){gt.bindFramebuffer(G.FRAMEBUFFER,Pt);let zt=T.textures[At],Kt=zt.format,ae=zt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Ot=pu(zt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,oe),G.bufferData(G.PIXEL_PACK_BUFFER,Et.byteLength,G.STREAM_READ),G.readPixels(V,tt,Z,J,vt.convert(Kt),vt.convert(ae),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Oe=j!==null?Lt.get(j).__webglFramebuffer:null;gt.bindFramebuffer(G.FRAMEBUFFER,Oe);let Ae=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Md(G,Ae,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,oe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Et),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(oe),G.deleteSync(Ae),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,tt=0){let Z=Math.pow(2,-tt),J=Math.floor(T.image.width*Z),Et=Math.floor(T.image.height*Z),Ut=V!==null?V.x:0,At=V!==null?V.y:0;Vt.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,Ut,At,J,Et),gt.unbindTexture()},this.copyTextureToTexture=function(T,V,tt=null,Z=null,J=0,Et=0){let Ut,At,Pt,zt,Kt,ae,Ot,oe,Oe,Ae=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(tt!==null)Ut=tt.max.x-tt.min.x,At=tt.max.y-tt.min.y,Pt=tt.isBox3?tt.max.z-tt.min.z:1,zt=tt.min.x,Kt=tt.min.y,ae=tt.isBox3?tt.min.z:0;else{let de=Math.pow(2,-J);Ut=Math.floor(Ae.width*de),At=Math.floor(Ae.height*de),T.isDataArrayTexture?Pt=Ae.depth:T.isData3DTexture?Pt=Math.floor(Ae.depth*de):Pt=1,zt=0,Kt=0,ae=0}Z!==null?(Ot=Z.x,oe=Z.y,Oe=Z.z):(Ot=0,oe=0,Oe=0);let we=vt.convert(V.format),en=vt.convert(V.type),Bt;V.isData3DTexture?(Vt.setTexture3D(V,0),Bt=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Vt.setTexture2DArray(V,0),Bt=G.TEXTURE_2D_ARRAY):(Vt.setTexture2D(V,0),Bt=G.TEXTURE_2D),gt.activeTexture(G.TEXTURE0),gt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),gt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),gt.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let ln=gt.getParameter(G.UNPACK_ROW_LENGTH),_e=gt.getParameter(G.UNPACK_IMAGE_HEIGHT),Gi=gt.getParameter(G.UNPACK_SKIP_PIXELS),nn=gt.getParameter(G.UNPACK_SKIP_ROWS),pa=gt.getParameter(G.UNPACK_SKIP_IMAGES);gt.pixelStorei(G.UNPACK_ROW_LENGTH,Ae.width),gt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ae.height),gt.pixelStorei(G.UNPACK_SKIP_PIXELS,zt),gt.pixelStorei(G.UNPACK_SKIP_ROWS,Kt),gt.pixelStorei(G.UNPACK_SKIP_IMAGES,ae);let yi=T.isDataArrayTexture||T.isData3DTexture,Hi=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let de=Lt.get(T),Ke=Lt.get(V),On=Lt.get(de.__renderTarget),Re=Lt.get(Ke.__renderTarget);gt.bindFramebuffer(G.READ_FRAMEBUFFER,On.__webglFramebuffer),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Xe=0;Xe<Pt;Xe++)yi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,J,ae+Xe),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(V).__webglTexture,Et,Oe+Xe)),G.blitFramebuffer(zt,Kt,zt+Ut,Kt+At,Ot,oe,Ot+Ut,oe+At,G.DEPTH_BUFFER_BIT,G.NEAREST);gt.bindFramebuffer(G.READ_FRAMEBUFFER,null),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||Lt.has(T)){let de=Lt.get(T),Ke=Lt.get(V);gt.bindFramebuffer(G.READ_FRAMEBUFFER,I),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let On=0;On<Pt;On++)yi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,de.__webglTexture,J,ae+On):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,de.__webglTexture,J),Hi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.__webglTexture,Et,Oe+On):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ke.__webglTexture,Et),J!==0?G.blitFramebuffer(zt,Kt,zt+Ut,Kt+At,Ot,oe,Ot+Ut,oe+At,G.COLOR_BUFFER_BIT,G.NEAREST):Hi?G.copyTexSubImage3D(Bt,Et,Ot,oe,Oe+On,zt,Kt,Ut,At):G.copyTexSubImage2D(Bt,Et,Ot,oe,zt,Kt,Ut,At);gt.bindFramebuffer(G.READ_FRAMEBUFFER,null),gt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Hi?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Bt,Et,Ot,oe,Oe,Ut,At,Pt,we,en,Ae.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Bt,Et,Ot,oe,Oe,Ut,At,Pt,we,Ae.data):G.texSubImage3D(Bt,Et,Ot,oe,Oe,Ut,At,Pt,we,en,Ae):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Et,Ot,oe,Ut,At,we,en,Ae.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Et,Ot,oe,Ae.width,Ae.height,we,Ae.data):G.texSubImage2D(G.TEXTURE_2D,Et,Ot,oe,Ut,At,we,en,Ae);gt.pixelStorei(G.UNPACK_ROW_LENGTH,ln),gt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_e),gt.pixelStorei(G.UNPACK_SKIP_PIXELS,Gi),gt.pixelStorei(G.UNPACK_SKIP_ROWS,nn),gt.pixelStorei(G.UNPACK_SKIP_IMAGES,pa),Et===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(Bt),gt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){z=0,H=0,j=null,gt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var re=(i,t,e)=>i<t?t:i>e?e:i,mi=(i,t,e)=>i+(t-i)*e,ge=(i,t,e)=>{let n=re((i-t)/(e-t),0,1);return n*n*(3-2*n)};function De(i){let t=2166136261;for(let n of String(i))t^=n.charCodeAt(0),t=Math.imul(t,16777619);let e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e}var fe={shell:0,deck:1,web:2,bulkhead:3,cap:4},U_=1200,O_=3600,B_=[1,.62,.75,.8,1],k_={knots:[[0,92,64,0],[.125,104,72,0],[.14,72,50,0],[.215,68,48,0],[.235,118,54,0],[.4,128,64,2],[.62,120,60,2],[.7,104,52,0],[.715,80,40,-3],[.79,76,38,-3],[.81,98,40,-3],[.93,62,27,-5],[1,24,12,-8]],corner:1.6,taper:.16},z_={knots:[[0,84,84,0],[.09,84,84,0],[.1,62,62,0],[.3,62,62,0],[.31,92,92,0],[.42,92,92,0],[.43,64,64,0],[.57,64,64,0],[.58,92,92,0],[.69,92,92,0],[.7,62,62,0],[.9,62,62,0],[.91,84,84,0],[1,84,84,0]],corner:1.3},V_={ship:k_,spine:z_},ks={high:{stations:72,wide:10,tall:6,every:6,decks:[2,4],skin:6,plate:3},medium:{stations:60,wide:8,tall:6,every:6,decks:[2,4],skin:5,plate:2},low:{stations:46,wide:6,tall:4,every:5,decks:[2],skin:3,plate:2}};function of(i,t){let e=i.knots,n=1;for(;n<e.length-1&&t>e[n][0];)n++;let s=e[n-1],r=e[n],a=(t-s[0])/(r[0]-s[0]);return{w:mi(s[1],r[1],a),h:mi(s[2],r[2],a),y:mi(s[3],r[3],a)}}function uh({design:i="ship",tier:t="high",length:e=U_,seed:n="hull",stations:s}={}){let r=V_[i],a=ks[t],o=De(n),l=s??a.stations,c=a.wide,u=i==="spine"?a.wide:a.tall,d=i==="spine"?[Math.floor(c/2)]:a.decks,h=c/2,p=Array.from({length:l+1},(P,D)=>D/l);for(let[P]of r.knots){let D=Math.round(P*l);Math.abs(p[D]-P)<.6/l&&(p[D]=P)}let f=new Map,x=[],m=[],g=2*(c+u),v=P=>(P=(P%g+g)%g,P<c?[P,0]:P<c+u?[c,P-c]:P<2*c+u?[2*c+u-P,u]:[0,g-P]),M=new Map,y=(P,D,I)=>{let F=(I*64+D)*64+P,z=f.get(F);if(z===void 0){let H=of(r,p[I]),j=2*P/c-1,Y=2*D/u-1,K=Math.abs(j)+Math.abs(Y),U=Math.min(1,r.corner/Math.max(K,1e-6)),O=I===0||I===l||a.every&&I%a.every===0;M.has(F)||M.set(F,O?0:o.range(-.2,.2));let et=(p[I]-.5)*e+M.get(F)*e/l;z=x.length/3,x.push(et,H.y+Y*U*H.h,j*U*H.w*(1-(r.taper??0)*Y)),m.push([P,D,I]),f.set(F,z)}return z},b=[],S=[],_=[],w=[],C=P=>Math.min(Math.floor(P/a.every),Math.ceil(l/a.every)-1),E=(P,D,I,F,z,H)=>{b.push(P,D,I,F),S.push(z),_.push(C(H)),w.push(o())};for(let P=0;P<=l;P++){if(P===0||P===l||P%a.every===0){let D=P===0||P===l?fe.cap:fe.bulkhead;for(let I=0;I<u;I++)for(let F=0;F<c;F++){let z=[y(F,I,P),y(F+1,I,P),y(F+1,I+1,P),y(F,I+1,P)];P===0&&z.reverse(),E(...z,D,P)}}if(P===l)break;for(let D=0;D<g;D++){let[I,F]=v(D),[z,H]=v(D+1);E(y(I,F,P),y(z,H,P),y(z,H,P+1),y(I,F,P+1),fe.shell,P)}for(let D of d)for(let I=0;I<c;I++)E(y(I,D,P),y(I+1,D,P),y(I+1,D,P+1),y(I,D,P+1),fe.deck,P);for(let D=0;D<u;D++)E(y(h,D,P),y(h,D+1,P),y(h,D+1,P+1),y(h,D,P+1),fe.web,P)}let R=Math.ceil(l/a.every);return lf({rest:x,quads:b,kind:S,bay:_,tint:w,bays:R,perimeter:g,stations:l,length:e,design:i,every:a.every,us:p,profile:P=>of(r,P)})}function dh(i){let t={rest:[],quads:[],kind:[],bay:[],tint:[],body:[],hulls:i,bays:0};return i.forEach((e,n)=>{let s=t.rest.length/3;for(let r of e.rest)t.rest.push(r);for(let r of e.quads)t.quads.push(r+s);for(let r of e.kind)t.kind.push(r);for(let r of e.bay)t.bay.push(r+t.bays);for(let r of e.tint)t.tint.push(r);for(let r=0;r<e.rest.length/3;r++)t.body.push(n);e.firstNode=s,e.firstBay=t.bays,e.firstQuad=t.quads.length/4-e.quads.length/4,t.bays+=e.bays}),lf(t)}function lf(i){let t=i.quads.length/4,e=i.rest.length/3;i.Q=t,i.N=e,i.rest=Float64Array.from(i.rest),i.quads=Int32Array.from(i.quads),i.kind=Uint8Array.from(i.kind),i.bay=Int16Array.from(i.bay),i.body=i.body?Uint8Array.from(i.body):new Uint8Array(e);let n=i.rest,s=i.quads;i.normal=new Float64Array(t*3),i.area=new Float64Array(t),i.centre=new Float64Array(t*3),i.mass=new Float64Array(e),i.quadMass=new Float64Array(t);for(let a=0;a<t;a++){let[o,l,c,u]=[0,1,2,3].map(x=>s[a*4+x]*3),d=[0,1,2].map(x=>n[c+x]-n[o+x]),h=[0,1,2].map(x=>n[u+x]-n[l+x]),p=[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]].map(x=>x/2),f=Math.hypot(...p)||1;i.area[a]=f;for(let x=0;x<3;x++)i.normal[a*3+x]=p[x]/f,i.centre[a*3+x]=(n[o+x]+n[l+x]+n[c+x]+n[u+x])/4;i.quadMass[a]=f*O_*B_[i.kind[a]];for(let x=0;x<4;x++)i.mass[s[a*4+x]]+=i.quadMass[a]/4}let r=new Map;for(let a=0;a<t;a++)for(let o=0;o<4;o++){let l=s[a*4+o],c=s[a*4+(o+1)%4],u=Math.min(l,c)*1e6+Math.max(l,c);r.has(u)||r.set(u,[]),r.get(u).push(a*4+o)}i.next=new Int32Array(t*4).fill(-1),i.nextA=new Uint8Array(t*4),i.nextB=new Uint8Array(t*4);for(let a of r.values())for(let o of a){let l=o>>2,c=m=>m===fe.shell||m===fe.cap,u=-1,d=-9;for(let m of a){if(m===o)continue;let g=m>>2,v=[0,1,2].reduce((y,b)=>y+i.normal[l*3+b]*i.normal[g*3+b],0),M=(i.kind[l]===i.kind[g]?4:0)+(c(i.kind[l])&&c(i.kind[g])?3:0)+Math.abs(v);M>d&&(d=M,u=m)}if(u<0)continue;let h=u>>2,p=s[l*4+(o&3)],f=[0,1,2,3].find(m=>s[h*4+m]===p),x=[0,1,2,3].find(m=>s[h*4+m]===s[l*4+((o&3)+1)%4]);i.next[o]=h,i.nextA[o]=f,i.nextB[o]=x}return i}var pl=2400,Ne=1/240,ml=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]],Vr=16,zs=class{constructor(t,{strength:e=1,ductility:n=1,seed:s="steel",capacity:r=3}={}){this.s=t,this.r=De(s),this.time=0,this.sweep=0,this.strength=e,this.ductility=n;let{N:a,Q:o}=t,l=this.cap=a*r|0;this.N=a,this.Q=o,this.x=new Float64Array(l*3),this.p=new Float64Array(l*3),this.v=new Float64Array(l*3),this.f=new Float64Array(l*3),this.w=new Float64Array(l),this.m=new Float64Array(l),this.x.set(t.rest),this.origin=new Int32Array(l),this.body=new Uint8Array(l),this.heat=new Float32Array(l),this.parent=new Int32Array(l).fill(-1);for(let m=0;m<a;m++)this.m[m]=t.mass[m],this.w[m]=1/t.mass[m],this.origin[m]=m,this.body[m]=t.body[m];this.q=Int32Array.from(t.quads),this.fan=new Int32Array(l*Vr),this.fans=new Uint8Array(l);for(let m=0;m<o*4;m++){let g=this.q[m];this.fan[g*Vr+this.fans[g]++]=m}let c=this.B=o*6;this.a=new Int32Array(c),this.b=new Int32Array(c),this.L=new Float64Array(c),this.L0=new Float64Array(c),this.y=new Float64Array(c),this.y0=new Float64Array(c),this.tear=new Float64Array(c),this.soft=new Float64Array(c),this.yieldAt=new Float32Array(o).fill(-1);let u=t.rest,d=Ne*Ne,h=(m,g)=>Math.hypot(u[m*3]-u[g*3],u[m*3+1]-u[g*3+1],u[m*3+2]-u[g*3+2]);for(let m=0;m<o;m++){let g=t.kind[m],v=(.72+.56*this.r())*(g===fe.bulkhead?.62:g===fe.deck?.7:g===fe.web?1.1:1);for(let M=0;M<6;M++){let y=m*6+M,b=this.q[m*4+ml[M][0]],S=this.q[m*4+ml[M][1]],_=h(b,S);this.a[y]=b,this.b[y]=S,this.L[y]=this.L0[y]=_;let w=_<1e-6?0:(this.m[b]+this.m[S])*.5*pl*pl/(_*_)*.45;this.soft[y]=_<1e-6?0:1/(w*d),this.y[y]=this.y0[y]=.0028*e*v,this.tear[y]=1+(M<4?.2:.34)*n*(.7+.6*this.r())}}this.tear0=Float64Array.from(this.tear);let p=[],f=new Set;for(let m=0;m<o;m++)for(let g=0;g<4;g++){let v=m*4+g,M=t.next[v];if(M<=m||t.kind[M]!==t.kind[m])continue;let y=(g+3)%4,b=(g+2)%4,S=t.nextA[v],_=t.nextB[v],w=(S-_+4)%4,C=(S+w)%4,E=(_-w+8)%4;for(let[R,P]of[[y,C],[b,E]]){let D=this.q[m*4+R],I=this.q[M*4+P],F=Math.min(D,I)*1e6+Math.max(D,I);f.has(F)||(f.add(F),p.push([m,R,M,P,v]))}}let x=this.D=p.length;this.ba=new Int32Array(x),this.bb=new Int32Array(x),this.bL=new Float64Array(x),this.bL0=new Float64Array(x),this.by=new Float64Array(x),this.bs=new Float64Array(x),this.bend=p,this.near=Array.from({length:o},()=>[]),p.forEach(([m,g,v,M],y)=>{let b=this.q[m*4+g],S=this.q[v*4+M],_=h(b,S);this.ba[y]=b,this.bb[y]=S,this.bL[y]=this.bL0[y]=_,this.by[y]=.0035*e,this.bs[y]=1/((this.m[b]+this.m[S])*.5*pl*pl/(_*_)*.4*d),this.near[m].push(y),this.near[v].push(y)}),this.glow=.5,this.torn=[],this.events=[],this.tears=0,this.fields=[],this.touch=null,this.contactAt=0,this.hits=0}place(t,e){for(let n=0;n<this.N;n++)this.body[n]===t&&e(this.x,this.v,n*3)}advance(t){for(let e=0;e<t;e++)this.touch&&this.contactAt++%4===0&&this.findPairs(4),this.tick()}consume(t){this.a.fill(-1,t*6,t*6+6);for(let e of this.near[t])this.ba[e]=-1;for(let e=t*4;e<t*4+4;e++){let n=this.q[e],s=n*Vr,r=s+this.fans[n];for(let a=s;a<r;a++)if(this.fan[a]===e){this.fan[a]=this.fan[r-1],this.fans[n]--;break}this.fans[n]?(this.m[n]-=this.s.quadMass[t]/4,this.w[n]=1/this.m[n]):(this.m[n]=this.w[n]=0,this.v.fill(0,n*3,n*3+3))}}tick(){let{x:t,p:e,v:n,f:s,w:r,N:a}=this,o=Ne;s.fill(0,0,a*3);for(let c of this.fields)c(this,o);for(let c=0,u=0;c<a;c++,u+=3){let d=r[c]*o;e[u]=t[u],e[u+1]=t[u+1],e[u+2]=t[u+2],t[u]+=(n[u]+=s[u]*d)*o,t[u+1]+=(n[u+1]+=s[u+1]*d)*o,t[u+2]+=(n[u+2]+=s[u+2]*d)*o}this.solve(),this.touch&&this.pairs&&this.collide();let l=1/o;for(let c=0,u=a*3;c<u;c++)n[c]=(t[c]-e[c])*l;this.time+=o,this.torn.length&&this.rip()}solve(){let{x:t,p:e,w:n,a:s,b:r,L:a,L0:o,y:l,y0:c,tear:u,soft:d,B:h}=this,p=.5,f=this.sweep++&1;for(let S=0;S<h;S++){let _=f?h-1-S:S;if(o[_]<1e-6||s[_]<0)continue;let w=s[_],C=r[_],E=w*3,R=C*3,P=t[R]-t[E],D=t[R+1]-t[E+1],I=t[R+2]-t[E+2],F=Math.sqrt(P*P+D*D+I*I)+1e-9,z=a[_],H=F-z,j=z*l[_];if(H>j){z+=H-j;let it=z/o[_]-1;l[_]=c[_]*(it<.05?1+it*9:Math.max(.4,1.45-(it-.05)*5)),a[_]=z,H=j;let q=_/6|0;this.yieldAt[q]<0&&(this.yieldAt[q]=this.time+Ne),z>o[_]*u[_]&&this.torn.push(_)}else if(H<-j){let it=1-z/o[_];if(it<.72){z+=H+j,a[_]=z,l[_]=c[_]*(it<.45?Math.max(.38,1-it*4):.38+(it-.45)*9);let q=_/6|0;this.yieldAt[q]<0&&(this.yieldAt[q]=this.time+Ne)}H=-j}let Y=n[w],K=n[C],U=d[_],O=((t[R]-e[R]-t[E]+e[E])*P+(t[R+1]-e[R+1]-t[E+1]+e[E+1])*D+(t[R+2]-e[R+2]-t[E+2]+e[E+2])*I)/F,et=(H+p*O*.5)/(F*((1+p*.5)*(Y+K)+U)),W=et*Y,rt=et*K;t[E]+=P*W,t[E+1]+=D*W,t[E+2]+=I*W,t[R]-=P*rt,t[R+1]-=D*rt,t[R+2]-=I*rt}let{ba:x,bb:m,bL:g,bL0:v,by:M,bs:y,D:b}=this;for(let S=0;S<b;S++){let _=x[S];if(_<0)continue;let w=m[S],C=_*3,E=w*3,R=t[E]-t[C],P=t[E+1]-t[C+1],D=t[E+2]-t[C+2],I=Math.sqrt(R*R+P*P+D*D)+1e-9,F=g[S],z=I-F,H=v[S]*M[S];z>H?(g[S]=F+z-H,z=H):z<-H&&(F>v[S]*.3&&(g[S]=F+z+H),z=-H);let j=z/(I*(n[_]+n[w]+y[S])),Y=j*n[_],K=j*n[w];t[C]+=R*Y,t[C+1]+=P*Y,t[C+2]+=D*Y,t[E]-=R*K,t[E+1]-=P*K,t[E+2]-=D*K}}centroid(t,e){let{q:n,x:s}=this;for(let r=0;r<3;r++)e[r]=(s[n[t*4]*3+r]+s[n[t*4+1]*3+r]+s[n[t*4+2]*3+r]+s[n[t*4+3]*3+r])/4;return e}rip(){let t=this.torn,e=Math.max(6,this.Q>>7),n=0;for(let s of t){if(n>=e)break;this.split(s)&&n++}t.length=0}loose(t){let{s:e,q:n}=this,s=0;for(let r=0;r<4;r++){let a=t*4+r,o=e.next[a];(o<0||n[a]!==n[o*4+e.nextA[a]]&&n[t*4+(r+1&3)]!==n[o*4+e.nextB[a]])&&s++}return s}split(t){let e=t/6|0;if(this.loose(e)>1&&this.r()<.93)return this.tear[t]*=1.35,!1;let{a:n,b:s,x:r,fan:a,fans:o}=this,l=[n[t],s[t]],c=[0,1,2].map(m=>r[s[t]*3+m]-r[n[t]*3+m]),u=null;for(let m of l){if(this.N+3>=this.cap)return!1;let g=o[m];if(g<2)continue;let v=[0,0,0],M=[],y=[];for(let S=0;S<g;S++){let _=a[m*Vr+S];this.centroid(_>>2,v),((v[0]-r[m*3])*c[0]+(v[1]-r[m*3+1])*c[1]+(v[2]-r[m*3+2])*c[2]>0?M:y).push(_)}if(!M.length||!y.length)continue;let b=g+this.r()*1.5;(!u||b<u.score)&&(u={n:m,front:M,rear:y,score:b})}if(!u)return!1;let{n:d,front:h,rear:p}=u,f=[...this.islands(d,p),...this.islands(d,h)];o[d]=0;let x=new Set;f.forEach((m,g)=>{let v=g?this.N++:d;if(g||(this.heat[d]=Math.max(this.heat[d],this.glow)),g){for(let y=0;y<3;y++)r[v*3+y]=r[d*3+y],this.v[v*3+y]=this.v[d*3+y],this.p[v*3+y]=this.p[d*3+y];this.origin[v]=this.origin[d],this.parent[v]=d,this.body[v]=this.body[d]}g&&(this.heat[v]=Math.max(this.heat[d],this.glow));let M=0;o[v]=0;for(let y of m)a[v*Vr+o[v]++]=y,this.q[y]=v,M+=this.s.quadMass[y>>2]/4,x.add(y>>2);this.m[v]=M,this.w[v]=1/M});for(let m of x)for(let g=0;g<6;g++)n[m*6+g]=this.q[m*4+ml[g][0]],s[m*6+g]=this.q[m*4+ml[g][1]];for(let m of x)for(let g of this.near[m]){if(this.ba[g]<0)continue;let[v,M,y,b,S]=this.bend[g],_=this.q[v*4+(S&3)]===this.q[y*4+this.s.nextA[S]],w=this.q[v*4+((S&3)+1)%4]===this.q[y*4+this.s.nextB[S]];_&&w?(this.ba[g]=this.q[v*4+M],this.bb[g]=this.q[y*4+b]):this.ba[g]=-1}return this.tears++,this.events.push({type:"tear",time:this.time,node:d,other:this.N-1,quad:t/6|0,dir:c}),!0}islands(t,e){let n=[],s=new Set(e);for(;s.size;){let[r]=s;s.delete(r);let a=[r];for(let o=0;o<a.length;o++)for(let l of s)this.share(a[o]>>2,l>>2,t)&&(s.delete(l),a.push(l));n.push(a)}return n}share(t,e,n){for(let s=0;s<4;s++){let r=this.q[t*4+s];if(r!==n){for(let a=0;a<4;a++)if(this.q[e*4+a]===r)return!0}}return!1}findPairs(t){let{x:e,v:n,N:s}=this,r=this.touch,a=r*1.6,o=this.cells??=new Map;o.clear();let l=(f,x,m)=>((f+512)*1024+(x+512))*1024+(m+512),c=this.pairs??=[];c.length=0;let u=this.s.rest,d=0;for(let f=0;f<s*3;f++)Math.abs(n[f])>d&&(d=Math.abs(n[f]));let h=r+Math.min(r*.6,d*Ne*t*2),p=h*h;for(let f=0;f<s;f++){let x=Math.floor(e[f*3]/a),m=Math.floor(e[f*3+1]/a),g=Math.floor(e[f*3+2]/a);for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++)for(let S=-1;S<=1;S++){let _=o.get(l(x+y,m+b,g+S));if(_)for(let w of _){let C=e[f*3]-e[w*3],E=e[f*3+1]-e[w*3+1],R=e[f*3+2]-e[w*3+2];if(!(C*C+E*E+R*R>p)){if(this.body[f]===this.body[w]){let P=this.origin[f]*3,D=this.origin[w]*3,I=u[P]-u[D],F=u[P+1]-u[D+1],z=u[P+2]-u[D+2];if(I*I+F*F+z*z<r*r*4.8)continue}c.push(f,w)}}}let v=l(x,m,g),M=o.get(v);M?M.push(f):o.set(v,[f])}}collide(){let{x:t,p:e,w:n,pairs:s,heat:r}=this,a=this.touch,o=.35;for(let l=0;l<s.length;l+=2){let c=s[l],u=s[l+1],d=c*3,h=u*3,p=t[h]-t[d],f=t[h+1]-t[d+1],x=t[h+2]-t[d+2],m=p*p+f*f+x*x;if(m>=a*a||m<1e-6)continue;let g=Math.sqrt(m),v=n[c]+n[u],M=p/g,y=f/g,b=x/g,S=Math.min(a-g,.35)/v;t[d]-=M*S*n[c],t[d+1]-=y*S*n[c],t[d+2]-=b*S*n[c],t[h]+=M*S*n[u],t[h+1]+=y*S*n[u],t[h+2]+=b*S*n[u];let _=t[h]-e[h]-t[d]+e[d],w=t[h+1]-e[h+1]-t[d+1]+e[d+1],C=t[h+2]-e[h+2]-t[d+2]+e[d+2],E=_*M+w*y+C*b;_-=M*E,w-=y*E,C-=b*E;let R=o/v;if(t[d]+=_*R*n[c],t[d+1]+=w*R*n[c],t[d+2]+=C*R*n[c],t[h]-=_*R*n[u],t[h+1]-=w*R*n[u],t[h+2]-=C*R*n[u],this.body[c]!==this.body[u]){this.hits++;let P=Math.hypot(_,w,C)/Ne;P>25&&(r[c]=Math.min(1,r[c]+P*2e-5),r[u]=Math.min(1,r[u]+P*2e-5)),this.firstHit===void 0&&(this.firstHit=this.time,this.hitAt=[(t[d]+t[h])/2,(t[d+1]+t[h+1])/2,(t[d+2]+t[h+2])/2])}}}momentum(){let{m:t,v:e,x:n,N:s}=this,r=[0,0,0],a=[0,0,0],o=0;for(let l=0;l<s;l++){let c=l*3,u=t[l];o+=u;for(let d=0;d<3;d++)r[d]+=u*e[c+d];a[0]+=u*(n[c+1]*e[c+2]-n[c+2]*e[c+1]),a[1]+=u*(n[c+2]*e[c]-n[c]*e[c+2]),a[2]+=u*(n[c]*e[c+1]-n[c+1]*e[c])}return{P:r,A:a,mass:o}}};var gl=class{constructor(t,e){this.s=t,this.cap=e,this.nodeRows=Math.ceil(e*4/1024),this.nodes=new Float32Array(this.nodeRows*1024*4),this.cellRows=Math.ceil(t.Q*3/1024),this.cells=new Float32Array(this.cellRows*1024*4),this.D=new Float64Array(e*9),this.n=new Float32Array(e),this.es=new Float32Array(e),this.ex=new Float32Array(e),this.inv=new Float64Array(t.Q*9),this.len=new Float64Array(t.Q*2),this.amp=new Float32Array(t.Q*8),this.opened=[],this.wasOpen=new Uint8Array(t.Q*4),this.bays=new Uint8Array(t.bays);let n=t.rest,s=t.quads;for(let r=0;r<t.Q;r++){let[a,o,l,c]=[0,1,2,3].map(v=>s[r*4+v]*3),u=[],d=[],h=[0,1,2].map(v=>t.normal[r*3+v]);for(let v=0;v<3;v++)u[v]=(n[o+v]+n[l+v]-n[a+v]-n[c+v])/2,d[v]=(n[c+v]+n[l+v]-n[a+v]-n[o+v])/2;let p=(v,M)=>[v[1]*M[2]-v[2]*M[1],v[2]*M[0]-v[0]*M[2],v[0]*M[1]-v[1]*M[0]],f=p(d,h),x=p(h,u),m=p(u,d),g=u[0]*f[0]+u[1]*f[1]+u[2]*f[2]||1;for(let v=0;v<3;v++)this.inv[r*9+v]=f[v]/g,this.inv[r*9+3+v]=x[v]/g,this.inv[r*9+6+v]=m[v]/g;this.len[r*2]=Math.hypot(...u),this.len[r*2+1]=Math.hypot(...d)}}reset(){this.wasOpen.fill(0),this.bays.fill(0),this.opened.length=0}pose({x:t,q:e,N:n,origin:s,heat:r,scorch:a,well:o,t:l}){let{s:c,D:u,n:d,es:h,ex:p,inv:f,len:x,nodes:m}=this,g=c.rest,v=c.Q,M=o?.cut(l)??0;u.fill(0,0,n*9),d.fill(0,0,n),h.fill(0,0,n),p.fill(0,0,n);for(let y=0;y<v;y++){if(M&&o.outer[y]<M)continue;let b=y*4,S=e[b],_=e[b+1],w=e[b+2],C=e[b+3],E=S*3,R=_*3,P=w*3,D=C*3,I=y*9,F=(t[R]+t[P]-t[E]-t[D])*.5,z=(t[R+1]+t[P+1]-t[E+1]-t[D+1])*.5,H=(t[R+2]+t[P+2]-t[E+2]-t[D+2])*.5,j=(t[D]+t[P]-t[E]-t[R])*.5,Y=(t[D+1]+t[P+1]-t[E+1]-t[R+1])*.5,K=(t[D+2]+t[P+2]-t[E+2]-t[R+2])*.5,U=z*K-H*Y,O=H*j-F*K,et=F*Y-z*j,W=1/(Math.sqrt(U*U+O*O+et*et)+1e-9);U*=W,O*=W,et*=W;let rt=f[I],it=f[I+1],q=f[I+2],Q=f[I+3],pt=f[I+4],dt=f[I+5],lt=f[I+6],ft=f[I+7],wt=f[I+8],ht=F*rt+j*Q+U*lt,Ft=F*it+j*pt+U*ft,kt=F*q+j*dt+U*wt,te=z*rt+Y*Q+O*lt,Dt=z*it+Y*pt+O*ft,Zt=z*q+Y*dt+O*wt,Nt=H*rt+K*Q+et*lt,Ht=H*it+K*pt+et*ft,ve=H*q+K*dt+et*wt,ue=Math.sqrt(F*F+z*z+H*H)/x[y*2]-1,G=Math.sqrt(j*j+Y*Y+K*K)/x[y*2+1]-1;for(let Se=0;Se<4;Se++){let Mt=e[b+Se],It=Mt*9;u[It]+=ht,u[It+1]+=Ft,u[It+2]+=kt,u[It+3]+=te,u[It+4]+=Dt,u[It+5]+=Zt,u[It+6]+=Nt,u[It+7]+=Ht,u[It+8]+=ve,d[Mt]++,h[Mt]+=ue,p[Mt]+=G}}for(let y=0;y<n;y++){let b=1/(d[y]||1),S=y*9,_=s[y]*3,w=y*3,C=y*16,E=g[_],R=g[_+1],P=g[_+2];for(let D=0;D<3;D++){let I=u[S+D*3]*b,F=u[S+D*3+1]*b,z=u[S+D*3+2]*b;m[C+D*4]=I,m[C+D*4+1]=F,m[C+D*4+2]=z,m[C+D*4+3]=t[w+D]-I*E-F*R-z*P}m[C+12]=h[y]*b,m[C+13]=p[y]*b,m[C+14]=r?r[y]:0,m[C+15]=a?a[_/3]:0}this.rims(t,e,o,M)}rims(t,e,n,s){let{s:r,amp:a,cells:o,wasOpen:l}=this,c=r.Q,u=r.next,d=r.nextA,h=r.nextB;if(this.bays.fill(0),s)for(let p=0;p<r.bays;p++)n.bayReach[p]<s&&(this.bays[p]=1);for(let p=0;p<c;p++){let f=p*12,x=p*4;if(s&&n.outer[p]<s){o[f]=-1;continue}o[f]=e[x],o[f+1]=e[x+1],o[f+2]=e[x+2],o[f+3]=e[x+3];for(let m=0;m<4;m++){let g=x+m,v=u[g],M=0,y=0;if(v>=0&&!(s&&n.outer[v]<s)){let b=e[g],S=e[v*4+d[g]],_=e[x+(m+1&3)],w=e[v*4+h[g]];b!==S&&(M=cf(t,b*3,S*3)),_!==w&&(y=cf(t,_*3,w*3)),(M>0||y>0)&&(this.bays[r.bay[p]]=1),M>.3&&y>.3&&!l[g]&&(l[g]=1,this.opened.push(g))}o[f+4+m*2]=a[p*8+m*2]=M,o[f+5+m*2]=a[p*8+m*2+1]=y}}}};function cf(i,t,e){let n=Math.sqrt((i[t]-i[e])**2+(i[t+1]-i[e+1])**2+(i[t+2]-i[e+2])**2)/11;return n>1?1:n}var Ue={hull:0,lining:1,rim:2,deck:3,truss:4,fitting:5,engine:6,machine:7,glass:8},Gr=3.2;function hf(i,{skin:t,plate:e},{detail:n=1}={}){let s=[],r=[],a=[],o=[],l=[],c=[],u=[],d=[],h=Array.from({length:i.bays},()=>[]),p=Array.from({length:i.bays},()=>[]),f=u,x=null,m=i.rest,g=i.quads,v=0,M=(U,O,et)=>m[g[U*4+O]*3+et],y=(U,O,et,W)=>(M(U,0,W)*(1-O)+M(U,1,W)*O)*(1-et)+(M(U,3,W)*(1-O)+M(U,2,W)*O)*et,b=(U,O,et,W,rt,it,q,Q,pt)=>(s.push(O[0],O[1],O[2]),r.push(Math.round(et[0]*127),Math.round(et[1]*127),Math.round(et[2]*127),0),a.push(U),o.push(Math.round(Math.min(1,Math.max(0,W))*65535),Math.round(Math.min(1,Math.max(0,rt))*65535)),Math.abs(et[0])>.7?l.push(O[2],O[1]):Math.abs(et[1])>Math.abs(et[2])?l.push(O[0],O[2]):l.push(O[0],O[1]),c.push(it,q,Math.round(Q*255),Math.round(pt*255)),v++),S=(U,O,et,W)=>{let rt=W?[U,et,O]:[U,O,et];f.push(...rt),x?.push(...rt)},_=(U,O,et,W,rt,it,q)=>{let Q=v,pt=it?q.map(dt=>-dt):q;for(let dt=0;dt<=O;dt++)for(let lt=0;lt<=O;lt++){let ft=lt/O,wt=dt/O;b(U,[0,1,2].map(ht=>y(U,ft,wt,ht)+q[ht]*et),pt,ft,wt,W,255,rt,i.tint[U])}for(let dt=0;dt<O;dt++)for(let lt=0;lt<O;lt++){let ft=Q+dt*(O+1)+lt;S(ft,ft+1,ft+O+2,it),S(ft,ft+O+2,ft+O+1,it)}},w=(U,O,et,W,rt)=>{for(let it=0;it<4;it++){let q=v,Q=ft=>it===0?[ft,0]:it===1?[1,ft]:it===2?[1-ft,1]:[0,1-ft],pt=Q(.5),dt=[0,1,2].map(ft=>y(U,pt[0],pt[1],ft)-i.centre[U*3+ft]),lt=Math.hypot(...dt)||1;for(let ft=0;ft<3;ft++)dt[ft]/=lt;for(let ft=0;ft<=O;ft++){let[wt,ht]=Q(ft/O);for(let Ft of[et,W])b(U,[0,1,2].map(kt=>y(U,wt,ht,kt)+rt[kt]*Ft),dt,wt,ht,Ue.rim,it,1,i.tint[U])}for(let ft=0;ft<O;ft++){let wt=q+ft*2;S(wt,wt+1,wt+3),S(wt,wt+3,wt+2)}}},C=(U,O,et,W,rt,it,q,{type:Q=Ue.fitting,base:pt=0,ao:dt=.55,rnd:lt=.5,taper:ft=0,turn:wt=0}={})=>{let ht=[0,1,2].map(Mt=>M(U,1,Mt)-M(U,0,Mt)),Ft=[0,1,2].map(Mt=>M(U,3,Mt)-M(U,0,Mt)),kt=Math.hypot(...ht)||1,te=Math.hypot(...Ft)||1,Dt=x;q<4&&Math.min(rt,it)<9&&(x=null);let Zt=[0,1,2].map(Mt=>y(U,et,W,Mt)),Nt=ht.map(Mt=>Mt/kt);if(Math.abs(O[0])<.8){let Mt=[0,-O[2],O[1]],It=Math.hypot(...Mt),gt=Mt[1]*ht[1]+Mt[2]*ht[2]<0?-1:1;Math.abs(ht[0])<kt*.5&&(Nt=Mt.map(jt=>jt/It*gt))}let Ht=[O[1]*Nt[2]-O[2]*Nt[1],O[2]*Nt[0]-O[0]*Nt[2],O[0]*Nt[1]-O[1]*Nt[0]],ve=Ht[0]*Ft[0]+Ht[1]*Ft[1]+Ht[2]*Ft[2]<0?-1:1;if(Ht=Ht.map(Mt=>Mt*ve),wt){let Mt=Math.cos(wt),It=Math.sin(wt),gt=Nt.map((jt,Lt)=>jt*Mt+Ht[Lt]*It);Ht=Ht.map((jt,Lt)=>jt*Mt-Nt[Lt]*It),Nt=gt}let ue=(Mt,It,gt)=>{let jt=gt>0?1-ft:1;return[[0,1,2].map(Vt=>Zt[Vt]+Nt[Vt]*Mt*rt*.5*jt+Ht[Vt]*It*it*.5*jt+O[Vt]*(pt+(gt>0?q:-1))),et+Mt*rt*.5/kt,W+It*it*.5/te]},G=(Mt,It,gt)=>{let jt=v;Mt.forEach((A,$)=>b(U,A[0],It,A[1],A[2],Q,255,gt[$],lt));let Lt=[0,1,2].map(A=>Mt[1][0][A]-Mt[0][0][A]),Vt=[0,1,2].map(A=>Mt[2][0][A]-Mt[0][0][A]),N=(Lt[1]*Vt[2]-Lt[2]*Vt[1])*It[0]+(Lt[2]*Vt[0]-Lt[0]*Vt[2])*It[1]+(Lt[0]*Vt[1]-Lt[1]*Vt[0])*It[2]<0;S(jt,jt+1,jt+2,N),S(jt,jt+2,jt+3,N)},Se=1;G([ue(-1,-1,1),ue(1,-1,1),ue(1,1,1),ue(-1,1,1)],O,[Se,Se,Se,Se]);for(let[Mt,It]of[[0,1],[0,-1],[1,1],[1,-1]]){let gt=(Mt?Ht:Nt).map(Lt=>Lt*It),jt=Mt?[[-1,It],[1,It]]:[[It,-1],[It,1]];G([ue(...jt[0],0),ue(...jt[1],0),ue(...jt[1],1),ue(...jt[0],1)],gt,[dt,dt,Se,Se])}x=Dt},E=(U,O,et,W,rt,it,q)=>{let Q=[0,1,2].map(ht=>y(U,et,W,ht)),pt=18,dt=Math.abs(O[1])<.9?[0,1,0]:[1,0,0],lt=[O[1]*dt[2]-O[2]*dt[1],O[2]*dt[0]-O[0]*dt[2],O[0]*dt[1]-O[1]*dt[0]],ft=Math.hypot(...lt);for(let ht=0;ht<3;ht++)lt[ht]/=ft;let wt=[O[1]*lt[2]-O[2]*lt[1],O[2]*lt[0]-O[0]*lt[2],O[0]*lt[1]-O[1]*lt[0]];for(let ht of[0,1])for(let Ft=0;Ft<2;Ft++){let kt=v,te=[[rt,0],[rt+(it-rt)*.62,q*.4],[it,q]].slice(Ft,Ft+2);for(let[Dt,Zt]of te)for(let Nt=0;Nt<=pt;Nt++){let Ht=Nt/pt*6.2832,ve=[0,1,2].map(G=>(lt[G]*Math.cos(Ht)+wt[G]*Math.sin(Ht))*(ht?-1:1)),ue=Dt-ht*1.2;b(U,[0,1,2].map(G=>Q[G]+(lt[G]*Math.cos(Ht)+wt[G]*Math.sin(Ht))*ue+O[G]*Zt),ve,et,W,ht?Ue.engine:Ue.fitting,255,ht?1-Zt/q:.8,.3)}for(let Dt=0;Dt<pt;Dt++){let Zt=kt+Dt;S(Zt,Zt+1,Zt+pt+2,ht),S(Zt,Zt+pt+2,Zt+pt+1,ht)}}},R=(U,O,et,W,rt)=>{let it=[0,1,2].map(ht=>y(U,et,W,ht)),q=Math.abs(O[1])<.9?[0,1,0]:[1,0,0],Q=[O[1]*q[2]-O[2]*q[1],O[2]*q[0]-O[0]*q[2],O[0]*q[1]-O[1]*q[0]],pt=Math.hypot(...Q);for(let ht=0;ht<3;ht++)Q[ht]/=pt;let dt=[O[1]*Q[2]-O[2]*Q[1],O[2]*Q[0]-O[0]*Q[2],O[0]*Q[1]-O[1]*Q[0]],lt=v,ft=12,wt=4;for(let ht=0;ht<=wt;ht++)for(let Ft=0;Ft<=ft;Ft++){let kt=Ft/ft*6.2832,te=ht/wt*1.5708,Dt=[0,1,2].map(Zt=>(Q[Zt]*Math.cos(kt)+dt[Zt]*Math.sin(kt))*Math.cos(te)+O[Zt]*Math.sin(te));b(U,[0,1,2].map(Zt=>it[Zt]+Dt[Zt]*rt),Dt,et,W,Ue.fitting,255,.5+.5*ht/wt,.8)}for(let ht=0;ht<wt;ht++)for(let Ft=0;Ft<ft;Ft++){let kt=lt+ht*(ft+1)+Ft;S(kt,kt+1,kt+ft+2),S(kt,kt+ft+2,kt+ft+1)}};for(let U=0;U<i.Q;U++){let O=i.kind[U],et=[0,1,2].map(q=>i.normal[U*3+q]),W=i.hulls?.findLast(q=>U>=q.firstQuad)??i,rt=()=>{f=u,x=d},it=q=>{f=h[i.bay[U]],x=q?p[i.bay[U]]:null};if(O===fe.shell||O===fe.cap){let[q,Q,pt]=[0,1,2].map(Dt=>i.centre[U*3+Dt]),dt=q/W.length+.5,lt=W.profile(Math.min(1,Math.max(0,dt))),wt=(O===fe.cap?Math.sign(q)*et[0]:(Q-lt.y)*et[1]+pt*et[2])<0,ht=wt?et.map(Dt=>-Dt):et;rt(),P(U,t,0,Ue.hull,1,wt,ht,et),it(!1),P(U,Math.max(2,t>>1),-Gr,Ue.lining,.75,!wt,ht,et,!0),w(U,t,0,-Gr,ht);let Ft=De("fit"+W.design+Math.round(q/9)+"/"+Math.round(Q/9)+"/"+Math.round(Math.abs(pt)/9)),kt=pt<0,te=Dt=>kt?1-Dt:Dt;if(O===fe.shell)C(U,ht.map(Dt=>-Dt),.5,.04,D(U,0)*.98,1.6,5.5,{type:Ue.lining,base:Gr,ao:.6,rnd:.2}),C(U,ht.map(Dt=>-Dt),.04,.5,1.3,D(U,3)*.98,3.4,{type:Ue.lining,base:Gr,ao:.6,rnd:.3}),t>3&&C(U,ht.map(Dt=>-Dt),.54,.5,1,D(U,3)*.98,2.4,{type:Ue.lining,base:Gr,ao:.6,rnd:.4}),rt(),H(U,ht,dt,lt,Q,pt,Ft,te,W);else if(q<0&&W.design==="ship"){rt();let Dt=[[0,0,27],[-52,18,17],[52,18,17],[-52,-22,17],[52,-22,17]];for(let[Zt,Nt,Ht]of Dt)I(U,Zt,Nt+lt.y)&&(E(U,ht,...F(U,Zt,Nt+lt.y),Ht*.5,Ht,Ht*1.5),C(U,ht,...F(U,Zt,Nt+lt.y),Ht*1.5,Ht*1.5,5,{rnd:.2,turn:.78}))}else for(let Dt=(rt(),0);Dt<3*n;Dt++)C(U,ht,Ft(),Ft(),Ft.range(3,12),Ft.range(3,12),Ft.range(1,7),{rnd:Ft()})}else{let q=O===fe.deck?Ue.deck:Ue.truss,Q=De("in"+U);if(it(!0),_(U,e,.9,q,.8,!1,et),it(!1),_(U,e,-.9,q,.55,!0,et),w(U,e,.9,-.9,et),O===fe.deck){let pt=et[1]>0?et:et.map(dt=>-dt);for(let dt=0;dt<(n>.7?3:1);dt++){let lt=Q()<.25;C(U,pt,Q.range(.15,.85),Q.range(.15,.85),Q.range(2.5,8),Q.range(2.5,8),lt?Q.range(9,19):Q.range(1.5,6),{type:Ue.machine,base:.9,rnd:Q()})}C(U,pt.map(dt=>-dt),.5,.5,D(U,0)*.98,1.4,3,{type:Ue.truss,base:.9,rnd:.5})}else(O===fe.web||O===fe.bulkhead)&&(C(U,et,.5,.5,1.6,D(U,3),2.2,{type:Ue.truss,base:.9,rnd:.5}),C(U,et.map(pt=>-pt),.5,.5,D(U,0),1.6,2.2,{type:Ue.truss,base:.9,rnd:.5}))}}function P(U,O,et,W,rt,it,q,Q,pt){let dt=v,lt=pt?q.map(ft=>-ft):q;for(let ft=0;ft<=O;ft++)for(let wt=0;wt<=O;wt++)b(U,[0,1,2].map(ht=>y(U,wt/O,ft/O,ht)+q[ht]*et),lt,wt/O,ft/O,W,255,rt,i.tint[U]);for(let ft=0;ft<O;ft++)for(let wt=0;wt<O;wt++){let ht=dt+ft*(O+1)+wt,Ft=x;if(O%2===0&&(x=null),S(ht,ht+1,ht+O+2,it),S(ht,ht+O+2,ht+O+1,it),x=Ft,x&&O%2===0&&wt%2===0&&ft%2===0){let kt=O+1,te=[[ht,ht+2,ht+2*kt+2],[ht,ht+2*kt+2,ht+2*kt]];for(let[Dt,Zt,Nt]of te)x.push(...it?[Dt,Nt,Zt]:[Dt,Zt,Nt])}}}function D(U,O){return Math.hypot(...[0,1,2].map(et=>M(U,O,et)-M(U,(O+1)%4,et)))}function I(U,O,et){let W=[0,1,2,3].map(it=>M(U,it,2)),rt=[0,1,2,3].map(it=>M(U,it,1));return O>=Math.min(...W)&&O<Math.max(...W)&&et>=Math.min(...rt)&&et<Math.max(...rt)}function F(U,O,et){let W=[.5,.5],rt=1e9;for(let it=0;it<=8;it++)for(let q=0;q<=8;q++){let Q=(y(U,it/8,q/8,2)-O)**2+(y(U,it/8,q/8,1)-et)**2;Q<rt&&(rt=Q,W=[it/8,q/8])}return W}function z(U){return U<0}function H(U,O,et,W,rt,it,q,Q,pt){let dt=D(U,0),lt=D(U,3),ft=O[1]>.8,wt=O[1]<-.8,ht=Math.abs(O[2])>.7,Ft=pt.design==="ship"?W.w<82&&et<.85:W.w<70,kt=lt/pt.length,te=ht&&Math.abs(rt-W.y)<14,Dt=(ft||wt)&&Math.abs(it)<dt*1.1,Zt=(Nt,Ht,ve,ue)=>{for(let G=0;G<Nt;G++){let Se=q.range(1.5,Ht),Mt=q.range(1.5,ve),It=q.range(.8,ue);C(U,O,Q(q.range(.08,.92)),q.range(.08,.92),Se,Mt,It,{rnd:q(),taper:q()<.25?.2:0})}};if(!Ft&&!te&&(q()<.86&&C(U,O,Q(.5),.5,dt*.93,lt*q.pick([.95,.95,.62]),q.range(.7,1.7),{type:Ue.hull,ao:.7,rnd:q(),taper:.02}),q()<.2*n&&Zt(2+q()*3,5,8,2.2),q()<.12*n&&C(U,O,Q(q.range(.3,.7)),.5,dt*.3,lt*.7,q.range(2,3.4),{type:Ue.hull,ao:.6,rnd:q(),taper:.12})),Ft&&(Zt((5+q()*6)*n,6,8,5),q()<.4&&C(U,O,Q(.5),.5,dt*.6,lt*.8,q.range(3,6),{rnd:q(),taper:.1})),te&&Zt((4+q()*4)*n,5,6,2.6),(Ft||te)&&n>.5)for(let Nt=0;Nt<3;Nt++)C(U,O,Q(q.range(.1,.9)),.5,q.range(.6,1.5),lt*1.01,q.range(1,2.4),{rnd:q()});if((Ft||Dt)&&q()<.06&&C(U,O,Q(q()),q(),.6,.6,q.range(10,26),{rnd:.9}),pt.design==="ship"){if(ft&&Math.abs(it)<dt*1.1&&et>.3&&et<.665){let Nt=Math.max(0,1-Math.abs(et-.56)/.11),Ht=Math.max(Nt*Nt*46,7*q.range(.6,1.3)),ve=Q(.36),ue=dt*.8*(1-.15*Nt);C(U,O,ve,.5,ue,lt*.9,Ht*.55+3,{type:Ue.hull,rnd:q(),taper:.05,ao:.5}),C(U,O,ve-(z(it)?-.05:.05),.5,ue*.68,lt*.74,Ht*.45+2,{base:Ht*.55+3,type:Ue.hull,rnd:q(),taper:.08,ao:.5}),Nt>.55&&(C(U,O,ve,.5,ue*.72,lt*.4,5,{base:Ht+5,type:Ue.glass,rnd:.5}),C(U,O,ve,.5,ue*.8,lt*.5,2.4,{base:Ht+10,rnd:.4}),C(U,O,ve,.4,.9,.9,34*Nt,{base:Ht+12,rnd:.9})),Zt(4*n,3,4,2)}for(let Nt of[.27,.32,.62,.67])if((ft||wt)&&Math.abs(et-Nt)<kt*.5&&Math.abs(it)>dt*1.6&&Math.abs(it)<dt*2.7){C(U,O,.5,.5,17,16,3,{rnd:.3,taper:.1}),C(U,O,.5,.5,13,14,6.5,{base:3,rnd:.6,taper:.28});for(let Ht of[-.12,.12])C(U,O,.5+Ht,1.05,1.5,30,1.7,{base:5,rnd:.1})}}else!Ft&&q()<.1&&R(U,O,Q(.5),.5,q.range(5,8))}let j=new Le;j.setAttribute("position",new Pe(new Float32Array(s),3)),j.setAttribute("normal",new Pe(new Int8Array(r),4,!0)),j.setAttribute("cell",new Pe(new Float32Array(a),1)),j.setAttribute("st",new Pe(new Uint16Array(o),2,!0)),j.setAttribute("uv",new Pe(new Float32Array(l),2)),j.setAttribute("mat",new Pe(new Uint8Array(c),4));let Y=(U,O,et)=>{let W=O.length,rt=[[0,W]];for(let Q of et)rt.push([W,Q.length]),W+=Q.length;let it=new Uint32Array(W),q=0;for(let Q of[O,...et])it.set(Q,q),q+=Q.length;U.setIndex(new Pe(it,1)),U.boundingSphere=new Dn(new X,1e6),U.userData.range=rt};Y(j,u,h);let K=new Le;for(let U of["position","normal","cell","st","uv","mat"])K.setAttribute(U,j.attributes[U]);return Y(K,d,p),{hull:j,shade:K}}var G_=new Ni(-1,1,1,-1,0,1),fh=class extends Le{constructor(){super(),this.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ie([0,2,0,0,2,0],2))}},H_=new fh,Ui=class{constructor(t){this._mesh=new ze(H_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,G_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var uf=`
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D tNode,tCell,tFixed;
uniform float uWave,uSize;
in vec3 position;in vec4 normal;in float cell;in vec2 st;in vec2 uv;in vec4 mat;
vec4 at(sampler2D t,int i){return texelFetch(t,ivec2(i&1023,i>>10),0);}
float saw(float x){return abs(fract(x)-.5)*4.-1.;}
// The torn line, from the place in the whole hull: both sides agree on it.
float jag(vec3 p){
  float a=dot(p,vec3(.071,.083,.079)),b=dot(p,vec3(.23,.19,-.21)),c=dot(p,vec3(-.61,.57,.63));
  return saw(a)*.5+saw(b+.3)*.36+saw(c)*.2;
}
// Buckles too small for the lattice: height and slope from the strain.
vec3 buckle(vec2 p,vec2 e){
  vec2 k=vec2(1.,1.17)*6.2832/uWave;
  vec2 a=.2*uWave*sqrt(clamp(-e-.012,0.,.3));
  vec2 f=p*k+vec2(sin(p.y*.021)*2.1,sin(p.x*.017)*2.3);
  vec2 s=sin(f),c=cos(f),d=.68+.32*cos(f.yx*.5);
  return vec3(dot(a*c,d),-a.x*k.x*s.x*d.x-a.y*c.y*.16*k.x*sin(f.x*.5),-a.y*k.y*s.y*d.y-a.x*c.x*.16*k.y*sin(f.y*.5));
}
`,df=`
  int id=int(cell+.5);
  vec4 ids=at(tCell,id*3),ea=at(tCell,id*3+1),eb=at(tCell,id*3+2);
  if(ids.x<0.){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec2 q=st;vec3 rest=position;
  int edge=int(mat.y+.5);
  float rim=0.;
  vec4 seam=vec4(0.);
  bool open=any(greaterThan(ea,vec4(0.)))||any(greaterThan(eb,vec4(0.)));
  if(edge<4){
    vec2 w=edge==0?ea.xy:edge==1?ea.zw:edge==2?eb.xy:eb.zw;
    if(w.x+w.y<=0.){gl_Position=vec4(0.,0.,2.,1.);return;}
  }
  if(open){
    vec3 U=at(tFixed,id*3+1).xyz,V=at(tFixed,id*3+2).xyz,O=at(tFixed,id*3).xyz;
    float a0=mix(ea.x,ea.y,st.x),a1=mix(ea.z,ea.w,st.y),a2=mix(eb.y,eb.x,st.x),a3=mix(eb.w,eb.z,st.y);
    seam=vec4(a0,a1,a2,a3);
    float i0=a0*max(0.,jag(O+U*st.x)),i2=a2*max(0.,-jag(O+V+U*st.x));
    float i3=a3*max(0.,jag(O+V*st.y)),i1=a1*max(0.,-jag(O+U+V*st.y));
    q=vec2(i3+st.x*(1.-(i1+i3)),i0+st.y*(1.-(i0+i2)));
    q=mix(st,q,.52);
    rest+=(q.x-st.x)*U+(q.y-st.y)*V;
    vec4 near=1.-vec4(st.y,1.-st.x,1.-st.y,st.x);
    vec4 r=seam*near*near;
    rim=max(max(r.x,r.y),max(r.z,r.w));
  }
  vec2 h=q*q*(3.-2.*q);
  vec4 w=vec4((1.-h.x)*(1.-h.y),h.x*(1.-h.y),h.x*h.y,(1.-h.x)*h.y);
  int n0=int(ids.x)*4,n1=int(ids.y)*4,n2=int(ids.z)*4,n3=int(ids.w)*4;
  vec4 A=w.x*at(tNode,n0)+w.y*at(tNode,n1)+w.z*at(tNode,n2)+w.w*at(tNode,n3);
  vec4 B=w.x*at(tNode,n0+1)+w.y*at(tNode,n1+1)+w.z*at(tNode,n2+1)+w.w*at(tNode,n3+1);
  vec4 C=w.x*at(tNode,n0+2)+w.y*at(tNode,n1+2)+w.z*at(tNode,n2+2)+w.w*at(tNode,n3+2);
  vec4 S=w.x*at(tNode,n0+3)+w.y*at(tNode,n1+3)+w.z*at(tNode,n2+3)+w.w*at(tNode,n3+3);
  vec3 N0=normal.xyz;
  vec3 world=vec3(dot(A,vec4(rest,1.)),dot(B,vec4(rest,1.)),dot(C,vec4(rest,1.)));
  mat3 M=mat3(vec3(A.x,B.x,C.x),vec3(A.y,B.y,C.y),vec3(A.z,B.z,C.z));
  // Cofactor keeps normals square to a stretched plate.
  mat3 K=mat3(cross(M[1],M[2]),cross(M[2],M[0]),cross(M[0],M[1]));
  vec3 n=normalize(K*N0+1e-6);
  bool ends=abs(N0.x)>.7,flat_=abs(N0.y)>abs(N0.z);
  vec2 strain=ends?S.xy:S.yx;
  vec3 b3=buckle(uv,strain);
  world+=n*b3.x*(edge<4?1.:1.);
`,ff=uf+`
uniform mat4 viewMatrix,projectionMatrix;
uniform float uPower[40],uGas[40],uPick;
out vec3 vN,vT,vB,vP,vRest;out vec2 vUV,vST;out vec4 vMat,vS,vSeam;out float vRim,vPower,vGas,vPick;
out vec2 vSlope;
void main(){${df}
  vN=n;
  vT=M*(ends?vec3(0.,0.,1.):vec3(1.,0.,0.));
  vB=M*(ends?vec3(0.,1.,0.):flat_?vec3(0.,0.,1.):vec3(0.,1.,0.));
  vP=world;vRest=rest;vUV=uv;vST=st;vMat=mat;vS=vec4(strain,S.zw);vSeam=seam;vRim=edge<4?1.:rim;vSlope=b3.yz;
  int bay=clamp(int(at(tFixed,id*3).w+.5),0,39);
  vPower=uPower[bay];vGas=uGas[bay];vPick=uPick>=-.5&&id==int(uPick+.5)?1.:0.;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,pf=uf+`
uniform mat4 viewMatrix,projectionMatrix;
out vec3 vRest;
void main(){${df}
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Hr=`
uniform vec4 uCut,uWell;
float wellDistance(vec3 p){return uWell.w>0.?length(p-uWell.xyz)-uWell.w:1e5;}
bool clipped(vec3 p){return dot(p,uCut.xyz)>uCut.w||wellDistance(p)<0.;}
`,mf=`precision highp float;in vec3 vRest;out vec4 o;
${Hr}
void main(){if(clipped(vRest))discard;o=vec4(1.);}`,gf=`
uniform highp sampler2DShadow tShadow;
uniform mat4 uShadow;
uniform vec3 uSun,uSunColor,uPlanet,uPlanetColor;
uniform vec4 uFire[4];
uniform float uShadowStep;
float shade(vec3 p,vec3 n){
  vec4 s=uShadow*vec4(p+n*2.6,1.);vec3 c=s.xyz/s.w*.5+.5;
  if(any(lessThan(c,vec3(0.)))||any(greaterThan(c,vec3(1.))))return 1.;
  c.z-=.00035;
  float v=0.;
  for(int i=0;i<4;i++)v+=texture(tShadow,c+vec3(vec2(i&1,i>>1)*1.5-.75,0.)*vec3(uShadowStep,uShadowStep,0.));
  return v*.25;
}
vec3 ember(float t){t=clamp(t,0.,1.4);return vec3(pow(t,2.3)*5.,pow(t,3.7)*2.1,pow(t,6.)*.9);}
vec3 surface(vec3 p,vec3 n,vec3 v,vec3 albedo,float rough,float metal,float ao,float lit){
  vec3 f0=mix(vec3(.04),albedo,metal),dif=albedo*(1.-metal);
  float nv=max(dot(n,v),.02),nl=dot(n,uSun);
  vec3 c=vec3(0.);
  float a=rough*rough;
  if(nl>0.&&lit>0.){
    vec3 h=normalize(v+uSun);float nh=max(dot(n,h),0.),vh=max(dot(v,h),0.);
    float d=nh*nh*(a*a-1.)+1.,D=a*a/(3.1416*d*d+1e-6),k=a*.5,G=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);
    vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
    c+=(dif/3.1416+min(D*G,40.)*F)*nl*uSunColor*lit;
  }
  // Light off the planet, wide and cool.
  float pl=dot(n,uPlanet);
  c+=dif*uPlanetColor*(.5+.5*pl)*(.35+.65*max(pl,0.))*ao;
  vec3 r=reflect(-v,n);
  float glint=smoothstep(.62-rough*.5,.98,dot(r,uPlanet));
  c+=(f0+(1.-f0)*pow(1.-nv,5.)*(1.-rough))*uPlanetColor*(glint*1.5+.16)*ao;
  c+=dif*vec3(.026,.030,.038)*ao;
  for(int i=0;i<4;i++){
    vec4 f=uFire[i];if(f.w<=0.)continue;
    vec3 l=f.xyz-p;float dd=dot(l,l),k=max(0.,dot(n,l)/sqrt(dd+1.));
    c+=(dif+f0*.4)*vec3(1.,.47,.17)*k*f.w/(1.+dd/3600.);
  }
  return c;
}
`,xf=`
precision highp float;precision highp int;
uniform sampler2D tPanel,tCloud,tMark;
uniform float uDetail,uWave,uTime,uStressView,uPlateGrid,uPaint;
uniform vec3 uEye;
${Hr}
in vec3 vN,vT,vB,vP,vRest;in vec2 vUV,vST;in vec4 vMat,vS,vSeam;in float vRim,vPower,vGas,vPick;in vec2 vSlope;
out vec4 o;
${gf}
void main(){
  bool cutOn=dot(uCut.xyz,uCut.xyz)>.5;
  float cutD=dot(vRest,uCut.xyz)-uCut.w;
  float cutF=fwidth(cutD);
  float wellD=wellDistance(vRest);
  vec2 fw=fwidth(vST);
  if(cutD>0.||wellD<0.)discard;
  int type=int(vMat.x+.5);float ao=clamp(vMat.z/255.,0.,1.),rnd=vMat.w/255.;
  vec3 v=normalize(uEye-vP);
  vec3 N=normalize(vN),T=normalize(vT),B=normalize(vB);
  float heat=clamp(vS.z,0.,1.),scorch=clamp(vS.w,0.,1.),rim=clamp(vRim,0.,1.);
  float pull=max(vS.x,vS.y),press=max(-vS.x,-vS.y);
  vec2 uv=vUV/160.*uDetail;
  if(type!=0)uv+=vec2(rnd*7.3,rnd*3.1);
  vec4 a=texture(tPanel,uv),big=texture(tPanel,uv.yx*.171+.31);
  vec3 cl=texture(tCloud,vUV/420.).rgb,fine=texture(tCloud,vUV/47.).rgb;
  vec2 bump=(a.rg*2.-1.)*.8+(big.rg*2.-1.)*.42;
  // Crumpled steel keeps small sharp facets.
  float crush=smoothstep(.03,.25,press)+smoothstep(.08,.3,pull)*.5+rim*.8;
  bump+=(fine.rg-.5)*2.2*min(crush,1.2);
  bump+=vSlope*.95;
  N=normalize(N-T*bump.x-B*bump.y);
  float tone=a.b,rough=.56-.22*(a.b-.5)+.12*cl.g,metal=.25;
  vec3 col,glow=vec3(0.);
  float ports=0.;
  if(type==0||type==5){
    float sec=vRest.x/1200.;
    // Painted sections, the way a yard would do it.
    vec3 paint=mix(vec3(.30,.315,.33),vec3(.47,.475,.465),smoothstep(.32,.62,big.b));
    if(uPaint>.5){
      float dark=step(.5,fract(sec*3.1+.18+(abs(vRest.y)>40.?.12:0.)));
      paint=mix(paint,vec3(.085,.095,.11),dark*.82);
      float band=step(abs(fract(sec*3.1+.18+(abs(vRest.y)>40.?.12:0.))-.515),.013);
      paint=mix(paint,vec3(.62,.17,.045),band*.9*(1.-uPlateGrid));
    }
    col=paint*(.28+1.3*tone)*(.72+.56*big.b);
    if(type==5)col*=.55+.6*rnd;
    if(uPaint>.5&&type==0&&abs(normalize(vN).y)<2.&&abs(vRest.z)>60.){
      vec2 m=vec2((vRest.x*sign(vRest.z)-(vRest.z>0.?26.:-262.))/236.,(vRest.y+44.)/50.);
      if(all(greaterThan(m,vec2(0.)))&&all(lessThan(m,vec2(1.))))col=mix(col,(paint.g>.2?vec3(.035,.04,.05):vec3(.72,.70,.64))*(.6+.5*tone),texture(tMark,vec2(m.x,m.y)).r*.9*smoothstep(.15,.4,cl.r+.15));
    }
    // Soot streaks and worn edges.
    col*=mix(1.,.55,smoothstep(.55,.85,cl.r)*.6);
    float worn=smoothstep(.66,.9,cl.b+tone*.2)*.5;
    // Paint flakes off where the plate has yielded.
    float bare=clamp(smoothstep(.02,.16,pull+(fine.b-.5)*.09)+smoothstep(.05,.3,press+(fine.b-.5)*.16)*.8+smoothstep(.35,.95,rim+(fine.g-.5)*.5),0.,1.);
    bare=max(bare,worn*.5);
    col=mix(col,vec3(.50,.48,.45)*(.55+.5*fine.b),bare);metal=mix(metal,.86,bare);rough=mix(rough,.34+.2*fine.r,bare);
    ports=a.a*(1.-bare);
    glow+=ports*vPower*mix(vec3(1.,.66,.32),vec3(.62,.82,1.),step(.62,big.b))*7.5;
  }else if(type==1){
    col=vec3(.17,.155,.13)*(.35+tone);metal=.35;rough=.62;
    glow+=vPower*vec3(1.,.72,.42)*step(.965,fine.g)*a.a*1.2;
  }else if(type==2){
    float grain=fine.r*.6+fine.g*.4;
    col=vec3(.52,.48,.44)*(.45+.8*grain);metal=.9;rough=.38;
  }else if(type==3){
    col=vec3(.21,.20,.185)*(.4+tone);metal=.3;rough=.55;
    glow+=vPower*vec3(1.,.78,.5)*a.a*1.6;
  }else if(type==4){
    col=vec3(.24,.21,.17)*(.4+.9*tone);metal=.4;
    // Lightening holes.
    vec2 c=fract(vUV*uDetail/9.)-.5;float hole=smoothstep(.36,.30,length(c));
    col*=1.-.85*hole;glow+=vPower*vec3(1.,.66,.34)*a.a*1.4;
  }else if(type==6){
    float th=clamp(vMat.z/255.,0.,1.);
    col=vec3(.12);glow+=vPower*mix(vec3(.10,.24,.9),vec3(.75,.92,1.3),th*th)*(th*th*7.+.15);
  }else if(type==7){
    col=rnd<.22?vec3(.55,.30,.05):rnd<.5?vec3(.33,.35,.36):vec3(.13,.15,.17);
    col*=.4+tone;glow+=vPower*a.a*vec3(.6,.9,1.)*1.2;
  }else{
    col=vec3(.03);rough=.12;metal=.0;
    vec2 c=fract(vUV/vec2(3.4,4.2));glow+=vPower*vec3(1.,.8,.52)*step(.18,c.x)*step(.4,c.y)*step(.3,texture(tCloud,floor(vUV/vec2(3.4,4.2))*.137).r)*1.7;
  }
  // Fire leaves soot on everything near it.
  float soot=scorch*smoothstep(.1,.75,cl.g*.6+scorch*.75);
  col=mix(col,vec3(.018,.016,.015),soot*(type==2?.45:.86));rough=mix(rough,.85,soot*.8);metal*=1.-soot*.6;
  float lit=dot(normalize(vN),uSun)>-.25?shade(vP,normalize(vN)):0.;
  vec3 c=surface(vP,N,v,col,clamp(rough,.16,.95),metal,ao,lit);
  // Torn edges come out white hot and cool only by radiating.
  float t=type==2?heat*(.55+.75*fine.r):heat*(smoothstep(.86,1.02,rim+(fine.r-.5)*.22)*.62+scorch*.12*fine.g);
  c+=ember(t)*.8+glow;
  if(cutOn&&vGas>.005&&(type==1||type==3||type==4||type==7)){
    float gp=pow(clamp(vGas,0.,1.),.65);
    float swirl=.72+.36*texture(tCloud,vUV/140.+vec2(uTime*.08,-uTime*.05)).r;
    c+=mix(vec3(.95,.24,.04),vec3(1.45,.58,.14),gp)*gp*swirl*.32;
  }
  if(uStressView>.5){
    vec3 s=mix(vec3(.05,.06,.08),vec3(.1,.45,1.),smoothstep(.0008,.035,press));
    s=mix(s,vec3(1.,.36,.05),smoothstep(.0008,.035,pull));s=mix(s,vec3(1.,.95,.6),rim*step(.01,heat));
    c=s*(.25+.75*max(dot(normalize(vN),normalize(uSun+v)),0.));
  }
  // Exposed metal traces the receding mouth, then cools to a silver lip.
  if(wellD<8.){
    float edge=1.-smoothstep(.3,3.8,wellD);
    vec3 lip=uStressView>.5?vec3(1.):vec3(.62,.54,.42)+vec3(4.,1.24,.35)*exp(-max(0.,uTime-1.6)*.82);
    c=mix(c,lip,edge*.84);
  }
  if(uPlateGrid>.5&&type<=4){
    vec4 d=vec4(
      fw.y>1e-5?vST.y/fw.y:1e4,
      fw.x>1e-5?(1.-vST.x)/fw.x:1e4,
      fw.y>1e-5?(1.-vST.y)/fw.y:1e4,
      fw.x>1e-5?vST.x/fw.x:1e4
    );
    vec2 fade=clamp(1.-fw*1.2,.25,1.);
    vec4 f4=vec4(fade.y,fade.x,fade.y,fade.x);
    vec4 haloLine=(1.-smoothstep(.65,1.85,d))*f4;
    vec4 baseLine=(1.-smoothstep(.12,1.05,d))*f4;
    vec4 openW=smoothstep(.005,.22,vSeam);
    vec4 tearLine=(1.-smoothstep(.35,2.2,d))*openW;
    float halo=max(max(haloLine.x,haloLine.y),max(haloLine.z,haloLine.w));
    float grid=max(max(baseLine.x,baseLine.y),max(baseLine.z,baseLine.w));
    float tear=max(max(tearLine.x,tearLine.y),max(tearLine.z,tearLine.w));
    if(type==2){
      int e=int(vMat.y+.5);
      float eo=e==0?vSeam.x:e==1?vSeam.y:e==2?vSeam.z:vSeam.w;
      tear=max(tear,smoothstep(.005,.22,eo)*.85);
    }
    if(uStressView>.5){
      c*=1.-halo*.38;
      c=mix(c,vec3(.88,.93,.98),grid*.62);
      c=mix(c,vec3(2.1,1.98,1.05),tear*.92);
    }else{
      c*=1.-halo*.56;
      c=mix(c,vec3(.40,.84,1.),grid*.72);
      c=mix(c,vec3(2.2,.56,.05),tear*.92);
    }
  }
  if(vPick>.5){
    vec3 hiCol=uStressView>.5?vec3(.92,.98,1.):vec3(.38,.90,1.);
    c=mix(c,hiCol,.18);
    if(type<=4){
      vec4 pd=vec4(
        fw.y>1e-5?vST.y/fw.y:1e4,
        fw.x>1e-5?(1.-vST.x)/fw.x:1e4,
        fw.y>1e-5?(1.-vST.y)/fw.y:1e4,
        fw.x>1e-5?vST.x/fw.x:1e4
      );
      float pMin=min(min(pd.x,pd.y),min(pd.z,pd.w));
      float pHalo=1.-smoothstep(1.6,3.6,pMin);
      float pEdge=1.-smoothstep(.8,2.5,pMin);
      c*=1.-pHalo*.5;
      c=mix(c,hiCol*1.45,pEdge*.95);
    }
  }
  if(cutOn&&cutF>1e-4){
    float rimCut=1.-smoothstep(.35,1.75,-cutD/cutF);
    vec3 cutCol=uStressView>.5?vec3(.92,.95,1.):vec3(.96,.72,.40);
    c=mix(c,cutCol,rimCut*.55);
  }
  o=vec4(min(max(c,0.),vec3(60.)),1.);
}`,vf=`
precision highp float;
uniform mat4 viewMatrix,projectionMatrix;uniform float uTime;uniform vec4 uWell;
in vec3 position,normal;in vec4 a,b,c,d;
out vec3 vP,vN,vL;out float vHot,vSeed;
void main(){
  float age=uTime-a.w;
  if(age<0.||(b.w<0.&&age>=-b.w)){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec3 ax=normalize(c.xyz);float g=c.w*age+d.w*6.28;
  vec3 p=position*d.xyz;
  p.y+=sin(position.x*2.+d.w*9.)*d.x*.22;
  float s=sin(g),k=cos(g);
  vec3 q=p*k+cross(ax,p)*s+ax*dot(ax,p)*(1.-k),n=normal*k+cross(ax,normal)*s+ax*dot(ax,normal)*(1.-k);
  vP=a.xyz+b.xyz*age+q;vN=n;vL=position;vHot=exp(-age*b.w);vSeed=d.w;
  if(b.w<0.){
    // A captured strip starts tangent to its orbit and falls into the core.
    float f=-age/b.w;
    vP=mix(a.xyz+b.xyz*age,uWell.xyz,f*f)+q*(1.-f*f);
    vHot=.48+.58*f;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,_f=`
precision highp float;uniform vec3 uEye;uniform sampler2D tCloud;
in vec3 vP,vN,vL;in float vHot,vSeed;out vec4 o;
${gf}
void main(){
  vec3 v=normalize(uEye-vP),n=normalize(vN);
  float f=texture(tCloud,vL.xz*.31+vSeed*5.).r,edge=smoothstep(.55,1.,max(abs(vL.x),abs(vL.z)));
  vec3 c=surface(vP,n,v,mix(vec3(.13,.14,.15),vec3(.5,.47,.43),step(.5,vSeed))*(.4+f),.42,.6,1.,shade(vP,n));
  c+=ember(vHot*(.35+.65*edge)*(.6+.6*f))*1.1;
  o=vec4(min(c,vec3(60.)),1.);
}`,yf=`
precision highp float;
uniform mat4 viewMatrix,projectionMatrix;uniform float uTime,uStreak;uniform vec2 uPixel;
in vec3 position;in vec4 a,b;in vec2 c;
out float vHeat,vAcross;
void main(){
  float age=uTime-a.w;
  if(age<0.||age>c.x){gl_Position=vec4(0.,0.,2.,1.);return;}
  float t0=max(0.,age-uStreak);
  vec4 A=projectionMatrix*viewMatrix*vec4(a.xyz+b.xyz*age,1.),B=projectionMatrix*viewMatrix*vec4(a.xyz+b.xyz*t0,1.);
  if(A.w<1.||B.w<1.){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec2 d=A.xy/A.w-B.xy/B.w;d/=uPixel;float l=length(d);d=l>.01?d/l:vec2(1.,0.);
  vec4 P=position.x>0.?A:B;
  float wide=max(1.1,b.w*900./A.w);
  P.xy+=(vec2(-d.y,d.x)*position.y*wide+d*position.x*max(0.,wide-l*.5))*uPixel*P.w;
  vHeat=(1.-age/c.x)*c.y*min(1.,b.w*900./A.w+.35);vAcross=position.y;
  gl_Position=P;
}`,Mf=`
precision highp float;in float vHeat,vAcross;out vec4 o;
void main(){float t=max(vHeat,0.);o=vec4(vec3(pow(t,.8)*4.,pow(t,1.7)*2.1,pow(t,3.)*1.2)*(1.-vAcross*vAcross),0.);}`,Sf=`
precision highp float;
uniform mat4 viewMatrix,projectionMatrix;uniform float uTime;uniform vec3 uRight,uUp;
in vec3 position;in vec4 a,b,c,d;
out vec2 vQ;out vec4 vI;out float vZ,vSize;out vec3 vP;
void main(){
  float age=uTime-a.w,life=b.w;
  if(age<0.||age>life){gl_Position=vec4(0.,0.,2.,1.);return;}
  float size=c.x+c.y*age;
  float g=d.x*6.28+d.y*age,s=sin(g),k=cos(g);
  vec2 q=vec2(position.x*k-position.y*s,position.x*s+position.y*k);
  vP=a.xyz+b.xyz*age+(uRight*q.x+uUp*q.y)*size;
  vec4 e=viewMatrix*vec4(vP,1.);
  vQ=position.xy;vI=vec4(age/life,c.z,c.w,d.x);vZ=-e.z;vSize=size;
  gl_Position=projectionMatrix*e;
}`,bf=`
precision highp float;precision highp sampler2D;
uniform sampler2D tDepth,tCloud;uniform vec2 uNearFar,uView;uniform vec4 uRect;uniform vec3 uSun,uSunColor,uPlanetColor,uRight,uUp,uEye;uniform vec4 uFire[4];uniform float uTime;
in vec2 vQ;in vec4 vI;in float vZ,vSize;in vec3 vP;out vec4 o;
void main(){
  float r=length(vQ);if(r>1.)discard;
  float z=texture(tDepth,gl_FragCoord.xy/uView).r;
  float scene=uNearFar.x*uNearFar.y/(uNearFar.y-z*(uNearFar.y-uNearFar.x));
  float soft=clamp((scene-vZ)/(vSize*.45+4.),0.,1.)*smoothstep(10.,120.,vZ);
  if(soft<=0.)discard;
  float t=vI.x;
  vec2 u=vQ*.19+vec2(vI.w*13.1,vI.w*7.7);
  vec3 n1=texture(tCloud,u+t*.04).rgb,n2=texture(tCloud,u*2.7-t*.06).rgb;
  float n=n1.r*.62+n2.g*.38;
  float body=smoothstep(1.,.15,r+(.5-n)*1.15);
  float thin=vI.y*body*soft*(1.-t)*(1.-t)*smoothstep(0.,.03,t);
  if(vI.z<.5){
    // Burning gas: opaque and white for a moment, then a red haze.
    float k=clamp((1.-t*1.25)*(.35+n*.95),0.,1.);
    vec3 c=vec3(pow(k,1.1)*7.,pow(k,2.4)*4.2,pow(k,4.6)*2.6);
    o=vec4(c*thin,thin*.42*smoothstep(.05,.5,t));
  }else{
    // Vapour freezes at once: bright in the sun, lit by the fire behind it.
    vec3 g=normalize(uRight*vQ.x+uUp*vQ.y+normalize(uEye-vP)*sqrt(max(0.,1.-r*r))+(n2-.5)*1.1);
    float back=pow(max(dot(normalize(vP-uEye),uSun),0.),6.);
    vec3 c=vec3(.74,.78,.84)*(uSunColor*(.05+.17*pow(max(dot(g,uSun)*.5+.5,0.),1.6)+back*.3)+uPlanetColor*.4);
    for(int i=0;i<4;i++){vec3 l=uFire[i].xyz-vP;c+=vec3(1.,.42,.13)*max(0.,uFire[i].w)*.5/(1.+dot(l,l)/2600.);}
    if(vI.z>1.5)c*=vec3(.16,.14,.13);
    float al=min(thin,.92);
    o=vec4(c*al,al);
  }
}`,wf=`
precision highp float;in vec2 vUv;out vec4 o;
uniform mat4 uUnproject;uniform vec3 uSun,uPlanet,uEye;uniform sampler2D tCloud;
void main(){
  vec4 f=uUnproject*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(f.xyz/f.w-uEye);
  vec3 c=vec3(0.);
  // A faint band of dust, never brighter than the hull's dark side.
  vec3 q=vec3(dot(d,normalize(vec3(.3,.9,.2))),atan(d.z,d.x)/6.2832,0.);
  float band=exp(-q.x*q.x*9.);
  float n=texture(tCloud,vec2(q.y*3.,q.x*1.3)).r*.6+texture(tCloud,vec2(q.y*9.,q.x*4.1)).g*.4;
  c+=band*smoothstep(.35,.95,n)*vec3(.016,.017,.024)+vec3(.0012,.0015,.0024);
  float R=.62;                       // sine of the planet's angular radius
  float m=dot(d,uPlanet),b2=1.-m*m;
  float edge=sqrt(max(b2,0.));
  if(m>0.){
    if(edge<R){
      float h=m-sqrt(max(R*R-b2,0.));
      vec3 p=(d*h-uPlanet)/R;
      vec3 ax=normalize(vec3(.9,.5,.02));float la=dot(p,ax);
      vec3 e1=normalize(cross(ax,vec3(0.,0.,1.))),e2=cross(ax,e1);
      vec2 uv=vec2(atan(-dot(p,e1),-dot(p,e2))/6.2832,la*.5);
      // Weather in finer and finer flakes over a dark sea and a little land.
      vec2 k=uv*vec2(5.,2.6),w=(texture(tCloud,k*.9).rg-.5)*.16;
      float s=texture(tCloud,k*1.3+w).r*.42+texture(tCloud,k*3.7+w*2.3+.3).g*.28+texture(tCloud,k*9.1+w*3.).b*.18+texture(tCloud,k*23.+w*4.).r*.12;
      float land=smoothstep(.54,.62,texture(tCloud,k*.55+.6).b*.75+texture(tCloud,k*4.1).r*.25);
      vec3 base=mix(vec3(.035,.085,.17),mix(vec3(.17,.15,.10),vec3(.10,.14,.08),texture(tCloud,k*2.).g),land*.8);
      base=mix(base,vec3(.60,.63,.66),smoothstep(.47,.74,s)*.9);
      float l=dot(p,uSun),day=smoothstep(-.09,.55,l);
      float fr=pow(1.-max(dot(p,-d),0.),3.);
      c=base*day*.34+vec3(.16,.36,.85)*fr*smoothstep(-.2,.35,l)*.62+vec3(.9,.32,.10)*exp(-pow((l+.015)*17.,2.))*.12;
    }else{
      vec3 p=normalize(d-uPlanet*m);
      float hz=(edge-R)/R,l=dot(p*R+0.*d,uSun)+.1;
      c+=vec3(.18,.42,1.)*exp(-hz*85.)*smoothstep(-.15,.4,l)*.6;
    }
  }
  float s=dot(d,uSun);
  c+=vec3(1.,.93,.82)*(smoothstep(.99993,.99997,s)*60.*step(.0,1.)+pow(max(s,0.),1800.)*.9+pow(max(s,0.),60.)*.012)*(m>0.&&edge<R?0.:1.);
  o=vec4(c,1.);
}`,Vs="in vec3 position;in vec2 uv;out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",Af=`precision highp float;uniform mat4 viewMatrix,projectionMatrix;uniform float uPoint;uniform vec3 uPlanet;in vec3 position;in vec4 tint;out vec3 vC;
void main(){vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;gl_Position.z=p.w*.999999;
float m=dot(position,uPlanet);if(m>0.&&sqrt(1.-m*m)<.63)gl_Position=vec4(0.,0.,2.,1.);
vC=tint.rgb*min(1.,tint.a);gl_PointSize=max(1.,tint.a)*uPoint;}`,Tf="precision highp float;in vec3 vC;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(vC*smoothstep(1.,.1,r),0.);}",Ef=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t;uniform vec2 uTexel;uniform float uFirst;
vec3 s(vec2 d){vec3 c=texture(t,vUv+d*uTexel).rgb;if(uFirst>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.7,2.4,l)/(1.+l*.05);}return c;}
void main(){o=vec4(s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.);}`,Cf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tBase;uniform vec2 uTexel;uniform float uMix;
void main(){vec3 c=texture(t,vUv).rgb*.25;
for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;c+=texture(t,vUv+d*uTexel).rgb*.0625;}
c+=(texture(t,vUv+vec2(1.,0.)*uTexel).rgb+texture(t,vUv-vec2(1.,0.)*uTexel).rgb+texture(t,vUv+vec2(0.,1.)*uTexel).rgb+texture(t,vUv-vec2(0.,1.)*uTexel).rgb)*.125;
o=vec4(texture(tBase,vUv).rgb+c*uMix,1.);}`,Rf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D tScene,tPuff;
void main(){vec4 p=texture(tPuff,vUv);o=vec4(texture(tScene,vUv).rgb*(1.-p.a)+p.rgb,1.);}`,Pf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tBloom;uniform float uExposure,uTime,uBloom;uniform vec2 uView;
vec3 film(vec3 x){ // ACES fit by Hill
  x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;
  x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);
  return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);}
void main(){
  vec3 c=texture(t,vUv).rgb+texture(tBloom,vUv).rgb*uBloom;
  vec2 q=vUv-.5;c*=1.-dot(q,q)*.55;
  c=film(c*uExposure);
  c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453);
  o=vec4(c+(g-.5)*.022,1.);
}`;function If(i=1024){let t=De("plating"),e=new Float32Array(i*i).fill(1),n=new Float32Array(i*i).fill(.5),s=new Float32Array(i*i),r=d=>(d%i+i)%i,a=(d,h,p,f,x,m,g)=>{for(let v=0;v<x;v++)for(let M=0;M<f;M++){let y=r(p+v)*i+r(h+M);d[y]=g?d[y]+m:m}},o=(d,h,p,f,x)=>{let m=p>f?p/f:f/p;if(x>0&&(Math.max(p,f)>150||t()<.86)&&Math.max(p,f)>26){let y=t.range(.3,.7);if(m>1.5?p>f:t()<.5){let b=Math.round(p*y);o(d,h,b,f,x-1),o(d+b,h,p-b,f,x-1)}else{let b=Math.round(f*y);o(d,h,p,b,x-1),o(d,h+b,p,f-b,x-1)}return}let g=t.range(-.5,.5),v=.5+(t()-.5)*(t()<.2?.95:.42);a(e,d,h,p,f,1+g),a(n,d,h,p,f,v),a(e,d,h,p,1,.1),a(e,d,h,1,f,.1),a(n,d,h,p,1,-.34,!0),a(n,d,h,1,f,-.34,!0);let M=t();if(M<.13&&p>20&&f>14){for(let y=4;y<f-4;y+=4)a(e,d+4,h+y,p-8,2,.2);a(n,d+4,h+4,p-8,f-8,-.16,!0)}else if(M<.24&&p>22&&f>16)a(e,d+5,h+5,p-10,f-10,1.8+g),a(n,d+5,h+5,p-10,f-10,.07,!0);else if(M<.33&&p>30&&f>12){let y=f>34?2:1;for(let b=0;b<y;b++){let S=h+Math.round(f*(b+1)/(y+1));for(let _=6;_<p-7;_+=7)a(e,d+_,S,3,5,.3),t()<.7&&a(s,d+_,S,3,5,t.range(.4,1))}}else if(M<.42)for(let y=0;y<4;y++)a(e,d+3+Math.floor(t()*Math.max(1,p-10)),h+3+Math.floor(t()*Math.max(1,f-10)),t.range(2,7)|0,t.range(2,7)|0,2.2+g)},l=i/2;for(let d of[0,l])for(let h of[0,l])o(d,h,l,l,7);let c=new Uint8Array(i*i*4),u=xl(i,t);for(let d=0;d<i;d++)for(let h=0;h<i;h++){let p=d*i+h,f=e[d*i+r(h+1)]-e[d*i+r(h-1)],x=e[r(d+1)*i+h]-e[r(d-1)*i+h];c[p*4]=128-f*52,c[p*4+1]=128-x*52,c[p*4+2]=Math.max(0,Math.min(255,(n[p]+(u[p]-.5)*.42)*255)),c[p*4+3]=s[p]*255}return Df(c,i)}function xl(i,t){let e=new Float32Array(i*i),n=0;for(let s=3;s<9;s++){let r=1<<s,a=Float32Array.from({length:r*r},t),o=.62**(s-3);n+=o;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let u=c/i*r,d=l/i*r,h=u|0,p=d|0,f=u-h,x=d-p;f=f*f*(3-2*f),x=x*x*(3-2*x);let m=(g,v)=>a[v%r*r+g%r];e[l*i+c]+=o*((m(h,p)*(1-f)+m(h+1,p)*f)*(1-x)+(m(h,p+1)*(1-f)+m(h+1,p+1)*f)*x)}}for(let s=0;s<e.length;s++)e[s]/=n;return e}function Lf(i=256){let t=xl(i,De("a")),e=xl(i,De("b")),n=xl(i,De("c")),s=new Uint8Array(i*i*4),r=a=>Math.max(0,Math.min(255,((a-.5)*2.1+.5)*255));for(let a=0;a<t.length;a++)s[a*4]=r(t[a]),s[a*4+1]=r(e[a]),s[a*4+2]=r(n[a]),s[a*4+3]=255;return Df(s,i)}function Df(i,t){let e=new Ci(i,t,t);return e.wrapS=e.wrapT=As,e.magFilter=Ve,e.minFilter=Hn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function Nf(){let i=document.createElement("canvas");i.width=1024,i.height=256;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,256),t.fillStyle="#fff",t.font='700 200px "Arial Narrow", "Roboto Condensed", Arial, sans-serif',t.textBaseline="middle",t.fillText("ITHACA",30,136,960);let e=new vr(i);return e.anisotropy=8,e}var Oi=(i,t,e,n={})=>new bn({glslVersion:Un,vertexShader:i,fragmentShader:t,uniforms:e,...n}),Ff=6,Uf=6e4,vl=class{constructor(t,{low:e=!1}={}){let n=this.renderer=new hl({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});n.autoClear=!1,n.outputColorSpace=Zi,n.toneMapping=Fn,this.low=e,this.gl=n.getContext();let s=this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2");this.queries=[];let r=If(1024),a=Lf(256),o=Nf(),l=new X(-.7,.55,.36).normalize(),c=new X(.36,-.62,-.7).normalize();this.u={uSun:{value:l},uSunColor:{value:new X(1,.945,.87).multiplyScalar(8.6)},uPlanet:{value:c},uPlanetColor:{value:new X(.3,.46,.72).multiplyScalar(.62)},uFire:{value:[0,1,2,3].map(()=>new me)},uTime:{value:0},uEye:{value:new X},tShadow:{value:null},uShadow:{value:new be},uShadowStep:{value:1/2048},tPanel:{value:r},tCloud:{value:a},tMark:{value:o},uDetail:{value:1},uWave:{value:10},uSize:{value:1},uStressView:{value:0},uPlateGrid:{value:0},uPick:{value:-1},uPaint:{value:1},uCut:{value:new me},uPower:{value:new Float32Array(40).fill(1)},uGas:{value:new Float32Array(40)},uWell:{value:new me(0,0,0,0)},tNode:{value:null},tCell:{value:null},tFixed:{value:null},uStreak:{value:.05},uPixel:{value:new ie},uRight:{value:new X},uUp:{value:new X},tDepth:{value:null},uNearFar:{value:new ie(Ff,Uf)},uView:{value:new ie},uRect:{value:new me(0,0,1,1)},uUnproject:{value:new be},uPoint:{value:1}};let u=e?1024:2048;this.shadow=new ke(u,u,{depthBuffer:!0,generateMipmaps:!1}),this.shadow.depthTexture=new Nn(u,u,_n),this.shadow.depthTexture.compareFunction=Fr,this.shadow.depthTexture.minFilter=this.shadow.depthTexture.magFilter=Ve,this.u.tShadow.value=this.shadow.depthTexture,this.u.uShadowStep.value=1/u,this.sunCamera=new Ni(-1,1,1,-1,1,10),this.hullMaterial=Oi(ff,xf,this.u,{side:ti}),this.depthMaterial=Oi(pf,mf,this.u,{side:Qe,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4}),this.sky=new Ui(Oi(Vs,wf,this.u,{depthTest:!1,depthWrite:!1})),this.down=new Ui(Oi(Vs,Ef,{t:{value:null},uTexel:{value:new ie},uFirst:{value:0}},{depthTest:!1,depthWrite:!1})),this.up=new Ui(Oi(Vs,Cf,{t:{value:null},tBase:{value:null},uTexel:{value:new ie},uMix:{value:.9}},{depthTest:!1,depthWrite:!1})),this.merge=new Ui(Oi(Vs,Rf,{tScene:{value:null},tPuff:{value:null}},{depthTest:!1,depthWrite:!1})),this.finish=new Ui(Oi(Vs,Pf,{t:{value:null},tBloom:{value:null},uExposure:{value:1},uTime:this.u.uTime,uBloom:{value:.11},uView:this.u.uView},{depthTest:!1,depthWrite:!1})),this.stars=this.makeStars(),this.camera=new cn(38,1,Ff,Uf),this.dpr=1}makeStars(){let t=De("stars"),e=[],n=[];for(let o=0;o<2600;o++){let l=t.range(-1,1),c=t()*6.2832,u=Math.sqrt(1-l*l),d=Math.pow(t(),7)*2.3+.32,h=t();e.push(u*Math.cos(c),l,u*Math.sin(c)),n.push(.8+.4*h,.92,1.25-.45*h,d)}let s=new Le;s.setAttribute("position",new Ie(e,3)),s.setAttribute("tint",new Ie(n,4));let r=new gr(s,Oi(Af,Tf,this.u,{transparent:!0,depthWrite:!1,blending:ji,blendSrc:Gn,blendDst:Gn}));r.frustumCulled=!1;let a=new vn;return a.add(r),a}size(t,e,n){this.w=t,this.h=e,this.dpr=n,this.renderer.setPixelRatio(1),this.renderer.setSize(Math.round(t*n),Math.round(e*n),!1);for(let s of["full","half"])this[s]?.dispose();this.chain?.forEach(s=>s.dispose()),this.targets=null}clear(){let t=this.renderer;t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,this.gl.drawingBufferWidth,this.gl.drawingBufferHeight),t.setClearColor(0,1),t.clear(!0,!1,!1)}buffers(t,e){if(this.targets===t+"x"+e)return;this.targets=t+"x"+e,this.full?.dispose(),this.half?.dispose(),this.sum?.dispose(),this.chain?.forEach(r=>r.dispose());let n={type:En,generateMipmaps:!1,depthBuffer:!1};this.full=new ke(t,e,{...n,depthBuffer:!0,samples:4}),this.full.depthTexture=new Nn(t,e,_n);let s=this.low?3:2;this.half=new ke(Math.ceil(t/s),Math.ceil(e/s),n),this.sum=new ke(t,e,n),this.chain=[];for(let r=1;r<=6;r++)this.chain.push(new ke(Math.max(2,t>>r),Math.max(2,e>>r),n),new ke(Math.max(2,t>>r),Math.max(2,e>>r),n))}begin(t){if(!this.timer||this.queries.length>8)return;let e=this.gl.createQuery();this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,e),this.queries.push({q:e,tag:t}),this.running=!0}end(){this.running&&(this.gl.endQuery(this.timer.TIME_ELAPSED_EXT),this.running=!1)}poll(t){for(;this.queries.length;){let{q:e,tag:n}=this.queries[0],s=this.gl;if(!s.getQueryParameter(e,s.QUERY_RESULT_AVAILABLE)||this.running&&this.queries.length===1)break;s.getParameter(this.timer.GPU_DISJOINT_EXT)||t(n,s.getQueryParameter(e,s.QUERY_RESULT)/1e6),s.deleteQuery(e),this.queries.shift()}}render(t,{focus:e,radius:n,exposure:s}){let{renderer:r,u:a,camera:o}=this,[l,c,u,d]=t.rect,[h,p,f,x]=t.scissor??t.rect;if(f<=0||x<=0)return;this.buffers(u,d),o.aspect=u/d,o.updateProjectionMatrix(),o.updateMatrixWorld();let m=o.matrixWorld.elements;a.uRight.value.set(m[0],m[1],m[2]),a.uUp.value.set(m[4],m[5],m[6]),a.uEye.value.copy(o.position),a.uUnproject.value.multiplyMatrices(o.matrixWorld,o.projectionMatrixInverse),a.uPixel.value.set(2/u,2/d),a.uPoint.value=Math.max(1,d/700),t.model.bind(a);let{well:g,t:v}=t.run;g?a.uWell.value.set(...g.source,g.cut(v)):a.uWell.value.set(0,0,0,0);let M=this.sunCamera,y=n;if(M.left=M.bottom=-y,M.right=M.top=y,M.near=1,M.far=y*4,M.position.copy(e).addScaledVector(a.uSun.value,y*2),M.lookAt(e),M.updateMatrixWorld(),M.updateProjectionMatrix(),a.uShadow.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),r.setRenderTarget(this.shadow),r.clear(),t.model.show(this),r.render(t.model.shadeScene,M),r.setRenderTarget(this.full),r.clear(),this.sky.render(r),r.render(this.stars,o),r.render(t.model.scene,o),t.outline?.visible&&r.render(t.outline.scene,o),g){let R=g.core(v,a.uCut.value.toArray());R>.1&&(t.horizon.scene.scale.setScalar(R),r.render(t.horizon.scene,o))}let b=a.uStressView.value>.5;b||r.render(t.solids,o),a.tDepth.value=this.full.depthTexture,a.uView.value.set(this.half.width,this.half.height),r.setRenderTarget(this.half),r.setClearColor(0,0),r.clear(),b||r.render(t.gas,o),this.merge.material.uniforms.tScene.value=this.full.texture,this.merge.material.uniforms.tPuff.value=this.half.texture,r.setRenderTarget(this.sum),this.merge.render(r);let S=this.sum,_=this.down.material.uniforms,w=this.up.material.uniforms,C=this.chain.length/2;for(let R=0;R<C;R++)_.t.value=S.texture,_.uTexel.value.set(1/S.width,1/S.height),_.uFirst.value=R?0:1,r.setRenderTarget(this.chain[R*2]),this.down.render(r),S=this.chain[R*2];for(let R=C-2;R>=0;R--)w.t.value=S.texture,w.tBase.value=this.chain[R*2].texture,w.uTexel.value.set(1/S.width,1/S.height),r.setRenderTarget(this.chain[R*2+1]),this.up.render(r),S=this.chain[R*2+1];let E=this.finish.material.uniforms;E.t.value=this.sum.texture,E.tBloom.value=S.texture,E.uExposure.value=s,r.setRenderTarget(null),r.setViewport(l,c,u,d),r.setScissor(h,p,f,x),r.setScissorTest(!0),this.finish.render(r),r.setScissorTest(!1)}},_l=class{constructor(t,e,n){this.s=n,this.geometry=t,this.mesh=new ze(t.hull),this.shade=new ze(t.shade),this.mesh.frustumCulled=this.shade.frustumCulled=!1,this.shadeScene=new vn,this.shadeScene.add(this.shade),this.scene=new vn,this.scene.add(this.mesh),this.skin=e;let s=(c,u)=>{let d=new Ci(c,1024,u,Cn,Tn);return d.needsUpdate=!0,d};this.node=s(e.nodes,e.nodeRows),this.cell=s(e.cells,e.cellRows);let r=Math.ceil(n.Q*3/1024),a=new Float32Array(r*1024*4),o=n.rest,l=n.quads;for(let c=0;c<n.Q;c++){let[u,d,h,p]=[0,1,2,3].map(f=>l[c*4+f]*3);for(let f=0;f<3;f++)a[c*12+f]=o[u+f],a[c*12+4+f]=(o[d+f]-o[u+f]+o[h+f]-o[p+f])/2,a[c*12+8+f]=(o[p+f]-o[u+f]+o[h+f]-o[d+f])/2;a[c*12+3]=n.bay[c]}this.fixed=s(a,r),this.power=new Float32Array(40).fill(1),this.gas=new Float32Array(40),this.fires=[0,1,2,3].map(()=>new me)}show(t){this.mesh.material=[t.hullMaterial],this.shade.material=[t.depthMaterial];let{s:e,skin:n}=this,s=n.bays,r=new Uint8Array(e.bays),a=t.u.uCut.value;if(a.x!==0||a.y!==0||a.z!==0)r.fill(1);else for(let o=0;o<e.bays;o++)if(s[o])for(let l=o-1;l<=o+1;l++)l>=0&&l<e.bays&&(r[l]=1);this.triangles=0;for(let o of[this.geometry.hull,this.geometry.shade]){let l=o.userData.range;o.clearGroups();let[c,u]=l[0];for(let d=0;d<e.bays;d++)if(r[d]){let[h,p]=l[d+1];h===c+u?u+=p:(o.addGroup(c,u,0),c=h,u=p)}o.addGroup(c,u,0),o===this.geometry.hull&&(this.triangles=o.groups.reduce((d,h)=>d+h.count/3,0))}}upload(){this.node.needsUpdate=!0,this.cell.needsUpdate=!0}bind(t){t.tNode.value=this.node,t.tCell.value=this.cell,t.tFixed.value=this.fixed,t.uPower.value=this.power,t.uGas.value=this.gas;for(let e=0;e<4;e++)t.uFire.value[e].copy(this.fires[e])}dispose(){this.node.dispose(),this.cell.dispose(),this.fixed.dispose()}};var yl=class{constructor(t,{sparks:e=5e3,plates:n=1300,puffs:s=2600}={}){this.r=De("fx");let r=(c,u,d,h,p,f)=>{let x=new wr;x.index=c.index;for(let v in c.attributes)x.setAttribute(v,c.attributes[v]);let m={};for(let v in u){let M=new mr(new Float32Array(d*u[v]),u[v]);M.setUsage($c),x.setAttribute(v,M),m[v]=M}m.a.array.fill(1e9),x.instanceCount=d;let g=new ze(x,new bn({glslVersion:Un,vertexShader:h,fragmentShader:p,uniforms:t,side:Qe,...f}));return g.frustumCulled=!1,{m:g,data:m,n:d,at:0,low:1/0,high:-1}},a=new Pi(2,2),o=new Ri(2,.5,2,3,1,2),l={transparent:!0,depthWrite:!1,blending:ji,blendSrc:Gn,blendDst:Gn,blendSrcAlpha:Mo,blendDstAlpha:Gn};this.sparks=r(a,{a:4,b:4,c:2},e,yf,Mf,l),this.plates=r(o,{a:4,b:4,c:4,d:4},n,vf,_f,{}),this.puffs=r(a,{a:4,b:4,c:4,d:2},s,Sf,bf,{transparent:!0,depthWrite:!1,depthTest:!1,blending:ji,blendSrc:Gn,blendDst:Ns,blendSrcAlpha:Gn,blendDstAlpha:Ns}),this.layers=[this.sparks,this.plates,this.puffs]}clear(){for(let t of this.layers){t.data.a.array.fill(1e9),t.at=0;for(let e in t.data)t.data[e].clearUpdateRanges(),t.data[e].needsUpdate=!0;t.low=1/0,t.high=-1}this.r=De("fx")}put(t,e){let n=t.at++%t.n;for(let s in e){if(e[s].length!==t.data[s].itemSize)throw new Error(`effect ${s} has ${e[s].length} values`);t.data[s].array.set(e[s],n*t.data[s].itemSize)}t.low=Math.min(t.low,n),t.high=Math.max(t.high,n)}flush(){for(let t of this.layers)if(t.high>=0){for(let e in t.data){let n=t.data[e];n.clearUpdateRanges(),n.addUpdateRange(t.low*n.itemSize,(t.high-t.low+1)*n.itemSize),n.needsUpdate=!0}t.low=1/0,t.high=-1}}spark(t,e,n,s,r,a=1){this.put(this.sparks,{a:[...t,n],b:[...e,r],c:[s,a]})}plate(t,e,n,s,r=.25,a=1){let o=this.r;this.put(this.plates,{a:[...t,n],b:[...e,r],c:[o()-.5,o()-.5,o()-.5,(o()<.5?-1:1)*o.range(.15,2.6)],d:[s*o.range(.4,1.3),s*o.range(.1,.3),s*o.range(.3,1),o()]})}puff(t,e,n,s,r,a,o,l){let c=this.r;this.put(this.puffs,{a:[...t,n],b:[...e,s],c:[r,a,o,l],d:[c(),c.range(-.12,.12)]})}accrete(t,e,n){let s=this.r,[r,a,o]=t.map((h,p)=>h-n.source[p]),l=Math.hypot(r,a,o);if(l<n.core(e)||l>n.radius*1.65)return;let c=s.range(.42,.85),u=[o*.72,-a*.15,-r*.72];s()<.48&&this.put(this.plates,{a:[...t,e],b:[...u,-c],c:[s()-.5,s()-.5,s()-.5,s.range(-4,4)],d:[s.range(4,11),.18,s.range(.55,2),s()]});let d=s.range(.4,.8);this.spark(t,[r,a,o].map((h,p)=>-h/d+u[p]*.32),e,d,.48,.86)}tear(t,e,n,s,r,a,o){let l=this.r,c=h=>[l.range(-h,h),l.range(-h,h),l.range(-h,h)],u=(h,p)=>{let f=c(p);return[0,1,2].map(x=>e[x]+n[x]*h+f[x])},d=1+Math.floor((r*4+l()*2)*a);for(let h=0;h<d;h++)this.spark(t.map(p=>p+l.range(-5,5)),u(l.range(10,60+150*r),18+60*r),s+l()*.25,l.range(.8,3.6),l.range(.16,.5),a*l.range(.5,1.1));if(l()<.2+.3*r&&this.plate(t.map(h=>h+l.range(-4,4)),u(l.range(4,30+80*r),9+22*r),s,Math.pow(l(),2.2)*4.4+.7,l.range(.35,.9),a*.8),!(r<=.04)){if(l()<.42){let h=u(l.range(70,140+190*r),12),p=5+Math.floor(r*6+l()*3),f=l.range(.25,.55)*Math.min(1,.45+r);for(let x=0;x<p;x++){let m=x*l.range(.03,.055),g=c(7);this.puff(t.map((v,M)=>v+e[M]*m),h.map((v,M)=>v*(1-x*.06)+g[M]),s+m,l.range(1.6,3.8),l.range(1.6,4)+x*.5,l.range(10,20+16*r),f,1)}}if(o>.12&&l()<.55)for(let h=0;h<3;h++)this.puff(t.map((p,f)=>p-n[f]*l()*12),u(l.range(30,60+170*o),14),s+.08+l()*.8,l.range(.6,2.1),l.range(3,8),l.range(14,38),l.range(.3,.7),0)}}blast(t,e,n,s){let r=this.r,a=Math.cbrt(s/6e13),o=Math.round(34*Math.min(1.4,a));for(let l=0;l<o;l++){let c=r()*6.2832,u=r.range(-1,1),d=Math.sqrt(1-u*u),h=[u*.7,d*Math.cos(c),d*Math.sin(c)],p=r.range(.15,1)*230*a;this.puff(t.map((f,x)=>f+h[x]*r()*26*a),h.map((f,x)=>f*p+e[x]),n+.25+r()*1.1,r.range(1.6,5),r.range(8,22)*a,r.range(18,52)*a,r.range(.35,.8),0)}for(let l=0;l<o*.6;l++){let c=r()*6.2832,u=r.range(-1,1),d=Math.sqrt(1-u*u),h=[u,d*Math.cos(c),d*Math.sin(c)],p=r.range(.3,1)*120*a;this.puff([...t],h.map((f,x)=>f*p+e[x]),n+r.range(.8,2.4),r.range(5,10),r.range(20,36)*a,r.range(18,34)*a,r.range(.12,.3),2)}for(let l=0;l<o*9;l++){let c=r()*6.2832,u=r.range(-1,1),d=Math.sqrt(1-u*u),h=[u,d*Math.cos(c),d*Math.sin(c)],p=r.range(60,420)*a;this.spark([...t],h.map((f,x)=>f*p+e[x]),n+.12+r()*.9,r.range(2,7),r.range(.4,1.3),r.range(.7,1.2))}}},Ml=class{constructor(t,e){this.scene=new vn,this.scene.position.set(...e.source);let n=`
      precision highp float;
      uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
      in vec3 position;
      out vec3 local,world;
      void main(){
        local=position;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,s=(a,o,l={})=>{let c=`
        precision highp float;
        uniform vec3 uEye;
        uniform float uTime;
        uniform sampler2D tCloud;
        in vec3 local,world;
        out vec4 o;
        void main(){${o}}`,u=new ze(a,new bn({glslVersion:Un,vertexShader:n,fragmentShader:c,uniforms:t,...l}));return this.scene.add(u),u};s(new Mr(1,80,48),`
      vec3 n=normalize(local);
      float mu=max(0.,dot(n,normalize(uEye-world)));
      float edge=exp(-mu*mu*19.);
      float angle=atan(n.y,n.x+1e-6);
      float strand=.68+.32*sin(4.*angle+2.*uTime+mu*13.);
      vec3 c=vec3(9.,3.8,1.3)*edge*strand+vec3(.44,.07,.015)*exp(-mu*mu*5.);
      o=vec4(c,1.);`),s(new Pi(5,5),`
      float r=max(length(local.xy),.001);
      float a=atan(local.y,local.x+1e-6)/6.283185;
      float u=a+.22*uTime/max(1.,r*r)+r*.14;
      vec3 gas=texture(tCloud,vec2(u,r*.96)).rgb;
      float fine=texture(tCloud,vec2(2.*u,r*3.1)).g;
      float d=r+.052*(gas.b-.5);
      float band=smoothstep(.98,1.09,d)*(1.-smoothstep(1.1,2.4,d));
      float wisps=pow(.4*gas.r+.26*gas.g+.34*fine,2.);
      float light=(.93-.48*local.x/r)*(.14+3.1*wisps);
      vec3 c=mix(vec3(6.,3.35,1.35),vec3(1.8,.29,.045),smoothstep(1.05,1.74,d));
      o=vec4(c*band*light,1.);`,{transparent:!0,side:Qe,depthWrite:!1,blending:Er}).rotation.set(-1.42,.14,.12)}dispose(){for(let t of this.scene.children)t.geometry.dispose(),t.material.dispose()}};var Of=1150,q_=900,Wr=class{constructor(t,{at:e,energy:n=15e12}){let s=t.s;this.sim=t,this.at=e,this.p=new Float64Array(s.bays),this.lit=new Float64Array(s.bays).fill(1/0),this.leak=new Float64Array(s.bays),this.volume=new Float64Array(s.bays),this.from=Array.from({length:s.bays},()=>[0,0,0]),this.flash=[],this.skin=[],this.inner=[],this.walls=[],this.middle=Array.from({length:s.bays},()=>[0,0,0,0]);for(let a=0;a<s.Q;a++){let o=s.bay[a],l=s.kind[a];if(l===fe.shell||l===fe.cap){this.skin.push(a);let c=a*3;if(l===fe.shell){this.volume[o]+=(s.centre[c+1]*s.normal[c+1]+s.centre[c+2]*s.normal[c+2])*s.area[a]/2;for(let u=0;u<3;u++)this.middle[o][u]+=s.centre[c+u]*s.area[a];this.middle[o][3]+=s.area[a]}}else l===fe.bulkhead?this.walls.push(a):this.inner.push(a)}for(let a of this.middle)for(let o=0;o<3;o++)a[o]/=a[3]||1;this.sign=new Int8Array(s.Q).fill(1);for(let a of this.skin){let o=this.middle[s.bay[a]],l=0;for(let c=0;c<3;c++)l+=(s.centre[a*3+c]-o[c])*s.normal[a*3+c];this.sign[a]=l<0?-1:1}this.gone=new Float32Array(s.Q),this.count=0;let r=this.first=this.nearest(e);this.wallTotal=new Float64Array(s.bays),this.wallGone=new Float64Array(s.bays);for(let a of this.walls)this.wallTotal[s.bay[a]]++;t.glow=.95,this.ignite(r,e,n,0)}ignite(t,e,n,s){this.p[t]+=n*.4/Math.max(1e5,Math.abs(this.volume[t])),this.flash.push({time:s,bay:t,at:[...e],energy:n}),s<this.lit[t]&&(this.lit[t]=s,this.from[t]=[...e])}nearest(t){let e=0,n=1/0;return this.middle.forEach((s,r)=>{let a=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]);a<n&&(n=a,e=r)}),e}charge(t,e,n,s=null){(this.later??=[]).push({bay:t,energy:e,time:n,at:s})}open(t){let{s:e,q:n,x:s}=this.sim,r=0;for(let a=0;a<4;a++){let o=t*4+a,l=e.next[o];if(l<0)continue;let c=n[o]*3,u=n[l*4+e.nextA[o]]*3;c!==u&&(r+=Math.min(1,Math.hypot(s[c]-s[u],s[c+1]-s[u+1],s[c+2]-s[u+2])/14))}return r/4}apply(t,e){let{s:n,q:s,x:r,f:a}=t,o=t.time,l=this.p;if(this.later){for(let h of this.later)if(!h.done&&o>=h.time){h.done=!0;let p=this.middle[h.bay];this.ignite(h.bay,h.at??p.slice(0,3),h.energy,o)}}if(this.count++%8===0){this.leak.fill(0);for(let h of this.skin){let p=this.gone[h]=this.open(h);this.leak[n.bay[h]]+=p*n.area[h]*.55}this.wallGone.fill(0);for(let h of this.walls)this.wallGone[n.bay[h]]+=this.open(h)>.12?1:0}let c=(h,p)=>this.lit[h]<o&&Of*(o-this.lit[h])>=Math.abs((this.middle[h][0]+this.middle[p][0])/2-this.from[h][0]);for(let h=0;h<l.length;h++)if(l[h]*=Math.exp(-e*(.12+this.leak[h]*q_/Math.max(1e5,this.volume[h]))),h+1<l.length&&this.sameHull(h)&&c(l[h]>l[h+1]?h:h+1,l[h]>l[h+1]?h+1:h)){let p=.012+(this.wallTotal[h+1]?this.wallGone[h+1]/this.wallTotal[h+1]:0),f=18e3*Math.min(1,p*1.6),x=(l[h]-l[h+1])*f*700*e/Math.max(this.volume[h],1e5),m=this.volume[h]/this.volume[h+1],g=Math.abs(l[h]-l[h+1])/(1+m),v=re(x,-Math.min(l[h+1]*.4,g),Math.min(l[h]*.4,g));l[h]-=v,l[h+1]+=v*m;for(let[M,y]of[[h,h+1],[h+1,h]])if(this.lit[M]<o&&this.lit[y]===1/0&&l[y]>22e4){let b=[(this.middle[h][0]+this.middle[h+1][0])/2,this.middle[M][1],this.middle[M][2]];this.lit[y]=o,this.from[y]=b,this.flash.push({time:o,bay:y,at:b,energy:l[y]*this.volume[y]/.4})}}let u=(h,p)=>{let f=h*4,x=s[f]*3,m=s[f+1]*3,g=s[f+2]*3,v=s[f+3]*3,M=r[g]-r[x],y=r[g+1]-r[x+1],b=r[g+2]-r[x+2],S=r[v]-r[m],_=r[v+1]-r[m+1],w=r[v+2]-r[m+2],C=p*.125,E=(y*w-b*_)*C,R=(b*S-M*w)*C,P=(M*_-y*S)*C;a[x]+=E,a[x+1]+=R,a[x+2]+=P,a[m]+=E,a[m+1]+=R,a[m+2]+=P,a[g]+=E,a[g+1]+=R,a[g+2]+=P,a[v]+=E,a[v+1]+=R,a[v+2]+=P},d=(h,p)=>{let f=this.from[p],x=h*3;return Of*(o-this.lit[p])-Math.hypot(n.centre[x]-f[0],n.centre[x+1]-f[1],n.centre[x+2]-f[2])};for(let h of this.skin){let p=n.bay[h];if(l[p]<2e4||this.lit[p]>o)continue;let f=d(h,p);if(f<=0)continue;let x=1+1.6*Math.exp(-f/55),m=1-this.gone[h];u(h,l[p]*x*m*m*this.sign[h]*Math.min(1,f/12))}for(let h of this.walls){let p=n.bay[h],f=p?l[p-1]*c(p-1,p)-l[p]*c(p,p-1):0;if(Math.abs(f)<2e4)continue;let x=1-this.open(h);u(h,f*x*x*(n.normal[h*3]>0?1:-1))}for(let h of this.inner){let p=n.bay[h];if(l[p]<2e4||this.lit[p]>o)continue;let f=d(h,p);if(f<=0||f>160)continue;let x=this.from[p],m=h*3,g=(n.centre[m]-x[0])*n.normal[m]+(n.centre[m+1]-x[1])*n.normal[m+1]+(n.centre[m+2]-x[2])*n.normal[m+2];u(h,l[p]*.9*Math.exp(-f/50)*(g>0?1:-1)*Math.min(1,Math.abs(g)/12))}}sameHull(t){for(let e of this.sim.s.hulls??[])if(t===e.firstBay+e.bays-1)return!1;return!0}};var Sl=class{constructor(t,e,n){this.source=e,this.radius=148*n**.2,this.pull=Math.sqrt(n)*(t.N<2e3?1.32:1),this.outer=new Float64Array(t.Q),this.bayReach=new Float64Array(t.bays).fill(1/0),this.pending=[];let[s,r,a]=e;for(let o=0;o<t.Q;o++){let l=0,c=1/0,u=-1/0;for(let h=0;h<4;h++){let p=t.quads[o*4+h]*3;l=Math.max(l,Math.hypot(t.rest[p]-s,t.rest[p+1]-r,t.rest[p+2]-a)),c=Math.min(c,t.rest[p]),u=Math.max(u,t.rest[p])}let d=t.bay[o];this.bayReach[d]=Math.min(this.bayReach[d],Math.max(0,c-s,s-u)),this.outer[o]=l,l<this.radius&&this.pending.push(o)}this.pending.sort((o,l)=>this.outer[l]-this.outer[o])}cut(t){return this.radius*ge(t,.18,1.8)}core(t,e){let[n,s,r]=this.source;return e&&n*e[0]+s*e[1]+r*e[2]>e[3]?0:this.radius*.39*ge(t,0,.58)*(1-ge(t,1.55,2.3))}contains(t,e,n,s){let[r,a,o]=this.source;return(t-r)**2+(e-a)**2+(n-o)**2<s*s}apply(t,e){let{x:n,v:s,m:r,f:a,N:o,time:l}=t,[c,u,d]=this.source,h=this.radius,p=this.cut(l+e);for(;this.pending.length&&this.outer[this.pending.at(-1)]<p;)t.consume(this.pending.pop());let f=ge(l,0,.28)*(1-ge(l,.74,1.4));if(f)for(let x=0;x<o;x++){let m=x*3,g=n[m]-c,v=n[m+1]-u,M=n[m+2]-d,y=g*g+v*v+M*M;if(y>4*h*h)continue;let b=Math.sqrt(y)/h,S=1-ge(b,.5,.88),_=1-ge(b,.88,1.95),w=(S*1270+_*12)*this.pull/Math.sqrt(y+576),C=S*(4+14*(1-ge(b,.12,.6)))+2.6*_,E=S*3.1*this.pull,R=r[x]*f;a[m]+=R*(-g*w-s[m]*C+M*E),a[m+1]+=R*(-v*w-s[m+1]*C),a[m+2]+=R*(-M*w-s[m+2]*C-g*E)}}};var mh=(i,t=0)=>{let e=Math.cos(i),n=Math.sin(i),s=Math.cos(t),r=Math.sin(t);return(a,o,l)=>{let c=a*s-o*r,u=a*r+o*s;return[c*e+l*n,u,-c*n+l*e]}},Gs=([,i,t])=>{let e=Math.hypot(i,t)||1;return[0,-i/e,-t/e]},Bf=(i,t=1)=>Math.min(31,Math.max(20,26*Math.sqrt(4181/Math.max(1200,i.N/t))));function X_(i,{at:t,time:e,push:n},s,{wide:r=70,deep:a=150,long:o=.22}={}){let{s:l}=i,c=Gs(t),u=new Float64Array(l.N),d=0;for(let h=0;h<l.N;h++){let p=l.rest[h*3]-t[0],f=l.rest[h*3+1]-t[1],x=l.rest[h*3+2]-t[2],m=f*c[1]+x*c[2],g=p*p+f*f+x*x-m*m,v=Math.exp(-g/(r*r))*(1-ge(m,10,a));v>.01&&(u[h]=v,d+=v*l.mass[h])}i.fields.push(h=>{let p=h.time-e;if(p<0||p>o)return;let f=n*s/o/d*1.5708*Math.sin(p/o*3.1416);for(let x=0;x<h.N;x++){let m=u[h.origin[x]];m&&(h.f[x*3+1]+=m*f*h.m[x]*c[1],h.f[x*3+2]+=m*f*h.m[x]*c[2])}})}var xe={reactor:{name:"Reactor blast",short:"Blast",movable:!0,line:"The reactor bursts amidships. Gas runs from room to room, the skin swells between its frames, then splits and vents.",hulls:[{design:"ship"}],source:[-95,4,6],end:15,camera:{yaw:.56,pitch:.17,dist:1290,target:[-20,0,0]},pace:[[-1.6,1],[-.1,1],[.02,.15],[.45,.2],[1.3,.42],[3,.62],[7,1]],glide(i,t){let e=[i.x-this.source[0],i.y*2.2,i.z*1.7],n=Math.hypot(...e)||1,s=Math.exp(-(n*n)/(330*330)),r=(9+44*s)*(1+t()*.5);return{v:[e[0]/n*r*.8+Math.sign(e[0])*5,e[1]/n*r,e[2]/n*r],w:[t.range(-.03,.03),-Math.sign(e[0])*e[2]/n*.12*s,Math.sign(e[0])*e[1]/n*.12*s]}},build(i,{energy:t}){let e=new Wr(i,{at:this.source,energy:62e12*t});return e.charge(Math.max(0,e.first-3),21e12*t,2.9),e.charge(Math.min(i.s.bays-2,e.first+4),19e12*t,5.2),i.fields.push((n,s)=>e.apply(n,s)),e}},strike:{name:"Broken back",short:"Break",movable:!0,line:"A slug hits the flank. The middle goes first, the ends lag behind on their own weight, and the hull folds until the far side rips.",hulls:[{design:"ship"}],source:[10,8,122],end:16,camera:{yaw:.34,pitch:.46,dist:1480,target:[0,0,-60]},pace:[[-1.6,1],[-.1,1],[.05,.4],[1.4,.45],[4,.8],[7,1]],glide(i,t){let e=(i.x-this.source[0])/270,n=Math.exp(-e*e),s=Gs(this.source),r=78*n-14,a=156*e*n/270;return{v:[-Math.sign(e)*4,s[1]*r+t.range(-3,3),s[2]*r+t.range(-3,3)],w:[t.range(-.03,.03),s[2]*a,-s[1]*a]}},build(i,{energy:t}){let[e,n,s]=this.source,{s:r}=i,a=Gs(this.source),o=175e9*t,l=.8,c=[],u=0;for(let d=0;d<r.N;d++){let h=r.rest[d*3]-e,p=r.rest[d*3+1]-n,f=r.rest[d*3+2]-s,x=p*a[1]+f*a[2],m=p*p+f*f-x*x,g=Math.exp(-(h*h)/11025-m/14400)*(1-ge(x,20,430))*i.m[d];g>i.m[d]*.01&&(c.push([d,g]),u+=g)}return i.fields.push(d=>{if(d.time>2.5&&!d.touch&&(d.touch=Bf(r)),d.time>l)return;let h=o/l/u*1.5708*Math.sin(d.time/l*3.1416);for(let[p,f]of c)d.f[p*3+1]+=f*h*a[1],d.f[p*3+2]+=f*h*a[2]}),null}},twist:{name:"Runaway drive",short:"Twist",line:"The stern thrusters jam and wring the hull like a cloth. Slanting folds run along the waist before the welds let go.",hulls:[{design:"ship"}],source:[-330,0,0],end:18,camera:{yaw:-.55,pitch:.2,dist:1300,target:[-150,0,0]},pace:[[-1.2,1],[2,1],[3,.6],[7,.7],[10,1]],glide(i,t){let e=i.x<-300?.42:i.x<-120?.2:-.035;return{v:[(i.x<-300?-7:2)+t.range(-1,1),i.x>-300&&i.x<-120?t.range(-8,8):0,i.x>-300&&i.x<-120?t.range(-8,8):0],w:[e,t.range(-.01,.01),t.range(-.01,.01)]}},build(i,{energy:t}){let{s:e}=i,n=[],s=[],r=0,a=0;for(let l=0;l<e.N;l++){let c=e.rest[l*3],u=e.rest[l*3+1]**2+e.rest[l*3+2]**2,d=i.m[l];c<-445?(n.push(l),r+=d*u):c>-150&&(s.push(l),a+=d*u)}let o=26e11*t;return i.fields.push(l=>{let c=o*ge(l.time,0,1.4)*(1-ge(l.time,4.2,5.4));if(!(c<=0))for(let[u,d,h]of[[n,r,c],[s,a,-c]])for(let p of u){let f=p*3,x=i.m[p]*h/d;l.f[f+1]-=x*l.x[f+2],l.f[f+2]+=x*l.x[f+1]}}),null}},collision:{name:"Slow collision",short:"Ram",line:"A ship of four million tonnes drifts into a station. The bow crumples, plates fold up and the two grind together.",hulls:[{design:"ship",at:[-655,-14,24],yaw:0,v:[62,0,0]},{design:"spine",at:[118,0,-140],yaw:1.36,pitch:.05,v:[-48,0,0]}],source:[20,0,0],end:17,camera:{yaw:.3,pitch:.78,dist:1300,target:[-120,0,-20]},pace:[[-1.2,1],[.2,1],[.8,.5],[4,.62],[8,1]],build(i){return i.glow=.42,i.touch=Bf(i.s,2),null}},well:{name:"Gravity well",short:"Well",movable:!0,line:"A black hole latches onto the hull. Plates curl inward and bulkheads shear. Gas vents as the well fades.",hulls:[{design:"ship"}],source:[-86,35,110],end:9,camera:{yaw:.42,pitch:.32,dist:1360,target:[-40,0,0]},pace:[[-1.2,1],[-.12,.85],[.18,.32],[1.35,.38],[2.5,.58],[4,1]],glide(i,t){let e=this.source[0]-i.x,n=this.source[1]-i.y,s=this.source[2]-i.z,r=Math.hypot(e,n,s),a=Math.exp(-r*r/36100),o=a*56/(r+30);return{v:[e*o,n*o,s*o],w:[t.range(-.16,.16)*a,.19*a,-e*o*.004]}},makeWell(i,t){return new Sl(i,this.source,t)},build(i,{energy:t}){let e=i.well=this.makeWell(i.s,t);return i.glow=.83,i.fields.push((n,s)=>e.apply(n,s)),null}},salvo:{name:"Broadside salvo",short:"Salvo",line:"Three heavy rounds walk the flank from bow to stern, 1.8 seconds apart. Each one finds steel the last has already strained.",hulls:[{design:"ship"}],source:[40,6,130],hits:[{at:[400,-2,95],time:0,push:44e9,burst:6e12},{at:[40,6,130],time:1.8,push:9e10,burst:15e12},{at:[-320,2,112],time:3.6,push:7e10,burst:12e12}],end:13,camera:{yaw:.38,pitch:.24,dist:1360,target:[-20,0,0],fill:.8},pace:[[-1.2,1],[-.1,1],[.04,.25],[.9,.5],[1.72,.6],[1.84,.25],[2.7,.5],[3.52,.6],[3.64,.25],[4.6,.5],[7,1]],glide(i,t,{at:e}){let n=(i.x-e[0])/210,s=Math.exp(-n*n),r=Gs(e),a=30*s*(i.z>30?1.25:i.z<-30?.8:1);return{v:[Math.sign(n)*5*s,r[1]*a+(i.y>20?9:-3)*s+t.range(-4,4)*s,r[2]*a+t.range(-4,4)*s],w:[t.range(-.05,.05)*s,r[2]*.16*n*s,t.range(-.03,.03)*s]}},build(i,{energy:t}){let[e,...n]=this.hits,s=({at:a})=>[a[0],a[1]*.5,a[2]*.45],r=new Wr(i,{at:s(e),energy:e.burst*t});for(let a of n)r.charge(r.nearest(s(a)),a.burst*t,a.time,s(a));for(let a of this.hits)X_(i,a,t);return i.fields.push((a,o)=>r.apply(a,o)),r}}};function Hs(i,t,e,n,s){i.hulls.forEach((r,a)=>{if(!r.at)return;let o=mh(r.yaw??0,r.pitch??0),l=Math.sqrt(e);for(let c=0;c<t.N;c++)if(t.body[c]===a){let u=o(t.rest[c*3],t.rest[c*3+1],t.rest[c*3+2]);for(let d=0;d<3;d++)n[c*3+d]=u[d]+r.at[d],s&&(s[c*3+d]=r.v[d]*l)}})}var Y_=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]];function xh(i,t,e){let n=i[t*3]-i[e*3],s=i[t*3+1]-i[e*3+1],r=i[t*3+2]-i[e*3+2];return Math.sqrt(n*n+s*s+r*r)}function Vf(i,t){let e=0,n=i.length;for(;e<n;){let s=e+n>>1;i[s].other<t?e=s+1:n=s}return e}function Gf(i,t){return i?.[Vf(i,t)]?.time??1/0}function qs(i,t,e){let n=i.s.N,s=i.events,r=i.parent,a=t;for(;a>=n&&Gf(s,a)>e+1e-6;){let o=r[a];if(o<0)break;a=o}return a}function kf(i,t,e,n){if(t===e)return 1/0;t=qs(i,t,n),e=qs(i,e,n);let s=1/0;for(;t!==e;){if(t<e&&([t,e]=[e,t]),t<i.s.N)return 1/0;s=Math.min(s,Vf(i.events,t)),t=i.parent[t]}return s}function vh({s:i,run:t},e,n){let{q:s,sim:r,t:a,well:o}=t,l=e*4,c=l+n,u=i.next[c];if(u<0)return 1/0;let d=Math.min(kf(r,s[c],s[u*4+i.nextA[c]],a),kf(r,s[l+(n+1&3)],s[u*4+i.nextB[c]],a));return o&&d!==1/0&&Math.min(o.outer[e],o.outer[u])<o.cut(r.events[d].time)?1/0:d}function bl(i,t){let e=1/0;for(let n=0;n<4;n++)e=Math.min(e,vh(i,t,n));return e===1/0?null:e}var Ws=(i,t,e,n)=>n<1e-6?0:Math.sqrt(i*i+t*t+e*e)/n-1;function Xs({s:i,run:t},e,n=!1){let{x:s,q:r,sim:a}=t,o=4*e,l=6*e;if(!(t.t>0&&(a||t.bent)))return n?0:zf(a,l,[0,0,0,0,0,0]);let c=r[o]*3,u=r[o+1]*3,d=r[o+2]*3,h=r[o+3]*3,p=s[c],f=s[c+1],x=s[c+2],m=s[u],g=s[u+1],v=s[u+2],M=s[d],y=s[d+1],b=s[d+2],S=s[h],_=s[h+1],w=s[h+2],C=a?a.L0:$_(i),E=Ws(m-p,g-f,v-x,C[l]),R=Ws(M-m,y-g,b-v,C[l+1]),P=Ws(S-M,_-y,w-b,C[l+2]),D=Ws(p-S,f-_,x-w,C[l+3]),I=Ws(M-p,y-f,b-x,C[l+4]),F=Ws(S-m,_-g,w-v,C[l+5]);return n?Math.max(Math.abs(E),Math.abs(R),Math.abs(P),Math.abs(D),Math.abs(I),Math.abs(F)):zf(a,l,[E,R,P,D,I,F])}var gh=new WeakMap;function $_(i){if(gh.has(i))return gh.get(i);let t=new Float64Array(i.Q*6);for(let e=0;e<i.Q;e++)for(let n=0;n<6;n++){let[s,r]=Y_[n];t[e*6+n]=xh(i.rest,i.quads[e*4+s],i.quads[e*4+r])}return gh.set(i,t),t}function zf(i,t,e){let n=i?i.tear0??i.tear:null,s=0,r=0,a=0,o=0,l=null,c=null,u=0,d=null,h=0,p=null;for(let f=0;f<6;f++){let x=t+f,m=e[f],g=Math.abs(m);if(i&&i.L0[x]<1e-6)continue;let v=null;if(i){let M=i.y0[x];(c===null||M<c)&&(c=M),v=Math.max(1e-6,n[x]-1),f<4&&(d===null||v<d)&&(d=v)}if(g>r&&(r=g,s=m),m>a&&(a=m),-m>o&&(o=-m),i&&m>0){let M=m/v;M>u&&(u=M,h=m,p=v)}}return i&&(p!==null&&u>=.25?(s=h,l=p):o>a?(s=-o,l=d??.2):(s=a,l=d??.2)),{strain:s,absStrain:r,stretch:a,compress:o,tearLimit:l,yieldLimit:c,load:u}}function Wf(i,t,e){let{s:n,well:s,x:r,q:a}=i,o={s:n,run:{x:r,q:a,sim:i,t}},l=s?.cut(t),c=s?.cut(t+e),u=new Array(n.bays*2).fill(-1);for(let d=0;d<n.Q;d++){if(s&&s.outer[d]<l)continue;let h=Xs(o,d,!0),p=n.bay[d]*2;s&&s.outer[d]<c?u.push(d,h):h>u[p+1]&&(u[p]=d,u[p+1]=h)}return u}function qf(i,t=i.t,e=1){let{s:n,sim:s,well:r}=i,a=r?.cut(t)??0,o={s:n,run:s?{sim:s,q:s.q,t,well:r}:i},l=[],c=[];for(let f of n.hulls??[n])for(let x=f.bays;x>0;x--){let m=(f.firstBay??0)+x-1,g={bay:m,number:x,body:f.design==="spine"?"Station":"Ship",total:0,intact:0,yielded:0,torn:0,swallowed:0,peak:0,peakPlate:null,firstTear:null,firstPlate:null,plate:null};c[m]=g,l.push(g)}let u=(f,x)=>{let m=c[n.bay[f]];(m.peakPlate===null||x>m.peak||x===m.peak&&f<m.peakPlate)&&(m.peak=x,m.peakPlate=f)},d=s&&i.bayPeaksAt(t);if(d)for(let f=0;f<d.length;f+=2){let x=d[f];x>=0&&(!a||r.outer[x]>=a)&&u(x,d[f+1])}let h=new Array(n.bays).fill(1/0),p=h.slice();for(let f=0;f<n.Q;f++){let x=n.bay[f],m=c[x],g=a&&r.outer[f]<a;m.total++;let v=s&&t>0?bl(o,f):null;if(v!==null){let M=s.events[v],y=v*2+(M.quad===f?0:1);y<h[x]&&(h[x]=y,m.firstTear=M.time*e,m.firstPlate=f),!g&&y<p[x]&&(p[x]=y,m.plate=f)}if(g){m.swallowed++;continue}v!==null?m.torn++:s&&t>0&&s.yieldAt[f]>=0&&s.yieldAt[f]<=t+1e-6?m.yielded++:m.intact++,d||u(f,i.bent?Xs(o,f,!0):0)}for(let f of l)f.plate??=f.peakPlate;return l}var Hf=new WeakMap;function Z_(i){let t=Hf.get(i);if(t)return t;let e=i.rest,n=i.quads,s=i.Q;t=new Float64Array(s*2);for(let r=0;r<s;r++){let a=r*4,o=n[a]*3,l=n[a+1]*3,c=n[a+2]*3,u=n[a+3]*3,d=(e[l]+e[c]-e[o]-e[u])*.5,h=(e[l+1]+e[c+1]-e[o+1]-e[u+1])*.5,p=(e[l+2]+e[c+2]-e[o+2]-e[u+2])*.5,f=(e[u]+e[c]-e[o]-e[l])*.5,x=(e[u+1]+e[c+1]-e[o+1]-e[l+1])*.5,m=(e[u+2]+e[c+2]-e[o+2]-e[l+2])*.5;t[r*2]=Math.sqrt(d*d+h*h+p*p),t[r*2+1]=Math.sqrt(f*f+x*x+m*m)}return Hf.set(i,t),t}function qr(i,t){let e=0,n=0,s=0,r=0;for(let o=0;o<i.N;o+=5){let l=o*3;e+=t[l],n+=t[l+1],s+=t[l+2],r++}e/=r||1,n/=r||1,s/=r||1;let a=0;for(let o=0;o<i.N;o+=5){let l=o*3,c=t[l]-e,u=t[l+1]-n,d=t[l+2]-s;a+=c*c+u*u+d*d}return{wide:Math.sqrt(a)||1}}function J_(i,t,e){let n=0,s=0,r=0,a=0;for(let l=0;l<i.N;l+=5){let c=l*3;n+=t[c],s+=t[c+1],r+=t[c+2],a++}n/=a||1,s/=a||1,r/=a||1;let o=0;for(let l=0;l<i.N;l+=5){let c=l*3,u=t[c]-n,d=t[c+1]-s,h=t[c+2]-r;o+=u*u+d*d+h*h}return Math.sqrt(o)/e.wide}function Ys(i,t,e,n,s=0,r=!1,a,o){let l=J_(i,t,n);if(r)return{tears:s,strain:0,meanStrain:0,spread:l};let c=Z_(i),u=i.Q,d=a?.cut(o)??0,h=0,p=0,f=0;for(let x=0;x<u;x++){if(d&&a.outer[x]<d)continue;let m=c[x*2],g=c[x*2+1];if(m<1e-6||g<1e-6)continue;let v=x*4,M=e[v]*3,y=e[v+1]*3,b=e[v+2]*3,S=e[v+3]*3,_=(t[y]+t[b]-t[M]-t[S])*.5,w=(t[y+1]+t[b+1]-t[M+1]-t[S+1])*.5,C=(t[y+2]+t[b+2]-t[M+2]-t[S+2])*.5,E=(t[S]+t[b]-t[M]-t[y])*.5,R=(t[S+1]+t[b+1]-t[M+1]-t[y+1])*.5,P=(t[S+2]+t[b+2]-t[M+2]-t[y+2])*.5,D=Math.abs(Math.sqrt(_*_+w*w+C*C)/m-1),I=Math.abs(Math.sqrt(E*E+R*R+P*P)/g-1),F=D>I?D:I;F>h&&(h=F),p+=F,f++}return{tears:s,strain:h,meanStrain:f?p/f:0,spread:l}}function wl(i,t,e=null){if(t<=0||!i.length)return{t,tears:e??0,strain:0,meanStrain:0,spread:1};let n=i[i.length-1];if(t>=n.t)return{t,tears:e??n.tears,strain:n.strain,meanStrain:n.meanStrain,spread:n.spread};let s=0,r=i.length-1;for(;s+1<r;){let c=s+r>>1;i[c].t<=t?s=c:r=c}let a=i[s],o=i[r],l=(t-a.t)/(o.t-a.t||1);return{t,tears:e??Math.round(a.tears+(o.tears-a.tears)*l),strain:a.strain+(o.strain-a.strain)*l,meanStrain:a.meanStrain+(o.meanStrain-a.meanStrain)*l,spread:a.spread+(o.spread-a.spread)*l}}function Xf(i,t=1){if(!i?.length)return`time_s,tears,peak_strain,spread
`;if(i.length===1){let{hasSim:o,series:l}=i[0],c=["time_s,tears,peak_strain,spread"];for(let u of l)c.push(`${(u.t*t).toFixed(4)},${o?u.tears:""},${u.strain.toFixed(4)},${u.spread.toFixed(4)}`);return c.join(`
`)+`
`}let e=["time_s"];for(let o of i)e.push(`${o.tech}_tears`,`${o.tech}_peak_strain`,`${o.tech}_spread`);let n=[];for(let o of i)for(let l of o.series)n.push(l.t);n.sort((o,l)=>o-l);let s=[];for(let o of n)(!s.length||o-s[s.length-1]>1e-4)&&s.push(o);let r=i.map(o=>o.series.length?o.series[o.series.length-1].t:-1),a=[e.join(",")];for(let o of s){let l=[(o*t).toFixed(4)];for(let c=0;c<i.length;c++){let u=i[c];if(!u.series.length||o>r[c]+1/240+1e-4){l.push("","","");continue}let d=u.at(o);l.push(u.hasSim?String(d.tears):"",d.strain.toFixed(4),d.spread.toFixed(4))}a.push(l.join(","))}return a.join(`
`)+`
`}var Yf=i=>Math.floor((i+1e-9)/Ne),Xr=2,Yr=class{constructor(t,e,n,{every:s=16}={}){this.s=t,this.def=e,this.end=e.end,this.every=s;let r=this.sim=new zs(t,{strength:n.strength,ductility:n.ductility});Hs(e,t,n.energy,r.x,r.v),r.p.set(r.x),this.gas=e.build(r,n),this.well=r.well,this.p=this.gas?Float32Array.from(this.gas.p):null,this.damageRef=qr(t,r.x),this.history=[],this._headTick=-1,this._headSample=null,this.tape=[],this.ticks=0,this.x=new Float64Array(r.cap*3),this.q=r.q,this.N=r.N,this.origin=r.origin,this.heat=new Float32Array(r.cap),this.bayPeaks=[null],this.note()}note(){let{sim:t,tape:e,gas:n}=this,s=e.at(-1),r=this.ticks*Ne;e.push({t:r,N:t.N,x:Float32Array.from(t.x.subarray(0,t.N*3)),heat:Uint8Array.from(t.heat.subarray(0,t.N),o=>o*255),p:n?Float32Array.from(n.p):null,tears:t.tears,q:s&&s.tears===t.tears?s.q:t.s.N*3<65536?Uint16Array.from(t.q):Int32Array.from(t.q)});let a=this.ticks?Ys(this.s,t.x,t.q,this.damageRef,t.tears,!1,this.well,r):{tears:0,strain:0,meanStrain:0,spread:1};this.history.push({t:r,...a})}headDamage(){return this.history.length?this.ticks%this.every===0?this.history[this.history.length-1]:(this._headTick!==this.ticks&&(this._headTick=this.ticks,this._headSample={t:this.ticks*Ne,...Ys(this.s,this.sim.x,this.sim.q,this.damageRef,this.sim.tears,!1,this.well,this.ticks*Ne)}),this._headSample):{t:0,tears:0,strain:0,meanStrain:0,spread:1}}damageSeries(){return!this.history.length||this.ticks%this.every===0?this.history:[...this.history,this.headDamage()]}damageAt(t){if(t<=0)return{t,tears:0,strain:0,meanStrain:0,spread:1};let e=this.ticks*Ne,n=this.tearsAt(t);return t>=e-1e-6?{...this.headDamage(),t,tears:n}:wl(this.damageSeries(),t,n)}bayPeaksAt(t){return this.bayPeaks[Math.floor(Math.min(this.ticks,Yf(t))/Xr)]}run(t){let{sim:e}=this;for(;t>0;){let n=Math.min(t,this.every-this.ticks%this.every),s=this.ticks+n;for(;this.ticks<s;){let a=Math.min(s-this.ticks,Xr-this.ticks%Xr);e.advance(a),this.ticks+=a,this.ticks%Xr===0&&this.bayPeaks.push(Wf(e,this.ticks*Ne,Xr*Ne))}t-=n;let r=Math.exp(-n*Ne/2.6);for(let a=0;a<e.N;a++)e.heat[a]*=r;this.ticks%this.every===0&&this.note()}}to(t,e=1/0){this.t=t;let n=performance.now(),{sim:s}=this,r=Math.min(this.end,Math.max(0,t)),a=Yf(r)-this.ticks;this.late=!1,a>e&&(a=e,this.late=!0),a>0&&this.run(a),this.late&&(this.t=this.ticks*Ne);let o=Math.max(0,Math.min(r,this.t)),l=this.ticks*Ne;if(this.replayed=o<l-1e-6,this.replayed)this.play(o);else{let c=Math.max(0,Math.min(Ne,o-l)),u=s.N*3;for(let d=0;d<u;d++)this.x[d]=s.x[d]+s.v[d]*c;this.q=s.q,this.N=s.N,this.heat.set(s.heat.subarray(0,s.N)),this.p&&this.p.set(this.gas.p),this.tears=s.tears}this.cost=performance.now()-n}play(t){let{tape:e,every:n}=this,s=n*Ne,r=Math.min(e.length-1,Math.floor(t/s)),a=e[r],o=e[r+1]??this.live(),l=o===a?0:Math.min(1,(t-a.t)/(o.t-a.t||1)),c=this.sim.parent,u=o.N,d=this.x,h=e[r-1]??a,p=e[r+2]??o;for(let f=0;f<u;f++){let x=f;for(;x>=a.N;)x=c[x];let m=x;for(;m>=h.N;)m=c[m];for(let g=0;g<3;g++){let v=a.x[x*3+g],M=o.x[f*3+g],y=(M-h.x[m*3+g])*.5,b=f<p.N?(p.x[f*3+g]-v)*.5:M-v,S=l*l,_=S*l;d[f*3+g]=(2*_-3*S+1)*v+(_-2*S+l)*y+(3*S-2*_)*M+(_-S)*b}this.heat[f]=(f<a.N?a.heat[f]+(o.heat[f]-a.heat[f])*l:o.heat[f]*l)/255}if(this.p){let f=this.gas.later?.find(v=>v.time>a.t&&v.time<=o.t),x=f?+(t>=f.time):l,m=a.p,g=o.p;for(let v=0;v<this.p.length;v++)this.p[v]=m[v]+(g[v]-m[v])*x}this.N=u,this.q=o.q,this.tears=t<=0?0:this.tearsAt(t)}tearsAt(t){let e=this.sim.events,n=0,s=e.length;for(;n<s;){let r=n+s>>1;e[r].time<=t+1e-9?n=r+1:s=r}return n}live(){let{sim:t,gas:e}=this;return{t:this.ticks*Ne,N:t.N,x:t.x,tears:t.tears,heat:Uint8Array.from(t.heat.subarray(0,t.N),n=>n*255),p:e?e.p:null,q:t.q}}get pose(){return this}bytes(){let t=0,e=null;for(let n of this.tape)t+=n.x.byteLength+n.heat.byteLength+(n.p?n.p.byteLength:0),n.q!==e&&(t+=n.q.byteLength),e=n.q;return t}},Al=class extends Yr{constructor(t,e,n){super(t,e,n,{every:30}),this.ready=0}bake(t){let e=performance.now(),n=Math.round(this.end/Ne);for(;this.ticks<n&&performance.now()-e<t;)this.run(Math.min(30,n-this.ticks));return this.ready=this.ticks/n,this.ready>=1}to(t){this.t=t;let e=performance.now();this.play(Math.min(this.end-.001,Math.max(0,t))),this.late=!1,this.cost=performance.now()-e}},$f=(i,t)=>[150*Math.exp(-t/.25)+14*Math.exp(-t/1.3),i.map((e,n)=>n?e*1.25:e)],Tl=class{constructor(t,e,n){this.s=t,this.def=e,this.run=n;let s=De("lamps"),r=e.source,a=Array.from({length:t.bays},()=>[0,0,0,0]);for(let o=0;o<t.Q;o++){let l=a[t.bay[o]];for(let c=0;c<3;c++)l[c]+=t.centre[o*3+c];l[3]++}this.mid=a.map(o=>o.slice(0,3).map(l=>l/(o[3]||1))),this.dark=this.mid.map((o,l)=>{let c=t.hulls.length>1&&l>=t.hulls[1].firstBay,u=e.hulls.length>1?Math.abs(c?o[0]:o[0]-600):Math.abs(o[0]-r[0]);return e.hits?Math.min(...e.hits.map(d=>d.time+Math.abs(o[0]-d.at[0])/330))+.12+s()*1.6:(e.hulls.length>1?1+u/190:u/330+.12)+s()*1.6+0}),this.scorch=new Float32Array(t.N),this.seed=this.dark.map(()=>s()*50),this.flashes=null}list(){let t=this.run.gas;return t?t.flash:this.flashes?this.flashes:this.def.hits?this.flashes=this.def.hits.map(({at:e,time:n,burst:s})=>({time:Math.max(.02,n),at:[e[0],e[1]*.5,e[2]*.45],energy:s*this.run.energy})):this.def.name==="Reactor blast"?this.flashes=[{time:.02,at:this.def.source,energy:6e13},{time:2.9,at:[-370,0,0],energy:24e12},{time:5.2,at:[310,0,0],energy:3e13}]:this.flashes=[]}lights(t,e,n){let{s}=this;e.forEach(o=>o.set(0,0,0,0));let r=[];for(let o of this.list()){let l=t-o.time;if(l<0)continue;let c=Math.cbrt(o.energy/6e13),u=(260*Math.exp(-l/.22)+70*Math.exp(-l/1.5)+13*Math.exp(-l/5.5))*c*(.86+.14*Math.sin(l*31+o.time*9)*Math.sin(l*13));r.push([u,o.at])}let a=this.hit(t);a&&r.push(a);for(let{at:o,time:l}of this.def.hits??[])t>l&&t<l+4&&r.push($f(o,t-l));r.sort((o,l)=>l[0]-o[0]),r.slice(0,4).forEach(([o,l],c)=>e[c].set(l[0],l[1],l[2],o));for(let o=0;o<s.bays&&o<40;o++){let l=t-this.dark[o],c=this.seed[o];n[o]=t<0?1:l>0?0:l>-.9?Math.sin(t*47+c)*Math.sin(t*23+c*2)>.1?.85:.12:1}this.flash=r.length?r[0][0]:0}hit(t){if(this.run.well)return[this.run.well.core(t)*.32,this.def.source];if(this.def.name==="Broken back"&&t>0&&t<4)return $f(this.def.source,t);let e=this.run.sim?.hitAt??this.run.hitAt,n=this.run.sim?.firstHit??this.run.contact;if(this.def.hulls.length>1&&e&&t>n){let s=t-n;return[26*Math.exp(-s/3.5)*(.6+.4*Math.sin(t*37)*Math.sin(t*61)),e]}return null}soot(t){let{s:e,scorch:n,def:s}=this;if(s.hits){for(let o=0;o<e.N;o++){let l=0;for(let{at:c,time:u}of s.hits){if(t<=u)break;l=Math.max(l,Math.exp(-((e.rest[o*3]-c[0])**2+(e.rest[o*3+1]-c[1])**2+(e.rest[o*3+2]-c[2])**2)/6400)*ge(t-u,0,.5))}n[o]=l}return n}let r=this.def.name==="Reactor blast"?165:this.def.name==="Broken back"?70:0;if(!r)return n;let a=this.list().slice(0,6);for(let o=0;o<e.N;o++){let l=0;for(let c of a){let u=t-c.time;if(u<=0)continue;let d=r*Math.cbrt(c.energy/6e13),h=(e.rest[o*3]-c.at[0])**2+(e.rest[o*3+1]-c.at[1])**2+(e.rest[o*3+2]-c.at[2])**2;l=Math.max(l,Math.exp(-h/(d*d))*ge(u,0,1.4))}if(r===70&&t>0){let c=this.def.source;l=Math.exp(-((e.rest[o*3]-c[0])**2+(e.rest[o*3+1]-c[1])**2+(e.rest[o*3+2]-c[2])**2)/5200)*ge(t,0,.5)}n[o]=l}return n}};var Te=(...i)=>new X(...i),El=class{constructor(t,e,{energy:n=1,strength:s=1,bent:r=!1,seed:a="chunks"}){this.s=t,this.def=e,this.bent=r,this.end=e.end,this.energy=n,this.well=e.makeWell?.(t,n),this.well&&(this.flex=Math.pow(n/(r?s:1),.25));let o=this.r=De(a+e.name),l=t.hulls;this.parts=[],this.chunkOf=new Int16Array(t.Q),l.forEach((v,M)=>{let b=[-.31,-.12,.075,.27].map(w=>(w+o.range(-.02,.02))*v.length),S=o.range(.2,.5)*(o()<.5?-1:1),_=new Map;for(let w=v.firstQuad;w<v.firstQuad+v.quads.length/4;w++){let[C,E,R]=[0,1,2].map(K=>t.centre[w*3+K]),P=0;for(;P<4&&C+S*E-.2*R>b[P];)P++;let D=E>24?3:R<-36?1:R>36?2:0,I=r&&e.glide&&e.short!=="Blast",F=K=>b.filter(U=>K>U).length,z=I?e.hits?e.hits.map(K=>F(K.at[0])):[F(e.source[0])+(e.short==="Twist"?1:0)]:[],H=I?z.includes(P)?P*4+D:P*4:P===0?D===3?1:0:P===4?D===2?18:17:P===2?P*4+D:P*4+(D===3?3:D===1?1:0);_.has(H)||(_.set(H,this.parts.length),this.parts.push({hull:M,col:P,quads:0,min:Te(1e9,1e9,1e9),max:Te(-1e9,-1e9,-1e9),mass:0,nodes:[]}));let j=_.get(H),Y=this.parts[j];this.chunkOf[w]=j,Y.quads++,Y.mass+=t.quadMass[w],Y.min.min(Te(C,E,R)),Y.max.max(Te(C,E,R))}});let c=new Map,u=[],d=[];this.q=new Int32Array(t.Q*4);for(let v=0;v<t.Q*4;v++){let M=t.quads[v],y=this.chunkOf[v>>2],b=M*256+y;c.has(b)||(c.set(b,u.length),u.push(M),d.push(y),this.parts[y].nodes.push(u.length-1)),this.q[v]=c.get(b)}this.N=u.length,this.origin=Int32Array.from(u),this.home=Int16Array.from(d),this.x=new Float64Array(this.N*3),this.heat=new Float32Array(this.N);let h=new Map;u.forEach((v,M)=>{h.has(v)||h.set(v,[]),h.get(v).push(M)}),this.edge=new Float32Array(this.N).fill(1e6),this.other=new Int16Array(this.N).fill(-1);let p=[];for(let v of h.values())if(v.length>1)for(let M of v)this.edge[M]=0,this.other[M]=d[v.find(y=>y!==M)],p.push(M);let f=Array.from({length:this.N},()=>new Set);for(let v=0;v<t.Q;v++)for(let M=0;M<4;M++){let y=this.q[v*4+M],b=this.q[v*4+(M+1)%4];f[y].add(b),f[b].add(y)}for(let v=0;v<p.length;v++){let M=p[v];if(!(this.edge[M]>130))for(let y of f[M]){let b=u[M]*3,S=u[y]*3,_=this.edge[M]+Math.hypot(...[0,1,2].map(w=>t.rest[b+w]-t.rest[S+w]));_<this.edge[y]-.5&&(this.edge[y]=_,this.other[y]=this.other[M],p.push(y))}}let x=Te(...e.source),m=1200,g=v=>{let M=0,y=0;for(let b=0;b<t.Q;b++)this.parts[this.chunkOf[b]].col===v&&(M+=t.centre[b*3],y++);return M/(y||1)};for(let v of this.parts){v.center=v.min.clone().add(v.max).multiplyScalar(.5);let M=v.max.clone().sub(v.min).divideScalar(m);v.radius=M.length()*m*.5;let y=Math.max(.15,M.x*.78+M.z*.95+M.y*.42),b=v.center.clone().sub(x),S=b.length()/m,_=b.clone();_.y*=2.1,_.z*=1.45,_.normalize();let w=Te(o.range(-.24,.24),o.range(-.24,.24),o.range(-.24,.24));if(w.addScaledVector(_,-w.dot(_)),v.dir=_.clone().add(w).normalize(),v.dist=S*m,v.drift=v.dir.clone().multiplyScalar(m*n*o.range(.046,.078)/(.38+S*1.45)/y),v.axis=Te(o()-.5,o()-.5,o()-.5).normalize(),v.spin=o.range(.14,.32)/y,v.start=r?.06+v.dist/1100+o.range(0,.12):.064+S*.24+o.range(.024,.121),v.bendAxis=Te(0,o.range(-1,1),o.range(-1,1)).normalize(),v.bend=o.range(.5,1)*(o()<.5?-1:1)*Math.min(1.4,n)*.0011/Math.sqrt(s),v.wring=o.range(-1,1)*.0015*Math.min(1.5,n)/Math.sqrt(s),this.well){let C=this.flex,E=e.glide(v.center,o);v.drift.set(...E.v).multiplyScalar(C),v.axis.set(...E.w),v.spin=v.axis.length()*C,v.axis.normalize()}else if(e.hits){let C=Math.sqrt(n/(r?s:1));v.kicks=e.hits.map(E=>{let R=v.center.clone().sub(Te(...E.at)),P=R.length();if(r){let F=e.glide(v.center,o,E);return{start:E.time+.05+P/1100+o.range(0,.08),v:Te(...F.v).multiplyScalar(C),w:Te(...F.w).multiplyScalar(C),near:Math.exp(-P*P/9e4)}}let D=P/m,I=R;return I.y*=2.1,I.z*=1.45,I.normalize(),I.x=Math.abs(I.x)*Math.sign(v.center.x-x.x),{start:E.time+.03+D*.24+o.range(0,.06),v:I.multiplyScalar(m*n*o.range(.009,.015)/(.38+D*1.45)/y*Math.exp(-D*2.2)),w:v.axis.clone().multiplyScalar(v.spin*Math.exp(-D*3)*.6),near:Math.exp(-P*P/9e4)}}),v.start=Math.min(...v.kicks.map(E=>E.start))}else if(r&&e.glide){let C=Math.sqrt(n/s),E=e.glide(e.short==="Blast"?v.center:Te(g(v.col),v.center.y,v.center.z),o);v.pivot=e.short==="Blast"?v.center:Te(g(v.col),0,0),v.arm=v.center.clone().sub(v.pivot),v.drift.set(...E.v).multiplyScalar(C);let R=Math.hypot(...E.w)||1e-6;v.axis.set(...E.w).divideScalar(R),v.spin=R*C}v.pos=Te(),v.rot=new an}this.power=1,this.dent=34*Math.min(1.7,Math.sqrt(n/s)),this.history=[{t:0,tears:0,strain:0,meanStrain:0,spread:1}],this.maxSampled=0,this.damageRef=null,this._tip=null,this._cur=null,e.hulls.length>1&&this.collide()}collide(){let{s:t,def:e,parts:n}=this,s=1/60,r=new Float64Array(t.N*3),a=this.rate=30;Hs(e,t,1,r);let o=Math.sqrt(this.energy),l=e.hulls.map((f,x)=>{let m=n.filter(y=>y.hull===x),g=t.hulls[x],v=[0,0,0].map((y,b)=>Te(r[(g.firstNode+0)*3],r[g.firstNode*3+1],r[g.firstNode*3+2]).getComponent(b)),M=new an().setFromAxisAngle(Te(0,1,0),f.yaw??0).multiply(new an().setFromAxisAngle(Te(0,0,1),f.pitch??0));return{own:m,at:Te(...f.at),v:Te(...f.v).multiplyScalar(o),rot:M}}),c=n.map(f=>f.nodes.filter((x,m)=>m%(t.N>3e3?4:2)===0).map(x=>Te(...[0,1,2].map(m=>t.rest[this.origin[x]*3+m])).sub(f.center)));for(let f of l)for(let x of f.own)x.body=f,x.p=x.center.clone().applyQuaternion(f.rot).add(f.at),x.o=f.rot.clone(),x.v=f.v.clone(),x.w=Te(),x.I=.4*x.mass*x.radius*x.radius;this.frames=[];let u=!1,d=34,h=Te(),p=Te();for(let f=0;f<=this.end*60;f++){if(f%2===0){let M=new Float32Array(n.length*7);n.forEach((y,b)=>M.set([y.p.x,y.p.y,y.p.z,y.o.x,y.o.y,y.o.z,y.o.w],b*7)),this.frames.push(M)}let x=new Map,m=M=>(Math.floor(M.x/d)+500)*1e6+(Math.floor(M.y/d)+500)*1e3+Math.floor(M.z/d)+500,g=c.map((M,y)=>M.map(b=>b.clone().applyQuaternion(n[y].o).add(n[y].p)));n.forEach((M,y)=>{if(M.hull===1)for(let b of g[y]){let S=m(b);x.has(S)||x.set(S,[]),x.get(S).push([y,b])}});let v=new Map;if(n.forEach((M,y)=>{if(M.hull===0)for(let b of g[y])for(let S=-1;S<2;S++)for(let _=-1;_<2;_++)for(let w=-1;w<2;w++){let C=x.get(m(h.set(b.x+S*d,b.y+_*d,b.z+w*d)));if(C)for(let[E,R]of C){let P=R.distanceTo(b);if(P<d){let D=v.get(y*99+E)??{i:y,j:E,n:Te(),p:Te(),k:0,deep:0};D.n.add(p.subVectors(R,b).divideScalar(P+.01)),D.p.add(b),D.k++,D.deep=Math.max(D.deep,d-P),v.set(y*99+E,D)}}}}),v.size&&!u){u=!0,this.contact=f*s;let M=[...v.values()][0],y=M.p.clone().divideScalar(M.k);this.hitAt=y.toArray();for(let b of n){let S=b.p.clone().sub(y),_=S.length();if(b.start=this.contact+_/2600,_<520){let w=this.bent?.2:1;b.v.addScaledVector(S.normalize(),26*w*o*(1-_/520)*(1+this.r())),b.w.copy(b.axis).multiplyScalar(.22*w*(1-_/520))}}}for(let M of v.values()){let y=n[M.i],b=n[M.j],S=M.n.normalize(),_=M.p.divideScalar(M.k),w=_.clone().sub(y.p),C=_.clone().sub(b.p),E=b.v.clone().add(p.crossVectors(b.w,C)).sub(y.v).sub(h.crossVectors(y.w,w)),R=E.dot(S),P=w.clone().cross(S),D=C.clone().cross(S),I=1/y.mass+1/b.mass+P.lengthSq()/y.I+D.lengthSq()/b.I,F=Math.min(M.deep,2.5)*.25/(1/y.mass+1/b.mass);if(y.p.addScaledVector(S,-F/y.mass),b.p.addScaledVector(S,F/b.mass),R<0){let z=-(this.bent?1:1.42)*R/I;y.v.addScaledVector(S,-z/y.mass),b.v.addScaledVector(S,z/b.mass),y.w.addScaledVector(P,-z/y.I),b.w.addScaledVector(D,z/b.I)}if(this.bent){let z=p.copy(y.v).multiplyScalar(y.mass).addScaledVector(b.v,b.mass).divideScalar(y.mass+b.mass);y.v.lerp(z,.05),b.v.lerp(z,.05),y.w.multiplyScalar(.985),b.w.multiplyScalar(.985)}}for(let M of n){M.p.addScaledVector(M.v,s);let y=M.w.length();y>1e-6&&M.o.premultiply(new an().setFromAxisAngle(p.copy(M.w).divideScalar(y),y*s))}}}move(t){let{parts:e,frames:n,bent:s}=this;if(n){let a=re(t*this.rate,0,n.length-1.001),o=Math.floor(a),l=a-o,c=n[o],u=n[o+1],d=new an;e.forEach((h,p)=>{let f=p*7;h.pos.set(...[0,1,2].map(x=>c[f+x]+(u[f+x]-c[f+x])*l)),h.rot.set(c[f+3],c[f+4],c[f+5],c[f+6]).slerp(d.set(u[f+3],u[f+4],u[f+5],u[f+6]),l)});return}let r=Te();for(let a of e){let o=Math.max(0,t-a.start);if(this.well){let l=ge(o,0,1.35)+.052*Math.max(0,o-1.35);a.rot.setFromAxisAngle(a.axis,a.spin*l),a.pos.copy(a.center).addScaledVector(a.drift,l)}else if(a.kicks){a.pos.copy(a.center),r.set(0,0,0);for(let c of a.kicks){let u=t-c.start;if(u<=0)continue;let d=1-Math.exp(-u*15),h=u-.7*(1-Math.exp(-u/.7));a.pos.addScaledVector(c.v,s?h:d*1.02+u*.36),r.addScaledVector(c.w,s?h:d*.65+u*.85)}let l=r.length();a.rot.setFromAxisAngle(r.divideScalar(l||1),l)}else if(s){let l=o-.9*(1-Math.exp(-o/.9));a.rot.setFromAxisAngle(a.axis,a.spin*l),a.pos.copy(a.arm).applyQuaternion(a.rot).add(a.pivot).addScaledVector(a.drift,l)}else{let l=1-Math.exp(-o*15);a.pos.copy(a.center).addScaledVector(a.drift,l*1.02+o*.36),a.rot.setFromAxisAngle(a.axis,a.spin*(l*.65+o*.85))}}}evalPose(t){this.move(t);let{s:e,x:n,parts:s,home:r,origin:a,N:o,bent:l,edge:c,other:u,heat:d}=this,h=e.rest,p=this.def.source,f=s.map(x=>{let{x:m,y:g,z:v,w:M}=x.rot;return[1-2*(g*g+v*v),2*(m*g-v*M),2*(m*v+g*M),2*(m*g+v*M),1-2*(m*m+v*v),2*(g*v-m*M),2*(m*v-g*M),2*(g*v+m*M),1-2*(m*m+g*g),x.pos.x,x.pos.y,x.pos.z]});for(let x=0;x<o;x++){let m=s[r[x]],g=m.center,v=a[x]*3,M=f[r[x]],y=x*3,b=h[v]-g.x,S=h[v+1]-g.y,_=h[v+2]-g.z,w=t-m.start;if(d[x]=c[x]<2&&w>0?Math.exp(-w/2.6)*(this.def.short==="Blast"?.95:.5):0,m.kicks&&c[x]<2){let P=0;for(let D of m.kicks)t>D.start&&(P=Math.max(P,D.near*Math.exp((D.start-t)/2.6)));d[x]=P*.8}if(this.well&&(d[x]*=Math.exp(-m.dist*m.dist/6e4)),l){let P=this.shape(h,v,m,t,c[x],b,S,_,p);b=P[0],S=P[1],_=P[2]}let C=M[0]*b+M[1]*S+M[2]*_+M[9],E=M[3]*b+M[4]*S+M[5]*_+M[10],R=M[6]*b+M[7]*S+M[8]*_+M[11];if(l&&c[x]<120&&u[x]>=0){let P=u[x],D=f[P],I=s[P].center,F=b+g.x-I.x,z=S+g.y-I.y,H=_+g.z-I.z,j=D[0]*F+D[1]*z+D[2]*H+D[9],Y=D[3]*F+D[4]*z+D[5]*H+D[10],K=D[6]*F+D[7]*z+D[8]*H+D[11],U=Math.hypot(j-C,Y-E,K-R),O=.5*Math.exp(-c[x]/42)*(1-ge(U,16,52));C+=(j-C)*O,E+=(Y-E)*O,R+=(K-R)*O}n[y]=C,n[y+1]=E,n[y+2]=R}}to(t){this.t=t;let e=Math.max(0,t),n=performance.now();this.evalPose(e),this.cost=performance.now()-n,this.recordDamage(e)}recordDamage(t){if(!this.damageRef){if(t<=0){this.damageRef=qr(this.s,this.x),this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return}this.evalPose(0),this.damageRef=qr(this.s,this.x),this.evalPose(t)}if(t<=0){this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return}let e=.15;if(t>this.maxSampled&&t-this.maxSampled>.35){let s=this.maxSampled;for(;;){let a=s<(this.def.hits?.at(-1).time??0)+3||this.contact!=null&&Math.abs(s-this.contact)<2?this.bent?.2:.15:this.bent?.45:.35;if(s+=a,s>=t-.05)break;this.evalPose(s),this.history.push({t:s,...Ys(this.s,this.x,this.q,this.damageRef,0,!this.bent,this.well,s)})}this.evalPose(t)}let n={t,...Ys(this.s,this.x,this.q,this.damageRef,0,!this.bent,this.well,t)};this._cur=n,t>this.maxSampled&&(t>=this.maxSampled+e||t>=this.end-.001||this.history.length===1?(this.history.push(n),this.maxSampled=t,this._tip=null):this._tip=n)}damageSeries(){return this._tip&&this._tip.t>this.maxSampled?[...this.history,this._tip]:this.history}damageAt(t){return t<=0?{t,tears:0,strain:0,meanStrain:0,spread:1}:this._cur&&Math.abs(t-this._cur.t)<1e-6?this._cur:wl(this.damageSeries(),t,0)}shape(t,e,n,s,r,a,o,l,c){let u=t[e]-c[0],d=t[e+1]-c[1],h=t[e+2]-c[2],p=Math.hypot(u,d,h);if(this.well){let E=.48*this.flex*ge(s,.06,1.25)*(1-ge(p/this.well.radius,.45,1.48));return[a-E*(u-.24*h),o-E*d,l-E*(h+.24*u)]}if(this.def.hits)return this.battered(t,e,n,s,r,a,o,l);let f=this.frames?re((s-(this.contact??99))*.5,0,1)*Math.exp(-n.dist/500):1,x=ge(s-(this.frames?n.start??99:p/520),0,1.9)*(this.frames?f*.8:1);if(x<=0)return[a,o,l];let m=n.bend*a*a*x*(this.frames?1.2:1),g=n.wring*a*x,v=Math.cos(g),M=Math.sin(g),y=o*v-l*M+n.bendAxis.y*m,b=o*M+l*v+n.bendAxis.z*m,S=Math.hypot(t[e+1],t[e+2])+1,_=Math.exp(-r/46)*x*(9+15*Math.sin(t[e+1]*.043+t[e+2]*.037+n.dist)),w=this.frames||this.def.short!=="Blast"?0:Math.exp(-p*p/30625)*40*x;y+=t[e+1]/S*(_+w),b+=t[e+2]/S*(_+w);let C=Math.exp(-r/34)*x*4.5;return[a+Math.sin(t[e+1]*.075+t[e]*.05)*C,y+Math.sin(t[e]*.07+t[e+2]*.05)*C,b+Math.sin(t[e]*.062+t[e+1]*.07)*C]}battered(t,e,n,s,r,a,o,l){let c=t[e],u=t[e+1],d=t[e+2],h=Math.hypot(u,d)+1,p=0,f=o,x=l,m=0;for(let{at:C,time:E}of this.def.hits){if(s<=E)break;let R=Math.hypot(c-C[0],u-C[1],d-C[2]),P=ge(s-E-R/1100,0,.9),D=Math.exp(-R*R/9e4)*P;if(P<=0)continue;let I=this.dent*(1+m)*Math.exp(-R*R/7200)*P,F=Math.hypot(C[1],C[2]);f-=C[1]/F*I,x-=C[2]/F*I,p+=D*(1+m),m+=.6*D}if(!p)return[a,o,l];let g=n.bend*a*a*p,v=n.wring*a*p,M=Math.cos(v),y=Math.sin(v),b=f*M-x*y,S=f*y+x*M,_=Math.exp(-r/46)*p*(6+12*Math.sin(u*.043+d*.037+n.dist)),w=Math.exp(-r/34)*p*4.5;return[a+Math.sin(u*.075+c*.05)*w,b+n.bendAxis.y*g+u/h*_+Math.sin(c*.07+d*.05)*w,S+n.bendAxis.z*g+d/h*_+Math.sin(c*.062+u*.07)*w]}get pose(){return this}bytes(){return this.parts.length*32}};var K_=["Outer hull","Deck","Keel web","Bulkhead","End cap"],Zf=new Ar,Q_=new ie,ss=new X,Wn=new X,$r=new X,_h=new X,Zr=new X,yh=new X,Cl=new Dn;function Sh({s:i,run:t},e,n){let s=t.well?.cut(t.t)??0;if(s&&t.well.outer[e]<s)return"Swallowed";if(!n||!(n[0]||n[1]||n[2]))return null;let{rest:r,quads:a}=i,o=l=>r[l]*n[0]+r[l+1]*n[1]+r[l+2]*n[2]-n[3];for(let l=0;l<4;l++){let c=a[e*4+l]*3,u=o(c);if(u<=0&&(!s||!t.well.contains(r[c],r[c+1],r[c+2],s)))return null;if(!s)continue;let d=a[e*4+(l+1&3)]*3,h=o(d);if(u>0==h>0)continue;let p=u/(u-h),f=x=>r[c+x]+p*(r[d+x]-r[c+x]);if(!t.well.contains(f(0),f(1),f(2),s))return null}return"Clipped"}function jf(i,t){let{s:e,skin:n}=i,s=new Uint8Array(e.bays);if(t)s.fill(1);else if(n?.bays){for(let r=0;r<e.bays;r++)if(n.bays[r])for(let a=r-1;a<=r+1;a++)a>=0&&a<e.bays&&(s[a]=1)}return s}function tp(i,t,e,n,s=[0,0,0,0],r=6,a=!1){let{s:o,run:l}=i,c=l.x,u=l.q,d=o.rest,h=o.quads,p=o.Q;Zf.setFromCamera(Q_.set(e,n),t);let f=Zf.ray,x=f.origin,m=r*r,g=s[0]*s[0]+s[1]*s[1]+s[2]*s[2]>.5,v=l.well?.cut(l.t)??0,M=jf(i,g),y=(_,w,C,E,R,P,D)=>{if(!g&&!v||(Jn.getBarycoord(ss,R,P,D,Wn),!Number.isFinite(Wn.x)))return!1;let I=h[_*4+w]*3,F=h[_*4+C]*3,z=h[_*4+E]*3,H=Wn.x*d[I]+Wn.y*d[F]+Wn.z*d[z],j=Wn.x*d[I+1]+Wn.y*d[F+1]+Wn.z*d[z+1],Y=Wn.x*d[I+2]+Wn.y*d[F+2]+Wn.z*d[z+2];return H*s[0]+j*s[1]+Y*s[2]>s[3]||v>0&&l.well.contains(H,j,Y,v)},b=null,S=1/0;l.well&&(Cl.center.fromArray(l.well.source),Cl.radius=l.well.core(l.t,s),Cl.radius>.1&&f.intersectSphere(Cl,ss)&&(S=ss.distanceToSquared(x)));for(let _=0;_<p;_++){let w=o.kind[_];if(w!==fe.shell&&w!==fe.cap&&(a||!M[o.bay[_]]))continue;let C=_*4,E=u[C]*3,R=u[C+1]*3,P=u[C+2]*3,D=u[C+3]*3;if($r.set(c[E],c[E+1],c[E+2]),_h.set(c[R],c[R+1],c[R+2]),Zr.set(c[P],c[P+1],c[P+2]),yh.set(c[D],c[D+1],c[D+2]),f.intersectTriangle($r,_h,Zr,!1,ss)){let I=ss.distanceToSquared(x);I>=m&&I<S&&!y(_,0,1,2,$r,_h,Zr)&&(S=I,b=_)}if(f.intersectTriangle($r,Zr,yh,!1,ss)){let I=ss.distanceToSquared(x);I>=m&&I<S&&!y(_,0,2,3,$r,Zr,yh)&&(S=I,b=_)}}return b}var $s=i=>!!(i?.run.sim||i?.run.bent);function bh(i,t){let{s:e,run:n}=i,s=t[0]*t[0]+t[1]*t[1]+t[2]*t[2]>.5,r=jf(i,s),a=n.well?.cut(n.t)??0;return o=>{let l=e.kind[o];if(l!==fe.shell&&l!==fe.cap&&!r[e.bay[o]])return!1;let c=e.centre[o*3],u=e.centre[o*3+1],d=e.centre[o*3+2];return!(s&&c*t[0]+u*t[1]+d*t[2]>t[3]||a>0&&n.well.contains(c,u,d,a))}}function wh(i,{cut:t=[0,0,0,0],mode:e="strain",limit:n=5,bay:s=null}={}){let{s:r,run:a}=i,o=a.sim??null,l=a.t??0;if(s===null&&(!$s(i)||l<=0))return[];let c=bh(i,t),u=d=>{let h=[];for(let p=0;p<r.Q;p++)if((s===null||r.bay[p]===s)&&c(p)){let f=d(p);f&&h.push({plate:p,...f})}return h.sort((p,f)=>f.score-p.score||p.plate-f.plate).slice(0,n)};if(e==="tears"&&o){let d=o.events,h=u(p=>{let f=bl(i,p);return f===null?null:{score:-f+(d[f].quad===p?.5:0),time:d[f].time,mode:"tears"}});if(h.length)return h}return u(d=>{let{load:h,absStrain:p}=Xs(i,d);return s!==null?{score:p,mode:"strain"}:p<5e-4?null:{score:o?h:p,mode:"strain"}})}function Jr(i,t,e=1200,n=null){if(!i||t==null||t<0||t>=i.s.Q)return null;let{s,def:r,run:a,tech:o}=i,l=a.x,c=a.q,u=a.sim??null,d=!!u,h=a.t??0,p=s.kind[t],f=K_[p]??"Plate",x=s.hulls??[{design:s.design??"ship",firstQuad:0,firstBay:0,bays:s.bays}],m=x[0];for(let Mt=x.length-1;Mt>=0;Mt--)if(t>=(x[Mt].firstQuad??0)){m=x[Mt];break}let g=x.length>1?m.design==="spine"?"Station":"Ship":null,v=s.bay[t]-(m.firstBay??0)+1,M=`${g?g+" \xB7 ":""}${f} \xB7 Bay ${v}`,y=t*4,b=c[y],S=c[y+1],_=c[y+2],w=c[y+3],C=(l[b*3]+l[S*3]+l[_*3]+l[w*3])*.25,E=(l[b*3+1]+l[S*3+1]+l[_*3+1]+l[w*3+1])*.25,R=(l[b*3+2]+l[S*3+2]+l[_*3+2]+l[w*3+2])*.25,P=e/1200,D=r.hulls[s.body[s.quads[y]]],[I,F,z]=s.centre.subarray(t*3,t*3+3);D.at&&([I,F,z]=mh(D.yaw??0,D.pitch)(I,F,z),I+=D.at[0],F+=D.at[1],z+=D.at[2]);let H=h>0?Math.hypot(C-I,E-F,R-z)*P:0,j=r.hulls.length>1&&(a.sim?.hitAt??a.hitAt),Y=a.sim?.firstHit??a.contact??1/0,K=Mt=>Math.hypot(...[0,1,2].map(It=>s.centre[t*3+It]-Mt.at[It])),O=r.hits?.reduce((Mt,It)=>K(It)<K(Mt)?It:Mt).at??(j&&h>=Y?j:r.source),et=Math.hypot(C-O[0],E-O[1],R-O[2])*P,W=a.well?"From well":r.short==="Blast"?"From blast":r.short==="Twist"?"From source":"From impact",{strain:rt,absStrain:it,stretch:q,compress:Q,tearLimit:pt,yieldLimit:dt,load:lt}=Xs(i,t),ft=lt,wt=d&&h>0&&(u.yieldAt?u.yieldAt[t]>=0&&u.yieldAt[t]<=h+1e-6:dt!==null&&it>dt),ht=0,Ft=0,kt=0,te=1/0,Dt=(Mt,It)=>Mt===It||h<=0?!1:d?qs(u,Mt,h)!==qs(u,It,h):xh(l,Mt,It)>.05;for(let Mt=0;Mt<4;Mt++){let It=y+Mt,gt=s.next[It];if(gt<0)continue;ht++;let jt=c[It],Lt=c[gt*4+s.nextA[It]],Vt=c[y+(Mt+1&3)],N=c[gt*4+s.nextB[It]],A=Dt(jt,Lt),$=Dt(Vt,N);if(!(!A&&!$)){if(d){let mt=vh(i,t,Mt);if(mt===1/0)continue;te=Math.min(te,mt)}Ft++,A&&$&&kt++}}let Zt=0;h>0&&a.heat&&(Zt=re(Math.max(a.heat[b],a.heat[S],a.heat[_],a.heat[w]),0,1));let Nt="Intact",Ht="intact",ve=null;d?(ht>0&&kt===ht?(Nt="Detached",Ht="detached",ft=1):Ft>0?(Nt="Torn",Ht="torn",ft=1):wt&&(Nt="Yielded",Ht="yielded"),ft=re(ft,0,1)):a.bent?(h>0&&Ft>0?(Nt="Section seam",Ht="bent"):it>.003&&(Nt="Bent",Ht="bent"),ve="Bent pre-cut sections \u2014 switch to Live plates or Baked for yield and fracture."):(h>0&&Ft>0&&(Nt="Section seam",Ht="intact"),ve="Rigid pre-cut blocks \u2014 switch to Live plates or Baked for strain and fracture.");let ue=te===1/0?null:u.events[te].time*P,G=Sh(i,t,n),Se=G==="Swallowed";return Se&&(Nt="Consumed",Ht="detached",ve="The whole plate has fallen into the well. Rewind to inspect it."),{index:t,id:t+1,total:s.Q,tech:o,kind:p,kindLabel:f,bodyLabel:g,bay:v,zone:M,hasSim:d,bent:!!a.bent,strain:rt,stretch:q,compress:Q,tearLimit:pt,tearRatio:ft,yieldLimit:dt,yielded:wt,tornSeams:Ft,openSeams:kt,joinedSeams:ht,heat:Zt,distance:et,distLabel:W,status:Nt,statusKey:Ht,note:ve,consumed:Se,t:h,move:H,tearTime:ue,hidden:G,section:a.chunkOf?a.chunkOf[t]+1:null}}function ep(i,t){if(!i||!t||i.index!==t.index||i.hidden||t.hidden||Math.abs(i.t-t.t)>1e-6)return null;let e=i.tearTime!==null,n=t.tearTime!==null;return{strain:t.strain-i.strain,move:t.move-i.move,heat:t.heat-i.heat,tear:e&&n?t.tearTime-i.tearTime:null,only:e===n?null:e?"A":"B"}}var Mh=4,Jf=Mh*4,Kf=`precision highp float;
uniform mat4 viewMatrix,projectionMatrix;
in vec3 position,rest;
out vec3 vRest;
void main(){
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Qf=`precision highp float;
${Hr}
uniform vec3 uColor;
uniform float uAlpha;
in vec3 vRest;
out vec4 o;
void main(){
  if(clipped(vRest))discard;
  o=vec4(uColor,uAlpha);
}`,j_=`precision highp float;
uniform mat4 viewMatrix,projectionMatrix;
uniform vec4 uAt,uScreen;
in vec3 position;
out float vEdge;
void main(){
  vEdge=position.z;
  vec4 c=projectionMatrix*viewMatrix*vec4(uAt.xyz,1.);
  float r=max(15.*uScreen.z,projectionMatrix[1][1]*uAt.w/c.w*uScreen.y*.5);
  c.xy+=position.xy*(r+position.z*2.2*uScreen.z)*2./uScreen.xy*c.w;
  gl_Position=c;
}`,ty=`precision highp float;
${Hr}
uniform vec3 uColor,uRest;
in float vEdge;
out vec4 o;
void main(){
  if(clipped(uRest))discard;
  float a=abs(vEdge);
  o=vec4(mix(uColor,vec3(0.),smoothstep(.3,.5,a)),.95*(1.-smoothstep(.6,1.,a)));
}`;function ey(i=56){let t=[];for(let n=0;n<i;n++){let[s,r]=[n,n+1].map(l=>l/i*Math.PI*2),[a,o]=[[Math.cos(s),Math.sin(s)],[Math.cos(r),Math.sin(r)]];t.push(...a,-1,...a,1,...o,1,...a,-1,...o,1,...o,-1)}let e=new Le;return e.setAttribute("position",new Pe(Float32Array.from(t),3)),e}var Rl=class{constructor(t,e){this.pos=new Float32Array(Jf*3),this.rest=new Float32Array(Jf*3);let n=this.geometry=new Le;n.setAttribute("position",new Pe(this.pos,3)),n.setAttribute("rest",new Pe(this.rest,3)),this.uColor={value:new X(.45,.94,1)},this.material=new bn({glslVersion:Un,vertexShader:Kf,fragmentShader:Qf,uniforms:{uCut:t,uWell:e,uColor:this.uColor,uAlpha:{value:1}},depthTest:!0,depthWrite:!1}),this.through=new bn({glslVersion:Un,vertexShader:Kf,fragmentShader:Qf,uniforms:{uCut:t,uWell:e,uColor:this.uColor,uAlpha:{value:.6}},depthTest:!1,depthWrite:!1,transparent:!0}),this.line=new Ps(n,this.material),this.line.frustumCulled=!1,this.scene=new vn,this.scene.add(this.line),this.ghost=new Ps(n,this.through),this.ghost.frustumCulled=!1,this.scene.add(this.ghost),this.ringAt=new me,this.ringRest=new X,this.screen=new me(1,1,1,0),this.ring=new ze(ey(),new bn({glslVersion:Un,vertexShader:j_,fragmentShader:ty,uniforms:{uCut:t,uWell:e,uColor:this.uColor,uAt:{value:this.ringAt},uRest:{value:this.ringRest},uScreen:{value:this.screen}},depthTest:!1,depthWrite:!1,transparent:!0,side:Qe})),this.ring.frustumCulled=!1,this.scene.add(this.ring),this.visible=!1}update(t,e,n,s=!1,r=null){this.ghost.visible=this.ring.visible=!!r,r&&this.screen.set(...r,0);let{s:a,run:o}=t;if(e==null||e<0||e>=a.Q){this.visible=!1;return}let l=o.x,c=o.q,u=a.rest,d=a.quads,h=e*4,p=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],f=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],x=0,m=0,g=0;for(let F=0;F<4;F++){let z=c[h+F]*3,H=d[h+F]*3;p[F][0]=l[z],p[F][1]=l[z+1],p[F][2]=l[z+2],f[F][0]=u[H],f[F][1]=u[H+1],f[F][2]=u[H+2],x+=p[F][0]*.25,m+=p[F][1]*.25,g+=p[F][2]*.25}let v=0;for(let F of p)v=Math.max(v,Math.hypot(F[0]-x,F[1]-m,F[2]-g));this.ringAt.set(x,m,g,v*1.15),this.ringRest.set(...[0,1,2].map(F=>(f[0][F]+f[1][F]+f[2][F]+f[3][F])*.25));let M=p[2][0]-p[0][0],y=p[2][1]-p[0][1],b=p[2][2]-p[0][2],S=p[3][0]-p[1][0],_=p[3][1]-p[1][1],w=p[3][2]-p[1][2],C=y*w-b*_,E=b*S-M*w,R=M*_-y*S,P=Math.hypot(C,E,R)||1;C/=P,E/=P,R/=P,(n.x-x)*C+(n.y-m)*E+(n.z-g)*R<0&&(C=-C,E=-E,R=-R);let D=a.kind[e]===fe.shell||a.kind[e]===fe.cap?2.2:1.1,I=0;for(let F=0;F<4;F++){let z=p[F],H=p[F+1&3],j=f[F],Y=f[F+1&3];for(let K=0;K<Mh;K++){let U=K/Mh,O=1-U;this.pos[I]=z[0]*O+H[0]*U+C*D,this.pos[I+1]=z[1]*O+H[1]*U+E*D,this.pos[I+2]=z[2]*O+H[2]*U+R*D,this.rest[I]=j[0]*O+Y[0]*U,this.rest[I+1]=j[1]*O+Y[1]*U,this.rest[I+2]=j[2]*O+Y[2]*U,I+=3}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.rest.needsUpdate=!0,s?this.uColor.value.set(1,1,1):this.uColor.value.set(.48,.96,1),this.visible=!0}hide(){this.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose(),this.through.dispose(),this.ring.geometry.dispose(),this.ring.material.dispose()}};function np(i,t,e){t.orbitAuto?(i.yaw+=e*2*Math.PI/30,i.turnTime+=e):!i.held&&i.angle==="quarter"&&t.playing&&t.pace==="cinematic"&&(i.idle+=e)}function ip(i,t,e,n,s){let r=new X(0,1,0).cross(e).normalize(),a=e.clone().cross(r),o=new X,l=Math.tan(n*Math.PI/360),c=l*s*.92,u=l*.8,d=0;for(let h of i)o.copy(h).sub(t),d=Math.max(d,o.dot(e)+Math.max(460,Math.abs(o.dot(r))/c,Math.abs(o.dot(a))/u));return d}var k=i=>document.getElementById(i),mn=new URLSearchParams(location.search),We={rigid:{name:"Rigid sections",short:"Rigid",line:"A dozen pieces that stay stiff"},bent:{name:"Bent sections",short:"Bent",line:"Pieces that bend before they part"},baked:{name:"Baked",short:"Baked",line:"Solved once, then played back"},live:{name:"Live plates",short:"Live",line:"Every plate stretches, buckles and tears"}},ia={steel:{strength:50,ductility:50,title:"Balanced hull steel (1.00\xD7 strength, 20% stretch)"},armour:{strength:80,ductility:45,title:"Heavy armour plate (2.30\xD7 strength, 18% stretch)"},glass:{strength:40,ductility:12,title:"Brittle shattering hull (0.76\xD7 strength, 8% stretch)"},alloy:{strength:28,ductility:82,title:"Soft ductile alloy (0.54\xD7 strength, 42% stretch)"}},Je=matchMedia("(max-width:820px),(max-height:480px)"),_p=matchMedia("(max-width:560px),(max-width:740px) and (max-height:480px)"),Ih=matchMedia("(max-width:740px) and (max-height:480px)"),Lh=matchMedia("(pointer:coarse)").matches,yp=matchMedia("(prefers-reduced-motion:reduce)"),tr=yp.matches,Ol=(i,t,e)=>t.includes(i)?i:e,Mp=Object.keys(We),Sp=Object.fromEntries(Object.entries(xe).map(([i,t])=>[i,[...t.source]])),Kr=(i,t)=>{let e=mn.get(i);return e!==null&&e!==""&&Number.isFinite(+e)?Math.round(re(+e,0,100)):t},Bl=Ol(mn.get("tech"),Mp,"live"),bp=mn.has("with"),Dh=Ol(mn.get("with"),Mp,Bl==="rigid"?"live":"rigid");bp&&Dh===Bl&&(Dh=Bl==="rigid"?"live":"rigid");var Zs=55;function ny(i){if(i===null||i==="")return{cutaway:!1,cutAxis:"side",cutDepth:Zs};let t=i.trim().toLowerCase();if(t==="0"||t==="false")return{cutaway:!1,cutAxis:"side",cutDepth:Zs};if(t==="1"||t==="true")return{cutaway:!0,cutAxis:"side",cutDepth:Zs};let e=/^(side|slice)(?:[-,:](-?\d+(?:\.\d+)?))?$/.exec(t);return e?{cutaway:!0,cutAxis:e[1],cutDepth:e[2]!==void 0?Math.round(re(+e[2],0,100)):Zs}:{cutaway:!1,cutAxis:"side",cutDepth:Zs}}var iy=ny(mn.get("cut")),Qr=i=>mn.has(i)&&!["0","false"].includes((mn.get(i)??"").trim().toLowerCase()),L={scene:Ol(mn.get("scene"),Object.keys(xe),"reactor"),tech:Bl,other:Dh,compare:bp,wipe:Qr("wipe"),cut:50,size:Kr("size",50),strength:Kr("strength",50),ductility:Kr("ductility",50),energy:Kr("energy",50),speed:Kr("speed",60),pace:mn.get("pace")==="real"?"real":"cinematic",stress:Qr("stress"),plates:Qr("plates"),...iy,loop:Qr("loop"),quality:Ol(mn.get("detail"),["low","medium","high"],"auto"),orbitAuto:Qr("orbit")&&!tr,t:-1.6,playing:!0},sp=mn.get("at");if(sp&&xe[L.scene].movable){let i=sp.split(",").map(Number);i.length===3&&i.every(Number.isFinite)&&(xe[L.scene].source=[re(i[0],-700,700),re(i[1],-200,200),re(i[2],-200,200)])}var Qs=mn.get("t"),rp=Qs!==null&&Qs!==""&&Number.isFinite(+Qs)?re(+Qs,xe[L.scene].pace[0][0],xe[L.scene].end):null,ki=mn.has("test"),$h=()=>({strength:2**((L.strength-50)/25),ductility:2**((L.ductility-50)/30),energy:2**((L.energy-50)/25)}),tn=()=>Math.round(1200*5**((L.size-50)/50)/10)*10,wp=()=>L.speed===60?1:L.speed<60?.1*10**(L.speed/60):4**((L.speed-60)/40),qt,gn="medium",Ah=new Map,ut=[],pe,Ze=0,as=1,qn={},pn=k("view");function Zh(i){k("note").hidden=!1,k("note").textContent=i}function sy(){let i=dh([uh({tier:"low"})]),t=new zs(i);t.advance(30);let e=performance.now();return t.advance(60),(performance.now()-e)/60*4}function ry(i){let t=i.hulls.length>1?{high:"medium",medium:"low",low:"low"}[gn]:gn,e=i.hulls.map(n=>n.design).join("+")+t;if(!Ah.has(e)){let n=dh(i.hulls.map(s=>uh({design:s.design,tier:t,stations:s.design==="spine"?Math.round(ks[t].stations*.8):void 0})));Ah.set(e,{s:n,geometry:hf(n,ks[t],{detail:t==="low"?.55:1}),wave:1200/ks[t].stations/(ks[t].skin>3?2:1.4)})}return Ah.get(e)}var Nh=class{constructor(t){this.tech=t;let e=this.def=xe[L.scene],{s:n,geometry:s,wave:r}=ry(e);this.s=n,this.wave=r;let a=$h();this.load=JSON.stringify(a),this.run=t==="live"?new Yr(n,e,a):t==="baked"?new Al(n,e,a):new El(n,e,{...a,bent:t==="bent"});let o=this.run.sim?this.run.sim.cap:this.run.N;this.skin=new gl(n,o),this.model=new _l(s,this.skin,n),this.story=new Tl(n,e,this.run);let l=gn==="low";this.effects=new yl(qt.u,e.hits?l?{sparks:7e3,plates:1100,puffs:4e3}:{sparks:15e3,plates:2700,puffs:13e3}:l?{sparks:2400,plates:600,puffs:900}:{}),this.run.well&&(this.horizon=new Ml(qt.u,this.run.well)),this.outline=new Rl(qt.u.uCut,qt.u.uWell),this.solids=new vn,this.solids.add(this.effects.sparks.m,this.effects.plates.m),this.gas=new vn,this.gas.add(this.effects.puffs.m),this.shown=0,this.struck=0,this.seen=-9,this.before=new Float64Array(o*3),this.rect=[0,0,1,1],this.scissor=[0,0,1,1],this.bayOpen=new Float32Array(n.bays),this.run.to(-1),this.spread();let c=Float64Array.from(n.rest);Hs(e,n,1,c),this.points=[];let u=1e9,d=-1e9,h=1e9,p=-1e9,f=1e9,x=-1e9;for(let m=0;m<n.N;m+=11){let g=c[m*3],v=c[m*3+1],M=c[m*3+2];this.points.push(new X(g,v,M)),g<u&&(u=g),g>d&&(d=g),v<h&&(h=v),v>p&&(p=v),M<f&&(f=M),M>x&&(x=M)}this.centre=new X((u+d)/2,(h+p)/2,(f+x)/2)}reset(){this.effects.clear(),this.skin.reset(),this.shown=0,this.seen=-9,this.count=0,this.met=!1,this.struck=0,this.joins=!1,this.bayOpen.fill(0)}to(t,e){let{run:n,skin:s,model:r,story:a}=this;n.to(t,e);let o=n.t,l=performance.now();if(s.pose({x:n.x,q:n.q,N:n.N,origin:n.origin,heat:n.heat,scorch:a.soot(o),well:n.well,t:o}),this.skinCost=performance.now()-l,o>this.seen&&this.spawn(o),a.lights(o,r.fires,r.power),n.p&&o>0){let c=ge(o,0,.06);for(let u=0;u<this.s.bays&&u<40;u++)r.gas[u]=re(n.p[u]/4e6,0,1)*c}else r.gas.fill(0);return r.upload(),this.effects.flush(),o}spawn(t){let{run:e,skin:n,s,effects:r,before:a,story:o}=this,l=Math.max(.001,t-this.seen),c=e.x,u=e.q,d=this.seen<-8,h=y=>d||l>.5?[0,0,0]:(y>=(this.count??0)?-1:y)<0?null:[0,1,2].map(S=>re((c[y*3+S]-a[y*3+S])/l,-300,300)),p=n.opened,f=gn==="low"?70:160,x=Math.max(1,Math.ceil(p.length/f));for(let y=0;y<p.length;y+=x){let b=p[y],S=b>>2,_=b&3,w=u[b],C=u[S*4+(_+1)%4],E=u[S*4+(_+2)%4],R=s.bay[S],P=s.kind[S],D=[0,1,2].map(W=>(c[w*3+W]+c[C*3+W])/2),I=h(E)??h(w)??[0,0,0],F=n.nodes,z=w*16,H=[0,1,2].map(W=>s.normal[S*3+W]),j=o.mid[R],Y=(s.centre[S*3+1]-j[1])*H[1]+(s.centre[S*3+2]-j[2])*H[2]<0?-1:1,K=[0,1,2].map(W=>(F[z+W*4]*H[0]+F[z+W*4+1]*H[1]+F[z+W*4+2]*H[2])*Y),U=Math.hypot(...K)||1,O=P===0||P===4;if(e.well){let W=e.well;if(t<1.6){if(r.accrete(D,t,W),O&&this.bayOpen[R]<5&&W.contains(...D,W.radius*1.45)){this.bayOpen[R]++;let rt=r.r;r.puff(D,K.map(it=>it/U*45),1.6+rt()*.45,2.4,4,26,.36,1)}continue}if(W.contains(...D,W.core(t)))continue}let et=e.p?re(e.p[R]/4e6,0,1):this.def.name==="Reactor blast"?Math.exp(-t/2):0;if(!e.p&&this.def.hits)for(let W of this.def.hits)t>=W.time&&(et=Math.max(et,.3*Math.exp((W.time-t)/1.2)*Math.exp(-(((D[0]-W.at[0])/170)**2))));O&&this.bayOpen[R]<14&&(et=Math.max(et,.42),this.bayOpen[R]++),O||(et*=.4),r.tear(D,I,K.map(W=>W/U),t,et,this.def.name==="Reactor blast"?1:.45,this.def.name==="Reactor blast"?et:0)}p.length=0;let m=o.list();for(;this.shown<m.length&&m[this.shown].time<=t;){let y=m[this.shown++];r.blast(y.at,[0,0,0],Math.max(0,y.time),y.energy*(this.shown>1&&y.energy<15e12?.5:1)),Ze=Math.max(Ze,Math.cbrt(y.energy/6e13))}let g=e.sim?.hitAt??e.hitAt,v=e.sim?.firstHit??e.contact;if(this.def.hulls.length>1&&g&&t>=v){this.met||(this.met=!0,Ze=Math.max(Ze,.5));let y=r.r,b=26*Math.exp(-(t-v)/5)*Math.min(l,.1)*(gn==="low"?.5:1);for(let S=0;S<b*8;S++){let _=this.rub(y);_&&r.spark(_,[y.range(-70,70),y.range(-90,90),y.range(-90,90)],t,y.range(1,3.5),y.range(.3,.9),y.range(.6,1))}for(let S=0;S<b*.7;S++){let _=this.rub(y);_&&r.puff(_,[y.range(-22,22),y.range(-45,45),y.range(-45,45)],t,y.range(3,6),y.range(5,12),y.range(10,24),y.range(.12,.32),y()<.5?1:2)}}let M=this.def.hits??(this.def.name==="Broken back"?[{at:this.def.source,time:0}]:[]);for(;this.struck<M.length&&t>=M[this.struck].time;){let{at:y,time:b}=M[this.struck++],S=r.r,_=y.map((E,R)=>R?E*1.04:E),w=Gs(y).map(E=>-E);Ze=Math.max(Ze,.8);let C=(E,R,P)=>{let D=S.range(E,R);return w.map((I,F)=>I*D+S.range(-P,P))};for(let E=0;E<420;E++)r.spark(_.map(R=>R+S.range(-22,22)),C(30,330,150),b,S.range(1.4,5),S.range(.4,1.3),S.range(.7,1.2));for(let E=0;E<54;E++){let R=S()**.6;r.puff(_.map(P=>P+S.range(-14,14)),C(15,260*R,26+80*R),b+S()*.35,S.range(.8,3.4),S.range(4,11),S.range(12,46),S.range(.18,.55),E%3===0?0:E%3)}for(let E=0;E<46;E++)r.plate(_.map(R=>R+S.range(-34,34)),C(20,150,70),b+S()*.3,S.range(1.5,7),.25)}for(let y=0;y<e.N*3;y++)a[y]=c[y];this.count=e.N,this.seen=t}drift(){let{run:t,s:e}=this,n=t.x,s=[0,0,0],r=0;for(let a=0;a<e.N;a+=5){r++;for(let o=0;o<3;o++)s[o]+=n[a*3+o]}for(let a=0;a<3;a++)s[a]/=r;return this.home??=s,s.map((a,o)=>a-this.home[o])}frame(t,e="quarter"){let n=Wp(e,this.def),[,,s,r]=this.rect,a=e+"|"+s+"x"+r;if(this.fitted===a)return;this.fitted=a;let o=Math.tan(t.fov*Math.PI/360),l=s/r,c=new X(Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),Math.cos(n.yaw)*Math.cos(n.pitch)),u=new X(0,1,0).cross(c).normalize(),d=c.clone().cross(u),h=n.target?new X(...n.target):this.centre.clone(),p=h.clone(),f=new X,x=e==="quarter"?this.def.camera.fill??(this.def.hulls.length>1?1.06:.9):.9,m=.72,g=0;if(e!=="quarter")for(let y of this.points)g=Math.max(g,f.copy(y).sub(h).dot(c));let v=e!=="quarter"?g+460:0,M=Math.max(900,v);for(let y=0;y<14;y++){let b=9,S=-9,_=9,w=-9;for(let C of this.points){f.copy(C).sub(p);let E=Math.max(50,M-f.dot(c)),R=f.dot(u)/E/o/l,P=f.dot(d)/E/o;b=Math.min(b,R),S=Math.max(S,R),_=Math.min(_,P),w=Math.max(w,P)}p.addScaledVector(u,(b+S)/2*o*l*M).addScaledVector(d,(_+w)/2*o*M),M=Math.max(v,M*(1+(Math.max((S-b)/2/x,(w-_)/2/m)-1)*.8))}this.base={scale:M/n.dist,shift:p.sub(h)}}spread(){let{run:t,s:e}=this,n=t.x,s=this.drift(),r=0;for(let a=0;a<e.N;a+=5)for(let o=0;o<3;o++)r+=(n[a*3+o]-s[o]-this.home[o])**2;return r=Math.sqrt(r),this.wide??=r,r/this.wide}rub(t){let e=this.run.sim?.pairs;if(!e?.length)return this.run.hitAt?this.run.hitAt.map(r=>r+t.range(-40,40)):null;let n=e[Math.floor(t()*e.length/2)*2]*3,s=this.run.x;return[s[n],s[n+1],s[n+2]]}dispose(){this.model.dispose(),this.outline.dispose(),this.horizon?.dispose();for(let t of this.effects.layers)t.m.geometry.dispose(),t.m.material.dispose()}};function Jh(i=[]){ut.forEach(t=>i.includes(t)||t.dispose()),ut=[L.tech,...L.compare?[L.other]:[]].map(t=>i.find(e=>e.tech===t)??new Nh(t)),Xt&&(!ut[0]||ut[0].s!==Xt.s||Xt.plate>=ut[0].s.Q)&&vi(!1),qt.u.uWave.value=ut[0].wave,gi(),qt.lost||(k("note").hidden=!0)}function ap(){L.t=Qt??=L.t,fn=!0;let i=[L.tech,...L.compare?[L.other]:[]],t=JSON.stringify($h());Xt&&L.compare&&Xt.tech===ut[1]?.tech&&!i.includes(Xt.tech)&&(Xt.tech=L.other),Jh(ut.filter(e=>i.includes(e.tech)&&e.load===t)),Fe()}function Ap(i=L.scene){let t=xe[i],e=Sp[i];return!!(t.movable&&t.source.some((n,s)=>Math.abs(n-e[s])>.05))}function Tp(){return L.size!==50||L.strength!==50||L.ductility!==50||L.energy!==50||Ap()}var ay=()=>Object.keys(ia).find(i=>ia[i].strength===L.strength&&ia[i].ductility===L.ductility)??null;function Ep(i){let t=ia[i];!t||[L.tech,...L.compare?[L.other]:[]].every(n=>n==="rigid")||L.strength===t.strength&&L.ductility===t.ductility||(clearTimeout(oa),L.strength=t.strength,L.ductility=t.ductility,dn(),Xn(!0))}function Cp(){Tp()&&(clearTimeout(oa),L.size=L.strength=L.ductility=L.energy=50,xe[L.scene].source=[...Sp[L.scene]],dn(),Xn(!0))}function kl(i=!1){let t=new URL(location.href),e=new URLSearchParams,n=xe[L.scene];if(L.scene!=="reactor"&&e.set("scene",L.scene),(L.tech!=="live"||L.compare)&&e.set("tech",L.tech),L.compare&&e.set("with",L.other),L.compare&&L.wipe&&e.set("wipe","1"),L.size!==50&&e.set("size",String(L.size)),L.strength!==50&&e.set("strength",String(L.strength)),L.ductility!==50&&e.set("ductility",String(L.ductility)),L.energy!==50&&e.set("energy",String(L.energy)),L.speed!==60&&e.set("speed",String(L.speed)),L.pace!=="cinematic"&&e.set("pace",L.pace),L.stress&&e.set("stress","1"),L.plates&&e.set("plates","1"),L.cutaway&&e.set("cut",L.cutDepth===Zs?L.cutAxis:`${L.cutAxis}-${L.cutDepth}`),L.loop&&e.set("loop","1"),L.orbitAuto&&e.set("orbit","1"),L.quality!=="auto"&&e.set("detail",L.quality),Ap()&&e.set("at",n.source.map(r=>+r.toFixed(1)).join(",")),i){let r=re(Qt??L.t,n.pace[0][0],n.end);e.set("t",String(+r.toFixed(3)))}let s=e.toString();return t.search=s?"?"+s:"",t.hash="",t.href}var Fh=0,Rp=0,Uh="",aa=!1,op=0,lp=0,cp=0,hp=0;function zl(i){if(!(ki||aa||i===Uh)){clearTimeout(Fh),Uh=i,Rp=performance.now();try{history.replaceState(null,"",i)}catch{}}}function Xn(i=!1){if(ki||aa)return;let t=kl(!L.playing);if(t===Uh)return;clearTimeout(Fh);let e=i?0:Math.max(0,150-(performance.now()-Rp));e?Fh=setTimeout(()=>zl(kl(!L.playing)),e):zl(t)}function Oh(){return _p.matches?"Link":"Copy link"}async function oy(){let i=kl(!0);L.playing||zl(i);let t=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(i),t=!0)}catch{}if(!t){let s=document.activeElement;try{let r=document.createElement("textarea");r.value=i,r.setAttribute("readonly",""),r.style.cssText="position:fixed;top:-9999px;opacity:0",document.body.append(r),r.select(),t=document.execCommand("copy"),r.remove()}catch{}s?.focus?.({preventScroll:!0})}t||zl(i),clearTimeout(op);let e=k("share"),n=t?"Link copied":"Link updated in address bar";e.textContent=t?"Copied":"Use URL",e.setAttribute("aria-label",n),e.classList.add("copied"),k("announced").textContent=n,op=setTimeout(()=>{e.textContent=Oh(),e.setAttribute("aria-label","Copy link"),e.classList.remove("copied"),k("announced").textContent=""},1800)}function dn(i=null,t=1){clearTimeout(oa);let e=xe[L.scene];if(js){gn=js,js=null;for(let n in qn)delete qn[n]}Ze=0,ii=t,typeof i!="number"?(Qt=null,fn=!1,L.t=e.pace[0][0],L.playing=!0):(Qt=i,fn=!0,L.t=i,L.playing=!1,k("time").value=Math.round((i-e.pace[0][0])/(e.end-e.pace[0][0])*1e3)),Jh(),Fe()}function ly(){let i=xe[L.scene];Ze=0,ii=1,Qt=null,fn=!1,!pe.held&&pe.angle==="quarter"&&(pe.idle=0),L.t=i.pace[0][0],L.playing=!0;for(let t of ut)t.reset();Hl(L.t)}function Pp(i){return typeof i=="boolean"&&i!==L.loop&&(L.loop=i,Fe(!1),Xn(!0)),L.loop}var oa=0;function cy(){clearTimeout(oa),oa=setTimeout(()=>dn(),180)}var la=()=>ut.length>1&&L.wipe;function Kh(i=!1){let t=innerWidth,e=innerHeight,n=qt.dpr,s=document.body.classList.contains("plain"),r=Je.matches||s?0:296,a=!i&&Je.matches&&!s&&document.body.classList.contains("open"),o=document.querySelector("footer").offsetHeight,l=a&&e>t?k("panel").offsetHeight:0,c=s?0:o+l,u=Math.min(pn.width,Math.max(1,Math.round((t-r)*n))),d=Math.round(c*n),h=Math.max(1,pn.height-d),p=la(),f=!p&&ut.length>1&&Je.matches&&e>t,x,m;if(ut.length<2)x=[[0,d,u,h]],m=x;else if(p){let g=re(Math.round(u*L.cut/100),0,u);x=[[0,d,u,h],[0,d,u,h]],m=[[0,d,g,h],[g,d,u-g,h]]}else f?(x=[[0,d+(h>>1),u,h-(h>>1)],[0,d,u,h>>1]],m=x):(x=[[0,d,u>>1,h],[u>>1,d,u-(u>>1),h]],m=x);return{x:0,y:d,W:u,H:h,wipe:p,stacked:f,rects:x,scissors:m,open:a,foot:o}}function Ip(){let i=document.querySelector("header").getBoundingClientRect();i.height>0&&document.documentElement.style.setProperty("--split-top",Math.max(16,Math.round(i.bottom+10))+"px")}function Lp(){let i=L.compare&&L.wipe,t=L.cut,e=Math.round(t);k("split").classList.toggle("wipe",i),k("split").style.setProperty("--cut",t+"%");let n=k("curtain");n.hidden=!i,n.setAttribute("aria-valuenow",String(e)),n.setAttribute("aria-valuetext",e+"%"),k("nameA").classList.toggle("dim",i&&t<=1),k("nameB").classList.toggle("dim",i&&t>=99)}function Bi(i){let t=re(Math.round(i*10)/10,0,100);if(t===L.cut)return;L.cut=t,Lp();let e=Kh(!1);ut.forEach((n,s)=>n.scissor=e.scissors[s]),Xt&&(Xt.placed=!1),Pn()}function Dp(i){let t=i==="curtain";t!==L.wipe&&(L.wipe=t,gi(),Fe())}function Np(){!L.compare||ut.length!==2||([L.tech,L.other]=[L.other,L.tech],ut=[ut[1],ut[0]],gi(),Fe(!1),Xn(!0),su(),k("announced").textContent=`Technique A is now ${We[L.tech].name}. Technique B is now ${We[L.other].name}.`)}function gi(){let i=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,gn==="low"?1.6:gn==="medium"?1.5:2);i*t*n*n>34e5&&(n=Math.sqrt(34e5/(i*t))),n*=Vh,ki&&mn.has("dpr")&&(n=+mn.get("dpr")),(qt.w!==i||qt.h!==t||qt.dpr!==n)&&qt.size(i,t,n);let s=Kh(!1);s.open&&t>480?document.documentElement.style.setProperty("--note-y",Math.round((t-s.foot-k("panel").offsetHeight)/2)+"px"):document.documentElement.style.removeProperty("--note-y"),ut.forEach((r,a)=>{r.rect=s.rects[a],r.scissor=s.scissors[a]}),Ip(),Xt&&(Xt.placed=!1),ha(),Pn()}function hy(){let i=L.t*tn()/1200,t=Math.abs(i)<5e-4?0:i;return`deform-${L.scene}-${L.tech}${ut.length>1?"-vs-"+L.other:""}-${t<0?"m":""}${Math.abs(t).toFixed(ii)}s.png`}var Fp=()=>ut.length>0&&!qt?.lost&&!Yn()&&ut.every(i=>i.seen>=-8&&Math.abs(i.run.t-L.t)<.001);function Up(){let i=k("savePng"),t=Fp();t?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=t?L.compare?L.wipe?"Save curtain comparison as PNG":"Save side-by-side comparison as PNG":"Save current view as PNG":"Waiting for all views to reach the same moment"}var Op=()=>ut.length>0&&!Yn();function uy(){let i=k("exportCsv"),t=Op();t?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=t?ut.length>1?"Export A/B damage curves as CSV":"Export damage curve as CSV":"Waiting for bake to finish"}function dy(){return`deform-${L.scene}-${L.tech}${ut.length>1?"-vs-"+L.other:""}.csv`}function Bp(){return Xf(ut.map(i=>({tech:i.tech,hasSim:!!i.run.sim,series:i.run.damageSeries(),at:t=>i.run.damageAt(t)})),tn()/1200)}function kp(){if(!Op())return;let i=Bp(),t=dy(),e=new Blob([i],{type:"text/csv;charset=utf-8"}),n=URL.createObjectURL(e),s=document.createElement("a");s.href=n,s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4),clearTimeout(cp);let r=k("exportCsv");r.textContent="Saved",r.setAttribute("aria-label","CSV saved"),r.classList.add("saved"),k("announced").textContent="CSV saved",cp=setTimeout(()=>{r.textContent="Export CSV",r.setAttribute("aria-label","Export CSV"),r.classList.remove("saved"),k("announced").textContent=""},1800)}function zp(){let i=ut[0],t=i.run,e=pe.target,n=i.drift();i.frame(qt.camera,pe.preset);let s=pe.raw?n:[i.base.shift.x+n[0],i.base.shift.y+n[1],i.base.shift.z+n[2]],r=300;for(let a=0;a<t.N;a+=7){let o=Math.hypot(t.x[a*3]-e.x-s[0],t.x[a*3+1]-e.y-s[1],t.x[a*3+2]-e.z-s[2]);o>r&&(r=o)}return Math.min(r+40,1500)}function $n(){return L.cutaway?L.cutAxis==="slice"?[1,0,0,mi(560,-560,L.cutDepth/100)]:[0,0,1,mi(130,-120,L.cutDepth/100)]:[0,0,0,0]}function Vp(){let[i,t,e,n]=$n();qt.u.uCut.value.set(i,t,e,n)}function Bh(i=0,t=!1){let e=pe.target,n=zp();qt.u.uStressView.value=L.stress?1:0,qt.u.uPlateGrid.value=L.plates?1:0,Vp(),qt.u.uDetail.value=re(tn()/1200,.35,5),qt.u.uStreak.value=.05,ua(i,i===0);for(let s of ut){qt.u.uTime.value=s.run.t,da(L.t,s),Yp(s,t);let[,,r,a]=s.scissor??s.rect;r>0&&a>0&&qt.render(s,{focus:e.clone().add(new X(...s.off)),radius:n,exposure:as})}}function Gp(){if(!Fp())return;let i=Kh(!0),t=ut.map(h=>h.rect),e=ut.map(h=>h.scissor),n=t.some((h,p)=>h.some((f,x)=>f!==i.rects[p][x]))||e.some((h,p)=>!h||h.some((f,x)=>f!==i.scissors[p][x]));n&&ut.forEach((h,p)=>{h.rect=i.rects[p],h.scissor=i.scissors[p]});let s=ut.length>1&&tu()>=0;Bh(0,s);let r=Math.max(0,pn.height-(i.y+i.H)),a=Math.min(i.W,pn.width-i.x),o=Math.min(i.H,pn.height-r),l=document.createElement("canvas");l.width=a,l.height=o;let c=l.getContext("2d");if(c.drawImage(pn,i.x,r,a,o,0,0,a,o),n&&(qt.clear(),ut.forEach((h,p)=>{h.rect=t[p],h.scissor=e[p]})),(n||s)&&Bh(),ut.length>1){let h=qt.dpr,p=Math.max(1,Math.round(h)),f=We[ut[0].tech].name,x=We[ut[1].tech].name;c.save();let m=()=>{c.font=`600 ${Math.round(14*h)}px "Inter",system-ui,-apple-system,"Segoe UI",sans-serif`,c.fillStyle="#e9e6df",c.shadowColor="#000",c.shadowBlur=8*h,c.shadowOffsetY=1*h};if(i.wipe){let g=i.scissors[0][2];g>0&&g<a&&(c.fillStyle="rgba(255,255,255,0.45)",c.fillRect(g-Math.floor(p/2),0,p,o)),m(),c.textBaseline="top",g>0&&(c.textAlign="left",c.fillText(f,16*h,16*h)),g<a&&(c.textAlign="right",c.fillText(x,a-16*h,16*h))}else if(i.stacked){let g=o-i.rects[1][3];c.fillStyle="rgba(255,255,255,0.25)",c.fillRect(0,g-Math.floor(p/2),a,p),m(),c.textAlign="left",c.textBaseline="bottom",c.fillText(f,16*h,g-10*h),c.textBaseline="top",c.fillText(x,16*h,g+10*h)}else{let g=i.rects[1][0];c.fillStyle="rgba(255,255,255,0.25)",c.fillRect(g-Math.floor(p/2),0,p,o),m(),c.textBaseline="bottom",c.textAlign="right",c.fillText(f,g-14*h,o-16*h),c.textAlign="left",c.fillText(x,g+14*h,o-16*h)}c.restore()}let u=hy(),d=h=>{let p=document.createElement("a");p.href=h,p.download=u,document.body.append(p),p.click(),p.remove(),h.startsWith("blob:")&&setTimeout(()=>URL.revokeObjectURL(h),3e4),clearTimeout(lp);let f=k("savePng");f.textContent="Saved",f.setAttribute("aria-label","PNG saved"),f.classList.add("saved"),k("announced").textContent="PNG saved",lp=setTimeout(()=>{f.textContent="Save PNG",f.setAttribute("aria-label","Save PNG"),f.classList.remove("saved"),k("announced").textContent=""},1800)};l.toBlob?l.toBlob(h=>d(h?URL.createObjectURL(h):l.toDataURL("image/png")),"image/png"):d(l.toDataURL("image/png"))}function fy(i){let t=1200/tn();return L.pace==="real"?t:t*Hp(i)}function Hp(i){let t=xe[L.scene].pace,e=1;for(;e<t.length-1&&i>t[e][0];)e++;let[n,s]=[t[e-1],t[e]];return mi(n[1],s[1],ge(i,n[0],s[0]))}var py=["quarter","side","top","bow"];function Wp(i,t){return i==="side"?{yaw:0,pitch:0,dist:t.camera.dist,target:null}:i==="top"?{yaw:0,pitch:1.48,dist:t.camera.dist,target:null}:i==="bow"?t.hulls.length>1?{yaw:1.12,pitch:.48,dist:t.camera.dist,target:null}:{yaw:Math.PI/2,pitch:.16,dist:t.camera.dist,target:null}:t.camera}function qp(){document.querySelectorAll("#angles button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.angle===pe?.angle)))}function Qh(){Xt&&(Xt.placed=!1),pe?.angle&&(pe.angle=null,qp())}function ls(i){return typeof i=="boolean"&&i!==L.orbitAuto&&(L.orbitAuto=k("orbit").checked=i,i&&(pe.turnFrom=pe.turnScale,pe.turnTime=0,Qh(),Pn()),Xn(!0)),L.orbitAuto}function jh(i="quarter"){Xt&&(Xt.placed=!1),pe&&ls(!1);let t=py.includes(i)?i:"quarter",e=xe[L.scene],n=Wp(t,e),s=n.target?new X(...n.target):ut[0]?.centre.clone()??new X(...e.camera.target);pe=Object.assign(r=>ls(r),{yaw:n.yaw,pitch:n.pitch,dist:n.dist,target:s,held:!1,push:0,idle:0,turnTime:0,turnFrom:1,turnScale:1,manualFraming:!1,preset:t,angle:L.orbitAuto?null:t}),qp(),Pn()}function Vl(){jh("quarter")}function zi(i=!1){document.body.classList.contains("open")&&(document.body.classList.remove("open"),k("more").setAttribute("aria-expanded","false"),i&&Je.matches&&!document.body.classList.contains("plain")?k("more").focus({preventScroll:!0}):Je.matches&&k("panel").contains(document.activeElement)&&document.activeElement.blur(),gi())}var xi=new Map,je=null,ca=!1,Rn=0;pn.addEventListener("pointerdown",i=>{ls(!1);let t=Je.matches&&document.body.classList.contains("open");t&&zi(),pn.setPointerCapture(i.pointerId),xi.set(i.pointerId,[i.clientX,i.clientY,i.button]),pe.held=!0,xi.size>1?(ca=!0,je=null,clearTimeout(Rn),Rn=0):i.button===0&&!t&&!document.body.classList.contains("plain")?(ca=!1,je={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}):je=null});pn.addEventListener("pointercancel",i=>{xi.delete(i.pointerId),je&&i.pointerId===je.id&&(je=null),xi.size||(ca=!1)});pn.addEventListener("pointermove",i=>{let t=xi.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(!(!e&&!n)){if(je&&i.pointerId===je.id&&Math.hypot(i.clientX-je.x,i.clientY-je.y)>6&&(je.moved=!0,clearTimeout(Rn),Rn=0),xi.size===2){let[s]=[...xi].filter(([o])=>o!==i.pointerId).map(([,o])=>o),r=Math.hypot(t[0]-s[0],t[1]-s[1]),a=Math.hypot(i.clientX-s[0],i.clientY-s[1]);pe.dist=re(pe.dist*r/Math.max(a,1),130,9e3),up(e/2,n/2)}else t[2]===2||i.shiftKey?up(e,n):(pe.yaw-=e*.005,pe.pitch=re(pe.pitch+n*.005,-1.5,1.5));t[0]=i.clientX,t[1]=i.clientY,Qh(),Pn()}});function up(i,t){pe.manualFraming=!0;let e=pe.dist/innerHeight*.7;pe.target.addScaledVector(qt.u.uRight.value,-i*e).addScaledVector(qt.u.uUp.value,t*e)}function Xp(i){i.preventDefault(),ls(!1),pe.held=!0,pe.manualFraming=!0,pe.dist=re(pe.dist*Math.exp(i.deltaY*.001),130,9e3),Qh(),Pn()}pn.addEventListener("contextmenu",i=>i.preventDefault());pn.addEventListener("wheel",Xp,{passive:!1});var Th=0,Eh=[0,0];pn.addEventListener("pointerup",i=>{xi.delete(i.pointerId);let t=je&&i.pointerId===je.id&&!je.moved&&!ca;if(je&&i.pointerId===je.id&&(je=null),xi.size||(ca=!1),!t)return;let e=performance.now(),n=Math.hypot(i.clientX-Eh[0],i.clientY-Eh[1])<24;if(e-Th<360&&n)clearTimeout(Rn),Rn=0,Th=0,xe[L.scene].movable?My(i.clientX,i.clientY):kh(i.clientX,i.clientY);else if(Th=e,Eh=[i.clientX,i.clientY],xe[L.scene].movable){clearTimeout(Rn);let s=nu(i.clientX,i.clientY);Rn=setTimeout(()=>{Rn=0,ql(s)},250)}else kh(i.clientX,i.clientY)});var Xt=null,os="";function Gl(){if(!Xt||!ut.length)return null;let i=ut.find(t=>t.tech===Xt.tech);return i||(i=ut[0],Xt.tech=i.tech),i}function tu(){return!Xt||document.body.classList.contains("plain")||!ut[0]||ut[0].s!==Xt.s||Xt.plate>=ut[0].s.Q?-1:Xt.plate}function Yp(i,t=!1){let e=t?-1:tu(),n=e>=0&&i.seen>=-8&&!Sh(i,e,$n());qt.u.uPick.value=n?e:-1,n?i.outline.update(i,e,qt.camera.position,L.stress,eu()?[i.rect[2],i.rect[3],qt.dpr]:null):i.outline.hide()}var eu=()=>ut.length>1||Xt?.peak||Xt?.byBay;function vi(i=!0){if(clearTimeout(Rn),Rn=0,!!Xt){Xt=null,os="",k("inspector").hidden=!0,k("inspector").classList.remove("top","left");for(let t of ut)t.outline.hide();i&&Pn()}}function dp(){let i=k("inspector").contains(document.activeElement),t=Xt?.peak,e;i&&Xt?.byBay&&(e=k("bayStats").querySelector(`tr[data-bay="${Xt.s.bay[Xt.plate]}"]`)?.querySelector(`td[data-tech="${Xt.tech}"] .bayPick`),e?.offsetWidth||(e=k("bayDetails").querySelector("summary"))),vi(!0),k("announced").textContent="Plate inspector closed",i&&(Je.matches?k("more"):t?k("inspectPeak"):e)?.focus({preventScroll:!e})}function my(i,t=null){if(clearTimeout(Rn),Rn=0,i===null||i===!1)return vi(!0),null;let e=(t&&ut.find(n=>n.tech===t))??ut[0];return!e||!Number.isInteger(i)||i<0||i>=e.s.Q?null:(Xt={plate:i,tech:e.tech,s:e.s},os="",ha(!0),Pn(),Jr(e,i,tn(),$n()))}function jr(i,t=1){let e=Math.abs(i).toFixed(t);return(+e==0?"":i>0?"+":"\u2212")+e}function gy(i,t){let e=(t.run.ready??1)<1?"Baking\u2026":t.seen<-8||t.joins&&Math.abs(t.run.t-L.t)>1e-6?"Syncing\u2026":null;return{...i,hidden:e||i.hidden,strain:Math.round(i.strain*1e3)/1e3,heat:Math.round(i.heat*100)/100,move:Math.round(i.move*10)/10,tearTime:i.tearTime===null?null:Math.round(i.tearTime*100)/100}}function xy(i){let t=i.map((a,o)=>gy(a,ut[o])),e=ep(...t),n=t.map(a=>{if(a.hidden)return["\u2013",a.hidden,"\u2013","\u2013"];let o=a.tearTime===null?a.status:`Torn at ${a.tearTime.toFixed(2)}s`;return[jr(100*a.strain)+"%",o,a.move.toFixed(1),Math.round(100*a.heat)+"%"]}),s=e?[jr(e.strain*100)+" pp",e.only?e.only+" only":e.tear===null?"\u2013":jr(e.tear,2)+" s",jr(e.move),jr(e.heat*100,0)+" pp"]:["\u2013","\u2013","\u2013","\u2013"],r=k("insCompare");for(let[a,o]of i.entries()){let l=k(a?"insB":"insA"),c=We[o.tech];l.textContent!==c.short&&(l.textContent=c.short,l.title=c.name)}[...n,s].forEach((a,o)=>a.forEach((l,c)=>{let u=r.tBodies[0].rows[c].cells[o+1];u.textContent!==l&&(u.textContent=l,u.className=l==="\u2013"?"na":c===0?l.startsWith("+")?"insPull":l.startsWith("\u2212")?"insPress":"":c===1&&l.startsWith("Torn")?"insHot":"")}))}function ha(i=!1){if(!Xt){k("inspector").hidden=!0;return}let t=Gl();if(!t||t.s!==Xt.s||Xt.plate>=t.s.Q){vi(!1);return}yy();let e=ut.length>1,n=ut.indexOf(t),s=$n(),r=tn(),a=ut.map(D=>Jr(D,Xt.plate,r,s)),o=a[n],l=k("inspector"),c=Je.matches&&innerHeight>innerWidth,u=!!(Xt.away&&eu());if(l.classList.toggle("top",u&&c),l.classList.toggle("left",u&&!c),l.classList.toggle("compare",e),l.hidden=!1,k("insCompare").hidden=!e,k("insTechWrap").hidden=!e,k("insStatus").hidden=e,e){xy(a);let D=`pair|${o.id}|${n}|${o.tech}|${o.zone}`;if(!i&&D===os)return;os=D,k("insId").textContent=`Plate #${o.id}`,k("insSw").className=n?"sw b":"sw a",k("insTech").textContent=We[t.tech].short,k("insZoneText").textContent=o.zone,l.querySelector(".insGrid").hidden=k("insMeter").hidden=k("insNote").hidden=!0;return}let d=Math.abs(o.strain)*100,h=d<.05?"0.0%":(o.strain>0?"+":"\u2212")+(d<99.95?d.toFixed(1):Math.round(d))+"%",p=d<.05?"":o.strain>0?"insPull":"insPress",f=o.hasSim?(o.tearLimit*100).toFixed(1)+"%":"\u2013",x=Math.round(o.heat*100),m=x+"%",g=Math.round(o.distance).toLocaleString("en")+" m",v=!o.consumed&&o.hasSim&&o.tornSeams>0?` \xB7 ${o.tornSeams}/${o.joinedSeams} seams torn`:"",M=o.zone+v,y=o.hasSim?Math.round(o.tearRatio*100):0,b=o.statusKey==="torn"||o.statusKey==="detached"?"torn":o.tearRatio>=.5?"warn":"",S=`${o.id}|${o.status}|${M}|${h}|${f}|${m}|${g}|${o.distLabel}|${y}|${b}|${o.note??""}`;if(!i&&S===os)return;os=S,k("insId").textContent=`Plate #${o.id}`;let _=k("insStatus");_.textContent=o.status,_.dataset.status=o.statusKey,k("insZoneText").textContent=M,k("inspector").querySelector(".insGrid").hidden=!!o.consumed,k("insMeter").hidden=!o.hasSim||!!o.consumed;let w=k("insBar");w.style.width=y+"%",w.className=b;let C=k("insStrain");C.textContent=h,C.className=p;let E=k("insLimit");E.textContent=f,E.className=o.hasSim?"":"na";let R=k("insHeat");R.textContent=m,R.className=x>=10?"insHot":"",k("insDistLabel").textContent=o.distLabel,k("insDist").textContent=g;let P=k("insNote");P.hidden=!o.note,o.note&&(P.textContent=o.note)}function nu(i,t,e=!1){if(Yn()||document.body.classList.contains("plain"))return{skip:!0};let n=i*qt.dpr,s=(innerHeight-t)*qt.dpr,r=ut.find(u=>{let d=u.scissor??u.rect;return n>=d[0]&&n<d[0]+d[2]&&s>=d[1]&&s<d[1]+d[3]});if(!r||r.seen<-8)return{skip:!0};ua(0,!0),da(L.t,r);let a=qt.camera;a.aspect=r.rect[2]/r.rect[3],a.updateProjectionMatrix(),a.updateMatrixWorld();let o=(n-r.rect[0])/r.rect[2]*2-1,l=(s-r.rect[1])/r.rect[3]*2-1;return{hit:tp(r,a,o,l,$n(),6,e),tech:r.tech,s:r.s}}var $p=()=>Ee==="tears"?"tears":"strain",Zp=i=>[i.run.t,...$n(),Ee].join(),Jp=()=>{let i=Xt?.peak,t=i&&Gl();return i&&!i.stale&&(i.stale=t!==Wl()||i.run!==t.run||i.key!==Zp(t)),!!(i&&!i.stale)};function Wl(){let i=ut.filter(t=>$s(t)&&t.seen>=-8);return i.find(t=>t.tech===Xt?.tech)??i.find(t=>(t.scissor??t.rect)[2]>0)??i[0]??null}function Kp(i,t){if(!la())return;ua(0,!0),da(L.t,i);let e=qt.camera,n=new X,{x:s,q:r}=i.run;e.aspect=i.rect[2]/i.rect[3],e.updateProjectionMatrix(),e.updateMatrixWorld();for(let l=0;l<4;l++){let c=r[t*4+l]*3;n.x+=s[c]/4,n.y+=s[c+1]/4,n.z+=s[c+2]/4}n.project(e);let a=(n.x+1)*50,o=2600/innerWidth;Bi(i===ut[0]?Math.max(L.cut,a+o):Math.min(L.cut,a-o))}function vy(i){let{camera:t,dpr:e}=qt,[n,s,r,a]=i.rect,[o,,l]=i.scissor,c=i.outline.ringAt,u=new X(c.x,c.y,c.z).applyMatrix4(t.matrixWorldInverse),d=Math.max(15*e,t.projectionMatrix.elements[5]*c.w*a/(-2*u.z))+3*e;u.applyMatrix4(t.projectionMatrix);let h=n+(u.x+1)*r/2,p=innerHeight*e-s-(u.y+1)*a/2;return{left:Math.max(o,h-d)/e,right:Math.min(o+l,h+d)/e,top:(p-d)/e,bottom:(p+d)/e,source:i.tech===Xt.tech}}function _y(i){Xt.placed=!0;let t=Je.matches&&innerHeight>innerWidth;if(t&&ut.length>1&&!la())return;let e=k("inspector"),n=t?"top":"left",s=la()&&k("curtain").firstElementChild.getBoundingClientRect(),r=()=>{let o=e.getBoundingClientRect();return s&&o.left<s.right&&o.right>s.left&&o.top<s.bottom&&o.bottom>s.top?1/0:i.reduce((l,c)=>l+Math.max(0,Math.min(o.right,c.right)-Math.max(o.left,c.left))*Math.max(0,Math.min(o.bottom,c.bottom)-Math.max(o.top,c.top))*(c.source?2:1),0)};e.classList.remove(n);let a=r();a&&(e.classList.add(n),r()>=a&&e.classList.remove(n)),Xt.away=e.classList.contains(n)}function Qp(){let i=k("inspectPeak"),t=Wl(),e=!!(t&&!Yn()&&t.run.t>0);e?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=e?$p()==="tears"&&t.run.sim?"Inspect the plate that tore first":"Inspect the most strained plate right now":Yn()?"Waiting for bake to finish":ut.some($s)?"Nothing is strained yet":"Rigid sections do not strain or tear"}function yy(){let i=k("insNext"),t=Xt?.peak;if(i.hidden=!t||!Wl(),k("inspector").classList.toggle("peak",!!t),!t)return;let e=Jp(),n=e?t.mode==="tears"?"Next plate to tear":"Next most strained plate":"Find the peak plate at this moment",s=e?`${n} (${t.rank} of ${t.count})`:n;i.getAttribute("aria-label")!==s&&(i.textContent=e?`${t.rank}/${t.count} \u203A`:"Peak \u203A",i.title=n,i.setAttribute("aria-label",s))}function iu(i=1){if(document.body.classList.contains("plain")||Yn())return null;let t=Wl();if(!t)return null;let e=wh(t,{cut:$n(),mode:$p()});if(!e.length){let a=k("inspectPeak");return clearTimeout(hp),a.textContent=k("announced").textContent="No strain yet",hp=setTimeout(()=>{a.textContent="Inspect peak",k("announced").textContent=""},1800),null}let n=((i-1)%e.length+e.length)%e.length,s=e[n],r=Je.matches&&document.body.classList.contains("open");return zi(),ql({hit:s.plate,tech:t.tech,s:t.s},{run:t.run,key:Zp(t),mode:s.mode,rank:n+1,count:e.length}),Kp(t,s.plate),r&&k("insNext").focus({preventScroll:!0}),s.plate}var jp=()=>iu(Jp()?Xt.peak.rank+1:1);function ql(i,t=null){if(!i||i.skip||document.body.classList.contains("plain")||Yn())return null;if(i.hit===null)return vi(!0),null;let e=ut.find(r=>r.tech===i.tech&&r.s===i.s)??(ut[0]?.s===i.s?ut[0]:null);if(!e||i.hit>=e.s.Q)return null;Xt={plate:i.hit,tech:e.tech,s:e.s,peak:t,byBay:i.byBay},os="",ha(!0),Pn();let n=Jr(e,i.hit,tn(),$n()),s=ut.length>1?ut.map((r,a)=>We[r.tech].name+" "+k("insCompare").rows[2].cells[a+1].textContent).join(", "):n.status;return k("announced").textContent=`${t?`${t.rank} of ${t.count}: `:""}Plate #${n.id}, ${n.zone}, ${s}`,i.hit}function kh(i,t){return ql(nu(i,t))}function My(i,t){let e=xe[L.scene];if(!e.movable)return;if(e.makeWell){let{hit:y,s:b}=nu(i,t,!0);if(y==null)return;vi(!1),e.source=[0,1,2].map(S=>+b.centre[y*3+S].toFixed(1)),dn();return}let n=i*qt.dpr,s=(innerHeight-t)*qt.dpr,r=ut.find(y=>{let b=y.scissor??y.rect;return n>=b[0]&&n<b[0]+b[2]&&s>=b[1]&&s<b[1]+b[3]});if(!r)return;ua(0,!0),da(0,r);let a=qt.camera,o=new X;a.aspect=r.rect[2]/r.rect[3],a.updateProjectionMatrix(),a.updateMatrixWorld();let l=(n-r.rect[0])/r.rect[2]*2-1,c=(s-r.rect[1])/r.rect[3]*2-1,u=null,d=.004,h=r.run.x,p=r.run.q,[f,x,m,g]=$n(),v=L.cutaway;for(let y=0;y<r.s.Q;y++)if(r.s.kind[y]===0){if(v&&r.s.centre[y*3]*f+r.s.centre[y*3+1]*x+r.s.centre[y*3+2]*m>g)continue;o.set(0,0,0);for(let w=0;w<4;w++){let C=p[y*4+w]*3;o.x+=h[C]/4,o.y+=h[C+1]/4,o.z+=h[C+2]/4}let b=o.distanceTo(a.position);o.project(a);let S=(o.x-l)**2*a.aspect**2+(o.y-c)**2,_=S+b*1e-6;S<.004&&_<d&&(d=_,u=y)}if(u===null)return;vi(!1);let M=[0,1,2].map(y=>r.s.centre[u*3+y]);e.source=e.short==="Blast"?[M[0],M[1]*.3,M[2]*.3]:M,dn()}var zh=[0,0];function ua(i,t=!1){t||np(pe,L,i),!t&&i>0&&(Ze*=Math.exp(-i*1.6),Ze<.005&&(Ze=0));let e=!t&&L.pace==="cinematic"&&!tr?Ze*Ze*7:0,n=performance.now()*.001;zh=[Math.sin(n*31)*e,Math.sin(n*37+1)*e]}function da(i,t){let e=la()?ut[0]:t,n=e.drift(),s=pe.raw,r=pe,a=qt.camera,o=r.idle*.021,l=1-.08*ge(r.idle,0,16);e.frame(a,r.preset),e!==t&&t.frame(a,r.preset);let c=r.held?r.apart??1:r.apart=re(Math.max(...ut.map(x=>x.spread())),1,1.5),u=r.yaw+o,d=r.pitch,h=s?r.dist:r.dist*l*e.base.scale*c;if(a.position.set(Math.sin(u)*Math.cos(d),Math.sin(d),Math.cos(u)*Math.cos(d)),r.turnTime&&!s&&!r.manualFraming&&(!r.held||L.orbitAuto)){let x=ip(e.points,r.target.clone().add(e.base.shift),a.position,a.fov,e.rect[2]/e.rect[3]);r.turnScale=mi(r.turnFrom,Math.max(1,x/h),ge(r.turnTime,0,.6))}a.position.multiplyScalar(s?h:h*r.turnScale).add(r.target);let p=r.target.clone(),f=s?n:[e.base.shift.x+n[0],e.base.shift.y+n[1],e.base.shift.z+n[2]];t.off=f;for(let x of[a.position,p])x.x+=f[0],x.y+=f[1],x.z+=f[2];p.x+=zh[0],p.y+=zh[1],a.lookAt(p)}var Ll=0,Dl=0,Js=0,Nl=0,Pl=0,Vh=1,js=null,Qt=null,fn=!1,ta=1,Fl=!0,cs=0,Gh=!1,Yn=()=>ut.some(i=>i.run.bake&&i.run.ready<1),Sy=()=>Ze>0&&L.pace==="cinematic"&&!tr,fp=()=>L.playing||Qt!==null||Yn()||Sy()||Math.abs(ta-as)>=.001;function Pn(){Fl=!0,!Gh&&!cs&&!ki&&!document.hidden&&!qt?.lost&&ut.length&&(cs=requestAnimationFrame(tm))}function sa(){cs&&(cancelAnimationFrame(cs),cs=0),Ll=0,Dl=0,Js=0,k("fps").textContent="\u2013"}function tm(i){if(cs=0,document.hidden||qt.lost){sa();return}let t=!Fl&&!fp();if(t&&!L.orbitAuto){sa();return}Fl=!1,Gh=!0;try{let e=Ll?Math.min(.1,(i-Ll)/1e3):.016;Ll=i,Js||(Js=i),t?Bh(e):Xh(e),ut.length===1&&!L.compare&&e<.1&&Yh(ut[0].tech,{fps:1/e}),Dl++,i-Js>500&&(Nl=Dl*1e3/(i-Js),Dl=0,Js=i,Ul())}finally{Gh=!1}!document.hidden&&!qt.lost&&(Fl||L.orbitAuto||fp())?cs||=requestAnimationFrame(tm):sa()}function by(){return ut.find(i=>i.tech==="live")??ut.find(i=>i.run.sim&&(i.run.ready??1)>=1)??null}function Xl(){let i=by(),t=i?.run.sim?.events.find(e=>e.type==="tear");return t?em(t.time):null}function em(i){let t=xe[L.scene];return re(Math.ceil((i+1e-6)*1e3)/1e3,t.pace[0][0],t.end)}var pp="",Ks=!1;function Hh(){let i=xe[L.scene],t=Xl(),e=k("firstTear"),n=k("tearMark"),s=t!==null&&!L.playing&&Math.abs((Qt??L.t)-t)<.001,r=t!==null&&(!Ks||!e.hidden),a=tn()/1200,o=t===null?"":`${t}|${a}|${s?1:0}|${r?1:0}|${Ih.matches?1:0}|${L.scene}`;if(o===pp)return;if(pp=o,t===null){e.hidden=n.hidden=!0,e.removeAttribute("aria-current");return}let l=re((t-i.pace[0][0])/(i.end-i.pace[0][0]),0,1),c=(t*a).toFixed(1)+" s";if(n.style.setProperty("--at",l.toFixed(4)),n.hidden=!1,!r)return;e.hidden=!1,s?e.setAttribute("aria-current","time"):e.removeAttribute("aria-current"),e.setAttribute("aria-label",`Jump to first tear at ${c}`),e.title=`First tear at ${c} (T)`;let u=document.createElement("span");u.className="at",u.textContent=c,e.replaceChildren(document.createTextNode((Ih.matches?"Tear":"First tear")+" "),u)}var ea=.1,na=.02,ii=1,Ee="tears",nm=!0,mp="",gp=i=>{let t=i*tn()/1200;return(t>=1?t.toFixed(1):t>=.095?+t.toFixed(2):+t.toFixed(3))+" s"};function wy(){return nm?ut.some(i=>i.run.sim)?"tears":ut.some(i=>i.tech==="bent")?"strain":"spread":Ee}function im(i,t=!0){["tears","strain","spread"].includes(i)&&(t&&(nm=!1),Ee=i,document.querySelectorAll("#damageMetric button").forEach(e=>e.setAttribute("aria-checked",String(e.dataset.metric===Ee))),ra(Qt??L.t,!0),ha(),Qp())}function Ch(i,t){if(i<=t)return t;let e=i*1.06,n=10**Math.floor(Math.log10(e)),s=e/n;for(let r of[1,1.5,2,2.5,3,4,5,6,8,10])if(s<=r)return r*n;return 10*n}var Wh=i=>{let t=i*100;return t<.05?"0%":t<9.95?t.toFixed(1)+"%":Math.round(t)+"%"},Rh=(i,t)=>t==="tears"?i>=1e3?(i/1e3).toFixed(i%1e3===0?0:1)+"k":String(Math.round(i)):t==="strain"?Math.round(i)+"%":(i>=10?i.toFixed(0):i.toFixed(1))+"\xD7",Ph=(i,t)=>{let e=i*t,n=Math.abs(e);return(e<-.05?"\u2212":"")+(n>=10?Math.round(n):n<.05?"0":n.toFixed(1))+" s"},xp="",sm=[];function Ay(i){let t=k("bayStats"),e=t.tHead.rows[0],n=t.tBodies[0],s=ut.length>1;t.classList.toggle("pair",s),e.replaceChildren(e.cells[0]),ut.forEach((o,l)=>{let c=document.createElement("th");if(c.scope="col",s){let u=document.createElement("b");u.textContent=l?"B":"A",c.append(u," "+We[o.tech].short)}else c.textContent=o.run.sim?"Torn / total \xB7 Peak bar strain \xB7 First tear":o.run.bent?"Plates \xB7 Peak bar strain":"Plates";e.append(c)});let r=ut.some(o=>o.run.sim);t.tHead.rows[1].hidden=!r,t.tHead.rows[1].cells[0].colSpan=ut.length+1,k("bayHint").textContent=r?(s?"Torn / total and peak bar strain. ":"")+"Select a bay to inspect a plate or a time to jump to its first tear.":"Select a bay to inspect a plate. Pre-cut sections do not yield or tear.",n.replaceChildren();let a;sm=i.map(o=>{if(ut[0].s.hulls.length>1&&a!==o.body){let u=document.createElement("th");u.colSpan=ut.length+1,u.textContent=a=o.body,u.className="bayBody",n.insertRow().append(u)}let l=n.insertRow(),c=document.createElement("th");return l.dataset.bay=o.bay,c.scope="row",c.textContent=o.number,l.append(c),ut[0].s.hulls.length>1&&(c.dataset.body=o.body==="Station"?"Stn":"Ship"),ut.map((u,d)=>{let h=l.insertCell();h.dataset.tech=u.tech,h.append(k("bayCell").content.cloneNode(!0));let p=h.querySelector(".bayPick"),f=h.querySelector(".bayTime");return f.hidden=!u.run.sim,h.firstElementChild.classList.toggle("pre",!u.run.sim),{label:(s?(d?"B ":"A ")+We[u.tech].short+", ":"")+o.body+" bay "+o.number,pick:p,time:f,peak:h.querySelector(".bayPeak"),rate:h.querySelector(".bayRate"),bars:h.querySelectorAll("i"),counts:h.querySelectorAll(".bayCounts span")}})})}function rm(){if(!k("bayDetails").open||!k("damageDetails").open||document.body.classList.contains("plain")||Je.matches&&!document.body.classList.contains("open")||!ut.length)return;let i=tn()/1200,t=$n(),e=Yn()||Qt!==null,n=L.scene+"|"+gn+"|"+ut.map(s=>s.tech).join();ut.forEach((s,r)=>{let{run:a}=s,o=qf(a,a.t,i),l=bh(s,t);n!==xp&&(Ay(o),xp=n),o.forEach((c,u)=>{let d=sm[u][r],{pick:h,time:p}=d,f=c.plate;f!==null&&!l(f)&&(f=wh(s,{cut:t,bay:c.bay,mode:"tears",limit:1})[0]?.plate??null);let x=Wh(c.peak),m=[c.intact,c.yielded,c.torn,c.swallowed],g=c.firstTear===null?null:em(c.firstTear/i),v=g!==null&&!L.playing&&Math.abs((Qt??L.t)-g)<1e-6,M=[...m,x,f,c.firstTear,v,e].join();if(M===d.key)return;d.key=M,d.rate.textContent=a.sim?c.torn+"/"+c.total:c.total+" plates",d.peak.textContent=$s(s)?x:"",a.sim?m.forEach((_,w)=>{d.bars[w].style.flexGrow=_,d.counts[w].textContent=_,d.counts[w].classList.toggle("zero",!_)}):(d.bars[0].style.flexGrow=c.total-c.swallowed,d.bars[3].style.flexGrow=c.swallowed,d.counts[0].textContent=c.swallowed?c.total-c.swallowed+" left":"Pre-cut",d.counts[3].textContent=c.swallowed?c.swallowed+" lost":"");let y=f===null?"No visible plate":"Inspect plate #"+(f+1),b=(a.sim?c.intact+" intact, "+c.yielded+" yielded, "+c.torn+" torn":c.total+" pre-cut plates")+", "+c.swallowed+" swallowed";if(h.dataset.plate=f??"",h.title=y+" \xB7 "+d.label+" \xB7 "+b+($s(s)?" \xB7 "+x+" peak bar strain":""),h.setAttribute("aria-label",h.title),h.setAttribute("aria-disabled",String(e||f===null)),!a.sim)return;let S=c.firstTear?.toFixed(3);p.textContent=S?S+"s":"\u2013",p.title=d.label+(S?" \xB7 Jump to first tear at "+S+" s":" \xB7 No tears yet"),p.setAttribute("aria-label",p.title),p.dataset.at=g??"",p.setAttribute("aria-disabled",String(e||g===null)),p.tabIndex=g===null?-1:0,v?p.setAttribute("aria-current","time"):p.removeAttribute("aria-current")})})}function Ty(i){let t=i.target.closest("button");if(!t||t.getAttribute("aria-disabled")==="true"||Qt!==null||Yn())return;if(t.classList.contains("bayTime")){zi(!0),am(+t.dataset.at,3);return}let e=ut.find(s=>s.tech===t.closest("td").dataset.tech),n=+t.dataset.plate;zi(),ql({hit:n,tech:e.tech,s:e.s,byBay:!0}),Kp(e,n),Je.matches&&k("closeInspect").focus({preventScroll:!0})}function ra(i,t=!1){if(!ut.length)return;let e=wy();if(e!==Ee&&(Ee=e,document.querySelectorAll("#damageMetric button").forEach(q=>q.setAttribute("aria-checked",String(q.dataset.metric===Ee)))),!k("damageDetails")?.open||Je.matches&&!document.body.classList.contains("open"))return;rm();let n=xe[L.scene],s=n.pace[0][0],r=n.end,a=r-s||1,o=tn()/1200,l=Xl(),c=ut.map(q=>{let Q=Qt!==null?q.run.t:i;return{v:q,vt:Q,cur:q.run.damageAt(Q),series:q.run.damageSeries()}}),u=`${L.scene}|${Ee}|${o.toFixed(4)}|${i.toFixed(3)}|${l??""}|`+c.map(({v:q,vt:Q,cur:pt,series:dt})=>{let lt=dt[dt.length-1];return`${q.tech}:${Q.toFixed(3)}:${pt.tears}:${dt.length}:${lt?lt.t.toFixed(3):0}:${lt?lt.tears:0}`}).join("|");if(!t&&u===mp)return;mp=u,document.querySelectorAll("#damageStats thead th[data-col]").forEach(q=>q.classList.toggle("on",q.dataset.col===Ee));let d=k("damageStats").tBodies[0];for(;d.rows.length>c.length;)d.deleteRow(d.rows.length-1);c.forEach(({v:q,cur:Q},pt)=>{let dt=d.rows[pt];if(!dt){dt=d.insertRow();let ft=document.createElement("th");ft.scope="row";let wt=document.createElement("i");wt.className=pt?"sw b":"sw a",ft.append(wt,document.createTextNode("")),dt.append(ft,document.createElement("td"),document.createElement("td"),document.createElement("td"))}dt.cells[0].lastChild.nodeValue=We[q.tech].short;let lt=!!q.run.sim;dt.cells[1].textContent=lt?Q.tears.toLocaleString("en"):"\u2013",dt.cells[1].className=(Ee==="tears"?"on ":"")+(lt?"":"na"),dt.cells[1].title=lt?"":"Pre-cut sections do not tear new plates",dt.cells[2].textContent=Wh(Q.strain),dt.cells[2].className=Ee==="strain"?"on":"",dt.cells[3].textContent=Q.spread.toFixed(2)+"\xD7",dt.cells[3].className=Ee==="spread"?"on":""});let h=q=>Ee==="tears"?q.tears:Ee==="strain"?q.strain*100:q.spread,p=Ee==="spread"?1:0,f=p,x=p;for(let{cur:q,series:Q}of c){let pt=h(q);pt<f&&(f=pt),pt>x&&(x=pt);for(let dt=0;dt<Q.length;dt++){let lt=h(Q[dt]);lt<f&&(f=lt),lt>x&&(x=lt)}}let m=0,g=10;Ee==="tears"?(m=0,g=Ch(x,10)):Ee==="strain"?(m=0,g=Ch(x,20)):(m=f<.98?Math.max(0,Math.floor(f*5)/5):.8,g=Math.max(1.2,Ch(x,1.5)));let v=34,M=216,y=7,b=77,S=70,_=q=>v+re((q-s)/a,0,1)*M,w=q=>b-re((q-m)/(g-m||1),0,1)*S,C=q=>q.toFixed(1),E=(q,Q)=>q.toggleAttribute("hidden",!Q);k("dmgYMax").textContent=Rh(g,Ee),k("dmgYMid").textContent=Rh((m+g)/2,Ee),k("dmgYMin").textContent=Rh(m,Ee),k("dmgX0").textContent=Ph(s,o),k("dmgX1").textContent=Ph((s+r)/2,o),k("dmgX2").textContent=Ph(r,o);let R=k("dmgRef");if(Ee==="spread"){let q=C(w(1));R.setAttribute("y1",q),R.setAttribute("y2",q),E(R,!0)}else E(R,!1);let P=k("dmgZero");if(s<0){let q=C(_(0));P.setAttribute("x1",q),P.setAttribute("x2",q),E(P,!0)}else E(P,!1);let D=k("dmgTear"),I=k("dmgTearTip");if(l!==null){let q=_(l),Q=C(q);D.setAttribute("x1",Q),D.setAttribute("x2",Q),E(D,!0),I.setAttribute("points",`${C(q)},7 ${C(q+3)},10 ${C(q)},13 ${C(q-3)},10`),E(I,!0)}else E(D,!1),E(I,!1);let F=({v:q,vt:Q,series:pt})=>{let dt=[[s,p]],lt=pt[pt.length-1],ft=pt.length>1?lt.t:Math.max(s,Math.min(0,Q));if(s<0&&ft>=0?dt.push([0,p]):ft<0&&dt.push([ft,p]),pt.length>1){let kt=Math.max(1,Math.ceil(pt.length/96));for(let te=0;te<pt.length;te+=kt){let Dt=pt[te];te===0&&Dt.t===0&&dt[dt.length-1][0]===0||dt.push([Dt.t,h(Dt)])}dt[dt.length-1][0]<lt.t&&dt.push([lt.t,h(lt)])}let wt="",ht=v,Ft=b;for(let kt=0;kt<dt.length;kt++)ht=_(dt[kt][0]),Ft=w(dt[kt][1]),wt+=(kt?"L":"M")+C(ht)+","+C(Ft);return{d:wt,lx:ht,ly:Ft,flat:Ee==="tears"&&!q.run.sim}},z=F(c[0]),H=k("dmgLineA"),j=k("dmgAreaA"),Y=k("dmgDotA");H.setAttribute("d",z.d),H.classList.toggle("flat",z.flat),Ee==="spread"||z.flat?E(j,!1):(j.setAttribute("d",`${z.d}L${C(z.lx)},${b}L${v},${b}Z`),E(j,!0)),Y.setAttribute("cx",C(_(c[0].vt))),Y.setAttribute("cy",C(w(h(c[0].cur))));let K=k("dmgLineB"),U=k("dmgDotB");if(c.length>1){let q=F(c[1]);K.setAttribute("d",q.d),K.classList.toggle("flat",q.flat),E(K,!0),U.setAttribute("cx",C(_(c[1].vt))),U.setAttribute("cy",C(w(h(c[1].cur)))),E(U,!0)}else E(K,!1),E(U,!1);let O=_(i),et=C(O);k("dmgHead").setAttribute("x1",et),k("dmgHead").setAttribute("x2",et),k("dmgHeadTip").setAttribute("points",`${C(O-3)},3 ${C(O+3)},3 ${et},7`);let W=k("damageChart"),rt=Math.round(re((i-s)/a,0,1)*1e3);W.setAttribute("aria-valuenow",String(rt));let it=c.map(({v:q,cur:Q})=>`${We[q.tech].short} ${Ee==="tears"?q.run.sim?Q.tears+" tears":"no plate tears":Ee==="strain"?Wh(Q.strain)+" peak strain":Q.spread.toFixed(2)+"x spread"}`).join(", ");W.setAttribute("aria-valuetext",`${k("clock").textContent}, ${it}`)}function rs(i,t=!1,e=!0){let n=xe[L.scene],s=n.pace[0][0],r=n.end,a=Qt??L.t,o=re(Math.round((a+i)*1e3)/1e3,s,r),l=Math.abs(i*tn()/1200);(t||l<.095)&&(ii=Math.max(ii,l<.0095?3:2)),L.playing=!1,fn=!1;for(let c of ut)c.joins=!1;(Math.abs(o-L.t)>1e-6||Qt!==null)&&(Qt=o,k("time").value=Math.round((o-s)/(r-s)*1e3)),Fe(),Xn(e)}function qh(){let i=Xl();i!==null&&am(i,1)}function am(i,t){let e=xe[L.scene];ii=t,L.playing=!1,fn=!1,Qt=i;for(let n of ut)n.joins=!1;k("time").value=Math.round((i-e.pace[0][0])/(e.end-e.pace[0][0])*1e3),k("note").hidden=!0,Fe(),Xn(!0)}function Hl(i){let t=xe[L.scene];Qt===null&&(k("time").value=Math.round((i-t.pace[0][0])/(t.end-t.pace[0][0])*1e3));let e=i*tn()/1200,n=Math.abs(e).toFixed(ii);k("clock").textContent=(e<0&&+n>0?"\u2212":"")+n+" s";let s=Qt??i,r=!L.playing&&s<=t.pace[0][0]+1e-6,a=!L.playing&&s>=t.end-1e-6;r?k("stepBack").setAttribute("aria-disabled","true"):k("stepBack").removeAttribute("aria-disabled"),a?k("stepFwd").setAttribute("aria-disabled","true"):k("stepFwd").removeAttribute("aria-disabled"),Hh(),su(!1),ra(s),ha(),Up(),uy(),Qp()}function Xh(i){let t=xe[L.scene];for(let u of ut)if(u.run.bake&&u.run.ready<1){let d=u.run.bake(ki?1e9:24);if(Zh(`Baking ${Math.round(u.run.ready*100)} %`),!d){if(fn)continue;Hl(L.t);return}k("note").hidden=!0}let e=L.playing?i*fy(L.t)*wp():0,n=Math.min(t.end,L.t+e),s=ki?1/0:14;if(Qt!==null&&!fn&&(n=Qt,s=48),fn){let u=performance.now(),d=()=>ut.filter(h=>h.joins&&h.run.t<Qt&&(h.run.ready??1)>=1);n=Qt,Ze=0;for(let h of ut)h.seen<-8?(h.joins=!0,h.to(t.pace[0][0])):(h.run.t>Qt||!h.joins&&h.run.t<Qt)&&h.to(Qt,48);for(let h=d();h.length&&(ki||performance.now()-u<30);h=d())for(let p of h)p.to(Math.min(Qt,p.run.t+Hp(p.run.t)/60));Ze=0}else for(let u of ut){let d=u.to(n,s);d<n&&(n=d)}if(!fn&&ut.length>1&&ut[0].run.t!==ut[1].run.t)for(let u of ut)u.run.t>n&&u.to(n,s);let r=!1;if(Qt!==null){let u=ut.every(h=>(h.run.ready??1)>=1),d=u&&ut.every(h=>h.run.t>=Qt-1e-6);if(d){Qt=null,fn=!1;for(let h of ut)h.joins=!1;r=!0}k("note").hidden=d,!d&&u&&(k("note").textContent=`Solving to ${(Qt*tn()/1200).toFixed(1)} s`)}L.t=n;let a=pe.target,o=zp();qt.u.uStressView.value=L.stress?1:0,qt.u.uPlateGrid.value=L.plates?1:0,Vp(),qt.u.uDetail.value=re(tn()/1200,.35,5),qt.u.uStreak.value=.05;let l=Math.max(0,...ut.filter(u=>!fn||u.run.t===n).map(u=>u.story.flash??0));ta=L.stress?1.1:1.06/(1+l*.0035),i>0&&(as+=(ta-as)*(1-Math.exp(-i*7)),Math.abs(ta-as)<.001&&(as=ta)),ua(i,!1);let c=Xt&&eu()&&(!Xt.placed||r)&&tu()>=0?[]:null;for(let u of ut){qt.u.uTime.value=u.run.t,da(n,u),Yp(u);let d=performance.now(),[,,h,p]=u.scissor??u.rect;h>0&&p>0&&(qt.begin(u.tech),qt.render(u,{focus:a.clone().add(new X(...u.off)),radius:o,exposure:as}),qt.end()),c&&h>0&&p>0&&u.outline.visible&&c.push(vy(u)),Yh(u.tech,{...u.tech==="live"&&u.run.replayed?{}:{solve:u.run.cost},skin:u.skinCost,draw:performance.now()-d})}if(qt.poll((u,d)=>Yh(u,{gpu:d})),r&&(L.playing||(Ze=0),Ul()),L.playing&&Qt===null&&!Yn()&&n>=t.end-.001){if(L.loop&&!ki&&!aa){Ul(),ly();return}L.playing=!1,Ul(),Fe(!1)}!L.playing&&Qt===null&&(L.pace!=="cinematic"||tr)&&(Ze=0),Hl(n),c&&Xt&&_y(c)}function Yh(i,t){if(L.t<.1||!L.playing||Qt!==null)return;let e=qn[L.scene+i]??={};for(let n in t){let s=e[n]??=[];s.push(t[n]),s.length>240&&s.shift()}}var Il=i=>i?.length?[...i].sort((t,e)=>t-e)[i.length>>1]:null;function Ul(){k("fps").textContent=Math.round(Nl)+" fps";let i=Il(qn[L.scene+L.tech]?.gpu?.slice(-30));Pl=L.quality==="auto"&&L.playing&&Qt===null&&!document.hidden&&(Nl<42||i>17)&&Nl>4?Pl+1:0;let t=qn[L.scene+L.tech],e=(Il(t?.solve?.slice(-60))??0)+(Il(t?.skin?.slice(-60))??0);L.quality==="auto"&&!js&&t?.solve?.length>60&&e>13&&gn!=="low"&&(js=gn==="high"?"medium":"low"),Pl>4&&Vh>.62&&(Vh*=.86,Pl=0,gi());let n=k("costs").tBodies[0],s=r=>r===null?"\u2013":r<.095?"<0.1":r<10?r.toFixed(1):Math.round(r);n.replaceChildren(...Object.entries(We).map(([r,a])=>{let o=qn[L.scene+r]??{},l=document.createElement("tr");ut.some(u=>u.tech===r)&&(l.className="now");let c=document.createElement("th");c.scope="row",c.textContent=a.short,l.append(c);for(let u of["fps","solve","skin","gpu"]){let d=document.createElement("td");d.textContent=s(Il(o[u])),l.append(d)}return l})),su()}var vp;function su(i=!0){let t=ut[0]?.s,e=ut.find(s=>s.run.sim),n=e?e.run.tears??0:null;!i&&n===vp||(vp=n,t&&(k("fine").textContent=`Milliseconds, median. ${t.Q.toLocaleString("en")} plates, ${((ut[0].model.triangles||0)/1e3).toFixed(0)}k triangles`+(e?`, ${n.toLocaleString("en")} tear${n===1?"":"s"}`:"")+(ut.some(s=>s.tech==="baked")?`, ${(ut.find(s=>s.tech==="baked").run.bytes()/1e6).toFixed(1)} MB of keys`:"")+"."+(qt.timer?"":" This browser hides GPU time.")))}function Fe(i=!0){let t=xe[L.scene],e=Lh?"Tap":"Click",n=Lh?"Double-tap":"Double-click",s=t.makeWell?"move the well":"move the strike point";k("line").textContent=t.line+` ${e} a plate to inspect it.`+(t.movable?` ${n} to ${s}.`:""),document.querySelectorAll("#scenes button").forEach(f=>f.setAttribute("aria-pressed",f.dataset.scene===L.scene)),document.querySelectorAll("#techniques button").forEach(f=>f.setAttribute("aria-checked",f.dataset.tech===L.tech)),document.querySelectorAll("#pace button").forEach(f=>f.setAttribute("aria-checked",f.dataset.pace===L.pace)),k("compare").checked=L.compare,k("other").value=L.other,k("quality").value=L.quality,k("stress").checked=L.stress,k("plates").checked=L.plates,k("cutaway").checked=L.cutaway,k("cutControls").hidden=!L.cutaway,k("loop").checked=L.loop,k("orbit").checked=L.orbitAuto,document.querySelectorAll("#cutAxis button").forEach(f=>f.setAttribute("aria-checked",String(f.dataset.axis===L.cutAxis))),k("cutDepth").value=L.cutDepth,k("cutDepthOut").textContent=L.cutDepth+" %",k("compareMode").hidden=k("swapCompare").hidden=!L.compare,document.querySelectorAll("#compareMode button").forEach(f=>f.setAttribute("aria-checked",String(f.dataset.mode==="curtain"===L.wipe)));for(let f of["size","strength","ductility","energy","speed"])k(f).value=L[f];let r=$h(),a=tn();k("sizeOut").textContent=a>=1e3?(a/1e3).toFixed(1)+" km":a+" m",k("strengthOut").textContent=r.strength.toFixed(2)+"\xD7",k("ductilityOut").textContent=Math.round(r.ductility*20)+" %",k("energyOut").textContent=r.energy.toFixed(2)+"\xD7",k("speedOut").textContent=wp().toFixed(2)+"\xD7",k("split").hidden=!L.compare,k("nameA").textContent=We[L.tech].name,k("nameB").textContent=We[L.other].name,Lp(),Ip();let o=[L.tech,...L.compare?[L.other]:[]],l={strength:o.every(f=>f==="rigid"),ductility:o.every(f=>f==="rigid"||f==="bent")};for(let f in l)k(f).disabled=l[f],k(f).parentElement.classList.toggle("off",l[f]),l[f]&&(k(f+"Out").textContent="not used here");let c=ay(),u=l.strength&&l.ductility;k("materials").classList.toggle("off",u),document.querySelectorAll("#materials button").forEach(f=>{f.setAttribute("aria-pressed",String(f.dataset.material===c)),u?(f.setAttribute("aria-disabled","true"),f.title="Not used by rigid sections"):(f.removeAttribute("aria-disabled"),f.title=ia[f.dataset.material].title)});let d=k("resetHull");Tp()?d.removeAttribute("aria-disabled"):d.setAttribute("aria-disabled","true"),d.title=t.movable?"Reset hull sliders and strike point":"Reset hull sliders",k("legend").hidden=!L.stress,k("plateLegend").hidden=!L.plates,k("plateLegend").classList.toggle("strain",L.stress),k("play").classList.toggle("paused",!L.playing),k("play").setAttribute("aria-label",L.playing?"Pause":"Play");let h=gp(ea),p=gp(na);k("stepBack").setAttribute("aria-label",`Step back ${h}`),k("stepBack").title=`Step back ${h} (\u2190, Shift+\u2190 for ${p})`,k("stepFwd").setAttribute("aria-label",`Step forward ${h}`),k("stepFwd").title=`Step forward ${h} (\u2192, Shift+\u2192 for ${p})`,Hl(L.t),Xn(),i&&Pn()}function Ey(){let i=matchMedia("(max-width:1200px),(max-height:480px)");for(let[n,s]of Object.entries(xe)){let r=document.createElement("button");r.type="button",r.dataset.scene=n,r.title=s.name;let a=()=>r.textContent=i.matches?s.short:s.name;a(),i.addEventListener("change",a),r.onclick=()=>{L.scene=n,vi(!1),Vl(),dn()},k("scenes").append(r)}for(let[n,s]of Object.entries(We)){let r=document.createElement("button");r.type="button",r.dataset.tech=n,r.setAttribute("role","radio"),r.textContent=s.name;let a=document.createElement("small");a.textContent=s.line,r.append(a),r.onclick=()=>{L.compare&&n===L.other&&(L.other=L.tech),L.tech=n,dn()},k("techniques").append(r),k("other").add(new Option(s.name,n))}for(let n of["techniques","pace","compareMode","damageMetric","cutAxis"])k(n).addEventListener("keydown",s=>{let r={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[s.key];if(!r)return;s.preventDefault();let a=[...k(n).querySelectorAll("button")],o=a[(a.indexOf(document.activeElement)+r+a.length)%a.length];o.focus(),o.click()});k("compare").onchange=n=>{L.compare=n.target.checked,L.other===L.tech&&(L.other=L.tech==="rigid"?"live":"rigid"),ap()},k("other").onchange=n=>{L.other=n.target.value,L.other===L.tech&&(L.tech=Object.keys(We).find(s=>s!==L.other)),L.compare=!0,ap()},k("swapCompare").onclick=Np,document.querySelectorAll("#compareMode button").forEach(n=>n.onclick=()=>Dp(n.dataset.mode)),document.querySelectorAll("#damageMetric button").forEach(n=>n.onclick=()=>im(n.dataset.metric,!0)),k("damageDetails").addEventListener("toggle",()=>{k("damageDetails").open&&ra(Qt??L.t,!0),Je.matches&&document.body.classList.contains("open")&&gi()}),k("bayDetails").addEventListener("toggle",()=>{let n=k("bayDetails");n.open&&(rm(),n.getBoundingClientRect().bottom>k("panel").getBoundingClientRect().bottom&&n.scrollIntoView({block:"start"}))}),k("bayStats").onclick=Ty;{let n=k("damageChart"),s=null,r=!1,a=[0,0],o=(l,c=!1)=>{let u=n.getBoundingClientRect();if(u.width<=0)return;let d=(l-u.left)/u.width*256,h=re((d-34)/216,0,1),p=xe[L.scene],f=p.pace[0][0];ii=1,L.playing=!1,fn=!1;for(let x of ut)x.joins=!1;Qt=f+h*(p.end-f),k("time").value=Math.round(h*1e3),Fe(),c&&Xn(!0)};n.addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"){if(l.button!==0)return;n.setPointerCapture(l.pointerId),s=l.pointerId,r=!0,Ks=!0,o(l.clientX,!1)}else s=l.pointerId,r=!1,a=[l.clientX,l.clientY]}),n.addEventListener("pointermove",l=>{if(l.pointerId===s){if(!r){let c=l.clientX-a[0],u=l.clientY-a[1];if(Math.abs(u)>8&&Math.abs(u)>=Math.abs(c)){s=null;return}if(Math.abs(c)>8&&Math.abs(c)>Math.abs(u)){r=!0,Ks=!0;try{n.setPointerCapture(l.pointerId)}catch{}o(l.clientX,!1)}return}o(l.clientX,!1)}}),n.addEventListener("pointerup",l=>{if(l.pointerId!==s)return;let c=r;s=null,r=!1,c?(e(),Xn(!0)):Math.hypot(l.clientX-a[0],l.clientY-a[1])<=10&&o(l.clientX,!0)}),n.addEventListener("pointercancel",l=>{if(l.pointerId!==s)return;let c=r;s=null,r=!1,c&&(e(),Xn(!0))}),n.addEventListener("keydown",l=>{if(l.ctrlKey||l.metaKey||l.altKey)return;let c=xe[L.scene],u=c.pace[0][0];if(l.key==="ArrowLeft"||l.key==="ArrowRight"||l.key==="ArrowUp"||l.key==="ArrowDown"){let d=l.key==="ArrowRight"||l.key==="ArrowUp"?1:-1;l.preventDefault(),rs(d*(l.shiftKey?na:ea),l.shiftKey,!l.repeat)}else l.key==="PageDown"||l.key==="PageUp"?(l.preventDefault(),rs(l.key==="PageUp"?1:-1,!1,!l.repeat)):(l.key==="Home"||l.key==="End")&&(l.preventDefault(),rs((l.key==="Home"?u:c.end)-(Qt??L.t),!1,!0))})}{let n=k("curtain"),s=null,r=[0,0],a=0,o=!1,l=0,c=d=>{let h=k("split").getBoundingClientRect();if(!(h.width<=0)){if(d<=h.left+2){Bi(0);return}if(d>=h.right-2){Bi(100);return}Bi((d-a-h.left)/h.width*100)}};n.addEventListener("pointerdown",d=>{if(d.button!==0&&d.pointerType==="mouse")return;d.stopPropagation(),d.pointerType!=="mouse"&&d.preventDefault(),n.setPointerCapture(d.pointerId);let h=n.getBoundingClientRect();s=d.pointerId,r=[d.clientX,d.clientY],a=d.clientX-(h.left+h.width/2),o=!1,n.classList.add("dragging")}),n.addEventListener("pointermove",d=>{d.pointerId===s&&(!o&&Math.hypot(d.clientX-r[0],d.clientY-r[1])<=3||(o=!0,c(d.clientX)))});let u=d=>{if(d.pointerId===s&&(s=null,n.classList.remove("dragging"),d.type==="pointerup"&&!o&&d.pointerType!=="mouse")){let h=performance.now();h-l<360?(l=0,Bi(50)):l=h}};n.addEventListener("pointerup",u),n.addEventListener("pointercancel",u),n.addEventListener("dblclick",d=>{d.stopPropagation(),Bi(50)}),n.addEventListener("contextmenu",d=>d.preventDefault()),n.addEventListener("wheel",Xp,{passive:!1}),n.addEventListener("keydown",d=>{if(d.ctrlKey||d.metaKey||d.altKey)return;let h=d.shiftKey?1:5,p={ArrowLeft:L.cut-h,ArrowDown:L.cut-h,ArrowRight:L.cut+h,ArrowUp:L.cut+h,PageDown:L.cut-10,PageUp:L.cut+10,Home:0,End:100}[d.key];p!==void 0&&(d.preventDefault(),Bi(p))})}for(let n of["size","speed"])k(n).oninput=s=>{L[n]=+s.target.value,n==="speed"&&Math.abs(L.speed-60)<3&&(L.speed=60),Fe()};for(let n of["strength","ductility","energy"])k(n).oninput=s=>{L[n]=+s.target.value,Fe(),cy()};k("stress").onchange=n=>{L.stress=n.target.checked,Fe()},k("plates").onchange=n=>{L.plates=n.target.checked,Fe()},k("cutaway").onchange=n=>{L.cutaway=n.target.checked,Fe()},k("loop").onchange=n=>Pp(n.target.checked),k("orbit").onchange=n=>ls(n.target.checked),document.querySelectorAll("#cutAxis button").forEach(n=>n.onclick=()=>{L.cutAxis!==n.dataset.axis&&(L.cutAxis=n.dataset.axis,Fe())}),k("cutDepth").oninput=n=>{L.cutDepth=+n.target.value,Fe()},k("quality").onchange=n=>{L.quality=n.target.value,vi(!1),om();for(let s in qn)delete qn[s];dn()},document.querySelectorAll("#pace button").forEach(n=>n.onclick=()=>{L.pace=n.dataset.pace,Fe()});let t=()=>{if(!L.playing&&L.t>=xe[L.scene].end-.01){dn();return}L.playing=!L.playing,L.playing&&(ii=1),Qt!==null&&!fn&&(Qt=null,k("note").hidden=!0),Fe()};k("play").onclick=t,k("again").onclick=()=>dn(),k("stepBack").onclick=n=>{n.currentTarget.getAttribute("aria-disabled")!=="true"&&rs(-(n.shiftKey?na:ea),n.shiftKey,!0)},k("stepFwd").onclick=n=>{n.currentTarget.getAttribute("aria-disabled")!=="true"&&rs(n.shiftKey?na:ea,n.shiftKey,!0)},k("share").textContent=Oh(),_p.addEventListener("change",()=>{k("share").classList.contains("copied")||(k("share").textContent=Oh())}),k("share").onclick=oy,k("firstTear").onclick=qh,Ih.addEventListener("change",Hh);let e=()=>{Ks&&(Ks=!1,Hh())};k("time").addEventListener("pointerdown",()=>{Ks=!0}),k("time").addEventListener("change",e),k("time").addEventListener("blur",e),addEventListener("pointerup",e),addEventListener("pointercancel",e),k("time").oninput=n=>{let s=xe[L.scene];ii=1,L.playing=!1,fn=!1,Qt=s.pace[0][0]+n.target.value/1e3*(s.end-s.pace[0][0]),Fe()},k("more").onclick=()=>{document.body.classList.contains("open")?zi(!0):(document.body.classList.add("open"),k("more").setAttribute("aria-expanded","true"),gi(),ra(Qt??L.t,!0))},k("closePanel").onclick=()=>zi(!0),k("closeInspect").onclick=dp,Je.addEventListener("change",()=>{Je.matches||(zi(),ra(Qt??L.t,!0))}),k("measure").onclick=Cy,k("exportCsv").onclick=kp,k("inspectPeak").onclick=()=>{k("inspectPeak").getAttribute("aria-disabled")!=="true"&&iu()},k("insNext").onclick=jp,k("resetHull").onclick=Cp,k("home").onclick=Vl,k("savePng").onclick=Gp,document.querySelectorAll("#materials button").forEach(n=>n.onclick=()=>{n.getAttribute("aria-disabled")!=="true"&&Ep(n.dataset.material)}),document.querySelectorAll("#angles button").forEach(n=>n.onclick=()=>jh(n.dataset.angle)),addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;if(n.key==="Escape"&&!n.defaultPrevented&&Je.matches&&!document.body.classList.contains("plain")&&document.body.classList.contains("open")){n.preventDefault(),zi(!0);return}if(n.key==="Escape"&&!n.defaultPrevented&&!document.body.classList.contains("plain")&&Xt){n.preventDefault(),dp();return}if((n.key==="ArrowLeft"||n.key==="ArrowRight")&&!n.defaultPrevented&&(n.target.id==="time"||!n.target.matches("input,select,textarea")&&!n.target.isContentEditable&&!n.target.closest('[role="radiogroup"],[role="slider"]'))){n.preventDefault(),rs((n.key==="ArrowRight"?1:-1)*(n.shiftKey?na:ea),n.shiftKey,!n.repeat);return}let s=n.key.toLowerCase(),r=n.target.matches("input,select,textarea")||n.target.isContentEditable;if(s==="o"&&!n.repeat&&(!r||n.target.matches("input[type=checkbox]"))&&ls(!L.orbitAuto),!r){if(n.key===" "){if(n.target.matches("button,summary"))return;n.preventDefault(),t()}s==="r"&&dn(),s==="t"&&qh(),s==="h"&&(document.body.classList.toggle("plain"),gi())}}),addEventListener("resize",gi),document.addEventListener("visibilitychange",()=>{document.hidden?sa():Pn()}),yp.addEventListener("change",n=>{tr=n.matches,tr&&ls(!1),Pn()}),pn.addEventListener("webglcontextlost",n=>{n.preventDefault(),qt.lost=!0,sa(),Up(),Zh("The graphics card dropped the page. Reload to continue.")})}async function Cy(){let i={...L};k("measure").disabled=!0,aa=!0;for(let t in qn)t.startsWith(L.scene)&&delete qn[t];for(let t of Object.keys(We))k("measure").textContent=`Measuring ${We[t].name.toLowerCase()}`,Object.assign(L,{tech:t,compare:!1,pace:"real",speed:60}),dn(),L.t=0,await new Promise(e=>{let n=performance.now(),s=()=>{L.t>4||performance.now()-n>25e3?e():setTimeout(s,100)};s()});aa=!1,Object.assign(L,{tech:i.tech,compare:i.compare,pace:i.pace,speed:i.speed}),k("measure").disabled=!1,k("measure").textContent="Measure all four",dn()}function om(){if(js=null,L.quality!=="auto"){gn=L.quality;return}let i=sy();gn=Lh||Je.matches||i>5?"low":i>1.9?"medium":"high"}try{om(),qt=new vl(pn,{low:gn==="low"}),Ey(),Vl(),dn(rp,rp!==null&&Qs&&/^-?\d+\.\d{2}$/.test(Qs.trim())?2:1),window.lab={state:L,stage:qt,costs:qn,scenarios:xe,get views(){return ut},get goal(){return Qt},firstTear:Xl,jumpFirstTear:qh,step:rs,restart:dn,resetHull:Cp,material:Ep,controls:Vl,angle:jh,cut:Bi,compareMode:Dp,swapCompare:Np,damageMetric:im,damageCsv:Bp,exportCsv:kp,loop:Pp,inspect:(i,t)=>i===void 0?Xt&&Gl()?Jr(Gl(),Xt.plate,tn(),$n()):null:my(i,t),inspectAt:kh,inspectPeak:iu,nextPeak:jp,cutaway(i,t,e){typeof i=="boolean"&&(L.cutaway=i),(t==="side"||t==="slice")&&(L.cutAxis=t),typeof e=="number"&&Number.isFinite(e)&&(L.cutDepth=Math.round(re(e,0,100))),Fe()},link:kl,savePng:Gp,get orbit(){return pe},tier:()=>gn,seek(i,t=1/30){for(;L.t<i-1e-6;){L.t=Math.min(i,L.t+t);for(let e of ut)e.run.bake&&e.run.bake(1e9),e.to(L.t)}L.playing=!1,Xh(0),Fe()},draw:Xh,sync:Fe,rebuild:Jh},Pn()}catch(i){console.error(i),Zh("This page needs WebGL 2 with float textures.")}
