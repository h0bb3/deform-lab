/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gu=0,oc=1,xu=2;var gr=1,_u=2,Ts=3,Kn=0,cn=1,mn=2,$i=0,Es=1,lc=2,cc=3,hc=4,Zi=5;var Ji=100,vu=101,yu=102,Mu=103,Su=104,io=200,kn=201,bu=202,wu=203,uc=204,Cs=205,Au=206,Tu=207,Eu=208,Cu=209,Ru=210,Pu=211,Iu=212,Lu=213,Du=214,wa=0,Aa=1,Ta=2,vs=3,Ea=4,Ca=5,Ra=6,Pa=7,dc=0,Nu=1,Uu=2,Dn=0,fc=1,pc=2,mc=3,gc=4,xc=5,_c=6,vc=7;var yc=300,Ki=301,Rs=302,so=303,ro=304,ys=1e3,Xn=1001,Ia=1002,qe=1003,Fu=1004;var xr=1005;var Be=1006,ao=1007;var zn=1008;var bn=1009,Mc=1010,Sc=1011,Ps=1012,oo=1013,gn=1014,wn=1015,An=1016,lo=1017,co=1018,Qi=1020,bc=35902,wc=35899,Ac=1021,Tc=1022,Tn=1023,li=1026,hi=1027,Ec=1028,ho=1029,Li=1030,uo=1031;var fo=1033,_r=33776,vr=33777,yr=33778,Mr=33779,po=35840,mo=35841,go=35842,xo=35843,_o=36196,vo=37492,yo=37496,Mo=37488,So=37489,Sr=37490,bo=37491,wo=37808,Ao=37809,To=37810,Eo=37811,Co=37812,Ro=37813,Po=37814,Io=37815,Lo=37816,Do=37817,No=37818,Uo=37819,Fo=37820,Oo=37821,Bo=36492,ko=36494,zo=36495,Vo=36283,Go=36284,br=36285,Ho=36286;var Qs=2300,La=2301,Sa=2302,jl=2303,tc=2400,ec=2401,nc=2402;var Ou=3200;var Cc=0,Bu=1,ui="",Mn="srgb",Wi="srgb-linear",js="linear",xe="srgb";var ba=7680;var ku=519,zu=512,Vu=513,Gu=514,wr=515,Hu=516,Wu=517,Rc=518,Pc=519,qu=35044,Ic=35048;var di="300 es",Pn=2e3,tr=2001;function Mp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=er("canvas");return i.style.display="block",i}var Hh={},Ms=null;function Lc(...i){let t="THREE."+i.shift();Ms?Ms("log",t,...i):console.log(t,...i)}function Yu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Yu(i);let t="THREE."+i.shift();if(Ms)Ms("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Yu(i);let t="THREE."+i.shift();if(Ms)Ms("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ks(...i){let t=i.join(" ");t in Hh||(Hh[t]=!0,Xt(...i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zu={[wa]:wa,[Ta]:Ra,[Ea]:Ea,[vs]:Ca,[Aa]:Aa,[Ra]:Ta,[Pa]:Pa,[Ca]:vs},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,Da=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function bp(i,t){return(i%t+t)%t}function Ll(i,t,e){return(1-e)*i+e*t}function Ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wp(i,t){if(t.constructor===Float32Array)return i;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ap(i,t){if(t.constructor===Float32Array)return i;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ee=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==p||u!==m){let f=l*d+c*p+u*m+h*_;f<0&&(d=-d,p=-p,m=-m,_=-_,f=-f);let g=1-o;if(f<.9995){let v=Math.acos(f),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+p*o,u=u*g+m*o,h=h*g+_*o}else{l=l*g+d*o,c=c*g+p*o,u=u*g+m*o,h=h*g+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*p-c*d,t[e+1]=l*m+u*d+c*h-o*p,t[e+2]=c*m+u*p+o*d-l*h,t[e+3]=u*m-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"YZX":this._x=d*u*h+c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h-d*p*m;break;case"XZY":this._x=d*u*h-c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h+d*p*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new q,Wh=new en,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],m=n[8],_=s[0],f=s[3],g=s[6],v=s[1],M=s[4],y=s[7],b=s[2],S=s[5],x=s[8];return r[0]=a*_+o*v+l*b,r[3]=a*f+o*M+l*S,r[6]=a*g+o*y+l*x,r[1]=c*_+u*v+h*b,r[4]=c*f+u*M+h*S,r[7]=c*g+u*y+h*x,r[2]=d*_+p*v+m*b,r[5]=d*f+p*M+m*S,r[8]=d*g+p*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,m=e*h+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Zt,qh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tp(){let i={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wi]:{primaries:t,whitePoint:n,transfer:js,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var ce=Tp();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=er("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Cp=0,Fl=new q,ln=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=Be,a=zn,o=Tn,l=bn,c=i.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ar(),this.name="",this.source=new Ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=yc;ln.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],m=l[9],_=l[2],f=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,b=(g+1)/2,S=(u+d)/4,x=(h+_)/4,w=(m+f)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((f-m)*(f-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nr=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,h,d,p,m,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,p,m,_,f)}set(t,e,n,s,r,a,o,l,c,u,h,d,p,m,_,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=m,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*h,m=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,m=c*u,_=c*h;e[0]=d+_*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,m=c*u,_=c*h;e[0]=d-_*o,e[4]=-a*h,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*h,m=o*u,_=o*h;e[0]=l*u,e[4]=m*c-p,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=m*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+m,e[10]=d-_*h}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=a*u,e[9]=p*h-m,e[2]=m*h-p,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Pp)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),vi.crossVectors(n,vn),vi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),vi.crossVectors(n,vn)),vi.normalize(),Qr.crossVectors(vn,vi),s[0]=vi.x,s[4]=Qr.x,s[8]=vn.x,s[1]=vi.y,s[5]=Qr.y,s[9]=vn.y,s[2]=vi.z,s[6]=Qr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],m=n[2],_=n[6],f=n[10],g=n[14],v=n[3],M=n[7],y=n[11],b=n[15],S=s[0],x=s[4],w=s[8],R=s[12],E=s[1],D=s[5],C=s[9],N=s[13],I=s[2],z=s[6],V=s[10],G=s[14],j=s[3],X=s[7],Q=s[11],U=s[15];return r[0]=a*S+o*E+l*I+c*j,r[4]=a*x+o*D+l*z+c*X,r[8]=a*w+o*C+l*V+c*Q,r[12]=a*R+o*N+l*G+c*U,r[1]=u*S+h*E+d*I+p*j,r[5]=u*x+h*D+d*z+p*X,r[9]=u*w+h*C+d*V+p*Q,r[13]=u*R+h*N+d*G+p*U,r[2]=m*S+_*E+f*I+g*j,r[6]=m*x+_*D+f*z+g*X,r[10]=m*w+_*C+f*V+g*Q,r[14]=m*R+_*N+f*G+g*U,r[3]=v*S+M*E+y*I+b*j,r[7]=v*x+M*D+y*z+b*X,r[11]=v*w+M*C+y*V+b*Q,r[15]=v*R+M*N+y*G+b*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],m=t[3],_=t[7],f=t[11],g=t[15],v=l*p-c*d,M=o*p-c*h,y=o*d-l*h,b=a*p-c*u,S=a*d-l*u,x=a*h-o*u;return e*(_*v-f*M+g*y)-n*(m*v-f*b+g*S)+s*(m*M-_*b+g*x)-r*(m*y-_*S+f*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],m=t[12],_=t[13],f=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,y=e*c-r*a,b=n*l-s*o,S=n*c-r*o,x=s*c-r*l,w=u*_-h*m,R=u*f-d*m,E=u*g-p*m,D=h*f-d*_,C=h*g-p*_,N=d*g-p*f,I=v*N-M*C+y*D+b*E-S*R+x*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(o*N-l*C+c*D)*z,t[1]=(s*C-n*N-r*D)*z,t[2]=(_*x-f*S+g*b)*z,t[3]=(d*S-h*x-p*b)*z,t[4]=(l*E-a*N-c*R)*z,t[5]=(e*N-s*E+r*R)*z,t[6]=(f*y-m*x-g*M)*z,t[7]=(u*x-d*y+p*M)*z,t[8]=(a*C-o*E+c*w)*z,t[9]=(n*E-e*C-r*w)*z,t[10]=(m*S-_*y+g*v)*z,t[11]=(h*y-u*S-p*v)*z,t[12]=(o*R-a*D-l*w)*z,t[13]=(e*D-n*R+s*w)*z,t[14]=(_*M-m*b-f*v)*z,t[15]=(u*b-h*M+d*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,m=r*h,_=a*u,f=a*h,g=o*h,v=l*c,M=l*u,y=l*h,b=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*b,s[1]=(p+y)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(d+g))*S,s[6]=(f+v)*S,s[7]=0,s[8]=(m+M)*x,s[9]=(f-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,u=1/o,h=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===tr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Pn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===tr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new q,Un=new ve,Rp=new q(0,0,0),Pp=new q(1,1,1),vi=new q,Qr=new q,vn=new q,Yh=new ve,$h=new en,wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,Zh=new q,os=new en,ni=new ve,jr=new q,Xs=new q,Lp=new q,Dp=new en,Jh=new q(1,0,0),Kh=new q(0,1,0),Qh=new q(0,0,1),jh={type:"added"},Np={type:"removed"},ls={type:"childadded",child:null},Ol={type:"childremoved",child:null},pn=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new wi,n=new en,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Zt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Xs,jr,this.up):ni.lookAt(jr,Xs,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ni),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),ls.child=t,this.dispatchEvent(ls),ls.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new q(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,n),g=this._getHandJoint(c,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=bp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Bl(a,r,t+1/3),this.g=Bl(a,r,t),this.b=Bl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ce.workingToColorSpace(tn.copy(this),t),Math.round(he(tn.r*255,0,255))*65536+Math.round(he(tn.g*255,0,255))*256+Math.round(he(tn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Mn){ce.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(ta);let n=Ll(yi.h,ta.h,e),s=Ll(yi.s,ta.s,e),r=Ll(yi.l,ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ue;ue.NAMES=Ku;var In=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new q,ii=new q,kl=new q,si=new q,cs=new q,hs=new q,tu=new q,zl=new q,Vl=new q,Gl=new q,Hl=new ye,Wl=new ye,ql=new ye,qn=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ii.subVectors(n,e),kl.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(ii),l=Fn.dot(kl),c=ii.dot(ii),u=ii.dot(kl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hl.setScalar(0),Wl.setScalar(0),ql.setScalar(0),Hl.fromBufferAttribute(t,e),Wl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Wl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ii.subVectors(t,e),Fn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,n),hs.subVectors(r,n),zl.subVectors(t,n);let l=cs.dot(zl),c=hs.dot(zl);if(l<=0&&c<=0)return e.copy(n);Vl.subVectors(t,s);let u=cs.dot(Vl),h=hs.dot(Vl);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(cs,a);Gl.subVectors(t,r);let p=cs.dot(Gl),m=hs.dot(Gl);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(hs,o);let f=u*m-p*h;if(f<=0&&h-u>=0&&p-m>=0)return tu.subVectors(r,s),o=(h-u)/(h-u+(p-m)),e.copy(s).addScaledVector(tu,o);let g=1/(f+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),na.subVectors(this.max,Ys),us.subVectors(t.a,Ys),ds.subVectors(t.b,Ys),fs.subVectors(t.c,Ys),Mi.subVectors(ds,us),Si.subVectors(fs,ds),ki.subVectors(us,fs);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-ki.z,ki.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,ki.z,0,-ki.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-ki.y,ki.x,0];return!Xl(e,us,ds,fs,na)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,us,ds,fs,na))?!1:(ia.crossVectors(Mi,Si),e=[ia.x,ia.y,ia.z],Xl(e,us,ds,fs,na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new q,new q,new q,new q,new q,new q,new q,new q],On=new q,ea=new Ai,us=new q,ds=new q,fs=new q,Mi=new q,Si=new q,ki=new q,Ys=new q,na=new q,ia=new q,zi=new q;function Xl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),u=n.dot(zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ne=new q,sa=new ee,Fp=0,Ee=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qu,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ap(t,this.array)}};var ir=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sr=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Op=new Ai,$s=new q,Yl=new q,$n=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Yl)),this.expandByPoint($s.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bp=0,Rn=new ve,$l=new pn,ps=new q,yn=new Ai,Zs=new Ai,We=new q,Fe=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mp(t)?sr:ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(yn.min,Zs.min),yn.expandByPoint(We),We.addVectors(yn.max,Zs.max),yn.expandByPoint(We)):(yn.expandByPoint(Zs.min),yn.expandByPoint(Zs.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)We.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(t,c),We.add(ps)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new q,l[R]=new q;let u=new q,h=new q,d=new q,p=new ee,m=new ee,_=new ee,f=new q,g=new q;function v(R,E,D){c[R]=c[E]=c[D]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,D),h.sub(u),d.sub(u),m.sub(p),_.sub(p);let C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(f.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(C),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(C),o[R].add(f),o[E].add(f),o[D].add(f),l[R].add(g),l[E].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,E=M.length;R<E;++R){let D=M[R],C=D.start,N=D.count;for(let I=C,z=C+N;I<z;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new q,b=new q,S=new q,x=new q;function w(R){S.fromBufferAttribute(s,R),x.copy(S);let E=o[R];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),b.crossVectors(x,E);let C=b.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,E=n.count;R<E;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,h=new q;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,m=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let g=0;g<u;g++)d[m++]=c[p++]}return new Ee(d,u,h)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zl=new q,kp=new q,zp=new Zt,Bn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zl.subVectors(n,e).cross(kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zp.getNormalMatrix(t),s=this.coplanarPoint(Zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vp=0,ci=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Es,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=Cs,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ai=new q,Jl=new q,ra=new q,aa=new q,qi=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jl.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ra),o=aa.dot(this.direction),l=-aa.dot(ra),c=aa.lengthSq(),u=Math.abs(1-a*a),h,d,p,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Jl).addScaledVector(ra,d),p}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,_=e.y-a.y,f=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(u),x,w,R,E,D,C,N,I,z,V,G,j;if(y>=b&&y>=S?(R=l,C=h,z=m,j=g,l>=0?(x=c,w=u,E=d,D=p,N=_,I=f,V=v,G=M):(x=u,w=c,E=p,D=d,N=f,I=_,V=M,G=v)):b>=S?(R=c,C=d,z=_,j=v,c>=0?(x=u,w=l,E=p,D=h,N=f,I=m,V=M,G=g):(x=l,w=u,E=h,D=p,N=m,I=f,V=g,G=M)):(R=u,C=p,z=f,j=M,u>=0?(x=l,w=c,E=h,D=d,N=m,I=_,V=g,G=v):(x=c,w=l,E=d,D=h,N=_,I=m,V=v,G=g)),R===0)return null;let X=x/R,Q=w/R,U=1/R,B=E-X*C,et=D-Q*C,W=N-X*z,rt=I-Q*z,it=V-X*j,H=G-Q*j,K=it*rt-H*W,dt=B*H-et*it,ut=W*et-rt*B;if(s){if(K<0||dt<0||ut<0)return null}else if((K<0||dt<0||ut<0)&&(K>0||dt>0||ut>0))return null;let lt=K+dt+ut;if(lt===0)return null;let ft=U*(K*C+dt*z+ut*j);return(lt>0?ft<0:ft>0)?null:this.at(ft/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oa=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},eu=new ve,Vi=new qi,oa=new $n,nu=new q,la=new q,ca=new q,ha=new q,Kl=new q,ua=new q,iu=new q,da=new q,$e=class extends pn{constructor(t=new Fe,e=new Oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Kl.fromBufferAttribute(h,t),a?ua.addScaledVector(Kl,u):ua.addScaledVector(Kl.sub(e),u))}e.add(ua)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(oa.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(oa,nu)===null||Vi.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=a[f.materialIndex],v=Math.max(f.start,p.start),M=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let y=v,b=M;y<b;y+=3){let S=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);s=fa(this,g,t,n,c,u,h,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=m,g=_;f<g;f+=3){let v=o.getX(f),M=o.getX(f+1),y=o.getX(f+2);s=fa(this,a,t,n,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=a[f.materialIndex],v=Math.max(f.start,p.start),M=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let y=v,b=M;y<b;y+=3){let S=y,x=y+1,w=y+2;s=fa(this,g,t,n,c,u,h,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=m,g=_;f<g;f+=3){let v=f,M=f+1,y=f+2;s=fa(this,a,t,n,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Gp(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Kn,o),l===null)return null;da.copy(o),da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(da);return c<e.near||c>e.far?null:{distance:c,point:da.clone(),object:i}}function fa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let u=Gp(i,t,e,n,la,ca,ha,iu);if(u){let h=new q;qn.getBarycoord(iu,la,ca,ha,h),s&&(u.uv=qn.getInterpolatedAttribute(s,o,l,c,h,new ee)),r&&(u.uv1=qn.getInterpolatedAttribute(r,o,l,c,h,new ee)),a&&(u.normal=qn.getInterpolatedAttribute(a,o,l,c,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new q,materialIndex:0};qn.getNormal(la,ca,ha,d.normal),u.face=d,u.barycoord=h}return u}var Ti=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,u=qe,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Gi=new $n,Hp=new ee(.5,.5),pa=new q,Xi=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],m=r[8],_=r[9],f=r[10],g=r[11],v=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,p-u,g-m,b-v).normalize(),s[1].setComponents(c+a,p+u,g+m,b+v).normalize(),s[2].setComponents(c+o,p+h,g+_,b+M).normalize(),s[3].setComponents(c-o,p-h,g-_,b-M).normalize(),n)s[4].setComponents(l,d,f,y).normalize(),s[5].setComponents(c-l,p-d,g-f,b-y).normalize();else if(s[4].setComponents(c-l,p-d,g-f,b-y).normalize(),e===Pn)s[5].setComponents(c+l,p+d,g+f,b+y).normalize();else if(e===tr)s[5].setComponents(l,d,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=Hp.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new ve,Ba=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ka=class extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},za=new q,Va=new q,ru=new ve,Js=new qi,ma=new $n,Ql=new q,au=new q,Ga=class extends pn{constructor(t=new Fe,e=new ka){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)za.fromBufferAttribute(e,s-1),Va.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=za.distanceTo(Va);t.setAttribute("lineDistance",new Oe(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;ru.copy(s).invert(),Js.copy(t.ray).applyMatrix4(ru);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=p,f=m-1;_<f;_+=c){let g=u.getX(_),v=u.getX(_+1),M=ga(this,t,Js,l,g,v,_);M&&e.push(M)}if(this.isLineLoop){let _=u.getX(m-1),f=u.getX(p),g=ga(this,t,Js,l,_,f,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=p,f=m-1;_<f;_+=c){let g=ga(this,t,Js,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=ga(this,t,Js,l,m-1,p,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ga(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),e.distanceSqToSegment(za,Va,Ql,au)>n)return;Ql.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ql);if(!(c<t.near||c>t.far))return{distance:c,point:au.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ar=class extends Ga{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ha=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ou=new ve,ic=new qi,xa=new $n,_a=new q,or=class extends pn{constructor(t=new Fe,e=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;ou.copy(s).invert(),ic.copy(t.ray).applyMatrix4(ou);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,_=p;m<_;m++){let f=c.getX(m);_a.fromBufferAttribute(h,f),lu(_a,f,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=d,_=p;m<_;m++)_a.fromBufferAttribute(h,m),lu(_a,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lu(i,t,e,n,s,r,a){let o=ic.distanceSqToPoint(i);if(o<e){let l=new q;ic.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var lr=class extends ln{constructor(t=[],e=Ki,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cr=class extends ln{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends ln{constructor(t,e,n=gn,s,r,a,o=qe,l=qe,c,u=li,h=1){if(u!==li&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hr=class extends Ln{constructor(t,e=gn,n=Ki,s,r,a=qe,o=qe,l,c=li){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ur=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ei=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2));function m(_,f,g,v,M,y,b,S,x,w,R){let E=y/x,D=b/w,C=y/2,N=b/2,I=S/2,z=x+1,V=w+1,G=0,j=0,X=new q;for(let Q=0;Q<V;Q++){let U=Q*D-N;for(let B=0;B<z;B++){let et=B*E-C;X[_]=et*v,X[f]=U*M,X[g]=I,c.push(X.x,X.y,X.z),X[_]=0,X[f]=0,X[g]=S>0?1:-1,u.push(X.x,X.y,X.z),h.push(B/x),h.push(1-Q/w),G+=1}}for(let Q=0;Q<w;Q++)for(let U=0;U<x;U++){let B=d+U+z*Q,et=d+U+z*(Q+1),W=d+(U+1)+z*(Q+1),rt=d+(U+1)+z*Q;l.push(B,et,rt),l.push(et,W,rt),j+=6}o.addGroup(p,j,R),p+=j,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yi=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,p=[],m=[],_=[],f=[];for(let g=0;g<u;g++){let v=g*d-a;for(let M=0;M<c;M++){let y=M*h-r;m.push(y,-v,0),_.push(0,0,1),f.push(M/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),b=v+1+c*(g+1),S=v+1+c*g;p.push(M,y,S),p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=ji(i[e]);for(let s in n)t[s]=n[s]}return t}function cu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Qu={clone:ji,merge:nn},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jn=class extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wa=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ec:r=t,o=2*e-n;break;case nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:a=t,l=2*n-e;break;case nc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,f=_*m,g=-d*f+2*d*_-d*m,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-p)*f+(1.5+p)*_+.5*m,y=p*f-p*_;for(let b=0;b!==o;++b)r[b]=g*a[u+b]+v*a[c+b]+M*a[l+b]+y*a[h+b];return r}},Ya=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},$a=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-e)/(s-e),_=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*m;return r}let d=o*2,p=t-1;for(let m=0;m!==o;++m){let _=a[c+m],f=a[l+m],g=p*d+m*2,v=h[g],M=h[g+1],y=t*d+m*2,b=u[y],S=u[y+1],x=$p(n,e,v,b,s);r[m]=ju(x,_,M,S,f)}return r}};function ju(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $p(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ju(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),va(t.settings)&&(n.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break;case jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;va(this.settings)&&(hu(this.settings.inTangents,t),hu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;va(this.settings)&&(uu(this.settings.inTangents,t),uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let m=0;m!==n;++m){let _=e[h+m];if(_!==e[d+m]||_!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=La;var Ri=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Qs;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="number";var Qa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Qs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var to=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new to,eo=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=new q,Ma=new en,Wn=new q,fr=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ya,Ma,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ya,Ma,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new q,du=new ee,fu=new ee,on=class extends fr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,du,fu),e.subVectors(fu,du)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ii=class extends fr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pr=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gs=-90,xs=1,As=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(gs,xs,t,e);s.layers=this.layers,this.add(s);let r=new on(gs,xs,t,e);r.layers=this.layers,this.add(r);let a=new on(gs,xs,t,e);a.layers=this.layers,this.add(a);let o=new on(gs,xs,t,e);o.layers=this.layers,this.add(o);let l=new on(gs,xs,t,e);l.layers=this.layers,this.add(l);let c=new on(gs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},no=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uc="\\[\\]\\.:\\/",Zp=new RegExp("["+Uc+"]","g"),Fc="[^"+Uc+"]",Jp="[^"+Uc.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Qp=/(WCOD+)?/.source.replace("WCOD",Jp),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),em=new RegExp("^"+Kp+Qp+jp+tm+"$"),nm=["material","materials","bones","map"],sc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(t){let e=em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=sc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rv=new Float32Array(1);var pu=new ve,mr=class{constructor(t,e,n=0,s=1/0){this.ray=new qi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pu),this}intersectObject(t,e=!0,n=[]){return rc(t,this,n,e),n.sort(mu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rc(t[s],this,n,e);return n.sort(mu),n}};function mu(i,t){return i.distance-t.distance}function rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rc(r[a],t,e,!0)}}var ac=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Oc(i,t,e,n){let s=im(n);switch(e){case Ac:return i*t;case Ec:return i*t/s.components*s.byteLength;case ho:return i*t/s.components*s.byteLength;case Li:return i*t*2/s.components*s.byteLength;case uo:return i*t*2/s.components*s.byteLength;case Tc:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case fo:return i*t*4/s.components*s.byteLength;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:case xo:return Math.max(i,16)*Math.max(t,8)/4;case po:case go:return Math.max(i,8)*Math.max(t,8)/2;case _o:case vo:case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case Sr:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bo:case ko:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vo:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case br:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(i){switch(i){case bn:case Mc:return{byteLength:1,components:1};case Ps:case Sc:case An:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case gn:case oo:case wn:return{byteLength:4,components:1};case bc:case wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rm(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){let m=h[d],_=h[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let _=h[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform float backgroundBlurriness;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,d0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,p0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,C0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,L0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:am,alphahash_pars_fragment:om,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:fm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:xm,bsdfs:_m,iridescence_fragment:vm,bumpmap_pars_fragment:ym,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:wm,color_fragment:Am,color_pars_fragment:Tm,color_pars_vertex:Em,color_vertex:Cm,common:Rm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Nm,colorspace_fragment:Um,colorspace_pars_fragment:Fm,envmap_fragment:Om,envmap_common_pars_fragment:Bm,envmap_pars_fragment:km,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Km,envmap_vertex:Vm,fog_vertex:Gm,fog_pars_vertex:Hm,fog_fragment:Wm,fog_pars_fragment:qm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:Ym,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Zm,lights_pars_begin:Jm,lights_toon_fragment:Qm,lights_toon_pars_fragment:jm,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:_g,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:wg,normal_pars_fragment:Ag,normal_pars_vertex:Tg,normal_vertex:Eg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ng,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Wg,skinbase_vertex:qg,skinning_pars_vertex:Xg,skinning_vertex:Yg,skinnormal_vertex:$g,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:Kg,tonemapping_pars_fragment:Qg,transmission_fragment:jg,transmission_pars_fragment:t0,uv_pars_fragment:e0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:s0,background_vert:r0,background_frag:a0,backgroundCube_vert:o0,backgroundCube_frag:l0,cube_vert:c0,cube_frag:h0,depth_vert:u0,depth_frag:d0,distance_vert:f0,distance_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:x0,linedashed_frag:_0,meshbasic_vert:v0,meshbasic_frag:y0,meshlambert_vert:M0,meshlambert_frag:S0,meshmatcap_vert:b0,meshmatcap_frag:w0,meshnormal_vert:A0,meshnormal_frag:T0,meshphong_vert:E0,meshphong_frag:C0,meshphysical_vert:R0,meshphysical_frag:P0,meshtoon_vert:I0,meshtoon_frag:L0,points_vert:D0,points_frag:N0,shadow_vert:U0,shadow_frag:F0,sprite_vert:O0,sprite_frag:B0},Rt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},jn={basic:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:nn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:nn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:nn([Rt.points,Rt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:nn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:nn([Rt.common,Rt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:nn([Rt.sprite,Rt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:nn([Rt.common,Rt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:nn([Rt.lights,Rt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};jn.physical={uniforms:nn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Wo={r:0,b:0,g:0},k0=new ve,bd=new Zt;bd.set(-1,0,0,0,1,0,0,0,1);function z0(i,t,e,n,s,r){let a=new ue(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function m(v){let M=!1,y=p(v);y===null?f(a,o):y&&y.isColor&&(f(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,M){let y=p(M);y&&y.isCubeTexture?(c===void 0&&(c=new $e(new Ei(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:ji(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bd),c.material.toneMapped=ce.getTransfer(y.colorSpace)!==xe,(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $e(new Yi(2,2),new Zn({name:"BackgroundMaterial",uniforms:ji(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ce.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,M){v.getRGB(Wo,Nc(i)),e.buffers.color.setClear(Wo.r,Wo.g,Wo.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:m,addToRenderList:_,dispose:g}}function V0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,C,N,I,z){let V=!1,G=h(D,I,N,C);r!==G&&(r=G,c(r.object)),V=p(D,I,N,z),V&&m(D,I,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(D,C,N,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,C,N,I){let z=I.wireframe===!0,V=n[C.id];V===void 0&&(V={},n[C.id]=V);let G=D.isInstancedMesh===!0?D.id:0,j=V[G];j===void 0&&(j={},V[G]=j);let X=j[N.id];X===void 0&&(X={},j[N.id]=X);let Q=X[z];return Q===void 0&&(Q=d(l()),X[z]=Q),Q}function d(D){let C=[],N=[],I=[];for(let z=0;z<e;z++)C[z]=0,N[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:I,object:D,attributes:{},index:null}}function p(D,C,N,I){let z=r.attributes,V=C.attributes,G=0,j=N.getAttributes();for(let X in j)if(j[X].location>=0){let U=z[X],B=V[X];if(B===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),U===void 0||U.attribute!==B||B&&U.data!==B.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function m(D,C,N,I){let z={},V=C.attributes,G=0,j=N.getAttributes();for(let X in j)if(j[X].location>=0){let U=V[X];U===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(U=D.instanceColor));let B={};B.attribute=U,U&&U.data&&(B.data=U.data),z[X]=B,G++}r.attributes=z,r.attributesNum=G,r.index=I}function _(){let D=r.newAttributes;for(let C=0,N=D.length;C<N;C++)D[C]=0}function f(D){g(D,0)}function g(D,C){let N=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;N[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),z[D]!==C&&(i.vertexAttribDivisor(D,C),z[D]=C)}function v(){let D=r.newAttributes,C=r.enabledAttributes;for(let N=0,I=C.length;N<I;N++)C[N]!==D[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function M(D,C,N,I,z,V,G){G===!0?i.vertexAttribIPointer(D,C,N,z,V):i.vertexAttribPointer(D,C,N,I,z,V)}function y(D,C,N,I){_();let z=I.attributes,V=N.getAttributes(),G=C.defaultAttributeValues;for(let j in V){let X=V[j];if(X.location>=0){let Q=z[j];if(Q===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let U=Q.normalized,B=Q.itemSize,et=t.get(Q);if(et===void 0)continue;let W=et.buffer,rt=et.type,it=et.bytesPerElement,H=rt===i.INT||rt===i.UNSIGNED_INT||Q.gpuType===oo;if(Q.isInterleavedBufferAttribute){let K=Q.data,dt=K.isInterleavedBuffer===!0?K.stride:K.itemSize,ut=Q.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt,K.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<X.locationSize;lt++)f(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let lt=0;lt<X.locationSize;lt++)M(X.location+lt,B/X.locationSize,rt,U,dt*it,(ut+B/X.locationSize*lt)*it,H)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<X.locationSize;K++)g(X.location+K,Q.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<X.locationSize;K++)f(X.location+K);i.bindBuffer(i.ARRAY_BUFFER,W);for(let K=0;K<X.locationSize;K++)M(X.location+K,B/X.locationSize,rt,U,B*it,B/X.locationSize*K*it,H)}}else if(G!==void 0){let U=G[j];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(X.location,U);break;case 3:i.vertexAttrib3fv(X.location,U);break;case 4:i.vertexAttrib4fv(X.location,U);break;default:i.vertexAttrib1fv(X.location,U)}}}}v()}function b(){R();for(let D in n){let C=n[D];for(let N in C){let I=C[N];for(let z in I){let V=I[z];for(let G in V)u(V[G].object),delete V[G];delete I[z]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let C=n[D.id];for(let N in C){let I=C[N];for(let z in I){let V=I[z];for(let G in V)u(V[G].object),delete V[G];delete I[z]}}delete n[D.id]}function x(D){for(let C in n){let N=n[C];for(let I in N){let z=N[I];if(z[D.id]===void 0)continue;let V=z[D.id];for(let G in V)u(V[G].object),delete V[G];delete z[D.id]}}}function w(D){for(let C in n){let N=n[C],I=D.isInstancedMesh===!0?D.id:0,z=N[I];if(z!==void 0){for(let V in z){let G=z[V];for(let j in G)u(G[j].object),delete G[j];delete z[V]}delete N[I],Object.keys(N).length===0&&delete n[C]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function G0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Tn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bn&&x!==wn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:S}}function W0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!f)r?u(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=u(m,d,M,p);for(let b=0;b!==M;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,m){let _=h!==null?h.length:0,f=null;if(_!==0){if(f=l.value,m!==!0||f===null){let g=p+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<g)&&(f=new Float32Array(g));for(let M=0,y=p;M!==_;++M,y+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var Cr=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:$i});r.uniforms.tEquirect.value=e;let a=new $e(s,r),o=e.minFilter;return e.minFilter===zn&&(e.minFilter=Be),new As(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ed=256,q0=3,X0=20,wd=256,Ad=16,Y0=3,$0=new q,Z0=new ue,Xo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new As(1,10,null),this._boxMesh=new $e(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Z0));let f=new As(n,s,u);return f.position.copy(o),f.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,Ju(t))}_fromTexture(t,e){t.mapping===Ki||t.mapping===Rs?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nd(t,!1,!1),n=Math.log2(t)-q0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ki||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J0(),this._integrationMaterial=K0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Y0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nd(i,t,e){return new Cr(i,{minFilter:zn,generateMipmaps:t,type:An,colorSpace:Wi,depthBuffer:e})}function Rr(i,t,e){return new Zn({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:cn,blending:$i,depthTest:!1,depthWrite:!1})}function J0(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function K0(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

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
	`)}function Q0(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X0}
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
	`)}function id(){return Rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(){return Rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===so||p===ro)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Cr(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===so||p===ro,_=p===Ki||p===Rs;if(m||_){let f=e.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Xo(i)),f=m?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let v=d.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Xo(i)),f=m?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===so?d.mapping=Ki:p===ro&&(d.mapping=Rs),d}function l(d){let p=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function tx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function ex(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(m){let _=m.attributes;for(let f in _)t.update(_[f],i.ARRAY_BUFFER)}function h(m){let _=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let v=_!==null?_.array.length:f.array.length/3-1,M=f.count>=65535?sr:ir,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(_!==null){let x=_.array;g=_.version;for(let w=0,R=0;w<v;w+=3){let E=x[w+0],D=x[w+1],C=x[w+2];b[R++]=E,b[R++]=D,b[R++]=D,b[R++]=C,b[R++]=C,b[R++]=E}}else{g=f.version;for(let x=0,w=0;x<v;x+=3){let R=x+0,E=x+1,D=x+2;b[w++]=R,b[w++]=E,b[w++]=E,b[w++]=D,b[w++]=D,b[w++]=R}}y.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,y)}function d(m){let _=r.get(m);if(_){let f=m.index;f!==null&&_.version<f.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function nx(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*a,p),e.update(d,n,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let _=0;for(let f=0;f<p;f++)_+=d[f];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ix(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sx(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*h),x=new nr(S,y,b,h);x.type=wn,x.needsUpdate=!0;let w=M*4;for(let E=0;E<h;E++){let D=f[E],C=g[E],N=v[E],I=y*b*4*E;for(let z=0;z<D.count;z++){let V=z*w;p===!0&&(s.fromBufferAttribute(D,z),S[I+V+0]=s.x,S[I+V+1]=s.y,S[I+V+2]=s.z,S[I+V+3]=0),m===!0&&(s.fromBufferAttribute(C,z),S[I+V+4]=s.x,S[I+V+5]=s.y,S[I+V+6]=s.z,S[I+V+7]=0),_===!0&&(s.fromBufferAttribute(N,z),S[I+V+8]=s.x,S[I+V+9]=s.y,S[I+V+10]=s.z,S[I+V+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new ee(y,b)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function rx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var ax={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[vc]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function ox(i,t,e,n,s,r){let a=new Ue(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Fe;u.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let h=new Jn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(u,h),p=new Ii(-1,1,1,-1,0,1),m=null,_=null,f=!1,g,v=null,M=[],y=!1;this.setSize=function(b,S){a.setSize(b,S),o!==null&&o.setSize(b,S),l!==null&&l.setSize(b,S);for(let x=0;x<M.length;x++){let w=M[x];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let S=a.width,x=a.height;M.length>0&&o===null&&(o=new Ue(S,x,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(S,x,{type:An,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ln(S,x),r===!0&&(c.format=hi,c.type=Qi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<M.length;R++){let E=M[R];E.setSize&&E.setSize(S,x),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,S){if(f||b.toneMapping===Dn&&M.length===0)return!1;if(v=S,S!==null){let x=S.width,w=S.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Dn,!0},this.hasRenderPass=function(){return y},this.end=function(b,S){b.toneMapping=g,f=!0;let x=a,w=o;for(let R=0;R<M.length;R++){let E=M[R];E.enabled!==!1&&(E.render(b,w,x,S),E.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,h.defines={},ce.getTransfer(m)===xe&&(h.defines.SRGB_TRANSFER="");let R=ax[_];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(d,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Td=new ln,Ed=new Ln(1,1),Cd=new hr(1),Rd=new nr,Pd=new Fa,Id=new lr,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=ad[t];e===void 0&&(e=new Int32Array(t),ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),ze(e,n)}}function fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),ze(e,n)}}function px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),ze(e,n)}}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Zo(i){return i.version===0&&(i.compareFunction=Pc,i.needsUpdate=!0),i}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zo(Ed):r=Td,e.setTexture2D(t||r,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pd,s)}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zo(Cd):r=Id,e.setTextureCube(t||r,s)}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rd,s)}function Ex(i){switch(i){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return _x;case 5125:return vx;case 36294:return yx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Tx}}function Cx(i,t){i.uniform1fv(this.addr,t)}function Rx(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function Px(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function Ix(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Lx(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dx(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nx(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ux(i,t){i.uniform1iv(this.addr,t)}function Fx(i,t){i.uniform2iv(this.addr,t)}function Ox(i,t){i.uniform3iv(this.addr,t)}function Bx(i,t){i.uniform4iv(this.addr,t)}function kx(i,t){i.uniform1uiv(this.addr,t)}function zx(i,t){i.uniform2uiv(this.addr,t)}function Vx(i,t){i.uniform3uiv(this.addr,t)}function Gx(i,t){i.uniform4uiv(this.addr,t)}function Hx(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zo(Ed):a=Td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Wx(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pd,r[a])}function qx(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zo(Cd):a=Id;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Xx(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rd,r[a])}function Yx(i){switch(i){case 5126:return Cx;case 35664:return Rx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return kx;case 36294:return zx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Xx}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ex(e.type)}},Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yx(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function hd(i,t){i.seq.push(t),i.map[t.id]=t}function $x(i,t,e){let n=i.name,s=n.length;for(Bc.lastIndex=0;;){let r=Bc.exec(n),a=Bc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hd(e,c===void 0?new zc(o,i,t):new Vc(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Gc(o),hd(e,h)),e=h}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$x(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zx=37297,Jx=0;function Kx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var dd=new Zt;function Qx(i){ce._getMatrix(dd,ce.workingColorSpace,i);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case js:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Kx(i.getShaderSource(t),o)}else return r}function jx(i,t){let e=Qx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t_={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[_c]:"AgX",[vc]:"Neutral",[xc]:"Custom"};function e_(i,t){let e=t_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qo=new q;function n_(){ce.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function s_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Er(i){return i!==""}function pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(a_,o_)}function o_(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hc(e)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(l_,c_)}function c_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var h_={[gr]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function u_(i){return h_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d_={[Rs]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p_={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Nu]:"ENVMAP_BLENDING_MIX",[Uu]:"ENVMAP_BLENDING_ADD"};function m_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p_[i.combine]||"ENVMAP_BLENDING_NONE"}function g_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=u_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=f_(e),h=m_(e),d=i_(e),p=s_(r),m=s.createProgram(),_,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Er).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Er).join(`
`),f.length>0&&(f+=`
`)):(_=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),f=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Dn?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,jx("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),a=Hc(a),a=pd(a,e),a=md(a,e),o=Hc(o),o=pd(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===di?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===di?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=g+_+a,M=g+f+o,y=ud(s,s.VERTEX_SHADER,v),b=ud(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(b)||"",I=D.trim(),z=C.trim(),V=N.trim(),G=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,b);else{let X=fd(s,y,"vertex"),Q=fd(s,b,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+X+`
`+Q)}else I!==""?Xt("WebGLProgram: Program Info Log:",I):(z===""||V==="")&&(j=!1);j&&(E.diagnostics={runnable:G,programLog:I,vertexShader:{log:z,prefix:_},fragmentShader:{log:V,prefix:f}})}s.deleteShader(y),s.deleteShader(b),x=new Is(s,m),w=r_(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,Zx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var x_=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qc(t),e.set(t,n)),n}},qc=class{constructor(t){this.id=x_++,this.code=t,this.usedTimes=0}};function __(i){return i===Li||i===Sr||i===br}function v_(i,t,e,n,s,r){let a=new bs,o=new Wc,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,R,E,D,C){let N=E.fog,I=D.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||z,V),j=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,U=Q!==void 0?Q.length:0,B=0;I.morphAttributes.position!==void 0&&(B=1),I.morphAttributes.normal!==void 0&&(B=2),I.morphAttributes.color!==void 0&&(B=3);let et,W,rt,it;if(j){let Ct=jn[j];et=Ct.vertexShader,W=Ct.fragmentShader}else{et=x.vertexShader,W=x.fragmentShader;let Ct=o.getVertexShaderStage(x),_e=o.getFragmentShaderStage(x);o.update(x,Ct,_e),rt=Ct.id,it=_e.id}let H=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,lt=!!x.map,ft=!!x.matcap,Tt=!!G,ct=Tt&&G.isPMREMTexture===!0,It=!!x.aoMap,Bt=!!x.lightMap,zt=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,qt=!!x.displacementMap,Ot=!!x.emissiveMap,Wt=!!x.metalnessMap,ae=!!x.roughnessMap,se=x.anisotropy>0,O=x.clearcoat>0,Me=x.diffuseRoughness>0,Dt=x.dispersion>0,Jt=x.retroreflectivity>0,gt=x.iridescence>0,jt=x.sheen>0,Lt=x.transmission>0,Vt=se&&!!x.anisotropyMap,L=O&&!!x.clearcoatMap,A=O&&!!x.clearcoatNormalMap,$=O&&!!x.clearcoatRoughnessMap,pt=Me&&!!x.diffuseRoughnessMap,ht=gt&&!!x.iridescenceMap,vt=gt&&!!x.iridescenceThicknessMap,wt=jt&&!!x.sheenColorMap,st=jt&&!!x.sheenRoughnessMap,at=!!x.specularMap,Mt=!!x.specularColorMap,F=!!x.specularIntensityMap,ot=Lt&&!!x.transmissionMap,nt=Lt&&!!x.thicknessMap,St=!!x.gradientMap,xt=!!x.alphaMap,yt=x.alphaTest>0,Gt=!!x.alphaHash,te=!!x.extensions,mt=Dn;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Ht=ct?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Qt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:W,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:lt,matcap:ft,envMap:Tt,envMapMode:Tt&&G.mapping,envMapPMREM:ct,envMapMaxLod:ct?Ht.length-1:null,envMapSize:ct?Ht[0].width:null,aoMap:It,lightMap:Bt,bumpMap:zt,normalMap:Et,displacementMap:qt,emissiveMap:Ot,normalMapObjectSpace:Et&&x.normalMapType===Bu,normalMapTangentSpace:Et&&x.normalMapType===Cc,packedNormalMap:Et&&x.normalMapType===Cc&&__(x.normalMap.format),metalnessMap:Wt,roughnessMap:ae,anisotropy:se,anisotropyMap:Vt,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Me,diffuseRoughnessMap:pt,dispersion:Dt,retroreflection:Jt,iridescence:gt,iridescenceMap:ht,iridescenceThicknessMap:vt,sheen:jt,sheenColorMap:wt,sheenRoughnessMap:st,specularMap:at,specularColorMap:Mt,specularIntensityMap:F,transmission:Lt,transmissionMap:ot,thicknessMap:nt,gradientMap:St,opaque:x.transparent===!1&&x.blending===Es&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:yt,alphaHash:Gt,combine:x.combine,mapUv:lt&&p(x.map.channel),aoMapUv:It&&p(x.aoMap.channel),lightMapUv:Bt&&p(x.lightMap.channel),bumpMapUv:zt&&p(x.bumpMap.channel),normalMapUv:Et&&p(x.normalMap.channel),displacementMapUv:qt&&p(x.displacementMap.channel),emissiveMapUv:Ot&&p(x.emissiveMap.channel),metalnessMapUv:Wt&&p(x.metalnessMap.channel),roughnessMapUv:ae&&p(x.roughnessMap.channel),anisotropyMapUv:Vt&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(x.sheenRoughnessMap.channel),specularMapUv:at&&p(x.specularMap.channel),specularColorMapUv:Mt&&p(x.specularColorMap.channel),specularIntensityMapUv:F&&p(x.specularIntensityMap.channel),transmissionMapUv:ot&&p(x.transmissionMap.channel),thicknessMapUv:nt&&p(x.thicknessMap.channel),alphaMapUv:xt&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Et||se),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(lt||xt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:B,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:C.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:lt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(f(w,x),g(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function f(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=d[x.type],R;if(w){let E=jn[w];R=Qu.clone(E.uniforms)}else R=x.uniforms;return R}function M(x,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new g_(i,w,x,s),c.push(R),u.set(w,R)),R}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function y_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,_,f,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=f,v.group=g),t++,v}function l(d,p,m,_,f,g,v){v.reversedDepth===!0&&(f=-f);let M=o(d,p,m,_,f,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(d,p,m,_,f,g){let v=o(d,p,m,_,f,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function u(d,p){e.length>1&&e.sort(d||M_),n.length>1&&n.sort(p||_d),s.length>1&&s.sort(p||_d)}function h(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function S_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vd,i.set(n,[a])):s>=r.length?(a=new vd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new ue};break;case"SpotLight":e={position:new q,direction:new q,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A_=0;function T_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E_(i){let t=new b_,e=w_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new ve,a=new ve;function o(c){let u=0,h=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,m=0,_=0,f=0,g=0,v=0,M=0,y=0,b=0,S=0,x=0,w=0,R=0,E=0;c.sort(T_);for(let C=0,N=c.length;C<N;C++){let I=c[C],z=I.color,V=I.intensity,G=I.distance,j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Li?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=z.r*V,h+=z.g*V,d+=z.b*V;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],V);E++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,U=e.get(I);U.shadowIntensity=Q.intensity,U.shadowBias=Q.bias,U.shadowNormalBias=Q.normalBias,U.shadowRadius=Q.radius,U.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=U,n.sunShadowMap[m]=j;let B=Q.getViewportCount();for(let et=0;et<B;et++)n.sunShadowMatrix[_+et]=Q.getMatrix(et),n.sunShadowCascade[_+et]=Q._cascadeData[et];_+=B,m++}n.sun[p]=X,p++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,U=e.get(I);U.shadowIntensity=Q.intensity,U.shadowBias=Q.bias,U.shadowNormalBias=Q.normalBias,U.shadowRadius=Q.radius,U.shadowMapSize=Q.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=X,f++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(z).multiplyScalar(V),X.distance=G,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let Q=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=Q.matrix,I.castShadow){let U=e.get(I);U.shadowIntensity=Q.intensity,U.shadowBias=Q.bias,U.shadowNormalBias=Q.normalBias,U.shadowRadius=Q.radius,U.shadowMapSize=Q.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=j,x++}v++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(z).multiplyScalar(V),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=X,M++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Q=I.shadow,U=e.get(I);U.shadowIntensity=Q.intensity,U.shadowBias=Q.bias,U.shadowNormalBias=Q.normalBias,U.shadowRadius=Q.radius,U.shadowMapSize=Q.mapSize,U.shadowCameraNear=Q.camera.near,U.shadowCameraFar=Q.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(V),X.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[y]=X,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let D=n.hash;(D.sunLength!==p||D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==m||D.numDirectionalShadows!==b||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==w||D.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=f,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,D.sunLength=p,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=m,D.numDirectionalShadows=b,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=w,D.numLightProbes=E,n.version=A_++)}function l(c,u){let h=0,d=0,p=0,m=0,_=0,f=0,g=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function yd(i){let t=new E_(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function C_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yd(i),t.set(s,[o])):r>=a.length?(o=new yd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`,I_=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],L_=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Md=new ve,Tr=new q,kc=new q;function D_(i,t,e){let n=new Xi,s=new ee,r=new ee,a=new ye,o=new Wa,l=new qa,c={},u=e.maxTextureSize,h={[Kn]:cn,[cn]:Kn,[mn]:mn},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:R_,fragmentShader:P_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let g=this.type;this.render=function(S,x,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===_u&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),C=i.state;C.setBlending($i),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=S.length;I<z;I++){let V=S[I],G=V.shadow;if(G===void 0){Xt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ts){if(V.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ue(s.x,s.y,{format:Li,type:An,minFilter:Be,magFilter:Be,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new Ln(s.x,s.y,wn),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=li,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qe,G.map.depthTexture.magFilter=qe}else V.isPointLight?(G.map=new Cr(s.x),G.map.depthTexture=new hr(s.x,gn)):(G.map=new Ue(s.x,s.y),G.map.depthTexture=new Ln(s.x,s.y,gn)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=li,this.type===gr?(G.map.depthTexture.compareFunction=X?Rc:wr,G.map.depthTexture.minFilter=Be,G.map.depthTexture.magFilter=Be):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qe,G.map.depthTexture.magFilter=qe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,w);let U=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let B=0;B<Q;B++){let et=G.getCamera(B);if(V.isPointLight){let W=G.camera,rt=G.matrix,it=V.distance||W.far;it!==W.far&&(W.far=it,W.updateProjectionMatrix()),Tr.setFromMatrixPosition(V.matrixWorld),W.position.copy(Tr),kc.copy(W.position),kc.add(I_[B]),W.up.copy(L_[B]),W.lookAt(kc),W.updateMatrixWorld(),rt.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Md.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Md,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,B),i.clear();else{B===0&&(i.setRenderTarget(G.map),i.clear());let W=G.getViewport(B);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(a)}n=G.getFrustum(B),y(x,w,et,V,U,this.type)}G.isPointLightShadow!==!0&&this.type===Ts&&v(G,w),G.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(R,E,D)};function v(S,x){let w=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ue(s.x,s.y,{format:Li,type:An}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,p,_,null)}function M(S,x,w,R){let E=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)E=D;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=E.uuid,N=x.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let z=I[N];z===void 0&&(z=E.clone(),I[N]=z,x.addEventListener("dispose",b)),E=z}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Ts?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:h[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=w}return E}function y(S,x,w,R,E,D){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ts)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=t.update(S),z=S.material;if(Array.isArray(z)){let V=I.groups;for(let G=0,j=V.length;G<j;G++){let X=V[G],Q=z[X.materialIndex];if(Q&&Q.visible){let U=M(S,Q,R,D);S.onBeforeShadow(i,S,x,w,I,U,X),i.renderBufferDirect(w,null,I,U,S,X),S.onAfterShadow(i,S,x,w,I,U,X)}}}else if(z.visible){let V=M(S,z,R,D);S.onBeforeShadow(i,S,x,w,I,V,null),i.renderBufferDirect(w,null,I,V,S,null),S.onAfterShadow(i,S,x,w,I,V,null)}}let N=S.children;for(let I=0,z=N.length;I<z;I++)y(N[I],x,w,R,E,D)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let R=c[w],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function N_(i,t){function e(){let F=!1,ot=new ye,nt=null,St=new ye(0,0,0,0);return{setMask:function(xt){nt!==xt&&!F&&(i.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){F=xt},setClear:function(xt,yt,Gt,te,mt){mt===!0&&(xt*=te,yt*=te,Gt*=te),ot.set(xt,yt,Gt,te),St.equals(ot)===!1&&(i.clearColor(xt,yt,Gt,te),St.copy(ot))},reset:function(){F=!1,nt=null,St.set(-1,0,0,0)}}}function n(){let F=!1,ot=!1,nt=null,St=null,xt=null;return{setReversed:function(yt){if(ot!==yt){let Gt=t.get("EXT_clip_control");yt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),ot=yt;let te=xt;xt=null,this.setClear(te)}},getReversed:function(){return ot},setTest:function(yt){yt?K(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(yt){nt!==yt&&!F&&(i.depthMask(yt),nt=yt)},setFunc:function(yt){if(ot&&(yt=Zu[yt]),St!==yt){switch(yt){case wa:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=yt}},setLocked:function(yt){F=yt},setClear:function(yt){xt!==yt&&(xt=yt,ot&&(yt=1-yt),i.clearDepth(yt))},reset:function(){F=!1,nt=null,St=null,xt=null,ot=!1}}}function s(){let F=!1,ot=null,nt=null,St=null,xt=null,yt=null,Gt=null,te=null,mt=null;return{setTest:function(Ht){F||(Ht?K(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Ht){ot!==Ht&&!F&&(i.stencilMask(Ht),ot=Ht)},setFunc:function(Ht,Qt,Ct){(nt!==Ht||St!==Qt||xt!==Ct)&&(i.stencilFunc(Ht,Qt,Ct),nt=Ht,St=Qt,xt=Ct)},setOp:function(Ht,Qt,Ct){(yt!==Ht||Gt!==Qt||te!==Ct)&&(i.stencilOp(Ht,Qt,Ct),yt=Ht,Gt=Qt,te=Ct)},setLocked:function(Ht){F=Ht},setClear:function(Ht){mt!==Ht&&(i.clearStencil(Ht),mt=Ht)},reset:function(){F=!1,ot=null,nt=null,St=null,xt=null,yt=null,Gt=null,te=null,mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,m=[],_=null,f=!1,g=null,v=null,M=null,y=null,b=null,S=null,x=null,w=new ue(0,0,0),R=0,E=!1,D=null,C=null,N=null,I=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=j>=2);let Q=null,U={},B=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),W=new ye().fromArray(B),rt=new ye().fromArray(et);function it(F,ot,nt,St){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(F,yt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<nt;Gt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ot+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let H={};H[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(vs),zt(!1),Et(oc),K(i.CULL_FACE),It($i);function K(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function dt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function ut(F,ot){return d[F]!==ot?(i.bindFramebuffer(F,ot),d[F]=ot,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function lt(F,ot){let nt=m,St=!1;if(F){nt=p.get(ot),nt===void 0&&(nt=[],p.set(ot,nt));let xt=F.textures;if(nt.length!==xt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Gt=xt.length;yt<Gt;yt++)nt[yt]=i.COLOR_ATTACHMENT0+yt;nt.length=xt.length,St=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,St=!0);St&&i.drawBuffers(nt)}function ft(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let Tt={[Ji]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};Tt[Mu]=i.MIN,Tt[Su]=i.MAX;let ct={[io]:i.ZERO,[kn]:i.ONE,[bu]:i.SRC_COLOR,[uc]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[Cs]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Lu]:i.CONSTANT_ALPHA,[Du]:i.ONE_MINUS_CONSTANT_ALPHA};function It(F,ot,nt,St,xt,yt,Gt,te,mt,Ht){if(F===$i){f===!0&&(dt(i.BLEND),f=!1);return}if(f===!1&&(K(i.BLEND),f=!0),F!==Zi){if(F!==g||Ht!==E){if((v!==Ji||b!==Ji)&&(i.blendEquation(i.FUNC_ADD),v=Ji,b=Ji),Ht)switch(F){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",F);break}else switch(F){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",F);break}M=null,y=null,S=null,x=null,w.set(0,0,0),R=0,g=F,E=Ht}return}xt=xt||ot,yt=yt||nt,Gt=Gt||St,(ot!==v||xt!==b)&&(i.blendEquationSeparate(Tt[ot],Tt[xt]),v=ot,b=xt),(nt!==M||St!==y||yt!==S||Gt!==x)&&(i.blendFuncSeparate(ct[nt],ct[St],ct[yt],ct[Gt]),M=nt,y=St,S=yt,x=Gt),(te.equals(w)===!1||mt!==R)&&(i.blendColor(te.r,te.g,te.b,mt),w.copy(te),R=mt),g=F,E=!1}function Bt(F,ot){F.side===mn?dt(i.CULL_FACE):K(i.CULL_FACE);let nt=F.side===cn;ot&&(nt=!nt),zt(nt),F.blending===Es&&F.transparent===!1?It($i):It(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let St=F.stencilWrite;o.setTest(St),St&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(F){D!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),D=F)}function Et(F){F!==gu?(K(i.CULL_FACE),F!==C&&(F===oc?i.cullFace(i.BACK):F===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),C=F}function qt(F){F!==N&&(G&&i.lineWidth(F),N=F)}function Ot(F,ot,nt){F?(K(i.POLYGON_OFFSET_FILL),(I!==ot||z!==nt)&&(I=ot,z=nt,a.getReversed()&&(ot=-ot,nt=-nt),i.polygonOffset(ot,nt))):dt(i.POLYGON_OFFSET_FILL)}function Wt(F){F?K(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function ae(F){F===void 0&&(F=i.TEXTURE0+V-1),Q!==F&&(i.activeTexture(F),Q=F)}function se(F,ot,nt){nt===void 0&&(Q===null?nt=i.TEXTURE0+V-1:nt=Q);let St=U[nt];St===void 0&&(St={type:void 0,texture:void 0},U[nt]=St),(St.type!==F||St.texture!==ot)&&(Q!==nt&&(i.activeTexture(nt),Q=nt),i.bindTexture(F,ot||H[F]),St.type=F,St.texture=ot)}function O(){let F=U[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Jt(){try{i.texSubImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function gt(){try{i.texSubImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Vt(){try{i.texStorage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function L(){try{i.texStorage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function A(){try{i.texImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function $(){try{i.texImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function pt(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function ht(F,ot){h[F]!==ot&&(i.pixelStorei(F,ot),h[F]=ot)}function vt(F){W.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),W.copy(F))}function wt(F){rt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),rt.copy(F))}function st(F,ot){let nt=c.get(ot);nt===void 0&&(nt=new WeakMap,c.set(ot,nt));let St=nt.get(F);St===void 0&&(St=i.getUniformBlockIndex(ot,F.name),i.uniformBlockBinding(ot,St,St),nt.set(F,St))}function at(F,ot,nt){let xt=c.get(ot).get(F);l[xt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,U={},d={},l={},p=new WeakMap,m=[],_=null,f=!1,g=null,v=null,M=null,y=null,b=null,S=null,x=null,w=new ue(0,0,0),R=0,E=!1,D=null,C=null,N=null,I=null,z=null,W.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:dt,bindFramebuffer:ut,drawBuffers:lt,useProgram:ft,setBlending:It,setMaterial:Bt,setFlipSided:zt,setCullFace:Et,setLineWidth:qt,setPolygonOffset:Ot,setScissorTest:Wt,activeTexture:ae,bindTexture:se,unbindTexture:O,compressedTexImage2D:Me,compressedTexImage3D:Dt,texImage2D:A,texImage3D:$,pixelStorei:ht,getParameter:pt,updateUBOMapping:st,uniformBlockBinding:at,texStorage2D:Vt,texStorage3D:L,texSubImage2D:Jt,texSubImage3D:gt,compressedTexSubImage2D:jt,compressedTexSubImage3D:Lt,scissor:vt,viewport:wt,reset:Mt}}function U_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,_=new FinalizationRegistry(L=>m.delete(L)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return f?new OffscreenCanvas(L,A):er("canvas")}function v(L,A,$){let pt=1,ht=Vt(L);if((ht.width>$||ht.height>$)&&(pt=$/Math.max(ht.width,ht.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let vt=Math.floor(pt*ht.width),wt=Math.floor(pt*ht.height);d===void 0&&(d=g(vt,wt));let st=A?g(vt,wt):d;return st.width=vt,st.height=wt,st.getContext("2d").drawImage(L,0,0,vt,wt),Xt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+vt+"x"+wt+")."),st}else return"data"in L&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),L;return L}function M(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,A,$,pt,ht,vt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;pt&&(wt=t.get("EXT_texture_norm16"),wt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=A;if(A===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8),$===i.UNSIGNED_SHORT&&wt&&(st=wt.R16_EXT),$===i.SHORT&&wt&&(st=wt.R16_SNORM_EXT)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),A===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8),$===i.UNSIGNED_SHORT&&wt&&(st=wt.RG16_EXT),$===i.SHORT&&wt&&(st=wt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_SHORT&&wt&&(st=wt.RGB16_EXT),$===i.SHORT&&wt&&(st=wt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),A===i.RGBA){let at=vt?js:ce.getTransfer(ht);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=at===xe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&wt&&(st=wt.RGBA16_EXT),$===i.SHORT&&wt&&(st=wt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(L,A){let $;return L?A===null||A===gn||A===Qi?$=i.DEPTH24_STENCIL8:A===wn?$=i.DEPTH32F_STENCIL8:A===Ps&&($=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===gn||A===Qi?$=i.DEPTH_COMPONENT24:A===wn?$=i.DEPTH_COMPONENT32F:A===Ps&&($=i.DEPTH_COMPONENT16),$}function w(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==qe&&L.minFilter!==Be?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function R(L){let A=new WeakRef(L);n.get(L).__ref=A,m.add(A),_.register(L,A,A)}function E(L){let A=n.get(L).__ref;A!==void 0&&(m.delete(A),_.unregister(A))}function D(L){N(L.target)}function C(L){I(L.target)}function N(L){L.removeEventListener("dispose",D),E(L),V(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function I(L){L.removeEventListener("dispose",C),E(L),j(L)}function z(){for(let L of m){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):N(A))}m.clear(),h.clear()}function V(L){let A=n.get(L);if(A.__webglInit===void 0)return;let $=L.source,pt=p.get($);if(pt){let ht=pt[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&G(L),Object.keys(pt).length===0&&p.delete($)}n.remove(L)}function G(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let $=L.source,pt=p.get($);delete pt[A.__cacheKey],a.memory.textures--}function j(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=L.depthTexture;if($&&$.renderTarget===L&&N($),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let vt=0;vt<A.__webglFramebuffer[ht].length;vt++)i.deleteFramebuffer(A.__webglFramebuffer[ht][vt]);else i.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)i.deleteFramebuffer(A.__webglFramebuffer[ht]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pt=L.textures;for(let ht=0,vt=pt.length;ht<vt;ht++){let wt=n.get(pt[ht]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(pt[ht])}n.remove(L)}let X=0;function Q(){X=0}function U(){return X}function B(L){X=L}function et(){let L=X;return L>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,L}function W(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function rt(L,A){let $=n.get(L);if(L.isVideoTexture&&jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){let pt=L.image;if(pt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt($,L,A);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function it(L,A){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){Bt($,L,A);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function H(L,A){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){Bt($,L,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function K(L,A){let $=n.get(L);if(L.version>0&&$.__version!==L.version){zt($,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let dt={[ys]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},ut={[qe]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},lt={[zu]:i.NEVER,[Pc]:i.ALWAYS,[Vu]:i.LESS,[wr]:i.LEQUAL,[Gu]:i.EQUAL,[Rc]:i.GEQUAL,[Hu]:i.GREATER,[Wu]:i.NOTEQUAL};function ft(L,A){if(A.type===wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Be||A.magFilter===ao||A.magFilter===xr||A.magFilter===zn||A.minFilter===Be||A.minFilter===ao||A.minFilter===xr||A.minFilter===zn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,dt[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,dt[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,dt[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ut[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ut[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===qe||A.minFilter!==xr&&A.minFilter!==zn||A.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Tt(L,A){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",D),R(A));let pt=A.source,ht=p.get(pt);ht===void 0&&(ht={},p.set(pt,ht));let vt=W(A);if(vt!==L.__cacheKey){ht[vt]===void 0&&(ht[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ht[vt].usedTimes++;let wt=ht[L.__cacheKey];wt!==void 0&&(ht[L.__cacheKey].usedTimes--,wt.usedTimes===0&&G(A)),L.__cacheKey=vt,L.__webglTexture=ht[vt].texture}return $}function ct(L,A,$){return Math.floor(Math.floor(L/$)/A)}function It(L,A,$,pt){let vt=L.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,pt,A.data);else{vt.sort((F,ot)=>F.start-ot.start);let wt=0;for(let F=1;F<vt.length;F++){let ot=vt[wt],nt=vt[F],St=ot.start+ot.count,xt=ct(nt.start,A.width,4),yt=ct(ot.start,A.width,4);nt.start<=St+1&&xt===yt&&ct(nt.start+nt.count-1,A.width,4)===xt?ot.count=Math.max(ot.count,nt.start+nt.count-ot.start):(++wt,vt[wt]=nt)}vt.length=wt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let F=0,ot=vt.length;F<ot;F++){let nt=vt[F],St=Math.floor(nt.start/4),xt=Math.ceil(nt.count/4),yt=St%A.width,Gt=Math.floor(St/A.width),te=xt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Gt,te,mt,$,pt,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function Bt(L,A,$){let pt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=i.TEXTURE_3D);let ht=Tt(L,A),vt=A.source;e.bindTexture(pt,L.__webglTexture,i.TEXTURE0+$);let wt=n.get(vt);if(vt.version!==wt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let mt=ce.getPrimaries(ce.workingColorSpace),Ht=A.colorSpace===ui?null:ce.getPrimaries(A.colorSpace),Qt=A.colorSpace===ui||mt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let at=v(A.image,!1,s.maxTextureSize);at=Lt(A,at);let Mt=r.convert(A.format,A.colorSpace),F=r.convert(A.type),ot=S(A.internalFormat,Mt,F,A.normalized,A.colorSpace,A.isVideoTexture);ft(pt,A);let nt,St=A.mipmaps,xt=A.isVideoTexture!==!0,yt=wt.__version===void 0||ht===!0,Gt=vt.dataReady,te=w(A,at);if(A.isDepthTexture)ot=x(A.format===hi,A.type),yt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,ot,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ot,at.width,at.height,0,Mt,F,null));else if(A.isDataTexture)if(St.length>0){xt&&yt&&e.texStorage2D(i.TEXTURE_2D,te,ot,St[0].width,St[0].height);for(let mt=0,Ht=St.length;mt<Ht;mt++)nt=St[mt],xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,Mt,F,nt.data):e.texImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,Mt,F,nt.data);A.generateMipmaps=!1}else xt?(yt&&e.texStorage2D(i.TEXTURE_2D,te,ot,at.width,at.height),Gt&&It(A,at,Mt,F)):e.texImage2D(i.TEXTURE_2D,0,ot,at.width,at.height,0,Mt,F,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,ot,St[0].width,St[0].height,at.depth);for(let mt=0,Ht=St.length;mt<Ht;mt++)if(nt=St[mt],A.format!==Tn)if(Mt!==null)if(xt){if(Gt)if(A.layerUpdates.size>0){let Qt=Oc(nt.width,nt.height,A.format,A.type);for(let Ct of A.layerUpdates){let _e=nt.data.subarray(Ct*Qt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*Qt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ct,nt.width,nt.height,1,Mt,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,at.depth,Mt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ot,nt.width,nt.height,at.depth,0,nt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,at.depth,Mt,F,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ot,nt.width,nt.height,at.depth,0,Mt,F,nt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xt&&yt&&e.texStorage2D(i.TEXTURE_2D,te,ot,St[0].width,St[0].height);for(let mt=0,Ht=St.length;mt<Ht;mt++)nt=St[mt],A.format!==Tn?Mt!==null?xt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,Mt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,nt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,Mt,F,nt.data):e.texImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,Mt,F,nt.data)}else if(A.isDataArrayTexture)if(xt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,ot,at.width,at.height,at.depth),Gt)if(A.layerUpdates.size>0){let mt=Oc(at.width,at.height,A.format,A.type);for(let Ht of A.layerUpdates){let Qt=at.data.subarray(Ht*mt/at.data.BYTES_PER_ELEMENT,(Ht+1)*mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,at.width,at.height,1,Mt,F,Qt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,F,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,at.width,at.height,at.depth,0,Mt,F,at.data);else if(A.isData3DTexture)xt?(yt&&e.texStorage3D(i.TEXTURE_3D,te,ot,at.width,at.height,at.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,F,at.data)):e.texImage3D(i.TEXTURE_3D,0,ot,at.width,at.height,at.depth,0,Mt,F,at.data);else if(A.isFramebufferTexture){if(yt)if(xt)e.texStorage2D(i.TEXTURE_2D,te,ot,at.width,at.height);else{let mt=at.width,Ht=at.height;for(let Qt=0;Qt<te;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,ot,mt,Ht,0,Mt,F,null),mt>>=1,Ht>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),at.parentNode!==mt){mt.appendChild(at),h.add(A),mt.onpaint=Ht=>{let Qt=Ht.changedElements;for(let Ct of h)Qt.includes(Ct.image)&&(Ct.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let Qt=i.RGBA,Ct=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,Ct,_e,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(xt&&yt){let mt=Vt(St[0]);e.texStorage2D(i.TEXTURE_2D,te,ot,mt.width,mt.height)}for(let mt=0,Ht=St.length;mt<Ht;mt++)nt=St[mt],xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Mt,F,nt):e.texImage2D(i.TEXTURE_2D,mt,ot,Mt,F,nt);A.generateMipmaps=!1}else if(xt){if(yt){let mt=Vt(at);e.texStorage2D(i.TEXTURE_2D,te,ot,mt.width,mt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,F,at)}else e.texImage2D(i.TEXTURE_2D,0,ot,Mt,F,at);M(A)&&A.mipmapsAutoUpdate===!0&&y(pt),wt.__version=vt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function zt(L,A,$){if(A.image.length!==6)return;let pt=Tt(L,A),ht=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let vt=n.get(ht);if(ht.version!==vt.__version||pt===!0){e.activeTexture(i.TEXTURE0+$);let wt=ce.getPrimaries(ce.workingColorSpace),st=A.colorSpace===ui?null:ce.getPrimaries(A.colorSpace),at=A.colorSpace===ui||wt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,F=A.image[0]&&A.image[0].isDataTexture,ot=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!F?ot[Ct]=v(A.image[Ct],!0,s.maxCubemapSize):ot[Ct]=F?A.image[Ct].image:A.image[Ct],ot[Ct]=Lt(A,ot[Ct]);let nt=ot[0],St=r.convert(A.format,A.colorSpace),xt=r.convert(A.type),yt=S(A.internalFormat,St,xt,A.normalized,A.colorSpace),Gt=A.isVideoTexture!==!0,te=vt.__version===void 0||pt===!0,mt=ht.dataReady,Ht=w(A,nt);ft(i.TEXTURE_CUBE_MAP,A);let Qt;if(A.isDepthTexture){if(yt=x(A.format===hi,A.type),te)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,nt.width,nt.height,0,St,xt,null)}else if(Mt){Gt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,yt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){Qt=ot[Ct].mipmaps;for(let _e=0;_e<Qt.length;_e++){let Ge=Qt[_e];A.format!==Tn?St!==null?Gt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,0,0,Ge.width,Ge.height,St,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,yt,Ge.width,Ge.height,0,Ge.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,0,0,Ge.width,Ge.height,St,xt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,yt,Ge.width,Ge.height,0,St,xt,Ge.data)}}}else{if(Qt=A.mipmaps,Gt&&te){Qt.length>0&&Ht++;let Ct=Vt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,yt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(F){Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ot[Ct].width,ot[Ct].height,St,xt,ot[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,ot[Ct].width,ot[Ct].height,0,St,xt,ot[Ct].data);for(let _e=0;_e<Qt.length;_e++){let xi=Qt[_e].image[Ct].image;Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,0,0,xi.width,xi.height,St,xt,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,yt,xi.width,xi.height,0,St,xt,xi.data)}}else{Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,St,xt,ot[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,St,xt,ot[Ct]);for(let _e=0;_e<Qt.length;_e++){let Ge=Qt[_e];Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,0,0,St,xt,Ge.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,yt,St,xt,Ge.image[Ct])}}}M(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),vt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Et(L,A,$,pt,ht,vt){let wt=r.convert($.format,$.colorSpace),st=r.convert($.type),at=S($.internalFormat,wt,st,$.normalized,$.colorSpace),Mt=n.get(A),F=n.get($);if(F.__renderTarget=A,!Mt.__hasExternalTextures){let ot=Math.max(1,A.width>>vt),nt=Math.max(1,A.height>>vt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,vt,at,ot,nt,A.depth,0,wt,st,null):e.texImage2D(ht,vt,at,ot,nt,0,wt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,ht,F.__webglTexture,0,Jt(A)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,ht,F.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(L,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let pt=A.depthTexture,ht=pt&&pt.isDepthTexture?pt.type:null,vt=x(A.stencilBuffer,ht),wt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(A),vt,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(A),vt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,vt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,L)}else{let pt=A.textures;for(let ht=0;ht<pt.length;ht++){let vt=pt[ht],wt=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),at=S(vt.internalFormat,wt,st,vt.normalized,vt.colorSpace);gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(A),at,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(A),at,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,at,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(L,A,$){let pt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(A.depthTexture);ht.__renderTarget=A;let vt=pt?A.depthTexture.image[0]:A.depthTexture.image;(!ht.__webglTexture||vt.width!==A.width||vt.height!==A.height)&&(vt.width=A.width,vt.height=A.height,A.depthTexture.needsUpdate=!0),pt?K(A.depthTexture,0):rt(A.depthTexture,0);let wt=ht.__webglTexture,st=Jt(A),at=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Mt=A.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===li)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,at,wt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,at,wt,0);else if(A.depthTexture.format===hi)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,at,wt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,at,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(L){let A=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let pt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){let ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",ht)};pt.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=pt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let pt=0;pt<6;pt++)Ot(A.__webglFramebuffer[pt],L,pt);else L.texture.mipmaps.length>0?Ot(A.__webglFramebuffer[0],L,0):Ot(A.__webglFramebuffer,L,0);else if($){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=i.createRenderbuffer(),qt(A.__webglDepthbuffer[pt],L,!1);else{let ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),qt(A.__webglDepthbuffer,L,!1);else{let ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(L,A,$){let pt=n.get(L);A!==void 0&&Et(pt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Wt(L)}function se(L){let A=L.texture,$=n.get(L),pt=n.get(A);L.addEventListener("dispose",C),R(L);let ht=L.textures,vt=L.isWebGLCubeRenderTarget===!0,wt=ht.length>1;if(wt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=A.version,a.memory.textures++),vt){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(A.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let at=0;at<A.mipmaps.length;at++)$.__webglFramebuffer[st][at]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<A.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(wt)for(let st=0,at=ht.length;st<at;st++){let Mt=n.get(ht[st]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&gt(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<ht.length;st++){let at=ht[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let Mt=r.convert(at.format,at.colorSpace),F=r.convert(at.type),ot=S(at.internalFormat,Mt,F,at.normalized,at.colorSpace,L.isXRRenderTarget===!0),nt=Jt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ot,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),qt($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),ft(i.TEXTURE_CUBE_MAP,A);for(let st=0;st<6;st++)if(A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Et($.__webglFramebuffer[st][at],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else Et($.__webglFramebuffer[st],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let st=0,at=ht.length;st<at;st++){let Mt=ht[st],F=n.get(Mt),ot=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,F.__webglTexture),ft(ot,Mt),Et($.__webglFramebuffer,L,Mt,i.COLOR_ATTACHMENT0+st,ot,0),M(Mt)&&y(ot)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,pt.__webglTexture),ft(st,A),A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Et($.__webglFramebuffer[at],L,A,i.COLOR_ATTACHMENT0,st,at);else Et($.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,st,0);M(A)?y(st):A.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Wt(L)}function O(L){let A=L.textures;for(let $=0,pt=A.length;$<pt;$++){let ht=A[$];if(M(ht)&&ht.mipmapsAutoUpdate===!0){let vt=b(L),wt=n.get(ht).__webglTexture;e.bindTexture(vt,wt),y(vt),e.unbindTexture()}}}let Me=[];function Dt(L){if(L.samples>0){if(gt(L)===!1){let A=L.textures,$=L.width,pt=L.height,ht=i.COLOR_BUFFER_BIT,vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(L),st=A.length>1;if(st)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let F=n.get(A[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,$,pt,0,0,$,pt,ht,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Me.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let F=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Jt(L){return Math.min(s.maxSamples,L.samples)}function gt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(L){let A=a.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Lt(L,A){let $=L.colorSpace,pt=L.format,ht=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Wi&&$!==ui&&(ce.getTransfer($)===xe?(pt!==Tn||ht!==bn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",$)),A}function Vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=Q,this.getTextureUnits=U,this.setTextureUnits=B,this.setTexture2D=rt,this.setTexture2DArray=it,this.setTexture3D=H,this.setTextureCube=K,this.rebindTextures=ae,this.setupRenderTarget=se,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=gt,this.dispose=z}function F_(i,t){function e(n,s=ui){let r,a=ce.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===Tc)return i.RGB;if(n===Tn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===ho)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===uo)return i.RG_INTEGER;if(n===fo)return i.RGBA_INTEGER;if(n===_r||n===vr||n===yr||n===Mr)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===po||n===mo||n===go||n===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===vo||n===yo||n===Mo||n===So||n===Sr||n===bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===vo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mo)return r.COMPRESSED_R11_EAC;if(n===So)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sr)return r.COMPRESSED_RG11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wo||n===Ao||n===To||n===Eo||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===ko||n===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Go||n===br||n===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Zn({vertexShader:O_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends Yn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",f=new Xc,g={},v=e.getContextAttributes(),M=null,y=null,b=[],S=[],x=new ee,w=null,R=null,E=new on;E.viewport=new ye;let D=new on;D.viewport=new ye;let C=[E,D],N=new no,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=b[W];return rt===void 0&&(rt=new ws,b[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=b[W];return rt===void 0&&(rt=new ws,b[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=b[W];return rt===void 0&&(rt=new ws,b[W]=rt),rt.getHandSpace()};function V(W){let rt=S.indexOf(W.inputSource);if(rt===-1)return;let it=b[rt];it!==void 0&&(it.update(W.inputSource,W.frame,c||a),it.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let W=0;W<b.length;W++){let rt=S[W];rt!==null&&(S[W]=null,b[W].disconnect(rt))}I=null,z=null,f.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),p=null,d=null,h=null,s=null,y=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,H=null,K=null;v.depth&&(K=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?hi:li,H=v.stencil?Qi:gn);let dt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ue(d.textureWidth,d.textureHeight,{format:Tn,type:bn,depthTexture:new Ln(d.textureWidth,d.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ue(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(W){for(let rt=0;rt<W.removed.length;rt++){let it=W.removed[rt],H=S.indexOf(it);H>=0&&(S[H]=null,b[H].disconnect(it))}for(let rt=0;rt<W.added.length;rt++){let it=W.added[rt],H=S.indexOf(it);if(H===-1){for(let dt=0;dt<b.length;dt++)if(dt>=S.length){S.push(it),H=dt;break}else if(S[dt]===null){S[dt]=it,H=dt;break}if(H===-1)break}let K=b[H];K&&K.connect(it)}}function X(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let rt=W.near,it=W.far;f.texture!==null&&(f.depthNear>0&&(rt=f.depthNear),f.depthFar>0&&(it=f.depthFar)),N.near=D.near=E.near=rt,N.far=D.far=E.far=it,(I!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,z=N.far),N.layers.mask=W.layers.mask|6,E.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let H=W.parent,K=N.cameras;X(N,H);for(let dt=0;dt<K.length;dt++)X(K[dt],H);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),Q(W,N,H)};function Q(W,rt,it){it===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(it.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Da*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(W){return g[W]};let U=null;function B(W,rt){if(u=rt.getViewerPose(c||a),m=rt,u!==null){let it=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let H=!1;it.length!==N.cameras.length&&(N.cameras.length=0,H=!0);for(let lt=0;lt<it.length;lt++){let ft=it[lt],Tt=null;if(p!==null)Tt=p.getViewport(ft);else{let It=h.getViewSubImage(d,ft);Tt=It.viewport,lt===0&&(t.setRenderTargetTextures(y,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(y))}let ct=C[lt];ct===void 0&&(ct=new on,ct.layers.enable(lt),ct.viewport=new ye,C[lt]=ct),ct.matrix.fromArray(ft.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ft.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),lt===0&&(N.matrix.copy(ct.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),H===!0&&N.cameras.push(ct)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let lt=h.getDepthInformation(it[0]);lt&&lt.isValid&&lt.texture&&f.init(lt,s.renderState)}if(K&&K.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let lt=0;lt<it.length;lt++){let ft=it[lt].camera;if(ft){let Tt=g[ft];Tt||(Tt=new ur,g[ft]=Tt);let ct=h.getCameraImage(ft);Tt.sourceTexture=ct}}}}for(let it=0;it<b.length;it++){let H=S[it],K=b[it];H!==null&&K!==void 0&&K.update(H,rt,c||a)}U&&U(W,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let et=new Sd;et.setAnimationLoop(B),this.setAnimationLoop=function(W){U=W},this.dispose=function(){}}},k_=new ve,Ld=new Zt;Ld.set(-1,0,0,0,1,0,0,0,1);function z_(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Nc(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),h(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,y)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),_(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,v,M):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===cn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===cn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ld),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,v,M){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*v,f.scale.value=M*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function h(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,v){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function _(f,g){let v=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V_(i,t,e,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",f));let b=M.program;n.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=y.length;S<x;S++){let w=y[S];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)u(w[R],S,R,b);else u(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,y,b){if(d(v,M,y,b)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let E=x[R],D=_(E,!0);h(E,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function h(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,b){let S=v.value,x=M+"_"+y;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let w=b[x],R=!1;for(let E=0;E<S.length;E++)p(S[E],w,E)===!0&&(R=!0);return R}return p(S,b,x)}function p(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){let M=v.uniforms,y=0,b=16;for(let x=0,w=M.length;x<w;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,D=R.length;E<D;E++){let C=R[E],N=Array.isArray(C.value)?C.value:[C.value],I=Array.isArray(M[x])||Array.isArray(C.value),z=y;for(let G=0,j=N.length;G<j;G++){let X=N[G],Q=_(X,I),U=y%b,B=U%Q.boundary,et=U+B;y+=B,et!==0&&b-et<Q.storage&&(y+=b-et),G===0&&(z=y),y+=Q.storage}let V=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new V((y-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(v){let M=v.target;M.removeEventListener("dispose",f),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function H_(){return Qn===null&&(Qn=new Ti(G_,16,16,Li,An),Qn.name="DFG_LUT",Qn.minFilter=Be,Qn.magFilter=Be,Qn.wrapS=Xn,Qn.wrapT=Xn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Yo=class{constructor(t={}){let{canvas:e=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=bn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=p,f=new Set([fo,uo,ho]),g=new Set([bn,gn,Ps,Qi,lo,co]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,S=null,x=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,C=null,N=null,I=null,z=null;this._outputColorSpace=Mn;let V=0,G=0,j=null,X=-1,Q=null,U=new ye,B=new ye,et=null,W=new ue(0),rt=0,it=e.width,H=e.height,K=1,dt=null,ut=null,lt=new ye(0,0,it,H),ft=new ye(0,0,it,H),Tt=!1,ct=new Xi,It=new Ba,Bt=!1,zt=!1,Et=new ve,qt=new q,Ot=new ye,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function se(){return j===null?K:1}let O=n;function Me(T,k){return e.getContext(T,k)}let Dt,Jt,gt,jt,Lt,Vt,L,A,$,pt,ht,vt,wt,st,at,Mt,F,ot,nt,St,xt,yt,Gt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),O===null){let k="webgl2";if(O=Me(k,T),O===null)throw Me(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Yt("WebGLRenderer: "+T.message),T}function te(){Dt=new tx(O),Dt.init(),xt=new F_(O,Dt),Jt=new H0(O,Dt,t,xt),gt=new N_(O,Dt),Jt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),N=O.createFramebuffer(),I=O.createFramebuffer(),z=O.createFramebuffer(),jt=new ix(O),Lt=new y_,Vt=new U_(O,Dt,gt,Lt,Jt,xt,jt),L=new j0(E),A=new rm(O),yt=new V0(O,A),$=new ex(O,A,jt,yt),pt=new rx(O,$,A,yt,jt),ot=new sx(O,Jt,Vt),at=new W0(Lt),ht=new v_(E,L,Dt,Jt,yt,at),vt=new z_(E,Lt),wt=new S_,st=new C_(Dt),F=new z0(E,L,gt,pt,m,l),Mt=new D_(E,pt,Jt),Gt=new V_(O,jt,Jt,gt),nt=new G0(O,Dt,jt),St=new nx(O,Dt,jt),jt.programs=ht.programs,E.capabilities=Jt,E.extensions=Dt,E.properties=Lt,E.renderLists=wt,E.shadowMap=Mt,E.state=gt,E.info=jt}_!==bn&&(R=new ox(_,e.width,e.height,o,s,r));let mt=new Yc(E,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(it,H,!1))},this.getSize=function(T){return T.set(it,H)},this.setSize=function(T,k,tt=!0){if(mt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,H=k,e.width=Math.floor(T*K),e.height=Math.floor(k*K),tt===!0&&(e.style.width=T+"px",e.style.height=k+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(it*K,H*K).floor()},this.setDrawingBufferSize=function(T,k,tt){it=T,H=k,K=tt,e.width=Math.floor(T*tt),e.height=Math.floor(k*tt),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(_===bn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,k,tt,Z){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,k,tt,Z),gt.viewport(U.copy(lt).multiplyScalar(se()).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,k,tt,Z){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,k,tt,Z),gt.scissor(B.copy(ft).multiplyScalar(se()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(T){gt.setScissorTest(Tt=T)},this.setOpaqueSort=function(T){dt=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,tt=!0){let Z=0;if(T){let J=!1;if(j!==null){let At=j.texture.format;J=f.has(At)}if(J){let At=j.texture.type,Nt=g.has(At),bt=F.getClearColor(),Pt=F.getClearAlpha(),kt=bt.r,Kt=bt.g,oe=bt.b;Nt?(v[0]=kt,v[1]=Kt,v[2]=oe,v[3]=Pt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=kt,M[1]=Kt,M[2]=oe,M[3]=Pt,O.clearBufferiv(O.COLOR,0,M))}else Z|=O.COLOR_BUFFER_BIT}k&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),F.dispose(),wt.dispose(),st.dispose(),Vt.dispose(),Lt.dispose(),L.dispose(),pt.dispose(),$.dispose(),yt.dispose(),Gt.dispose(),ht.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Dh),mt.removeEventListener("sessionend",Nh),Fi.stop()};function Ht(T){T.preventDefault(),Lc("WebGLRenderer: Context Lost."),D=!0}function Qt(){Lc("WebGLRenderer: Context Restored."),D=!1;let T=jt.autoReset,k=Mt.enabled,tt=Mt.autoUpdate,Z=Mt.needsUpdate,J=Mt.type;te(),jt.autoReset=T,Mt.enabled=k,Mt.autoUpdate=tt,Mt.needsUpdate=Z,Mt.type=J}function Ct(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let k=T.target;k.removeEventListener("dispose",_e),Ge(k)}function Ge(T){xi(T),Lt.remove(T)}function xi(T){let k=Lt.get(T).programs;k!==void 0&&(k.forEach(function(tt){ht.releaseProgram(tt)}),T.isShaderMaterial&&ht.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,tt,Z,J,At){k===null&&(k=Wt);let Nt=J.isMesh&&J.matrixWorld.determinantAffine()<0,bt=_p(T,k,tt,Z,J);gt.setMaterial(Z,Nt);let Pt=tt.index,kt=1;if(Z.wireframe===!0){if(Pt=$.getWireframeAttribute(tt),Pt===void 0)return;kt=2}let Kt=tt.drawRange,oe=tt.attributes.position,Ut=Kt.start*kt,le=(Kt.start+Kt.count)*kt;At!==null&&(Ut=Math.max(Ut,At.start*kt),le=Math.min(le,(At.start+At.count)*kt)),Pt!==null?(Ut=Math.max(Ut,0),le=Math.min(le,Pt.count)):oe!=null&&(Ut=Math.max(Ut,0),le=Math.min(le,oe.count));let De=le-Ut;if(De<0||De===1/0)return;yt.setup(J,Z,bt,tt,Pt);let be,Se=nt;if(Pt!==null&&(be=A.get(Pt),Se=St,Se.setIndex(be)),J.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*se()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(J.isLine){let Ke=Z.linewidth;Ke===void 0&&(Ke=1),gt.setLineWidth(Ke*se()),J.isLineSegments?Se.setMode(O.LINES):J.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else J.isPoints?Se.setMode(O.POINTS):J.isSprite&&Se.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Se.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ke=J._multiDrawStarts,Ft=J._multiDrawCounts,an=J._multiDrawCount,me=Pt?A.get(Pt).bytesPerElement:1,Oi=Lt.get(Z).currentProgram.getUniforms();for(let Qe=0;Qe<an;Qe++)Oi.setValue(O,"_gl_DrawID",Qe),Se.render(Ke[Qe]/me,Ft[Qe])}else if(J.isInstancedMesh)Se.renderInstances(Ut,De,J.count);else if(tt.isInstancedBufferGeometry){let Ke=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ft=Math.min(tt.instanceCount,Ke);Se.renderInstances(Ut,De,Ft)}else Se.render(Ut,De)};function Lh(T,k,tt,Z){C!==null&&T.isNodeMaterial&&C.setObject(Z,T),Bt===!0&&at.setState(T,tt,!1),T.transparent===!0&&T.side===mn&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,qs(T,k,Z),T.side=Kn,T.needsUpdate=!0,qs(T,k,Z),T.side=mn):qs(T,k,Z)}this.compile=function(T,k,tt=null){tt===null&&(tt=T),C!==null&&C.renderStart(T,k,tt),S=st.get(tt),S.init(k),w.push(S),tt.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),T!==tt&&T.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),zt=this.localClippingEnabled,Bt=at.init(this.clippingPlanes,zt),Bt===!0&&at.setGlobalState(this.clippingPlanes,k),C!==null&&Mt.render(S.state.shadowsArray,tt,k);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let At=J.material;if(At)if(Array.isArray(At))for(let Nt=0;Nt<At.length;Nt++){let bt=At[Nt];Lh(bt,tt,k,J),Z.add(bt)}else Lh(At,tt,k,J),Z.add(At)}),S=w.pop(),C!==null&&C.renderEnd(),Z},this.compileAsync=function(T,k,tt=null){let Z=this.compile(T,k,tt);return new Promise(J=>{function At(){if(Z.forEach(function(Nt){let Pt=Lt.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&Z.delete(Nt)}),Z.size===0){J(T);return}setTimeout(At,10)}Dt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Rl=null;function gp(T){Rl&&Rl(T)}function Dh(){Fi.stop()}function Nh(){Fi.start()}let Fi=new Sd;Fi.setAnimationLoop(gp),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(T){Rl=T,mt.setAnimationLoop(T),T===null?Fi.stop():Fi.start()},mt.addEventListener("sessionstart",Dh),mt.addEventListener("sessionend",Nh),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;C!==null&&C.renderStart(T,k);let tt=mt.enabled===!0&&mt.isPresenting===!0,Z=R!==null&&(j===null||tt)&&R.begin(E,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(k),k=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,k,j),S=st.get(T,w.length),S.init(k),S.state.textureUnits=Vt.getTextureUnits(),w.push(S),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?It.setFromArrayCamera(k):ct.setFromProjectionMatrix(Et,Pn,k.reversedDepth),zt=this.localClippingEnabled,Bt=at.init(this.clippingPlanes,zt),b=wt.get(T,x.length),b.init(),x.push(b),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Nt=E.xr.getDepthSensingMesh();Nt!==null&&Pl(Nt,k,-1/0,E.sortObjects)}Pl(T,k,0,E.sortObjects),b.finish(),C!==null&&C.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(dt,ut),ae=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ae&&F.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&at.beginShadows();let J=S.state.shadowsArray;if(Mt.render(J,T,k),Bt===!0&&at.endShadows(),(Z&&R.hasRenderPass())===!1){let Nt=b.opaque,bt=b.transmissive;if(S.setupLights(),k.isArrayCamera){let Pt=k.cameras;if(bt.length>0)for(let kt=0,Kt=Pt.length;kt<Kt;kt++){let oe=Pt[kt];Fh(Nt,bt,T,oe)}ae&&F.render(T);for(let kt=0,Kt=Pt.length;kt<Kt;kt++){let oe=Pt[kt];Uh(b,T,oe,oe.viewport)}}else bt.length>0&&Fh(Nt,bt,T,k),ae&&F.render(T),Uh(b,T,k)}j!==null&&G===0&&(Vt.updateMultisampleRenderTarget(j),Vt.updateRenderTargetMipmap(j)),Z&&R.end(E),T.isScene===!0&&T.onAfterRender(E,T,k),yt.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],Vt.setTextureUnits(S.state.textureUnits),Bt===!0&&at.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,C!==null&&C.renderEnd()};function Pl(T,k,tt,Z){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Nt=k.isArrayCamera?It:ct;if(!T.frustumCulled||T.intersectsFrustum(Nt)){Z&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Et);let bt=pt.update(T),Pt=T.material;Pt.visible&&b.push(T,bt,Pt,tt,Ot.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Nt=k.isArrayCamera?It:ct;if(!T.frustumCulled||T.intersectsFrustum(Nt)){let bt=pt.update(T),Pt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(Et)),Array.isArray(Pt)){let kt=bt.groups;for(let Kt=0,oe=kt.length;Kt<oe;Kt++){let Ut=kt[Kt],le=Pt[Ut.materialIndex];le&&le.visible&&b.push(T,bt,le,tt,Ot.z,Ut,k)}}else Pt.visible&&b.push(T,bt,Pt,tt,Ot.z,null,k)}}}let At=T.children;for(let Nt=0,bt=At.length;Nt<bt;Nt++)Pl(At[Nt],k,tt,Z)}function Uh(T,k,tt,Z){let{opaque:J,transmissive:At,transparent:Nt}=T;S.setupLightsView(tt),Bt===!0&&at.setGlobalState(E.clippingPlanes,tt),Z&&gt.viewport(U.copy(Z)),J.length>0&&Jr(J,k,tt),At.length>0&&Jr(At,k,tt),Nt.length>0&&Jr(Nt,k,tt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Fh(T,k,tt,Z){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Ut=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Ue(1,1,{generateMipmaps:!0,type:Ut?An:bn,minFilter:zn,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let At=S.state.transmissionRenderTarget[Z.id],Nt=Z.viewport||U;At.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);let bt=E.getRenderTarget(),Pt=E.getActiveCubeFace(),kt=E.getActiveMipmapLevel();E.setRenderTarget(At),E.getClearColor(W),rt=E.getClearAlpha(),rt<1&&E.setClearColor(16777215,.5),E.clear(),ae&&F.render(tt);let Kt=E.toneMapping;E.toneMapping=Dn;let oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Bt===!0&&at.setGlobalState(E.clippingPlanes,Z),Jr(T,tt,Z),Vt.updateMultisampleRenderTarget(At),Vt.updateRenderTargetMipmap(At),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let le=0,De=k.length;le<De;le++){let be=k[le],{object:Se,geometry:Ke,material:Ft,group:an}=be;if(Ft.side===mn&&Se.layers.test(Z.layers)){let me=Ft.side;Ft.side=cn,Ft.needsUpdate=!0,Oh(Se,tt,Z,Ke,Ft,an),Ft.side=me,Ft.needsUpdate=!0,Ut=!0}}Ut===!0&&(Vt.updateMultisampleRenderTarget(At),Vt.updateRenderTargetMipmap(At))}E.setRenderTarget(bt,Pt,kt),E.setClearColor(W,rt),oe!==void 0&&(Z.viewport=oe),E.toneMapping=Kt}function Jr(T,k,tt){let Z=k.isScene===!0?k.overrideMaterial:null;for(let J=0,At=T.length;J<At;J++){let Nt=T[J],{object:bt,geometry:Pt,group:kt}=Nt,Kt=Nt.material;Kt.allowOverride===!0&&Z!==null&&(Kt=Z),bt.layers.test(tt.layers)&&Oh(bt,k,tt,Pt,Kt,kt)}}function Oh(T,k,tt,Z,J,At){C!==null&&J.isNodeMaterial&&C.setObject(T,J),T.onBeforeRender(E,k,tt,Z,J,At),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(E,k,tt,Z,T,At),J.transparent===!0&&J.side===mn&&J.forceSinglePass===!1?(J.side=cn,J.needsUpdate=!0,E.renderBufferDirect(tt,k,Z,J,T,At),J.side=Kn,J.needsUpdate=!0,E.renderBufferDirect(tt,k,Z,J,T,At),J.side=mn):E.renderBufferDirect(tt,k,Z,J,T,At),T.onAfterRender(E,k,tt,Z,J,At)}function Bh(T){let k=0;for(let tt of T)tt.texture!==null&&k++;return k}function qs(T,k,tt){k.isScene!==!0&&(k=Wt);let Z=Lt.get(T),J=S.state.lights,At=S.state.shadowsArray,Nt=J.state.version,bt=ht.getParameters(T,J.state,At,k,tt,S.state.lightProbeGridArray),Pt=ht.getProgramCacheKey(bt),kt=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let Kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=L.get(T.envMap||Z.environment,Kt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",_e),kt=new Map,Z.programs=kt,Z.programVariants=new Map);let oe=kt.get(Pt);if(oe!==void 0){if(Z.currentProgram===oe&&Z.lightsStateVersion===Nt)return zh(T,bt),oe}else bt.uniforms=ht.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,tt,bt),T.onBeforeCompile(bt,E),oe=ht.acquireProgram(bt,Pt),kt.set(Pt,oe),Z.uniforms=bt.uniforms;let Ut=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=at.uniform),zh(T,bt),Z.needsLights=yp(T),Z.lightsStateVersion=Nt,Z.needsLights&&(Ut.ambientLightColor.value=J.state.ambient,Ut.lightProbe.value=J.state.probe,Ut.sunLights.value=J.state.sun,Ut.sunLightShadows.value=J.state.sunShadow,Ut.directionalLights.value=J.state.directional,Ut.directionalLightShadows.value=J.state.directionalShadow,Ut.spotLights.value=J.state.spot,Ut.spotLightShadows.value=J.state.spotShadow,Ut.rectAreaLights.value=J.state.rectArea,Ut.ltc_1.value=J.state.rectAreaLTC1,Ut.ltc_2.value=J.state.rectAreaLTC2,Ut.pointLights.value=J.state.point,Ut.pointLightShadows.value=J.state.pointShadow,Ut.hemisphereLights.value=J.state.hemi,Ut.sunShadowMatrix.value=J.state.sunShadowMatrix,Ut.sunShadowCascade.value=J.state.sunShadowCascade,Ut.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ut.spotLightMatrix.value=J.state.spotLightMatrix,Ut.spotLightMap.value=J.state.spotLightMap,Ut.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Bh(S.state.lightProbeGridArray),Z.currentProgram=oe,Z.uniformsList=null,oe}function xp(T,k,tt,Z,J){let At=Lt.get(T),Nt=At.currentProgram.id+","+Z+","+J,bt=At.programVariants.get(Nt);return bt===void 0?(bt=qs(T,k,tt),At.programVariants.set(Nt,bt)):(At.currentProgram=bt,At.uniformsList=null,At.outputColorSpace=Z,At.toneMapping=J),bt}function kh(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Is.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function zh(T,k){let tt=Lt.get(T);tt.outputColorSpace=k.outputColorSpace,tt.batching=k.batching,tt.batchingColor=k.batchingColor,tt.instancing=k.instancing,tt.instancingColor=k.instancingColor,tt.instancingMorph=k.instancingMorph,tt.skinning=k.skinning,tt.morphTargets=k.morphTargets,tt.morphNormals=k.morphNormals,tt.morphColors=k.morphColors,tt.morphTargetsCount=k.morphTargetsCount,tt.numClippingPlanes=k.numClippingPlanes,tt.numIntersection=k.numClipIntersection,tt.vertexAlphas=k.vertexAlphas,tt.vertexTangents=k.vertexTangents,tt.toneMapping=k.toneMapping}function _p(T,k,tt,Z,J){k.isScene!==!0&&(k=Wt),Vt.resetTextureUnits();let At=k.fog,Nt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,bt=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ce.workingColorSpace,Pt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,kt=L.get(Z.envMap||Nt,Pt),Kt=Z.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,oe=!!tt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ut=!!tt.morphAttributes.position,le=!!tt.morphAttributes.normal,De=!!tt.morphAttributes.color,be=Dn;Z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(be=E.toneMapping);let Se=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ke=Se!==void 0?Se.length:0,Ft=Lt.get(Z),an=S.state.lights;if(Bt===!0&&(zt===!0||T!==Q)){let Te=T===Q&&Z.id===X;at.setState(Z,T,Te)}let me=!1,Oi=!1;Z.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==an.state.version||J.isBatchedMesh&&Ft.batching===!1||!J.isBatchedMesh&&Ft.batching===!0||J.isBatchedMesh&&Ft.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ft.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ft.instancing===!1||!J.isInstancedMesh&&Ft.instancing===!0||J.isSkinnedMesh&&Ft.skinning===!1||!J.isSkinnedMesh&&Ft.skinning===!0||J.isInstancedMesh&&Ft.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ft.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ft.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ft.instancingMorph===!1&&J.morphTexture!==null||Ft.envMap!==kt||Z.fog===!0&&Ft.fog!==At||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==at.numPlanes||Ft.numIntersection!==at.numIntersection)||Ft.vertexAlphas!==Kt||Ft.vertexTangents!==oe||Ft.morphTargets!==Ut||Ft.morphNormals!==le||Ft.morphColors!==De||Ft.morphTargetsCount!==Ke||Ft.numLightProbeGrids!==Bh(S.state.lightProbeGridArray)?me=!0:(Ft.outputColorSpace!==bt||Ft.toneMapping!==be)&&(Oi=!0):(me=!0,Ft.__version=Z.version);let Qe=Ft.currentProgram;(me===!0||Oi===!0)&&(Qe=Oi===!0?xp(Z,k,J,bt,be):qs(Z,k,J),C&&Z.isNodeMaterial&&C.onUpdateProgram(Z,Qe,Ft));let Kr=!1,_i=!1,Bi=!1,de=Qe.getUniforms(),Ye=Ft.uniforms;if(gt.useProgram(Qe.program)&&(Kr=!0,_i=!0,Bi=!0),Z.id!==X&&(X=Z.id,_i=!0),Kr||Q!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(O,"projectionMatrix",T.projectionMatrix),de.setValue(O,"viewMatrix",T.matrixWorldInverse);let He=de.map.cameraPosition;He!==void 0&&He.setValue(O,qt.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&de.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,_i=!0,Bi=!0)}if(Ft.needsLights&&(an.state.sunShadowMap.length>0&&de.setValue(O,"sunShadowMap",an.state.sunShadowMap,Vt),an.state.directionalShadowMap.length>0&&de.setValue(O,"directionalShadowMap",an.state.directionalShadowMap,Vt),an.state.spotShadowMap.length>0&&de.setValue(O,"spotShadowMap",an.state.spotShadowMap,Vt),an.state.pointShadowMap.length>0&&de.setValue(O,"pointShadowMap",an.state.pointShadowMap,Vt)),J.isSkinnedMesh){de.setOptional(O,J,"bindMatrix"),de.setOptional(O,J,"bindMatrixInverse");let Te=J.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),de.setValue(O,"boneTexture",Te.boneTexture,Vt))}J.isBatchedMesh&&(de.setOptional(O,J,"batchingTexture"),de.setValue(O,"batchingTexture",J._matricesTexture,Vt),de.setOptional(O,J,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",J._indirectTexture,Vt),de.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",J._colorsTexture,Vt));let Nn=tt.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ot.update(J,tt,Qe),(_i||Ft.receiveShadow!==J.receiveShadow)&&(Ft.receiveShadow=J.receiveShadow,de.setValue(O,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(Ye.envMapIntensity.value=k.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=H_()),_i){if(de.setValue(O,"toneMappingExposure",E.toneMappingExposure),Ft.needsLights&&vp(Ye,Bi),At&&Z.fog===!0&&vt.refreshFogUniforms(Ye,At),vt.refreshMaterialUniforms(Ye,Z,K,H,S.state.transmissionRenderTarget[T.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Te=y,He=0;for(let ei of S.state.lightProbeGridArray)ei.texture!==null&&(Te.textures[He]=ei.texture,Te.min[He]=ei.boundingBox.min,Te.max[He]=ei.boundingBox.max,Te.resolution[He]=ei.resolution,He++);for(let ei in Te)Te[ei].length=He;Ye.probesSH.value=Te.textures,Ye.probesMin.value=Te.min,Ye.probesMax.value=Te.max,Ye.probesResolution.value=Te.resolution}Is.upload(O,kh(Ft),Ye,Vt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Is.upload(O,kh(Ft),Ye,Vt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&de.setValue(O,"center",J.center),de.setValue(O,"modelViewMatrix",J.modelViewMatrix),de.setValue(O,"normalMatrix",J.normalMatrix),de.setValue(O,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Te=Z.uniformsGroups;for(let He=0,ei=Te.length;He<ei;He++){let Gh=Te[He];Gt.update(Gh,Qe),Gt.bind(Gh,Qe)}}return Qe}function vp(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function yp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,k,tt){let Z=Lt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=k,Lt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:tt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let tt=Lt.get(T);tt.__webglFramebuffer=k,tt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,tt=0){j=T,V=k,G=tt;let Z=null,J=!1,At=!1;if(T){let bt=Lt.get(T);if(bt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,bt.__webglFramebuffer),U.copy(T.viewport),B.copy(T.scissor),et=T.scissorTest,gt.viewport(U),gt.scissor(B),gt.setScissorTest(et),X=-1;return}else if(bt.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Vt.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Kt=T.depthTexture;if(bt.__boundDepthTexture!==Kt){if(Kt!==null&&Lt.has(Kt)&&(T.width!==Kt.image.width||T.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(At=!0);let kt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[k])?Z=kt[k][tt]:Z=kt[k],J=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?Z=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?Z=kt[tt]:Z=kt,U.copy(T.viewport),B.copy(T.scissor),et=T.scissorTest}else U.copy(lt).multiplyScalar(K).floor(),B.copy(ft).multiplyScalar(K).floor(),et=Tt;if(tt!==0&&(Z=N),gt.bindFramebuffer(O.FRAMEBUFFER,Z)&&gt.drawBuffers(T,Z),gt.viewport(U),gt.scissor(B),gt.setScissorTest(et),J){let bt=Lt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,tt)}else if(At){let bt=k;for(let Pt=0;Pt<T.textures.length;Pt++){let kt=Lt.get(T.textures[Pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pt,kt.__webglTexture,tt,bt)}}else if(T!==null&&tt!==0){let bt=Lt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bt.__webglTexture,tt)}X=-1};function Vh(T){let k=Lt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Jt.textureFormatReadable(T.format),k.__typeReadable=Jt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,tt,Z,J,At,Nt,bt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){gt.bindFramebuffer(O.FRAMEBUFFER,Pt);try{let kt=T.textures[bt],Kt=kt.format,oe=kt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt);let Ut=Vh(kt);if(Ut.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Z&&tt>=0&&tt<=T.height-J&&O.readPixels(k,tt,Z,J,xt.convert(Kt),xt.convert(oe),At)}finally{let kt=j!==null?Lt.get(j).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,k,tt,Z,J,At,Nt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(k>=0&&k<=T.width-Z&&tt>=0&&tt<=T.height-J){gt.bindFramebuffer(O.FRAMEBUFFER,Pt);let kt=T.textures[bt],Kt=kt.format,oe=kt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt);let Ut=Vh(kt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),O.readPixels(k,tt,Z,J,xt.convert(Kt),xt.convert(oe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let De=j!==null?Lt.get(j).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,De);let be=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await $u(O,be,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(le),O.deleteSync(be),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,tt=0){let Z=Math.pow(2,-tt),J=Math.floor(T.image.width*Z),At=Math.floor(T.image.height*Z),Nt=k!==null?k.x:0,bt=k!==null?k.y:0;Vt.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,tt,0,0,Nt,bt,J,At),gt.unbindTexture()},this.copyTextureToTexture=function(T,k,tt=null,Z=null,J=0,At=0){let Nt,bt,Pt,kt,Kt,oe,Ut,le,De,be=T.isCompressedTexture?T.mipmaps[At]:T.image;if(tt!==null)Nt=tt.max.x-tt.min.x,bt=tt.max.y-tt.min.y,Pt=tt.isBox3?tt.max.z-tt.min.z:1,kt=tt.min.x,Kt=tt.min.y,oe=tt.isBox3?tt.min.z:0;else{let de=Math.pow(2,-J);Nt=Math.floor(be.width*de),bt=Math.floor(be.height*de),T.isDataArrayTexture?Pt=be.depth:T.isData3DTexture?Pt=Math.floor(be.depth*de):Pt=1,kt=0,Kt=0,oe=0}Z!==null?(Ut=Z.x,le=Z.y,De=Z.z):(Ut=0,le=0,De=0);let Se=xt.convert(k.format),Ke=xt.convert(k.type),Ft;k.isData3DTexture?(Vt.setTexture3D(k,0),Ft=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),Ft=O.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),Ft=O.TEXTURE_2D),gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let an=gt.getParameter(O.UNPACK_ROW_LENGTH),me=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),Oi=gt.getParameter(O.UNPACK_SKIP_PIXELS),Qe=gt.getParameter(O.UNPACK_SKIP_ROWS),Kr=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,be.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,kt),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,oe);let _i=T.isDataArrayTexture||T.isData3DTexture,Bi=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let de=Lt.get(T),Ye=Lt.get(k),Nn=Lt.get(de.__renderTarget),Te=Lt.get(Ye.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,Nn.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let He=0;He<Pt;He++)_i&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,J,oe+He),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(k).__webglTexture,At,De+He)),O.blitFramebuffer(kt,Kt,kt+Nt,Kt+bt,Ut,le,Ut+Nt,le+bt,O.DEPTH_BUFFER_BIT,O.NEAREST);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||Lt.has(T)){let de=Lt.get(T),Ye=Lt.get(k);gt.bindFramebuffer(O.READ_FRAMEBUFFER,I),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Nn=0;Nn<Pt;Nn++)_i?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.__webglTexture,J,oe+Nn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,J),Bi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,At,De+Nn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,At),J!==0?O.blitFramebuffer(kt,Kt,kt+Nt,Kt+bt,Ut,le,Ut+Nt,le+bt,O.COLOR_BUFFER_BIT,O.NEAREST):Bi?O.copyTexSubImage3D(Ft,At,Ut,le,De+Nn,kt,Kt,Nt,bt):O.copyTexSubImage2D(Ft,At,Ut,le,kt,Kt,Nt,bt);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Bi?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ft,At,Ut,le,De,Nt,bt,Pt,Se,Ke,be.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Ft,At,Ut,le,De,Nt,bt,Pt,Se,be.data):O.texSubImage3D(Ft,At,Ut,le,De,Nt,bt,Pt,Se,Ke,be):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,Ut,le,Nt,bt,Se,Ke,be.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,Ut,le,be.width,be.height,Se,be.data):O.texSubImage2D(O.TEXTURE_2D,At,Ut,le,Nt,bt,Se,Ke,be);gt.pixelStorei(O.UNPACK_ROW_LENGTH,an),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,Oi),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,Kr),At===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Ft),gt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){V=0,G=0,j=null,gt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var re=(i,t,e)=>i<t?t:i>e?e:i,fi=(i,t,e)=>i+(t-i)*e,Ze=(i,t,e)=>{let n=re((i-t)/(e-t),0,1);return n*n*(3-2*n)};function Ce(i){let t=2166136261;for(let n of String(i))t^=n.charCodeAt(0),t=Math.imul(t,16777619);let e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e}var ge={shell:0,deck:1,web:2,bulkhead:3,cap:4},W_=1200,q_=3600,X_=[1,.62,.75,.8,1],Y_={knots:[[0,92,64,0],[.125,104,72,0],[.14,72,50,0],[.215,68,48,0],[.235,118,54,0],[.4,128,64,2],[.62,120,60,2],[.7,104,52,0],[.715,80,40,-3],[.79,76,38,-3],[.81,98,40,-3],[.93,62,27,-5],[1,24,12,-8]],corner:1.6,taper:.16},$_={knots:[[0,84,84,0],[.09,84,84,0],[.1,62,62,0],[.3,62,62,0],[.31,92,92,0],[.42,92,92,0],[.43,64,64,0],[.57,64,64,0],[.58,92,92,0],[.69,92,92,0],[.7,62,62,0],[.9,62,62,0],[.91,84,84,0],[1,84,84,0]],corner:1.3},Z_={ship:Y_,spine:$_},Ds={high:{stations:72,wide:10,tall:6,every:6,decks:[2,4],skin:6,plate:3},medium:{stations:60,wide:8,tall:6,every:6,decks:[2,4],skin:5,plate:2},low:{stations:46,wide:6,tall:4,every:5,decks:[2],skin:3,plate:2}};function Dd(i,t){let e=i.knots,n=1;for(;n<e.length-1&&t>e[n][0];)n++;let s=e[n-1],r=e[n],a=(t-s[0])/(r[0]-s[0]);return{w:fi(s[1],r[1],a),h:fi(s[2],r[2],a),y:fi(s[3],r[3],a)}}function $c({design:i="ship",tier:t="high",length:e=W_,seed:n="hull",stations:s}={}){let r=Z_[i],a=Ds[t],o=Ce(n),l=s??a.stations,c=a.wide,u=i==="spine"?a.wide:a.tall,h=i==="spine"?[Math.floor(c/2)]:a.decks,d=c/2,p=Array.from({length:l+1},(C,N)=>N/l);for(let[C]of r.knots){let N=Math.round(C*l);Math.abs(p[N]-C)<.6/l&&(p[N]=C)}let m=new Map,_=[],f=[],g=2*(c+u),v=C=>(C=(C%g+g)%g,C<c?[C,0]:C<c+u?[c,C-c]:C<2*c+u?[2*c+u-C,u]:[0,g-C]),M=new Map,y=(C,N,I)=>{let z=(I*64+N)*64+C,V=m.get(z);if(V===void 0){let G=Dd(r,p[I]),j=2*C/c-1,X=2*N/u-1,Q=Math.abs(j)+Math.abs(X),U=Math.min(1,r.corner/Math.max(Q,1e-6)),B=I===0||I===l||a.every&&I%a.every===0;M.has(z)||M.set(z,B?0:o.range(-.2,.2));let et=(p[I]-.5)*e+M.get(z)*e/l;V=_.length/3,_.push(et,G.y+X*U*G.h,j*U*G.w*(1-(r.taper??0)*X)),f.push([C,N,I]),m.set(z,V)}return V},b=[],S=[],x=[],w=[],R=C=>Math.min(Math.floor(C/a.every),Math.ceil(l/a.every)-1),E=(C,N,I,z,V,G)=>{b.push(C,N,I,z),S.push(V),x.push(R(G)),w.push(o())};for(let C=0;C<=l;C++){if(C===0||C===l||C%a.every===0){let N=C===0||C===l?ge.cap:ge.bulkhead;for(let I=0;I<u;I++)for(let z=0;z<c;z++){let V=[y(z,I,C),y(z+1,I,C),y(z+1,I+1,C),y(z,I+1,C)];C===0&&V.reverse(),E(...V,N,C)}}if(C===l)break;for(let N=0;N<g;N++){let[I,z]=v(N),[V,G]=v(N+1);E(y(I,z,C),y(V,G,C),y(V,G,C+1),y(I,z,C+1),ge.shell,C)}for(let N of h)for(let I=0;I<c;I++)E(y(I,N,C),y(I+1,N,C),y(I+1,N,C+1),y(I,N,C+1),ge.deck,C);for(let N=0;N<u;N++)E(y(d,N,C),y(d,N+1,C),y(d,N+1,C+1),y(d,N,C+1),ge.web,C)}let D=Math.ceil(l/a.every);return Nd({rest:_,quads:b,kind:S,bay:x,tint:w,bays:D,perimeter:g,stations:l,length:e,design:i,every:a.every,us:p,profile:C=>Dd(r,C)})}function Zc(i){let t={rest:[],quads:[],kind:[],bay:[],tint:[],body:[],hulls:i,bays:0};return i.forEach((e,n)=>{let s=t.rest.length/3;for(let r of e.rest)t.rest.push(r);for(let r of e.quads)t.quads.push(r+s);for(let r of e.kind)t.kind.push(r);for(let r of e.bay)t.bay.push(r+t.bays);for(let r of e.tint)t.tint.push(r);for(let r=0;r<e.rest.length/3;r++)t.body.push(n);e.firstNode=s,e.firstBay=t.bays,e.firstQuad=t.quads.length/4-e.quads.length/4,t.bays+=e.bays}),Nd(t)}function Nd(i){let t=i.quads.length/4,e=i.rest.length/3;i.Q=t,i.N=e,i.rest=Float64Array.from(i.rest),i.quads=Int32Array.from(i.quads),i.kind=Uint8Array.from(i.kind),i.bay=Int16Array.from(i.bay),i.body=i.body?Uint8Array.from(i.body):new Uint8Array(e);let n=i.rest,s=i.quads;i.normal=new Float64Array(t*3),i.area=new Float64Array(t),i.centre=new Float64Array(t*3),i.mass=new Float64Array(e),i.quadMass=new Float64Array(t);for(let a=0;a<t;a++){let[o,l,c,u]=[0,1,2,3].map(_=>s[a*4+_]*3),h=[0,1,2].map(_=>n[c+_]-n[o+_]),d=[0,1,2].map(_=>n[u+_]-n[l+_]),p=[h[1]*d[2]-h[2]*d[1],h[2]*d[0]-h[0]*d[2],h[0]*d[1]-h[1]*d[0]].map(_=>_/2),m=Math.hypot(...p)||1;i.area[a]=m;for(let _=0;_<3;_++)i.normal[a*3+_]=p[_]/m,i.centre[a*3+_]=(n[o+_]+n[l+_]+n[c+_]+n[u+_])/4;i.quadMass[a]=m*q_*X_[i.kind[a]];for(let _=0;_<4;_++)i.mass[s[a*4+_]]+=i.quadMass[a]/4}let r=new Map;for(let a=0;a<t;a++)for(let o=0;o<4;o++){let l=s[a*4+o],c=s[a*4+(o+1)%4],u=Math.min(l,c)*1e6+Math.max(l,c);r.has(u)||r.set(u,[]),r.get(u).push(a*4+o)}i.next=new Int32Array(t*4).fill(-1),i.nextA=new Uint8Array(t*4),i.nextB=new Uint8Array(t*4);for(let a of r.values())for(let o of a){let l=o>>2,c=f=>f===ge.shell||f===ge.cap,u=-1,h=-9;for(let f of a){if(f===o)continue;let g=f>>2,v=[0,1,2].reduce((y,b)=>y+i.normal[l*3+b]*i.normal[g*3+b],0),M=(i.kind[l]===i.kind[g]?4:0)+(c(i.kind[l])&&c(i.kind[g])?3:0)+Math.abs(v);M>h&&(h=M,u=f)}if(u<0)continue;let d=u>>2,p=s[l*4+(o&3)],m=[0,1,2,3].find(f=>s[d*4+f]===p),_=[0,1,2,3].find(f=>s[d*4+f]===s[l*4+((o&3)+1)%4]);i.next[o]=d,i.nextA[o]=m,i.nextB[o]=_}return i}var Ko=2400,Ve=1/240,Qo=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]],jo=16,Ns=class{constructor(t,{strength:e=1,ductility:n=1,seed:s="steel",capacity:r=3}={}){this.s=t,this.r=Ce(s),this.time=0,this.sweep=0,this.strength=e,this.ductility=n;let{N:a,Q:o}=t,l=this.cap=a*r|0;this.N=a,this.Q=o,this.x=new Float64Array(l*3),this.p=new Float64Array(l*3),this.v=new Float64Array(l*3),this.f=new Float64Array(l*3),this.w=new Float64Array(l),this.m=new Float64Array(l),this.x.set(t.rest),this.origin=new Int32Array(l),this.body=new Uint8Array(l),this.heat=new Float32Array(l),this.parent=new Int32Array(l).fill(-1);for(let f=0;f<a;f++)this.m[f]=t.mass[f],this.w[f]=1/t.mass[f],this.origin[f]=f,this.body[f]=t.body[f];this.q=Int32Array.from(t.quads),this.fan=new Int32Array(l*jo),this.fans=new Uint8Array(l);for(let f=0;f<o*4;f++){let g=this.q[f];this.fan[g*jo+this.fans[g]++]=f}let c=this.B=o*6;this.a=new Int32Array(c),this.b=new Int32Array(c),this.L=new Float64Array(c),this.L0=new Float64Array(c),this.y=new Float64Array(c),this.y0=new Float64Array(c),this.tear=new Float64Array(c),this.soft=new Float64Array(c),this.yieldAt=new Float32Array(o).fill(-1);let u=t.rest,h=Ve*Ve,d=(f,g)=>Math.hypot(u[f*3]-u[g*3],u[f*3+1]-u[g*3+1],u[f*3+2]-u[g*3+2]);for(let f=0;f<o;f++){let g=t.kind[f],v=(.72+.56*this.r())*(g===ge.bulkhead?.62:g===ge.deck?.7:g===ge.web?1.1:1);for(let M=0;M<6;M++){let y=f*6+M,b=this.q[f*4+Qo[M][0]],S=this.q[f*4+Qo[M][1]],x=d(b,S);this.a[y]=b,this.b[y]=S,this.L[y]=this.L0[y]=x;let w=x<1e-6?0:(this.m[b]+this.m[S])*.5*Ko*Ko/(x*x)*.45;this.soft[y]=x<1e-6?0:1/(w*h),this.y[y]=this.y0[y]=.0028*e*v,this.tear[y]=1+(M<4?.2:.34)*n*(.7+.6*this.r())}}this.tear0=Float64Array.from(this.tear);let p=[],m=new Set;for(let f=0;f<o;f++)for(let g=0;g<4;g++){let v=f*4+g,M=t.next[v];if(M<=f||t.kind[M]!==t.kind[f])continue;let y=(g+3)%4,b=(g+2)%4,S=t.nextA[v],x=t.nextB[v],w=(S-x+4)%4,R=(S+w)%4,E=(x-w+8)%4;for(let[D,C]of[[y,R],[b,E]]){let N=this.q[f*4+D],I=this.q[M*4+C],z=Math.min(N,I)*1e6+Math.max(N,I);m.has(z)||(m.add(z),p.push([f,D,M,C,v]))}}let _=this.D=p.length;this.ba=new Int32Array(_),this.bb=new Int32Array(_),this.bL=new Float64Array(_),this.bL0=new Float64Array(_),this.by=new Float64Array(_),this.bs=new Float64Array(_),this.bend=p,this.near=Array.from({length:o},()=>[]),p.forEach(([f,g,v,M],y)=>{let b=this.q[f*4+g],S=this.q[v*4+M],x=d(b,S);this.ba[y]=b,this.bb[y]=S,this.bL[y]=this.bL0[y]=x,this.by[y]=.0035*e,this.bs[y]=1/((this.m[b]+this.m[S])*.5*Ko*Ko/(x*x)*.4*h),this.near[f].push(y),this.near[v].push(y)}),this.glow=.5,this.torn=[],this.events=[],this.tears=0,this.fields=[],this.touch=null,this.contactAt=0,this.hits=0}place(t,e){for(let n=0;n<this.N;n++)this.body[n]===t&&e(this.x,this.v,n*3)}advance(t){for(let e=0;e<t;e++)this.touch&&this.contactAt++%4===0&&this.findPairs(4),this.tick()}tick(){let{x:t,p:e,v:n,f:s,w:r,N:a}=this,o=Ve;s.fill(0,0,a*3);for(let c of this.fields)c(this,o);for(let c=0,u=0;c<a;c++,u+=3){let h=r[c]*o;e[u]=t[u],e[u+1]=t[u+1],e[u+2]=t[u+2],t[u]+=(n[u]+=s[u]*h)*o,t[u+1]+=(n[u+1]+=s[u+1]*h)*o,t[u+2]+=(n[u+2]+=s[u+2]*h)*o}this.solve(),this.touch&&this.pairs&&this.collide();let l=1/o;for(let c=0,u=a*3;c<u;c++)n[c]=(t[c]-e[c])*l;this.time+=o,this.torn.length&&this.rip()}solve(){let{x:t,p:e,w:n,a:s,b:r,L:a,L0:o,y:l,y0:c,tear:u,soft:h,B:d}=this,p=.5,m=this.sweep++&1;for(let S=0;S<d;S++){let x=m?d-1-S:S;if(o[x]<1e-6)continue;let w=s[x],R=r[x],E=w*3,D=R*3,C=t[D]-t[E],N=t[D+1]-t[E+1],I=t[D+2]-t[E+2],z=Math.sqrt(C*C+N*N+I*I)+1e-9,V=a[x],G=z-V,j=V*l[x];if(G>j){V+=G-j;let it=V/o[x]-1;l[x]=c[x]*(it<.05?1+it*9:Math.max(.4,1.45-(it-.05)*5)),a[x]=V,G=j;let H=x/6|0;this.yieldAt[H]<0&&(this.yieldAt[H]=this.time+Ve),V>o[x]*u[x]&&this.torn.push(x)}else if(G<-j){let it=1-V/o[x];if(it<.72){V+=G+j,a[x]=V,l[x]=c[x]*(it<.45?Math.max(.38,1-it*4):.38+(it-.45)*9);let H=x/6|0;this.yieldAt[H]<0&&(this.yieldAt[H]=this.time+Ve)}G=-j}let X=n[w],Q=n[R],U=h[x],B=((t[D]-e[D]-t[E]+e[E])*C+(t[D+1]-e[D+1]-t[E+1]+e[E+1])*N+(t[D+2]-e[D+2]-t[E+2]+e[E+2])*I)/z,et=(G+p*B*.5)/(z*((1+p*.5)*(X+Q)+U)),W=et*X,rt=et*Q;t[E]+=C*W,t[E+1]+=N*W,t[E+2]+=I*W,t[D]-=C*rt,t[D+1]-=N*rt,t[D+2]-=I*rt}let{ba:_,bb:f,bL:g,bL0:v,by:M,bs:y,D:b}=this;for(let S=0;S<b;S++){let x=_[S];if(x<0)continue;let w=f[S],R=x*3,E=w*3,D=t[E]-t[R],C=t[E+1]-t[R+1],N=t[E+2]-t[R+2],I=Math.sqrt(D*D+C*C+N*N)+1e-9,z=g[S],V=I-z,G=v[S]*M[S];V>G?(g[S]=z+V-G,V=G):V<-G&&(z>v[S]*.3&&(g[S]=z+V+G),V=-G);let j=V/(I*(n[x]+n[w]+y[S])),X=j*n[x],Q=j*n[w];t[R]+=D*X,t[R+1]+=C*X,t[R+2]+=N*X,t[E]-=D*Q,t[E+1]-=C*Q,t[E+2]-=N*Q}}centroid(t,e){let{q:n,x:s}=this;for(let r=0;r<3;r++)e[r]=(s[n[t*4]*3+r]+s[n[t*4+1]*3+r]+s[n[t*4+2]*3+r]+s[n[t*4+3]*3+r])/4;return e}rip(){let t=this.torn,e=Math.max(6,this.Q>>7),n=0;for(let s of t){if(n>=e)break;this.split(s)&&n++}t.length=0}loose(t){let{s:e,q:n}=this,s=0;for(let r=0;r<4;r++){let a=t*4+r,o=e.next[a];(o<0||n[a]!==n[o*4+e.nextA[a]]&&n[t*4+(r+1&3)]!==n[o*4+e.nextB[a]])&&s++}return s}split(t){let e=t/6|0;if(this.loose(e)>1&&this.r()<.93)return this.tear[t]*=1.35,!1;let{a:n,b:s,x:r,fan:a,fans:o}=this,l=[n[t],s[t]],c=[0,1,2].map(f=>r[s[t]*3+f]-r[n[t]*3+f]),u=null;for(let f of l){if(this.N+3>=this.cap)return!1;let g=o[f];if(g<2)continue;let v=[0,0,0],M=[],y=[];for(let S=0;S<g;S++){let x=a[f*jo+S];this.centroid(x>>2,v),((v[0]-r[f*3])*c[0]+(v[1]-r[f*3+1])*c[1]+(v[2]-r[f*3+2])*c[2]>0?M:y).push(x)}if(!M.length||!y.length)continue;let b=g+this.r()*1.5;(!u||b<u.score)&&(u={n:f,front:M,rear:y,score:b})}if(!u)return!1;let{n:h,front:d,rear:p}=u,m=[...this.islands(h,p),...this.islands(h,d)];o[h]=0;let _=new Set;m.forEach((f,g)=>{let v=g?this.N++:h;if(g||(this.heat[h]=Math.max(this.heat[h],this.glow)),g){for(let y=0;y<3;y++)r[v*3+y]=r[h*3+y],this.v[v*3+y]=this.v[h*3+y],this.p[v*3+y]=this.p[h*3+y];this.origin[v]=this.origin[h],this.parent[v]=h,this.body[v]=this.body[h]}g&&(this.heat[v]=Math.max(this.heat[h],this.glow));let M=0;o[v]=0;for(let y of f)a[v*jo+o[v]++]=y,this.q[y]=v,M+=this.s.quadMass[y>>2]/4,_.add(y>>2);this.m[v]=M,this.w[v]=1/M});for(let f of _)for(let g=0;g<6;g++)n[f*6+g]=this.q[f*4+Qo[g][0]],s[f*6+g]=this.q[f*4+Qo[g][1]];for(let f of _)for(let g of this.near[f]){let[v,M,y,b,S]=this.bend[g],x=this.q[v*4+(S&3)]===this.q[y*4+this.s.nextA[S]],w=this.q[v*4+((S&3)+1)%4]===this.q[y*4+this.s.nextB[S]];x&&w?(this.ba[g]=this.q[v*4+M],this.bb[g]=this.q[y*4+b]):this.ba[g]=-1}return this.tears++,this.events.push({type:"tear",time:this.time,node:h,other:this.N-1,quad:t/6|0,dir:c}),!0}islands(t,e){let n=[],s=new Set(e);for(;s.size;){let[r]=s;s.delete(r);let a=[r];for(let o=0;o<a.length;o++)for(let l of s)this.share(a[o]>>2,l>>2,t)&&(s.delete(l),a.push(l));n.push(a)}return n}share(t,e,n){for(let s=0;s<4;s++){let r=this.q[t*4+s];if(r!==n){for(let a=0;a<4;a++)if(this.q[e*4+a]===r)return!0}}return!1}findPairs(t){let{x:e,v:n,N:s}=this,r=this.touch,a=r*1.6,o=this.cells??=new Map;o.clear();let l=(m,_,f)=>((m+512)*1024+(_+512))*1024+(f+512),c=this.pairs??=[];c.length=0;let u=this.s.rest,h=0;for(let m=0;m<s*3;m++)Math.abs(n[m])>h&&(h=Math.abs(n[m]));let d=r+Math.min(r*.6,h*Ve*t*2),p=d*d;for(let m=0;m<s;m++){let _=Math.floor(e[m*3]/a),f=Math.floor(e[m*3+1]/a),g=Math.floor(e[m*3+2]/a);for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++)for(let S=-1;S<=1;S++){let x=o.get(l(_+y,f+b,g+S));if(x)for(let w of x){let R=e[m*3]-e[w*3],E=e[m*3+1]-e[w*3+1],D=e[m*3+2]-e[w*3+2];if(!(R*R+E*E+D*D>p)){if(this.body[m]===this.body[w]){let C=this.origin[m]*3,N=this.origin[w]*3,I=u[C]-u[N],z=u[C+1]-u[N+1],V=u[C+2]-u[N+2];if(I*I+z*z+V*V<r*r*4.8)continue}c.push(m,w)}}}let v=l(_,f,g),M=o.get(v);M?M.push(m):o.set(v,[m])}}collide(){let{x:t,p:e,w:n,pairs:s,heat:r}=this,a=this.touch,o=.35;for(let l=0;l<s.length;l+=2){let c=s[l],u=s[l+1],h=c*3,d=u*3,p=t[d]-t[h],m=t[d+1]-t[h+1],_=t[d+2]-t[h+2],f=p*p+m*m+_*_;if(f>=a*a||f<1e-6)continue;let g=Math.sqrt(f),v=n[c]+n[u],M=p/g,y=m/g,b=_/g,S=Math.min(a-g,.35)/v;t[h]-=M*S*n[c],t[h+1]-=y*S*n[c],t[h+2]-=b*S*n[c],t[d]+=M*S*n[u],t[d+1]+=y*S*n[u],t[d+2]+=b*S*n[u];let x=t[d]-e[d]-t[h]+e[h],w=t[d+1]-e[d+1]-t[h+1]+e[h+1],R=t[d+2]-e[d+2]-t[h+2]+e[h+2],E=x*M+w*y+R*b;x-=M*E,w-=y*E,R-=b*E;let D=o/v;if(t[h]+=x*D*n[c],t[h+1]+=w*D*n[c],t[h+2]+=R*D*n[c],t[d]-=x*D*n[u],t[d+1]-=w*D*n[u],t[d+2]-=R*D*n[u],this.body[c]!==this.body[u]){this.hits++;let C=Math.hypot(x,w,R)/Ve;C>25&&(r[c]=Math.min(1,r[c]+C*2e-5),r[u]=Math.min(1,r[u]+C*2e-5)),this.firstHit===void 0&&(this.firstHit=this.time,this.hitAt=[(t[h]+t[d])/2,(t[h+1]+t[d+1])/2,(t[h+2]+t[d+2])/2])}}}momentum(){let{m:t,v:e,x:n,N:s}=this,r=[0,0,0],a=[0,0,0],o=0;for(let l=0;l<s;l++){let c=l*3,u=t[l];o+=u;for(let h=0;h<3;h++)r[h]+=u*e[c+h];a[0]+=u*(n[c+1]*e[c+2]-n[c+2]*e[c+1]),a[1]+=u*(n[c+2]*e[c]-n[c]*e[c+2]),a[2]+=u*(n[c]*e[c+1]-n[c+1]*e[c])}return{P:r,A:a,mass:o}}};var tl=class{constructor(t,e){this.s=t,this.cap=e,this.nodeRows=Math.ceil(e*4/1024),this.nodes=new Float32Array(this.nodeRows*1024*4),this.cellRows=Math.ceil(t.Q*3/1024),this.cells=new Float32Array(this.cellRows*1024*4),this.D=new Float64Array(e*9),this.n=new Float32Array(e),this.es=new Float32Array(e),this.ex=new Float32Array(e),this.inv=new Float64Array(t.Q*9),this.len=new Float64Array(t.Q*2),this.amp=new Float32Array(t.Q*8),this.opened=[],this.wasOpen=new Uint8Array(t.Q*4),this.bays=new Uint8Array(t.bays);let n=t.rest,s=t.quads;for(let r=0;r<t.Q;r++){let[a,o,l,c]=[0,1,2,3].map(v=>s[r*4+v]*3),u=[],h=[],d=[0,1,2].map(v=>t.normal[r*3+v]);for(let v=0;v<3;v++)u[v]=(n[o+v]+n[l+v]-n[a+v]-n[c+v])/2,h[v]=(n[c+v]+n[l+v]-n[a+v]-n[o+v])/2;let p=(v,M)=>[v[1]*M[2]-v[2]*M[1],v[2]*M[0]-v[0]*M[2],v[0]*M[1]-v[1]*M[0]],m=p(h,d),_=p(d,u),f=p(u,h),g=u[0]*m[0]+u[1]*m[1]+u[2]*m[2]||1;for(let v=0;v<3;v++)this.inv[r*9+v]=m[v]/g,this.inv[r*9+3+v]=_[v]/g,this.inv[r*9+6+v]=f[v]/g;this.len[r*2]=Math.hypot(...u),this.len[r*2+1]=Math.hypot(...h)}}reset(){this.wasOpen.fill(0),this.bays.fill(0),this.opened.length=0}pose({x:t,q:e,N:n,origin:s,heat:r,scorch:a}){let{s:o,D:l,n:c,es:u,ex:h,inv:d,len:p,nodes:m}=this,_=o.rest,f=o.Q;l.fill(0,0,n*9),c.fill(0,0,n),u.fill(0,0,n),h.fill(0,0,n);for(let g=0;g<f;g++){let v=g*4,M=e[v],y=e[v+1],b=e[v+2],S=e[v+3],x=M*3,w=y*3,R=b*3,E=S*3,D=g*9,C=(t[w]+t[R]-t[x]-t[E])*.5,N=(t[w+1]+t[R+1]-t[x+1]-t[E+1])*.5,I=(t[w+2]+t[R+2]-t[x+2]-t[E+2])*.5,z=(t[E]+t[R]-t[x]-t[w])*.5,V=(t[E+1]+t[R+1]-t[x+1]-t[w+1])*.5,G=(t[E+2]+t[R+2]-t[x+2]-t[w+2])*.5,j=N*G-I*V,X=I*z-C*G,Q=C*V-N*z,U=1/(Math.sqrt(j*j+X*X+Q*Q)+1e-9);j*=U,X*=U,Q*=U;let B=d[D],et=d[D+1],W=d[D+2],rt=d[D+3],it=d[D+4],H=d[D+5],K=d[D+6],dt=d[D+7],ut=d[D+8],lt=C*B+z*rt+j*K,ft=C*et+z*it+j*dt,Tt=C*W+z*H+j*ut,ct=N*B+V*rt+X*K,It=N*et+V*it+X*dt,Bt=N*W+V*H+X*ut,zt=I*B+G*rt+Q*K,Et=I*et+G*it+Q*dt,qt=I*W+G*H+Q*ut,Ot=Math.sqrt(C*C+N*N+I*I)/p[g*2]-1,Wt=Math.sqrt(z*z+V*V+G*G)/p[g*2+1]-1;for(let ae=0;ae<4;ae++){let se=e[v+ae],O=se*9;l[O]+=lt,l[O+1]+=ft,l[O+2]+=Tt,l[O+3]+=ct,l[O+4]+=It,l[O+5]+=Bt,l[O+6]+=zt,l[O+7]+=Et,l[O+8]+=qt,c[se]++,u[se]+=Ot,h[se]+=Wt}}for(let g=0;g<n;g++){let v=1/(c[g]||1),M=g*9,y=s[g]*3,b=g*3,S=g*16,x=_[y],w=_[y+1],R=_[y+2];for(let E=0;E<3;E++){let D=l[M+E*3]*v,C=l[M+E*3+1]*v,N=l[M+E*3+2]*v;m[S+E*4]=D,m[S+E*4+1]=C,m[S+E*4+2]=N,m[S+E*4+3]=t[b+E]-D*x-C*w-N*R}m[S+12]=u[g]*v,m[S+13]=h[g]*v,m[S+14]=r?r[g]:0,m[S+15]=a?a[y/3]:0}this.rims(t,e)}rims(t,e){let{s:n,amp:s,cells:r,wasOpen:a}=this,o=n.Q,l=n.next,c=n.nextA,u=n.nextB;this.bays.fill(0);for(let h=0;h<o;h++){let d=h*12,p=h*4;r[d]=e[p],r[d+1]=e[p+1],r[d+2]=e[p+2],r[d+3]=e[p+3];for(let m=0;m<4;m++){let _=p+m,f=l[_],g=0,v=0;if(f>=0){let M=e[_],y=e[f*4+c[_]],b=e[p+(m+1&3)],S=e[f*4+u[_]];M!==y&&(g=Ud(t,M*3,y*3)),b!==S&&(v=Ud(t,b*3,S*3)),(g>0||v>0)&&(this.bays[n.bay[h]]=1),g>.3&&v>.3&&!a[_]&&(a[_]=1,this.opened.push(_))}r[d+4+m*2]=s[h*8+m*2]=g,r[d+5+m*2]=s[h*8+m*2+1]=v}}}};function Ud(i,t,e){let n=Math.sqrt((i[t]-i[e])**2+(i[t+1]-i[e+1])**2+(i[t+2]-i[e+2])**2)/11;return n>1?1:n}var Ie={hull:0,lining:1,rim:2,deck:3,truss:4,fitting:5,engine:6,machine:7,glass:8},Pr=3.2;function Fd(i,{skin:t,plate:e},{detail:n=1}={}){let s=[],r=[],a=[],o=[],l=[],c=[],u=[],h=[],d=Array.from({length:i.bays},()=>[]),p=Array.from({length:i.bays},()=>[]),m=u,_=null,f=i.rest,g=i.quads,v=0,M=(U,B,et)=>f[g[U*4+B]*3+et],y=(U,B,et,W)=>(M(U,0,W)*(1-B)+M(U,1,W)*B)*(1-et)+(M(U,3,W)*(1-B)+M(U,2,W)*B)*et,b=(U,B,et,W,rt,it,H,K,dt)=>(s.push(B[0],B[1],B[2]),r.push(Math.round(et[0]*127),Math.round(et[1]*127),Math.round(et[2]*127),0),a.push(U),o.push(Math.round(Math.min(1,Math.max(0,W))*65535),Math.round(Math.min(1,Math.max(0,rt))*65535)),Math.abs(et[0])>.7?l.push(B[2],B[1]):Math.abs(et[1])>Math.abs(et[2])?l.push(B[0],B[2]):l.push(B[0],B[1]),c.push(it,H,Math.round(K*255),Math.round(dt*255)),v++),S=(U,B,et,W)=>{let rt=W?[U,et,B]:[U,B,et];m.push(...rt),_?.push(...rt)},x=(U,B,et,W,rt,it,H)=>{let K=v,dt=it?H.map(ut=>-ut):H;for(let ut=0;ut<=B;ut++)for(let lt=0;lt<=B;lt++){let ft=lt/B,Tt=ut/B;b(U,[0,1,2].map(ct=>y(U,ft,Tt,ct)+H[ct]*et),dt,ft,Tt,W,255,rt,i.tint[U])}for(let ut=0;ut<B;ut++)for(let lt=0;lt<B;lt++){let ft=K+ut*(B+1)+lt;S(ft,ft+1,ft+B+2,it),S(ft,ft+B+2,ft+B+1,it)}},w=(U,B,et,W,rt)=>{for(let it=0;it<4;it++){let H=v,K=ft=>it===0?[ft,0]:it===1?[1,ft]:it===2?[1-ft,1]:[0,1-ft],dt=K(.5),ut=[0,1,2].map(ft=>y(U,dt[0],dt[1],ft)-i.centre[U*3+ft]),lt=Math.hypot(...ut)||1;for(let ft=0;ft<3;ft++)ut[ft]/=lt;for(let ft=0;ft<=B;ft++){let[Tt,ct]=K(ft/B);for(let It of[et,W])b(U,[0,1,2].map(Bt=>y(U,Tt,ct,Bt)+rt[Bt]*It),ut,Tt,ct,Ie.rim,it,1,i.tint[U])}for(let ft=0;ft<B;ft++){let Tt=H+ft*2;S(Tt,Tt+1,Tt+3),S(Tt,Tt+3,Tt+2)}}},R=(U,B,et,W,rt,it,H,{type:K=Ie.fitting,base:dt=0,ao:ut=.55,rnd:lt=.5,taper:ft=0,turn:Tt=0}={})=>{let ct=[0,1,2].map(Dt=>M(U,1,Dt)-M(U,0,Dt)),It=[0,1,2].map(Dt=>M(U,3,Dt)-M(U,0,Dt)),Bt=Math.hypot(...ct)||1,zt=Math.hypot(...It)||1,Et=_;H<4&&Math.min(rt,it)<9&&(_=null);let qt=[0,1,2].map(Dt=>y(U,et,W,Dt)),Ot=ct.map(Dt=>Dt/Bt);if(Math.abs(B[0])<.8){let Dt=[0,-B[2],B[1]],Jt=Math.hypot(...Dt),gt=Dt[1]*ct[1]+Dt[2]*ct[2]<0?-1:1;Math.abs(ct[0])<Bt*.5&&(Ot=Dt.map(jt=>jt/Jt*gt))}let Wt=[B[1]*Ot[2]-B[2]*Ot[1],B[2]*Ot[0]-B[0]*Ot[2],B[0]*Ot[1]-B[1]*Ot[0]],ae=Wt[0]*It[0]+Wt[1]*It[1]+Wt[2]*It[2]<0?-1:1;if(Wt=Wt.map(Dt=>Dt*ae),Tt){let Dt=Math.cos(Tt),Jt=Math.sin(Tt),gt=Ot.map((jt,Lt)=>jt*Dt+Wt[Lt]*Jt);Wt=Wt.map((jt,Lt)=>jt*Dt-Ot[Lt]*Jt),Ot=gt}let se=(Dt,Jt,gt)=>{let jt=gt>0?1-ft:1;return[[0,1,2].map(Vt=>qt[Vt]+Ot[Vt]*Dt*rt*.5*jt+Wt[Vt]*Jt*it*.5*jt+B[Vt]*(dt+(gt>0?H:-1))),et+Dt*rt*.5/Bt,W+Jt*it*.5/zt]},O=(Dt,Jt,gt)=>{let jt=v;Dt.forEach((A,$)=>b(U,A[0],Jt,A[1],A[2],K,255,gt[$],lt));let Lt=[0,1,2].map(A=>Dt[1][0][A]-Dt[0][0][A]),Vt=[0,1,2].map(A=>Dt[2][0][A]-Dt[0][0][A]),L=(Lt[1]*Vt[2]-Lt[2]*Vt[1])*Jt[0]+(Lt[2]*Vt[0]-Lt[0]*Vt[2])*Jt[1]+(Lt[0]*Vt[1]-Lt[1]*Vt[0])*Jt[2]<0;S(jt,jt+1,jt+2,L),S(jt,jt+2,jt+3,L)},Me=1;O([se(-1,-1,1),se(1,-1,1),se(1,1,1),se(-1,1,1)],B,[Me,Me,Me,Me]);for(let[Dt,Jt]of[[0,1],[0,-1],[1,1],[1,-1]]){let gt=(Dt?Wt:Ot).map(Lt=>Lt*Jt),jt=Dt?[[-1,Jt],[1,Jt]]:[[Jt,-1],[Jt,1]];O([se(...jt[0],0),se(...jt[1],0),se(...jt[1],1),se(...jt[0],1)],gt,[ut,ut,Me,Me])}_=Et},E=(U,B,et,W,rt,it,H)=>{let K=[0,1,2].map(ct=>y(U,et,W,ct)),dt=18,ut=Math.abs(B[1])<.9?[0,1,0]:[1,0,0],lt=[B[1]*ut[2]-B[2]*ut[1],B[2]*ut[0]-B[0]*ut[2],B[0]*ut[1]-B[1]*ut[0]],ft=Math.hypot(...lt);for(let ct=0;ct<3;ct++)lt[ct]/=ft;let Tt=[B[1]*lt[2]-B[2]*lt[1],B[2]*lt[0]-B[0]*lt[2],B[0]*lt[1]-B[1]*lt[0]];for(let ct of[0,1])for(let It=0;It<2;It++){let Bt=v,zt=[[rt,0],[rt+(it-rt)*.62,H*.4],[it,H]].slice(It,It+2);for(let[Et,qt]of zt)for(let Ot=0;Ot<=dt;Ot++){let Wt=Ot/dt*6.2832,ae=[0,1,2].map(O=>(lt[O]*Math.cos(Wt)+Tt[O]*Math.sin(Wt))*(ct?-1:1)),se=Et-ct*1.2;b(U,[0,1,2].map(O=>K[O]+(lt[O]*Math.cos(Wt)+Tt[O]*Math.sin(Wt))*se+B[O]*qt),ae,et,W,ct?Ie.engine:Ie.fitting,255,ct?1-qt/H:.8,.3)}for(let Et=0;Et<dt;Et++){let qt=Bt+Et;S(qt,qt+1,qt+dt+2,ct),S(qt,qt+dt+2,qt+dt+1,ct)}}},D=(U,B,et,W,rt)=>{let it=[0,1,2].map(ct=>y(U,et,W,ct)),H=Math.abs(B[1])<.9?[0,1,0]:[1,0,0],K=[B[1]*H[2]-B[2]*H[1],B[2]*H[0]-B[0]*H[2],B[0]*H[1]-B[1]*H[0]],dt=Math.hypot(...K);for(let ct=0;ct<3;ct++)K[ct]/=dt;let ut=[B[1]*K[2]-B[2]*K[1],B[2]*K[0]-B[0]*K[2],B[0]*K[1]-B[1]*K[0]],lt=v,ft=12,Tt=4;for(let ct=0;ct<=Tt;ct++)for(let It=0;It<=ft;It++){let Bt=It/ft*6.2832,zt=ct/Tt*1.5708,Et=[0,1,2].map(qt=>(K[qt]*Math.cos(Bt)+ut[qt]*Math.sin(Bt))*Math.cos(zt)+B[qt]*Math.sin(zt));b(U,[0,1,2].map(qt=>it[qt]+Et[qt]*rt),Et,et,W,Ie.fitting,255,.5+.5*ct/Tt,.8)}for(let ct=0;ct<Tt;ct++)for(let It=0;It<ft;It++){let Bt=lt+ct*(ft+1)+It;S(Bt,Bt+1,Bt+ft+2),S(Bt,Bt+ft+2,Bt+ft+1)}};for(let U=0;U<i.Q;U++){let B=i.kind[U],et=[0,1,2].map(H=>i.normal[U*3+H]),W=i.hulls?.findLast(H=>U>=H.firstQuad)??i,rt=()=>{m=u,_=h},it=H=>{m=d[i.bay[U]],_=H?p[i.bay[U]]:null};if(B===ge.shell||B===ge.cap){let[H,K,dt]=[0,1,2].map(Et=>i.centre[U*3+Et]),ut=H/W.length+.5,lt=W.profile(Math.min(1,Math.max(0,ut))),Tt=(B===ge.cap?Math.sign(H)*et[0]:(K-lt.y)*et[1]+dt*et[2])<0,ct=Tt?et.map(Et=>-Et):et;rt(),C(U,t,0,Ie.hull,1,Tt,ct,et),it(!1),C(U,Math.max(2,t>>1),-Pr,Ie.lining,.75,!Tt,ct,et,!0),w(U,t,0,-Pr,ct);let It=Ce("fit"+W.design+Math.round(H/9)+"/"+Math.round(K/9)+"/"+Math.round(Math.abs(dt)/9)),Bt=dt<0,zt=Et=>Bt?1-Et:Et;if(B===ge.shell)R(U,ct.map(Et=>-Et),.5,.04,N(U,0)*.98,1.6,5.5,{type:Ie.lining,base:Pr,ao:.6,rnd:.2}),R(U,ct.map(Et=>-Et),.04,.5,1.3,N(U,3)*.98,3.4,{type:Ie.lining,base:Pr,ao:.6,rnd:.3}),t>3&&R(U,ct.map(Et=>-Et),.54,.5,1,N(U,3)*.98,2.4,{type:Ie.lining,base:Pr,ao:.6,rnd:.4}),rt(),G(U,ct,ut,lt,K,dt,It,zt,W);else if(H<0&&W.design==="ship"){rt();let Et=[[0,0,27],[-52,18,17],[52,18,17],[-52,-22,17],[52,-22,17]];for(let[qt,Ot,Wt]of Et)I(U,qt,Ot+lt.y)&&(E(U,ct,...z(U,qt,Ot+lt.y),Wt*.5,Wt,Wt*1.5),R(U,ct,...z(U,qt,Ot+lt.y),Wt*1.5,Wt*1.5,5,{rnd:.2,turn:.78}))}else for(let Et=(rt(),0);Et<3*n;Et++)R(U,ct,It(),It(),It.range(3,12),It.range(3,12),It.range(1,7),{rnd:It()})}else{let H=B===ge.deck?Ie.deck:Ie.truss,K=Ce("in"+U);if(it(!0),x(U,e,.9,H,.8,!1,et),it(!1),x(U,e,-.9,H,.55,!0,et),w(U,e,.9,-.9,et),B===ge.deck){let dt=et[1]>0?et:et.map(ut=>-ut);for(let ut=0;ut<(n>.7?3:1);ut++){let lt=K()<.25;R(U,dt,K.range(.15,.85),K.range(.15,.85),K.range(2.5,8),K.range(2.5,8),lt?K.range(9,19):K.range(1.5,6),{type:Ie.machine,base:.9,rnd:K()})}R(U,dt.map(ut=>-ut),.5,.5,N(U,0)*.98,1.4,3,{type:Ie.truss,base:.9,rnd:.5})}else(B===ge.web||B===ge.bulkhead)&&(R(U,et,.5,.5,1.6,N(U,3),2.2,{type:Ie.truss,base:.9,rnd:.5}),R(U,et.map(dt=>-dt),.5,.5,N(U,0),1.6,2.2,{type:Ie.truss,base:.9,rnd:.5}))}}function C(U,B,et,W,rt,it,H,K,dt){let ut=v,lt=dt?H.map(ft=>-ft):H;for(let ft=0;ft<=B;ft++)for(let Tt=0;Tt<=B;Tt++)b(U,[0,1,2].map(ct=>y(U,Tt/B,ft/B,ct)+H[ct]*et),lt,Tt/B,ft/B,W,255,rt,i.tint[U]);for(let ft=0;ft<B;ft++)for(let Tt=0;Tt<B;Tt++){let ct=ut+ft*(B+1)+Tt,It=_;if(B%2===0&&(_=null),S(ct,ct+1,ct+B+2,it),S(ct,ct+B+2,ct+B+1,it),_=It,_&&B%2===0&&Tt%2===0&&ft%2===0){let Bt=B+1,zt=[[ct,ct+2,ct+2*Bt+2],[ct,ct+2*Bt+2,ct+2*Bt]];for(let[Et,qt,Ot]of zt)_.push(...it?[Et,Ot,qt]:[Et,qt,Ot])}}}function N(U,B){return Math.hypot(...[0,1,2].map(et=>M(U,B,et)-M(U,(B+1)%4,et)))}function I(U,B,et){let W=[0,1,2,3].map(it=>M(U,it,2)),rt=[0,1,2,3].map(it=>M(U,it,1));return B>=Math.min(...W)&&B<Math.max(...W)&&et>=Math.min(...rt)&&et<Math.max(...rt)}function z(U,B,et){let W=[.5,.5],rt=1e9;for(let it=0;it<=8;it++)for(let H=0;H<=8;H++){let K=(y(U,it/8,H/8,2)-B)**2+(y(U,it/8,H/8,1)-et)**2;K<rt&&(rt=K,W=[it/8,H/8])}return W}function V(U){return U<0}function G(U,B,et,W,rt,it,H,K,dt){let ut=N(U,0),lt=N(U,3),ft=B[1]>.8,Tt=B[1]<-.8,ct=Math.abs(B[2])>.7,It=dt.design==="ship"?W.w<82&&et<.85:W.w<70,Bt=lt/dt.length,zt=ct&&Math.abs(rt-W.y)<14,Et=(ft||Tt)&&Math.abs(it)<ut*1.1,qt=(Ot,Wt,ae,se)=>{for(let O=0;O<Ot;O++){let Me=H.range(1.5,Wt),Dt=H.range(1.5,ae),Jt=H.range(.8,se);R(U,B,K(H.range(.08,.92)),H.range(.08,.92),Me,Dt,Jt,{rnd:H(),taper:H()<.25?.2:0})}};if(!It&&!zt&&(H()<.86&&R(U,B,K(.5),.5,ut*.93,lt*H.pick([.95,.95,.62]),H.range(.7,1.7),{type:Ie.hull,ao:.7,rnd:H(),taper:.02}),H()<.2*n&&qt(2+H()*3,5,8,2.2),H()<.12*n&&R(U,B,K(H.range(.3,.7)),.5,ut*.3,lt*.7,H.range(2,3.4),{type:Ie.hull,ao:.6,rnd:H(),taper:.12})),It&&(qt((5+H()*6)*n,6,8,5),H()<.4&&R(U,B,K(.5),.5,ut*.6,lt*.8,H.range(3,6),{rnd:H(),taper:.1})),zt&&qt((4+H()*4)*n,5,6,2.6),(It||zt)&&n>.5)for(let Ot=0;Ot<3;Ot++)R(U,B,K(H.range(.1,.9)),.5,H.range(.6,1.5),lt*1.01,H.range(1,2.4),{rnd:H()});if((It||Et)&&H()<.06&&R(U,B,K(H()),H(),.6,.6,H.range(10,26),{rnd:.9}),dt.design==="ship"){if(ft&&Math.abs(it)<ut*1.1&&et>.3&&et<.665){let Ot=Math.max(0,1-Math.abs(et-.56)/.11),Wt=Math.max(Ot*Ot*46,7*H.range(.6,1.3)),ae=K(.36),se=ut*.8*(1-.15*Ot);R(U,B,ae,.5,se,lt*.9,Wt*.55+3,{type:Ie.hull,rnd:H(),taper:.05,ao:.5}),R(U,B,ae-(V(it)?-.05:.05),.5,se*.68,lt*.74,Wt*.45+2,{base:Wt*.55+3,type:Ie.hull,rnd:H(),taper:.08,ao:.5}),Ot>.55&&(R(U,B,ae,.5,se*.72,lt*.4,5,{base:Wt+5,type:Ie.glass,rnd:.5}),R(U,B,ae,.5,se*.8,lt*.5,2.4,{base:Wt+10,rnd:.4}),R(U,B,ae,.4,.9,.9,34*Ot,{base:Wt+12,rnd:.9})),qt(4*n,3,4,2)}for(let Ot of[.27,.32,.62,.67])if((ft||Tt)&&Math.abs(et-Ot)<Bt*.5&&Math.abs(it)>ut*1.6&&Math.abs(it)<ut*2.7){R(U,B,.5,.5,17,16,3,{rnd:.3,taper:.1}),R(U,B,.5,.5,13,14,6.5,{base:3,rnd:.6,taper:.28});for(let Wt of[-.12,.12])R(U,B,.5+Wt,1.05,1.5,30,1.7,{base:5,rnd:.1})}}else!It&&H()<.1&&D(U,B,K(.5),.5,H.range(5,8))}let j=new Fe;j.setAttribute("position",new Ee(new Float32Array(s),3)),j.setAttribute("normal",new Ee(new Int8Array(r),4,!0)),j.setAttribute("cell",new Ee(new Float32Array(a),1)),j.setAttribute("st",new Ee(new Uint16Array(o),2,!0)),j.setAttribute("uv",new Ee(new Float32Array(l),2)),j.setAttribute("mat",new Ee(new Uint8Array(c),4));let X=(U,B,et)=>{let W=B.length,rt=[[0,W]];for(let K of et)rt.push([W,K.length]),W+=K.length;let it=new Uint32Array(W),H=0;for(let K of[B,...et])it.set(K,H),H+=K.length;U.setIndex(new Ee(it,1)),U.boundingSphere=new $n(new q,1e6),U.userData.range=rt};X(j,u,d);let Q=new Fe;for(let U of["position","normal","cell","st","uv","mat"])Q.setAttribute(U,j.attributes[U]);return X(Q,h,p),{hull:j,shade:Q}}var J_=new Ii(-1,1,1,-1,0,1),Jc=class extends Fe{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}},K_=new Jc,Di=class{constructor(t){this._mesh=new $e(K_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,J_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Od=`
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
`,Bd=`
  int id=int(cell+.5);
  vec4 ids=at(tCell,id*3),ea=at(tCell,id*3+1),eb=at(tCell,id*3+2);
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
`,kd=Od+`
uniform mat4 viewMatrix,projectionMatrix;
uniform float uPower[40],uGas[40],uPick;
out vec3 vN,vT,vB,vP,vRest;out vec2 vUV,vST;out vec4 vMat,vS,vSeam;out float vRim,vPower,vGas,vPick;
out vec2 vSlope;
void main(){${Bd}
  vN=n;
  vT=M*(ends?vec3(0.,0.,1.):vec3(1.,0.,0.));
  vB=M*(ends?vec3(0.,1.,0.):flat_?vec3(0.,0.,1.):vec3(0.,1.,0.));
  vP=world;vRest=rest;vUV=uv;vST=st;vMat=mat;vS=vec4(strain,S.zw);vSeam=seam;vRim=edge<4?1.:rim;vSlope=b3.yz;
  int bay=clamp(int(at(tFixed,id*3).w+.5),0,39);
  vPower=uPower[bay];vGas=uGas[bay];vPick=uPick>=-.5&&id==int(uPick+.5)?1.:0.;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,zd=Od+`
uniform mat4 viewMatrix,projectionMatrix;
out vec3 vRest;
void main(){${Bd}
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Vd="precision highp float;uniform vec4 uCut;in vec3 vRest;out vec4 o;void main(){if(dot(uCut.xyz,uCut.xyz)>.5&&dot(vRest,uCut.xyz)>uCut.w)discard;o=vec4(1.);}",Gd=`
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
`,Hd=`
precision highp float;precision highp int;
uniform sampler2D tPanel,tCloud,tMark;
uniform float uDetail,uWave,uTime,uStressView,uPlateGrid,uPaint;
uniform vec3 uEye;
uniform vec4 uCut;
in vec3 vN,vT,vB,vP,vRest;in vec2 vUV,vST;in vec4 vMat,vS,vSeam;in float vRim,vPower,vGas,vPick;in vec2 vSlope;
out vec4 o;
${Gd}
void main(){
  bool cutOn=dot(uCut.xyz,uCut.xyz)>.5;
  float cutD=dot(vRest,uCut.xyz)-uCut.w;
  float cutF=fwidth(cutD);
  if(cutOn&&cutD>0.)discard;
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
  vec2 fw=fwidth(vST);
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
}`,Wd=`
precision highp float;
uniform mat4 viewMatrix,projectionMatrix;uniform float uTime;
in vec3 position,normal;in vec4 a,b,c,d;
out vec3 vP,vN,vL;out float vHot,vSeed;
void main(){
  float age=uTime-a.w;
  if(age<0.){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec3 ax=normalize(c.xyz);float g=c.w*age+d.w*6.28;
  vec3 p=position*d.xyz;
  p.y+=sin(position.x*2.+d.w*9.)*d.x*.22;
  float s=sin(g),k=cos(g);
  vec3 q=p*k+cross(ax,p)*s+ax*dot(ax,p)*(1.-k),n=normal*k+cross(ax,normal)*s+ax*dot(ax,normal)*(1.-k);
  vP=a.xyz+b.xyz*age+q;vN=n;vL=position;vHot=exp(-age*b.w);vSeed=d.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,qd=`
precision highp float;uniform vec3 uEye;uniform sampler2D tCloud;
in vec3 vP,vN,vL;in float vHot,vSeed;out vec4 o;
${Gd}
void main(){
  vec3 v=normalize(uEye-vP),n=normalize(vN);
  float f=texture(tCloud,vL.xz*.31+vSeed*5.).r,edge=smoothstep(.55,1.,max(abs(vL.x),abs(vL.z)));
  vec3 c=surface(vP,n,v,mix(vec3(.13,.14,.15),vec3(.5,.47,.43),step(.5,vSeed))*(.4+f),.42,.6,1.,shade(vP,n));
  c+=ember(vHot*(.35+.65*edge)*(.6+.6*f))*1.1;
  o=vec4(min(c,vec3(60.)),1.);
}`,Xd=`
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
}`,Yd=`
precision highp float;in float vHeat,vAcross;out vec4 o;
void main(){float t=max(vHeat,0.);o=vec4(vec3(pow(t,.8)*4.,pow(t,1.7)*2.1,pow(t,3.)*1.2)*(1.-vAcross*vAcross),0.);}`,$d=`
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
}`,Zd=`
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
}`,Jd=`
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
}`,Us="in vec3 position;in vec2 uv;out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",Kd=`precision highp float;uniform mat4 viewMatrix,projectionMatrix;uniform float uPoint;uniform vec3 uPlanet;in vec3 position;in vec4 tint;out vec3 vC;
void main(){vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;gl_Position.z=p.w*.999999;
float m=dot(position,uPlanet);if(m>0.&&sqrt(1.-m*m)<.63)gl_Position=vec4(0.,0.,2.,1.);
vC=tint.rgb*min(1.,tint.a);gl_PointSize=max(1.,tint.a)*uPoint;}`,Qd="precision highp float;in vec3 vC;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(vC*smoothstep(1.,.1,r),0.);}",jd=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t;uniform vec2 uTexel;uniform float uFirst;
vec3 s(vec2 d){vec3 c=texture(t,vUv+d*uTexel).rgb;if(uFirst>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.7,2.4,l)/(1.+l*.05);}return c;}
void main(){o=vec4(s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.);}`,tf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tBase;uniform vec2 uTexel;uniform float uMix;
void main(){vec3 c=texture(t,vUv).rgb*.25;
for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;c+=texture(t,vUv+d*uTexel).rgb*.0625;}
c+=(texture(t,vUv+vec2(1.,0.)*uTexel).rgb+texture(t,vUv-vec2(1.,0.)*uTexel).rgb+texture(t,vUv+vec2(0.,1.)*uTexel).rgb+texture(t,vUv-vec2(0.,1.)*uTexel).rgb)*.125;
o=vec4(texture(tBase,vUv).rgb+c*uMix,1.);}`,ef=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D tScene,tPuff;
void main(){vec4 p=texture(tPuff,vUv);o=vec4(texture(tScene,vUv).rgb*(1.-p.a)+p.rgb,1.);}`,nf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tBloom;uniform float uExposure,uTime,uBloom;uniform vec2 uView;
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
}`;function sf(i=1024){let t=Ce("plating"),e=new Float32Array(i*i).fill(1),n=new Float32Array(i*i).fill(.5),s=new Float32Array(i*i),r=h=>(h%i+i)%i,a=(h,d,p,m,_,f,g)=>{for(let v=0;v<_;v++)for(let M=0;M<m;M++){let y=r(p+v)*i+r(d+M);h[y]=g?h[y]+f:f}},o=(h,d,p,m,_)=>{let f=p>m?p/m:m/p;if(_>0&&(Math.max(p,m)>150||t()<.86)&&Math.max(p,m)>26){let y=t.range(.3,.7);if(f>1.5?p>m:t()<.5){let b=Math.round(p*y);o(h,d,b,m,_-1),o(h+b,d,p-b,m,_-1)}else{let b=Math.round(m*y);o(h,d,p,b,_-1),o(h,d+b,p,m-b,_-1)}return}let g=t.range(-.5,.5),v=.5+(t()-.5)*(t()<.2?.95:.42);a(e,h,d,p,m,1+g),a(n,h,d,p,m,v),a(e,h,d,p,1,.1),a(e,h,d,1,m,.1),a(n,h,d,p,1,-.34,!0),a(n,h,d,1,m,-.34,!0);let M=t();if(M<.13&&p>20&&m>14){for(let y=4;y<m-4;y+=4)a(e,h+4,d+y,p-8,2,.2);a(n,h+4,d+4,p-8,m-8,-.16,!0)}else if(M<.24&&p>22&&m>16)a(e,h+5,d+5,p-10,m-10,1.8+g),a(n,h+5,d+5,p-10,m-10,.07,!0);else if(M<.33&&p>30&&m>12){let y=m>34?2:1;for(let b=0;b<y;b++){let S=d+Math.round(m*(b+1)/(y+1));for(let x=6;x<p-7;x+=7)a(e,h+x,S,3,5,.3),t()<.7&&a(s,h+x,S,3,5,t.range(.4,1))}}else if(M<.42)for(let y=0;y<4;y++)a(e,h+3+Math.floor(t()*Math.max(1,p-10)),d+3+Math.floor(t()*Math.max(1,m-10)),t.range(2,7)|0,t.range(2,7)|0,2.2+g)},l=i/2;for(let h of[0,l])for(let d of[0,l])o(h,d,l,l,7);let c=new Uint8Array(i*i*4),u=el(i,t);for(let h=0;h<i;h++)for(let d=0;d<i;d++){let p=h*i+d,m=e[h*i+r(d+1)]-e[h*i+r(d-1)],_=e[r(h+1)*i+d]-e[r(h-1)*i+d];c[p*4]=128-m*52,c[p*4+1]=128-_*52,c[p*4+2]=Math.max(0,Math.min(255,(n[p]+(u[p]-.5)*.42)*255)),c[p*4+3]=s[p]*255}return af(c,i)}function el(i,t){let e=new Float32Array(i*i),n=0;for(let s=3;s<9;s++){let r=1<<s,a=Float32Array.from({length:r*r},t),o=.62**(s-3);n+=o;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let u=c/i*r,h=l/i*r,d=u|0,p=h|0,m=u-d,_=h-p;m=m*m*(3-2*m),_=_*_*(3-2*_);let f=(g,v)=>a[v%r*r+g%r];e[l*i+c]+=o*((f(d,p)*(1-m)+f(d+1,p)*m)*(1-_)+(f(d,p+1)*(1-m)+f(d+1,p+1)*m)*_)}}for(let s=0;s<e.length;s++)e[s]/=n;return e}function rf(i=256){let t=el(i,Ce("a")),e=el(i,Ce("b")),n=el(i,Ce("c")),s=new Uint8Array(i*i*4),r=a=>Math.max(0,Math.min(255,((a-.5)*2.1+.5)*255));for(let a=0;a<t.length;a++)s[a*4]=r(t[a]),s[a*4+1]=r(e[a]),s[a*4+2]=r(n[a]),s[a*4+3]=255;return af(s,i)}function af(i,t){let e=new Ti(i,t,t);return e.wrapS=e.wrapT=ys,e.magFilter=Be,e.minFilter=zn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function of(){let i=document.createElement("canvas");i.width=1024,i.height=256;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,256),t.fillStyle="#fff",t.font='700 200px "Arial Narrow", "Roboto Condensed", Arial, sans-serif',t.textBaseline="middle",t.fillText("ITHACA",30,136,960);let e=new cr(i);return e.anisotropy=8,e}var Ni=(i,t,e,n={})=>new Jn({glslVersion:di,vertexShader:i,fragmentShader:t,uniforms:e,...n}),lf=6,cf=6e4,nl=class{constructor(t,{low:e=!1}={}){let n=this.renderer=new Yo({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});n.autoClear=!1,n.outputColorSpace=Wi,n.toneMapping=Dn,this.low=e,this.gl=n.getContext();let s=this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2");this.queries=[];let r=sf(1024),a=rf(256),o=of(),l=new q(-.7,.55,.36).normalize(),c=new q(.36,-.62,-.7).normalize();this.u={uSun:{value:l},uSunColor:{value:new q(1,.945,.87).multiplyScalar(8.6)},uPlanet:{value:c},uPlanetColor:{value:new q(.3,.46,.72).multiplyScalar(.62)},uFire:{value:[0,1,2,3].map(()=>new ye)},uTime:{value:0},uEye:{value:new q},tShadow:{value:null},uShadow:{value:new ve},uShadowStep:{value:1/2048},tPanel:{value:r},tCloud:{value:a},tMark:{value:o},uDetail:{value:1},uWave:{value:10},uSize:{value:1},uStressView:{value:0},uPlateGrid:{value:0},uPick:{value:-1},uPaint:{value:1},uCut:{value:new ye},uPower:{value:new Float32Array(40).fill(1)},uGas:{value:new Float32Array(40)},tNode:{value:null},tCell:{value:null},tFixed:{value:null},uStreak:{value:.05},uPixel:{value:new ee},uRight:{value:new q},uUp:{value:new q},tDepth:{value:null},uNearFar:{value:new ee(lf,cf)},uView:{value:new ee},uRect:{value:new ye(0,0,1,1)},uUnproject:{value:new ve},uPoint:{value:1}};let u=e?1024:2048;this.shadow=new Ue(u,u,{depthBuffer:!0,generateMipmaps:!1}),this.shadow.depthTexture=new Ln(u,u,gn),this.shadow.depthTexture.compareFunction=wr,this.shadow.depthTexture.minFilter=this.shadow.depthTexture.magFilter=Be,this.u.tShadow.value=this.shadow.depthTexture,this.u.uShadowStep.value=1/u,this.sunCamera=new Ii(-1,1,1,-1,1,10),this.hullMaterial=Ni(kd,Hd,this.u,{side:Kn}),this.depthMaterial=Ni(zd,Vd,this.u,{side:mn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4}),this.sky=new Di(Ni(Us,Jd,this.u,{depthTest:!1,depthWrite:!1})),this.down=new Di(Ni(Us,jd,{t:{value:null},uTexel:{value:new ee},uFirst:{value:0}},{depthTest:!1,depthWrite:!1})),this.up=new Di(Ni(Us,tf,{t:{value:null},tBase:{value:null},uTexel:{value:new ee},uMix:{value:.9}},{depthTest:!1,depthWrite:!1})),this.merge=new Di(Ni(Us,ef,{tScene:{value:null},tPuff:{value:null}},{depthTest:!1,depthWrite:!1})),this.finish=new Di(Ni(Us,nf,{t:{value:null},tBloom:{value:null},uExposure:{value:1},uTime:this.u.uTime,uBloom:{value:.11},uView:this.u.uView},{depthTest:!1,depthWrite:!1})),this.stars=this.makeStars(),this.camera=new on(38,1,lf,cf),this.dpr=1}makeStars(){let t=Ce("stars"),e=[],n=[];for(let o=0;o<2600;o++){let l=t.range(-1,1),c=t()*6.2832,u=Math.sqrt(1-l*l),h=Math.pow(t(),7)*2.3+.32,d=t();e.push(u*Math.cos(c),l,u*Math.sin(c)),n.push(.8+.4*d,.92,1.25-.45*d,h)}let s=new Fe;s.setAttribute("position",new Oe(e,3)),s.setAttribute("tint",new Oe(n,4));let r=new or(s,Ni(Kd,Qd,this.u,{transparent:!0,depthWrite:!1,blending:Zi,blendSrc:kn,blendDst:kn}));r.frustumCulled=!1;let a=new In;return a.add(r),a}size(t,e,n){this.w=t,this.h=e,this.dpr=n,this.renderer.setPixelRatio(1),this.renderer.setSize(Math.round(t*n),Math.round(e*n),!1);for(let s of["full","half"])this[s]?.dispose();this.chain?.forEach(s=>s.dispose()),this.targets=null}clear(){let t=this.renderer;t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,this.gl.drawingBufferWidth,this.gl.drawingBufferHeight),t.setClearColor(0,1),t.clear(!0,!1,!1)}buffers(t,e){if(this.targets===t+"x"+e)return;this.targets=t+"x"+e,this.full?.dispose(),this.half?.dispose(),this.sum?.dispose(),this.chain?.forEach(r=>r.dispose());let n={type:An,generateMipmaps:!1,depthBuffer:!1};this.full=new Ue(t,e,{...n,depthBuffer:!0,samples:4}),this.full.depthTexture=new Ln(t,e,gn);let s=this.low?3:2;this.half=new Ue(Math.ceil(t/s),Math.ceil(e/s),n),this.sum=new Ue(t,e,n),this.chain=[];for(let r=1;r<=6;r++)this.chain.push(new Ue(Math.max(2,t>>r),Math.max(2,e>>r),n),new Ue(Math.max(2,t>>r),Math.max(2,e>>r),n))}begin(t){if(!this.timer||this.queries.length>8)return;let e=this.gl.createQuery();this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,e),this.queries.push({q:e,tag:t}),this.running=!0}end(){this.running&&(this.gl.endQuery(this.timer.TIME_ELAPSED_EXT),this.running=!1)}poll(t){for(;this.queries.length;){let{q:e,tag:n}=this.queries[0],s=this.gl;if(!s.getQueryParameter(e,s.QUERY_RESULT_AVAILABLE)||this.running&&this.queries.length===1)break;s.getParameter(this.timer.GPU_DISJOINT_EXT)||t(n,s.getQueryParameter(e,s.QUERY_RESULT)/1e6),s.deleteQuery(e),this.queries.shift()}}render(t,{focus:e,radius:n,exposure:s}){let{renderer:r,u:a,camera:o}=this,[l,c,u,h]=t.rect,[d,p,m,_]=t.scissor??t.rect;if(m<=0||_<=0)return;this.buffers(u,h),o.aspect=u/h,o.updateProjectionMatrix(),o.updateMatrixWorld();let f=o.matrixWorld.elements;a.uRight.value.set(f[0],f[1],f[2]),a.uUp.value.set(f[4],f[5],f[6]),a.uEye.value.copy(o.position),a.uUnproject.value.multiplyMatrices(o.matrixWorld,o.projectionMatrixInverse),a.uPixel.value.set(2/u,2/h),a.uPoint.value=Math.max(1,h/700),t.model.bind(a);let g=this.sunCamera,v=n;g.left=g.bottom=-v,g.right=g.top=v,g.near=1,g.far=v*4,g.position.copy(e).addScaledVector(a.uSun.value,v*2),g.lookAt(e),g.updateMatrixWorld(),g.updateProjectionMatrix(),a.uShadow.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),r.setRenderTarget(this.shadow),r.clear(),t.model.show(this),r.render(t.model.shadeScene,g),r.setRenderTarget(this.full),r.clear(),this.sky.render(r),r.render(this.stars,o);let M=t.effects;r.render(t.model.scene,o),t.outline?.visible&&r.render(t.outline.scene,o);let y=a.uStressView.value>.5;y||r.render(t.solids,o),a.tDepth.value=this.full.depthTexture,a.uView.value.set(this.half.width,this.half.height),r.setRenderTarget(this.half),r.setClearColor(0,0),r.clear(),y||r.render(t.gas,o),this.merge.material.uniforms.tScene.value=this.full.texture,this.merge.material.uniforms.tPuff.value=this.half.texture,r.setRenderTarget(this.sum),this.merge.render(r);let b=this.sum,S=this.down.material.uniforms,x=this.up.material.uniforms,w=this.chain.length/2;for(let E=0;E<w;E++)S.t.value=b.texture,S.uTexel.value.set(1/b.width,1/b.height),S.uFirst.value=E?0:1,r.setRenderTarget(this.chain[E*2]),this.down.render(r),b=this.chain[E*2];for(let E=w-2;E>=0;E--)x.t.value=b.texture,x.tBase.value=this.chain[E*2].texture,x.uTexel.value.set(1/b.width,1/b.height),r.setRenderTarget(this.chain[E*2+1]),this.up.render(r),b=this.chain[E*2+1];let R=this.finish.material.uniforms;R.t.value=this.sum.texture,R.tBloom.value=b.texture,R.uExposure.value=s,r.setRenderTarget(null),r.setViewport(l,c,u,h),r.setScissor(d,p,m,_),r.setScissorTest(!0),this.finish.render(r),r.setScissorTest(!1)}},il=class{constructor(t,e,n){this.s=n,this.geometry=t,this.mesh=new $e(t.hull),this.shade=new $e(t.shade),this.mesh.frustumCulled=this.shade.frustumCulled=!1,this.shadeScene=new In,this.shadeScene.add(this.shade),this.scene=new In,this.scene.add(this.mesh),this.skin=e;let s=(c,u)=>{let h=new Ti(c,1024,u,Tn,wn);return h.needsUpdate=!0,h};this.node=s(e.nodes,e.nodeRows),this.cell=s(e.cells,e.cellRows);let r=Math.ceil(n.Q*3/1024),a=new Float32Array(r*1024*4),o=n.rest,l=n.quads;for(let c=0;c<n.Q;c++){let[u,h,d,p]=[0,1,2,3].map(m=>l[c*4+m]*3);for(let m=0;m<3;m++)a[c*12+m]=o[u+m],a[c*12+4+m]=(o[h+m]-o[u+m]+o[d+m]-o[p+m])/2,a[c*12+8+m]=(o[p+m]-o[u+m]+o[d+m]-o[h+m])/2;a[c*12+3]=n.bay[c]}this.fixed=s(a,r),this.power=new Float32Array(40).fill(1),this.gas=new Float32Array(40),this.fires=[0,1,2,3].map(()=>new ye)}show(t){this.mesh.material=[t.hullMaterial],this.shade.material=[t.depthMaterial];let{s:e,skin:n}=this,s=n.bays,r=new Uint8Array(e.bays),a=t.u.uCut.value;if(a.x!==0||a.y!==0||a.z!==0)r.fill(1);else for(let o=0;o<e.bays;o++)if(s[o])for(let l=o-1;l<=o+1;l++)l>=0&&l<e.bays&&(r[l]=1);this.triangles=0;for(let o of[this.geometry.hull,this.geometry.shade]){let l=o.userData.range;o.clearGroups();let[c,u]=l[0];for(let h=0;h<e.bays;h++)if(r[h]){let[d,p]=l[h+1];d===c+u?u+=p:(o.addGroup(c,u,0),c=d,u=p)}o.addGroup(c,u,0),o===this.geometry.hull&&(this.triangles=o.groups.reduce((h,d)=>h+d.count/3,0))}}upload(){this.node.needsUpdate=!0,this.cell.needsUpdate=!0}bind(t){t.tNode.value=this.node,t.tCell.value=this.cell,t.tFixed.value=this.fixed,t.uPower.value=this.power,t.uGas.value=this.gas;for(let e=0;e<4;e++)t.uFire.value[e].copy(this.fires[e])}dispose(){this.node.dispose(),this.cell.dispose(),this.fixed.dispose()}};var sl=class{constructor(t,{sparks:e=5e3,plates:n=1300,puffs:s=2600}={}){this.r=Ce("fx");let r=(c,u,h,d,p,m)=>{let _=new pr;_.index=c.index;for(let v in c.attributes)_.setAttribute(v,c.attributes[v]);let f={};for(let v in u){let M=new rr(new Float32Array(h*u[v]),u[v]);M.setUsage(Ic),_.setAttribute(v,M),f[v]=M}f.a.array.fill(1e9),_.instanceCount=h;let g=new $e(_,new Jn({glslVersion:di,vertexShader:d,fragmentShader:p,uniforms:t,side:mn,...m}));return g.frustumCulled=!1,{m:g,data:f,n:h,at:0,low:1/0,high:-1}},a=new Yi(2,2),o=new Ei(2,.5,2,3,1,2),l={transparent:!0,depthWrite:!1,blending:Zi,blendSrc:kn,blendDst:kn,blendSrcAlpha:io,blendDstAlpha:kn};this.sparks=r(a,{a:4,b:4,c:2},e,Xd,Yd,l),this.plates=r(o,{a:4,b:4,c:4,d:4},n,Wd,qd,{}),this.puffs=r(a,{a:4,b:4,c:4,d:2},s,$d,Zd,{transparent:!0,depthWrite:!1,depthTest:!1,blending:Zi,blendSrc:kn,blendDst:Cs,blendSrcAlpha:kn,blendDstAlpha:Cs}),this.layers=[this.sparks,this.plates,this.puffs]}clear(){for(let t of this.layers){t.data.a.array.fill(1e9),t.at=0;for(let e in t.data)t.data[e].clearUpdateRanges(),t.data[e].needsUpdate=!0;t.low=1/0,t.high=-1}this.r=Ce("fx")}put(t,e){let n=t.at++%t.n;for(let s in e){if(e[s].length!==t.data[s].itemSize)throw new Error(`effect ${s} has ${e[s].length} values`);t.data[s].array.set(e[s],n*t.data[s].itemSize)}t.low=Math.min(t.low,n),t.high=Math.max(t.high,n)}flush(){for(let t of this.layers)if(t.high>=0){for(let e in t.data){let n=t.data[e];n.clearUpdateRanges(),n.addUpdateRange(t.low*n.itemSize,(t.high-t.low+1)*n.itemSize),n.needsUpdate=!0}t.low=1/0,t.high=-1}}spark(t,e,n,s,r,a=1){this.put(this.sparks,{a:[...t,n],b:[...e,r],c:[s,a]})}plate(t,e,n,s,r=.25,a=1){let o=this.r;this.put(this.plates,{a:[...t,n],b:[...e,r],c:[o()-.5,o()-.5,o()-.5,(o()<.5?-1:1)*o.range(.15,2.6)],d:[s*o.range(.4,1.3),s*o.range(.1,.3),s*o.range(.3,1),o()]})}puff(t,e,n,s,r,a,o,l){let c=this.r;this.put(this.puffs,{a:[...t,n],b:[...e,s],c:[r,a,o,l],d:[c(),c.range(-.12,.12)]})}tear(t,e,n,s,r,a,o){let l=this.r,c=d=>[l.range(-d,d),l.range(-d,d),l.range(-d,d)],u=(d,p)=>{let m=c(p);return[0,1,2].map(_=>e[_]+n[_]*d+m[_])},h=1+Math.floor((r*4+l()*2)*a);for(let d=0;d<h;d++)this.spark(t.map(p=>p+l.range(-5,5)),u(l.range(10,60+150*r),18+60*r),s+l()*.25,l.range(.8,3.6),l.range(.16,.5),a*l.range(.5,1.1));if(l()<.2+.3*r&&this.plate(t.map(d=>d+l.range(-4,4)),u(l.range(4,30+80*r),9+22*r),s,Math.pow(l(),2.2)*4.4+.7,l.range(.35,.9),a*.8),!(r<=.04)){if(l()<.42){let d=u(l.range(70,140+190*r),12),p=5+Math.floor(r*6+l()*3),m=l.range(.25,.55)*Math.min(1,.45+r);for(let _=0;_<p;_++){let f=_*l.range(.03,.055),g=c(7);this.puff(t.map((v,M)=>v+e[M]*f),d.map((v,M)=>v*(1-_*.06)+g[M]),s+f,l.range(1.6,3.8),l.range(1.6,4)+_*.5,l.range(10,20+16*r),m,1)}}if(o>.12&&l()<.55)for(let d=0;d<3;d++)this.puff(t.map((p,m)=>p-n[m]*l()*12),u(l.range(30,60+170*o),14),s+.08+l()*.8,l.range(.6,2.1),l.range(3,8),l.range(14,38),l.range(.3,.7),0)}}blast(t,e,n,s){let r=this.r,a=Math.cbrt(s/6e13),o=Math.round(34*Math.min(1.4,a));for(let l=0;l<o;l++){let c=r()*6.2832,u=r.range(-1,1),h=Math.sqrt(1-u*u),d=[u*.7,h*Math.cos(c),h*Math.sin(c)],p=r.range(.15,1)*230*a;this.puff(t.map((m,_)=>m+d[_]*r()*26*a),d.map((m,_)=>m*p+e[_]),n+.25+r()*1.1,r.range(1.6,5),r.range(8,22)*a,r.range(18,52)*a,r.range(.35,.8),0)}for(let l=0;l<o*.6;l++){let c=r()*6.2832,u=r.range(-1,1),h=Math.sqrt(1-u*u),d=[u,h*Math.cos(c),h*Math.sin(c)],p=r.range(.3,1)*120*a;this.puff([...t],d.map((m,_)=>m*p+e[_]),n+r.range(.8,2.4),r.range(5,10),r.range(20,36)*a,r.range(18,34)*a,r.range(.12,.3),2)}for(let l=0;l<o*9;l++){let c=r()*6.2832,u=r.range(-1,1),h=Math.sqrt(1-u*u),d=[u,h*Math.cos(c),h*Math.sin(c)],p=r.range(60,420)*a;this.spark([...t],d.map((m,_)=>m*p+e[_]),n+.12+r()*.9,r.range(2,7),r.range(.4,1.3),r.range(.7,1.2))}}};var hf=1150,j_=900,rl=class{constructor(t,{at:e,energy:n=15e12}){let s=t.s;this.sim=t,this.at=e,this.p=new Float64Array(s.bays),this.lit=new Float64Array(s.bays).fill(1/0),this.leak=new Float64Array(s.bays),this.volume=new Float64Array(s.bays),this.from=Array.from({length:s.bays},()=>[0,0,0]),this.flash=[],this.skin=[],this.inner=[],this.walls=[],this.middle=Array.from({length:s.bays},()=>[0,0,0,0]);for(let o=0;o<s.Q;o++){let l=s.bay[o],c=s.kind[o];if(c===ge.shell||c===ge.cap){this.skin.push(o);let u=o*3;if(c===ge.shell){this.volume[l]+=(s.centre[u+1]*s.normal[u+1]+s.centre[u+2]*s.normal[u+2])*s.area[o]/2;for(let h=0;h<3;h++)this.middle[l][h]+=s.centre[u+h]*s.area[o];this.middle[l][3]+=s.area[o]}}else c===ge.bulkhead?this.walls.push(o):this.inner.push(o)}for(let o of this.middle)for(let l=0;l<3;l++)o[l]/=o[3]||1;this.sign=new Int8Array(s.Q).fill(1);for(let o of this.skin){let l=this.middle[s.bay[o]],c=0;for(let u=0;u<3;u++)c+=(s.centre[o*3+u]-l[u])*s.normal[o*3+u];this.sign[o]=c<0?-1:1}this.gone=new Float32Array(s.Q),this.count=0;let r=0,a=1/0;this.middle.forEach((o,l)=>{let c=Math.hypot(o[0]-e[0],o[1]-e[1],o[2]-e[2]);c<a&&(a=c,r=l)}),this.first=r,this.wallTotal=new Float64Array(s.bays),this.wallGone=new Float64Array(s.bays);for(let o of this.walls)this.wallTotal[s.bay[o]]++;t.glow=.95,this.ignite(r,e,n,0)}ignite(t,e,n,s){this.p[t]+=n*.4/Math.max(1e5,Math.abs(this.volume[t])),this.flash.push({time:s,bay:t,at:[...e],energy:n}),s<this.lit[t]&&(this.lit[t]=s,this.from[t]=[...e])}charge(t,e,n){(this.later??=[]).push({bay:t,energy:e,time:n})}open(t){let{s:e,q:n,x:s}=this.sim,r=0;for(let a=0;a<4;a++){let o=t*4+a,l=e.next[o];if(l<0)continue;let c=n[o]*3,u=n[l*4+e.nextA[o]]*3;c!==u&&(r+=Math.min(1,Math.hypot(s[c]-s[u],s[c+1]-s[u+1],s[c+2]-s[u+2])/14))}return r/4}apply(t,e){let{s:n,q:s,x:r,f:a}=t,o=t.time,l=this.p;if(this.later){for(let d of this.later)if(!d.done&&o>=d.time){d.done=!0;let p=this.middle[d.bay];this.ignite(d.bay,p.slice(0,3),d.energy,o)}}if(this.count++%8===0){this.leak.fill(0);for(let d of this.skin){let p=this.gone[d]=this.open(d);this.leak[n.bay[d]]+=p*n.area[d]*.55}this.wallGone.fill(0);for(let d of this.walls)this.wallGone[n.bay[d]]+=this.open(d)>.12?1:0}let c=(d,p)=>this.lit[d]<o&&hf*(o-this.lit[d])>=Math.abs((this.middle[d][0]+this.middle[p][0])/2-this.from[d][0]);for(let d=0;d<l.length;d++)if(l[d]*=Math.exp(-e*(.12+this.leak[d]*j_/Math.max(1e5,this.volume[d]))),d+1<l.length&&this.sameHull(d)&&c(l[d]>l[d+1]?d:d+1,l[d]>l[d+1]?d+1:d)){let p=.012+(this.wallTotal[d+1]?this.wallGone[d+1]/this.wallTotal[d+1]:0),m=18e3*Math.min(1,p*1.6),_=(l[d]-l[d+1])*m*700*e/Math.max(this.volume[d],1e5),f=re(_,-l[d+1]*.4,l[d]*.4);l[d]-=f,l[d+1]+=f*this.volume[d]/this.volume[d+1];for(let[g,v]of[[d,d+1],[d+1,d]])if(this.lit[g]<o&&this.lit[v]===1/0&&l[v]>22e4){let M=[(this.middle[d][0]+this.middle[d+1][0])/2,this.middle[g][1],this.middle[g][2]];this.lit[v]=o,this.from[v]=M,this.flash.push({time:o,bay:v,at:M,energy:l[v]*this.volume[v]/.4})}}let u=(d,p)=>{let m=d*4,_=s[m]*3,f=s[m+1]*3,g=s[m+2]*3,v=s[m+3]*3,M=r[g]-r[_],y=r[g+1]-r[_+1],b=r[g+2]-r[_+2],S=r[v]-r[f],x=r[v+1]-r[f+1],w=r[v+2]-r[f+2],R=p*.125,E=(y*w-b*x)*R,D=(b*S-M*w)*R,C=(M*x-y*S)*R;a[_]+=E,a[_+1]+=D,a[_+2]+=C,a[f]+=E,a[f+1]+=D,a[f+2]+=C,a[g]+=E,a[g+1]+=D,a[g+2]+=C,a[v]+=E,a[v+1]+=D,a[v+2]+=C},h=(d,p)=>{let m=this.from[p],_=d*3;return hf*(o-this.lit[p])-Math.hypot(n.centre[_]-m[0],n.centre[_+1]-m[1],n.centre[_+2]-m[2])};for(let d of this.skin){let p=n.bay[d];if(l[p]<2e4||this.lit[p]>o)continue;let m=h(d,p);if(m<=0)continue;let _=1+1.6*Math.exp(-m/55),f=1-this.gone[d];u(d,l[p]*_*f*f*this.sign[d]*Math.min(1,m/12))}for(let d of this.walls){let p=n.bay[d],m=p?l[p-1]*c(p-1,p)-l[p]*c(p,p-1):0;if(Math.abs(m)<2e4)continue;let _=1-this.open(d);u(d,m*_*_*(n.normal[d*3]>0?1:-1))}for(let d of this.inner){let p=n.bay[d];if(l[p]<2e4||this.lit[p]>o)continue;let m=h(d,p);if(m<=0||m>160)continue;let _=this.from[p],f=d*3,g=(n.centre[f]-_[0])*n.normal[f]+(n.centre[f+1]-_[1])*n.normal[f+1]+(n.centre[f+2]-_[2])*n.normal[f+2];u(d,l[p]*.9*Math.exp(-m/50)*(g>0?1:-1)*Math.min(1,Math.abs(g)/12))}}sameHull(t){for(let e of this.sim.s.hulls??[])if(t===e.firstBay+e.bays-1)return!1;return!0}};var tv=(i,t=0)=>{let e=Math.cos(i),n=Math.sin(i),s=Math.cos(t),r=Math.sin(t);return(a,o,l)=>{let c=a*s-o*r,u=a*r+o*s;return[c*e+l*n,u,-c*n+l*e]}},al=([,i,t])=>{let e=Math.hypot(i,t)||1;return[0,-i/e,-t/e]},uf=(i,t=1)=>Math.min(31,Math.max(20,26*Math.sqrt(4181/Math.max(1200,i.N/t)))),pe={reactor:{name:"Reactor blast",short:"Blast",movable:!0,line:"The reactor bursts amidships. Gas runs from room to room, the skin swells between its frames, then splits and vents.",hulls:[{design:"ship"}],source:[-95,4,6],end:15,camera:{yaw:.56,pitch:.17,dist:1290,target:[-20,0,0]},pace:[[-1.6,1],[-.1,1],[.02,.15],[.45,.2],[1.3,.42],[3,.62],[7,1]],glide(i,t){let e=[i.x-this.source[0],i.y*2.2,i.z*1.7],n=Math.hypot(...e)||1,s=Math.exp(-(n*n)/(330*330)),r=(9+44*s)*(1+t()*.5);return{v:[e[0]/n*r*.8+Math.sign(e[0])*5,e[1]/n*r,e[2]/n*r],w:[t.range(-.03,.03),-Math.sign(e[0])*e[2]/n*.12*s,Math.sign(e[0])*e[1]/n*.12*s]}},build(i,{energy:t}){let e=new rl(i,{at:this.source,energy:62e12*t});return e.charge(Math.max(0,e.first-3),21e12*t,2.9),e.charge(Math.min(i.s.bays-2,e.first+4),19e12*t,5.2),i.fields.push((n,s)=>e.apply(n,s)),e}},strike:{name:"Broken back",short:"Break",movable:!0,line:"A slug hits the flank. The middle goes first, the ends lag behind on their own weight, and the hull folds until the far side rips.",hulls:[{design:"ship"}],source:[10,8,122],end:16,camera:{yaw:.34,pitch:.46,dist:1480,target:[0,0,-60]},pace:[[-1.6,1],[-.1,1],[.05,.4],[1.4,.45],[4,.8],[7,1]],glide(i,t){let e=(i.x-this.source[0])/270,n=Math.exp(-e*e),s=al(this.source),r=78*n-14,a=156*e*n/270;return{v:[-Math.sign(e)*4,s[1]*r+t.range(-3,3),s[2]*r+t.range(-3,3)],w:[t.range(-.03,.03),s[2]*a,-s[1]*a]}},build(i,{energy:t}){let[e,n,s]=this.source,{s:r}=i,a=al(this.source),o=175e9*t,l=.8,c=[],u=0;for(let h=0;h<r.N;h++){let d=r.rest[h*3]-e,p=r.rest[h*3+1]-n,m=r.rest[h*3+2]-s,_=p*a[1]+m*a[2],f=p*p+m*m-_*_,g=Math.exp(-(d*d)/11025-f/14400)*(1-Ze(_,20,430))*i.m[h];g>i.m[h]*.01&&(c.push([h,g]),u+=g)}return i.fields.push(h=>{if(h.time>2.5&&!h.touch&&(h.touch=uf(r)),h.time>l)return;let d=o/l/u*1.5708*Math.sin(h.time/l*3.1416);for(let[p,m]of c)h.f[p*3+1]+=m*d*a[1],h.f[p*3+2]+=m*d*a[2]}),null}},twist:{name:"Runaway drive",short:"Twist",line:"The stern thrusters jam and wring the hull like a cloth. Slanting folds run along the waist before the welds let go.",hulls:[{design:"ship"}],source:[-330,0,0],end:18,camera:{yaw:-.55,pitch:.2,dist:1300,target:[-150,0,0]},pace:[[-1.2,1],[2,1],[3,.6],[7,.7],[10,1]],glide(i,t){let e=i.x<-300?.42:i.x<-120?.2:-.035;return{v:[(i.x<-300?-7:2)+t.range(-1,1),i.x>-300&&i.x<-120?t.range(-8,8):0,i.x>-300&&i.x<-120?t.range(-8,8):0],w:[e,t.range(-.01,.01),t.range(-.01,.01)]}},build(i,{energy:t}){let{s:e}=i,n=[],s=[],r=0,a=0;for(let l=0;l<e.N;l++){let c=e.rest[l*3],u=e.rest[l*3+1]**2+e.rest[l*3+2]**2,h=i.m[l];c<-445?(n.push(l),r+=h*u):c>-150&&(s.push(l),a+=h*u)}let o=26e11*t;return i.fields.push(l=>{let c=o*Ze(l.time,0,1.4)*(1-Ze(l.time,4.2,5.4));if(!(c<=0))for(let[u,h,d]of[[n,r,c],[s,a,-c]])for(let p of u){let m=p*3,_=i.m[p]*d/h;l.f[m+1]-=_*l.x[m+2],l.f[m+2]+=_*l.x[m+1]}}),null}},collision:{name:"Slow collision",short:"Ram",line:"A ship of four million tonnes drifts into a station. The bow crumples, plates fold up and the two grind together.",hulls:[{design:"ship",at:[-655,-14,24],yaw:0,v:[62,0,0]},{design:"spine",at:[118,0,-140],yaw:1.36,pitch:.05,v:[-48,0,0]}],source:[20,0,0],end:17,camera:{yaw:.3,pitch:.78,dist:1300,target:[-120,0,-20]},pace:[[-1.2,1],[.2,1],[.8,.5],[4,.62],[8,1]],build(i){return i.glow=.42,i.touch=uf(i.s,2),null}}};function Fs(i,t,e,n,s){i.hulls.forEach((r,a)=>{if(!r.at)return;let o=tv(r.yaw??0,r.pitch??0),l=Math.sqrt(e);for(let c=0;c<t.N;c++)if(t.body[c]===a){let u=o(t.rest[c*3],t.rest[c*3+1],t.rest[c*3+2]);for(let h=0;h<3;h++)n[c*3+h]=u[h]+r.at[h],s&&(s[c*3+h]=r.v[h]*l)}})}var df=new WeakMap;function ev(i){let t=df.get(i);if(t)return t;let e=i.rest,n=i.quads,s=i.Q;t=new Float64Array(s*2);for(let r=0;r<s;r++){let a=r*4,o=n[a]*3,l=n[a+1]*3,c=n[a+2]*3,u=n[a+3]*3,h=(e[l]+e[c]-e[o]-e[u])*.5,d=(e[l+1]+e[c+1]-e[o+1]-e[u+1])*.5,p=(e[l+2]+e[c+2]-e[o+2]-e[u+2])*.5,m=(e[u]+e[c]-e[o]-e[l])*.5,_=(e[u+1]+e[c+1]-e[o+1]-e[l+1])*.5,f=(e[u+2]+e[c+2]-e[o+2]-e[l+2])*.5;t[r*2]=Math.sqrt(h*h+d*d+p*p),t[r*2+1]=Math.sqrt(m*m+_*_+f*f)}return df.set(i,t),t}function Ir(i,t){let e=0,n=0,s=0,r=0;for(let o=0;o<i.N;o+=5){let l=o*3;e+=t[l],n+=t[l+1],s+=t[l+2],r++}e/=r||1,n/=r||1,s/=r||1;let a=0;for(let o=0;o<i.N;o+=5){let l=o*3,c=t[l]-e,u=t[l+1]-n,h=t[l+2]-s;a+=c*c+u*u+h*h}return{wide:Math.sqrt(a)||1}}function nv(i,t,e){let n=0,s=0,r=0,a=0;for(let l=0;l<i.N;l+=5){let c=l*3;n+=t[c],s+=t[c+1],r+=t[c+2],a++}n/=a||1,s/=a||1,r/=a||1;let o=0;for(let l=0;l<i.N;l+=5){let c=l*3,u=t[c]-n,h=t[c+1]-s,d=t[c+2]-r;o+=u*u+h*h+d*d}return Math.sqrt(o)/e.wide}function Os(i,t,e,n,s=0,r=!1){let a=nv(i,t,n);if(r)return{tears:s,strain:0,meanStrain:0,spread:a};let o=ev(i),l=i.Q,c=0,u=0,h=0;for(let d=0;d<l;d++){let p=o[d*2],m=o[d*2+1];if(p<1e-6||m<1e-6)continue;let _=d*4,f=e[_]*3,g=e[_+1]*3,v=e[_+2]*3,M=e[_+3]*3,y=(t[g]+t[v]-t[f]-t[M])*.5,b=(t[g+1]+t[v+1]-t[f+1]-t[M+1])*.5,S=(t[g+2]+t[v+2]-t[f+2]-t[M+2])*.5,x=(t[M]+t[v]-t[f]-t[g])*.5,w=(t[M+1]+t[v+1]-t[f+1]-t[g+1])*.5,R=(t[M+2]+t[v+2]-t[f+2]-t[g+2])*.5,E=Math.abs(Math.sqrt(y*y+b*b+S*S)/p-1),D=Math.abs(Math.sqrt(x*x+w*w+R*R)/m-1),C=E>D?E:D;C>c&&(c=C),u+=C,h++}return{tears:s,strain:c,meanStrain:h?u/h:0,spread:a}}function ol(i,t,e=null){if(t<=0||!i.length)return{t,tears:e??0,strain:0,meanStrain:0,spread:1};let n=i[i.length-1];if(t>=n.t)return{t,tears:e??n.tears,strain:n.strain,meanStrain:n.meanStrain,spread:n.spread};let s=0,r=i.length-1;for(;s+1<r;){let c=s+r>>1;i[c].t<=t?s=c:r=c}let a=i[s],o=i[r],l=(t-a.t)/(o.t-a.t||1);return{t,tears:e??Math.round(a.tears+(o.tears-a.tears)*l),strain:a.strain+(o.strain-a.strain)*l,meanStrain:a.meanStrain+(o.meanStrain-a.meanStrain)*l,spread:a.spread+(o.spread-a.spread)*l}}function ff(i,t=1){if(!i?.length)return`time_s,tears,peak_strain,spread
`;if(i.length===1){let{hasSim:o,series:l}=i[0],c=["time_s,tears,peak_strain,spread"];for(let u of l)c.push(`${(u.t*t).toFixed(4)},${o?u.tears:""},${u.strain.toFixed(4)},${u.spread.toFixed(4)}`);return c.join(`
`)+`
`}let e=["time_s"];for(let o of i)e.push(`${o.tech}_tears`,`${o.tech}_peak_strain`,`${o.tech}_spread`);let n=[];for(let o of i)for(let l of o.series)n.push(l.t);n.sort((o,l)=>o-l);let s=[];for(let o of n)(!s.length||o-s[s.length-1]>1e-4)&&s.push(o);let r=i.map(o=>o.series.length?o.series[o.series.length-1].t:-1),a=[e.join(",")];for(let o of s){let l=[(o*t).toFixed(4)];for(let c=0;c<i.length;c++){let u=i[c];if(!u.series.length||o>r[c]+1/240+1e-4){l.push("","","");continue}let h=u.at(o);l.push(u.hasSim?String(h.tears):"",h.strain.toFixed(4),h.spread.toFixed(4))}a.push(l.join(","))}return a.join(`
`)+`
`}var Lr=class{constructor(t,e,n,{every:s=16}={}){this.s=t,this.def=e,this.end=e.end,this.every=s;let r=this.sim=new Ns(t,{strength:n.strength,ductility:n.ductility});Fs(e,t,n.energy,r.x,r.v),r.p.set(r.x),this.gas=e.build(r,n),this.p=this.gas?Float32Array.from(this.gas.p):null,this.damageRef=Ir(t,r.x),this.history=[],this._headTick=-1,this._headSample=null,this.tape=[],this.ticks=0,this.x=new Float64Array(r.cap*3),this.q=r.q,this.N=r.N,this.origin=r.origin,this.heat=new Float32Array(r.cap),this.note()}note(){let{sim:t,tape:e,gas:n}=this,s=e.at(-1),r=this.ticks*Ve;e.push({t:r,N:t.N,x:Float32Array.from(t.x.subarray(0,t.N*3)),heat:Uint8Array.from(t.heat.subarray(0,t.N),o=>o*255),p:n?Float32Array.from(n.p):null,tears:t.tears,q:s&&s.tears===t.tears?s.q:t.s.N*3<65536?Uint16Array.from(t.q):Int32Array.from(t.q)});let a=this.ticks?Os(this.s,t.x,t.q,this.damageRef,t.tears):{tears:0,strain:0,meanStrain:0,spread:1};this.history.push({t:r,...a})}headDamage(){return this.history.length?this.ticks%this.every===0?this.history[this.history.length-1]:(this._headTick!==this.ticks&&(this._headTick=this.ticks,this._headSample={t:this.ticks*Ve,...Os(this.s,this.sim.x,this.sim.q,this.damageRef,this.sim.tears)}),this._headSample):{t:0,tears:0,strain:0,meanStrain:0,spread:1}}damageSeries(){return!this.history.length||this.ticks%this.every===0?this.history:[...this.history,this.headDamage()]}damageAt(t){if(t<=0)return{t,tears:0,strain:0,meanStrain:0,spread:1};let e=this.ticks*Ve,n=this.tearsAt(t);return t>=e-1e-6?{...this.headDamage(),t,tears:n}:ol(this.damageSeries(),t,n)}run(t){let{sim:e}=this;for(;t>0;){let n=Math.min(t,this.every-this.ticks%this.every);e.advance(n),this.ticks+=n,t-=n;let s=Math.exp(-n*Ve/2.6);for(let r=0;r<e.N;r++)e.heat[r]*=s;this.ticks%this.every===0&&this.note()}}to(t,e=1/0){this.t=t;let n=performance.now(),{sim:s}=this,r=Math.min(this.end,Math.max(0,t)),a=Math.floor(r/Ve)-this.ticks;this.late=!1,a>e&&(a=e,this.late=!0),a>0&&this.run(a),this.late&&(this.t=this.ticks*Ve);let o=Math.max(0,Math.min(r,this.t)),l=this.ticks*Ve;if(this.replayed=o<l-1e-6,this.replayed)this.play(o);else{let c=Math.min(Ve,o-l),u=s.N*3;for(let h=0;h<u;h++)this.x[h]=s.x[h]+s.v[h]*c;this.q=s.q,this.N=s.N,this.heat.set(s.heat.subarray(0,s.N)),this.p&&this.p.set(this.gas.p),this.tears=s.tears}this.cost=performance.now()-n}play(t){let{tape:e,every:n}=this,s=n*Ve,r=Math.min(e.length-1,Math.floor(t/s)),a=e[r],o=e[r+1]??this.live(),l=o===a?0:Math.min(1,(t-a.t)/(o.t-a.t||1)),c=this.sim.parent,u=o.N,h=this.x,d=e[r-1]??a,p=e[r+2]??o;for(let m=0;m<u;m++){let _=m;for(;_>=a.N;)_=c[_];let f=_;for(;f>=d.N;)f=c[f];for(let g=0;g<3;g++){let v=a.x[_*3+g],M=o.x[m*3+g],y=(M-d.x[f*3+g])*.5,b=m<p.N?(p.x[m*3+g]-v)*.5:M-v,S=l*l,x=S*l;h[m*3+g]=(2*x-3*S+1)*v+(x-2*S+l)*y+(3*S-2*x)*M+(x-S)*b}this.heat[m]=(m<a.N?a.heat[m]+(o.heat[m]-a.heat[m])*l:o.heat[m]*l)/255}if(this.p){let m=a.p,_=o.p;for(let f=0;f<this.p.length;f++)this.p[f]=m[f]+(_[f]-m[f])*l}this.N=u,this.q=o.q,this.tears=t<=0?0:this.tearsAt(t)}tearsAt(t){let e=this.sim.events,n=0,s=e.length;for(;n<s;){let r=n+s>>1;e[r].time<=t+1e-9?n=r+1:s=r}return n}live(){let{sim:t,gas:e}=this;return{t:this.ticks*Ve,N:t.N,x:t.x,tears:t.tears,heat:Uint8Array.from(t.heat.subarray(0,t.N),n=>n*255),p:e?e.p:null,q:t.q}}get pose(){return this}bytes(){let t=0,e=null;for(let n of this.tape)t+=n.x.byteLength+n.heat.byteLength+(n.p?n.p.byteLength:0),n.q!==e&&(t+=n.q.byteLength),e=n.q;return t}},ll=class extends Lr{constructor(t,e,n){super(t,e,n,{every:30}),this.ready=0}bake(t){let e=performance.now(),n=Math.round(this.end/Ve);for(;this.ticks<n&&performance.now()-e<t;)this.run(Math.min(30,n-this.ticks));return this.ready=this.ticks/n,this.ready>=1}to(t){this.t=t;let e=performance.now();this.play(Math.min(this.end-.001,Math.max(0,t))),this.late=!1,this.cost=performance.now()-e}},cl=class{constructor(t,e,n){this.s=t,this.def=e,this.run=n;let s=Ce("lamps"),r=e.source,a=Array.from({length:t.bays},()=>[0,0,0,0]);for(let o=0;o<t.Q;o++){let l=a[t.bay[o]];for(let c=0;c<3;c++)l[c]+=t.centre[o*3+c];l[3]++}this.mid=a.map(o=>o.slice(0,3).map(l=>l/(o[3]||1))),this.dark=this.mid.map((o,l)=>{let c=t.hulls.length>1&&l>=t.hulls[1].firstBay,u=e.hulls.length>1?Math.abs(c?o[0]:o[0]-600):Math.abs(o[0]-r[0]);return(e.hulls.length>1?1+u/190:u/330+.12)+s()*1.6+0}),this.scorch=new Float32Array(t.N),this.seed=this.dark.map(()=>s()*50),this.flashes=null}list(){let t=this.run.gas;return t?t.flash:this.flashes?this.flashes:this.def.name==="Reactor blast"?this.flashes=[{time:.02,at:this.def.source,energy:6e13},{time:2.9,at:[-370,0,0],energy:24e12},{time:5.2,at:[310,0,0],energy:3e13}]:this.flashes=[]}lights(t,e,n){let{s}=this;e.forEach(o=>o.set(0,0,0,0));let r=[];for(let o of this.list()){let l=t-o.time;if(l<0)continue;let c=Math.cbrt(o.energy/6e13),u=(260*Math.exp(-l/.22)+70*Math.exp(-l/1.5)+13*Math.exp(-l/5.5))*c*(.86+.14*Math.sin(l*31+o.time*9)*Math.sin(l*13));r.push([u,o.at])}let a=this.hit(t);a&&r.push(a),r.sort((o,l)=>l[0]-o[0]),r.slice(0,4).forEach(([o,l],c)=>e[c].set(l[0],l[1],l[2],o));for(let o=0;o<s.bays&&o<40;o++){let l=t-this.dark[o],c=this.seed[o];n[o]=t<0?1:l>0?0:l>-.9?Math.sin(t*47+c)*Math.sin(t*23+c*2)>.1?.85:.12:1}this.flash=r.length?r[0][0]:0}hit(t){if(this.def.name==="Broken back"&&t>0&&t<4)return[150*Math.exp(-t/.25)+14*Math.exp(-t/1.3),this.def.source.map((s,r)=>r?s*1.25:s)];let e=this.run.sim?.hitAt??this.run.hitAt,n=this.run.sim?.firstHit??this.run.contact;if(this.def.hulls.length>1&&e&&t>n){let s=t-n;return[26*Math.exp(-s/3.5)*(.6+.4*Math.sin(t*37)*Math.sin(t*61)),e]}return null}soot(t){let{s:e,scorch:n}=this,s=this.def.name==="Reactor blast"?165:this.def.name==="Broken back"?70:0;if(!s)return n;let r=this.list().slice(0,6);for(let a=0;a<e.N;a++){let o=0;for(let l of r){let c=t-l.time;if(c<=0)continue;let u=s*Math.cbrt(l.energy/6e13),h=(e.rest[a*3]-l.at[0])**2+(e.rest[a*3+1]-l.at[1])**2+(e.rest[a*3+2]-l.at[2])**2;o=Math.max(o,Math.exp(-h/(u*u))*Ze(c,0,1.4))}if(s===70&&t>0){let l=this.def.source;o=Math.exp(-((e.rest[a*3]-l[0])**2+(e.rest[a*3+1]-l[1])**2+(e.rest[a*3+2]-l[2])**2)/5200)*Ze(t,0,.5)}n[a]=o}return n}};var Re=(...i)=>new q(...i),hl=class{constructor(t,e,{energy:n=1,strength:s=1,bent:r=!1,seed:a="chunks"}){this.s=t,this.def=e,this.bent=r,this.end=e.end,this.energy=n;let o=this.r=Ce(a+e.name),l=t.hulls;this.parts=[],this.chunkOf=new Int16Array(t.Q),l.forEach((v,M)=>{let b=[-.31,-.12,.075,.27].map(w=>(w+o.range(-.02,.02))*v.length),S=o.range(.2,.5)*(o()<.5?-1:1),x=new Map;for(let w=v.firstQuad;w<v.firstQuad+v.quads.length/4;w++){let[R,E,D]=[0,1,2].map(X=>t.centre[w*3+X]),C=0;for(;C<4&&R+S*E-.2*D>b[C];)C++;let N=E>24?3:D<-36?1:D>36?2:0,I=r&&e.glide&&e.short!=="Blast",z=I?b.filter(X=>e.source[0]>X).length+(e.short==="Twist"?1:0):-1,V=I?C===z?C*4+N:C*4:C===0?N===3?1:0:C===4?N===2?18:17:C===2?C*4+N:C*4+(N===3?3:N===1?1:0);x.has(V)||(x.set(V,this.parts.length),this.parts.push({hull:M,col:C,quads:0,min:Re(1e9,1e9,1e9),max:Re(-1e9,-1e9,-1e9),mass:0,nodes:[]}));let G=x.get(V),j=this.parts[G];this.chunkOf[w]=G,j.quads++,j.mass+=t.quadMass[w],j.min.min(Re(R,E,D)),j.max.max(Re(R,E,D))}});let c=new Map,u=[],h=[];this.q=new Int32Array(t.Q*4);for(let v=0;v<t.Q*4;v++){let M=t.quads[v],y=this.chunkOf[v>>2],b=M*256+y;c.has(b)||(c.set(b,u.length),u.push(M),h.push(y),this.parts[y].nodes.push(u.length-1)),this.q[v]=c.get(b)}this.N=u.length,this.origin=Int32Array.from(u),this.home=Int16Array.from(h),this.x=new Float64Array(this.N*3),this.heat=new Float32Array(this.N);let d=new Map;u.forEach((v,M)=>{d.has(v)||d.set(v,[]),d.get(v).push(M)}),this.edge=new Float32Array(this.N).fill(1e6),this.other=new Int16Array(this.N).fill(-1);let p=[];for(let v of d.values())if(v.length>1)for(let M of v)this.edge[M]=0,this.other[M]=h[v.find(y=>y!==M)],p.push(M);let m=Array.from({length:this.N},()=>new Set);for(let v=0;v<t.Q;v++)for(let M=0;M<4;M++){let y=this.q[v*4+M],b=this.q[v*4+(M+1)%4];m[y].add(b),m[b].add(y)}for(let v=0;v<p.length;v++){let M=p[v];if(!(this.edge[M]>130))for(let y of m[M]){let b=u[M]*3,S=u[y]*3,x=this.edge[M]+Math.hypot(...[0,1,2].map(w=>t.rest[b+w]-t.rest[S+w]));x<this.edge[y]-.5&&(this.edge[y]=x,this.other[y]=this.other[M],p.push(y))}}let _=Re(...e.source),f=1200,g=v=>{let M=0,y=0;for(let b=0;b<t.Q;b++)this.parts[this.chunkOf[b]].col===v&&(M+=t.centre[b*3],y++);return M/(y||1)};for(let v of this.parts){v.center=v.min.clone().add(v.max).multiplyScalar(.5);let M=v.max.clone().sub(v.min).divideScalar(f);v.radius=M.length()*f*.5;let y=Math.max(.15,M.x*.78+M.z*.95+M.y*.42),b=v.center.clone().sub(_),S=b.length()/f,x=b.clone();x.y*=2.1,x.z*=1.45,x.normalize();let w=Re(o.range(-.24,.24),o.range(-.24,.24),o.range(-.24,.24));if(w.addScaledVector(x,-w.dot(x)),v.dir=x.clone().add(w).normalize(),v.dist=S*f,v.drift=v.dir.clone().multiplyScalar(f*n*o.range(.046,.078)/(.38+S*1.45)/y),v.axis=Re(o()-.5,o()-.5,o()-.5).normalize(),v.spin=o.range(.14,.32)/y,v.start=r?.06+v.dist/1100+o.range(0,.12):.064+S*.24+o.range(.024,.121),v.bendAxis=Re(0,o.range(-1,1),o.range(-1,1)).normalize(),v.bend=o.range(.5,1)*(o()<.5?-1:1)*Math.min(1.4,n)*.0011/Math.sqrt(s),v.wring=o.range(-1,1)*.0015*Math.min(1.5,n)/Math.sqrt(s),r&&e.glide){let R=Math.sqrt(n/s),E=e.glide(e.short==="Blast"?v.center:Re(g(v.col),v.center.y,v.center.z),o);v.pivot=e.short==="Blast"?v.center:Re(g(v.col),0,0),v.arm=v.center.clone().sub(v.pivot),v.drift.set(...E.v).multiplyScalar(R);let D=Math.hypot(...E.w)||1e-6;v.axis.set(...E.w).divideScalar(D),v.spin=D*R}v.pos=Re(),v.rot=new en}this.power=1,this.history=[{t:0,tears:0,strain:0,meanStrain:0,spread:1}],this.maxSampled=0,this.damageRef=null,this._tip=null,this._cur=null,e.hulls.length>1&&this.collide()}collide(){let{s:t,def:e,parts:n}=this,s=1/60,r=new Float64Array(t.N*3),a=this.rate=30;Fs(e,t,1,r);let o=Math.sqrt(this.energy),l=e.hulls.map((m,_)=>{let f=n.filter(y=>y.hull===_),g=t.hulls[_],v=[0,0,0].map((y,b)=>Re(r[(g.firstNode+0)*3],r[g.firstNode*3+1],r[g.firstNode*3+2]).getComponent(b)),M=new en().setFromAxisAngle(Re(0,1,0),m.yaw??0).multiply(new en().setFromAxisAngle(Re(0,0,1),m.pitch??0));return{own:f,at:Re(...m.at),v:Re(...m.v).multiplyScalar(o),rot:M}}),c=n.map(m=>m.nodes.filter((_,f)=>f%(t.N>3e3?4:2)===0).map(_=>Re(...[0,1,2].map(f=>t.rest[this.origin[_]*3+f])).sub(m.center)));for(let m of l)for(let _ of m.own)_.body=m,_.p=_.center.clone().applyQuaternion(m.rot).add(m.at),_.o=m.rot.clone(),_.v=m.v.clone(),_.w=Re(),_.I=.4*_.mass*_.radius*_.radius;this.frames=[];let u=!1,h=34,d=Re(),p=Re();for(let m=0;m<=this.end*60;m++){if(m%2===0){let M=new Float32Array(n.length*7);n.forEach((y,b)=>M.set([y.p.x,y.p.y,y.p.z,y.o.x,y.o.y,y.o.z,y.o.w],b*7)),this.frames.push(M)}let _=new Map,f=M=>(Math.floor(M.x/h)+500)*1e6+(Math.floor(M.y/h)+500)*1e3+Math.floor(M.z/h)+500,g=c.map((M,y)=>M.map(b=>b.clone().applyQuaternion(n[y].o).add(n[y].p)));n.forEach((M,y)=>{if(M.hull===1)for(let b of g[y]){let S=f(b);_.has(S)||_.set(S,[]),_.get(S).push([y,b])}});let v=new Map;if(n.forEach((M,y)=>{if(M.hull===0)for(let b of g[y])for(let S=-1;S<2;S++)for(let x=-1;x<2;x++)for(let w=-1;w<2;w++){let R=_.get(f(d.set(b.x+S*h,b.y+x*h,b.z+w*h)));if(R)for(let[E,D]of R){let C=D.distanceTo(b);if(C<h){let N=v.get(y*99+E)??{i:y,j:E,n:Re(),p:Re(),k:0,deep:0};N.n.add(p.subVectors(D,b).divideScalar(C+.01)),N.p.add(b),N.k++,N.deep=Math.max(N.deep,h-C),v.set(y*99+E,N)}}}}),v.size&&!u){u=!0,this.contact=m*s;let M=[...v.values()][0],y=M.p.clone().divideScalar(M.k);this.hitAt=y.toArray();for(let b of n){let S=b.p.clone().sub(y),x=S.length();if(b.start=this.contact+x/2600,x<520){let w=this.bent?.2:1;b.v.addScaledVector(S.normalize(),26*w*o*(1-x/520)*(1+this.r())),b.w.copy(b.axis).multiplyScalar(.22*w*(1-x/520))}}}for(let M of v.values()){let y=n[M.i],b=n[M.j],S=M.n.normalize(),x=M.p.divideScalar(M.k),w=x.clone().sub(y.p),R=x.clone().sub(b.p),E=b.v.clone().add(p.crossVectors(b.w,R)).sub(y.v).sub(d.crossVectors(y.w,w)),D=E.dot(S),C=w.clone().cross(S),N=R.clone().cross(S),I=1/y.mass+1/b.mass+C.lengthSq()/y.I+N.lengthSq()/b.I,z=Math.min(M.deep,2.5)*.25/(1/y.mass+1/b.mass);if(y.p.addScaledVector(S,-z/y.mass),b.p.addScaledVector(S,z/b.mass),D<0){let V=-(this.bent?1:1.42)*D/I;y.v.addScaledVector(S,-V/y.mass),b.v.addScaledVector(S,V/b.mass),y.w.addScaledVector(C,-V/y.I),b.w.addScaledVector(N,V/b.I)}if(this.bent){let V=p.copy(y.v).multiplyScalar(y.mass).addScaledVector(b.v,b.mass).divideScalar(y.mass+b.mass);y.v.lerp(V,.05),b.v.lerp(V,.05),y.w.multiplyScalar(.985),b.w.multiplyScalar(.985)}}for(let M of n){M.p.addScaledVector(M.v,s);let y=M.w.length();y>1e-6&&M.o.premultiply(new en().setFromAxisAngle(p.copy(M.w).divideScalar(y),y*s))}}}move(t){let{parts:e,frames:n,bent:s}=this;if(n){let r=re(t*this.rate,0,n.length-1.001),a=Math.floor(r),o=r-a,l=n[a],c=n[a+1],u=new en;e.forEach((h,d)=>{let p=d*7;h.pos.set(...[0,1,2].map(m=>l[p+m]+(c[p+m]-l[p+m])*o)),h.rot.set(l[p+3],l[p+4],l[p+5],l[p+6]).slerp(u.set(c[p+3],c[p+4],c[p+5],c[p+6]),o)});return}for(let r of e){let a=Math.max(0,t-r.start);if(s){let o=a-.9*(1-Math.exp(-a/.9));r.rot.setFromAxisAngle(r.axis,r.spin*o),r.pos.copy(r.arm).applyQuaternion(r.rot).add(r.pivot).addScaledVector(r.drift,o)}else{let o=1-Math.exp(-a*15);r.pos.copy(r.center).addScaledVector(r.drift,o*1.02+a*.36),r.rot.setFromAxisAngle(r.axis,r.spin*(o*.65+a*.85))}}}evalPose(t){this.move(t);let{s:e,x:n,parts:s,home:r,origin:a,N:o,bent:l,edge:c,other:u,heat:h}=this,d=e.rest,p=this.def.source,m=s.map(_=>{let{x:f,y:g,z:v,w:M}=_.rot;return[1-2*(g*g+v*v),2*(f*g-v*M),2*(f*v+g*M),2*(f*g+v*M),1-2*(f*f+v*v),2*(g*v-f*M),2*(f*v-g*M),2*(g*v+f*M),1-2*(f*f+g*g),_.pos.x,_.pos.y,_.pos.z]});for(let _=0;_<o;_++){let f=s[r[_]],g=f.center,v=a[_]*3,M=m[r[_]],y=_*3,b=d[v]-g.x,S=d[v+1]-g.y,x=d[v+2]-g.z,w=t-f.start;if(h[_]=c[_]<2&&w>0?Math.exp(-w/2.6)*(this.def.short==="Blast"?.95:.5):0,l){let C=this.shape(d,v,f,t,c[_],b,S,x,p);b=C[0],S=C[1],x=C[2]}let R=M[0]*b+M[1]*S+M[2]*x+M[9],E=M[3]*b+M[4]*S+M[5]*x+M[10],D=M[6]*b+M[7]*S+M[8]*x+M[11];if(l&&c[_]<120&&u[_]>=0){let C=u[_],N=m[C],I=s[C].center,z=b+g.x-I.x,V=S+g.y-I.y,G=x+g.z-I.z,j=N[0]*z+N[1]*V+N[2]*G+N[9],X=N[3]*z+N[4]*V+N[5]*G+N[10],Q=N[6]*z+N[7]*V+N[8]*G+N[11],U=Math.hypot(j-R,X-E,Q-D),B=.5*Math.exp(-c[_]/42)*(1-Ze(U,16,52));R+=(j-R)*B,E+=(X-E)*B,D+=(Q-D)*B}n[y]=R,n[y+1]=E,n[y+2]=D}}to(t){this.t=t;let e=Math.max(0,t),n=performance.now();this.evalPose(e),this.cost=performance.now()-n,this.recordDamage(e)}recordDamage(t){if(!this.damageRef){if(t<=0){this.damageRef=Ir(this.s,this.x),this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return}this.evalPose(0),this.damageRef=Ir(this.s,this.x),this.evalPose(t)}if(t<=0){this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return}let e=.15;if(t>this.maxSampled&&t-this.maxSampled>.35){let s=this.maxSampled;for(;;){let a=s<3||this.contact!=null&&Math.abs(s-this.contact)<2?this.bent?.2:.15:this.bent?.45:.35;if(s+=a,s>=t-.05)break;this.evalPose(s),this.history.push({t:s,...Os(this.s,this.x,this.q,this.damageRef,0,!this.bent)})}this.evalPose(t)}let n={t,...Os(this.s,this.x,this.q,this.damageRef,0,!this.bent)};this._cur=n,t>this.maxSampled&&(t>=this.maxSampled+e||t>=this.end-.001||this.history.length===1?(this.history.push(n),this.maxSampled=t,this._tip=null):this._tip=n)}damageSeries(){return this._tip&&this._tip.t>this.maxSampled?[...this.history,this._tip]:this.history}damageAt(t){return t<=0?{t,tears:0,strain:0,meanStrain:0,spread:1}:this._cur&&Math.abs(t-this._cur.t)<1e-6?this._cur:ol(this.damageSeries(),t,0)}shape(t,e,n,s,r,a,o,l,c){let u=t[e]-c[0],h=t[e+1]-c[1],d=t[e+2]-c[2],p=Math.hypot(u,h,d),m=this.frames?re((s-(this.contact??99))*.5,0,1)*Math.exp(-n.dist/500):1,_=Ze(s-(this.frames?n.start??99:p/520),0,1.9)*(this.frames?m*.8:1);if(_<=0)return[a,o,l];let f=n.bend*a*a*_*(this.frames?1.2:1),g=n.wring*a*_,v=Math.cos(g),M=Math.sin(g),y=o*v-l*M+n.bendAxis.y*f,b=o*M+l*v+n.bendAxis.z*f,S=Math.hypot(t[e+1],t[e+2])+1,x=Math.exp(-r/46)*_*(9+15*Math.sin(t[e+1]*.043+t[e+2]*.037+n.dist)),w=this.frames||this.def.short!=="Blast"?0:Math.exp(-p*p/30625)*40*_;y+=t[e+1]/S*(x+w),b+=t[e+2]/S*(x+w);let R=Math.exp(-r/34)*_*4.5;return[a+Math.sin(t[e+1]*.075+t[e]*.05)*R,y+Math.sin(t[e]*.07+t[e+2]*.05)*R,b+Math.sin(t[e]*.062+t[e+1]*.07)*R]}get pose(){return this}bytes(){return this.parts.length*32}};var pf=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]],iv=["Outer hull","Deck","Keel web","Bulkhead","End cap"],mf=new mr,sv=new ee,Dr=new q,Vn=new q,Nr=new q,Qc=new q,Ur=new q,jc=new q;function th(i,t,e){let n=i[t*3]-i[e*3],s=i[t*3+1]-i[e*3+1],r=i[t*3+2]-i[e*3+2];return Math.sqrt(n*n+s*s+r*r)}function rv(i,t){if(!i?.length)return 1/0;let e=0,n=i.length;for(;e<n;){let s=e+n>>1;i[s].other<t?e=s+1:n=s}return e<i.length?i[e].time:1/0}function gf(i,t,e){let n=i.s.N,s=i.events,r=i.parent,a=t;for(;a>=n&&rv(s,a)>e+1e-6;){let o=r[a];if(o<0)break;a=o}return a}function _f(i,t,e,n,s=[0,0,0,0],r=6){let{s:a,run:o,skin:l}=i,c=o.x,u=o.q,h=a.rest,d=a.quads,p=a.Q;mf.setFromCamera(sv.set(e,n),t);let m=mf.ray,_=m.origin,f=r*r,g=s[0]*s[0]+s[1]*s[1]+s[2]*s[2]>.5,v=new Uint8Array(a.bays);if(g)v.fill(1);else if(l?.bays){for(let S=0;S<a.bays;S++)if(l.bays[S])for(let x=S-1;x<=S+1;x++)x>=0&&x<a.bays&&(v[x]=1)}let M=(S,x,w,R,E,D,C)=>{if(!g||(qn.getBarycoord(Dr,E,D,C,Vn),!Number.isFinite(Vn.x)))return!1;let N=d[S*4+x]*3,I=d[S*4+w]*3,z=d[S*4+R]*3,V=Vn.x*h[N]+Vn.y*h[I]+Vn.z*h[z],G=Vn.x*h[N+1]+Vn.y*h[I+1]+Vn.z*h[z+1],j=Vn.x*h[N+2]+Vn.y*h[I+2]+Vn.z*h[z+2];return V*s[0]+G*s[1]+j*s[2]>s[3]},y=null,b=1/0;for(let S=0;S<p;S++){let x=a.kind[S];if(x!==ge.shell&&x!==ge.cap&&!v[a.bay[S]])continue;let w=S*4,R=u[w]*3,E=u[w+1]*3,D=u[w+2]*3,C=u[w+3]*3;if(Nr.set(c[R],c[R+1],c[R+2]),Qc.set(c[E],c[E+1],c[E+2]),Ur.set(c[D],c[D+1],c[D+2]),jc.set(c[C],c[C+1],c[C+2]),m.intersectTriangle(Nr,Qc,Ur,!1,Dr)){let N=Dr.distanceToSquared(_);N>=f&&N<b&&!M(S,0,1,2,Nr,Qc,Ur)&&(b=N,y=S)}if(m.intersectTriangle(Nr,Ur,jc,!1,Dr)){let N=Dr.distanceToSquared(_);N>=f&&N<b&&!M(S,0,2,3,Nr,Ur,jc)&&(b=N,y=S)}}return y}function Fr(i,t,e=1200){if(!i||t==null||t<0||t>=i.s.Q)return null;let{s:n,def:s,run:r,tech:a}=i,o=r.x,l=r.q,c=r.sim??null,u=!!c,h=r.t??0,d=n.kind[t],p=iv[d]??"Plate",m=n.hulls??[{design:n.design??"ship",firstQuad:0,firstBay:0,bays:n.bays}],_=m[0];for(let zt=m.length-1;zt>=0;zt--)if(t>=(m[zt].firstQuad??0)){_=m[zt];break}let f=m.length>1?_.design==="spine"?"Station":"Ship":null,g=n.bay[t]-(_.firstBay??0)+1,v=`${f?f+" \xB7 ":""}${p} \xB7 Bay ${g}`,M=t*4,y=l[M],b=l[M+1],S=l[M+2],x=l[M+3],w=(o[y*3]+o[b*3]+o[S*3]+o[x*3])*.25,R=(o[y*3+1]+o[b*3+1]+o[S*3+1]+o[x*3+1])*.25,E=(o[y*3+2]+o[b*3+2]+o[S*3+2]+o[x*3+2])*.25,D=s.hulls.length>1&&(r.sim?.hitAt??r.hitAt),C=r.sim?.firstHit??r.contact??1/0,N=D&&h>=C?D:s.source,I=Math.hypot(w-N[0],R-N[1],E-N[2])*(e/1200),z=s.short==="Blast"?"From blast":s.short==="Twist"?"From source":"From impact",V=c?c.tear0??c.tear:null,G=0,j=0,X=0,Q=0,U=null,B=null,et=0,W=null,rt=0,it=null,H=h>0&&(u||r.bent);for(let zt=0;zt<6;zt++){let Et=t*6+zt,qt=pf[zt][0],Ot=pf[zt][1],Wt=u?c.L0[Et]:th(n.rest,n.quads[M+qt],n.quads[M+Ot]);if(Wt<1e-6)continue;let ae=null;if(u){let Dt=c.y0[Et];(B===null||Dt<B)&&(B=Dt),ae=Math.max(1e-6,V[Et]-1),zt<4&&(W===null||ae<W)&&(W=ae)}if(!H)continue;let se=th(o,l[M+qt],l[M+Ot]),O=se/Wt-1,Me=Math.abs(O);if(Me>j&&(j=Me,G=O),O>X&&(X=O),-O>Q&&(Q=-O),u&&O>0){let Dt=O/ae;Dt>et&&(et=Dt,rt=O,it=ae)}}u&&(it!==null&&et>=.25?(G=rt,U=it):Q>X?(G=-Q,U=W??.2):(G=X,U=W??.2));let K=u&&h>0&&(c.yieldAt?c.yieldAt[t]>=0&&c.yieldAt[t]<=h+1e-6:B!==null&&j>B),dt=0,ut=0,lt=0,ft=(zt,Et)=>zt===Et||h<=0?!1:u?gf(c,zt,h)!==gf(c,Et,h):th(o,zt,Et)>.05;for(let zt=0;zt<4;zt++){let Et=M+zt,qt=n.next[Et];if(qt<0)continue;dt++;let Ot=l[Et],Wt=l[qt*4+n.nextA[Et]],ae=l[M+(zt+1&3)],se=l[qt*4+n.nextB[Et]],O=ft(Ot,Wt),Me=ft(ae,se);(O||Me)&&ut++,O&&Me&&lt++}let Tt=0;h>0&&r.heat&&(Tt=re(Math.max(r.heat[y],r.heat[b],r.heat[S],r.heat[x]),0,1));let ct="Intact",It="intact",Bt=null;return u?(dt>0&&lt===dt?(ct="Detached",It="detached",et=1):ut>0?(ct="Torn",It="torn",et=1):K&&(ct="Yielded",It="yielded"),et=re(et,0,1)):r.bent?(h>0&&ut>0?(ct="Section seam",It="bent"):j>.003&&(ct="Bent",It="bent"),Bt="Bent pre-cut sections \u2014 switch to Live plates or Baked for yield and fracture."):(h>0&&ut>0&&(ct="Section seam",It="intact"),Bt="Rigid pre-cut blocks \u2014 switch to Live plates or Baked for strain and fracture."),{index:t,id:t+1,total:n.Q,tech:a,kind:d,kindLabel:p,bodyLabel:f,bay:g,zone:v,hasSim:u,bent:!!r.bent,strain:G,stretch:X,compress:Q,tearLimit:U,tearRatio:et,yieldLimit:B,yielded:K,tornSeams:ut,openSeams:lt,joinedSeams:dt,heat:Tt,distance:I,distLabel:z,status:ct,statusKey:It,note:Bt,section:r.chunkOf?r.chunkOf[t]+1:null}}var eh=4,xf=eh*4,av=`precision highp float;
uniform mat4 viewMatrix,projectionMatrix;
in vec3 position,rest;
out vec3 vRest;
void main(){
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,ov=`precision highp float;
uniform vec4 uCut;
uniform vec3 uColor;
in vec3 vRest;
out vec4 o;
void main(){
  if(dot(uCut.xyz,uCut.xyz)>.5&&dot(vRest,uCut.xyz)>uCut.w)discard;
  o=vec4(uColor,1.);
}`,ul=class{constructor(t){this.pos=new Float32Array(xf*3),this.rest=new Float32Array(xf*3);let e=this.geometry=new Fe;e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("rest",new Ee(this.rest,3)),this.uColor={value:new q(.45,.94,1)},this.material=new Jn({glslVersion:di,vertexShader:av,fragmentShader:ov,uniforms:{uCut:t,uColor:this.uColor},depthTest:!0,depthWrite:!1}),this.line=new ar(e,this.material),this.line.frustumCulled=!1,this.scene=new In,this.scene.add(this.line),this.visible=!1}update(t,e,n,s=!1){let{s:r,run:a}=t;if(e==null||e<0||e>=r.Q){this.visible=!1;return}let o=a.x,l=a.q,c=r.rest,u=r.quads,h=e*4,d=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],p=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],m=0,_=0,f=0;for(let N=0;N<4;N++){let I=l[h+N]*3,z=u[h+N]*3;d[N][0]=o[I],d[N][1]=o[I+1],d[N][2]=o[I+2],p[N][0]=c[z],p[N][1]=c[z+1],p[N][2]=c[z+2],m+=d[N][0]*.25,_+=d[N][1]*.25,f+=d[N][2]*.25}let g=d[2][0]-d[0][0],v=d[2][1]-d[0][1],M=d[2][2]-d[0][2],y=d[3][0]-d[1][0],b=d[3][1]-d[1][1],S=d[3][2]-d[1][2],x=v*S-M*b,w=M*y-g*S,R=g*b-v*y,E=Math.hypot(x,w,R)||1;x/=E,w/=E,R/=E,(n.x-m)*x+(n.y-_)*w+(n.z-f)*R<0&&(x=-x,w=-w,R=-R);let D=r.kind[e]===ge.shell||r.kind[e]===ge.cap?2.2:1.1,C=0;for(let N=0;N<4;N++){let I=d[N],z=d[N+1&3],V=p[N],G=p[N+1&3];for(let j=0;j<eh;j++){let X=j/eh,Q=1-X;this.pos[C]=I[0]*Q+z[0]*X+x*D,this.pos[C+1]=I[1]*Q+z[1]*X+w*D,this.pos[C+2]=I[2]*Q+z[2]*X+R*D,this.rest[C]=V[0]*Q+G[0]*X,this.rest[C+1]=V[1]*Q+G[1]*X,this.rest[C+2]=V[2]*Q+G[2]*X,C+=3}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.rest.needsUpdate=!0,s?this.uColor.value.set(1,1,1):this.uColor.value.set(.48,.96,1),this.visible=!0}hide(){this.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose()}};function vf(i,t,e){t.orbitAuto?(i.yaw+=e*2*Math.PI/30,i.turnTime+=e):!i.held&&i.angle==="quarter"&&t.playing&&t.pace==="cinematic"&&(i.idle+=e)}function yf(i,t,e,n,s){let r=new q(0,1,0).cross(e).normalize(),a=e.clone().cross(r),o=new q,l=Math.tan(n*Math.PI/360),c=l*s*.92,u=l*.8,h=0;for(let d of i)o.copy(d).sub(t),h=Math.max(h,o.dot(e)+Math.max(460,Math.abs(o.dot(r))/c,Math.abs(o.dot(a))/u));return h}var Y=i=>document.getElementById(i),dn=new URLSearchParams(location.search),fn={rigid:{name:"Rigid sections",short:"Rigid",line:"A dozen pieces that stay stiff"},bent:{name:"Bent sections",short:"Bent",line:"Pieces that bend before they part"},baked:{name:"Baked",short:"Baked",line:"Solved once, then played back"},live:{name:"Live plates",short:"Live",line:"Every plate stretches, buckles and tears"}},Hr={steel:{strength:50,ductility:50,title:"Balanced hull steel (1.00\xD7 strength, 20% stretch)"},armour:{strength:80,ductility:45,title:"Heavy armour plate (2.30\xD7 strength, 18% stretch)"},glass:{strength:40,ductility:12,title:"Brittle shattering hull (0.76\xD7 strength, 8% stretch)"},alloy:{strength:28,ductility:82,title:"Soft ductile alloy (0.54\xD7 strength, 42% stretch)"}},sn=matchMedia("(max-width:820px),(max-height:480px)"),Df=matchMedia("(max-width:560px),(max-width:740px) and (max-height:480px)"),lh=matchMedia("(max-width:740px) and (max-height:480px)"),ch=matchMedia("(pointer:coarse)").matches,Nf=matchMedia("(prefers-reduced-motion:reduce)"),Hs=Nf.matches,vl=(i,t,e)=>t.includes(i)?i:e,Uf=Object.keys(fn),Ff=Object.fromEntries(Object.entries(pe).map(([i,t])=>[i,[...t.source]])),Or=(i,t)=>{let e=dn.get(i);return e!==null&&e!==""&&Number.isFinite(+e)?Math.round(re(+e,0,100)):t},yl=vl(dn.get("tech"),Uf,"live"),Of=dn.has("with"),hh=vl(dn.get("with"),Uf,yl==="rigid"?"live":"rigid");Of&&hh===yl&&(hh=yl==="rigid"?"live":"rigid");var Bs=55;function lv(i){if(i===null||i==="")return{cutaway:!1,cutAxis:"side",cutDepth:Bs};let t=i.trim().toLowerCase();if(t==="0"||t==="false")return{cutaway:!1,cutAxis:"side",cutDepth:Bs};if(t==="1"||t==="true")return{cutaway:!0,cutAxis:"side",cutDepth:Bs};let e=/^(side|slice)(?:[-,:](-?\d+(?:\.\d+)?))?$/.exec(t);return e?{cutaway:!0,cutAxis:e[1],cutDepth:e[2]!==void 0?Math.round(re(+e[2],0,100)):Bs}:{cutaway:!1,cutAxis:"side",cutDepth:Bs}}var cv=lv(dn.get("cut")),Br=i=>dn.has(i)&&!["0","false"].includes((dn.get(i)??"").trim().toLowerCase()),P={scene:vl(dn.get("scene"),Object.keys(pe),"reactor"),tech:yl,other:hh,compare:Of,wipe:Br("wipe"),cut:50,size:Or("size",50),strength:Or("strength",50),ductility:Or("ductility",50),energy:Or("energy",50),speed:Or("speed",60),pace:dn.get("pace")==="real"?"real":"cinematic",stress:Br("stress"),plates:Br("plates"),...cv,loop:Br("loop"),quality:vl(dn.get("detail"),["low","medium","high"],"auto"),orbitAuto:Br("orbit")&&!Hs,t:-1.6,playing:!0},Mf=dn.get("at");if(Mf&&pe[P.scene].movable){let i=Mf.split(",").map(Number);i.length===3&&i.every(Number.isFinite)&&(pe[P.scene].source=[re(i[0],-700,700),re(i[1],-200,200),re(i[2],-200,200)])}var Vs=dn.get("t"),Sf=Vs!==null&&Vs!==""&&Number.isFinite(+Vs)?re(+Vs,pe[P.scene].pace[0][0],pe[P.scene].end):null,Ui=dn.has("test"),Ah=()=>({strength:2**((P.strength-50)/25),ductility:2**((P.ductility-50)/30),energy:2**((P.energy-50)/25)}),rn=()=>Math.round(1200*5**((P.size-50)/50)/10)*10,Bf=()=>P.speed===60?1:P.speed<60?.1*10**(P.speed/60):4**((P.speed-60)/40),$t,_n="medium",nh=new Map,_t=[],fe,Xe=0,ns=1,Gn={},un=Y("view");function Th(i){Y("note").hidden=!1,Y("note").textContent=i}function hv(){let i=Zc([$c({tier:"low"})]),t=new Ns(i);t.advance(30);let e=performance.now();return t.advance(60),(performance.now()-e)/60*4}function uv(i){let t=i.hulls.length>1?{high:"medium",medium:"low",low:"low"}[_n]:_n,e=i.hulls.map(n=>n.design).join("+")+t;if(!nh.has(e)){let n=Zc(i.hulls.map(s=>$c({design:s.design,tier:t,stations:s.design==="spine"?Math.round(Ds[t].stations*.8):void 0})));nh.set(e,{s:n,geometry:Fd(n,Ds[t],{detail:t==="low"?.55:1}),wave:1200/Ds[t].stations/(Ds[t].skin>3?2:1.4)})}return nh.get(e)}var uh=class{constructor(t){this.tech=t;let e=this.def=pe[P.scene],{s:n,geometry:s,wave:r}=uv(e);this.s=n,this.wave=r;let a=Ah();this.load=JSON.stringify(a),this.run=t==="live"?new Lr(n,e,a):t==="baked"?new ll(n,e,a):new hl(n,e,{...a,bent:t==="bent"});let o=this.run.sim?this.run.sim.cap:this.run.N;this.skin=new tl(n,o),this.model=new il(s,this.skin,n),this.story=new cl(n,e,this.run),this.effects=new sl($t.u,_n==="low"?{sparks:2400,plates:600,puffs:900}:{}),this.outline=new ul($t.u.uCut),this.solids=new In,this.solids.add(this.effects.sparks.m,this.effects.plates.m),this.gas=new In,this.gas.add(this.effects.puffs.m),this.shown=0,this.seen=-9,this.before=new Float64Array(o*3),this.rect=[0,0,1,1],this.scissor=[0,0,1,1],this.bayOpen=new Float32Array(n.bays),this.run.to(-1),this.spread();let l=Float64Array.from(n.rest);Fs(e,n,1,l),this.points=[];let c=1e9,u=-1e9,h=1e9,d=-1e9,p=1e9,m=-1e9;for(let _=0;_<n.N;_+=11){let f=l[_*3],g=l[_*3+1],v=l[_*3+2];this.points.push(new q(f,g,v)),f<c&&(c=f),f>u&&(u=f),g<h&&(h=g),g>d&&(d=g),v<p&&(p=v),v>m&&(m=v)}this.centre=new q((c+u)/2,(h+d)/2,(p+m)/2)}reset(){this.effects.clear(),this.skin.reset(),this.shown=0,this.seen=-9,this.count=0,this.met=!1,this.struck=!1,this.joins=!1,this.bayOpen.fill(0)}to(t,e){let{run:n,skin:s,model:r,story:a,def:o}=this;n.to(t,e);let l=n.t,c=performance.now();if(s.pose({x:n.x,q:n.q,N:n.N,origin:n.origin,heat:n.heat,scorch:a.soot(l)}),this.skinCost=performance.now()-c,l>this.seen&&this.spawn(l),a.lights(l,r.fires,r.power),n.p&&l>0){let u=Ze(l,0,.06);for(let h=0;h<this.s.bays&&h<40;h++)r.gas[h]=re(n.p[h]/4e6,0,1)*u}else r.gas.fill(0);return r.upload(),this.effects.flush(),l}spawn(t){let{run:e,skin:n,s,effects:r,before:a,story:o}=this,l=Math.max(.001,t-this.seen),c=e.x,u=e.q,h=this.seen<-8,d=M=>h||l>.5?[0,0,0]:(M>=(this.count??0)?-1:M)<0?null:[0,1,2].map(b=>re((c[M*3+b]-a[M*3+b])/l,-300,300)),p=n.opened,m=_n==="low"?70:160,_=Math.max(1,Math.ceil(p.length/m));for(let M=0;M<p.length;M+=_){let y=p[M],b=y>>2,S=y&3,x=u[y],w=u[b*4+(S+1)%4],R=u[b*4+(S+2)%4],E=s.bay[b],D=s.kind[b],C=[0,1,2].map(et=>(c[x*3+et]+c[w*3+et])/2),N=d(R)??d(x)??[0,0,0],I=n.nodes,z=x*16,V=[0,1,2].map(et=>s.normal[b*3+et]),G=o.mid[E],j=(s.centre[b*3+1]-G[1])*V[1]+(s.centre[b*3+2]-G[2])*V[2]<0?-1:1,X=[0,1,2].map(et=>(I[z+et*4]*V[0]+I[z+et*4+1]*V[1]+I[z+et*4+2]*V[2])*j),Q=Math.hypot(...X)||1,U=D===0||D===4,B=e.p?re(e.p[E]/4e6,0,1):this.def.name==="Reactor blast"?Math.exp(-t/2):0;U&&this.bayOpen[E]<14&&(B=Math.max(B,.42),this.bayOpen[E]++),U||(B*=.4),r.tear(C,N,X.map(et=>et/Q),t,B,this.def.name==="Reactor blast"?1:.45,this.def.name==="Reactor blast"?B:0)}p.length=0;let f=o.list();for(;this.shown<f.length&&f[this.shown].time<=t;){let M=f[this.shown++];r.blast(M.at,[0,0,0],Math.max(0,M.time),M.energy*(this.shown>1&&M.energy<15e12?.5:1)),Xe=Math.max(Xe,Math.cbrt(M.energy/6e13))}let g=e.sim?.hitAt??e.hitAt,v=e.sim?.firstHit??e.contact;if(this.def.hulls.length>1&&g&&t>=v){this.met||(this.met=!0,Xe=Math.max(Xe,.5));let M=r.r,y=26*Math.exp(-(t-v)/5)*Math.min(l,.1)*(_n==="low"?.5:1);for(let b=0;b<y*8;b++){let S=this.rub(M);S&&r.spark(S,[M.range(-70,70),M.range(-90,90),M.range(-90,90)],t,M.range(1,3.5),M.range(.3,.9),M.range(.6,1))}for(let b=0;b<y*.7;b++){let S=this.rub(M);S&&r.puff(S,[M.range(-22,22),M.range(-45,45),M.range(-45,45)],t,M.range(3,6),M.range(5,12),M.range(10,24),M.range(.12,.32),M()<.5?1:2)}}if(this.def.name==="Broken back"&&t>=0&&!this.struck){this.struck=!0,Xe=Math.max(Xe,.8);let M=r.r,y=this.def.source.map((x,w)=>w?x*1.04:x),b=al(this.def.source).map(x=>-x),S=(x,w,R)=>{let E=M.range(x,w);return b.map((D,C)=>D*E+M.range(-R,R))};for(let x=0;x<420;x++)r.spark(y.map(w=>w+M.range(-22,22)),S(30,330,150),0,M.range(1.4,5),M.range(.4,1.3),M.range(.7,1.2));for(let x=0;x<54;x++){let w=M()**.6;r.puff(y.map(R=>R+M.range(-14,14)),S(15,260*w,26+80*w),M()*.35,M.range(.8,3.4),M.range(4,11),M.range(12,46),M.range(.18,.55),x%3===0?0:x%3)}for(let x=0;x<46;x++)r.plate(y.map(w=>w+M.range(-34,34)),S(20,150,70),M()*.3,M.range(1.5,7),.25)}for(let M=0;M<e.N*3;M++)a[M]=c[M];this.count=e.N,this.seen=t}drift(){let{run:t,s:e}=this,n=t.x,s=[0,0,0],r=0;for(let a=0;a<e.N;a+=5){r++;for(let o=0;o<3;o++)s[o]+=n[a*3+o]}for(let a=0;a<3;a++)s[a]/=r;return this.home??=s,s.map((a,o)=>a-this.home[o])}frame(t,e="quarter"){let n=rp(e,this.def),[,,s,r]=this.rect,a=e+"|"+s+"x"+r;if(this.fitted===a)return;this.fitted=a;let o=Math.tan(t.fov*Math.PI/360),l=s/r,c=new q(Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),Math.cos(n.yaw)*Math.cos(n.pitch)),u=new q(0,1,0).cross(c).normalize(),h=c.clone().cross(u),d=n.target?new q(...n.target):this.centre.clone(),p=d.clone(),m=new q,_=e==="quarter"&&this.def.hulls.length>1?1.06:.9,f=.72,g=0;if(e!=="quarter")for(let y of this.points)g=Math.max(g,m.copy(y).sub(d).dot(c));let v=e!=="quarter"?g+460:0,M=Math.max(900,v);for(let y=0;y<14;y++){let b=9,S=-9,x=9,w=-9;for(let R of this.points){m.copy(R).sub(p);let E=Math.max(50,M-m.dot(c)),D=m.dot(u)/E/o/l,C=m.dot(h)/E/o;b=Math.min(b,D),S=Math.max(S,D),x=Math.min(x,C),w=Math.max(w,C)}p.addScaledVector(u,(b+S)/2*o*l*M).addScaledVector(h,(x+w)/2*o*M),M=Math.max(v,M*(1+(Math.max((S-b)/2/_,(w-x)/2/f)-1)*.8))}this.base={scale:M/n.dist,shift:p.sub(d)}}spread(){let{run:t,s:e}=this,n=t.x,s=this.drift(),r=0;for(let a=0;a<e.N;a+=5)for(let o=0;o<3;o++)r+=(n[a*3+o]-s[o]-this.home[o])**2;return r=Math.sqrt(r),this.wide??=r,r/this.wide}rub(t){let e=this.run.sim?.pairs;if(!e?.length)return this.run.hitAt?this.run.hitAt.map(r=>r+t.range(-40,40)):null;let n=e[Math.floor(t()*e.length/2)*2]*3,s=this.run.x;return[s[n],s[n+1],s[n+2]]}dispose(){this.model.dispose(),this.outline.dispose();for(let t of this.effects.layers)t.m.geometry.dispose(),t.m.material.dispose()}};function Eh(i=[]){_t.forEach(t=>i.includes(t)||t.dispose()),_t=[P.tech,...P.compare?[P.other]:[]].map(t=>i.find(e=>e.tech===t)??new uh(t)),Le&&(!_t[0]||_t[0].s!==Le.s||Le.plate>=_t[0].s.Q)&&mi(!1),$t.u.uWave.value=_t[0].wave,pi(),$t.lost||(Y("note").hidden=!0)}function bf(){P.t=ie??=P.t,hn=!0;let i=[P.tech,...P.compare?[P.other]:[]],t=JSON.stringify(Ah());Eh(_t.filter(e=>i.includes(e.tech)&&e.load===t)),Pe()}function kf(i=P.scene){let t=pe[i],e=Ff[i];return!!(t.movable&&t.source.some((n,s)=>Math.abs(n-e[s])>.05))}function zf(){return P.size!==50||P.strength!==50||P.ductility!==50||P.energy!==50||kf()}var dv=()=>Object.keys(Hr).find(i=>Hr[i].strength===P.strength&&Hr[i].ductility===P.ductility)??null;function Vf(i){let t=Hr[i];!t||[P.tech,...P.compare?[P.other]:[]].every(n=>n==="rigid")||P.strength===t.strength&&P.ductility===t.ductility||(clearTimeout(Yr),P.strength=t.strength,P.ductility=t.ductility,xn(),Hn(!0))}function Gf(){zf()&&(clearTimeout(Yr),P.size=P.strength=P.ductility=P.energy=50,pe[P.scene].source=[...Ff[P.scene]],xn(),Hn(!0))}function Ml(i=!1){let t=new URL(location.href),e=new URLSearchParams,n=pe[P.scene];if(P.scene!=="reactor"&&e.set("scene",P.scene),(P.tech!=="live"||P.compare)&&e.set("tech",P.tech),P.compare&&e.set("with",P.other),P.compare&&P.wipe&&e.set("wipe","1"),P.size!==50&&e.set("size",String(P.size)),P.strength!==50&&e.set("strength",String(P.strength)),P.ductility!==50&&e.set("ductility",String(P.ductility)),P.energy!==50&&e.set("energy",String(P.energy)),P.speed!==60&&e.set("speed",String(P.speed)),P.pace!=="cinematic"&&e.set("pace",P.pace),P.stress&&e.set("stress","1"),P.plates&&e.set("plates","1"),P.cutaway&&e.set("cut",P.cutDepth===Bs?P.cutAxis:`${P.cutAxis}-${P.cutDepth}`),P.loop&&e.set("loop","1"),P.orbitAuto&&e.set("orbit","1"),P.quality!=="auto"&&e.set("detail",P.quality),kf()&&e.set("at",n.source.map(r=>+r.toFixed(1)).join(",")),i){let r=re(ie??P.t,n.pace[0][0],n.end);e.set("t",String(+r.toFixed(3)))}let s=e.toString();return t.search=s?"?"+s:"",t.hash="",t.href}var dh=0,Hf=0,fh="",Xr=!1,wf=0,Af=0,Tf=0;function Sl(i){if(!(Ui||Xr||i===fh)){clearTimeout(dh),fh=i,Hf=performance.now();try{history.replaceState(null,"",i)}catch{}}}function Hn(i=!1){if(Ui||Xr)return;let t=Ml(!P.playing);if(t===fh)return;clearTimeout(dh);let e=i?0:Math.max(0,150-(performance.now()-Hf));e?dh=setTimeout(()=>Sl(Ml(!P.playing)),e):Sl(t)}function ph(){return Df.matches?"Link":"Copy link"}async function fv(){let i=Ml(!0);P.playing||Sl(i);let t=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(i),t=!0)}catch{}if(!t){let s=document.activeElement;try{let r=document.createElement("textarea");r.value=i,r.setAttribute("readonly",""),r.style.cssText="position:fixed;top:-9999px;opacity:0",document.body.append(r),r.select(),t=document.execCommand("copy"),r.remove()}catch{}s?.focus?.({preventScroll:!0})}t||Sl(i),clearTimeout(wf);let e=Y("share"),n=t?"Link copied":"Link updated in address bar";e.textContent=t?"Copied":"Use URL",e.setAttribute("aria-label",n),e.classList.add("copied"),Y("announced").textContent=n,wf=setTimeout(()=>{e.textContent=ph(),e.setAttribute("aria-label","Copy link"),e.classList.remove("copied"),Y("announced").textContent=""},1800)}function xn(i=null,t=1){clearTimeout(Yr);let e=pe[P.scene];if(Gs){_n=Gs,Gs=null;for(let n in Gn)delete Gn[n]}Xe=0,ti=t,typeof i!="number"?(ie=null,hn=!1,P.t=e.pace[0][0],P.playing=!0):(ie=i,hn=!0,P.t=i,P.playing=!1,Y("time").value=Math.round((i-e.pace[0][0])/(e.end-e.pace[0][0])*1e3)),Eh(),Pe()}function pv(){let i=pe[P.scene];Xe=0,ti=1,ie=null,hn=!1,!fe.held&&fe.angle==="quarter"&&(fe.idle=0),P.t=i.pace[0][0],P.playing=!0;for(let t of _t)t.reset();wl(P.t)}function Wf(i){return typeof i=="boolean"&&i!==P.loop&&(P.loop=i,Pe(!1),Hn(!0)),P.loop}var Yr=0;function mv(){clearTimeout(Yr),Yr=setTimeout(()=>xn(),180)}var qf=()=>_t.length>1&&P.wipe;function Ch(i=!1){let t=innerWidth,e=innerHeight,n=$t.dpr,s=document.body.classList.contains("plain"),r=sn.matches||s?0:296,a=!i&&sn.matches&&!s&&document.body.classList.contains("open"),o=document.querySelector("footer").offsetHeight,l=a&&e>t?Y("panel").offsetHeight:0,c=s?0:o+l,u=Math.min(un.width,Math.max(1,Math.round((t-r)*n))),h=Math.round(c*n),d=Math.max(1,un.height-h),p=qf(),m=!p&&_t.length>1&&sn.matches&&e>t,_,f;if(_t.length<2)_=[[0,h,u,d]],f=_;else if(p){let g=re(Math.round(u*P.cut/100),0,u);_=[[0,h,u,d],[0,h,u,d]],f=[[0,h,g,d],[g,h,u-g,d]]}else m?(_=[[0,h+(d>>1),u,d-(d>>1)],[0,h,u,d>>1]],f=_):(_=[[0,h,u>>1,d],[u>>1,h,u-(u>>1),d]],f=_);return{x:0,y:h,W:u,H:d,wipe:p,stacked:m,rects:_,scissors:f,open:a,foot:o}}function Xf(){let i=document.querySelector("header").getBoundingClientRect();i.height>0&&document.documentElement.style.setProperty("--split-top",Math.max(16,Math.round(i.bottom+10))+"px")}function Yf(){let i=P.compare&&P.wipe,t=P.cut,e=Math.round(t);Y("split").classList.toggle("wipe",i),Y("split").style.setProperty("--cut",t+"%");let n=Y("curtain");n.hidden=!i,n.setAttribute("aria-valuenow",String(e)),n.setAttribute("aria-valuetext",e+"%"),Y("nameA").classList.toggle("dim",i&&t<=1),Y("nameB").classList.toggle("dim",i&&t>=99)}function ts(i){let t=re(Math.round(i*10)/10,0,100);if(t===P.cut)return;P.cut=t,Yf();let e=Ch(!1);_t.forEach((n,s)=>n.scissor=e.scissors[s]),Cn()}function $f(i){let t=i==="curtain";t!==P.wipe&&(P.wipe=t,pi(),Pe())}function Zf(){!P.compare||_t.length!==2||([P.tech,P.other]=[P.other,P.tech],_t=[_t[1],_t[0]],pi(),Pe(!1),Hn(!0),pp(),Y("announced").textContent=`Technique A is now ${fn[P.tech].name}. Technique B is now ${fn[P.other].name}.`)}function pi(){let i=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,_n==="low"?1.6:_n==="medium"?1.5:2);i*t*n*n>34e5&&(n=Math.sqrt(34e5/(i*t))),n*=vh,Ui&&dn.has("dpr")&&(n=+dn.get("dpr")),($t.w!==i||$t.h!==t||$t.dpr!==n)&&$t.size(i,t,n);let s=Ch(!1);s.open&&t>480?document.documentElement.style.setProperty("--note-y",Math.round((t-s.foot-Y("panel").offsetHeight)/2)+"px"):document.documentElement.style.removeProperty("--note-y"),_t.forEach((r,a)=>{r.rect=s.rects[a],r.scissor=s.scissors[a]}),Xf(),Al(),Cn()}function gv(){let i=P.t*rn()/1200,t=Math.abs(i)<5e-4?0:i;return`deform-${P.scene}-${P.tech}${_t.length>1?"-vs-"+P.other:""}-${t<0?"m":""}${Math.abs(t).toFixed(ti)}s.png`}var Jf=()=>_t.length>0&&!$t?.lost&&!Ws()&&_t.every(i=>i.seen>=-8&&Math.abs(i.run.t-P.t)<.001);function Kf(){let i=Y("savePng"),t=Jf();t?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=t?P.compare?P.wipe?"Save curtain comparison as PNG":"Save side-by-side comparison as PNG":"Save current view as PNG":"Waiting for all views to reach the same moment"}var Qf=()=>_t.length>0&&!Ws();function xv(){let i=Y("exportCsv"),t=Qf();t?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=t?_t.length>1?"Export A/B damage curves as CSV":"Export damage curve as CSV":"Waiting for bake to finish"}function _v(){return`deform-${P.scene}-${P.tech}${_t.length>1?"-vs-"+P.other:""}.csv`}function jf(){return ff(_t.map(i=>({tech:i.tech,hasSim:!!i.run.sim,series:i.run.damageSeries(),at:t=>i.run.damageAt(t)})),rn()/1200)}function tp(){if(!Qf())return;let i=jf(),t=_v(),e=new Blob([i],{type:"text/csv;charset=utf-8"}),n=URL.createObjectURL(e),s=document.createElement("a");s.href=n,s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4),clearTimeout(Tf);let r=Y("exportCsv");r.textContent="Saved",r.setAttribute("aria-label","CSV saved"),r.classList.add("saved"),Y("announced").textContent="CSV saved",Tf=setTimeout(()=>{r.textContent="Export CSV",r.setAttribute("aria-label","Export CSV"),r.classList.remove("saved"),Y("announced").textContent=""},1800)}function ep(){let i=_t[0],t=i.run,e=fe.target,n=i.drift();i.frame($t.camera,fe.preset);let s=fe.raw?n:[i.base.shift.x+n[0],i.base.shift.y+n[1],i.base.shift.z+n[2]],r=300;for(let a=0;a<t.N;a+=7){let o=Math.hypot(t.x[a*3]-e.x-s[0],t.x[a*3+1]-e.y-s[1],t.x[a*3+2]-e.z-s[2]);o>r&&(r=o)}return Math.min(r+40,1500)}function Rh(){return P.cutaway?P.cutAxis==="slice"?[1,0,0,fi(560,-560,P.cutDepth/100)]:[0,0,1,fi(130,-120,P.cutDepth/100)]:[0,0,0,0]}function np(){let[i,t,e,n]=Rh();$t.u.uCut.value.set(i,t,e,n)}function mh(i=0){let t=fe.target,e=ep();$t.u.uStressView.value=P.stress?1:0,$t.u.uPlateGrid.value=P.plates?1:0,np(),$t.u.uDetail.value=re(rn()/1200,.35,5),$t.u.uStreak.value=.05,Tl(i,i===0);for(let n of _t){$t.u.uTime.value=n.run.t,El(P.t,n),lp(n);let[,,s,r]=n.scissor??n.rect;s>0&&r>0&&$t.render(n,{focus:t.clone().add(new q(...n.off)),radius:e,exposure:ns})}}function ip(){if(!Jf())return;let i=Ch(!0),t=_t.map(h=>h.rect),e=_t.map(h=>h.scissor),n=t.some((h,d)=>h.some((p,m)=>p!==i.rects[d][m]))||e.some((h,d)=>!h||h.some((p,m)=>p!==i.scissors[d][m]));n&&_t.forEach((h,d)=>{h.rect=i.rects[d],h.scissor=i.scissors[d]}),mh();let s=Math.max(0,un.height-(i.y+i.H)),r=Math.min(i.W,un.width-i.x),a=Math.min(i.H,un.height-s),o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d");if(l.drawImage(un,i.x,s,r,a,0,0,r,a),n&&($t.clear(),_t.forEach((h,d)=>{h.rect=t[d],h.scissor=e[d]}),mh()),_t.length>1){let h=$t.dpr,d=Math.max(1,Math.round(h)),p=fn[_t[0].tech].name,m=fn[_t[1].tech].name;l.save();let _=()=>{l.font=`600 ${Math.round(14*h)}px "Inter",system-ui,-apple-system,"Segoe UI",sans-serif`,l.fillStyle="#e9e6df",l.shadowColor="#000",l.shadowBlur=8*h,l.shadowOffsetY=1*h};if(i.wipe){let f=i.scissors[0][2];f>0&&f<r&&(l.fillStyle="rgba(255,255,255,0.45)",l.fillRect(f-Math.floor(d/2),0,d,a)),_(),l.textBaseline="top",f>0&&(l.textAlign="left",l.fillText(p,16*h,16*h)),f<r&&(l.textAlign="right",l.fillText(m,r-16*h,16*h))}else if(i.stacked){let f=a-i.rects[1][3];l.fillStyle="rgba(255,255,255,0.25)",l.fillRect(0,f-Math.floor(d/2),r,d),_(),l.textAlign="left",l.textBaseline="bottom",l.fillText(p,16*h,f-10*h),l.textBaseline="top",l.fillText(m,16*h,f+10*h)}else{let f=i.rects[1][0];l.fillStyle="rgba(255,255,255,0.25)",l.fillRect(f-Math.floor(d/2),0,d,a),_(),l.textBaseline="bottom",l.textAlign="right",l.fillText(p,f-14*h,a-16*h),l.textAlign="left",l.fillText(m,f+14*h,a-16*h)}l.restore()}let c=gv(),u=h=>{let d=document.createElement("a");d.href=h,d.download=c,document.body.append(d),d.click(),d.remove(),h.startsWith("blob:")&&setTimeout(()=>URL.revokeObjectURL(h),3e4),clearTimeout(Af);let p=Y("savePng");p.textContent="Saved",p.setAttribute("aria-label","PNG saved"),p.classList.add("saved"),Y("announced").textContent="PNG saved",Af=setTimeout(()=>{p.textContent="Save PNG",p.setAttribute("aria-label","Save PNG"),p.classList.remove("saved"),Y("announced").textContent=""},1800)};o.toBlob?o.toBlob(h=>u(h?URL.createObjectURL(h):o.toDataURL("image/png")),"image/png"):u(o.toDataURL("image/png"))}function vv(i){let t=1200/rn();return P.pace==="real"?t:t*sp(i)}function sp(i){let t=pe[P.scene].pace,e=1;for(;e<t.length-1&&i>t[e][0];)e++;let[n,s]=[t[e-1],t[e]];return fi(n[1],s[1],Ze(i,n[0],s[0]))}var yv=["quarter","side","top","bow"];function rp(i,t){return i==="side"?{yaw:0,pitch:0,dist:t.camera.dist,target:null}:i==="top"?{yaw:0,pitch:1.48,dist:t.camera.dist,target:null}:i==="bow"?t.hulls.length>1?{yaw:1.12,pitch:.48,dist:t.camera.dist,target:null}:{yaw:Math.PI/2,pitch:.16,dist:t.camera.dist,target:null}:t.camera}function ap(){document.querySelectorAll("#angles button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.angle===fe?.angle)))}function Ph(){fe?.angle&&(fe.angle=null,ap())}function is(i){return typeof i=="boolean"&&i!==P.orbitAuto&&(P.orbitAuto=Y("orbit").checked=i,i&&(fe.turnFrom=fe.turnScale,fe.turnTime=0,Ph(),Cn()),Hn(!0)),P.orbitAuto}function Ih(i="quarter"){fe&&is(!1);let t=yv.includes(i)?i:"quarter",e=pe[P.scene],n=rp(t,e),s=n.target?new q(...n.target):_t[0]?.centre.clone()??new q(...e.camera.target);fe=Object.assign(r=>is(r),{yaw:n.yaw,pitch:n.pitch,dist:n.dist,target:s,held:!1,push:0,idle:0,turnTime:0,turnFrom:1,turnScale:1,manualFraming:!1,preset:t,angle:P.orbitAuto?null:t}),ap(),Cn()}function bl(){Ih("quarter")}function kr(i=!1){document.body.classList.contains("open")&&(document.body.classList.remove("open"),Y("more").setAttribute("aria-expanded","false"),i&&sn.matches&&!document.body.classList.contains("plain")?Y("more").focus({preventScroll:!0}):sn.matches&&Y("panel").contains(document.activeElement)&&document.activeElement.blur(),pi())}var gi=new Map,Je=null,$r=!1,En=0;un.addEventListener("pointerdown",i=>{is(!1);let t=sn.matches&&document.body.classList.contains("open");t&&kr(),un.setPointerCapture(i.pointerId),gi.set(i.pointerId,[i.clientX,i.clientY,i.button]),fe.held=!0,gi.size>1?($r=!0,Je=null,clearTimeout(En),En=0):i.button===0&&!t&&!document.body.classList.contains("plain")?($r=!1,Je={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}):Je=null});un.addEventListener("pointercancel",i=>{gi.delete(i.pointerId),Je&&i.pointerId===Je.id&&(Je=null),gi.size||($r=!1)});un.addEventListener("pointermove",i=>{let t=gi.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(!(!e&&!n)){if(Je&&i.pointerId===Je.id&&Math.hypot(i.clientX-Je.x,i.clientY-Je.y)>6&&(Je.moved=!0,clearTimeout(En),En=0),gi.size===2){let[s]=[...gi].filter(([o])=>o!==i.pointerId).map(([,o])=>o),r=Math.hypot(t[0]-s[0],t[1]-s[1]),a=Math.hypot(i.clientX-s[0],i.clientY-s[1]);fe.dist=re(fe.dist*r/Math.max(a,1),130,9e3),Ef(e/2,n/2)}else t[2]===2||i.shiftKey?Ef(e,n):(fe.yaw-=e*.005,fe.pitch=re(fe.pitch+n*.005,-1.5,1.5));t[0]=i.clientX,t[1]=i.clientY,Ph(),Cn()}});function Ef(i,t){fe.manualFraming=!0;let e=fe.dist/innerHeight*.7;fe.target.addScaledVector($t.u.uRight.value,-i*e).addScaledVector($t.u.uUp.value,t*e)}function op(i){i.preventDefault(),is(!1),fe.held=!0,fe.manualFraming=!0,fe.dist=re(fe.dist*Math.exp(i.deltaY*.001),130,9e3),Ph(),Cn()}un.addEventListener("contextmenu",i=>i.preventDefault());un.addEventListener("wheel",op,{passive:!1});var ih=0,sh=[0,0];un.addEventListener("pointerup",i=>{gi.delete(i.pointerId);let t=Je&&i.pointerId===Je.id&&!Je.moved&&!$r;if(Je&&i.pointerId===Je.id&&(Je=null),gi.size||($r=!1),!t)return;let e=performance.now(),n=Math.hypot(i.clientX-sh[0],i.clientY-sh[1])<24;if(e-ih<360&&n)clearTimeout(En),En=0,ih=0,pe[P.scene].movable?bv(i.clientX,i.clientY):xh(i.clientX,i.clientY);else if(ih=e,sh=[i.clientX,i.clientY],pe[P.scene].movable){clearTimeout(En);let s=cp(i.clientX,i.clientY);En=setTimeout(()=>{En=0,hp(s)},250)}else xh(i.clientX,i.clientY)});var Le=null,Zr="";function gh(){if(!Le||!_t.length)return null;let i=_t.find(t=>t.tech===Le.tech);return i||(i=_t[0],Le.tech=i.tech),i}function Mv(){return!Le||document.body.classList.contains("plain")||!_t[0]||_t[0].s!==Le.s||Le.plate>=_t[0].s.Q?-1:Le.plate}function lp(i){let t=Mv();$t.u.uPick.value=t,t>=0&&i.seen>=-8?i.outline.update(i,t,$t.camera.position,P.stress):i.outline.hide()}function mi(i=!0){if(clearTimeout(En),En=0,!!Le){Le=null,Zr="",Y("inspector").hidden=!0,Y("inspector").classList.remove("top");for(let t of _t)t.outline.hide();i&&Cn()}}function Sv(i,t=null){if(clearTimeout(En),En=0,i===null||i===!1)return mi(!0),null;let e=(t&&_t.find(n=>n.tech===t))??_t[0];return!e||!Number.isInteger(i)||i<0||i>=e.s.Q?null:(Le={plate:i,tech:e.tech,s:e.s},Zr="",Al(!0),Cn(),Fr(e,i,rn()))}function Al(i=!1){if(!Le){Y("inspector").hidden=!0;return}let t=gh();if(!t||t.s!==Le.s||Le.plate>=t.s.Q){mi(!1);return}let e=Fr(t,Le.plate,rn()),n=Math.abs(e.strain)*100,s=n<.05?"0.0%":(e.strain>0?"+":"\u2212")+(n<99.95?n.toFixed(1):Math.round(n))+"%",r=n<.05?"":e.strain>0?"insPull":"insPress",a=e.hasSim?(e.tearLimit*100).toFixed(1)+"%":"\u2013",o=Math.round(e.heat*100),l=o+"%",c=Math.round(e.distance).toLocaleString("en")+" m",u=e.hasSim&&e.tornSeams>0?` \xB7 ${e.tornSeams}/${e.joinedSeams} seams torn`:"",h=e.zone+u,d=_t.indexOf(t),p=_t.length>1,m=fn[t.tech].short,_=p&&!P.wipe&&sn.matches&&innerHeight>innerWidth&&d===1,f=e.hasSim?Math.round(e.tearRatio*100):0,g=e.statusKey==="torn"||e.statusKey==="detached"?"torn":e.tearRatio>=.5?"warn":"",v=`${e.id}|${e.status}|${h}|${s}|${a}|${l}|${c}|${e.distLabel}|${f}|${g}|${p?d+":"+m:"-"}|${_?1:0}|${e.note??""}`;if(!i&&v===Zr)return;Zr=v;let M=Y("insTechWrap"),y=Y("insSw");M.hidden=!p,p&&(y.className=d?"sw b":"sw a",Y("insTech").textContent=m),Y("insId").textContent=`Plate #${e.id}`;let b=Y("insStatus");b.textContent=e.status,b.dataset.status=e.statusKey,Y("insZoneText").textContent=h,Y("insMeter").hidden=!e.hasSim;let S=Y("insBar");S.style.width=f+"%",S.className=g;let x=Y("insStrain");x.textContent=s,x.className=r;let w=Y("insLimit");w.textContent=a,w.className=e.hasSim?"":"na";let R=Y("insHeat");R.textContent=l,R.className=o>=10?"insHot":"",Y("insDistLabel").textContent=e.distLabel,Y("insDist").textContent=c;let E=Y("insNote");E.hidden=!e.note,e.note&&(E.textContent=e.note),Y("inspector").classList.toggle("top",_),Y("inspector").hidden=!1}function cp(i,t){if(Ws()||document.body.classList.contains("plain"))return{skip:!0};let e=i*$t.dpr,n=(innerHeight-t)*$t.dpr,s=_t.find(c=>{let u=c.scissor??c.rect;return e>=u[0]&&e<u[0]+u[2]&&n>=u[1]&&n<u[1]+u[3]});if(!s||s.seen<-8)return{skip:!0};Tl(0,!0),El(P.t,s);let r=$t.camera;r.aspect=s.rect[2]/s.rect[3],r.updateProjectionMatrix(),r.updateMatrixWorld();let a=(e-s.rect[0])/s.rect[2]*2-1,o=(n-s.rect[1])/s.rect[3]*2-1;return{hit:_f(s,r,a,o,Rh()),tech:s.tech,s:s.s}}function hp(i){if(!i||i.skip||document.body.classList.contains("plain")||Ws())return null;if(i.hit===null)return mi(!0),null;let t=_t.find(n=>n.tech===i.tech&&n.s===i.s)??(_t[0]?.s===i.s?_t[0]:null);if(!t||i.hit>=t.s.Q)return null;Le={plate:i.hit,tech:t.tech,s:t.s},Zr="",Al(!0),Cn();let e=Fr(t,i.hit,rn());return Y("announced").textContent=`Plate #${e.id}, ${e.zone}, ${e.status}`,i.hit}function xh(i,t){return hp(cp(i,t))}function bv(i,t){let e=pe[P.scene];if(!e.movable)return;let n=i*$t.dpr,s=(innerHeight-t)*$t.dpr,r=_t.find(y=>{let b=y.scissor??y.rect;return n>=b[0]&&n<b[0]+b[2]&&s>=b[1]&&s<b[1]+b[3]});if(!r)return;Tl(0,!0),El(0,r);let a=$t.camera,o=new q;a.aspect=r.rect[2]/r.rect[3],a.updateProjectionMatrix(),a.updateMatrixWorld();let l=(n-r.rect[0])/r.rect[2]*2-1,c=(s-r.rect[1])/r.rect[3]*2-1,u=null,h=.004,d=r.run.x,p=r.run.q,[m,_,f,g]=Rh(),v=P.cutaway;for(let y=0;y<r.s.Q;y++)if(r.s.kind[y]===0){if(v&&r.s.centre[y*3]*m+r.s.centre[y*3+1]*_+r.s.centre[y*3+2]*f>g)continue;o.set(0,0,0);for(let w=0;w<4;w++){let R=p[y*4+w]*3;o.x+=d[R]/4,o.y+=d[R+1]/4,o.z+=d[R+2]/4}let b=o.distanceTo(a.position);o.project(a);let S=(o.x-l)**2*a.aspect**2+(o.y-c)**2,x=S+b*1e-6;S<.004&&x<h&&(h=x,u=y)}if(u===null)return;mi(!1);let M=[0,1,2].map(y=>r.s.centre[u*3+y]);e.source=e.short==="Blast"?[M[0],M[1]*.3,M[2]*.3]:M,xn()}var _h=[0,0];function Tl(i,t=!1){t||vf(fe,P,i),!t&&i>0&&(Xe*=Math.exp(-i*1.6),Xe<.005&&(Xe=0));let e=!t&&P.pace==="cinematic"&&!Hs?Xe*Xe*7:0,n=performance.now()*.001;_h=[Math.sin(n*31)*e,Math.sin(n*37+1)*e]}function El(i,t){let e=qf()?_t[0]:t,n=e.drift(),s=fe.raw,r=fe,a=$t.camera,o=r.idle*.021,l=1-.08*Ze(r.idle,0,16);e.frame(a,r.preset),e!==t&&t.frame(a,r.preset);let c=r.held?r.apart??1:r.apart=re(Math.max(..._t.map(_=>_.spread())),1,1.5),u=r.yaw+o,h=r.pitch,d=s?r.dist:r.dist*l*e.base.scale*c;if(a.position.set(Math.sin(u)*Math.cos(h),Math.sin(h),Math.cos(u)*Math.cos(h)),r.turnTime&&!s&&!r.manualFraming&&(!r.held||P.orbitAuto)){let _=yf(e.points,r.target.clone().add(e.base.shift),a.position,a.fov,e.rect[2]/e.rect[3]);r.turnScale=fi(r.turnFrom,Math.max(1,_/d),Ze(r.turnTime,0,.6))}a.position.multiplyScalar(s?d:d*r.turnScale).add(r.target);let p=r.target.clone(),m=s?n:[e.base.shift.x+n[0],e.base.shift.y+n[1],e.base.shift.z+n[2]];t.off=m;for(let _ of[a.position,p])_.x+=m[0],_.y+=m[1],_.z+=m[2];p.x+=_h[0],p.y+=_h[1],a.lookAt(p)}var pl=0,ml=0,ks=0,gl=0,dl=0,vh=1,Gs=null,ie=null,hn=!1,zr=1,xl=!0,ss=0,yh=!1,Ws=()=>_t.some(i=>i.run.bake&&i.run.ready<1),wv=()=>Xe>0&&P.pace==="cinematic"&&!Hs,Cf=()=>P.playing||ie!==null||Ws()||wv()||Math.abs(zr-ns)>=.001;function Cn(){xl=!0,!yh&&!ss&&!Ui&&!document.hidden&&!$t?.lost&&_t.length&&(ss=requestAnimationFrame(up))}function Wr(){ss&&(cancelAnimationFrame(ss),ss=0),pl=0,ml=0,ks=0,Y("fps").textContent="\u2013"}function up(i){if(ss=0,document.hidden||$t.lost){Wr();return}let t=!xl&&!Cf();if(t&&!P.orbitAuto){Wr();return}xl=!1,yh=!0;try{let e=pl?Math.min(.1,(i-pl)/1e3):.016;pl=i,ks||(ks=i),t?mh(e):bh(e),_t.length===1&&!P.compare&&e<.1&&wh(_t[0].tech,{fps:1/e}),ml++,i-ks>500&&(gl=ml*1e3/(i-ks),ml=0,ks=i,_l())}finally{yh=!1}!document.hidden&&!$t.lost&&(xl||P.orbitAuto||Cf())?ss||=requestAnimationFrame(up):Wr()}function Av(){return _t.find(i=>i.tech==="live")??_t.find(i=>i.run.sim&&(i.run.ready??1)>=1)??null}function Cl(){let i=Av(),t=i?.run.sim?.events.find(n=>n.type==="tear");if(!t)return null;let e=pe[P.scene];return re(Math.ceil((t.time+1e-6)*1e3)/1e3,e.pace[0][0],e.end)}var Rf="",zs=!1;function Mh(){let i=pe[P.scene],t=Cl(),e=Y("firstTear"),n=Y("tearMark"),s=t!==null&&!P.playing&&Math.abs((ie??P.t)-t)<.001,r=t!==null&&(!zs||!e.hidden),a=rn()/1200,o=t===null?"":`${t}|${a}|${s?1:0}|${r?1:0}|${lh.matches?1:0}|${P.scene}`;if(o===Rf)return;if(Rf=o,t===null){e.hidden=n.hidden=!0,e.removeAttribute("aria-current");return}let l=re((t-i.pace[0][0])/(i.end-i.pace[0][0]),0,1),c=(t*a).toFixed(1)+" s";if(n.style.setProperty("--at",l.toFixed(4)),n.hidden=!1,!r)return;e.hidden=!1,s?e.setAttribute("aria-current","time"):e.removeAttribute("aria-current"),e.setAttribute("aria-label",`Jump to first tear at ${c}`),e.title=`First tear at ${c} (T)`;let u=document.createElement("span");u.className="at",u.textContent=c,e.replaceChildren(document.createTextNode((lh.matches?"Tear":"First tear")+" "),u)}var Vr=.1,Gr=.02,ti=1,Ae="tears",dp=!0,Pf="",If=i=>{let t=i*rn()/1200;return(t>=1?t.toFixed(1):t>=.095?+t.toFixed(2):+t.toFixed(3))+" s"};function Tv(){return dp?_t.some(i=>i.run.sim)?"tears":_t.some(i=>i.tech==="bent")?"strain":"spread":Ae}function fp(i,t=!0){["tears","strain","spread"].includes(i)&&(t&&(dp=!1),Ae=i,document.querySelectorAll("#damageMetric button").forEach(e=>e.setAttribute("aria-checked",String(e.dataset.metric===Ae))),qr(ie??P.t,!0))}function rh(i,t){if(i<=t)return t;let e=i*1.06,n=10**Math.floor(Math.log10(e)),s=e/n;for(let r of[1,1.5,2,2.5,3,4,5,6,8,10])if(s<=r)return r*n;return 10*n}var Lf=i=>{let t=i*100;return t<.05?"0%":t<9.95?t.toFixed(1)+"%":Math.round(t)+"%"},ah=(i,t)=>t==="tears"?i>=1e3?(i/1e3).toFixed(i%1e3===0?0:1)+"k":String(Math.round(i)):t==="strain"?Math.round(i)+"%":(i>=10?i.toFixed(0):i.toFixed(1))+"\xD7",oh=(i,t)=>{let e=i*t,n=Math.abs(e);return(e<-.05?"\u2212":"")+(n>=10?Math.round(n):n<.05?"0":n.toFixed(1))+" s"};function qr(i,t=!1){if(!_t.length)return;let e=Tv();if(e!==Ae&&(Ae=e,document.querySelectorAll("#damageMetric button").forEach(H=>H.setAttribute("aria-checked",String(H.dataset.metric===Ae)))),!Y("damageDetails")?.open||sn.matches&&!document.body.classList.contains("open"))return;let n=pe[P.scene],s=n.pace[0][0],r=n.end,a=r-s||1,o=rn()/1200,l=Cl(),c=_t.map(H=>{let K=ie!==null?H.run.t:i;return{v:H,vt:K,cur:H.run.damageAt(K),series:H.run.damageSeries()}}),u=`${P.scene}|${Ae}|${o.toFixed(4)}|${i.toFixed(3)}|${l??""}|`+c.map(({v:H,vt:K,cur:dt,series:ut})=>{let lt=ut[ut.length-1];return`${H.tech}:${K.toFixed(3)}:${dt.tears}:${ut.length}:${lt?lt.t.toFixed(3):0}:${lt?lt.tears:0}`}).join("|");if(!t&&u===Pf)return;Pf=u,document.querySelectorAll("#damageStats thead th[data-col]").forEach(H=>H.classList.toggle("on",H.dataset.col===Ae));let h=Y("damageStats").tBodies[0];for(;h.rows.length>c.length;)h.deleteRow(h.rows.length-1);c.forEach(({v:H,cur:K},dt)=>{let ut=h.rows[dt];if(!ut){ut=h.insertRow();let ft=document.createElement("th");ft.scope="row";let Tt=document.createElement("i");Tt.className=dt?"sw b":"sw a",ft.append(Tt,document.createTextNode("")),ut.append(ft,document.createElement("td"),document.createElement("td"),document.createElement("td"))}ut.cells[0].lastChild.nodeValue=fn[H.tech].short;let lt=!!H.run.sim;ut.cells[1].textContent=lt?K.tears.toLocaleString("en"):"\u2013",ut.cells[1].className=(Ae==="tears"?"on ":"")+(lt?"":"na"),ut.cells[1].title=lt?"":"Pre-cut sections do not tear new plates",ut.cells[2].textContent=Lf(K.strain),ut.cells[2].className=Ae==="strain"?"on":"",ut.cells[3].textContent=K.spread.toFixed(2)+"\xD7",ut.cells[3].className=Ae==="spread"?"on":""});let d=H=>Ae==="tears"?H.tears:Ae==="strain"?H.strain*100:H.spread,p=Ae==="spread"?1:0,m=p,_=p;for(let{cur:H,series:K}of c){let dt=d(H);dt<m&&(m=dt),dt>_&&(_=dt);for(let ut=0;ut<K.length;ut++){let lt=d(K[ut]);lt<m&&(m=lt),lt>_&&(_=lt)}}let f=0,g=10;Ae==="tears"?(f=0,g=rh(_,10)):Ae==="strain"?(f=0,g=rh(_,20)):(f=m<.98?Math.max(0,Math.floor(m*5)/5):.8,g=Math.max(1.2,rh(_,1.5)));let v=34,M=216,y=7,b=77,S=70,x=H=>v+re((H-s)/a,0,1)*M,w=H=>b-re((H-f)/(g-f||1),0,1)*S,R=H=>H.toFixed(1),E=(H,K)=>H.toggleAttribute("hidden",!K);Y("dmgYMax").textContent=ah(g,Ae),Y("dmgYMid").textContent=ah((f+g)/2,Ae),Y("dmgYMin").textContent=ah(f,Ae),Y("dmgX0").textContent=oh(s,o),Y("dmgX1").textContent=oh((s+r)/2,o),Y("dmgX2").textContent=oh(r,o);let D=Y("dmgRef");if(Ae==="spread"){let H=R(w(1));D.setAttribute("y1",H),D.setAttribute("y2",H),E(D,!0)}else E(D,!1);let C=Y("dmgZero");if(s<0){let H=R(x(0));C.setAttribute("x1",H),C.setAttribute("x2",H),E(C,!0)}else E(C,!1);let N=Y("dmgTear"),I=Y("dmgTearTip");if(l!==null){let H=x(l),K=R(H);N.setAttribute("x1",K),N.setAttribute("x2",K),E(N,!0),I.setAttribute("points",`${R(H)},7 ${R(H+3)},10 ${R(H)},13 ${R(H-3)},10`),E(I,!0)}else E(N,!1),E(I,!1);let z=({v:H,vt:K,series:dt})=>{let ut=[[s,p]],lt=dt[dt.length-1],ft=dt.length>1?lt.t:Math.max(s,Math.min(0,K));if(s<0&&ft>=0?ut.push([0,p]):ft<0&&ut.push([ft,p]),dt.length>1){let Bt=Math.max(1,Math.ceil(dt.length/96));for(let zt=0;zt<dt.length;zt+=Bt){let Et=dt[zt];zt===0&&Et.t===0&&ut[ut.length-1][0]===0||ut.push([Et.t,d(Et)])}ut[ut.length-1][0]<lt.t&&ut.push([lt.t,d(lt)])}let Tt="",ct=v,It=b;for(let Bt=0;Bt<ut.length;Bt++)ct=x(ut[Bt][0]),It=w(ut[Bt][1]),Tt+=(Bt?"L":"M")+R(ct)+","+R(It);return{d:Tt,lx:ct,ly:It,flat:Ae==="tears"&&!H.run.sim}},V=z(c[0]),G=Y("dmgLineA"),j=Y("dmgAreaA"),X=Y("dmgDotA");G.setAttribute("d",V.d),G.classList.toggle("flat",V.flat),Ae==="spread"||V.flat?E(j,!1):(j.setAttribute("d",`${V.d}L${R(V.lx)},${b}L${v},${b}Z`),E(j,!0)),X.setAttribute("cx",R(x(c[0].vt))),X.setAttribute("cy",R(w(d(c[0].cur))));let Q=Y("dmgLineB"),U=Y("dmgDotB");if(c.length>1){let H=z(c[1]);Q.setAttribute("d",H.d),Q.classList.toggle("flat",H.flat),E(Q,!0),U.setAttribute("cx",R(x(c[1].vt))),U.setAttribute("cy",R(w(d(c[1].cur)))),E(U,!0)}else E(Q,!1),E(U,!1);let B=x(i),et=R(B);Y("dmgHead").setAttribute("x1",et),Y("dmgHead").setAttribute("x2",et),Y("dmgHeadTip").setAttribute("points",`${R(B-3)},3 ${R(B+3)},3 ${et},7`);let W=Y("damageChart"),rt=Math.round(re((i-s)/a,0,1)*1e3);W.setAttribute("aria-valuenow",String(rt));let it=c.map(({v:H,cur:K})=>`${fn[H.tech].short} ${Ae==="tears"?H.run.sim?K.tears+" tears":"no plate tears":Ae==="strain"?Lf(K.strain)+" peak strain":K.spread.toFixed(2)+"x spread"}`).join(", ");W.setAttribute("aria-valuetext",`${Y("clock").textContent}, ${it}`)}function es(i,t=!1,e=!0){let n=pe[P.scene],s=n.pace[0][0],r=n.end,a=ie??P.t,o=re(Math.round((a+i)*1e3)/1e3,s,r),l=Math.abs(i*rn()/1200);(t||l<.095)&&(ti=Math.max(ti,l<.0095?3:2)),P.playing=!1,hn=!1;for(let c of _t)c.joins=!1;(Math.abs(o-P.t)>1e-6||ie!==null)&&(ie=o,Y("time").value=Math.round((o-s)/(r-s)*1e3)),Pe(),Hn(e)}function Sh(){let i=Cl();if(i===null)return;let t=pe[P.scene];ti=1,P.playing=!1,hn=!1,ie=i;for(let e of _t)e.joins=!1;Y("time").value=Math.round((i-t.pace[0][0])/(t.end-t.pace[0][0])*1e3),Y("note").hidden=!0,Pe(),Hn(!0)}function wl(i){let t=pe[P.scene];ie===null&&(Y("time").value=Math.round((i-t.pace[0][0])/(t.end-t.pace[0][0])*1e3));let e=i*rn()/1200,n=Math.abs(e).toFixed(ti);Y("clock").textContent=(e<0&&+n>0?"\u2212":"")+n+" s";let s=ie??i,r=!P.playing&&s<=t.pace[0][0]+1e-6,a=!P.playing&&s>=t.end-1e-6;r?Y("stepBack").setAttribute("aria-disabled","true"):Y("stepBack").removeAttribute("aria-disabled"),a?Y("stepFwd").setAttribute("aria-disabled","true"):Y("stepFwd").removeAttribute("aria-disabled"),Mh(),qr(s),Al(),Kf(),xv()}function bh(i){let t=pe[P.scene];for(let c of _t)if(c.run.bake&&c.run.ready<1){let u=c.run.bake(Ui?1e9:24);if(Th(`Baking ${Math.round(c.run.ready*100)} %`),!u){if(hn)continue;wl(P.t);return}Y("note").hidden=!0}let e=P.playing?i*vv(P.t)*Bf():0,n=Math.min(t.end,P.t+e),s=Ui?1/0:14;if(ie!==null&&!hn&&(n=ie,s=48),hn){let c=performance.now(),u=()=>_t.filter(h=>h.joins&&h.run.t<ie&&(h.run.ready??1)>=1);n=ie,Xe=0;for(let h of _t)h.seen<-8?(h.joins=!0,h.to(t.pace[0][0])):(h.run.t>ie||!h.joins&&h.run.t<ie)&&h.to(ie,48);for(let h=u();h.length&&(Ui||performance.now()-c<30);h=u())for(let d of h)d.to(Math.min(ie,d.run.t+sp(d.run.t)/60));Xe=0}else for(let c of _t){let u=c.to(n,s);u<n&&(n=u)}if(!hn&&_t.length>1&&_t[0].run.t!==_t[1].run.t)for(let c of _t)c.run.t>n&&c.to(n,s);let r=!1;if(ie!==null){let c=_t.every(h=>(h.run.ready??1)>=1),u=c&&_t.every(h=>h.run.t>=ie-1e-6);if(u){ie=null,hn=!1;for(let h of _t)h.joins=!1;r=!0}Y("note").hidden=u,!u&&c&&(Y("note").textContent=`Solving to ${(ie*rn()/1200).toFixed(1)} s`)}P.t=n;let a=fe.target,o=ep();$t.u.uStressView.value=P.stress?1:0,$t.u.uPlateGrid.value=P.plates?1:0,np(),$t.u.uDetail.value=re(rn()/1200,.35,5),$t.u.uStreak.value=.05;let l=Math.max(0,..._t.filter(c=>!hn||c.run.t===n).map(c=>c.story.flash??0));zr=P.stress?1.1:1.06/(1+l*.0035),i>0&&(ns+=(zr-ns)*(1-Math.exp(-i*7)),Math.abs(zr-ns)<.001&&(ns=zr)),Tl(i,!1);for(let c of _t){$t.u.uTime.value=c.run.t,El(n,c),lp(c);let u=performance.now(),[,,h,d]=c.scissor??c.rect;h>0&&d>0&&($t.begin(c.tech),$t.render(c,{focus:a.clone().add(new q(...c.off)),radius:o,exposure:ns}),$t.end()),wh(c.tech,{...c.tech==="live"&&c.run.replayed?{}:{solve:c.run.cost},skin:c.skinCost,draw:performance.now()-u})}if($t.poll((c,u)=>wh(c,{gpu:u})),r&&(P.playing||(Xe=0),_l()),P.playing&&ie===null&&!Ws()&&n>=t.end-.001){if(P.loop&&!Ui&&!Xr){_l(),pv();return}P.playing=!1,_l(),Pe(!1)}!P.playing&&ie===null&&(P.pace!=="cinematic"||Hs)&&(Xe=0),wl(n)}function wh(i,t){if(P.t<.1||!P.playing||ie!==null)return;let e=Gn[P.scene+i]??={};for(let n in t){let s=e[n]??=[];s.push(t[n]),s.length>240&&s.shift()}}var fl=i=>i?.length?[...i].sort((t,e)=>t-e)[i.length>>1]:null;function _l(){Y("fps").textContent=Math.round(gl)+" fps";let i=fl(Gn[P.scene+P.tech]?.gpu?.slice(-30));dl=P.quality==="auto"&&P.playing&&ie===null&&!document.hidden&&(gl<42||i>17)&&gl>4?dl+1:0;let t=Gn[P.scene+P.tech],e=(fl(t?.solve?.slice(-60))??0)+(fl(t?.skin?.slice(-60))??0);P.quality==="auto"&&!Gs&&t?.solve?.length>60&&e>13&&_n!=="low"&&(Gs=_n==="high"?"medium":"low"),dl>4&&vh>.62&&(vh*=.86,dl=0,pi());let n=Y("costs").tBodies[0],s=r=>r===null?"\u2013":r<.095?"<0.1":r<10?r.toFixed(1):Math.round(r);n.replaceChildren(...Object.entries(fn).map(([r,a])=>{let o=Gn[P.scene+r]??{},l=document.createElement("tr");_t.some(u=>u.tech===r)&&(l.className="now");let c=document.createElement("th");c.scope="row",c.textContent=a.short,l.append(c);for(let u of["fps","solve","skin","gpu"]){let h=document.createElement("td");h.textContent=s(fl(o[u])),l.append(h)}return l})),pp()}function pp(){let i=_t[0]?.s,t=_t.find(n=>n.run.sim),e=t?.run.tears??0;i&&(Y("fine").textContent=`Milliseconds, median. ${i.Q.toLocaleString("en")} plates, ${((_t[0].model.triangles||0)/1e3).toFixed(0)}k triangles`+(t?`, ${e.toLocaleString("en")} tear${e===1?"":"s"}`:"")+(_t.some(n=>n.tech==="baked")?`, ${(_t.find(n=>n.tech==="baked").run.bytes()/1e6).toFixed(1)} MB of keys`:"")+"."+($t.timer?"":" This browser hides GPU time."))}function Pe(i=!0){let t=pe[P.scene];Y("line").textContent=t.line+(t.movable?ch?" Tap a plate to inspect it, or double tap to hit the hull there instead.":" Click a plate to inspect it, or double click to hit the hull there instead.":ch?" Tap a plate to inspect it.":" Click a plate to inspect it."),document.querySelectorAll("#scenes button").forEach(h=>h.setAttribute("aria-pressed",h.dataset.scene===P.scene)),document.querySelectorAll("#techniques button").forEach(h=>h.setAttribute("aria-checked",h.dataset.tech===P.tech)),document.querySelectorAll("#pace button").forEach(h=>h.setAttribute("aria-checked",h.dataset.pace===P.pace)),Y("compare").checked=P.compare,Y("other").value=P.other,Y("quality").value=P.quality,Y("stress").checked=P.stress,Y("plates").checked=P.plates,Y("cutaway").checked=P.cutaway,Y("cutControls").hidden=!P.cutaway,Y("loop").checked=P.loop,Y("orbit").checked=P.orbitAuto,document.querySelectorAll("#cutAxis button").forEach(h=>h.setAttribute("aria-checked",String(h.dataset.axis===P.cutAxis))),Y("cutDepth").value=P.cutDepth,Y("cutDepthOut").textContent=P.cutDepth+" %",Y("compareMode").hidden=Y("swapCompare").hidden=!P.compare,document.querySelectorAll("#compareMode button").forEach(h=>h.setAttribute("aria-checked",String(h.dataset.mode==="curtain"===P.wipe)));for(let h of["size","strength","ductility","energy","speed"])Y(h).value=P[h];let e=Ah(),n=rn();Y("sizeOut").textContent=n>=1e3?(n/1e3).toFixed(1)+" km":n+" m",Y("strengthOut").textContent=e.strength.toFixed(2)+"\xD7",Y("ductilityOut").textContent=Math.round(e.ductility*20)+" %",Y("energyOut").textContent=e.energy.toFixed(2)+"\xD7",Y("speedOut").textContent=Bf().toFixed(2)+"\xD7",Y("split").hidden=!P.compare,Y("nameA").textContent=fn[P.tech].name,Y("nameB").textContent=fn[P.other].name,Yf(),Xf();let s=[P.tech,...P.compare?[P.other]:[]],r={strength:s.every(h=>h==="rigid"),ductility:s.every(h=>h==="rigid"||h==="bent")};for(let h in r)Y(h).disabled=r[h],Y(h).parentElement.classList.toggle("off",r[h]),r[h]&&(Y(h+"Out").textContent="not used here");let a=dv(),o=r.strength&&r.ductility;Y("materials").classList.toggle("off",o),document.querySelectorAll("#materials button").forEach(h=>{h.setAttribute("aria-pressed",String(h.dataset.material===a)),o?(h.setAttribute("aria-disabled","true"),h.title="Not used by rigid sections"):(h.removeAttribute("aria-disabled"),h.title=Hr[h.dataset.material].title)});let l=Y("resetHull");zf()?l.removeAttribute("aria-disabled"):l.setAttribute("aria-disabled","true"),l.title=t.movable?"Reset hull sliders and strike point":"Reset hull sliders",Y("legend").hidden=!P.stress,Y("plateLegend").hidden=!P.plates,Y("plateLegend").classList.toggle("strain",P.stress),Y("play").classList.toggle("paused",!P.playing),Y("play").setAttribute("aria-label",P.playing?"Pause":"Play");let c=If(Vr),u=If(Gr);Y("stepBack").setAttribute("aria-label",`Step back ${c}`),Y("stepBack").title=`Step back ${c} (\u2190, Shift+\u2190 for ${u})`,Y("stepFwd").setAttribute("aria-label",`Step forward ${c}`),Y("stepFwd").title=`Step forward ${c} (\u2192, Shift+\u2192 for ${u})`,wl(P.t),Hn(),i&&Cn()}function Ev(){for(let[e,n]of Object.entries(pe)){let s=document.createElement("button");s.type="button",s.dataset.scene=e,s.textContent=sn.matches?n.short:n.name,sn.addEventListener("change",()=>s.textContent=sn.matches?n.short:n.name),s.onclick=()=>{P.scene=e,mi(!1),bl(),xn()},Y("scenes").append(s)}for(let[e,n]of Object.entries(fn)){let s=document.createElement("button");s.type="button",s.dataset.tech=e,s.setAttribute("role","radio"),s.textContent=n.name;let r=document.createElement("small");r.textContent=n.line,s.append(r),s.onclick=()=>{P.compare&&e===P.other&&(P.other=P.tech),P.tech=e,xn()},Y("techniques").append(s),Y("other").add(new Option(n.name,e))}for(let e of["techniques","pace","compareMode","damageMetric","cutAxis"])Y(e).addEventListener("keydown",n=>{let s={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[n.key];if(!s)return;n.preventDefault();let r=[...Y(e).querySelectorAll("button")],a=r[(r.indexOf(document.activeElement)+s+r.length)%r.length];a.focus(),a.click()});Y("compare").onchange=e=>{P.compare=e.target.checked,P.other===P.tech&&(P.other=P.tech==="rigid"?"live":"rigid"),bf()},Y("other").onchange=e=>{P.other=e.target.value,P.other===P.tech&&(P.tech=Object.keys(fn).find(n=>n!==P.other)),P.compare=!0,bf()},Y("swapCompare").onclick=Zf,document.querySelectorAll("#compareMode button").forEach(e=>e.onclick=()=>$f(e.dataset.mode)),document.querySelectorAll("#damageMetric button").forEach(e=>e.onclick=()=>fp(e.dataset.metric,!0)),Y("damageDetails").addEventListener("toggle",()=>{Y("damageDetails").open&&qr(ie??P.t,!0),sn.matches&&document.body.classList.contains("open")&&pi()});{let e=Y("damageChart"),n=null,s=!1,r=[0,0],a=(o,l=!1)=>{let c=e.getBoundingClientRect();if(c.width<=0)return;let u=(o-c.left)/c.width*256,h=re((u-34)/216,0,1),d=pe[P.scene],p=d.pace[0][0];ti=1,P.playing=!1,hn=!1;for(let m of _t)m.joins=!1;ie=p+h*(d.end-p),Y("time").value=Math.round(h*1e3),Pe(),l&&Hn(!0)};e.addEventListener("pointerdown",o=>{if(o.pointerType==="mouse"){if(o.button!==0)return;e.setPointerCapture(o.pointerId),n=o.pointerId,s=!0,zs=!0,a(o.clientX,!1)}else n=o.pointerId,s=!1,r=[o.clientX,o.clientY]}),e.addEventListener("pointermove",o=>{if(o.pointerId===n){if(!s){let l=o.clientX-r[0],c=o.clientY-r[1];if(Math.abs(c)>8&&Math.abs(c)>=Math.abs(l)){n=null;return}if(Math.abs(l)>8&&Math.abs(l)>Math.abs(c)){s=!0,zs=!0;try{e.setPointerCapture(o.pointerId)}catch{}a(o.clientX,!1)}return}a(o.clientX,!1)}}),e.addEventListener("pointerup",o=>{if(o.pointerId!==n)return;let l=s;n=null,s=!1,l?(t(),Hn(!0)):Math.hypot(o.clientX-r[0],o.clientY-r[1])<=10&&a(o.clientX,!0)}),e.addEventListener("pointercancel",o=>{if(o.pointerId!==n)return;let l=s;n=null,s=!1,l&&(t(),Hn(!0))}),e.addEventListener("keydown",o=>{if(o.ctrlKey||o.metaKey||o.altKey)return;let l=pe[P.scene],c=l.pace[0][0];if(o.key==="ArrowLeft"||o.key==="ArrowRight"||o.key==="ArrowUp"||o.key==="ArrowDown"){let u=o.key==="ArrowRight"||o.key==="ArrowUp"?1:-1;o.preventDefault(),es(u*(o.shiftKey?Gr:Vr),o.shiftKey,!o.repeat)}else o.key==="PageDown"||o.key==="PageUp"?(o.preventDefault(),es(o.key==="PageUp"?1:-1,!1,!o.repeat)):(o.key==="Home"||o.key==="End")&&(o.preventDefault(),es((o.key==="Home"?c:l.end)-(ie??P.t),!1,!0))})}{let e=Y("curtain"),n=null,s=[0,0],r=0,a=!1,o=0,l=u=>{let h=Y("split").getBoundingClientRect();if(!(h.width<=0)){if(u<=h.left+2){ts(0);return}if(u>=h.right-2){ts(100);return}ts((u-r-h.left)/h.width*100)}};e.addEventListener("pointerdown",u=>{if(u.button!==0&&u.pointerType==="mouse")return;u.stopPropagation(),u.pointerType!=="mouse"&&u.preventDefault(),e.setPointerCapture(u.pointerId);let h=e.getBoundingClientRect();n=u.pointerId,s=[u.clientX,u.clientY],r=u.clientX-(h.left+h.width/2),a=!1,e.classList.add("dragging")}),e.addEventListener("pointermove",u=>{u.pointerId===n&&(!a&&Math.hypot(u.clientX-s[0],u.clientY-s[1])<=3||(a=!0,l(u.clientX)))});let c=u=>{if(u.pointerId===n&&(n=null,e.classList.remove("dragging"),u.type==="pointerup"&&!a&&u.pointerType!=="mouse")){let h=performance.now();h-o<360?(o=0,ts(50)):o=h}};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c),e.addEventListener("dblclick",u=>{u.stopPropagation(),ts(50)}),e.addEventListener("contextmenu",u=>u.preventDefault()),e.addEventListener("wheel",op,{passive:!1}),e.addEventListener("keydown",u=>{if(u.ctrlKey||u.metaKey||u.altKey)return;let h=u.shiftKey?1:5,d={ArrowLeft:P.cut-h,ArrowDown:P.cut-h,ArrowRight:P.cut+h,ArrowUp:P.cut+h,PageDown:P.cut-10,PageUp:P.cut+10,Home:0,End:100}[u.key];d!==void 0&&(u.preventDefault(),ts(d))})}for(let e of["size","speed"])Y(e).oninput=n=>{P[e]=+n.target.value,e==="speed"&&Math.abs(P.speed-60)<3&&(P.speed=60),Pe()};for(let e of["strength","ductility","energy"])Y(e).oninput=n=>{P[e]=+n.target.value,Pe(),mv()};Y("stress").onchange=e=>{P.stress=e.target.checked,Pe()},Y("plates").onchange=e=>{P.plates=e.target.checked,Pe()},Y("cutaway").onchange=e=>{P.cutaway=e.target.checked,Pe()},Y("loop").onchange=e=>Wf(e.target.checked),Y("orbit").onchange=e=>is(e.target.checked),document.querySelectorAll("#cutAxis button").forEach(e=>e.onclick=()=>{P.cutAxis!==e.dataset.axis&&(P.cutAxis=e.dataset.axis,Pe())}),Y("cutDepth").oninput=e=>{P.cutDepth=+e.target.value,Pe()},Y("quality").onchange=e=>{P.quality=e.target.value,mi(!1),mp();for(let n in Gn)delete Gn[n];xn()},document.querySelectorAll("#pace button").forEach(e=>e.onclick=()=>{P.pace=e.dataset.pace,Pe()});let i=()=>{if(!P.playing&&P.t>=pe[P.scene].end-.01){xn();return}P.playing=!P.playing,P.playing&&(ti=1),ie!==null&&!hn&&(ie=null,Y("note").hidden=!0),Pe()};Y("play").onclick=i,Y("again").onclick=()=>xn(),Y("stepBack").onclick=e=>{e.currentTarget.getAttribute("aria-disabled")!=="true"&&es(-(e.shiftKey?Gr:Vr),e.shiftKey,!0)},Y("stepFwd").onclick=e=>{e.currentTarget.getAttribute("aria-disabled")!=="true"&&es(e.shiftKey?Gr:Vr,e.shiftKey,!0)},Y("share").textContent=ph(),Df.addEventListener("change",()=>{Y("share").classList.contains("copied")||(Y("share").textContent=ph())}),Y("share").onclick=fv,Y("firstTear").onclick=Sh,lh.addEventListener("change",Mh);let t=()=>{zs&&(zs=!1,Mh())};Y("time").addEventListener("pointerdown",()=>{zs=!0}),Y("time").addEventListener("change",t),Y("time").addEventListener("blur",t),addEventListener("pointerup",t),addEventListener("pointercancel",t),Y("time").oninput=e=>{let n=pe[P.scene];ti=1,P.playing=!1,hn=!1,ie=n.pace[0][0]+e.target.value/1e3*(n.end-n.pace[0][0]),Pe()},Y("more").onclick=()=>{document.body.classList.contains("open")?kr(!0):(document.body.classList.add("open"),Y("more").setAttribute("aria-expanded","true"),pi(),qr(ie??P.t,!0))},Y("closePanel").onclick=()=>kr(!0),Y("closeInspect").onclick=()=>{mi(!0),Y("announced").textContent="Plate inspector closed"},sn.addEventListener("change",()=>{sn.matches||(kr(),qr(ie??P.t,!0))}),Y("measure").onclick=Cv,Y("exportCsv").onclick=tp,Y("resetHull").onclick=Gf,Y("home").onclick=bl,Y("savePng").onclick=ip,document.querySelectorAll("#materials button").forEach(e=>e.onclick=()=>{e.getAttribute("aria-disabled")!=="true"&&Vf(e.dataset.material)}),document.querySelectorAll("#angles button").forEach(e=>e.onclick=()=>Ih(e.dataset.angle)),addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="Escape"&&!e.defaultPrevented&&sn.matches&&!document.body.classList.contains("plain")&&document.body.classList.contains("open")){e.preventDefault(),kr(!0);return}if(e.key==="Escape"&&!e.defaultPrevented&&!document.body.classList.contains("plain")&&Le){e.preventDefault(),mi(!0),Y("announced").textContent="Plate inspector closed";return}if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&!e.defaultPrevented&&(e.target.id==="time"||!e.target.matches("input,select,textarea")&&!e.target.isContentEditable&&!e.target.closest('[role="radiogroup"],[role="slider"]'))){e.preventDefault(),es((e.key==="ArrowRight"?1:-1)*(e.shiftKey?Gr:Vr),e.shiftKey,!e.repeat);return}let n=e.key.toLowerCase(),s=e.target.matches("input,select,textarea")||e.target.isContentEditable;if(n==="o"&&!e.repeat&&(!s||e.target.matches("input[type=checkbox]"))&&is(!P.orbitAuto),!s){if(e.key===" "){if(e.target.matches("button"))return;e.preventDefault(),i()}n==="r"&&xn(),n==="t"&&Sh(),n==="h"&&(document.body.classList.toggle("plain"),pi())}}),addEventListener("resize",pi),document.addEventListener("visibilitychange",()=>{document.hidden?Wr():Cn()}),Nf.addEventListener("change",e=>{Hs=e.matches,Hs&&is(!1),Cn()}),un.addEventListener("webglcontextlost",e=>{e.preventDefault(),$t.lost=!0,Wr(),Kf(),Th("The graphics card dropped the page. Reload to continue.")})}async function Cv(){let i={...P};Y("measure").disabled=!0,Xr=!0;for(let t in Gn)t.startsWith(P.scene)&&delete Gn[t];for(let t of Object.keys(fn))Y("measure").textContent=`Measuring ${fn[t].name.toLowerCase()}`,Object.assign(P,{tech:t,compare:!1,pace:"real",speed:60}),xn(),P.t=0,await new Promise(e=>{let n=performance.now(),s=()=>{P.t>4||performance.now()-n>25e3?e():setTimeout(s,100)};s()});Xr=!1,Object.assign(P,{tech:i.tech,compare:i.compare,pace:i.pace,speed:i.speed}),Y("measure").disabled=!1,Y("measure").textContent="Measure all four",xn()}function mp(){if(Gs=null,P.quality!=="auto"){_n=P.quality;return}let i=hv();_n=ch||sn.matches||i>5?"low":i>1.9?"medium":"high"}try{mp(),$t=new nl(un,{low:_n==="low"}),Ev(),bl(),xn(Sf,Sf!==null&&Vs&&/^-?\d+\.\d{2}$/.test(Vs.trim())?2:1),window.lab={state:P,stage:$t,costs:Gn,scenarios:pe,get views(){return _t},get goal(){return ie},firstTear:Cl,jumpFirstTear:Sh,step:es,restart:xn,resetHull:Gf,material:Vf,controls:bl,angle:Ih,cut:ts,compareMode:$f,swapCompare:Zf,damageMetric:fp,damageCsv:jf,exportCsv:tp,loop:Wf,inspect:(i,t)=>i===void 0?Le&&gh()?Fr(gh(),Le.plate,rn()):null:Sv(i,t),inspectAt:xh,cutaway(i,t,e){typeof i=="boolean"&&(P.cutaway=i),(t==="side"||t==="slice")&&(P.cutAxis=t),typeof e=="number"&&Number.isFinite(e)&&(P.cutDepth=Math.round(re(e,0,100))),Pe()},link:Ml,savePng:ip,get orbit(){return fe},tier:()=>_n,seek(i,t=1/30){for(;P.t<i-1e-6;){P.t=Math.min(i,P.t+t);for(let e of _t)e.run.bake&&e.run.bake(1e9),e.to(P.t)}P.playing=!1,bh(0),Pe()},draw:bh,sync:Pe,rebuild:Eh},Cn()}catch(i){console.error(i),Th("This page needs WebGL 2 with float textures.")}
