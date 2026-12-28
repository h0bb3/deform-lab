/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cu=0,xc=1,Ru=2;var Mr=1,Pu=2,Rs=3,Qn=0,hn=1,Je=2,Ji=0,Ps=1,Sr=2,vc=3,_c=4,Ki=5;var Qi=100,Iu=101,Lu=102,Nu=103,Du=104,po=200,Gn=201,Fu=202,Uu=203,yc=204,Is=205,Ou=206,Bu=207,ku=208,zu=209,Vu=210,Gu=211,Hu=212,Wu=213,qu=214,Da=0,Fa=1,Ua=2,Ms=3,Oa=4,Ba=5,ka=6,za=7,Mc=0,Xu=1,Yu=2,Fn=0,Sc=1,bc=2,wc=3,Ac=4,Tc=5,Ec=6,Cc=7;var Rc=300,ji=301,Ls=302,mo=303,go=304,Ss=1e3,Zn=1001,Va=1002,Ye=1003,$u=1004;var br=1005;var Ve=1006,xo=1007;var Hn=1008;var An=1009,Pc=1010,Ic=1011,Ns=1012,vo=1013,vn=1014,Tn=1015,En=1016,_o=1017,yo=1018,ts=1020,Lc=35902,Nc=35899,Dc=1021,Fc=1022,Cn=1023,ci=1026,ui=1027,Uc=1028,Mo=1029,Di=1030,So=1031;var bo=1033,wr=33776,Ar=33777,Tr=33778,Er=33779,wo=35840,Ao=35841,To=35842,Eo=35843,Co=36196,Ro=37492,Po=37496,Io=37488,Lo=37489,Cr=37490,No=37491,Do=37808,Fo=37809,Uo=37810,Oo=37811,Bo=37812,ko=37813,zo=37814,Vo=37815,Go=37816,Ho=37817,Wo=37818,qo=37819,Xo=37820,Yo=37821,$o=36492,Zo=36494,Jo=36495,Ko=36283,Qo=36284,Rr=36285,jo=36286;var ir=2300,Ga=2301,La=2302,cc=2303,hc=2400,uc=2401,dc=2402;var Zu=3200;var Oc=0,Ju=1,di="",Sn="srgb",Yi="srgb-linear",sr="linear",ve="srgb";var Na=7680;var Ku=519,Qu=512,ju=513,td=514,Pr=515,ed=516,nd=517,Bc=518,kc=519,id=35044,zc=35048;var Un="300 es",Ln=2e3,rr=2001;function qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=ar("canvas");return i.style.display="block",i}var eu={},bs=null;function Vc(...i){let t="THREE."+i.shift();bs?bs("log",t,...i):console.log(t,...i)}function rd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=rd(i);let t="THREE."+i.shift();if(bs)bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=rd(i);let t="THREE."+i.shift();if(bs)bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function nr(...i){let t=i.join(" ");t in eu||(eu[t]=!0,Xt(...i))}function ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var od={[Da]:Da,[Ua]:ka,[Oa]:Oa,[Ms]:Ba,[Fa]:Fa,[ka]:Ua,[za]:za,[Ba]:Ms},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,Ha=180/Math.PI;function Ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Yp(i,t){return(i%t+t)%t}function Gl(i,t,e){return(1-e)*i+e*t}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(i,t){if(t.constructor===Float32Array)return i;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zp(i,t){if(t.constructor===Float32Array)return i;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ee=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==p||u!==f){let m=l*d+c*p+u*f+h*x;m<0&&(d=-d,p=-p,f=-f,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+p*o,u=u*g+f*o,h=h*g+x*o}else{l=l*g+d*o,c=c*g+p*o,u=u*g+f*o,h=h*g+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+u*h+l*p-c*d,t[e+1]=l*f+u*d+c*h-o*p,t[e+2]=c*f+u*p+o*d-l*h,t[e+3]=u*f-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h-d*p*f;break;case"YXZ":this._x=d*u*h+c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h+d*p*f;break;case"ZXY":this._x=d*u*h-c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h-d*p*f;break;case"ZYX":this._x=d*u*h-c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h+d*p*f;break;case"YZX":this._x=d*u*h+c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h-d*p*f;break;case"XZY":this._x=d*u*h-c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h+d*p*f;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new X,nu=new nn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],f=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],b=s[2],S=s[5],_=s[8];return r[0]=a*x+o*v+l*b,r[3]=a*m+o*M+l*S,r[6]=a*g+o*y+l*_,r[1]=c*x+u*v+h*b,r[4]=c*m+u*M+h*S,r[7]=c*g+u*y+h*_,r[2]=d*x+p*v+f*b,r[5]=d*m+p*M+f*S,r[8]=d*g+p*y+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,f=e*h+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Zt,iu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var oe=Jp();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=ar("canvas")),os.width=t.width,os.height=t.height;let s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ql(s[a].image)):r.push(ql(s[a]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Qp=0,Xl=new X,cn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Ve,a=Hn,o=Cn,l=An,c=i.DEFAULT_ANISOTROPY,u=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ir(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Rc;cn.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,b=(g+1)/2,S=(u+d)/4,_=(h+x)/4,w=(f+m)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},or=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,h,d,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,p,f,x,m)}set(t,e,n,s,r,a,o,l,c,u,h,d,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*h,f=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,f=c*u,x=c*h;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,f=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*h,f=o*u,x=o*h;e[0]=l*u,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=f*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+f,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=p*h-f,e[2]=f*h-p,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,tm)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),yi.crossVectors(n,yn),yi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),yi.crossVectors(n,yn)),yi.normalize(),la.crossVectors(yn,yi),s[0]=yi.x,s[4]=la.x,s[8]=yn.x,s[1]=yi.y,s[5]=la.y,s[9]=yn.y,s[2]=yi.z,s[6]=la.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],b=n[15],S=s[0],_=s[4],w=s[8],R=s[12],E=s[1],C=s[5],P=s[9],D=s[13],I=s[2],F=s[6],z=s[10],G=s[14],j=s[3],Y=s[7],Q=s[11],U=s[15];return r[0]=a*S+o*E+l*I+c*j,r[4]=a*_+o*C+l*F+c*Y,r[8]=a*w+o*P+l*z+c*Q,r[12]=a*R+o*D+l*G+c*U,r[1]=u*S+h*E+d*I+p*j,r[5]=u*_+h*C+d*F+p*Y,r[9]=u*w+h*P+d*z+p*Q,r[13]=u*R+h*D+d*G+p*U,r[2]=f*S+x*E+m*I+g*j,r[6]=f*_+x*C+m*F+g*Y,r[10]=f*w+x*P+m*z+g*Q,r[14]=f*R+x*D+m*G+g*U,r[3]=v*S+M*E+y*I+b*j,r[7]=v*_+M*C+y*F+b*Y,r[11]=v*w+M*P+y*z+b*Q,r[15]=v*R+M*D+y*G+b*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*d,M=o*p-c*h,y=o*d-l*h,b=a*p-c*u,S=a*d-l*u,_=a*h-o*u;return e*(x*v-m*M+g*y)-n*(f*v-m*b+g*S)+s*(f*M-x*b+g*_)-r*(f*y-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,y=e*c-r*a,b=n*l-s*o,S=n*c-r*o,_=s*c-r*l,w=u*x-h*f,R=u*m-d*f,E=u*g-p*f,C=h*m-d*x,P=h*g-p*x,D=d*g-p*m,I=v*D-M*P+y*C+b*E-S*R+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(o*D-l*P+c*C)*F,t[1]=(s*P-n*D-r*C)*F,t[2]=(x*_-m*S+g*b)*F,t[3]=(d*S-h*_-p*b)*F,t[4]=(l*E-a*D-c*R)*F,t[5]=(e*D-s*E+r*R)*F,t[6]=(m*y-f*_-g*M)*F,t[7]=(u*_-d*y+p*M)*F,t[8]=(a*P-o*E+c*w)*F,t[9]=(n*E-e*P-r*w)*F,t[10]=(f*S-x*y+g*v)*F,t[11]=(h*y-u*S-p*v)*F,t[12]=(o*R-a*C-l*w)*F,t[13]=(e*C-n*R+s*w)*F,t[14]=(x*M-f*b-m*v)*F,t[15]=(u*b-h*M+d*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,f=r*h,x=a*u,m=a*h,g=o*h,v=l*c,M=l*u,y=l*h,b=n.x,S=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(p+y)*b,s[2]=(f-M)*b,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(d+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(f+M)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,h=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===Ln)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===rr)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===Ln)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===rr)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new X,Bn=new Se,jp=new X(0,0,0),tm=new X(1,1,1),yi=new X,la=new X,yn=new X,ru=new Se,au=new nn,Ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},em=0,ou=new X,cs=new nn,ii=new Se,ca=new X,Ks=new X,nm=new X,im=new nn,lu=new X(1,0,0),cu=new X(0,1,0),hu=new X(0,0,1),uu={type:"added"},sm={type:"removed"},hs={type:"childadded",child:null},Yl={type:"childremoved",child:null},gn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Ai,n=new nn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Zt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Ks,ca,this.up):ii.lookAt(ca,Ks,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ii),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),hs.child=t,this.dispatchEvent(hs),hs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sm),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new X(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function $l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Yp(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$l(a,r,t+1/3),this.g=$l(a,r,t),this.b=$l(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return oe.workingToColorSpace(en.copy(this),t),Math.round(ce(en.r*255,0,255))*65536+Math.round(ce(en.g*255,0,255))*256+Math.round(ce(en.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Sn){oe.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(ha);let n=Gl(Mi.h,ha.h,e),s=Gl(Mi.s,ha.s,e),r=Gl(Mi.l,ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new he;he.NAMES=cd;var xn=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new X,si=new X,Zl=new X,ri=new X,us=new X,ds=new X,du=new X,Jl=new X,Kl=new X,Ql=new X,jl=new pe,tc=new pe,ec=new pe,$n=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),si.subVectors(n,e),Zl.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(si),l=kn.dot(Zl),c=si.dot(si),u=si.dot(Zl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,f=(a*u-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return jl.setScalar(0),tc.setScalar(0),ec.setScalar(0),jl.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,n),ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jl,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(ec,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),si.subVectors(t,e),kn.cross(si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),kn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),ds.subVectors(r,n),Jl.subVectors(t,n);let l=us.dot(Jl),c=ds.dot(Jl);if(l<=0&&c<=0)return e.copy(n);Kl.subVectors(t,s);let u=us.dot(Kl),h=ds.dot(Kl);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(us,a);Ql.subVectors(t,r);let p=us.dot(Ql),f=ds.dot(Ql);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(ds,o);let m=u*f-p*h;if(m<=0&&h-u>=0&&p-f>=0)return du.subVectors(r,s),o=(h-u)/(h-u+(p-f)),e.copy(s).addScaledVector(du,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),da.subVectors(this.max,Qs),fs.subVectors(t.a,Qs),ps.subVectors(t.b,Qs),ms.subVectors(t.c,Qs),Si.subVectors(ps,fs),bi.subVectors(ms,ps),Gi.subVectors(fs,ms);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Gi.z,Gi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Gi.z,0,-Gi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Gi.y,Gi.x,0];return!nc(e,fs,ps,ms,da)||(e=[1,0,0,0,1,0,0,0,1],!nc(e,fs,ps,ms,da))?!1:(fa.crossVectors(Si,bi),e=[fa.x,fa.y,fa.z],nc(e,fs,ps,ms,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new X,new X,new X,new X,new X,new X,new X,new X],zn=new X,ua=new Ti,fs=new X,ps=new X,ms=new X,Si=new X,bi=new X,Gi=new X,Qs=new X,da=new X,fa=new X,Hi=new X;function nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),u=n.dot(Hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Oe=new X,pa=new ee,am=0,Pe=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zp(t,this.array)}};var lr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},om=new Ti,js=new X,ic=new X,Nn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):om.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(ic)),this.expandByPoint(js.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lm=0,In=new Se,sc=new gn,gs=new X,Mn=new Ti,tr=new Ti,Xe=new X,Le=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qp(t)?cr:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(Mn.min,tr.min),Mn.expandByPoint(Xe),Xe.addVectors(Mn.max,tr.max),Mn.expandByPoint(Xe)):(Mn.expandByPoint(tr.min),Mn.expandByPoint(tr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xe.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Xe.add(gs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new X,l[R]=new X;let u=new X,h=new X,d=new X,p=new ee,f=new ee,x=new ee,m=new X,g=new X;function v(R,E,C){c[R]=c[E]=c[C]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,E),x.fromBufferAttribute(r,C),h.sub(u),d.sub(u),f.sub(p),x.sub(p);let P=1/(f.x*x.y-x.x*f.y);isFinite(P)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(P),o[R].add(m),o[E].add(m),o[C].add(m),l[R].add(g),l[E].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,E=M.length;R<E;++R){let C=M[R],P=C.start,D=C.count;for(let I=P,F=P+D;I<F;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new X,b=new X,S=new X,_=new X;function w(R){S.fromBufferAttribute(s,R),_.copy(S);let E=o[R];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),b.crossVectors(_,E);let P=b.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,E=n.count;R<E;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,h=new X;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let g=0;g<u;g++)d[f++]=c[p++]}return new Pe(d,u,h)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rc=new X,cm=new X,hm=new Zt,Vn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rc.subVectors(n,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hm.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},um=0,hi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Ps,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Is,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var oi=new X,ac=new X,ma=new X,ga=new X,$i=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),u=Math.abs(1-a*a),h,d,p,f;if(u>0)if(h=a*l-o,d=a*o-l,f=r*u,h>=0)if(d>=-f)if(d<=f){let x=1/u;h*=x,d*=x,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-f?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=f?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ac).addScaledVector(ma,d),p}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(u),_,w,R,E,C,P,D,I,F,z,G,j;if(y>=b&&y>=S?(R=l,P=h,F=f,j=g,l>=0?(_=c,w=u,E=d,C=p,D=x,I=m,z=v,G=M):(_=u,w=c,E=p,C=d,D=m,I=x,z=M,G=v)):b>=S?(R=c,P=d,F=x,j=v,c>=0?(_=u,w=l,E=p,C=h,D=m,I=f,z=M,G=g):(_=l,w=u,E=h,C=p,D=f,I=m,z=g,G=M)):(R=u,P=p,F=m,j=M,u>=0?(_=l,w=c,E=h,C=d,D=f,I=x,z=g,G=v):(_=c,w=l,E=d,C=h,D=x,I=f,z=v,G=g)),R===0)return null;let Y=_/R,Q=w/R,U=1/R,B=E-Y*P,et=C-Q*P,H=D-Y*F,st=I-Q*F,it=z-Y*j,W=G-Q*j,J=it*st-W*H,ft=B*W-et*it,dt=H*et-st*B;if(s){if(J<0||ft<0||dt<0)return null}else if((J<0||ft<0||dt<0)&&(J>0||ft>0||dt>0))return null;let lt=J+ft+dt;if(lt===0)return null;let ut=U*(J*P+ft*F+dt*j);return(lt>0?ut<0:ut>0)?null:this.at(ut/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ya=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new Se,Wi=new $i,xa=new Nn,pu=new X,va=new X,_a=new X,ya=new X,oc=new X,Ma=new X,mu=new X,Sa=new X,ke=class extends gn{constructor(t=new Le,e=new Ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(oc.fromBufferAttribute(h,t),a?Ma.addScaledVector(oc,u):Ma.addScaledVector(oc.sub(e),u))}e.add(Ma)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(xa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(xa,pu)===null||Wi.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,b=M;y<b;y+=3){let S=o.getX(y),_=o.getX(y+1),w=o.getX(y+2);s=ba(this,g,t,n,c,u,h,S,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=ba(this,a,t,n,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,b=M;y<b;y+=3){let S=y,_=y+1,w=y+2;s=ba(this,g,t,n,c,u,h,S,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let v=m,M=m+1,y=m+2;s=ba(this,a,t,n,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dm(i,t,e,n,s,r,a,o){let l;if(t.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Qn,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function ba(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,va),i.getVertexPosition(l,_a),i.getVertexPosition(c,ya);let u=dm(i,t,e,n,va,_a,ya,mu);if(u){let h=new X;$n.getBarycoord(mu,va,_a,ya,h),s&&(u.uv=$n.getInterpolatedAttribute(s,o,l,c,h,new ee)),r&&(u.uv1=$n.getInterpolatedAttribute(r,o,l,c,h,new ee)),a&&(u.normal=$n.getInterpolatedAttribute(a,o,l,c,h,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};$n.getNormal(va,_a,ya,d.normal),u.face=d,u.barycoord=h}return u}var Ei=class extends cn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,u=Ye,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var qi=new Nn,fm=new ee(.5,.5),wa=new X,Zi=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,p-u,g-f,b-v).normalize(),s[1].setComponents(c+a,p+u,g+f,b+v).normalize(),s[2].setComponents(c+o,p+h,g+x,b+M).normalize(),s[3].setComponents(c-o,p-h,g-x,b-M).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,p-d,g-m,b-y).normalize();else if(s[4].setComponents(c-l,p-d,g-m,b-y).normalize(),e===Ln)s[5].setComponents(c+l,p+d,g+m,b+y).normalize();else if(e===rr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=fm.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new Se,$a=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Za=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ja=new X,Ka=new X,xu=new Se,er=new $i,Aa=new Nn,lc=new X,vu=new X,Qa=class extends gn{constructor(t=new Le,e=new Za){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ja.fromBufferAttribute(e,s-1),Ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Ka);t.setAttribute("lineDistance",new Ie(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;xu.copy(s).invert(),er.copy(t.ray).applyMatrix4(xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let g=u.getX(x),v=u.getX(x+1),M=Ta(this,t,er,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(f-1),m=u.getX(p),g=Ta(this,t,er,l,x,m,f-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let g=Ta(this,t,er,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ta(this,t,er,l,f-1,p,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ta(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ja.fromBufferAttribute(o,s),Ka.fromBufferAttribute(o,r),e.distanceSqToSegment(Ja,Ka,lc,vu)>n)return;lc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lc);if(!(c<t.near||c>t.far))return{distance:c,point:vu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Es=class extends Qa{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ja=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_u=new Se,fc=new $i,Ea=new Nn,Ca=new X,ur=class extends gn{constructor(t=new Le,e=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;_u.copy(s).invert(),fc.copy(t.ray).applyMatrix4(_u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,x=p;f<x;f++){let m=c.getX(f);Ca.fromBufferAttribute(h,m),yu(Ca,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,x=p;f<x;f++)Ca.fromBufferAttribute(h,f),yu(Ca,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yu(i,t,e,n,s,r,a){let o=fc.distanceSqToPoint(i);if(o<e){let l=new X;fc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var dr=class extends cn{constructor(t=[],e=ji,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fr=class extends cn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends cn{constructor(t,e,n=vn,s,r,a,o=Ye,l=Ye,c,u=ci,h=1){if(u!==ci&&u!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends Dn{constructor(t,e=vn,n=ji,s,r,a=Ye,o=Ye,l,c=ci){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(h,2));function f(x,m,g,v,M,y,b,S,_,w,R){let E=y/_,C=b/w,P=y/2,D=b/2,I=S/2,F=_+1,z=w+1,G=0,j=0,Y=new X;for(let Q=0;Q<z;Q++){let U=Q*C-D;for(let B=0;B<F;B++){let et=B*E-P;Y[x]=et*v,Y[m]=U*M,Y[g]=I,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(B/_),h.push(1-Q/w),G+=1}}for(let Q=0;Q<w;Q++)for(let U=0;U<_;U++){let B=d+U+F*Q,et=d+U+F*(Q+1),H=d+(U+1)+F*(Q+1),st=d+(U+1)+F*Q;l.push(B,et,st),l.push(et,H,st),j+=6}o.addGroup(p,j,R),p+=j,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ri=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*d-a;for(let M=0;M<c;M++){let y=M*h-r;f.push(y,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),b=v+1+c*(g+1),S=v+1+c*g;p.push(M,y,S),p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var gr=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new X,d=new X,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,b=t*Math.cos(y),S=Math.sqrt(t*t-b*b),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let R=w/e,E=s+R*r;h.x=-S*Math.cos(E),h.y=b,h.z=S*Math.sin(E),f.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-M),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=u[g][v+1],y=u[g][v],b=u[g+1][v],S=u[g+1][v+1];(g!==0||a>0)&&p.push(M,y,S),(g!==n-1||l<Math.PI)&&p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function Mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var hd={clone:es,merge:sn},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bn=class extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var to=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eo=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},no=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:r=t,o=2*e-n;break;case dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,l=2*n-e;break;case dc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,M=(-1-p)*m+(1.5+p)*x+.5*f,y=p*m-p*x;for(let b=0;b!==o;++b)r[b]=g*a[u+b]+v*a[c+b]+M*a[l+b]+y*a[h+b];return r}},io=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},so=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ro=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(n-e)/(s-e),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],g=p*d+f*2,v=h[g],M=h[g+1],y=t*d+f*2,b=u[y],S=u[y+1],_=vm(n,e,v,b,s);r[f]=ud(_,x,M,S,m)}return r}};function ud(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ud(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=xm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ra(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ro(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ra(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ra(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let f=0;f!==n;++f){let x=e[h+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ga;var Ii=class extends wn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ir;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ao.prototype.ValueTypeName="color";var oo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};oo.prototype.ValueTypeName="number";var lo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends wn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ir;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};co.prototype.ValueTypeName="vector";var ho=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],f=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new ho,uo=class{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new X,Ia=new nn,Yn=new X,vr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Ia,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Pa,Ia,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wi=new X,wu=new ee,Au=new ee,ln=class extends vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Au),e.subVectors(Au,wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ni=class extends vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _r=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vs=-90,_s=1,Cs=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(vs,_s,t,e);s.layers=this.layers,this.add(s);let r=new ln(vs,_s,t,e);r.layers=this.layers,this.add(r);let a=new ln(vs,_s,t,e);a.layers=this.layers,this.add(a);let o=new ln(vs,_s,t,e);o.layers=this.layers,this.add(o);let l=new ln(vs,_s,t,e);l.layers=this.layers,this.add(l);let c=new ln(vs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},fo=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wc="\\[\\]\\.:\\/",_m=new RegExp("["+Wc+"]","g"),qc="[^"+Wc+"]",ym="[^"+Wc.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",qc),Sm=/(WCOD+)?/.source.replace("WCOD",ym),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Am=new RegExp("^"+Mm+Sm+bm+wm+"$"),Tm=["material","materials","bones","map"],pc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=pc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var Tu=new Se,yr=class{constructor(t,e,n=0,s=1/0){this.ray=new $i(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return mc(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)mc(t[s],this,n,e);return n.sort(Eu),n}};function Eu(i,t){return i.distance-t.distance}function mc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)mc(r[a],t,e,!0)}}var gc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Xc(i,t,e,n){let s=Em(n);switch(e){case Dc:return i*t;case Uc:return i*t/s.components*s.byteLength;case Mo:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case So:return i*t*2/s.components*s.byteLength;case Fc:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case bo:return i*t*4/s.components*s.byteLength;case wr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Eo:return Math.max(i,16)*Math.max(t,8)/4;case wo:case To:return Math.max(i,8)*Math.max(t,8)/2;case Co:case Ro:case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Cr:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $o:case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ko:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Em(i){switch(i){case An:case Pc:return{byteLength:1,components:1};case Ns:case Ic:case En:return{byteLength:2,components:1};case _o:case yo:return{byteLength:2,components:4};case vn:case vo:case Tn:return{byteLength:4,components:1};case Lc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rm(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<h.length;p++){let f=h[d],x=h[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,f=h.length;p<f;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Eg=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform float backgroundBlurriness;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Lm,alphamap_pars_fragment:Nm,alphatest_fragment:Dm,alphatest_pars_fragment:Fm,aomap_fragment:Um,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:km,begin_vertex:zm,beginnormal_vertex:Vm,bsdfs:Gm,iridescence_fragment:Hm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:$m,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:Km,color_vertex:Qm,common:jm,defaultnormal_vertex:tg,displacementmap_pars_vertex:eg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:_g,lights_pars_begin:yg,lights_toon_fragment:Sg,lights_toon_pars_fragment:bg,lights_phong_fragment:wg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Tg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Cg,lights_fragment_maps:Rg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Fg,map_fragment:Ug,map_pars_fragment:Og,map_particle_fragment:Bg,map_particle_pars_fragment:kg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Gg,morphcolor_vertex:Hg,morphnormal_vertex:Wg,morphtarget_pars_vertex:qg,morphtarget_vertex:Xg,normal_fragment_begin:Yg,normal_fragment_maps:$g,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:v0,specularmap_fragment:_0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:S0,transmission_fragment:b0,transmission_pars_fragment:w0,uv_pars_fragment:A0,uv_pars_vertex:T0,uv_vertex:E0,worldpos_vertex:C0,background_vert:R0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:N0,cube_frag:D0,depth_vert:F0,depth_frag:U0,distance_vert:O0,distance_frag:B0,equirect_vert:k0,equirect_frag:z0,linedashed_vert:V0,linedashed_frag:G0,meshbasic_vert:H0,meshbasic_frag:W0,meshlambert_vert:q0,meshlambert_frag:X0,meshmatcap_vert:Y0,meshmatcap_frag:$0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:Q0,meshphysical_vert:j0,meshphysical_frag:tx,meshtoon_vert:ex,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:lx},Rt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ti={basic:{uniforms:sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:sn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:sn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:sn([Rt.points,Rt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:sn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:sn([Rt.common,Rt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:sn([Rt.sprite,Rt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:sn([Rt.common,Rt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:sn([Rt.lights,Rt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ti.physical={uniforms:sn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var tl={r:0,b:0,g:0},cx=new Se,Fd=new Zt;Fd.set(-1,0,0,0,1,0,0,0,1);function hx(i,t,e,n,s,r){let a=new he(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function f(v){let M=!1,y=p(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){let y=p(M);y&&y.isCubeTexture?(c===void 0&&(c=new ke(new Ci(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:es(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fd),c.material.toneMapped=oe.getTransfer(y.colorSpace)!==ve,(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ke(new Ri(2,2),new Kn({name:"BackgroundMaterial",uniforms:es(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=oe.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(tl,Hc(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:f,addToRenderList:x,dispose:g}}function ux(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(C,P,D,I,F){let z=!1,G=h(C,I,D,P);r!==G&&(r=G,c(r.object)),z=p(C,I,D,F),z&&f(C,I,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(C,P,D,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,P,D,I){let F=I.wireframe===!0,z=n[P.id];z===void 0&&(z={},n[P.id]=z);let G=C.isInstancedMesh===!0?C.id:0,j=z[G];j===void 0&&(j={},z[G]=j);let Y=j[D.id];Y===void 0&&(Y={},j[D.id]=Y);let Q=Y[F];return Q===void 0&&(Q=d(l()),Y[F]=Q),Q}function d(C){let P=[],D=[],I=[];for(let F=0;F<e;F++)P[F]=0,D[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:I,object:C,attributes:{},index:null}}function p(C,P,D,I){let F=r.attributes,z=P.attributes,G=0,j=D.getAttributes();for(let Y in j)if(j[Y].location>=0){let U=F[Y],B=z[Y];if(B===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),U===void 0||U.attribute!==B||B&&U.data!==B.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function f(C,P,D,I){let F={},z=P.attributes,G=0,j=D.getAttributes();for(let Y in j)if(j[Y].location>=0){let U=z[Y];U===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(U=C.instanceColor));let B={};B.attribute=U,U&&U.data&&(B.data=U.data),F[Y]=B,G++}r.attributes=F,r.attributesNum=G,r.index=I}function x(){let C=r.newAttributes;for(let P=0,D=C.length;P<D;P++)C[P]=0}function m(C){g(C,0)}function g(C,P){let D=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;D[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),F[C]!==P&&(i.vertexAttribDivisor(C,P),F[C]=P)}function v(){let C=r.newAttributes,P=r.enabledAttributes;for(let D=0,I=P.length;D<I;D++)P[D]!==C[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function M(C,P,D,I,F,z,G){G===!0?i.vertexAttribIPointer(C,P,D,F,z):i.vertexAttribPointer(C,P,D,I,F,z)}function y(C,P,D,I){x();let F=I.attributes,z=D.getAttributes(),G=P.defaultAttributeValues;for(let j in z){let Y=z[j];if(Y.location>=0){let Q=F[j];if(Q===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let U=Q.normalized,B=Q.itemSize,et=t.get(Q);if(et===void 0)continue;let H=et.buffer,st=et.type,it=et.bytesPerElement,W=st===i.INT||st===i.UNSIGNED_INT||Q.gpuType===vo;if(Q.isInterleavedBufferAttribute){let J=Q.data,ft=J.isInterleavedBuffer===!0?J.stride:J.itemSize,dt=Q.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let lt=0;lt<Y.locationSize;lt++)g(Y.location+lt,J.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let lt=0;lt<Y.locationSize;lt++)m(Y.location+lt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let lt=0;lt<Y.locationSize;lt++)M(Y.location+lt,B/Y.locationSize,st,U,ft*it,(dt+B/Y.locationSize*lt)*it,W)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<Y.locationSize;J++)g(Y.location+J,Q.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<Y.locationSize;J++)m(Y.location+J);i.bindBuffer(i.ARRAY_BUFFER,H);for(let J=0;J<Y.locationSize;J++)M(Y.location+J,B/Y.locationSize,st,U,B*it,B/Y.locationSize*J*it,W)}}else if(G!==void 0){let U=G[j];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(Y.location,U);break;case 3:i.vertexAttrib3fv(Y.location,U);break;case 4:i.vertexAttrib4fv(Y.location,U);break;default:i.vertexAttrib1fv(Y.location,U)}}}}v()}function b(){R();for(let C in n){let P=n[C];for(let D in P){let I=P[D];for(let F in I){let z=I[F];for(let G in z)u(z[G].object),delete z[G];delete I[F]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let D in P){let I=P[D];for(let F in I){let z=I[F];for(let G in z)u(z[G].object),delete z[G];delete I[F]}}delete n[C.id]}function _(C){for(let P in n){let D=n[P];for(let I in D){let F=D[I];if(F[C.id]===void 0)continue;let z=F[C.id];for(let G in z)u(z[G].object),delete z[G];delete F[C.id]}}}function w(C){for(let P in n){let D=n[P],I=C.isInstancedMesh===!0?C.id:0,F=D[I];if(F!==void 0){for(let z in F){let G=F[z];for(let j in G)u(G[j].object),delete G[j];delete F[z]}delete D[I],Object.keys(D).length===0&&delete n[P]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function dx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Cn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==An&&_!==Tn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:S}}function px(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let f=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||f===null||f.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=u(f,d,M,p);for(let b=0;b!==M;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,f){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=p;M!==x;++M,y+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Dr=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Ji});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Ve),new Cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},fd=256,mx=3,gx=20,Ud=256,Od=16,xx=3,vx=new X,_x=new he,nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new ke(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=vx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(_x));let m=new Cs(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fd,ld(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===Ls?this._setSize(t.image.length===0?fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pd(t,!1,!1),n=Math.log2(t)-mx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ji||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=md()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yx(),this._integrationMaterial=Mx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Od);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-xx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ud*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function pd(i,t,e){return new Dr(i,{minFilter:Hn,generateMipmaps:t,type:En,colorSpace:Yi,depthBuffer:e})}function Fr(i,t,e){return new Kn({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:hn,blending:Ji,depthTest:!1,depthWrite:!1})}function yx(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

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
	`)}function Mx(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Od}},`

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
	`)}function Sx(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gx}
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
	`)}function md(){return Fr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gd(){return Fr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===mo||p===go)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Dr(f.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===mo||p===go,x=p===ji||p===Ls;if(f||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new nl(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return f&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new nl(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,p){return p===mo?d.mapping=ji:p===go&&(d.mapping=Ls),d}function l(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function wx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&nr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ax(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(f){let x=f.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function h(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?cr:lr,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,R=0;w<v;w+=3){let E=_[w+0],C=_[w+1],P=_[w+2];b[R++]=E,b[R++]=C,b[R++]=C,b[R++]=P,b[R++]=P,b[R++]=E}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){let R=_+0,E=_+1,C=_+2;b[w++]=R,b[w++]=E,b[w++]=E,b[w++]=C,b[w++]=C,b[w++]=R}}y.version=g;let S=r.get(f);S&&t.remove(S),r.set(f,y)}function d(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&h(f)}else h(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Tx(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*a,p),e.update(d,n,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cx(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*h),_=new or(S,y,b,h);_.type=Tn,_.needsUpdate=!0;let w=M*4;for(let E=0;E<h;E++){let C=m[E],P=g[E],D=v[E],I=y*b*4*E;for(let F=0;F<C.count;F++){let z=F*w;p===!0&&(s.fromBufferAttribute(C,F),S[I+z+0]=s.x,S[I+z+1]=s.y,S[I+z+2]=s.z,S[I+z+3]=0),f===!0&&(s.fromBufferAttribute(P,F),S[I+z+4]=s.x,S[I+z+5]=s.y,S[I+z+6]=s.z,S[I+z+7]=0),x===!0&&(s.fromBufferAttribute(D,F),S[I+z+8]=s.x,S[I+z+9]=s.y,S[I+z+10]=s.z,S[I+z+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new ee(y,b)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Px={[Sc]:"LINEAR_TONE_MAPPING",[bc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function Ix(i,t,e,n,s,r){let a=new Be(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Le;u.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let h=new bn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ke(u,h),p=new Ni(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(b,S){a.setSize(b,S),o!==null&&o.setSize(b,S),l!==null&&l.setSize(b,S);for(let _=0;_<M.length;_++){let w=M[_];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let S=a.width,_=a.height;M.length>0&&o===null&&(o=new Be(S,_,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new Be(S,_,{type:En,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Dn(S,_),r===!0&&(c.format=ui,c.type=ts)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<M.length;R++){let E=M[R];E.setSize&&E.setSize(S,_),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,S){if(m||b.toneMapping===Fn&&M.length===0)return!1;if(v=S,S!==null){let _=S.width,w=S.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Fn,!0},this.hasRenderPass=function(){return y},this.end=function(b,S){b.toneMapping=g,m=!0;let _=a,w=o;for(let R=0;R<M.length;R++){let E=M[R];E.enabled!==!1&&(E.render(b,w,_,S),E.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(f!==b.outputColorSpace||x!==b.toneMapping){f=b.outputColorSpace,x=b.toneMapping,h.defines={},oe.getTransfer(f)===ve&&(h.defines.SRGB_TRANSFER="");let R=Px[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Bd=new cn,kd=new Dn(1,1),zd=new pr(1),Vd=new or,Gd=new Xa,Hd=new dr,xd=[],vd=[],_d=new Float32Array(16),yd=new Float32Array(9),Md=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),He(e,n)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),He(e,n)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),He(e,n)}}function kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function rl(i){return i.version===0&&(i.compareFunction=kc,i.needsUpdate=!0),i}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(kd):r=Bd,e.setTexture2D(t||r,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gd,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(zd):r=Hd,e.setTextureCube(t||r,s)}function Jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vd,s)}function Kx(i){switch(i){case 5126:return Lx;case 35664:return Nx;case 35665:return Dx;case 35666:return Fx;case 35674:return Ux;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return kx;case 35667:case 35671:return zx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Hx;case 36294:return Wx;case 36295:return qx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}function Qx(i,t){i.uniform1fv(this.addr,t)}function jx(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rv(i,t){i.uniform1iv(this.addr,t)}function av(i,t){i.uniform2iv(this.addr,t)}function ov(i,t){i.uniform3iv(this.addr,t)}function lv(i,t){i.uniform4iv(this.addr,t)}function cv(i,t){i.uniform1uiv(this.addr,t)}function hv(i,t){i.uniform2uiv(this.addr,t)}function uv(i,t){i.uniform3uiv(this.addr,t)}function dv(i,t){i.uniform4uiv(this.addr,t)}function fv(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(kd):a=Bd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function pv(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gd,r[a])}function mv(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(zd):a=Hd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gv(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vd,r[a])}function xv(i){switch(i){case 5126:return Qx;case 35664:return jx;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kx(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function Sd(i,t){i.seq.push(t),i.map[t.id]=t}function vv(i,t,e){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),a=Yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sd(e,c===void 0?new Zc(o,i,t):new Jc(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Kc(o),Sd(e,h)),e=h}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _v=37297,yv=0;function Mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wd=new Zt;function Sv(i){oe._getMatrix(wd,oe.workingColorSpace,i);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mv(i.getShaderSource(t),o)}else return r}function bv(i,t){let e=Sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[Sc]:"Linear",[bc]:"Reinhard",[wc]:"Cineon",[Ac]:"ACESFilmic",[Ec]:"AgX",[Cc]:"Neutral",[Tc]:"Custom"};function Av(i,t){let e=wv[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new X;function Tv(){oe.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Cv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Nr(i){return i!==""}function Td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(Pv,Iv)}function Iv(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qc(e)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(i){return i.replace(Lv,Nv)}function Nv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Dv={[Mr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function Fv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uv={[Ls]:"ENVMAP_MODE_REFRACTION"};function Ov(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function zv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ov(e),h=kv(e),d=Ev(e),p=Cv(r),f=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Nr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Nr).join(`
`),m.length>0&&(m+=`
`)):(x=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),m=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,bv("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),a=Qc(a),a=Td(a,e),a=Ed(a,e),o=Qc(o),o=Td(o,e),o=Ed(o,e),a=Cd(a),o=Cd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Un?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Un?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,y=bd(s,s.VERTEX_SHADER,v),b=bd(s,s.FRAGMENT_SHADER,M);s.attachShader(f,y),s.attachShader(f,b),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function S(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(f)||"",P=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(b)||"",I=C.trim(),F=P.trim(),z=D.trim(),G=!0,j=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,y,b);else{let Y=Ad(s,y,"vertex"),Q=Ad(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+Y+`
`+Q)}else I!==""?Xt("WebGLProgram: Program Info Log:",I):(F===""||z==="")&&(j=!1);j&&(E.diagnostics={runnable:G,programLog:I,vertexShader:{log:F,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(y),s.deleteShader(b),_=new Ds(s,f),w=Rv(s,f)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,_v)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=b,this}var Vv=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new th(t),e.set(t,n)),n}},th=class{constructor(t){this.id=Vv++,this.code=t,this.usedTimes=0}};function Gv(i){return i===Di||i===Cr||i===Rr}function Hv(i,t,e,n,s,r){let a=new As,o=new jc,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,w,R,E,C,P){let D=E.fog,I=C.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||F,z),j=d[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,U=Q!==void 0?Q.length:0,B=0;I.morphAttributes.position!==void 0&&(B=1),I.morphAttributes.normal!==void 0&&(B=2),I.morphAttributes.color!==void 0&&(B=3);let et,H,st,it;if(j){let Ct=ti[j];et=Ct.vertexShader,H=Ct.fragmentShader}else{et=_.vertexShader,H=_.fragmentShader;let Ct=o.getVertexShaderStage(_),_e=o.getFragmentShaderStage(_);o.update(_,Ct,_e),st=Ct.id,it=_e.id}let W=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ft=C.isInstancedMesh===!0,dt=C.isBatchedMesh===!0,lt=!!_.map,ut=!!_.matcap,vt=!!G,ht=vt&&G.isPMREMTexture===!0,Ot=!!_.aoMap,Et=!!_.lightMap,qt=!!_.bumpMap&&_.wireframe===!1,It=!!_.normalMap,Jt=!!_.displacementMap,kt=!!_.emissiveMap,Yt=!!_.metalnessMap,Me=!!_.roughnessMap,le=_.anisotropy>0,V=_.clearcoat>0,Ee=_.diffuseRoughness>0,Dt=_.dispersion>0,Gt=_.retroreflectivity>0,gt=_.iridescence>0,jt=_.sheen>0,Lt=_.transmission>0,zt=le&&!!_.anisotropyMap,N=V&&!!_.clearcoatMap,A=V&&!!_.clearcoatNormalMap,$=V&&!!_.clearcoatRoughnessMap,pt=Ee&&!!_.diffuseRoughnessMap,ct=gt&&!!_.iridescenceMap,yt=gt&&!!_.iridescenceThicknessMap,At=jt&&!!_.sheenColorMap,rt=jt&&!!_.sheenRoughnessMap,at=!!_.specularMap,St=!!_.specularColorMap,O=!!_.specularIntensityMap,ot=Lt&&!!_.transmissionMap,nt=Lt&&!!_.thicknessMap,bt=!!_.gradientMap,_t=!!_.alphaMap,Mt=_.alphaTest>0,Vt=!!_.alphaHash,te=!!_.extensions,mt=Fn;_.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Ht=ht?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Qt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:H,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:it,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:dt,batchingColor:dt&&C._colorsTexture!==null,instancing:ft,instancingColor:ft&&C.instanceColor!==null,instancingMorph:ft&&C.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:lt,matcap:ut,envMap:vt,envMapMode:vt&&G.mapping,envMapPMREM:ht,envMapMaxLod:ht?Ht.length-1:null,envMapSize:ht?Ht[0].width:null,aoMap:Ot,lightMap:Et,bumpMap:qt,normalMap:It,displacementMap:Jt,emissiveMap:kt,normalMapObjectSpace:It&&_.normalMapType===Ju,normalMapTangentSpace:It&&_.normalMapType===Oc,packedNormalMap:It&&_.normalMapType===Oc&&Gv(_.normalMap.format),metalnessMap:Yt,roughnessMap:Me,anisotropy:le,anisotropyMap:zt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Ee,diffuseRoughnessMap:pt,dispersion:Dt,retroreflection:Gt,iridescence:gt,iridescenceMap:ct,iridescenceThicknessMap:yt,sheen:jt,sheenColorMap:At,sheenRoughnessMap:rt,specularMap:at,specularColorMap:St,specularIntensityMap:O,transmission:Lt,transmissionMap:ot,thicknessMap:nt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===Ps&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Mt,alphaHash:Vt,combine:_.combine,mapUv:lt&&p(_.map.channel),aoMapUv:Ot&&p(_.aoMap.channel),lightMapUv:Et&&p(_.lightMap.channel),bumpMapUv:qt&&p(_.bumpMap.channel),normalMapUv:It&&p(_.normalMap.channel),displacementMapUv:Jt&&p(_.displacementMap.channel),emissiveMapUv:kt&&p(_.emissiveMap.channel),metalnessMapUv:Yt&&p(_.metalnessMap.channel),roughnessMapUv:Me&&p(_.roughnessMap.channel),anisotropyMapUv:zt&&p(_.anisotropyMap.channel),clearcoatMapUv:N&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(_.sheenRoughnessMap.channel),specularMapUv:at&&p(_.specularMap.channel),specularColorMapUv:St&&p(_.specularColorMap.channel),specularIntensityMapUv:O&&p(_.specularIntensityMap.channel),transmissionMapUv:ot&&p(_.transmissionMap.channel),thicknessMapUv:nt&&p(_.thicknessMap.channel),alphaMapUv:_t&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(It||le),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(lt||_t),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&It===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:B,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:P.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:lt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Je,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)w.push(R),w.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=d[_.type],R;if(w){let E=ti[w];R=hd.clone(E.uniforms)}else R=_.uniforms;return R}function M(_,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new zv(i,w,_,s),c.push(R),u.set(w,R)),R}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function Wv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,x,m,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,p,f,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,p,f,x,m,g);f.transmission>0?n.push(M):f.transparent===!0?s.push(M):e.push(M)}function c(d,p,f,x,m,g){let v=o(d,p,f,x,m,g);f.transmission>0?n.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function u(d,p){e.length>1&&e.sort(d||qv),n.length>1&&n.sort(p||Pd),s.length>1&&s.sort(p||Pd)}function h(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Xv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Id,i.set(n,[a])):s>=r.length?(a=new Id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new he};break;case"SpotLight":e={position:new X,direction:new X,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zv=0;function Jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kv(i){let t=new Yv,e=$v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Se,a=new Se;function o(c){let u=0,h=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let p=0,f=0,x=0,m=0,g=0,v=0,M=0,y=0,b=0,S=0,_=0,w=0,R=0,E=0;c.sort(Jv);for(let P=0,D=c.length;P<D;P++){let I=c[P],F=I.color,z=I.intensity,G=I.distance,j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Di?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*z,h+=F.g*z,d+=F.b*z;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],z);E++}else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,U=e.get(I);U.shadowIntensity=Q.intensity,U.shadowBias=Q.bias,U.shadowNormalBias=Q.normalBias,U.shadowRadius=Q.radius,U.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[f]=U,n.sunShadowMap[f]=j;let B=Q.getViewportCount();for(let et=0;et<B;et++)n.sunShadowMatrix[x+et]=Q.getMatrix(et),n.sunShadowCascade[x+et]=Q._cascadeData[et];x+=B,f++}n.sun[p]=Y,p++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,U=e.get(I);U.shadowIntensity=Q.intensity,U.shadowBias=Q.bias,U.shadowNormalBias=Q.normalBias,U.shadowRadius=Q.radius,U.shadowMapSize=Q.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=Y,m++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(F).multiplyScalar(z),Y.distance=G,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[v]=Y;let Q=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=Q.matrix,I.castShadow){let U=e.get(I);U.shadowIntensity=Q.intensity,U.shadowBias=Q.bias,U.shadowNormalBias=Q.normalBias,U.shadowRadius=Q.radius,U.shadowMapSize=Q.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=j,_++}v++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(F).multiplyScalar(z),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=Y,M++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let Q=I.shadow,U=e.get(I);U.shadowIntensity=Q.intensity,U.shadowBias=Q.bias,U.shadowNormalBias=Q.normalBias,U.shadowRadius=Q.radius,U.shadowMapSize=Q.mapSize,U.shadowCameraNear=Q.camera.near,U.shadowCameraFar=Q.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(z),Y.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[y]=Y,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==f||C.numDirectionalShadows!==b||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,C.sunLength=p,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=f,C.numDirectionalShadows=b,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=E,n.version=Zv++)}function l(c,u){let h=0,d=0,p=0,f=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(y.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ld(i){let t=new Kv(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ld(i),t.set(s,[o])):r>=a.length?(o=new Ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,e_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],n_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Nd=new Se,Lr=new X,$c=new X;function i_(i,t,e){let n=new Zi,s=new ee,r=new ee,a=new pe,o=new to,l=new eo,c={},u=e.maxTextureSize,h={[Qn]:hn,[hn]:Qn,[Je]:Je},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:jv,fragmentShader:t_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Le;f.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Pu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=S.length;I<F;I++){let z=S[I],G=z.shadow;if(G===void 0){Xt("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Rs){if(z.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Be(s.x,s.y,{format:Di,type:En,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new Dn(s.x,s.y,Tn),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=ci,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye}else z.isPointLight?(G.map=new Dr(s.x),G.map.depthTexture=new pr(s.x,vn)):(G.map=new Be(s.x,s.y),G.map.depthTexture=new Dn(s.x,s.y,vn)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=ci,this.type===Mr?(G.map.depthTexture.compareFunction=Y?Bc:Pr,G.map.depthTexture.minFilter=Ve,G.map.depthTexture.magFilter=Ve):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,w);let U=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let B=0;B<Q;B++){let et=G.getCamera(B);if(z.isPointLight){let H=G.camera,st=G.matrix,it=z.distance||H.far;it!==H.far&&(H.far=it,H.updateProjectionMatrix()),Lr.setFromMatrixPosition(z.matrixWorld),H.position.copy(Lr),$c.copy(H.position),$c.add(e_[B]),H.up.copy(n_[B]),H.lookAt($c),H.updateMatrixWorld(),st.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Nd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Nd,H.coordinateSystem,H.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,B),i.clear();else{B===0&&(i.setRenderTarget(G.map),i.clear());let H=G.getViewport(B);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),P.viewport(a)}n=G.getFrustum(B),y(_,w,et,z,U,this.type)}G.isPointLightShadow!==!0&&this.type===Rs&&v(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,C)};function v(S,_){let w=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Be(s.x,s.y,{format:Di,type:En}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,w,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,w,p,x,null)}function M(S,_,w,R){let E=null,C=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=E.uuid,D=_.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let F=I[D];F===void 0&&(F=E.clone(),I[D]=F,_.addEventListener("dispose",b)),E=F}if(E.visible=_.visible,E.wireframe=_.wireframe,R===Rs?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:h[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=w}return E}function y(S,_,w,R,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Rs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=t.update(S),F=S.material;if(Array.isArray(F)){let z=I.groups;for(let G=0,j=z.length;G<j;G++){let Y=z[G],Q=F[Y.materialIndex];if(Q&&Q.visible){let U=M(S,Q,R,C);S.onBeforeShadow(i,S,_,w,I,U,Y),i.renderBufferDirect(w,null,I,U,S,Y),S.onAfterShadow(i,S,_,w,I,U,Y)}}}else if(F.visible){let z=M(S,F,R,C);S.onBeforeShadow(i,S,_,w,I,z,null),i.renderBufferDirect(w,null,I,z,S,null),S.onAfterShadow(i,S,_,w,I,z,null)}}let D=S.children;for(let I=0,F=D.length;I<F;I++)y(D[I],_,w,R,E,C)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let R=c[w],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function s_(i,t){function e(){let O=!1,ot=new pe,nt=null,bt=new pe(0,0,0,0);return{setMask:function(_t){nt!==_t&&!O&&(i.colorMask(_t,_t,_t,_t),nt=_t)},setLocked:function(_t){O=_t},setClear:function(_t,Mt,Vt,te,mt){mt===!0&&(_t*=te,Mt*=te,Vt*=te),ot.set(_t,Mt,Vt,te),bt.equals(ot)===!1&&(i.clearColor(_t,Mt,Vt,te),bt.copy(ot))},reset:function(){O=!1,nt=null,bt.set(-1,0,0,0)}}}function n(){let O=!1,ot=!1,nt=null,bt=null,_t=null;return{setReversed:function(Mt){if(ot!==Mt){let Vt=t.get("EXT_clip_control");Mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),ot=Mt;let te=_t;_t=null,this.setClear(te)}},getReversed:function(){return ot},setTest:function(Mt){Mt?J(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!O&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if(ot&&(Mt=od[Mt]),bt!==Mt){switch(Mt){case Da:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,ot&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){O=!1,nt=null,bt=null,_t=null,ot=!1}}}function s(){let O=!1,ot=null,nt=null,bt=null,_t=null,Mt=null,Vt=null,te=null,mt=null;return{setTest:function(Ht){O||(Ht?J(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Ht){ot!==Ht&&!O&&(i.stencilMask(Ht),ot=Ht)},setFunc:function(Ht,Qt,Ct){(nt!==Ht||bt!==Qt||_t!==Ct)&&(i.stencilFunc(Ht,Qt,Ct),nt=Ht,bt=Qt,_t=Ct)},setOp:function(Ht,Qt,Ct){(Mt!==Ht||Vt!==Qt||te!==Ct)&&(i.stencilOp(Ht,Qt,Ct),Mt=Ht,Vt=Qt,te=Ct)},setLocked:function(Ht){O=Ht},setClear:function(Ht){mt!==Ht&&(i.clearStencil(Ht),mt=Ht)},reset:function(){O=!1,ot=null,nt=null,bt=null,_t=null,Mt=null,Vt=null,te=null,mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,f=[],x=null,m=!1,g=null,v=null,M=null,y=null,b=null,S=null,_=null,w=new he(0,0,0),R=0,E=!1,C=null,P=null,D=null,I=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=j>=2);let Q=null,U={},B=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),H=new pe().fromArray(B),st=new pe().fromArray(et);function it(O,ot,nt,bt){let _t=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(O,Mt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<nt;Vt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ot+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Mt}let W={};W[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Ms),qt(!1),It(xc),J(i.CULL_FACE),Ot(Ji);function J(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function ft(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function dt(O,ot){return d[O]!==ot?(i.bindFramebuffer(O,ot),d[O]=ot,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function lt(O,ot){let nt=f,bt=!1;if(O){nt=p.get(ot),nt===void 0&&(nt=[],p.set(ot,nt));let _t=O.textures;if(nt.length!==_t.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Vt=_t.length;Mt<Vt;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=_t.length,bt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(nt)}function ut(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let vt={[Qi]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Lu]:i.FUNC_REVERSE_SUBTRACT};vt[Nu]=i.MIN,vt[Du]=i.MAX;let ht={[po]:i.ZERO,[Gn]:i.ONE,[Fu]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[Is]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(O,ot,nt,bt,_t,Mt,Vt,te,mt,Ht){if(O===Ji){m===!0&&(ft(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),O!==Ki){if(O!==g||Ht!==E){if((v!==Qi||b!==Qi)&&(i.blendEquation(i.FUNC_ADD),v=Qi,b=Qi),Ht)switch(O){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",O);break}else switch(O){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",O);break}M=null,y=null,S=null,_=null,w.set(0,0,0),R=0,g=O,E=Ht}return}_t=_t||ot,Mt=Mt||nt,Vt=Vt||bt,(ot!==v||_t!==b)&&(i.blendEquationSeparate(vt[ot],vt[_t]),v=ot,b=_t),(nt!==M||bt!==y||Mt!==S||Vt!==_)&&(i.blendFuncSeparate(ht[nt],ht[bt],ht[Mt],ht[Vt]),M=nt,y=bt,S=Mt,_=Vt),(te.equals(w)===!1||mt!==R)&&(i.blendColor(te.r,te.g,te.b,mt),w.copy(te),R=mt),g=O,E=!1}function Et(O,ot){O.side===Je?ft(i.CULL_FACE):J(i.CULL_FACE);let nt=O.side===hn;ot&&(nt=!nt),qt(nt),O.blending===Ps&&O.transparent===!1?Ot(Ji):Ot(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let bt=O.stencilWrite;o.setTest(bt),bt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),kt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(O){C!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),C=O)}function It(O){O!==Cu?(J(i.CULL_FACE),O!==P&&(O===xc?i.cullFace(i.BACK):O===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),P=O}function Jt(O){O!==D&&(G&&i.lineWidth(O),D=O)}function kt(O,ot,nt){O?(J(i.POLYGON_OFFSET_FILL),(I!==ot||F!==nt)&&(I=ot,F=nt,a.getReversed()&&(ot=-ot,nt=-nt),i.polygonOffset(ot,nt))):ft(i.POLYGON_OFFSET_FILL)}function Yt(O){O?J(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function Me(O){O===void 0&&(O=i.TEXTURE0+z-1),Q!==O&&(i.activeTexture(O),Q=O)}function le(O,ot,nt){nt===void 0&&(Q===null?nt=i.TEXTURE0+z-1:nt=Q);let bt=U[nt];bt===void 0&&(bt={type:void 0,texture:void 0},U[nt]=bt),(bt.type!==O||bt.texture!==ot)&&(Q!==nt&&(i.activeTexture(nt),Q=nt),i.bindTexture(O,ot||W[O]),bt.type=O,bt.texture=ot)}function V(){let O=U[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function gt(){try{i.texSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function zt(){try{i.texStorage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function N(){try{i.texStorage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function A(){try{i.texImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function $(){try{i.texImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function pt(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function ct(O,ot){h[O]!==ot&&(i.pixelStorei(O,ot),h[O]=ot)}function yt(O){H.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),H.copy(O))}function At(O){st.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),st.copy(O))}function rt(O,ot){let nt=c.get(ot);nt===void 0&&(nt=new WeakMap,c.set(ot,nt));let bt=nt.get(O);bt===void 0&&(bt=i.getUniformBlockIndex(ot,O.name),i.uniformBlockBinding(ot,bt,bt),nt.set(O,bt))}function at(O,ot,nt){let _t=c.get(ot).get(O);l[_t]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,nt),l[_t]=nt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,U={},d={},l={},p=new WeakMap,f=[],x=null,m=!1,g=null,v=null,M=null,y=null,b=null,S=null,_=null,w=new he(0,0,0),R=0,E=!1,C=null,P=null,D=null,I=null,F=null,H.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ft,bindFramebuffer:dt,drawBuffers:lt,useProgram:ut,setBlending:Ot,setMaterial:Et,setFlipSided:qt,setCullFace:It,setLineWidth:Jt,setPolygonOffset:kt,setScissorTest:Yt,activeTexture:Me,bindTexture:le,unbindTexture:V,compressedTexImage2D:Ee,compressedTexImage3D:Dt,texImage2D:A,texImage3D:$,pixelStorei:ct,getParameter:pt,updateUBOMapping:rt,uniformBlockBinding:at,texStorage2D:zt,texStorage3D:N,texSubImage2D:Gt,texSubImage3D:gt,compressedTexSubImage2D:jt,compressedTexSubImage3D:Lt,scissor:yt,viewport:At,reset:St}}function r_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,h=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(N=>f.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,A){return m?new OffscreenCanvas(N,A):ar("canvas")}function v(N,A,$){let pt=1,ct=zt(N);if((ct.width>$||ct.height>$)&&(pt=$/Math.max(ct.width,ct.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let yt=Math.floor(pt*ct.width),At=Math.floor(pt*ct.height);d===void 0&&(d=g(yt,At));let rt=A?g(yt,At):d;return rt.width=yt,rt.height=At,rt.getContext("2d").drawImage(N,0,0,yt,At),Xt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+yt+"x"+At+")."),rt}else return"data"in N&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),N;return N}function M(N){return N.generateMipmaps}function y(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,A,$,pt,ct,yt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let At;pt&&(At=t.get("EXT_texture_norm16"),At||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=A;if(A===i.RED&&($===i.FLOAT&&(rt=i.R32F),$===i.HALF_FLOAT&&(rt=i.R16F),$===i.UNSIGNED_BYTE&&(rt=i.R8),$===i.UNSIGNED_SHORT&&At&&(rt=At.R16_EXT),$===i.SHORT&&At&&(rt=At.R16_SNORM_EXT)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.R8UI),$===i.UNSIGNED_SHORT&&(rt=i.R16UI),$===i.UNSIGNED_INT&&(rt=i.R32UI),$===i.BYTE&&(rt=i.R8I),$===i.SHORT&&(rt=i.R16I),$===i.INT&&(rt=i.R32I)),A===i.RG&&($===i.FLOAT&&(rt=i.RG32F),$===i.HALF_FLOAT&&(rt=i.RG16F),$===i.UNSIGNED_BYTE&&(rt=i.RG8),$===i.UNSIGNED_SHORT&&At&&(rt=At.RG16_EXT),$===i.SHORT&&At&&(rt=At.RG16_SNORM_EXT)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RG8UI),$===i.UNSIGNED_SHORT&&(rt=i.RG16UI),$===i.UNSIGNED_INT&&(rt=i.RG32UI),$===i.BYTE&&(rt=i.RG8I),$===i.SHORT&&(rt=i.RG16I),$===i.INT&&(rt=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),$===i.UNSIGNED_INT&&(rt=i.RGB32UI),$===i.BYTE&&(rt=i.RGB8I),$===i.SHORT&&(rt=i.RGB16I),$===i.INT&&(rt=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),$===i.UNSIGNED_INT&&(rt=i.RGBA32UI),$===i.BYTE&&(rt=i.RGBA8I),$===i.SHORT&&(rt=i.RGBA16I),$===i.INT&&(rt=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_SHORT&&At&&(rt=At.RGB16_EXT),$===i.SHORT&&At&&(rt=At.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),A===i.RGBA){let at=yt?sr:oe.getTransfer(ct);$===i.FLOAT&&(rt=i.RGBA32F),$===i.HALF_FLOAT&&(rt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(rt=at===ve?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&At&&(rt=At.RGBA16_EXT),$===i.SHORT&&At&&(rt=At.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(N,A){let $;return N?A===null||A===vn||A===ts?$=i.DEPTH24_STENCIL8:A===Tn?$=i.DEPTH32F_STENCIL8:A===Ns&&($=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===vn||A===ts?$=i.DEPTH_COMPONENT24:A===Tn?$=i.DEPTH_COMPONENT32F:A===Ns&&($=i.DEPTH_COMPONENT16),$}function w(N,A){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ye&&N.minFilter!==Ve?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function R(N){let A=new WeakRef(N);n.get(N).__ref=A,f.add(A),x.register(N,A,A)}function E(N){let A=n.get(N).__ref;A!==void 0&&(f.delete(A),x.unregister(A))}function C(N){D(N.target)}function P(N){I(N.target)}function D(N){N.removeEventListener("dispose",C),E(N),z(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function I(N){N.removeEventListener("dispose",P),E(N),j(N)}function F(){for(let N of f){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):D(A))}f.clear(),h.clear()}function z(N){let A=n.get(N);if(A.__webglInit===void 0)return;let $=N.source,pt=p.get($);if(pt){let ct=pt[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(N),Object.keys(pt).length===0&&p.delete($)}n.remove(N)}function G(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let $=N.source,pt=p.get($);delete pt[A.__cacheKey],a.memory.textures--}function j(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=N.depthTexture;if($&&$.renderTarget===N&&D($),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(A.__webglFramebuffer[ct]))for(let yt=0;yt<A.__webglFramebuffer[ct].length;yt++)i.deleteFramebuffer(A.__webglFramebuffer[ct][yt]);else i.deleteFramebuffer(A.__webglFramebuffer[ct]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ct])}else{if(Array.isArray(A.__webglFramebuffer))for(let ct=0;ct<A.__webglFramebuffer.length;ct++)i.deleteFramebuffer(A.__webglFramebuffer[ct]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ct=0;ct<A.__webglColorRenderbuffer.length;ct++)A.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ct]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pt=N.textures;for(let ct=0,yt=pt.length;ct<yt;ct++){let At=n.get(pt[ct]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(pt[ct])}n.remove(N)}let Y=0;function Q(){Y=0}function U(){return Y}function B(N){Y=N}function et(){let N=Y;return N>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,N}function H(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function st(N,A){let $=n.get(N);if(N.isVideoTexture&&jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let pt=N.image;if(pt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et($,N,A);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function it(N,A){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){Et($,N,A);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function W(N,A){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){Et($,N,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function J(N,A){let $=n.get(N);if(N.version>0&&$.__version!==N.version){qt($,N,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let ft={[Ss]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},dt={[Ye]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},lt={[Qu]:i.NEVER,[kc]:i.ALWAYS,[ju]:i.LESS,[Pr]:i.LEQUAL,[td]:i.EQUAL,[Bc]:i.GEQUAL,[ed]:i.GREATER,[nd]:i.NOTEQUAL};function ut(N,A){if(A.type===Tn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ve||A.magFilter===xo||A.magFilter===br||A.magFilter===Hn||A.minFilter===Ve||A.minFilter===xo||A.minFilter===br||A.minFilter===Hn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,ft[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ft[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ft[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,dt[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,dt[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ye||A.minFilter!==br&&A.minFilter!==Hn||A.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function vt(N,A){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",C),R(A));let pt=A.source,ct=p.get(pt);ct===void 0&&(ct={},p.set(pt,ct));let yt=H(A);if(yt!==N.__cacheKey){ct[yt]===void 0&&(ct[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ct[yt].usedTimes++;let At=ct[N.__cacheKey];At!==void 0&&(ct[N.__cacheKey].usedTimes--,At.usedTimes===0&&G(A)),N.__cacheKey=yt,N.__webglTexture=ct[yt].texture}return $}function ht(N,A,$){return Math.floor(Math.floor(N/$)/A)}function Ot(N,A,$,pt){let yt=N.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,pt,A.data);else{yt.sort((O,ot)=>O.start-ot.start);let At=0;for(let O=1;O<yt.length;O++){let ot=yt[At],nt=yt[O],bt=ot.start+ot.count,_t=ht(nt.start,A.width,4),Mt=ht(ot.start,A.width,4);nt.start<=bt+1&&_t===Mt&&ht(nt.start+nt.count-1,A.width,4)===_t?ot.count=Math.max(ot.count,nt.start+nt.count-ot.start):(++At,yt[At]=nt)}yt.length=At+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let O=0,ot=yt.length;O<ot;O++){let nt=yt[O],bt=Math.floor(nt.start/4),_t=Math.ceil(nt.count/4),Mt=bt%A.width,Vt=Math.floor(bt/A.width),te=_t,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Vt,te,mt,$,pt,A.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function Et(N,A,$){let pt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=i.TEXTURE_3D);let ct=vt(N,A),yt=A.source;e.bindTexture(pt,N.__webglTexture,i.TEXTURE0+$);let At=n.get(yt);if(yt.version!==At.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let mt=oe.getPrimaries(oe.workingColorSpace),Ht=A.colorSpace===di?null:oe.getPrimaries(A.colorSpace),Qt=A.colorSpace===di||mt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let at=v(A.image,!1,s.maxTextureSize);at=Lt(A,at);let St=r.convert(A.format,A.colorSpace),O=r.convert(A.type),ot=S(A.internalFormat,St,O,A.normalized,A.colorSpace,A.isVideoTexture);ut(pt,A);let nt,bt=A.mipmaps,_t=A.isVideoTexture!==!0,Mt=At.__version===void 0||ct===!0,Vt=yt.dataReady,te=w(A,at);if(A.isDepthTexture)ot=_(A.format===ui,A.type),Mt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,ot,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ot,at.width,at.height,0,St,O,null));else if(A.isDataTexture)if(bt.length>0){_t&&Mt&&e.texStorage2D(i.TEXTURE_2D,te,ot,bt[0].width,bt[0].height);for(let mt=0,Ht=bt.length;mt<Ht;mt++)nt=bt[mt],_t?Vt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,O,nt.data):e.texImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,St,O,nt.data);A.generateMipmaps=!1}else _t?(Mt&&e.texStorage2D(i.TEXTURE_2D,te,ot,at.width,at.height),Vt&&Ot(A,at,St,O)):e.texImage2D(i.TEXTURE_2D,0,ot,at.width,at.height,0,St,O,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_t&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,ot,bt[0].width,bt[0].height,at.depth);for(let mt=0,Ht=bt.length;mt<Ht;mt++)if(nt=bt[mt],A.format!==Cn)if(St!==null)if(_t){if(Vt)if(A.layerUpdates.size>0){let Qt=Xc(nt.width,nt.height,A.format,A.type);for(let Ct of A.layerUpdates){let _e=nt.data.subarray(Ct*Qt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*Qt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ct,nt.width,nt.height,1,St,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,at.depth,St,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ot,nt.width,nt.height,at.depth,0,nt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,at.depth,St,O,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ot,nt.width,nt.height,at.depth,0,St,O,nt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{_t&&Mt&&e.texStorage2D(i.TEXTURE_2D,te,ot,bt[0].width,bt[0].height);for(let mt=0,Ht=bt.length;mt<Ht;mt++)nt=bt[mt],A.format!==Cn?St!==null?_t?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,nt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Vt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,O,nt.data):e.texImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,St,O,nt.data)}else if(A.isDataArrayTexture)if(_t){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,ot,at.width,at.height,at.depth),Vt)if(A.layerUpdates.size>0){let mt=Xc(at.width,at.height,A.format,A.type);for(let Ht of A.layerUpdates){let Qt=at.data.subarray(Ht*mt/at.data.BYTES_PER_ELEMENT,(Ht+1)*mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,at.width,at.height,1,St,O,Qt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,O,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,at.width,at.height,at.depth,0,St,O,at.data);else if(A.isData3DTexture)_t?(Mt&&e.texStorage3D(i.TEXTURE_3D,te,ot,at.width,at.height,at.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,O,at.data)):e.texImage3D(i.TEXTURE_3D,0,ot,at.width,at.height,at.depth,0,St,O,at.data);else if(A.isFramebufferTexture){if(Mt)if(_t)e.texStorage2D(i.TEXTURE_2D,te,ot,at.width,at.height);else{let mt=at.width,Ht=at.height;for(let Qt=0;Qt<te;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,ot,mt,Ht,0,St,O,null),mt>>=1,Ht>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),at.parentNode!==mt){mt.appendChild(at),h.add(A),mt.onpaint=Ht=>{let Qt=Ht.changedElements;for(let Ct of h)Qt.includes(Ct.image)&&(Ct.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let Qt=i.RGBA,Ct=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,Ct,_e,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(_t&&Mt){let mt=zt(bt[0]);e.texStorage2D(i.TEXTURE_2D,te,ot,mt.width,mt.height)}for(let mt=0,Ht=bt.length;mt<Ht;mt++)nt=bt[mt],_t?Vt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,St,O,nt):e.texImage2D(i.TEXTURE_2D,mt,ot,St,O,nt);A.generateMipmaps=!1}else if(_t){if(Mt){let mt=zt(at);e.texStorage2D(i.TEXTURE_2D,te,ot,mt.width,mt.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,O,at)}else e.texImage2D(i.TEXTURE_2D,0,ot,St,O,at);M(A)&&A.mipmapsAutoUpdate===!0&&y(pt),At.__version=yt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function qt(N,A,$){if(A.image.length!==6)return;let pt=vt(N,A),ct=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);let yt=n.get(ct);if(ct.version!==yt.__version||pt===!0){e.activeTexture(i.TEXTURE0+$);let At=oe.getPrimaries(oe.workingColorSpace),rt=A.colorSpace===di?null:oe.getPrimaries(A.colorSpace),at=A.colorSpace===di||At===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,ot=[];for(let Ct=0;Ct<6;Ct++)!St&&!O?ot[Ct]=v(A.image[Ct],!0,s.maxCubemapSize):ot[Ct]=O?A.image[Ct].image:A.image[Ct],ot[Ct]=Lt(A,ot[Ct]);let nt=ot[0],bt=r.convert(A.format,A.colorSpace),_t=r.convert(A.type),Mt=S(A.internalFormat,bt,_t,A.normalized,A.colorSpace),Vt=A.isVideoTexture!==!0,te=yt.__version===void 0||pt===!0,mt=ct.dataReady,Ht=w(A,nt);ut(i.TEXTURE_CUBE_MAP,A);let Qt;if(A.isDepthTexture){if(Mt=_(A.format===ui,A.type),te)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,nt.width,nt.height,0,bt,_t,null)}else if(St){Vt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Mt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){Qt=ot[Ct].mipmaps;for(let _e=0;_e<Qt.length;_e++){let We=Qt[_e];A.format!==Cn?bt!==null?Vt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,0,0,We.width,We.height,bt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,Mt,We.width,We.height,0,We.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,0,0,We.width,We.height,bt,_t,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,Mt,We.width,We.height,0,bt,_t,We.data)}}}else{if(Qt=A.mipmaps,Vt&&te){Qt.length>0&&Ht++;let Ct=zt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Mt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(O){Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ot[Ct].width,ot[Ct].height,bt,_t,ot[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,ot[Ct].width,ot[Ct].height,0,bt,_t,ot[Ct].data);for(let _e=0;_e<Qt.length;_e++){let vi=Qt[_e].image[Ct].image;Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,0,0,vi.width,vi.height,bt,_t,vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,Mt,vi.width,vi.height,0,bt,_t,vi.data)}}else{Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,bt,_t,ot[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,bt,_t,ot[Ct]);for(let _e=0;_e<Qt.length;_e++){let We=Qt[_e];Vt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,0,0,bt,_t,We.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,Mt,bt,_t,We.image[Ct])}}}M(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),yt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function It(N,A,$,pt,ct,yt){let At=r.convert($.format,$.colorSpace),rt=r.convert($.type),at=S($.internalFormat,At,rt,$.normalized,$.colorSpace),St=n.get(A),O=n.get($);if(O.__renderTarget=A,!St.__hasExternalTextures){let ot=Math.max(1,A.width>>yt),nt=Math.max(1,A.height>>yt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,yt,at,ot,nt,A.depth,0,At,rt,null):e.texImage2D(ct,yt,at,ot,nt,0,At,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,ct,O.__webglTexture,0,Gt(A)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,ct,O.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(N,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let pt=A.depthTexture,ct=pt&&pt.isDepthTexture?pt.type:null,yt=_(A.stencilBuffer,ct),At=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(A),yt,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(A),yt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,yt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,N)}else{let pt=A.textures;for(let ct=0;ct<pt.length;ct++){let yt=pt[ct],At=r.convert(yt.format,yt.colorSpace),rt=r.convert(yt.type),at=S(yt.internalFormat,At,rt,yt.normalized,yt.colorSpace);gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(A),at,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(A),at,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,at,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(N,A,$){let pt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(A.depthTexture);ct.__renderTarget=A;let yt=pt?A.depthTexture.image[0]:A.depthTexture.image;(!ct.__webglTexture||yt.width!==A.width||yt.height!==A.height)&&(yt.width=A.width,yt.height=A.height,A.depthTexture.needsUpdate=!0),pt?J(A.depthTexture,0):st(A.depthTexture,0);let At=ct.__webglTexture,rt=Gt(A),at=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,St=A.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ci)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,At,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,At,0);else if(A.depthTexture.format===ui)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,At,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(N){let A=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let pt=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){let ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",ct)};pt.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=pt}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let pt=0;pt<6;pt++)kt(A.__webglFramebuffer[pt],N,pt);else N.texture.mipmaps.length>0?kt(A.__webglFramebuffer[0],N,0):kt(A.__webglFramebuffer,N,0);else if($){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=i.createRenderbuffer(),Jt(A.__webglDepthbuffer[pt],N,!1);else{let ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Jt(A.__webglDepthbuffer,N,!1);else{let ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(N,A,$){let pt=n.get(N);A!==void 0&&It(pt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Yt(N)}function le(N){let A=N.texture,$=n.get(N),pt=n.get(A);N.addEventListener("dispose",P),R(N);let ct=N.textures,yt=N.isWebGLCubeRenderTarget===!0,At=ct.length>1;if(At||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=A.version,a.memory.textures++),yt){$.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(A.mipmaps.length>0){$.__webglFramebuffer[rt]=[];for(let at=0;at<A.mipmaps.length;at++)$.__webglFramebuffer[rt][at]=i.createFramebuffer()}else $.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let rt=0;rt<A.mipmaps.length;rt++)$.__webglFramebuffer[rt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(At)for(let rt=0,at=ct.length;rt<at;rt++){let St=n.get(ct[rt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&gt(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let rt=0;rt<ct.length;rt++){let at=ct[rt];$.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[rt]);let St=r.convert(at.format,at.colorSpace),O=r.convert(at.type),ot=S(at.internalFormat,St,O,at.normalized,at.colorSpace,N.isXRRenderTarget===!0),nt=Gt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ot,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,$.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),ut(i.TEXTURE_CUBE_MAP,A);for(let rt=0;rt<6;rt++)if(A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)It($.__webglFramebuffer[rt][at],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else It($.__webglFramebuffer[rt],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);M(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(At){for(let rt=0,at=ct.length;rt<at;rt++){let St=ct[rt],O=n.get(St),ot=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,O.__webglTexture),ut(ot,St),It($.__webglFramebuffer,N,St,i.COLOR_ATTACHMENT0+rt,ot,0),M(St)&&y(ot)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(rt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,pt.__webglTexture),ut(rt,A),A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)It($.__webglFramebuffer[at],N,A,i.COLOR_ATTACHMENT0,rt,at);else It($.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,rt,0);M(A)?y(rt):A.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Yt(N)}function V(N){let A=N.textures;for(let $=0,pt=A.length;$<pt;$++){let ct=A[$];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let yt=b(N),At=n.get(ct).__webglTexture;e.bindTexture(yt,At),y(yt),e.unbindTexture()}}}let Ee=[];function Dt(N){if(N.samples>0){if(gt(N)===!1){let A=N.textures,$=N.width,pt=N.height,ct=i.COLOR_BUFFER_BIT,yt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(N),rt=A.length>1;if(rt)for(let St=0;St<A.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<A.length;St++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let O=n.get(A[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,$,pt,0,0,$,pt,ct,i.NEAREST),l===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+St),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ee.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<A.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let O=n.get(A[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Gt(N){return Math.min(s.maxSamples,N.samples)}function gt(N){let A=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(N){let A=a.render.frame;u.get(N)!==A&&(u.set(N,A),N.update())}function Lt(N,A){let $=N.colorSpace,pt=N.format,ct=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Yi&&$!==di&&(oe.getTransfer($)===ve?(pt!==Cn||ct!==An)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",$)),A}function zt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=Q,this.getTextureUnits=U,this.setTextureUnits=B,this.setTexture2D=st,this.setTexture2DArray=it,this.setTexture3D=W,this.setTextureCube=J,this.rebindTextures=Me,this.setupRenderTarget=le,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=gt,this.dispose=F}function a_(i,t){function e(n,s=di){let r,a=oe.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===Cn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===Mo)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===So)return i.RG_INTEGER;if(n===bo)return i.RGBA_INTEGER;if(n===wr||n===Ar||n===Tr||n===Er)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Ao||n===To||n===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Cr||n===No)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Ro)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return r.COMPRESSED_R11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Cr)return r.COMPRESSED_RG11_EAC;if(n===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Do||n===Fo||n===Uo||n===Oo||n===Bo||n===ko||n===zo||n===Vo||n===Go||n===Ho||n===Wo||n===qo||n===Xo||n===Yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===Zo||n===Jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===Qo||n===Rr||n===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Kn({vertexShader:o_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new eh,g={},v=e.getContextAttributes(),M=null,y=null,b=[],S=[],_=new ee,w=null,R=null,E=new ln;E.viewport=new pe;let C=new ln;C.viewport=new pe;let P=[E,C],D=new fo,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let st=b[H];return st===void 0&&(st=new Ts,b[H]=st),st.getTargetRaySpace()},this.getControllerGrip=function(H){let st=b[H];return st===void 0&&(st=new Ts,b[H]=st),st.getGripSpace()},this.getHand=function(H){let st=b[H];return st===void 0&&(st=new Ts,b[H]=st),st.getHandSpace()};function z(H){let st=S.indexOf(H.inputSource);if(st===-1)return;let it=b[st];it!==void 0&&(it.update(H.inputSource,H.frame,c||a),it.dispatchEvent({type:H.type,data:H.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let H=0;H<b.length;H++){let st=S[H];st!==null&&(S[H]=null,b[H].disconnect(st))}I=null,F=null,m.reset();for(let H in g)delete g[H];if(t.setRenderTarget(M),p=null,d=null,h=null,s=null,y=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),R!==null){let H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,W=null,J=null;v.depth&&(J=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?ui:ci,W=v.stencil?ts:vn);let ft={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Be(d.textureWidth,d.textureHeight,{format:Cn,type:An,depthTexture:new Dn(d.textureWidth,d.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Be(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(H){for(let st=0;st<H.removed.length;st++){let it=H.removed[st],W=S.indexOf(it);W>=0&&(S[W]=null,b[W].disconnect(it))}for(let st=0;st<H.added.length;st++){let it=H.added[st],W=S.indexOf(it);if(W===-1){for(let ft=0;ft<b.length;ft++)if(ft>=S.length){S.push(it),W=ft;break}else if(S[ft]===null){S[ft]=it,W=ft;break}if(W===-1)break}let J=b[W];J&&J.connect(it)}}function Y(H,st){st===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(st.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let st=H.near,it=H.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(it=m.depthFar)),D.near=C.near=E.near=st,D.far=C.far=E.far=it,(I!==D.near||F!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,F=D.far),D.layers.mask=H.layers.mask|6,E.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let W=H.parent,J=D.cameras;Y(D,W);for(let ft=0;ft<J.length;ft++)Y(J[ft],W);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),Q(H,D,W)};function Q(H,st,it){it===null?H.matrix.copy(st.matrixWorld):(H.matrix.copy(it.matrixWorld),H.matrix.invert(),H.matrix.multiply(st.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(st.projectionMatrix),H.projectionMatrixInverse.copy(st.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ha*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(H){return g[H]};let U=null;function B(H,st){if(u=st.getViewerPose(c||a),f=st,u!==null){let it=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let W=!1;it.length!==D.cameras.length&&(D.cameras.length=0,W=!0);for(let lt=0;lt<it.length;lt++){let ut=it[lt],vt=null;if(p!==null)vt=p.getViewport(ut);else{let Ot=h.getViewSubImage(d,ut);vt=Ot.viewport,lt===0&&(t.setRenderTargetTextures(y,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(y))}let ht=P[lt];ht===void 0&&(ht=new ln,ht.layers.enable(lt),ht.viewport=new pe,P[lt]=ht),ht.matrix.fromArray(ut.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ut.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(vt.x,vt.y,vt.width,vt.height),lt===0&&(D.matrix.copy(ht.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),W===!0&&D.cameras.push(ht)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let lt=h.getDepthInformation(it[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,s.renderState)}if(J&&J.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let lt=0;lt<it.length;lt++){let ut=it[lt].camera;if(ut){let vt=g[ut];vt||(vt=new mr,g[ut]=vt);let ht=h.getCameraImage(ut);vt.sourceTexture=ht}}}}for(let it=0;it<b.length;it++){let W=S[it],J=b[it];W!==null&&J!==void 0&&J.update(W,st,c||a)}U&&U(H,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),f=null}let et=new Dd;et.setAnimationLoop(B),this.setAnimationLoop=function(H){U=H},this.dispose=function(){}}},c_=new Se,Wd=new Zt;Wd.set(-1,0,0,0,1,0,0,0,1);function h_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Hc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u_(i,t,e,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(f(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,_=y.length;S<_;S++){let w=y[S];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)u(w[R],S,R,b);else u(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,y,b){if(d(v,M,y,b)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let R=0;R<_.length;R++){let E=_[R],C=x(E,!0);h(E,v.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function h(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,b){let S=v.value,_=M+"_"+y;if(Array.isArray(S)){b[_]===void 0&&(b[_]=[]);let w=b[_],R=!1;for(let E=0;E<S.length;E++)p(S[E],w,E)===!0&&(R=!0);return R}return p(S,b,_)}function p(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function f(v){let M=v.uniforms,y=0,b=16;for(let _=0,w=M.length;_<w;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,C=R.length;E<C;E++){let P=R[E],D=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(M[_])||Array.isArray(P.value),F=y;for(let G=0,j=D.length;G<j;G++){let Y=D[G],Q=x(Y,I),U=y%b,B=U%Q.boundary,et=U+B;y+=B,et!==0&&b-et<Q.storage&&(y+=b-et),G===0&&(F=y),y+=Q.storage}let z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((y-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function f_(){return jn===null&&(jn=new Ei(d_,16,16,Di,En),jn.name="DFG_LUT",jn.minFilter=Ve,jn.magFilter=Ve,jn.wrapS=Zn,jn.wrapT=Zn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var il=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=An}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=p,m=new Set([bo,So,Mo]),g=new Set([An,vn,Ns,ts,_o,yo]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,S=null,_=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,P=null,D=null,I=null,F=null;this._outputColorSpace=Sn;let z=0,G=0,j=null,Y=-1,Q=null,U=new pe,B=new pe,et=null,H=new he(0),st=0,it=e.width,W=e.height,J=1,ft=null,dt=null,lt=new pe(0,0,it,W),ut=new pe(0,0,it,W),vt=!1,ht=new Zi,Ot=new $a,Et=!1,qt=!1,It=new Se,Jt=new X,kt=new pe,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function le(){return j===null?J:1}let V=n;function Ee(T,k){return e.getContext(T,k)}let Dt,Gt,gt,jt,Lt,zt,N,A,$,pt,ct,yt,At,rt,at,St,O,ot,nt,bt,_t,Mt,Vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),V===null){let k="webgl2";if(V=Ee(k,T),V===null)throw Ee(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),$t("WebGLRenderer: "+T.message),T}function te(){Dt=new wx(V),Dt.init(),_t=new a_(V,Dt),Gt=new fx(V,Dt,t,_t),gt=new s_(V,Dt),Gt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),D=V.createFramebuffer(),I=V.createFramebuffer(),F=V.createFramebuffer(),jt=new Ex(V),Lt=new Wv,zt=new r_(V,Dt,gt,Lt,Gt,_t,jt),N=new bx(E),A=new Rm(V),Mt=new ux(V,A),$=new Ax(V,A,jt,Mt),pt=new Rx(V,$,A,Mt,jt),ot=new Cx(V,Gt,zt),at=new px(Lt),ct=new Hv(E,N,Dt,Gt,Mt,at),yt=new h_(E,Lt),At=new Xv,rt=new Qv(Dt),O=new hx(E,N,gt,pt,f,l),St=new i_(E,pt,Gt),Vt=new u_(V,jt,Gt,gt),nt=new dx(V,Dt,jt),bt=new Tx(V,Dt,jt),jt.programs=ct.programs,E.capabilities=Gt,E.extensions=Dt,E.properties=Lt,E.renderLists=At,E.shadowMap=St,E.state=gt,E.info=jt}x!==An&&(R=new Ix(x,e.width,e.height,o,s,r));let mt=new nh(E,V);this.xr=mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=Dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(it,W,!1))},this.getSize=function(T){return T.set(it,W)},this.setSize=function(T,k,tt=!0){if(mt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,W=k,e.width=Math.floor(T*J),e.height=Math.floor(k*J),tt===!0&&(e.style.width=T+"px",e.style.height=k+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(it*J,W*J).floor()},this.setDrawingBufferSize=function(T,k,tt){it=T,W=k,J=tt,e.width=Math.floor(T*tt),e.height=Math.floor(k*tt),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===An){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,k,tt,Z){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,k,tt,Z),gt.viewport(U.copy(lt).multiplyScalar(le()).round())},this.getScissor=function(T){return T.copy(ut)},this.setScissor=function(T,k,tt,Z){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,k,tt,Z),gt.scissor(B.copy(ut).multiplyScalar(le()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(T){gt.setScissorTest(vt=T)},this.setOpaqueSort=function(T){ft=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,tt=!0){let Z=0;if(T){let K=!1;if(j!==null){let Tt=j.texture.format;K=m.has(Tt)}if(K){let Tt=j.texture.type,Nt=g.has(Tt),wt=O.getClearColor(),Pt=O.getClearAlpha(),Bt=wt.r,Kt=wt.g,re=wt.b;Nt?(v[0]=Bt,v[1]=Kt,v[2]=re,v[3]=Pt,V.clearBufferuiv(V.COLOR,0,v)):(M[0]=Bt,M[1]=Kt,M[2]=re,M[3]=Pt,V.clearBufferiv(V.COLOR,0,M))}else Z|=V.COLOR_BUFFER_BIT}k&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),O.dispose(),At.dispose(),rt.dispose(),zt.dispose(),Lt.dispose(),N.dispose(),pt.dispose(),$.dispose(),Mt.dispose(),Vt.dispose(),ct.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",qh),mt.removeEventListener("sessionend",Xh),ki.stop()};function Ht(T){T.preventDefault(),Vc("WebGLRenderer: Context Lost."),C=!0}function Qt(){Vc("WebGLRenderer: Context Restored."),C=!1;let T=jt.autoReset,k=St.enabled,tt=St.autoUpdate,Z=St.needsUpdate,K=St.type;te(),jt.autoReset=T,St.enabled=k,St.autoUpdate=tt,St.needsUpdate=Z,St.type=K}function Ct(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let k=T.target;k.removeEventListener("dispose",_e),We(k)}function We(T){vi(T),Lt.remove(T)}function vi(T){let k=Lt.get(T).programs;k!==void 0&&(k.forEach(function(tt){ct.releaseProgram(tt)}),T.isShaderMaterial&&ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,tt,Z,K,Tt){k===null&&(k=Yt);let Nt=K.isMesh&&K.matrixWorld.determinantAffine()<0,wt=Gp(T,k,tt,Z,K);gt.setMaterial(Z,Nt);let Pt=tt.index,Bt=1;if(Z.wireframe===!0){if(Pt=$.getWireframeAttribute(tt),Pt===void 0)return;Bt=2}let Kt=tt.drawRange,re=tt.attributes.position,Ft=Kt.start*Bt,ae=(Kt.start+Kt.count)*Bt;Tt!==null&&(Ft=Math.max(Ft,Tt.start*Bt),ae=Math.min(ae,(Tt.start+Tt.count)*Bt)),Pt!==null?(Ft=Math.max(Ft,0),ae=Math.min(ae,Pt.count)):re!=null&&(Ft=Math.max(Ft,0),ae=Math.min(ae,re.count));let Ue=ae-Ft;if(Ue<0||Ue===1/0)return;Mt.setup(K,Z,wt,tt,Pt);let we,be=nt;if(Pt!==null&&(we=A.get(Pt),be=bt,be.setIndex(we)),K.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*le()),be.setMode(V.LINES)):be.setMode(V.TRIANGLES);else if(K.isLine){let Qe=Z.linewidth;Qe===void 0&&(Qe=1),gt.setLineWidth(Qe*le()),K.isLineSegments?be.setMode(V.LINES):K.isLineLoop?be.setMode(V.LINE_LOOP):be.setMode(V.LINE_STRIP)}else K.isPoints?be.setMode(V.POINTS):K.isSprite&&be.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))be.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Qe=K._multiDrawStarts,Ut=K._multiDrawCounts,on=K._multiDrawCount,xe=Pt?A.get(Pt).bytesPerElement:1,zi=Lt.get(Z).currentProgram.getUniforms();for(let je=0;je<on;je++)zi.setValue(V,"_gl_DrawID",je),be.render(Qe[je]/xe,Ut[je])}else if(K.isInstancedMesh)be.renderInstances(Ft,Ue,K.count);else if(tt.isInstancedBufferGeometry){let Qe=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ut=Math.min(tt.instanceCount,Qe);be.renderInstances(Ft,Ue,Ut)}else be.render(Ft,Ue)};function Wh(T,k,tt,Z){P!==null&&T.isNodeMaterial&&P.setObject(Z,T),Et===!0&&at.setState(T,tt,!1),T.transparent===!0&&T.side===Je&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,Js(T,k,Z),T.side=Qn,T.needsUpdate=!0,Js(T,k,Z),T.side=Je):Js(T,k,Z)}this.compile=function(T,k,tt=null){tt===null&&(tt=T),P!==null&&P.renderStart(T,k,tt),S=rt.get(tt),S.init(k),w.push(S),tt.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),T!==tt&&T.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),qt=this.localClippingEnabled,Et=at.init(this.clippingPlanes,qt),Et===!0&&at.setGlobalState(this.clippingPlanes,k),P!==null&&St.render(S.state.shadowsArray,tt,k);let Z=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let wt=Tt[Nt];Wh(wt,tt,k,K),Z.add(wt)}else Wh(Tt,tt,k,K),Z.add(Tt)}),S=w.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(T,k,tt=null){let Z=this.compile(T,k,tt);return new Promise(K=>{function Tt(){if(Z.forEach(function(Nt){let Pt=Lt.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&Z.delete(Nt)}),Z.size===0){K(T);return}setTimeout(Tt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let kl=null;function zp(T){kl&&kl(T)}function qh(){ki.stop()}function Xh(){ki.start()}let ki=new Dd;ki.setAnimationLoop(zp),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(T){kl=T,mt.setAnimationLoop(T),T===null?ki.stop():ki.start()},mt.addEventListener("sessionstart",qh),mt.addEventListener("sessionend",Xh),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(T,k);let tt=mt.enabled===!0&&mt.isPresenting===!0,Z=R!==null&&(j===null||tt)&&R.begin(E,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(k),k=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,k,j),S=rt.get(T,w.length),S.init(k),S.state.textureUnits=zt.getTextureUnits(),w.push(S),It.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ot.setFromArrayCamera(k):ht.setFromProjectionMatrix(It,Ln,k.reversedDepth),qt=this.localClippingEnabled,Et=at.init(this.clippingPlanes,qt),b=At.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Nt=E.xr.getDepthSensingMesh();Nt!==null&&zl(Nt,k,-1/0,E.sortObjects)}zl(T,k,0,E.sortObjects),b.finish(),P!==null&&P.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(ft,dt),Me=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Me&&O.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),Et===!0&&at.beginShadows();let K=S.state.shadowsArray;if(St.render(K,T,k),Et===!0&&at.endShadows(),(Z&&R.hasRenderPass())===!1){let Nt=b.opaque,wt=b.transmissive;if(S.setupLights(),k.isArrayCamera){let Pt=k.cameras;if(wt.length>0)for(let Bt=0,Kt=Pt.length;Bt<Kt;Bt++){let re=Pt[Bt];$h(Nt,wt,T,re)}Me&&O.render(T);for(let Bt=0,Kt=Pt.length;Bt<Kt;Bt++){let re=Pt[Bt];Yh(b,T,re,re.viewport)}}else wt.length>0&&$h(Nt,wt,T,k),Me&&O.render(T),Yh(b,T,k)}j!==null&&G===0&&(zt.updateMultisampleRenderTarget(j),zt.updateRenderTargetMipmap(j)),Z&&R.end(E),T.isScene===!0&&T.onAfterRender(E,T,k),Mt.resetDefaultState(),Y=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],zt.setTextureUnits(S.state.textureUnits),Et===!0&&at.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,P!==null&&P.renderEnd()};function zl(T,k,tt,Z){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Nt=k.isArrayCamera?Ot:ht;if(!T.frustumCulled||T.intersectsFrustum(Nt)){Z&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(It);let wt=pt.update(T),Pt=T.material;Pt.visible&&b.push(T,wt,Pt,tt,kt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Nt=k.isArrayCamera?Ot:ht;if(!T.frustumCulled||T.intersectsFrustum(Nt)){let wt=pt.update(T),Pt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),kt.copy(wt.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(It)),Array.isArray(Pt)){let Bt=wt.groups;for(let Kt=0,re=Bt.length;Kt<re;Kt++){let Ft=Bt[Kt],ae=Pt[Ft.materialIndex];ae&&ae.visible&&b.push(T,wt,ae,tt,kt.z,Ft,k)}}else Pt.visible&&b.push(T,wt,Pt,tt,kt.z,null,k)}}}let Tt=T.children;for(let Nt=0,wt=Tt.length;Nt<wt;Nt++)zl(Tt[Nt],k,tt,Z)}function Yh(T,k,tt,Z){let{opaque:K,transmissive:Tt,transparent:Nt}=T;S.setupLightsView(tt),Et===!0&&at.setGlobalState(E.clippingPlanes,tt),Z&&gt.viewport(U.copy(Z)),K.length>0&&aa(K,k,tt),Tt.length>0&&aa(Tt,k,tt),Nt.length>0&&aa(Nt,k,tt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function $h(T,k,tt,Z){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Ft=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Be(1,1,{generateMipmaps:!0,type:Ft?En:An,minFilter:Hn,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Tt=S.state.transmissionRenderTarget[Z.id],Nt=Z.viewport||U;Tt.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);let wt=E.getRenderTarget(),Pt=E.getActiveCubeFace(),Bt=E.getActiveMipmapLevel();E.setRenderTarget(Tt),E.getClearColor(H),st=E.getClearAlpha(),st<1&&E.setClearColor(16777215,.5),E.clear(),Me&&O.render(tt);let Kt=E.toneMapping;E.toneMapping=Fn;let re=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Et===!0&&at.setGlobalState(E.clippingPlanes,Z),aa(T,tt,Z),zt.updateMultisampleRenderTarget(Tt),zt.updateRenderTargetMipmap(Tt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ae=0,Ue=k.length;ae<Ue;ae++){let we=k[ae],{object:be,geometry:Qe,material:Ut,group:on}=we;if(Ut.side===Je&&be.layers.test(Z.layers)){let xe=Ut.side;Ut.side=hn,Ut.needsUpdate=!0,Zh(be,tt,Z,Qe,Ut,on),Ut.side=xe,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(zt.updateMultisampleRenderTarget(Tt),zt.updateRenderTargetMipmap(Tt))}E.setRenderTarget(wt,Pt,Bt),E.setClearColor(H,st),re!==void 0&&(Z.viewport=re),E.toneMapping=Kt}function aa(T,k,tt){let Z=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Tt=T.length;K<Tt;K++){let Nt=T[K],{object:wt,geometry:Pt,group:Bt}=Nt,Kt=Nt.material;Kt.allowOverride===!0&&Z!==null&&(Kt=Z),wt.layers.test(tt.layers)&&Zh(wt,k,tt,Pt,Kt,Bt)}}function Zh(T,k,tt,Z,K,Tt){P!==null&&K.isNodeMaterial&&P.setObject(T,K),T.onBeforeRender(E,k,tt,Z,K,Tt),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(E,k,tt,Z,T,Tt),K.transparent===!0&&K.side===Je&&K.forceSinglePass===!1?(K.side=hn,K.needsUpdate=!0,E.renderBufferDirect(tt,k,Z,K,T,Tt),K.side=Qn,K.needsUpdate=!0,E.renderBufferDirect(tt,k,Z,K,T,Tt),K.side=Je):E.renderBufferDirect(tt,k,Z,K,T,Tt),T.onAfterRender(E,k,tt,Z,K,Tt)}function Jh(T){let k=0;for(let tt of T)tt.texture!==null&&k++;return k}function Js(T,k,tt){k.isScene!==!0&&(k=Yt);let Z=Lt.get(T),K=S.state.lights,Tt=S.state.shadowsArray,Nt=K.state.version,wt=ct.getParameters(T,K.state,Tt,k,tt,S.state.lightProbeGridArray),Pt=ct.getProgramCacheKey(wt),Bt=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let Kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=N.get(T.envMap||Z.environment,Kt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",_e),Bt=new Map,Z.programs=Bt,Z.programVariants=new Map);let re=Bt.get(Pt);if(re!==void 0){if(Z.currentProgram===re&&Z.lightsStateVersion===Nt)return Qh(T,wt),re}else wt.uniforms=ct.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,tt,wt),T.onBeforeCompile(wt,E),re=ct.acquireProgram(wt,Pt),Bt.set(Pt,re),Z.uniforms=wt.uniforms;let Ft=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=at.uniform),Qh(T,wt),Z.needsLights=Wp(T),Z.lightsStateVersion=Nt,Z.needsLights&&(Ft.ambientLightColor.value=K.state.ambient,Ft.lightProbe.value=K.state.probe,Ft.sunLights.value=K.state.sun,Ft.sunLightShadows.value=K.state.sunShadow,Ft.directionalLights.value=K.state.directional,Ft.directionalLightShadows.value=K.state.directionalShadow,Ft.spotLights.value=K.state.spot,Ft.spotLightShadows.value=K.state.spotShadow,Ft.rectAreaLights.value=K.state.rectArea,Ft.ltc_1.value=K.state.rectAreaLTC1,Ft.ltc_2.value=K.state.rectAreaLTC2,Ft.pointLights.value=K.state.point,Ft.pointLightShadows.value=K.state.pointShadow,Ft.hemisphereLights.value=K.state.hemi,Ft.sunShadowMatrix.value=K.state.sunShadowMatrix,Ft.sunShadowCascade.value=K.state.sunShadowCascade,Ft.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ft.spotLightMatrix.value=K.state.spotLightMatrix,Ft.spotLightMap.value=K.state.spotLightMap,Ft.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=Jh(S.state.lightProbeGridArray),Z.currentProgram=re,Z.uniformsList=null,re}function Vp(T,k,tt,Z,K){let Tt=Lt.get(T),Nt=Tt.currentProgram.id+","+Z+","+K,wt=Tt.programVariants.get(Nt);return wt===void 0?(wt=Js(T,k,tt),Tt.programVariants.set(Nt,wt)):(Tt.currentProgram=wt,Tt.uniformsList=null,Tt.outputColorSpace=Z,Tt.toneMapping=K),wt}function Kh(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ds.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Qh(T,k){let tt=Lt.get(T);tt.outputColorSpace=k.outputColorSpace,tt.batching=k.batching,tt.batchingColor=k.batchingColor,tt.instancing=k.instancing,tt.instancingColor=k.instancingColor,tt.instancingMorph=k.instancingMorph,tt.skinning=k.skinning,tt.morphTargets=k.morphTargets,tt.morphNormals=k.morphNormals,tt.morphColors=k.morphColors,tt.morphTargetsCount=k.morphTargetsCount,tt.numClippingPlanes=k.numClippingPlanes,tt.numIntersection=k.numClipIntersection,tt.vertexAlphas=k.vertexAlphas,tt.vertexTangents=k.vertexTangents,tt.toneMapping=k.toneMapping}function Gp(T,k,tt,Z,K){k.isScene!==!0&&(k=Yt),zt.resetTextureUnits();let Tt=k.fog,Nt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,wt=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oe.workingColorSpace,Pt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Bt=N.get(Z.envMap||Nt,Pt),Kt=Z.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,re=!!tt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ft=!!tt.morphAttributes.position,ae=!!tt.morphAttributes.normal,Ue=!!tt.morphAttributes.color,we=Fn;Z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(we=E.toneMapping);let be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Qe=be!==void 0?be.length:0,Ut=Lt.get(Z),on=S.state.lights;if(Et===!0&&(qt===!0||T!==Q)){let Re=T===Q&&Z.id===Y;at.setState(Z,T,Re)}let xe=!1,zi=!1;Z.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==on.state.version||K.isBatchedMesh&&Ut.batching===!1||!K.isBatchedMesh&&Ut.batching===!0||K.isBatchedMesh&&Ut.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ut.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ut.instancing===!1||!K.isInstancedMesh&&Ut.instancing===!0||K.isSkinnedMesh&&Ut.skinning===!1||!K.isSkinnedMesh&&Ut.skinning===!0||K.isInstancedMesh&&Ut.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ut.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ut.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ut.instancingMorph===!1&&K.morphTexture!==null||Ut.envMap!==Bt||Z.fog===!0&&Ut.fog!==Tt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==Kt||Ut.vertexTangents!==re||Ut.morphTargets!==Ft||Ut.morphNormals!==ae||Ut.morphColors!==Ue||Ut.morphTargetsCount!==Qe||Ut.numLightProbeGrids!==Jh(S.state.lightProbeGridArray)?xe=!0:(Ut.outputColorSpace!==wt||Ut.toneMapping!==we)&&(zi=!0):(xe=!0,Ut.__version=Z.version);let je=Ut.currentProgram;(xe===!0||zi===!0)&&(je=zi===!0?Vp(Z,k,K,wt,we):Js(Z,k,K),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,je,Ut));let oa=!1,_i=!1,Vi=!1,ue=je.getUniforms(),Ze=Ut.uniforms;if(gt.useProgram(je.program)&&(oa=!0,_i=!0,Vi=!0),Z.id!==Y&&(Y=Z.id,_i=!0),oa||Q!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(V,"projectionMatrix",T.projectionMatrix),ue.setValue(V,"viewMatrix",T.matrixWorldInverse);let qe=ue.map.cameraPosition;qe!==void 0&&qe.setValue(V,Jt.setFromMatrixPosition(T.matrixWorld)),Gt.logarithmicDepthBuffer&&ue.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ue.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,_i=!0,Vi=!0)}if(Ut.needsLights&&(on.state.sunShadowMap.length>0&&ue.setValue(V,"sunShadowMap",on.state.sunShadowMap,zt),on.state.directionalShadowMap.length>0&&ue.setValue(V,"directionalShadowMap",on.state.directionalShadowMap,zt),on.state.spotShadowMap.length>0&&ue.setValue(V,"spotShadowMap",on.state.spotShadowMap,zt),on.state.pointShadowMap.length>0&&ue.setValue(V,"pointShadowMap",on.state.pointShadowMap,zt)),K.isSkinnedMesh){ue.setOptional(V,K,"bindMatrix"),ue.setOptional(V,K,"bindMatrixInverse");let Re=K.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(V,"boneTexture",Re.boneTexture,zt))}K.isBatchedMesh&&(ue.setOptional(V,K,"batchingTexture"),ue.setValue(V,"batchingTexture",K._matricesTexture,zt),ue.setOptional(V,K,"batchingIdTexture"),ue.setValue(V,"batchingIdTexture",K._indirectTexture,zt),ue.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&ue.setValue(V,"batchingColorTexture",K._colorsTexture,zt));let On=tt.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ot.update(K,tt,je),(_i||Ut.receiveShadow!==K.receiveShadow)&&(Ut.receiveShadow=K.receiveShadow,ue.setValue(V,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(Ze.envMapIntensity.value=k.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=f_()),_i){if(ue.setValue(V,"toneMappingExposure",E.toneMappingExposure),Ut.needsLights&&Hp(Ze,Vi),Tt&&Z.fog===!0&&yt.refreshFogUniforms(Ze,Tt),yt.refreshMaterialUniforms(Ze,Z,J,W,S.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Re=y,qe=0;for(let ni of S.state.lightProbeGridArray)ni.texture!==null&&(Re.textures[qe]=ni.texture,Re.min[qe]=ni.boundingBox.min,Re.max[qe]=ni.boundingBox.max,Re.resolution[qe]=ni.resolution,qe++);for(let ni in Re)Re[ni].length=qe;Ze.probesSH.value=Re.textures,Ze.probesMin.value=Re.min,Ze.probesMax.value=Re.max,Ze.probesResolution.value=Re.resolution}Ds.upload(V,Kh(Ut),Ze,zt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ds.upload(V,Kh(Ut),Ze,zt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ue.setValue(V,"center",K.center),ue.setValue(V,"modelViewMatrix",K.modelViewMatrix),ue.setValue(V,"normalMatrix",K.normalMatrix),ue.setValue(V,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Re=Z.uniformsGroups;for(let qe=0,ni=Re.length;qe<ni;qe++){let tu=Re[qe];Vt.update(tu,je),Vt.bind(tu,je)}}return je}function Hp(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Wp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,k,tt){let Z=Lt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=k,Lt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:tt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let tt=Lt.get(T);tt.__webglFramebuffer=k,tt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,tt=0){j=T,z=k,G=tt;let Z=null,K=!1,Tt=!1;if(T){let wt=Lt.get(T);if(wt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(V.FRAMEBUFFER,wt.__webglFramebuffer),U.copy(T.viewport),B.copy(T.scissor),et=T.scissorTest,gt.viewport(U),gt.scissor(B),gt.setScissorTest(et),Y=-1;return}else if(wt.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(wt.__hasExternalTextures)zt.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Kt=T.depthTexture;if(wt.__boundDepthTexture!==Kt){if(Kt!==null&&Lt.has(Kt)&&(T.width!==Kt.image.width||T.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);let Bt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?Z=Bt[k][tt]:Z=Bt[k],K=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?Z=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?Z=Bt[tt]:Z=Bt,U.copy(T.viewport),B.copy(T.scissor),et=T.scissorTest}else U.copy(lt).multiplyScalar(J).floor(),B.copy(ut).multiplyScalar(J).floor(),et=vt;if(tt!==0&&(Z=D),gt.bindFramebuffer(V.FRAMEBUFFER,Z)&&gt.drawBuffers(T,Z),gt.viewport(U),gt.scissor(B),gt.setScissorTest(et),K){let wt=Lt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,tt)}else if(Tt){let wt=k;for(let Pt=0;Pt<T.textures.length;Pt++){let Bt=Lt.get(T.textures[Pt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Pt,Bt.__webglTexture,tt,wt)}}else if(T!==null&&tt!==0){let wt=Lt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wt.__webglTexture,tt)}Y=-1};function jh(T){let k=Lt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Gt.textureFormatReadable(T.format),k.__typeReadable=Gt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,tt,Z,K,Tt,Nt,wt=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){gt.bindFramebuffer(V.FRAMEBUFFER,Pt);try{let Bt=T.textures[wt],Kt=Bt.format,re=Bt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);let Ft=jh(Bt);if(Ft.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Z&&tt>=0&&tt<=T.height-K&&V.readPixels(k,tt,Z,K,_t.convert(Kt),_t.convert(re),Tt)}finally{let Bt=j!==null?Lt.get(j).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,k,tt,Z,K,Tt,Nt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(k>=0&&k<=T.width-Z&&tt>=0&&tt<=T.height-K){gt.bindFramebuffer(V.FRAMEBUFFER,Pt);let Bt=T.textures[wt],Kt=Bt.format,re=Bt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);let Ft=jh(Bt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ae),V.bufferData(V.PIXEL_PACK_BUFFER,Tt.byteLength,V.STREAM_READ),V.readPixels(k,tt,Z,K,_t.convert(Kt),_t.convert(re),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Ue=j!==null?Lt.get(j).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,Ue);let we=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ad(V,we,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ae),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Tt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ae),V.deleteSync(we),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,tt=0){let Z=Math.pow(2,-tt),K=Math.floor(T.image.width*Z),Tt=Math.floor(T.image.height*Z),Nt=k!==null?k.x:0,wt=k!==null?k.y:0;zt.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,tt,0,0,Nt,wt,K,Tt),gt.unbindTexture()},this.copyTextureToTexture=function(T,k,tt=null,Z=null,K=0,Tt=0){let Nt,wt,Pt,Bt,Kt,re,Ft,ae,Ue,we=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if(tt!==null)Nt=tt.max.x-tt.min.x,wt=tt.max.y-tt.min.y,Pt=tt.isBox3?tt.max.z-tt.min.z:1,Bt=tt.min.x,Kt=tt.min.y,re=tt.isBox3?tt.min.z:0;else{let ue=Math.pow(2,-K);Nt=Math.floor(we.width*ue),wt=Math.floor(we.height*ue),T.isDataArrayTexture?Pt=we.depth:T.isData3DTexture?Pt=Math.floor(we.depth*ue):Pt=1,Bt=0,Kt=0,re=0}Z!==null?(Ft=Z.x,ae=Z.y,Ue=Z.z):(Ft=0,ae=0,Ue=0);let be=_t.convert(k.format),Qe=_t.convert(k.type),Ut;k.isData3DTexture?(zt.setTexture3D(k,0),Ut=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(zt.setTexture2DArray(k,0),Ut=V.TEXTURE_2D_ARRAY):(zt.setTexture2D(k,0),Ut=V.TEXTURE_2D),gt.activeTexture(V.TEXTURE0),gt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),gt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),gt.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let on=gt.getParameter(V.UNPACK_ROW_LENGTH),xe=gt.getParameter(V.UNPACK_IMAGE_HEIGHT),zi=gt.getParameter(V.UNPACK_SKIP_PIXELS),je=gt.getParameter(V.UNPACK_SKIP_ROWS),oa=gt.getParameter(V.UNPACK_SKIP_IMAGES);gt.pixelStorei(V.UNPACK_ROW_LENGTH,we.width),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,we.height),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Bt),gt.pixelStorei(V.UNPACK_SKIP_ROWS,Kt),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,re);let _i=T.isDataArrayTexture||T.isData3DTexture,Vi=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let ue=Lt.get(T),Ze=Lt.get(k),On=Lt.get(ue.__renderTarget),Re=Lt.get(Ze.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,On.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<Pt;qe++)_i&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,K,re+qe),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.get(k).__webglTexture,Tt,Ue+qe)),V.blitFramebuffer(Bt,Kt,Bt+Nt,Kt+wt,Ft,ae,Ft+Nt,ae+wt,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Lt.has(T)){let ue=Lt.get(T),Ze=Lt.get(k);gt.bindFramebuffer(V.READ_FRAMEBUFFER,I),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let On=0;On<Pt;On++)_i?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ue.__webglTexture,K,re+On):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ue.__webglTexture,K),Vi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ze.__webglTexture,Tt,Ue+On):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ze.__webglTexture,Tt),K!==0?V.blitFramebuffer(Bt,Kt,Bt+Nt,Kt+wt,Ft,ae,Ft+Nt,ae+wt,V.COLOR_BUFFER_BIT,V.NEAREST):Vi?V.copyTexSubImage3D(Ut,Tt,Ft,ae,Ue+On,Bt,Kt,Nt,wt):V.copyTexSubImage2D(Ut,Tt,Ft,ae,Bt,Kt,Nt,wt);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Vi?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Ut,Tt,Ft,ae,Ue,Nt,wt,Pt,be,Qe,we.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Ut,Tt,Ft,ae,Ue,Nt,wt,Pt,be,we.data):V.texSubImage3D(Ut,Tt,Ft,ae,Ue,Nt,wt,Pt,be,Qe,we):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Tt,Ft,ae,Nt,wt,be,Qe,we.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Tt,Ft,ae,we.width,we.height,be,we.data):V.texSubImage2D(V.TEXTURE_2D,Tt,Ft,ae,Nt,wt,be,Qe,we);gt.pixelStorei(V.UNPACK_ROW_LENGTH,on),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xe),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,zi),gt.pixelStorei(V.UNPACK_SKIP_ROWS,je),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,oa),Tt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Ut),gt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){z=0,G=0,j=null,gt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var se=(i,t,e)=>i<t?t:i>e?e:i,fi=(i,t,e)=>i+(t-i)*e,me=(i,t,e)=>{let n=se((i-t)/(e-t),0,1);return n*n*(3-2*n)};function Ne(i){let t=2166136261;for(let n of String(i))t^=n.charCodeAt(0),t=Math.imul(t,16777619);let e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e}var de={shell:0,deck:1,web:2,bulkhead:3,cap:4},p_=1200,m_=3600,g_=[1,.62,.75,.8,1],x_={knots:[[0,92,64,0],[.125,104,72,0],[.14,72,50,0],[.215,68,48,0],[.235,118,54,0],[.4,128,64,2],[.62,120,60,2],[.7,104,52,0],[.715,80,40,-3],[.79,76,38,-3],[.81,98,40,-3],[.93,62,27,-5],[1,24,12,-8]],corner:1.6,taper:.16},v_={knots:[[0,84,84,0],[.09,84,84,0],[.1,62,62,0],[.3,62,62,0],[.31,92,92,0],[.42,92,92,0],[.43,64,64,0],[.57,64,64,0],[.58,92,92,0],[.69,92,92,0],[.7,62,62,0],[.9,62,62,0],[.91,84,84,0],[1,84,84,0]],corner:1.3},__={ship:x_,spine:v_},Us={high:{stations:72,wide:10,tall:6,every:6,decks:[2,4],skin:6,plate:3},medium:{stations:60,wide:8,tall:6,every:6,decks:[2,4],skin:5,plate:2},low:{stations:46,wide:6,tall:4,every:5,decks:[2],skin:3,plate:2}};function qd(i,t){let e=i.knots,n=1;for(;n<e.length-1&&t>e[n][0];)n++;let s=e[n-1],r=e[n],a=(t-s[0])/(r[0]-s[0]);return{w:fi(s[1],r[1],a),h:fi(s[2],r[2],a),y:fi(s[3],r[3],a)}}function ih({design:i="ship",tier:t="high",length:e=p_,seed:n="hull",stations:s}={}){let r=__[i],a=Us[t],o=Ne(n),l=s??a.stations,c=a.wide,u=i==="spine"?a.wide:a.tall,h=i==="spine"?[Math.floor(c/2)]:a.decks,d=c/2,p=Array.from({length:l+1},(P,D)=>D/l);for(let[P]of r.knots){let D=Math.round(P*l);Math.abs(p[D]-P)<.6/l&&(p[D]=P)}let f=new Map,x=[],m=[],g=2*(c+u),v=P=>(P=(P%g+g)%g,P<c?[P,0]:P<c+u?[c,P-c]:P<2*c+u?[2*c+u-P,u]:[0,g-P]),M=new Map,y=(P,D,I)=>{let F=(I*64+D)*64+P,z=f.get(F);if(z===void 0){let G=qd(r,p[I]),j=2*P/c-1,Y=2*D/u-1,Q=Math.abs(j)+Math.abs(Y),U=Math.min(1,r.corner/Math.max(Q,1e-6)),B=I===0||I===l||a.every&&I%a.every===0;M.has(F)||M.set(F,B?0:o.range(-.2,.2));let et=(p[I]-.5)*e+M.get(F)*e/l;z=x.length/3,x.push(et,G.y+Y*U*G.h,j*U*G.w*(1-(r.taper??0)*Y)),m.push([P,D,I]),f.set(F,z)}return z},b=[],S=[],_=[],w=[],R=P=>Math.min(Math.floor(P/a.every),Math.ceil(l/a.every)-1),E=(P,D,I,F,z,G)=>{b.push(P,D,I,F),S.push(z),_.push(R(G)),w.push(o())};for(let P=0;P<=l;P++){if(P===0||P===l||P%a.every===0){let D=P===0||P===l?de.cap:de.bulkhead;for(let I=0;I<u;I++)for(let F=0;F<c;F++){let z=[y(F,I,P),y(F+1,I,P),y(F+1,I+1,P),y(F,I+1,P)];P===0&&z.reverse(),E(...z,D,P)}}if(P===l)break;for(let D=0;D<g;D++){let[I,F]=v(D),[z,G]=v(D+1);E(y(I,F,P),y(z,G,P),y(z,G,P+1),y(I,F,P+1),de.shell,P)}for(let D of h)for(let I=0;I<c;I++)E(y(I,D,P),y(I+1,D,P),y(I+1,D,P+1),y(I,D,P+1),de.deck,P);for(let D=0;D<u;D++)E(y(d,D,P),y(d,D+1,P),y(d,D+1,P+1),y(d,D,P+1),de.web,P)}let C=Math.ceil(l/a.every);return Xd({rest:x,quads:b,kind:S,bay:_,tint:w,bays:C,perimeter:g,stations:l,length:e,design:i,every:a.every,us:p,profile:P=>qd(r,P)})}function sh(i){let t={rest:[],quads:[],kind:[],bay:[],tint:[],body:[],hulls:i,bays:0};return i.forEach((e,n)=>{let s=t.rest.length/3;for(let r of e.rest)t.rest.push(r);for(let r of e.quads)t.quads.push(r+s);for(let r of e.kind)t.kind.push(r);for(let r of e.bay)t.bay.push(r+t.bays);for(let r of e.tint)t.tint.push(r);for(let r=0;r<e.rest.length/3;r++)t.body.push(n);e.firstNode=s,e.firstBay=t.bays,e.firstQuad=t.quads.length/4-e.quads.length/4,t.bays+=e.bays}),Xd(t)}function Xd(i){let t=i.quads.length/4,e=i.rest.length/3;i.Q=t,i.N=e,i.rest=Float64Array.from(i.rest),i.quads=Int32Array.from(i.quads),i.kind=Uint8Array.from(i.kind),i.bay=Int16Array.from(i.bay),i.body=i.body?Uint8Array.from(i.body):new Uint8Array(e);let n=i.rest,s=i.quads;i.normal=new Float64Array(t*3),i.area=new Float64Array(t),i.centre=new Float64Array(t*3),i.mass=new Float64Array(e),i.quadMass=new Float64Array(t);for(let a=0;a<t;a++){let[o,l,c,u]=[0,1,2,3].map(x=>s[a*4+x]*3),h=[0,1,2].map(x=>n[c+x]-n[o+x]),d=[0,1,2].map(x=>n[u+x]-n[l+x]),p=[h[1]*d[2]-h[2]*d[1],h[2]*d[0]-h[0]*d[2],h[0]*d[1]-h[1]*d[0]].map(x=>x/2),f=Math.hypot(...p)||1;i.area[a]=f;for(let x=0;x<3;x++)i.normal[a*3+x]=p[x]/f,i.centre[a*3+x]=(n[o+x]+n[l+x]+n[c+x]+n[u+x])/4;i.quadMass[a]=f*m_*g_[i.kind[a]];for(let x=0;x<4;x++)i.mass[s[a*4+x]]+=i.quadMass[a]/4}let r=new Map;for(let a=0;a<t;a++)for(let o=0;o<4;o++){let l=s[a*4+o],c=s[a*4+(o+1)%4],u=Math.min(l,c)*1e6+Math.max(l,c);r.has(u)||r.set(u,[]),r.get(u).push(a*4+o)}i.next=new Int32Array(t*4).fill(-1),i.nextA=new Uint8Array(t*4),i.nextB=new Uint8Array(t*4);for(let a of r.values())for(let o of a){let l=o>>2,c=m=>m===de.shell||m===de.cap,u=-1,h=-9;for(let m of a){if(m===o)continue;let g=m>>2,v=[0,1,2].reduce((y,b)=>y+i.normal[l*3+b]*i.normal[g*3+b],0),M=(i.kind[l]===i.kind[g]?4:0)+(c(i.kind[l])&&c(i.kind[g])?3:0)+Math.abs(v);M>h&&(h=M,u=m)}if(u<0)continue;let d=u>>2,p=s[l*4+(o&3)],f=[0,1,2,3].find(m=>s[d*4+m]===p),x=[0,1,2,3].find(m=>s[d*4+m]===s[l*4+((o&3)+1)%4]);i.next[o]=d,i.nextA[o]=f,i.nextB[o]=x}return i}var ol=2400,ze=1/240,ll=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]],Ur=16,Os=class{constructor(t,{strength:e=1,ductility:n=1,seed:s="steel",capacity:r=3}={}){this.s=t,this.r=Ne(s),this.time=0,this.sweep=0,this.strength=e,this.ductility=n;let{N:a,Q:o}=t,l=this.cap=a*r|0;this.N=a,this.Q=o,this.x=new Float64Array(l*3),this.p=new Float64Array(l*3),this.v=new Float64Array(l*3),this.f=new Float64Array(l*3),this.w=new Float64Array(l),this.m=new Float64Array(l),this.x.set(t.rest),this.origin=new Int32Array(l),this.body=new Uint8Array(l),this.heat=new Float32Array(l),this.parent=new Int32Array(l).fill(-1);for(let m=0;m<a;m++)this.m[m]=t.mass[m],this.w[m]=1/t.mass[m],this.origin[m]=m,this.body[m]=t.body[m];this.q=Int32Array.from(t.quads),this.fan=new Int32Array(l*Ur),this.fans=new Uint8Array(l);for(let m=0;m<o*4;m++){let g=this.q[m];this.fan[g*Ur+this.fans[g]++]=m}let c=this.B=o*6;this.a=new Int32Array(c),this.b=new Int32Array(c),this.L=new Float64Array(c),this.L0=new Float64Array(c),this.y=new Float64Array(c),this.y0=new Float64Array(c),this.tear=new Float64Array(c),this.soft=new Float64Array(c),this.yieldAt=new Float32Array(o).fill(-1);let u=t.rest,h=ze*ze,d=(m,g)=>Math.hypot(u[m*3]-u[g*3],u[m*3+1]-u[g*3+1],u[m*3+2]-u[g*3+2]);for(let m=0;m<o;m++){let g=t.kind[m],v=(.72+.56*this.r())*(g===de.bulkhead?.62:g===de.deck?.7:g===de.web?1.1:1);for(let M=0;M<6;M++){let y=m*6+M,b=this.q[m*4+ll[M][0]],S=this.q[m*4+ll[M][1]],_=d(b,S);this.a[y]=b,this.b[y]=S,this.L[y]=this.L0[y]=_;let w=_<1e-6?0:(this.m[b]+this.m[S])*.5*ol*ol/(_*_)*.45;this.soft[y]=_<1e-6?0:1/(w*h),this.y[y]=this.y0[y]=.0028*e*v,this.tear[y]=1+(M<4?.2:.34)*n*(.7+.6*this.r())}}this.tear0=Float64Array.from(this.tear);let p=[],f=new Set;for(let m=0;m<o;m++)for(let g=0;g<4;g++){let v=m*4+g,M=t.next[v];if(M<=m||t.kind[M]!==t.kind[m])continue;let y=(g+3)%4,b=(g+2)%4,S=t.nextA[v],_=t.nextB[v],w=(S-_+4)%4,R=(S+w)%4,E=(_-w+8)%4;for(let[C,P]of[[y,R],[b,E]]){let D=this.q[m*4+C],I=this.q[M*4+P],F=Math.min(D,I)*1e6+Math.max(D,I);f.has(F)||(f.add(F),p.push([m,C,M,P,v]))}}let x=this.D=p.length;this.ba=new Int32Array(x),this.bb=new Int32Array(x),this.bL=new Float64Array(x),this.bL0=new Float64Array(x),this.by=new Float64Array(x),this.bs=new Float64Array(x),this.bend=p,this.near=Array.from({length:o},()=>[]),p.forEach(([m,g,v,M],y)=>{let b=this.q[m*4+g],S=this.q[v*4+M],_=d(b,S);this.ba[y]=b,this.bb[y]=S,this.bL[y]=this.bL0[y]=_,this.by[y]=.0035*e,this.bs[y]=1/((this.m[b]+this.m[S])*.5*ol*ol/(_*_)*.4*h),this.near[m].push(y),this.near[v].push(y)}),this.glow=.5,this.torn=[],this.events=[],this.tears=0,this.fields=[],this.touch=null,this.contactAt=0,this.hits=0}place(t,e){for(let n=0;n<this.N;n++)this.body[n]===t&&e(this.x,this.v,n*3)}advance(t){for(let e=0;e<t;e++)this.touch&&this.contactAt++%4===0&&this.findPairs(4),this.tick()}consume(t){this.a.fill(-1,t*6,t*6+6);for(let e of this.near[t])this.ba[e]=-1;for(let e=t*4;e<t*4+4;e++){let n=this.q[e],s=n*Ur,r=s+this.fans[n];for(let a=s;a<r;a++)if(this.fan[a]===e){this.fan[a]=this.fan[r-1],this.fans[n]--;break}this.fans[n]?(this.m[n]-=this.s.quadMass[t]/4,this.w[n]=1/this.m[n]):(this.m[n]=this.w[n]=0,this.v.fill(0,n*3,n*3+3))}}tick(){let{x:t,p:e,v:n,f:s,w:r,N:a}=this,o=ze;s.fill(0,0,a*3);for(let c of this.fields)c(this,o);for(let c=0,u=0;c<a;c++,u+=3){let h=r[c]*o;e[u]=t[u],e[u+1]=t[u+1],e[u+2]=t[u+2],t[u]+=(n[u]+=s[u]*h)*o,t[u+1]+=(n[u+1]+=s[u+1]*h)*o,t[u+2]+=(n[u+2]+=s[u+2]*h)*o}this.solve(),this.touch&&this.pairs&&this.collide();let l=1/o;for(let c=0,u=a*3;c<u;c++)n[c]=(t[c]-e[c])*l;this.time+=o,this.torn.length&&this.rip()}solve(){let{x:t,p:e,w:n,a:s,b:r,L:a,L0:o,y:l,y0:c,tear:u,soft:h,B:d}=this,p=.5,f=this.sweep++&1;for(let S=0;S<d;S++){let _=f?d-1-S:S;if(o[_]<1e-6||s[_]<0)continue;let w=s[_],R=r[_],E=w*3,C=R*3,P=t[C]-t[E],D=t[C+1]-t[E+1],I=t[C+2]-t[E+2],F=Math.sqrt(P*P+D*D+I*I)+1e-9,z=a[_],G=F-z,j=z*l[_];if(G>j){z+=G-j;let it=z/o[_]-1;l[_]=c[_]*(it<.05?1+it*9:Math.max(.4,1.45-(it-.05)*5)),a[_]=z,G=j;let W=_/6|0;this.yieldAt[W]<0&&(this.yieldAt[W]=this.time+ze),z>o[_]*u[_]&&this.torn.push(_)}else if(G<-j){let it=1-z/o[_];if(it<.72){z+=G+j,a[_]=z,l[_]=c[_]*(it<.45?Math.max(.38,1-it*4):.38+(it-.45)*9);let W=_/6|0;this.yieldAt[W]<0&&(this.yieldAt[W]=this.time+ze)}G=-j}let Y=n[w],Q=n[R],U=h[_],B=((t[C]-e[C]-t[E]+e[E])*P+(t[C+1]-e[C+1]-t[E+1]+e[E+1])*D+(t[C+2]-e[C+2]-t[E+2]+e[E+2])*I)/F,et=(G+p*B*.5)/(F*((1+p*.5)*(Y+Q)+U)),H=et*Y,st=et*Q;t[E]+=P*H,t[E+1]+=D*H,t[E+2]+=I*H,t[C]-=P*st,t[C+1]-=D*st,t[C+2]-=I*st}let{ba:x,bb:m,bL:g,bL0:v,by:M,bs:y,D:b}=this;for(let S=0;S<b;S++){let _=x[S];if(_<0)continue;let w=m[S],R=_*3,E=w*3,C=t[E]-t[R],P=t[E+1]-t[R+1],D=t[E+2]-t[R+2],I=Math.sqrt(C*C+P*P+D*D)+1e-9,F=g[S],z=I-F,G=v[S]*M[S];z>G?(g[S]=F+z-G,z=G):z<-G&&(F>v[S]*.3&&(g[S]=F+z+G),z=-G);let j=z/(I*(n[_]+n[w]+y[S])),Y=j*n[_],Q=j*n[w];t[R]+=C*Y,t[R+1]+=P*Y,t[R+2]+=D*Y,t[E]-=C*Q,t[E+1]-=P*Q,t[E+2]-=D*Q}}centroid(t,e){let{q:n,x:s}=this;for(let r=0;r<3;r++)e[r]=(s[n[t*4]*3+r]+s[n[t*4+1]*3+r]+s[n[t*4+2]*3+r]+s[n[t*4+3]*3+r])/4;return e}rip(){let t=this.torn,e=Math.max(6,this.Q>>7),n=0;for(let s of t){if(n>=e)break;this.split(s)&&n++}t.length=0}loose(t){let{s:e,q:n}=this,s=0;for(let r=0;r<4;r++){let a=t*4+r,o=e.next[a];(o<0||n[a]!==n[o*4+e.nextA[a]]&&n[t*4+(r+1&3)]!==n[o*4+e.nextB[a]])&&s++}return s}split(t){let e=t/6|0;if(this.loose(e)>1&&this.r()<.93)return this.tear[t]*=1.35,!1;let{a:n,b:s,x:r,fan:a,fans:o}=this,l=[n[t],s[t]],c=[0,1,2].map(m=>r[s[t]*3+m]-r[n[t]*3+m]),u=null;for(let m of l){if(this.N+3>=this.cap)return!1;let g=o[m];if(g<2)continue;let v=[0,0,0],M=[],y=[];for(let S=0;S<g;S++){let _=a[m*Ur+S];this.centroid(_>>2,v),((v[0]-r[m*3])*c[0]+(v[1]-r[m*3+1])*c[1]+(v[2]-r[m*3+2])*c[2]>0?M:y).push(_)}if(!M.length||!y.length)continue;let b=g+this.r()*1.5;(!u||b<u.score)&&(u={n:m,front:M,rear:y,score:b})}if(!u)return!1;let{n:h,front:d,rear:p}=u,f=[...this.islands(h,p),...this.islands(h,d)];o[h]=0;let x=new Set;f.forEach((m,g)=>{let v=g?this.N++:h;if(g||(this.heat[h]=Math.max(this.heat[h],this.glow)),g){for(let y=0;y<3;y++)r[v*3+y]=r[h*3+y],this.v[v*3+y]=this.v[h*3+y],this.p[v*3+y]=this.p[h*3+y];this.origin[v]=this.origin[h],this.parent[v]=h,this.body[v]=this.body[h]}g&&(this.heat[v]=Math.max(this.heat[h],this.glow));let M=0;o[v]=0;for(let y of m)a[v*Ur+o[v]++]=y,this.q[y]=v,M+=this.s.quadMass[y>>2]/4,x.add(y>>2);this.m[v]=M,this.w[v]=1/M});for(let m of x)for(let g=0;g<6;g++)n[m*6+g]=this.q[m*4+ll[g][0]],s[m*6+g]=this.q[m*4+ll[g][1]];for(let m of x)for(let g of this.near[m]){if(this.ba[g]<0)continue;let[v,M,y,b,S]=this.bend[g],_=this.q[v*4+(S&3)]===this.q[y*4+this.s.nextA[S]],w=this.q[v*4+((S&3)+1)%4]===this.q[y*4+this.s.nextB[S]];_&&w?(this.ba[g]=this.q[v*4+M],this.bb[g]=this.q[y*4+b]):this.ba[g]=-1}return this.tears++,this.events.push({type:"tear",time:this.time,node:h,other:this.N-1,quad:t/6|0,dir:c}),!0}islands(t,e){let n=[],s=new Set(e);for(;s.size;){let[r]=s;s.delete(r);let a=[r];for(let o=0;o<a.length;o++)for(let l of s)this.share(a[o]>>2,l>>2,t)&&(s.delete(l),a.push(l));n.push(a)}return n}share(t,e,n){for(let s=0;s<4;s++){let r=this.q[t*4+s];if(r!==n){for(let a=0;a<4;a++)if(this.q[e*4+a]===r)return!0}}return!1}findPairs(t){let{x:e,v:n,N:s}=this,r=this.touch,a=r*1.6,o=this.cells??=new Map;o.clear();let l=(f,x,m)=>((f+512)*1024+(x+512))*1024+(m+512),c=this.pairs??=[];c.length=0;let u=this.s.rest,h=0;for(let f=0;f<s*3;f++)Math.abs(n[f])>h&&(h=Math.abs(n[f]));let d=r+Math.min(r*.6,h*ze*t*2),p=d*d;for(let f=0;f<s;f++){let x=Math.floor(e[f*3]/a),m=Math.floor(e[f*3+1]/a),g=Math.floor(e[f*3+2]/a);for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++)for(let S=-1;S<=1;S++){let _=o.get(l(x+y,m+b,g+S));if(_)for(let w of _){let R=e[f*3]-e[w*3],E=e[f*3+1]-e[w*3+1],C=e[f*3+2]-e[w*3+2];if(!(R*R+E*E+C*C>p)){if(this.body[f]===this.body[w]){let P=this.origin[f]*3,D=this.origin[w]*3,I=u[P]-u[D],F=u[P+1]-u[D+1],z=u[P+2]-u[D+2];if(I*I+F*F+z*z<r*r*4.8)continue}c.push(f,w)}}}let v=l(x,m,g),M=o.get(v);M?M.push(f):o.set(v,[f])}}collide(){let{x:t,p:e,w:n,pairs:s,heat:r}=this,a=this.touch,o=.35;for(let l=0;l<s.length;l+=2){let c=s[l],u=s[l+1],h=c*3,d=u*3,p=t[d]-t[h],f=t[d+1]-t[h+1],x=t[d+2]-t[h+2],m=p*p+f*f+x*x;if(m>=a*a||m<1e-6)continue;let g=Math.sqrt(m),v=n[c]+n[u],M=p/g,y=f/g,b=x/g,S=Math.min(a-g,.35)/v;t[h]-=M*S*n[c],t[h+1]-=y*S*n[c],t[h+2]-=b*S*n[c],t[d]+=M*S*n[u],t[d+1]+=y*S*n[u],t[d+2]+=b*S*n[u];let _=t[d]-e[d]-t[h]+e[h],w=t[d+1]-e[d+1]-t[h+1]+e[h+1],R=t[d+2]-e[d+2]-t[h+2]+e[h+2],E=_*M+w*y+R*b;_-=M*E,w-=y*E,R-=b*E;let C=o/v;if(t[h]+=_*C*n[c],t[h+1]+=w*C*n[c],t[h+2]+=R*C*n[c],t[d]-=_*C*n[u],t[d+1]-=w*C*n[u],t[d+2]-=R*C*n[u],this.body[c]!==this.body[u]){this.hits++;let P=Math.hypot(_,w,R)/ze;P>25&&(r[c]=Math.min(1,r[c]+P*2e-5),r[u]=Math.min(1,r[u]+P*2e-5)),this.firstHit===void 0&&(this.firstHit=this.time,this.hitAt=[(t[h]+t[d])/2,(t[h+1]+t[d+1])/2,(t[h+2]+t[d+2])/2])}}}momentum(){let{m:t,v:e,x:n,N:s}=this,r=[0,0,0],a=[0,0,0],o=0;for(let l=0;l<s;l++){let c=l*3,u=t[l];o+=u;for(let h=0;h<3;h++)r[h]+=u*e[c+h];a[0]+=u*(n[c+1]*e[c+2]-n[c+2]*e[c+1]),a[1]+=u*(n[c+2]*e[c]-n[c]*e[c+2]),a[2]+=u*(n[c]*e[c+1]-n[c+1]*e[c])}return{P:r,A:a,mass:o}}};var cl=class{constructor(t,e){this.s=t,this.cap=e,this.nodeRows=Math.ceil(e*4/1024),this.nodes=new Float32Array(this.nodeRows*1024*4),this.cellRows=Math.ceil(t.Q*3/1024),this.cells=new Float32Array(this.cellRows*1024*4),this.D=new Float64Array(e*9),this.n=new Float32Array(e),this.es=new Float32Array(e),this.ex=new Float32Array(e),this.inv=new Float64Array(t.Q*9),this.len=new Float64Array(t.Q*2),this.amp=new Float32Array(t.Q*8),this.opened=[],this.wasOpen=new Uint8Array(t.Q*4),this.bays=new Uint8Array(t.bays);let n=t.rest,s=t.quads;for(let r=0;r<t.Q;r++){let[a,o,l,c]=[0,1,2,3].map(v=>s[r*4+v]*3),u=[],h=[],d=[0,1,2].map(v=>t.normal[r*3+v]);for(let v=0;v<3;v++)u[v]=(n[o+v]+n[l+v]-n[a+v]-n[c+v])/2,h[v]=(n[c+v]+n[l+v]-n[a+v]-n[o+v])/2;let p=(v,M)=>[v[1]*M[2]-v[2]*M[1],v[2]*M[0]-v[0]*M[2],v[0]*M[1]-v[1]*M[0]],f=p(h,d),x=p(d,u),m=p(u,h),g=u[0]*f[0]+u[1]*f[1]+u[2]*f[2]||1;for(let v=0;v<3;v++)this.inv[r*9+v]=f[v]/g,this.inv[r*9+3+v]=x[v]/g,this.inv[r*9+6+v]=m[v]/g;this.len[r*2]=Math.hypot(...u),this.len[r*2+1]=Math.hypot(...h)}}reset(){this.wasOpen.fill(0),this.bays.fill(0),this.opened.length=0}pose({x:t,q:e,N:n,origin:s,heat:r,scorch:a,well:o,t:l}){let{s:c,D:u,n:h,es:d,ex:p,inv:f,len:x,nodes:m}=this,g=c.rest,v=c.Q,M=o?.cut(l)??0;u.fill(0,0,n*9),h.fill(0,0,n),d.fill(0,0,n),p.fill(0,0,n);for(let y=0;y<v;y++){if(M&&o.outer[y]<M)continue;let b=y*4,S=e[b],_=e[b+1],w=e[b+2],R=e[b+3],E=S*3,C=_*3,P=w*3,D=R*3,I=y*9,F=(t[C]+t[P]-t[E]-t[D])*.5,z=(t[C+1]+t[P+1]-t[E+1]-t[D+1])*.5,G=(t[C+2]+t[P+2]-t[E+2]-t[D+2])*.5,j=(t[D]+t[P]-t[E]-t[C])*.5,Y=(t[D+1]+t[P+1]-t[E+1]-t[C+1])*.5,Q=(t[D+2]+t[P+2]-t[E+2]-t[C+2])*.5,U=z*Q-G*Y,B=G*j-F*Q,et=F*Y-z*j,H=1/(Math.sqrt(U*U+B*B+et*et)+1e-9);U*=H,B*=H,et*=H;let st=f[I],it=f[I+1],W=f[I+2],J=f[I+3],ft=f[I+4],dt=f[I+5],lt=f[I+6],ut=f[I+7],vt=f[I+8],ht=F*st+j*J+U*lt,Ot=F*it+j*ft+U*ut,Et=F*W+j*dt+U*vt,qt=z*st+Y*J+B*lt,It=z*it+Y*ft+B*ut,Jt=z*W+Y*dt+B*vt,kt=G*st+Q*J+et*lt,Yt=G*it+Q*ft+et*ut,Me=G*W+Q*dt+et*vt,le=Math.sqrt(F*F+z*z+G*G)/x[y*2]-1,V=Math.sqrt(j*j+Y*Y+Q*Q)/x[y*2+1]-1;for(let Ee=0;Ee<4;Ee++){let Dt=e[b+Ee],Gt=Dt*9;u[Gt]+=ht,u[Gt+1]+=Ot,u[Gt+2]+=Et,u[Gt+3]+=qt,u[Gt+4]+=It,u[Gt+5]+=Jt,u[Gt+6]+=kt,u[Gt+7]+=Yt,u[Gt+8]+=Me,h[Dt]++,d[Dt]+=le,p[Dt]+=V}}for(let y=0;y<n;y++){let b=1/(h[y]||1),S=y*9,_=s[y]*3,w=y*3,R=y*16,E=g[_],C=g[_+1],P=g[_+2];for(let D=0;D<3;D++){let I=u[S+D*3]*b,F=u[S+D*3+1]*b,z=u[S+D*3+2]*b;m[R+D*4]=I,m[R+D*4+1]=F,m[R+D*4+2]=z,m[R+D*4+3]=t[w+D]-I*E-F*C-z*P}m[R+12]=d[y]*b,m[R+13]=p[y]*b,m[R+14]=r?r[y]:0,m[R+15]=a?a[_/3]:0}this.rims(t,e,o,M)}rims(t,e,n,s){let{s:r,amp:a,cells:o,wasOpen:l}=this,c=r.Q,u=r.next,h=r.nextA,d=r.nextB;if(this.bays.fill(0),s)for(let p=0;p<r.bays;p++)n.bayReach[p]<s&&(this.bays[p]=1);for(let p=0;p<c;p++){let f=p*12,x=p*4;if(s&&n.outer[p]<s){o[f]=-1;continue}o[f]=e[x],o[f+1]=e[x+1],o[f+2]=e[x+2],o[f+3]=e[x+3];for(let m=0;m<4;m++){let g=x+m,v=u[g],M=0,y=0;if(v>=0&&!(s&&n.outer[v]<s)){let b=e[g],S=e[v*4+h[g]],_=e[x+(m+1&3)],w=e[v*4+d[g]];b!==S&&(M=Yd(t,b*3,S*3)),_!==w&&(y=Yd(t,_*3,w*3)),(M>0||y>0)&&(this.bays[r.bay[p]]=1),M>.3&&y>.3&&!l[g]&&(l[g]=1,this.opened.push(g))}o[f+4+m*2]=a[p*8+m*2]=M,o[f+5+m*2]=a[p*8+m*2+1]=y}}}};function Yd(i,t,e){let n=Math.sqrt((i[t]-i[e])**2+(i[t+1]-i[e+1])**2+(i[t+2]-i[e+2])**2)/11;return n>1?1:n}var Fe={hull:0,lining:1,rim:2,deck:3,truss:4,fitting:5,engine:6,machine:7,glass:8},Or=3.2;function $d(i,{skin:t,plate:e},{detail:n=1}={}){let s=[],r=[],a=[],o=[],l=[],c=[],u=[],h=[],d=Array.from({length:i.bays},()=>[]),p=Array.from({length:i.bays},()=>[]),f=u,x=null,m=i.rest,g=i.quads,v=0,M=(U,B,et)=>m[g[U*4+B]*3+et],y=(U,B,et,H)=>(M(U,0,H)*(1-B)+M(U,1,H)*B)*(1-et)+(M(U,3,H)*(1-B)+M(U,2,H)*B)*et,b=(U,B,et,H,st,it,W,J,ft)=>(s.push(B[0],B[1],B[2]),r.push(Math.round(et[0]*127),Math.round(et[1]*127),Math.round(et[2]*127),0),a.push(U),o.push(Math.round(Math.min(1,Math.max(0,H))*65535),Math.round(Math.min(1,Math.max(0,st))*65535)),Math.abs(et[0])>.7?l.push(B[2],B[1]):Math.abs(et[1])>Math.abs(et[2])?l.push(B[0],B[2]):l.push(B[0],B[1]),c.push(it,W,Math.round(J*255),Math.round(ft*255)),v++),S=(U,B,et,H)=>{let st=H?[U,et,B]:[U,B,et];f.push(...st),x?.push(...st)},_=(U,B,et,H,st,it,W)=>{let J=v,ft=it?W.map(dt=>-dt):W;for(let dt=0;dt<=B;dt++)for(let lt=0;lt<=B;lt++){let ut=lt/B,vt=dt/B;b(U,[0,1,2].map(ht=>y(U,ut,vt,ht)+W[ht]*et),ft,ut,vt,H,255,st,i.tint[U])}for(let dt=0;dt<B;dt++)for(let lt=0;lt<B;lt++){let ut=J+dt*(B+1)+lt;S(ut,ut+1,ut+B+2,it),S(ut,ut+B+2,ut+B+1,it)}},w=(U,B,et,H,st)=>{for(let it=0;it<4;it++){let W=v,J=ut=>it===0?[ut,0]:it===1?[1,ut]:it===2?[1-ut,1]:[0,1-ut],ft=J(.5),dt=[0,1,2].map(ut=>y(U,ft[0],ft[1],ut)-i.centre[U*3+ut]),lt=Math.hypot(...dt)||1;for(let ut=0;ut<3;ut++)dt[ut]/=lt;for(let ut=0;ut<=B;ut++){let[vt,ht]=J(ut/B);for(let Ot of[et,H])b(U,[0,1,2].map(Et=>y(U,vt,ht,Et)+st[Et]*Ot),dt,vt,ht,Fe.rim,it,1,i.tint[U])}for(let ut=0;ut<B;ut++){let vt=W+ut*2;S(vt,vt+1,vt+3),S(vt,vt+3,vt+2)}}},R=(U,B,et,H,st,it,W,{type:J=Fe.fitting,base:ft=0,ao:dt=.55,rnd:lt=.5,taper:ut=0,turn:vt=0}={})=>{let ht=[0,1,2].map(Dt=>M(U,1,Dt)-M(U,0,Dt)),Ot=[0,1,2].map(Dt=>M(U,3,Dt)-M(U,0,Dt)),Et=Math.hypot(...ht)||1,qt=Math.hypot(...Ot)||1,It=x;W<4&&Math.min(st,it)<9&&(x=null);let Jt=[0,1,2].map(Dt=>y(U,et,H,Dt)),kt=ht.map(Dt=>Dt/Et);if(Math.abs(B[0])<.8){let Dt=[0,-B[2],B[1]],Gt=Math.hypot(...Dt),gt=Dt[1]*ht[1]+Dt[2]*ht[2]<0?-1:1;Math.abs(ht[0])<Et*.5&&(kt=Dt.map(jt=>jt/Gt*gt))}let Yt=[B[1]*kt[2]-B[2]*kt[1],B[2]*kt[0]-B[0]*kt[2],B[0]*kt[1]-B[1]*kt[0]],Me=Yt[0]*Ot[0]+Yt[1]*Ot[1]+Yt[2]*Ot[2]<0?-1:1;if(Yt=Yt.map(Dt=>Dt*Me),vt){let Dt=Math.cos(vt),Gt=Math.sin(vt),gt=kt.map((jt,Lt)=>jt*Dt+Yt[Lt]*Gt);Yt=Yt.map((jt,Lt)=>jt*Dt-kt[Lt]*Gt),kt=gt}let le=(Dt,Gt,gt)=>{let jt=gt>0?1-ut:1;return[[0,1,2].map(zt=>Jt[zt]+kt[zt]*Dt*st*.5*jt+Yt[zt]*Gt*it*.5*jt+B[zt]*(ft+(gt>0?W:-1))),et+Dt*st*.5/Et,H+Gt*it*.5/qt]},V=(Dt,Gt,gt)=>{let jt=v;Dt.forEach((A,$)=>b(U,A[0],Gt,A[1],A[2],J,255,gt[$],lt));let Lt=[0,1,2].map(A=>Dt[1][0][A]-Dt[0][0][A]),zt=[0,1,2].map(A=>Dt[2][0][A]-Dt[0][0][A]),N=(Lt[1]*zt[2]-Lt[2]*zt[1])*Gt[0]+(Lt[2]*zt[0]-Lt[0]*zt[2])*Gt[1]+(Lt[0]*zt[1]-Lt[1]*zt[0])*Gt[2]<0;S(jt,jt+1,jt+2,N),S(jt,jt+2,jt+3,N)},Ee=1;V([le(-1,-1,1),le(1,-1,1),le(1,1,1),le(-1,1,1)],B,[Ee,Ee,Ee,Ee]);for(let[Dt,Gt]of[[0,1],[0,-1],[1,1],[1,-1]]){let gt=(Dt?Yt:kt).map(Lt=>Lt*Gt),jt=Dt?[[-1,Gt],[1,Gt]]:[[Gt,-1],[Gt,1]];V([le(...jt[0],0),le(...jt[1],0),le(...jt[1],1),le(...jt[0],1)],gt,[dt,dt,Ee,Ee])}x=It},E=(U,B,et,H,st,it,W)=>{let J=[0,1,2].map(ht=>y(U,et,H,ht)),ft=18,dt=Math.abs(B[1])<.9?[0,1,0]:[1,0,0],lt=[B[1]*dt[2]-B[2]*dt[1],B[2]*dt[0]-B[0]*dt[2],B[0]*dt[1]-B[1]*dt[0]],ut=Math.hypot(...lt);for(let ht=0;ht<3;ht++)lt[ht]/=ut;let vt=[B[1]*lt[2]-B[2]*lt[1],B[2]*lt[0]-B[0]*lt[2],B[0]*lt[1]-B[1]*lt[0]];for(let ht of[0,1])for(let Ot=0;Ot<2;Ot++){let Et=v,qt=[[st,0],[st+(it-st)*.62,W*.4],[it,W]].slice(Ot,Ot+2);for(let[It,Jt]of qt)for(let kt=0;kt<=ft;kt++){let Yt=kt/ft*6.2832,Me=[0,1,2].map(V=>(lt[V]*Math.cos(Yt)+vt[V]*Math.sin(Yt))*(ht?-1:1)),le=It-ht*1.2;b(U,[0,1,2].map(V=>J[V]+(lt[V]*Math.cos(Yt)+vt[V]*Math.sin(Yt))*le+B[V]*Jt),Me,et,H,ht?Fe.engine:Fe.fitting,255,ht?1-Jt/W:.8,.3)}for(let It=0;It<ft;It++){let Jt=Et+It;S(Jt,Jt+1,Jt+ft+2,ht),S(Jt,Jt+ft+2,Jt+ft+1,ht)}}},C=(U,B,et,H,st)=>{let it=[0,1,2].map(ht=>y(U,et,H,ht)),W=Math.abs(B[1])<.9?[0,1,0]:[1,0,0],J=[B[1]*W[2]-B[2]*W[1],B[2]*W[0]-B[0]*W[2],B[0]*W[1]-B[1]*W[0]],ft=Math.hypot(...J);for(let ht=0;ht<3;ht++)J[ht]/=ft;let dt=[B[1]*J[2]-B[2]*J[1],B[2]*J[0]-B[0]*J[2],B[0]*J[1]-B[1]*J[0]],lt=v,ut=12,vt=4;for(let ht=0;ht<=vt;ht++)for(let Ot=0;Ot<=ut;Ot++){let Et=Ot/ut*6.2832,qt=ht/vt*1.5708,It=[0,1,2].map(Jt=>(J[Jt]*Math.cos(Et)+dt[Jt]*Math.sin(Et))*Math.cos(qt)+B[Jt]*Math.sin(qt));b(U,[0,1,2].map(Jt=>it[Jt]+It[Jt]*st),It,et,H,Fe.fitting,255,.5+.5*ht/vt,.8)}for(let ht=0;ht<vt;ht++)for(let Ot=0;Ot<ut;Ot++){let Et=lt+ht*(ut+1)+Ot;S(Et,Et+1,Et+ut+2),S(Et,Et+ut+2,Et+ut+1)}};for(let U=0;U<i.Q;U++){let B=i.kind[U],et=[0,1,2].map(W=>i.normal[U*3+W]),H=i.hulls?.findLast(W=>U>=W.firstQuad)??i,st=()=>{f=u,x=h},it=W=>{f=d[i.bay[U]],x=W?p[i.bay[U]]:null};if(B===de.shell||B===de.cap){let[W,J,ft]=[0,1,2].map(It=>i.centre[U*3+It]),dt=W/H.length+.5,lt=H.profile(Math.min(1,Math.max(0,dt))),vt=(B===de.cap?Math.sign(W)*et[0]:(J-lt.y)*et[1]+ft*et[2])<0,ht=vt?et.map(It=>-It):et;st(),P(U,t,0,Fe.hull,1,vt,ht,et),it(!1),P(U,Math.max(2,t>>1),-Or,Fe.lining,.75,!vt,ht,et,!0),w(U,t,0,-Or,ht);let Ot=Ne("fit"+H.design+Math.round(W/9)+"/"+Math.round(J/9)+"/"+Math.round(Math.abs(ft)/9)),Et=ft<0,qt=It=>Et?1-It:It;if(B===de.shell)R(U,ht.map(It=>-It),.5,.04,D(U,0)*.98,1.6,5.5,{type:Fe.lining,base:Or,ao:.6,rnd:.2}),R(U,ht.map(It=>-It),.04,.5,1.3,D(U,3)*.98,3.4,{type:Fe.lining,base:Or,ao:.6,rnd:.3}),t>3&&R(U,ht.map(It=>-It),.54,.5,1,D(U,3)*.98,2.4,{type:Fe.lining,base:Or,ao:.6,rnd:.4}),st(),G(U,ht,dt,lt,J,ft,Ot,qt,H);else if(W<0&&H.design==="ship"){st();let It=[[0,0,27],[-52,18,17],[52,18,17],[-52,-22,17],[52,-22,17]];for(let[Jt,kt,Yt]of It)I(U,Jt,kt+lt.y)&&(E(U,ht,...F(U,Jt,kt+lt.y),Yt*.5,Yt,Yt*1.5),R(U,ht,...F(U,Jt,kt+lt.y),Yt*1.5,Yt*1.5,5,{rnd:.2,turn:.78}))}else for(let It=(st(),0);It<3*n;It++)R(U,ht,Ot(),Ot(),Ot.range(3,12),Ot.range(3,12),Ot.range(1,7),{rnd:Ot()})}else{let W=B===de.deck?Fe.deck:Fe.truss,J=Ne("in"+U);if(it(!0),_(U,e,.9,W,.8,!1,et),it(!1),_(U,e,-.9,W,.55,!0,et),w(U,e,.9,-.9,et),B===de.deck){let ft=et[1]>0?et:et.map(dt=>-dt);for(let dt=0;dt<(n>.7?3:1);dt++){let lt=J()<.25;R(U,ft,J.range(.15,.85),J.range(.15,.85),J.range(2.5,8),J.range(2.5,8),lt?J.range(9,19):J.range(1.5,6),{type:Fe.machine,base:.9,rnd:J()})}R(U,ft.map(dt=>-dt),.5,.5,D(U,0)*.98,1.4,3,{type:Fe.truss,base:.9,rnd:.5})}else(B===de.web||B===de.bulkhead)&&(R(U,et,.5,.5,1.6,D(U,3),2.2,{type:Fe.truss,base:.9,rnd:.5}),R(U,et.map(ft=>-ft),.5,.5,D(U,0),1.6,2.2,{type:Fe.truss,base:.9,rnd:.5}))}}function P(U,B,et,H,st,it,W,J,ft){let dt=v,lt=ft?W.map(ut=>-ut):W;for(let ut=0;ut<=B;ut++)for(let vt=0;vt<=B;vt++)b(U,[0,1,2].map(ht=>y(U,vt/B,ut/B,ht)+W[ht]*et),lt,vt/B,ut/B,H,255,st,i.tint[U]);for(let ut=0;ut<B;ut++)for(let vt=0;vt<B;vt++){let ht=dt+ut*(B+1)+vt,Ot=x;if(B%2===0&&(x=null),S(ht,ht+1,ht+B+2,it),S(ht,ht+B+2,ht+B+1,it),x=Ot,x&&B%2===0&&vt%2===0&&ut%2===0){let Et=B+1,qt=[[ht,ht+2,ht+2*Et+2],[ht,ht+2*Et+2,ht+2*Et]];for(let[It,Jt,kt]of qt)x.push(...it?[It,kt,Jt]:[It,Jt,kt])}}}function D(U,B){return Math.hypot(...[0,1,2].map(et=>M(U,B,et)-M(U,(B+1)%4,et)))}function I(U,B,et){let H=[0,1,2,3].map(it=>M(U,it,2)),st=[0,1,2,3].map(it=>M(U,it,1));return B>=Math.min(...H)&&B<Math.max(...H)&&et>=Math.min(...st)&&et<Math.max(...st)}function F(U,B,et){let H=[.5,.5],st=1e9;for(let it=0;it<=8;it++)for(let W=0;W<=8;W++){let J=(y(U,it/8,W/8,2)-B)**2+(y(U,it/8,W/8,1)-et)**2;J<st&&(st=J,H=[it/8,W/8])}return H}function z(U){return U<0}function G(U,B,et,H,st,it,W,J,ft){let dt=D(U,0),lt=D(U,3),ut=B[1]>.8,vt=B[1]<-.8,ht=Math.abs(B[2])>.7,Ot=ft.design==="ship"?H.w<82&&et<.85:H.w<70,Et=lt/ft.length,qt=ht&&Math.abs(st-H.y)<14,It=(ut||vt)&&Math.abs(it)<dt*1.1,Jt=(kt,Yt,Me,le)=>{for(let V=0;V<kt;V++){let Ee=W.range(1.5,Yt),Dt=W.range(1.5,Me),Gt=W.range(.8,le);R(U,B,J(W.range(.08,.92)),W.range(.08,.92),Ee,Dt,Gt,{rnd:W(),taper:W()<.25?.2:0})}};if(!Ot&&!qt&&(W()<.86&&R(U,B,J(.5),.5,dt*.93,lt*W.pick([.95,.95,.62]),W.range(.7,1.7),{type:Fe.hull,ao:.7,rnd:W(),taper:.02}),W()<.2*n&&Jt(2+W()*3,5,8,2.2),W()<.12*n&&R(U,B,J(W.range(.3,.7)),.5,dt*.3,lt*.7,W.range(2,3.4),{type:Fe.hull,ao:.6,rnd:W(),taper:.12})),Ot&&(Jt((5+W()*6)*n,6,8,5),W()<.4&&R(U,B,J(.5),.5,dt*.6,lt*.8,W.range(3,6),{rnd:W(),taper:.1})),qt&&Jt((4+W()*4)*n,5,6,2.6),(Ot||qt)&&n>.5)for(let kt=0;kt<3;kt++)R(U,B,J(W.range(.1,.9)),.5,W.range(.6,1.5),lt*1.01,W.range(1,2.4),{rnd:W()});if((Ot||It)&&W()<.06&&R(U,B,J(W()),W(),.6,.6,W.range(10,26),{rnd:.9}),ft.design==="ship"){if(ut&&Math.abs(it)<dt*1.1&&et>.3&&et<.665){let kt=Math.max(0,1-Math.abs(et-.56)/.11),Yt=Math.max(kt*kt*46,7*W.range(.6,1.3)),Me=J(.36),le=dt*.8*(1-.15*kt);R(U,B,Me,.5,le,lt*.9,Yt*.55+3,{type:Fe.hull,rnd:W(),taper:.05,ao:.5}),R(U,B,Me-(z(it)?-.05:.05),.5,le*.68,lt*.74,Yt*.45+2,{base:Yt*.55+3,type:Fe.hull,rnd:W(),taper:.08,ao:.5}),kt>.55&&(R(U,B,Me,.5,le*.72,lt*.4,5,{base:Yt+5,type:Fe.glass,rnd:.5}),R(U,B,Me,.5,le*.8,lt*.5,2.4,{base:Yt+10,rnd:.4}),R(U,B,Me,.4,.9,.9,34*kt,{base:Yt+12,rnd:.9})),Jt(4*n,3,4,2)}for(let kt of[.27,.32,.62,.67])if((ut||vt)&&Math.abs(et-kt)<Et*.5&&Math.abs(it)>dt*1.6&&Math.abs(it)<dt*2.7){R(U,B,.5,.5,17,16,3,{rnd:.3,taper:.1}),R(U,B,.5,.5,13,14,6.5,{base:3,rnd:.6,taper:.28});for(let Yt of[-.12,.12])R(U,B,.5+Yt,1.05,1.5,30,1.7,{base:5,rnd:.1})}}else!Ot&&W()<.1&&C(U,B,J(.5),.5,W.range(5,8))}let j=new Le;j.setAttribute("position",new Pe(new Float32Array(s),3)),j.setAttribute("normal",new Pe(new Int8Array(r),4,!0)),j.setAttribute("cell",new Pe(new Float32Array(a),1)),j.setAttribute("st",new Pe(new Uint16Array(o),2,!0)),j.setAttribute("uv",new Pe(new Float32Array(l),2)),j.setAttribute("mat",new Pe(new Uint8Array(c),4));let Y=(U,B,et)=>{let H=B.length,st=[[0,H]];for(let J of et)st.push([H,J.length]),H+=J.length;let it=new Uint32Array(H),W=0;for(let J of[B,...et])it.set(J,W),W+=J.length;U.setIndex(new Pe(it,1)),U.boundingSphere=new Nn(new X,1e6),U.userData.range=st};Y(j,u,d);let Q=new Le;for(let U of["position","normal","cell","st","uv","mat"])Q.setAttribute(U,j.attributes[U]);return Y(Q,h,p),{hull:j,shade:Q}}var y_=new Ni(-1,1,1,-1,0,1),rh=class extends Le{constructor(){super(),this.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ie([0,2,0,0,2,0],2))}},M_=new rh,Fi=class{constructor(t){this._mesh=new ke(M_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,y_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Zd=`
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
`,Jd=`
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
`,Kd=Zd+`
uniform mat4 viewMatrix,projectionMatrix;
uniform float uPower[40],uGas[40],uPick;
out vec3 vN,vT,vB,vP,vRest;out vec2 vUV,vST;out vec4 vMat,vS,vSeam;out float vRim,vPower,vGas,vPick;
out vec2 vSlope;
void main(){${Jd}
  vN=n;
  vT=M*(ends?vec3(0.,0.,1.):vec3(1.,0.,0.));
  vB=M*(ends?vec3(0.,1.,0.):flat_?vec3(0.,0.,1.):vec3(0.,1.,0.));
  vP=world;vRest=rest;vUV=uv;vST=st;vMat=mat;vS=vec4(strain,S.zw);vSeam=seam;vRim=edge<4?1.:rim;vSlope=b3.yz;
  int bay=clamp(int(at(tFixed,id*3).w+.5),0,39);
  vPower=uPower[bay];vGas=uGas[bay];vPick=uPick>=-.5&&id==int(uPick+.5)?1.:0.;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Qd=Zd+`
uniform mat4 viewMatrix,projectionMatrix;
out vec3 vRest;
void main(){${Jd}
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Br=`
uniform vec4 uCut,uWell;
float wellDistance(vec3 p){return uWell.w>0.?length(p-uWell.xyz)-uWell.w:1e5;}
bool clipped(vec3 p){return dot(p,uCut.xyz)>uCut.w||wellDistance(p)<0.;}
`,jd=`precision highp float;in vec3 vRest;out vec4 o;
${Br}
void main(){if(clipped(vRest))discard;o=vec4(1.);}`,tf=`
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
`,ef=`
precision highp float;precision highp int;
uniform sampler2D tPanel,tCloud,tMark;
uniform float uDetail,uWave,uTime,uStressView,uPlateGrid,uPaint;
uniform vec3 uEye;
${Br}
in vec3 vN,vT,vB,vP,vRest;in vec2 vUV,vST;in vec4 vMat,vS,vSeam;in float vRim,vPower,vGas,vPick;in vec2 vSlope;
out vec4 o;
${tf}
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
}`,nf=`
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
}`,sf=`
precision highp float;uniform vec3 uEye;uniform sampler2D tCloud;
in vec3 vP,vN,vL;in float vHot,vSeed;out vec4 o;
${tf}
void main(){
  vec3 v=normalize(uEye-vP),n=normalize(vN);
  float f=texture(tCloud,vL.xz*.31+vSeed*5.).r,edge=smoothstep(.55,1.,max(abs(vL.x),abs(vL.z)));
  vec3 c=surface(vP,n,v,mix(vec3(.13,.14,.15),vec3(.5,.47,.43),step(.5,vSeed))*(.4+f),.42,.6,1.,shade(vP,n));
  c+=ember(vHot*(.35+.65*edge)*(.6+.6*f))*1.1;
  o=vec4(min(c,vec3(60.)),1.);
}`,rf=`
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
}`,af=`
precision highp float;in float vHeat,vAcross;out vec4 o;
void main(){float t=max(vHeat,0.);o=vec4(vec3(pow(t,.8)*4.,pow(t,1.7)*2.1,pow(t,3.)*1.2)*(1.-vAcross*vAcross),0.);}`,of=`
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
}`,lf=`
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
}`,cf=`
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
}`,Bs="in vec3 position;in vec2 uv;out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",hf=`precision highp float;uniform mat4 viewMatrix,projectionMatrix;uniform float uPoint;uniform vec3 uPlanet;in vec3 position;in vec4 tint;out vec3 vC;
void main(){vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;gl_Position.z=p.w*.999999;
float m=dot(position,uPlanet);if(m>0.&&sqrt(1.-m*m)<.63)gl_Position=vec4(0.,0.,2.,1.);
vC=tint.rgb*min(1.,tint.a);gl_PointSize=max(1.,tint.a)*uPoint;}`,uf="precision highp float;in vec3 vC;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(vC*smoothstep(1.,.1,r),0.);}",df=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t;uniform vec2 uTexel;uniform float uFirst;
vec3 s(vec2 d){vec3 c=texture(t,vUv+d*uTexel).rgb;if(uFirst>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.7,2.4,l)/(1.+l*.05);}return c;}
void main(){o=vec4(s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.);}`,ff=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tBase;uniform vec2 uTexel;uniform float uMix;
void main(){vec3 c=texture(t,vUv).rgb*.25;
for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;c+=texture(t,vUv+d*uTexel).rgb*.0625;}
c+=(texture(t,vUv+vec2(1.,0.)*uTexel).rgb+texture(t,vUv-vec2(1.,0.)*uTexel).rgb+texture(t,vUv+vec2(0.,1.)*uTexel).rgb+texture(t,vUv-vec2(0.,1.)*uTexel).rgb)*.125;
o=vec4(texture(tBase,vUv).rgb+c*uMix,1.);}`,pf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D tScene,tPuff;
void main(){vec4 p=texture(tPuff,vUv);o=vec4(texture(tScene,vUv).rgb*(1.-p.a)+p.rgb,1.);}`,mf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tBloom;uniform float uExposure,uTime,uBloom;uniform vec2 uView;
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
}`;function gf(i=1024){let t=Ne("plating"),e=new Float32Array(i*i).fill(1),n=new Float32Array(i*i).fill(.5),s=new Float32Array(i*i),r=h=>(h%i+i)%i,a=(h,d,p,f,x,m,g)=>{for(let v=0;v<x;v++)for(let M=0;M<f;M++){let y=r(p+v)*i+r(d+M);h[y]=g?h[y]+m:m}},o=(h,d,p,f,x)=>{let m=p>f?p/f:f/p;if(x>0&&(Math.max(p,f)>150||t()<.86)&&Math.max(p,f)>26){let y=t.range(.3,.7);if(m>1.5?p>f:t()<.5){let b=Math.round(p*y);o(h,d,b,f,x-1),o(h+b,d,p-b,f,x-1)}else{let b=Math.round(f*y);o(h,d,p,b,x-1),o(h,d+b,p,f-b,x-1)}return}let g=t.range(-.5,.5),v=.5+(t()-.5)*(t()<.2?.95:.42);a(e,h,d,p,f,1+g),a(n,h,d,p,f,v),a(e,h,d,p,1,.1),a(e,h,d,1,f,.1),a(n,h,d,p,1,-.34,!0),a(n,h,d,1,f,-.34,!0);let M=t();if(M<.13&&p>20&&f>14){for(let y=4;y<f-4;y+=4)a(e,h+4,d+y,p-8,2,.2);a(n,h+4,d+4,p-8,f-8,-.16,!0)}else if(M<.24&&p>22&&f>16)a(e,h+5,d+5,p-10,f-10,1.8+g),a(n,h+5,d+5,p-10,f-10,.07,!0);else if(M<.33&&p>30&&f>12){let y=f>34?2:1;for(let b=0;b<y;b++){let S=d+Math.round(f*(b+1)/(y+1));for(let _=6;_<p-7;_+=7)a(e,h+_,S,3,5,.3),t()<.7&&a(s,h+_,S,3,5,t.range(.4,1))}}else if(M<.42)for(let y=0;y<4;y++)a(e,h+3+Math.floor(t()*Math.max(1,p-10)),d+3+Math.floor(t()*Math.max(1,f-10)),t.range(2,7)|0,t.range(2,7)|0,2.2+g)},l=i/2;for(let h of[0,l])for(let d of[0,l])o(h,d,l,l,7);let c=new Uint8Array(i*i*4),u=hl(i,t);for(let h=0;h<i;h++)for(let d=0;d<i;d++){let p=h*i+d,f=e[h*i+r(d+1)]-e[h*i+r(d-1)],x=e[r(h+1)*i+d]-e[r(h-1)*i+d];c[p*4]=128-f*52,c[p*4+1]=128-x*52,c[p*4+2]=Math.max(0,Math.min(255,(n[p]+(u[p]-.5)*.42)*255)),c[p*4+3]=s[p]*255}return vf(c,i)}function hl(i,t){let e=new Float32Array(i*i),n=0;for(let s=3;s<9;s++){let r=1<<s,a=Float32Array.from({length:r*r},t),o=.62**(s-3);n+=o;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let u=c/i*r,h=l/i*r,d=u|0,p=h|0,f=u-d,x=h-p;f=f*f*(3-2*f),x=x*x*(3-2*x);let m=(g,v)=>a[v%r*r+g%r];e[l*i+c]+=o*((m(d,p)*(1-f)+m(d+1,p)*f)*(1-x)+(m(d,p+1)*(1-f)+m(d+1,p+1)*f)*x)}}for(let s=0;s<e.length;s++)e[s]/=n;return e}function xf(i=256){let t=hl(i,Ne("a")),e=hl(i,Ne("b")),n=hl(i,Ne("c")),s=new Uint8Array(i*i*4),r=a=>Math.max(0,Math.min(255,((a-.5)*2.1+.5)*255));for(let a=0;a<t.length;a++)s[a*4]=r(t[a]),s[a*4+1]=r(e[a]),s[a*4+2]=r(n[a]),s[a*4+3]=255;return vf(s,i)}function vf(i,t){let e=new Ei(i,t,t);return e.wrapS=e.wrapT=Ss,e.magFilter=Ve,e.minFilter=Hn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function _f(){let i=document.createElement("canvas");i.width=1024,i.height=256;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,256),t.fillStyle="#fff",t.font='700 200px "Arial Narrow", "Roboto Condensed", Arial, sans-serif',t.textBaseline="middle",t.fillText("ITHACA",30,136,960);let e=new fr(i);return e.anisotropy=8,e}var Ui=(i,t,e,n={})=>new bn({glslVersion:Un,vertexShader:i,fragmentShader:t,uniforms:e,...n}),yf=6,Mf=6e4,ul=class{constructor(t,{low:e=!1}={}){let n=this.renderer=new il({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});n.autoClear=!1,n.outputColorSpace=Yi,n.toneMapping=Fn,this.low=e,this.gl=n.getContext();let s=this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2");this.queries=[];let r=gf(1024),a=xf(256),o=_f(),l=new X(-.7,.55,.36).normalize(),c=new X(.36,-.62,-.7).normalize();this.u={uSun:{value:l},uSunColor:{value:new X(1,.945,.87).multiplyScalar(8.6)},uPlanet:{value:c},uPlanetColor:{value:new X(.3,.46,.72).multiplyScalar(.62)},uFire:{value:[0,1,2,3].map(()=>new pe)},uTime:{value:0},uEye:{value:new X},tShadow:{value:null},uShadow:{value:new Se},uShadowStep:{value:1/2048},tPanel:{value:r},tCloud:{value:a},tMark:{value:o},uDetail:{value:1},uWave:{value:10},uSize:{value:1},uStressView:{value:0},uPlateGrid:{value:0},uPick:{value:-1},uPaint:{value:1},uCut:{value:new pe},uPower:{value:new Float32Array(40).fill(1)},uGas:{value:new Float32Array(40)},uWell:{value:new pe(0,0,0,0)},tNode:{value:null},tCell:{value:null},tFixed:{value:null},uStreak:{value:.05},uPixel:{value:new ee},uRight:{value:new X},uUp:{value:new X},tDepth:{value:null},uNearFar:{value:new ee(yf,Mf)},uView:{value:new ee},uRect:{value:new pe(0,0,1,1)},uUnproject:{value:new Se},uPoint:{value:1}};let u=e?1024:2048;this.shadow=new Be(u,u,{depthBuffer:!0,generateMipmaps:!1}),this.shadow.depthTexture=new Dn(u,u,vn),this.shadow.depthTexture.compareFunction=Pr,this.shadow.depthTexture.minFilter=this.shadow.depthTexture.magFilter=Ve,this.u.tShadow.value=this.shadow.depthTexture,this.u.uShadowStep.value=1/u,this.sunCamera=new Ni(-1,1,1,-1,1,10),this.hullMaterial=Ui(Kd,ef,this.u,{side:Qn}),this.depthMaterial=Ui(Qd,jd,this.u,{side:Je,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4}),this.sky=new Fi(Ui(Bs,cf,this.u,{depthTest:!1,depthWrite:!1})),this.down=new Fi(Ui(Bs,df,{t:{value:null},uTexel:{value:new ee},uFirst:{value:0}},{depthTest:!1,depthWrite:!1})),this.up=new Fi(Ui(Bs,ff,{t:{value:null},tBase:{value:null},uTexel:{value:new ee},uMix:{value:.9}},{depthTest:!1,depthWrite:!1})),this.merge=new Fi(Ui(Bs,pf,{tScene:{value:null},tPuff:{value:null}},{depthTest:!1,depthWrite:!1})),this.finish=new Fi(Ui(Bs,mf,{t:{value:null},tBloom:{value:null},uExposure:{value:1},uTime:this.u.uTime,uBloom:{value:.11},uView:this.u.uView},{depthTest:!1,depthWrite:!1})),this.stars=this.makeStars(),this.camera=new ln(38,1,yf,Mf),this.dpr=1}makeStars(){let t=Ne("stars"),e=[],n=[];for(let o=0;o<2600;o++){let l=t.range(-1,1),c=t()*6.2832,u=Math.sqrt(1-l*l),h=Math.pow(t(),7)*2.3+.32,d=t();e.push(u*Math.cos(c),l,u*Math.sin(c)),n.push(.8+.4*d,.92,1.25-.45*d,h)}let s=new Le;s.setAttribute("position",new Ie(e,3)),s.setAttribute("tint",new Ie(n,4));let r=new ur(s,Ui(hf,uf,this.u,{transparent:!0,depthWrite:!1,blending:Ki,blendSrc:Gn,blendDst:Gn}));r.frustumCulled=!1;let a=new xn;return a.add(r),a}size(t,e,n){this.w=t,this.h=e,this.dpr=n,this.renderer.setPixelRatio(1),this.renderer.setSize(Math.round(t*n),Math.round(e*n),!1);for(let s of["full","half"])this[s]?.dispose();this.chain?.forEach(s=>s.dispose()),this.targets=null}clear(){let t=this.renderer;t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,this.gl.drawingBufferWidth,this.gl.drawingBufferHeight),t.setClearColor(0,1),t.clear(!0,!1,!1)}buffers(t,e){if(this.targets===t+"x"+e)return;this.targets=t+"x"+e,this.full?.dispose(),this.half?.dispose(),this.sum?.dispose(),this.chain?.forEach(r=>r.dispose());let n={type:En,generateMipmaps:!1,depthBuffer:!1};this.full=new Be(t,e,{...n,depthBuffer:!0,samples:4}),this.full.depthTexture=new Dn(t,e,vn);let s=this.low?3:2;this.half=new Be(Math.ceil(t/s),Math.ceil(e/s),n),this.sum=new Be(t,e,n),this.chain=[];for(let r=1;r<=6;r++)this.chain.push(new Be(Math.max(2,t>>r),Math.max(2,e>>r),n),new Be(Math.max(2,t>>r),Math.max(2,e>>r),n))}begin(t){if(!this.timer||this.queries.length>8)return;let e=this.gl.createQuery();this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,e),this.queries.push({q:e,tag:t}),this.running=!0}end(){this.running&&(this.gl.endQuery(this.timer.TIME_ELAPSED_EXT),this.running=!1)}poll(t){for(;this.queries.length;){let{q:e,tag:n}=this.queries[0],s=this.gl;if(!s.getQueryParameter(e,s.QUERY_RESULT_AVAILABLE)||this.running&&this.queries.length===1)break;s.getParameter(this.timer.GPU_DISJOINT_EXT)||t(n,s.getQueryParameter(e,s.QUERY_RESULT)/1e6),s.deleteQuery(e),this.queries.shift()}}render(t,{focus:e,radius:n,exposure:s}){let{renderer:r,u:a,camera:o}=this,[l,c,u,h]=t.rect,[d,p,f,x]=t.scissor??t.rect;if(f<=0||x<=0)return;this.buffers(u,h),o.aspect=u/h,o.updateProjectionMatrix(),o.updateMatrixWorld();let m=o.matrixWorld.elements;a.uRight.value.set(m[0],m[1],m[2]),a.uUp.value.set(m[4],m[5],m[6]),a.uEye.value.copy(o.position),a.uUnproject.value.multiplyMatrices(o.matrixWorld,o.projectionMatrixInverse),a.uPixel.value.set(2/u,2/h),a.uPoint.value=Math.max(1,h/700),t.model.bind(a);let{well:g,t:v}=t.run;g?a.uWell.value.set(...g.source,g.cut(v)):a.uWell.value.set(0,0,0,0);let M=this.sunCamera,y=n;if(M.left=M.bottom=-y,M.right=M.top=y,M.near=1,M.far=y*4,M.position.copy(e).addScaledVector(a.uSun.value,y*2),M.lookAt(e),M.updateMatrixWorld(),M.updateProjectionMatrix(),a.uShadow.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),r.setRenderTarget(this.shadow),r.clear(),t.model.show(this),r.render(t.model.shadeScene,M),r.setRenderTarget(this.full),r.clear(),this.sky.render(r),r.render(this.stars,o),r.render(t.model.scene,o),t.outline?.visible&&r.render(t.outline.scene,o),g){let C=g.core(v,a.uCut.value.toArray());C>.1&&(t.horizon.scene.scale.setScalar(C),r.render(t.horizon.scene,o))}let b=a.uStressView.value>.5;b||r.render(t.solids,o),a.tDepth.value=this.full.depthTexture,a.uView.value.set(this.half.width,this.half.height),r.setRenderTarget(this.half),r.setClearColor(0,0),r.clear(),b||r.render(t.gas,o),this.merge.material.uniforms.tScene.value=this.full.texture,this.merge.material.uniforms.tPuff.value=this.half.texture,r.setRenderTarget(this.sum),this.merge.render(r);let S=this.sum,_=this.down.material.uniforms,w=this.up.material.uniforms,R=this.chain.length/2;for(let C=0;C<R;C++)_.t.value=S.texture,_.uTexel.value.set(1/S.width,1/S.height),_.uFirst.value=C?0:1,r.setRenderTarget(this.chain[C*2]),this.down.render(r),S=this.chain[C*2];for(let C=R-2;C>=0;C--)w.t.value=S.texture,w.tBase.value=this.chain[C*2].texture,w.uTexel.value.set(1/S.width,1/S.height),r.setRenderTarget(this.chain[C*2+1]),this.up.render(r),S=this.chain[C*2+1];let E=this.finish.material.uniforms;E.t.value=this.sum.texture,E.tBloom.value=S.texture,E.uExposure.value=s,r.setRenderTarget(null),r.setViewport(l,c,u,h),r.setScissor(d,p,f,x),r.setScissorTest(!0),this.finish.render(r),r.setScissorTest(!1)}},dl=class{constructor(t,e,n){this.s=n,this.geometry=t,this.mesh=new ke(t.hull),this.shade=new ke(t.shade),this.mesh.frustumCulled=this.shade.frustumCulled=!1,this.shadeScene=new xn,this.shadeScene.add(this.shade),this.scene=new xn,this.scene.add(this.mesh),this.skin=e;let s=(c,u)=>{let h=new Ei(c,1024,u,Cn,Tn);return h.needsUpdate=!0,h};this.node=s(e.nodes,e.nodeRows),this.cell=s(e.cells,e.cellRows);let r=Math.ceil(n.Q*3/1024),a=new Float32Array(r*1024*4),o=n.rest,l=n.quads;for(let c=0;c<n.Q;c++){let[u,h,d,p]=[0,1,2,3].map(f=>l[c*4+f]*3);for(let f=0;f<3;f++)a[c*12+f]=o[u+f],a[c*12+4+f]=(o[h+f]-o[u+f]+o[d+f]-o[p+f])/2,a[c*12+8+f]=(o[p+f]-o[u+f]+o[d+f]-o[h+f])/2;a[c*12+3]=n.bay[c]}this.fixed=s(a,r),this.power=new Float32Array(40).fill(1),this.gas=new Float32Array(40),this.fires=[0,1,2,3].map(()=>new pe)}show(t){this.mesh.material=[t.hullMaterial],this.shade.material=[t.depthMaterial];let{s:e,skin:n}=this,s=n.bays,r=new Uint8Array(e.bays),a=t.u.uCut.value;if(a.x!==0||a.y!==0||a.z!==0)r.fill(1);else for(let o=0;o<e.bays;o++)if(s[o])for(let l=o-1;l<=o+1;l++)l>=0&&l<e.bays&&(r[l]=1);this.triangles=0;for(let o of[this.geometry.hull,this.geometry.shade]){let l=o.userData.range;o.clearGroups();let[c,u]=l[0];for(let h=0;h<e.bays;h++)if(r[h]){let[d,p]=l[h+1];d===c+u?u+=p:(o.addGroup(c,u,0),c=d,u=p)}o.addGroup(c,u,0),o===this.geometry.hull&&(this.triangles=o.groups.reduce((h,d)=>h+d.count/3,0))}}upload(){this.node.needsUpdate=!0,this.cell.needsUpdate=!0}bind(t){t.tNode.value=this.node,t.tCell.value=this.cell,t.tFixed.value=this.fixed,t.uPower.value=this.power,t.uGas.value=this.gas;for(let e=0;e<4;e++)t.uFire.value[e].copy(this.fires[e])}dispose(){this.node.dispose(),this.cell.dispose(),this.fixed.dispose()}};var fl=class{constructor(t,{sparks:e=5e3,plates:n=1300,puffs:s=2600}={}){this.r=Ne("fx");let r=(c,u,h,d,p,f)=>{let x=new _r;x.index=c.index;for(let v in c.attributes)x.setAttribute(v,c.attributes[v]);let m={};for(let v in u){let M=new hr(new Float32Array(h*u[v]),u[v]);M.setUsage(zc),x.setAttribute(v,M),m[v]=M}m.a.array.fill(1e9),x.instanceCount=h;let g=new ke(x,new bn({glslVersion:Un,vertexShader:d,fragmentShader:p,uniforms:t,side:Je,...f}));return g.frustumCulled=!1,{m:g,data:m,n:h,at:0,low:1/0,high:-1}},a=new Ri(2,2),o=new Ci(2,.5,2,3,1,2),l={transparent:!0,depthWrite:!1,blending:Ki,blendSrc:Gn,blendDst:Gn,blendSrcAlpha:po,blendDstAlpha:Gn};this.sparks=r(a,{a:4,b:4,c:2},e,rf,af,l),this.plates=r(o,{a:4,b:4,c:4,d:4},n,nf,sf,{}),this.puffs=r(a,{a:4,b:4,c:4,d:2},s,of,lf,{transparent:!0,depthWrite:!1,depthTest:!1,blending:Ki,blendSrc:Gn,blendDst:Is,blendSrcAlpha:Gn,blendDstAlpha:Is}),this.layers=[this.sparks,this.plates,this.puffs]}clear(){for(let t of this.layers){t.data.a.array.fill(1e9),t.at=0;for(let e in t.data)t.data[e].clearUpdateRanges(),t.data[e].needsUpdate=!0;t.low=1/0,t.high=-1}this.r=Ne("fx")}put(t,e){let n=t.at++%t.n;for(let s in e){if(e[s].length!==t.data[s].itemSize)throw new Error(`effect ${s} has ${e[s].length} values`);t.data[s].array.set(e[s],n*t.data[s].itemSize)}t.low=Math.min(t.low,n),t.high=Math.max(t.high,n)}flush(){for(let t of this.layers)if(t.high>=0){for(let e in t.data){let n=t.data[e];n.clearUpdateRanges(),n.addUpdateRange(t.low*n.itemSize,(t.high-t.low+1)*n.itemSize),n.needsUpdate=!0}t.low=1/0,t.high=-1}}spark(t,e,n,s,r,a=1){this.put(this.sparks,{a:[...t,n],b:[...e,r],c:[s,a]})}plate(t,e,n,s,r=.25,a=1){let o=this.r;this.put(this.plates,{a:[...t,n],b:[...e,r],c:[o()-.5,o()-.5,o()-.5,(o()<.5?-1:1)*o.range(.15,2.6)],d:[s*o.range(.4,1.3),s*o.range(.1,.3),s*o.range(.3,1),o()]})}puff(t,e,n,s,r,a,o,l){let c=this.r;this.put(this.puffs,{a:[...t,n],b:[...e,s],c:[r,a,o,l],d:[c(),c.range(-.12,.12)]})}accrete(t,e,n){let s=this.r,[r,a,o]=t.map((d,p)=>d-n.source[p]),l=Math.hypot(r,a,o);if(l<n.core(e)||l>n.radius*1.65)return;let c=s.range(.42,.85),u=[o*.72,-a*.15,-r*.72];s()<.48&&this.put(this.plates,{a:[...t,e],b:[...u,-c],c:[s()-.5,s()-.5,s()-.5,s.range(-4,4)],d:[s.range(4,11),.18,s.range(.55,2),s()]});let h=s.range(.4,.8);this.spark(t,[r,a,o].map((d,p)=>-d/h+u[p]*.32),e,h,.48,.86)}tear(t,e,n,s,r,a,o){let l=this.r,c=d=>[l.range(-d,d),l.range(-d,d),l.range(-d,d)],u=(d,p)=>{let f=c(p);return[0,1,2].map(x=>e[x]+n[x]*d+f[x])},h=1+Math.floor((r*4+l()*2)*a);for(let d=0;d<h;d++)this.spark(t.map(p=>p+l.range(-5,5)),u(l.range(10,60+150*r),18+60*r),s+l()*.25,l.range(.8,3.6),l.range(.16,.5),a*l.range(.5,1.1));if(l()<.2+.3*r&&this.plate(t.map(d=>d+l.range(-4,4)),u(l.range(4,30+80*r),9+22*r),s,Math.pow(l(),2.2)*4.4+.7,l.range(.35,.9),a*.8),!(r<=.04)){if(l()<.42){let d=u(l.range(70,140+190*r),12),p=5+Math.floor(r*6+l()*3),f=l.range(.25,.55)*Math.min(1,.45+r);for(let x=0;x<p;x++){let m=x*l.range(.03,.055),g=c(7);this.puff(t.map((v,M)=>v+e[M]*m),d.map((v,M)=>v*(1-x*.06)+g[M]),s+m,l.range(1.6,3.8),l.range(1.6,4)+x*.5,l.range(10,20+16*r),f,1)}}if(o>.12&&l()<.55)for(let d=0;d<3;d++)this.puff(t.map((p,f)=>p-n[f]*l()*12),u(l.range(30,60+170*o),14),s+.08+l()*.8,l.range(.6,2.1),l.range(3,8),l.range(14,38),l.range(.3,.7),0)}}blast(t,e,n,s){let r=this.r,a=Math.cbrt(s/6e13),o=Math.round(34*Math.min(1.4,a));for(let l=0;l<o;l++){let c=r()*6.2832,u=r.range(-1,1),h=Math.sqrt(1-u*u),d=[u*.7,h*Math.cos(c),h*Math.sin(c)],p=r.range(.15,1)*230*a;this.puff(t.map((f,x)=>f+d[x]*r()*26*a),d.map((f,x)=>f*p+e[x]),n+.25+r()*1.1,r.range(1.6,5),r.range(8,22)*a,r.range(18,52)*a,r.range(.35,.8),0)}for(let l=0;l<o*.6;l++){let c=r()*6.2832,u=r.range(-1,1),h=Math.sqrt(1-u*u),d=[u,h*Math.cos(c),h*Math.sin(c)],p=r.range(.3,1)*120*a;this.puff([...t],d.map((f,x)=>f*p+e[x]),n+r.range(.8,2.4),r.range(5,10),r.range(20,36)*a,r.range(18,34)*a,r.range(.12,.3),2)}for(let l=0;l<o*9;l++){let c=r()*6.2832,u=r.range(-1,1),h=Math.sqrt(1-u*u),d=[u,h*Math.cos(c),h*Math.sin(c)],p=r.range(60,420)*a;this.spark([...t],d.map((f,x)=>f*p+e[x]),n+.12+r()*.9,r.range(2,7),r.range(.4,1.3),r.range(.7,1.2))}}},pl=class{constructor(t,e){this.scene=new xn,this.scene.position.set(...e.source);let n=`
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
        void main(){${o}}`,u=new ke(a,new bn({glslVersion:Un,vertexShader:n,fragmentShader:c,uniforms:t,...l}));return this.scene.add(u),u};s(new gr(1,80,48),`
      vec3 n=normalize(local);
      float mu=max(0.,dot(n,normalize(uEye-world)));
      float edge=exp(-mu*mu*19.);
      float angle=atan(n.y,n.x+1e-6);
      float strand=.68+.32*sin(4.*angle+2.*uTime+mu*13.);
      vec3 c=vec3(9.,3.8,1.3)*edge*strand+vec3(.44,.07,.015)*exp(-mu*mu*5.);
      o=vec4(c,1.);`),s(new Ri(5,5),`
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
      o=vec4(c*band*light,1.);`,{transparent:!0,side:Je,depthWrite:!1,blending:Sr}).rotation.set(-1.42,.14,.12)}dispose(){for(let t of this.scene.children)t.geometry.dispose(),t.material.dispose()}};var Sf=1150,b_=900,kr=class{constructor(t,{at:e,energy:n=15e12}){let s=t.s;this.sim=t,this.at=e,this.p=new Float64Array(s.bays),this.lit=new Float64Array(s.bays).fill(1/0),this.leak=new Float64Array(s.bays),this.volume=new Float64Array(s.bays),this.from=Array.from({length:s.bays},()=>[0,0,0]),this.flash=[],this.skin=[],this.inner=[],this.walls=[],this.middle=Array.from({length:s.bays},()=>[0,0,0,0]);for(let a=0;a<s.Q;a++){let o=s.bay[a],l=s.kind[a];if(l===de.shell||l===de.cap){this.skin.push(a);let c=a*3;if(l===de.shell){this.volume[o]+=(s.centre[c+1]*s.normal[c+1]+s.centre[c+2]*s.normal[c+2])*s.area[a]/2;for(let u=0;u<3;u++)this.middle[o][u]+=s.centre[c+u]*s.area[a];this.middle[o][3]+=s.area[a]}}else l===de.bulkhead?this.walls.push(a):this.inner.push(a)}for(let a of this.middle)for(let o=0;o<3;o++)a[o]/=a[3]||1;this.sign=new Int8Array(s.Q).fill(1);for(let a of this.skin){let o=this.middle[s.bay[a]],l=0;for(let c=0;c<3;c++)l+=(s.centre[a*3+c]-o[c])*s.normal[a*3+c];this.sign[a]=l<0?-1:1}this.gone=new Float32Array(s.Q),this.count=0;let r=this.first=this.nearest(e);this.wallTotal=new Float64Array(s.bays),this.wallGone=new Float64Array(s.bays);for(let a of this.walls)this.wallTotal[s.bay[a]]++;t.glow=.95,this.ignite(r,e,n,0)}ignite(t,e,n,s){this.p[t]+=n*.4/Math.max(1e5,Math.abs(this.volume[t])),this.flash.push({time:s,bay:t,at:[...e],energy:n}),s<this.lit[t]&&(this.lit[t]=s,this.from[t]=[...e])}nearest(t){let e=0,n=1/0;return this.middle.forEach((s,r)=>{let a=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]);a<n&&(n=a,e=r)}),e}charge(t,e,n,s=null){(this.later??=[]).push({bay:t,energy:e,time:n,at:s})}open(t){let{s:e,q:n,x:s}=this.sim,r=0;for(let a=0;a<4;a++){let o=t*4+a,l=e.next[o];if(l<0)continue;let c=n[o]*3,u=n[l*4+e.nextA[o]]*3;c!==u&&(r+=Math.min(1,Math.hypot(s[c]-s[u],s[c+1]-s[u+1],s[c+2]-s[u+2])/14))}return r/4}apply(t,e){let{s:n,q:s,x:r,f:a}=t,o=t.time,l=this.p;if(this.later){for(let d of this.later)if(!d.done&&o>=d.time){d.done=!0;let p=this.middle[d.bay];this.ignite(d.bay,d.at??p.slice(0,3),d.energy,o)}}if(this.count++%8===0){this.leak.fill(0);for(let d of this.skin){let p=this.gone[d]=this.open(d);this.leak[n.bay[d]]+=p*n.area[d]*.55}this.wallGone.fill(0);for(let d of this.walls)this.wallGone[n.bay[d]]+=this.open(d)>.12?1:0}let c=(d,p)=>this.lit[d]<o&&Sf*(o-this.lit[d])>=Math.abs((this.middle[d][0]+this.middle[p][0])/2-this.from[d][0]);for(let d=0;d<l.length;d++)if(l[d]*=Math.exp(-e*(.12+this.leak[d]*b_/Math.max(1e5,this.volume[d]))),d+1<l.length&&this.sameHull(d)&&c(l[d]>l[d+1]?d:d+1,l[d]>l[d+1]?d+1:d)){let p=.012+(this.wallTotal[d+1]?this.wallGone[d+1]/this.wallTotal[d+1]:0),f=18e3*Math.min(1,p*1.6),x=(l[d]-l[d+1])*f*700*e/Math.max(this.volume[d],1e5),m=this.volume[d]/this.volume[d+1],g=Math.abs(l[d]-l[d+1])/(1+m),v=se(x,-Math.min(l[d+1]*.4,g),Math.min(l[d]*.4,g));l[d]-=v,l[d+1]+=v*m;for(let[M,y]of[[d,d+1],[d+1,d]])if(this.lit[M]<o&&this.lit[y]===1/0&&l[y]>22e4){let b=[(this.middle[d][0]+this.middle[d+1][0])/2,this.middle[M][1],this.middle[M][2]];this.lit[y]=o,this.from[y]=b,this.flash.push({time:o,bay:y,at:b,energy:l[y]*this.volume[y]/.4})}}let u=(d,p)=>{let f=d*4,x=s[f]*3,m=s[f+1]*3,g=s[f+2]*3,v=s[f+3]*3,M=r[g]-r[x],y=r[g+1]-r[x+1],b=r[g+2]-r[x+2],S=r[v]-r[m],_=r[v+1]-r[m+1],w=r[v+2]-r[m+2],R=p*.125,E=(y*w-b*_)*R,C=(b*S-M*w)*R,P=(M*_-y*S)*R;a[x]+=E,a[x+1]+=C,a[x+2]+=P,a[m]+=E,a[m+1]+=C,a[m+2]+=P,a[g]+=E,a[g+1]+=C,a[g+2]+=P,a[v]+=E,a[v+1]+=C,a[v+2]+=P},h=(d,p)=>{let f=this.from[p],x=d*3;return Sf*(o-this.lit[p])-Math.hypot(n.centre[x]-f[0],n.centre[x+1]-f[1],n.centre[x+2]-f[2])};for(let d of this.skin){let p=n.bay[d];if(l[p]<2e4||this.lit[p]>o)continue;let f=h(d,p);if(f<=0)continue;let x=1+1.6*Math.exp(-f/55),m=1-this.gone[d];u(d,l[p]*x*m*m*this.sign[d]*Math.min(1,f/12))}for(let d of this.walls){let p=n.bay[d],f=p?l[p-1]*c(p-1,p)-l[p]*c(p,p-1):0;if(Math.abs(f)<2e4)continue;let x=1-this.open(d);u(d,f*x*x*(n.normal[d*3]>0?1:-1))}for(let d of this.inner){let p=n.bay[d];if(l[p]<2e4||this.lit[p]>o)continue;let f=h(d,p);if(f<=0||f>160)continue;let x=this.from[p],m=d*3,g=(n.centre[m]-x[0])*n.normal[m]+(n.centre[m+1]-x[1])*n.normal[m+1]+(n.centre[m+2]-x[2])*n.normal[m+2];u(d,l[p]*.9*Math.exp(-f/50)*(g>0?1:-1)*Math.min(1,Math.abs(g)/12))}}sameHull(t){for(let e of this.sim.s.hulls??[])if(t===e.firstBay+e.bays-1)return!1;return!0}};var ml=class{constructor(t,e,n){this.source=e,this.radius=148*n**.2,this.pull=Math.sqrt(n)*(t.N<2e3?1.32:1),this.outer=new Float64Array(t.Q),this.bayReach=new Float64Array(t.bays).fill(1/0),this.pending=[];let[s,r,a]=e;for(let o=0;o<t.Q;o++){let l=0,c=1/0,u=-1/0;for(let d=0;d<4;d++){let p=t.quads[o*4+d]*3;l=Math.max(l,Math.hypot(t.rest[p]-s,t.rest[p+1]-r,t.rest[p+2]-a)),c=Math.min(c,t.rest[p]),u=Math.max(u,t.rest[p])}let h=t.bay[o];this.bayReach[h]=Math.min(this.bayReach[h],Math.max(0,c-s,s-u)),this.outer[o]=l,l<this.radius&&this.pending.push(o)}this.pending.sort((o,l)=>this.outer[l]-this.outer[o])}cut(t){return this.radius*me(t,.18,1.8)}core(t,e){let[n,s,r]=this.source;return e&&n*e[0]+s*e[1]+r*e[2]>e[3]?0:this.radius*.39*me(t,0,.58)*(1-me(t,1.55,2.3))}contains(t,e,n,s){let[r,a,o]=this.source;return(t-r)**2+(e-a)**2+(n-o)**2<s*s}apply(t,e){let{x:n,v:s,m:r,f:a,N:o,time:l}=t,[c,u,h]=this.source,d=this.radius,p=this.cut(l+e);for(;this.pending.length&&this.outer[this.pending.at(-1)]<p;)t.consume(this.pending.pop());let f=me(l,0,.28)*(1-me(l,.74,1.4));if(f)for(let x=0;x<o;x++){let m=x*3,g=n[m]-c,v=n[m+1]-u,M=n[m+2]-h,y=g*g+v*v+M*M;if(y>4*d*d)continue;let b=Math.sqrt(y)/d,S=1-me(b,.5,.88),_=1-me(b,.88,1.95),w=(S*1270+_*12)*this.pull/Math.sqrt(y+576),R=S*(4+14*(1-me(b,.12,.6)))+2.6*_,E=S*3.1*this.pull,C=r[x]*f;a[m]+=C*(-g*w-s[m]*R+M*E),a[m+1]+=C*(-v*w-s[m+1]*R),a[m+2]+=C*(-M*w-s[m+2]*R-g*E)}}};var w_=(i,t=0)=>{let e=Math.cos(i),n=Math.sin(i),s=Math.cos(t),r=Math.sin(t);return(a,o,l)=>{let c=a*s-o*r,u=a*r+o*s;return[c*e+l*n,u,-c*n+l*e]}},ks=([,i,t])=>{let e=Math.hypot(i,t)||1;return[0,-i/e,-t/e]},bf=(i,t=1)=>Math.min(31,Math.max(20,26*Math.sqrt(4181/Math.max(1200,i.N/t))));function A_(i,{at:t,time:e,push:n},s,{wide:r=70,deep:a=150,long:o=.22}={}){let{s:l}=i,c=ks(t),u=new Float64Array(l.N),h=0;for(let d=0;d<l.N;d++){let p=l.rest[d*3]-t[0],f=l.rest[d*3+1]-t[1],x=l.rest[d*3+2]-t[2],m=f*c[1]+x*c[2],g=p*p+f*f+x*x-m*m,v=Math.exp(-g/(r*r))*(1-me(m,10,a));v>.01&&(u[d]=v,h+=v*l.mass[d])}i.fields.push(d=>{let p=d.time-e;if(p<0||p>o)return;let f=n*s/o/h*1.5708*Math.sin(p/o*3.1416);for(let x=0;x<d.N;x++){let m=u[d.origin[x]];m&&(d.f[x*3+1]+=m*f*d.m[x]*c[1],d.f[x*3+2]+=m*f*d.m[x]*c[2])}})}var ge={reactor:{name:"Reactor blast",short:"Blast",movable:!0,line:"The reactor bursts amidships. Gas runs from room to room, the skin swells between its frames, then splits and vents.",hulls:[{design:"ship"}],source:[-95,4,6],end:15,camera:{yaw:.56,pitch:.17,dist:1290,target:[-20,0,0]},pace:[[-1.6,1],[-.1,1],[.02,.15],[.45,.2],[1.3,.42],[3,.62],[7,1]],glide(i,t){let e=[i.x-this.source[0],i.y*2.2,i.z*1.7],n=Math.hypot(...e)||1,s=Math.exp(-(n*n)/(330*330)),r=(9+44*s)*(1+t()*.5);return{v:[e[0]/n*r*.8+Math.sign(e[0])*5,e[1]/n*r,e[2]/n*r],w:[t.range(-.03,.03),-Math.sign(e[0])*e[2]/n*.12*s,Math.sign(e[0])*e[1]/n*.12*s]}},build(i,{energy:t}){let e=new kr(i,{at:this.source,energy:62e12*t});return e.charge(Math.max(0,e.first-3),21e12*t,2.9),e.charge(Math.min(i.s.bays-2,e.first+4),19e12*t,5.2),i.fields.push((n,s)=>e.apply(n,s)),e}},strike:{name:"Broken back",short:"Break",movable:!0,line:"A slug hits the flank. The middle goes first, the ends lag behind on their own weight, and the hull folds until the far side rips.",hulls:[{design:"ship"}],source:[10,8,122],end:16,camera:{yaw:.34,pitch:.46,dist:1480,target:[0,0,-60]},pace:[[-1.6,1],[-.1,1],[.05,.4],[1.4,.45],[4,.8],[7,1]],glide(i,t){let e=(i.x-this.source[0])/270,n=Math.exp(-e*e),s=ks(this.source),r=78*n-14,a=156*e*n/270;return{v:[-Math.sign(e)*4,s[1]*r+t.range(-3,3),s[2]*r+t.range(-3,3)],w:[t.range(-.03,.03),s[2]*a,-s[1]*a]}},build(i,{energy:t}){let[e,n,s]=this.source,{s:r}=i,a=ks(this.source),o=175e9*t,l=.8,c=[],u=0;for(let h=0;h<r.N;h++){let d=r.rest[h*3]-e,p=r.rest[h*3+1]-n,f=r.rest[h*3+2]-s,x=p*a[1]+f*a[2],m=p*p+f*f-x*x,g=Math.exp(-(d*d)/11025-m/14400)*(1-me(x,20,430))*i.m[h];g>i.m[h]*.01&&(c.push([h,g]),u+=g)}return i.fields.push(h=>{if(h.time>2.5&&!h.touch&&(h.touch=bf(r)),h.time>l)return;let d=o/l/u*1.5708*Math.sin(h.time/l*3.1416);for(let[p,f]of c)h.f[p*3+1]+=f*d*a[1],h.f[p*3+2]+=f*d*a[2]}),null}},twist:{name:"Runaway drive",short:"Twist",line:"The stern thrusters jam and wring the hull like a cloth. Slanting folds run along the waist before the welds let go.",hulls:[{design:"ship"}],source:[-330,0,0],end:18,camera:{yaw:-.55,pitch:.2,dist:1300,target:[-150,0,0]},pace:[[-1.2,1],[2,1],[3,.6],[7,.7],[10,1]],glide(i,t){let e=i.x<-300?.42:i.x<-120?.2:-.035;return{v:[(i.x<-300?-7:2)+t.range(-1,1),i.x>-300&&i.x<-120?t.range(-8,8):0,i.x>-300&&i.x<-120?t.range(-8,8):0],w:[e,t.range(-.01,.01),t.range(-.01,.01)]}},build(i,{energy:t}){let{s:e}=i,n=[],s=[],r=0,a=0;for(let l=0;l<e.N;l++){let c=e.rest[l*3],u=e.rest[l*3+1]**2+e.rest[l*3+2]**2,h=i.m[l];c<-445?(n.push(l),r+=h*u):c>-150&&(s.push(l),a+=h*u)}let o=26e11*t;return i.fields.push(l=>{let c=o*me(l.time,0,1.4)*(1-me(l.time,4.2,5.4));if(!(c<=0))for(let[u,h,d]of[[n,r,c],[s,a,-c]])for(let p of u){let f=p*3,x=i.m[p]*d/h;l.f[f+1]-=x*l.x[f+2],l.f[f+2]+=x*l.x[f+1]}}),null}},collision:{name:"Slow collision",short:"Ram",line:"A ship of four million tonnes drifts into a station. The bow crumples, plates fold up and the two grind together.",hulls:[{design:"ship",at:[-655,-14,24],yaw:0,v:[62,0,0]},{design:"spine",at:[118,0,-140],yaw:1.36,pitch:.05,v:[-48,0,0]}],source:[20,0,0],end:17,camera:{yaw:.3,pitch:.78,dist:1300,target:[-120,0,-20]},pace:[[-1.2,1],[.2,1],[.8,.5],[4,.62],[8,1]],build(i){return i.glow=.42,i.touch=bf(i.s,2),null}},well:{name:"Gravity well",short:"Well",movable:!0,line:"A black hole latches onto the hull. Plates curl inward and bulkheads shear. Gas vents as the well fades.",hulls:[{design:"ship"}],source:[-86,35,110],end:9,camera:{yaw:.42,pitch:.32,dist:1360,target:[-40,0,0]},pace:[[-1.2,1],[-.12,.85],[.18,.32],[1.35,.38],[2.5,.58],[4,1]],glide(i,t){let e=this.source[0]-i.x,n=this.source[1]-i.y,s=this.source[2]-i.z,r=Math.hypot(e,n,s),a=Math.exp(-r*r/36100),o=a*56/(r+30);return{v:[e*o,n*o,s*o],w:[t.range(-.16,.16)*a,.19*a,-e*o*.004]}},makeWell(i,t){return new ml(i,this.source,t)},build(i,{energy:t}){let e=i.well=this.makeWell(i.s,t);return i.glow=.83,i.fields.push((n,s)=>e.apply(n,s)),null}},salvo:{name:"Broadside salvo",short:"Salvo",line:"Three heavy rounds walk the flank from bow to stern, 1.8 seconds apart. Each one finds steel the last has already strained.",hulls:[{design:"ship"}],source:[40,6,130],hits:[{at:[400,-2,95],time:0,push:44e9,burst:6e12},{at:[40,6,130],time:1.8,push:9e10,burst:15e12},{at:[-320,2,112],time:3.6,push:7e10,burst:12e12}],end:13,camera:{yaw:.38,pitch:.24,dist:1360,target:[-20,0,0],fill:.8},pace:[[-1.2,1],[-.1,1],[.04,.25],[.9,.5],[1.72,.6],[1.84,.25],[2.7,.5],[3.52,.6],[3.64,.25],[4.6,.5],[7,1]],glide(i,t,{at:e}){let n=(i.x-e[0])/210,s=Math.exp(-n*n),r=ks(e),a=30*s*(i.z>30?1.25:i.z<-30?.8:1);return{v:[Math.sign(n)*5*s,r[1]*a+(i.y>20?9:-3)*s+t.range(-4,4)*s,r[2]*a+t.range(-4,4)*s],w:[t.range(-.05,.05)*s,r[2]*.16*n*s,t.range(-.03,.03)*s]}},build(i,{energy:t}){let[e,...n]=this.hits,s=({at:a})=>[a[0],a[1]*.5,a[2]*.45],r=new kr(i,{at:s(e),energy:e.burst*t});for(let a of n)r.charge(r.nearest(s(a)),a.burst*t,a.time,s(a));for(let a of this.hits)A_(i,a,t);return i.fields.push((a,o)=>r.apply(a,o)),r}}};function zs(i,t,e,n,s){i.hulls.forEach((r,a)=>{if(!r.at)return;let o=w_(r.yaw??0,r.pitch??0),l=Math.sqrt(e);for(let c=0;c<t.N;c++)if(t.body[c]===a){let u=o(t.rest[c*3],t.rest[c*3+1],t.rest[c*3+2]);for(let h=0;h<3;h++)n[c*3+h]=u[h]+r.at[h],s&&(s[c*3+h]=r.v[h]*l)}})}var wf=new WeakMap;function T_(i){let t=wf.get(i);if(t)return t;let e=i.rest,n=i.quads,s=i.Q;t=new Float64Array(s*2);for(let r=0;r<s;r++){let a=r*4,o=n[a]*3,l=n[a+1]*3,c=n[a+2]*3,u=n[a+3]*3,h=(e[l]+e[c]-e[o]-e[u])*.5,d=(e[l+1]+e[c+1]-e[o+1]-e[u+1])*.5,p=(e[l+2]+e[c+2]-e[o+2]-e[u+2])*.5,f=(e[u]+e[c]-e[o]-e[l])*.5,x=(e[u+1]+e[c+1]-e[o+1]-e[l+1])*.5,m=(e[u+2]+e[c+2]-e[o+2]-e[l+2])*.5;t[r*2]=Math.sqrt(h*h+d*d+p*p),t[r*2+1]=Math.sqrt(f*f+x*x+m*m)}return wf.set(i,t),t}function zr(i,t){let e=0,n=0,s=0,r=0;for(let o=0;o<i.N;o+=5){let l=o*3;e+=t[l],n+=t[l+1],s+=t[l+2],r++}e/=r||1,n/=r||1,s/=r||1;let a=0;for(let o=0;o<i.N;o+=5){let l=o*3,c=t[l]-e,u=t[l+1]-n,h=t[l+2]-s;a+=c*c+u*u+h*h}return{wide:Math.sqrt(a)||1}}function E_(i,t,e){let n=0,s=0,r=0,a=0;for(let l=0;l<i.N;l+=5){let c=l*3;n+=t[c],s+=t[c+1],r+=t[c+2],a++}n/=a||1,s/=a||1,r/=a||1;let o=0;for(let l=0;l<i.N;l+=5){let c=l*3,u=t[c]-n,h=t[c+1]-s,d=t[c+2]-r;o+=u*u+h*h+d*d}return Math.sqrt(o)/e.wide}function Vs(i,t,e,n,s=0,r=!1,a,o){let l=E_(i,t,n);if(r)return{tears:s,strain:0,meanStrain:0,spread:l};let c=T_(i),u=i.Q,h=a?.cut(o)??0,d=0,p=0,f=0;for(let x=0;x<u;x++){if(h&&a.outer[x]<h)continue;let m=c[x*2],g=c[x*2+1];if(m<1e-6||g<1e-6)continue;let v=x*4,M=e[v]*3,y=e[v+1]*3,b=e[v+2]*3,S=e[v+3]*3,_=(t[y]+t[b]-t[M]-t[S])*.5,w=(t[y+1]+t[b+1]-t[M+1]-t[S+1])*.5,R=(t[y+2]+t[b+2]-t[M+2]-t[S+2])*.5,E=(t[S]+t[b]-t[M]-t[y])*.5,C=(t[S+1]+t[b+1]-t[M+1]-t[y+1])*.5,P=(t[S+2]+t[b+2]-t[M+2]-t[y+2])*.5,D=Math.abs(Math.sqrt(_*_+w*w+R*R)/m-1),I=Math.abs(Math.sqrt(E*E+C*C+P*P)/g-1),F=D>I?D:I;F>d&&(d=F),p+=F,f++}return{tears:s,strain:d,meanStrain:f?p/f:0,spread:l}}function gl(i,t,e=null){if(t<=0||!i.length)return{t,tears:e??0,strain:0,meanStrain:0,spread:1};let n=i[i.length-1];if(t>=n.t)return{t,tears:e??n.tears,strain:n.strain,meanStrain:n.meanStrain,spread:n.spread};let s=0,r=i.length-1;for(;s+1<r;){let c=s+r>>1;i[c].t<=t?s=c:r=c}let a=i[s],o=i[r],l=(t-a.t)/(o.t-a.t||1);return{t,tears:e??Math.round(a.tears+(o.tears-a.tears)*l),strain:a.strain+(o.strain-a.strain)*l,meanStrain:a.meanStrain+(o.meanStrain-a.meanStrain)*l,spread:a.spread+(o.spread-a.spread)*l}}function Af(i,t=1){if(!i?.length)return`time_s,tears,peak_strain,spread
`;if(i.length===1){let{hasSim:o,series:l}=i[0],c=["time_s,tears,peak_strain,spread"];for(let u of l)c.push(`${(u.t*t).toFixed(4)},${o?u.tears:""},${u.strain.toFixed(4)},${u.spread.toFixed(4)}`);return c.join(`
`)+`
`}let e=["time_s"];for(let o of i)e.push(`${o.tech}_tears`,`${o.tech}_peak_strain`,`${o.tech}_spread`);let n=[];for(let o of i)for(let l of o.series)n.push(l.t);n.sort((o,l)=>o-l);let s=[];for(let o of n)(!s.length||o-s[s.length-1]>1e-4)&&s.push(o);let r=i.map(o=>o.series.length?o.series[o.series.length-1].t:-1),a=[e.join(",")];for(let o of s){let l=[(o*t).toFixed(4)];for(let c=0;c<i.length;c++){let u=i[c];if(!u.series.length||o>r[c]+1/240+1e-4){l.push("","","");continue}let h=u.at(o);l.push(u.hasSim?String(h.tears):"",h.strain.toFixed(4),h.spread.toFixed(4))}a.push(l.join(","))}return a.join(`
`)+`
`}var Vr=class{constructor(t,e,n,{every:s=16}={}){this.s=t,this.def=e,this.end=e.end,this.every=s;let r=this.sim=new Os(t,{strength:n.strength,ductility:n.ductility});zs(e,t,n.energy,r.x,r.v),r.p.set(r.x),this.gas=e.build(r,n),this.well=r.well,this.p=this.gas?Float32Array.from(this.gas.p):null,this.damageRef=zr(t,r.x),this.history=[],this._headTick=-1,this._headSample=null,this.tape=[],this.ticks=0,this.x=new Float64Array(r.cap*3),this.q=r.q,this.N=r.N,this.origin=r.origin,this.heat=new Float32Array(r.cap),this.note()}note(){let{sim:t,tape:e,gas:n}=this,s=e.at(-1),r=this.ticks*ze;e.push({t:r,N:t.N,x:Float32Array.from(t.x.subarray(0,t.N*3)),heat:Uint8Array.from(t.heat.subarray(0,t.N),o=>o*255),p:n?Float32Array.from(n.p):null,tears:t.tears,q:s&&s.tears===t.tears?s.q:t.s.N*3<65536?Uint16Array.from(t.q):Int32Array.from(t.q)});let a=this.ticks?Vs(this.s,t.x,t.q,this.damageRef,t.tears,!1,this.well,r):{tears:0,strain:0,meanStrain:0,spread:1};this.history.push({t:r,...a})}headDamage(){return this.history.length?this.ticks%this.every===0?this.history[this.history.length-1]:(this._headTick!==this.ticks&&(this._headTick=this.ticks,this._headSample={t:this.ticks*ze,...Vs(this.s,this.sim.x,this.sim.q,this.damageRef,this.sim.tears,!1,this.well,this.ticks*ze)}),this._headSample):{t:0,tears:0,strain:0,meanStrain:0,spread:1}}damageSeries(){return!this.history.length||this.ticks%this.every===0?this.history:[...this.history,this.headDamage()]}damageAt(t){if(t<=0)return{t,tears:0,strain:0,meanStrain:0,spread:1};let e=this.ticks*ze,n=this.tearsAt(t);return t>=e-1e-6?{...this.headDamage(),t,tears:n}:gl(this.damageSeries(),t,n)}run(t){let{sim:e}=this;for(;t>0;){let n=Math.min(t,this.every-this.ticks%this.every);e.advance(n),this.ticks+=n,t-=n;let s=Math.exp(-n*ze/2.6);for(let r=0;r<e.N;r++)e.heat[r]*=s;this.ticks%this.every===0&&this.note()}}to(t,e=1/0){this.t=t;let n=performance.now(),{sim:s}=this,r=Math.min(this.end,Math.max(0,t)),a=Math.floor(r/ze)-this.ticks;this.late=!1,a>e&&(a=e,this.late=!0),a>0&&this.run(a),this.late&&(this.t=this.ticks*ze);let o=Math.max(0,Math.min(r,this.t)),l=this.ticks*ze;if(this.replayed=o<l-1e-6,this.replayed)this.play(o);else{let c=Math.min(ze,o-l),u=s.N*3;for(let h=0;h<u;h++)this.x[h]=s.x[h]+s.v[h]*c;this.q=s.q,this.N=s.N,this.heat.set(s.heat.subarray(0,s.N)),this.p&&this.p.set(this.gas.p),this.tears=s.tears}this.cost=performance.now()-n}play(t){let{tape:e,every:n}=this,s=n*ze,r=Math.min(e.length-1,Math.floor(t/s)),a=e[r],o=e[r+1]??this.live(),l=o===a?0:Math.min(1,(t-a.t)/(o.t-a.t||1)),c=this.sim.parent,u=o.N,h=this.x,d=e[r-1]??a,p=e[r+2]??o;for(let f=0;f<u;f++){let x=f;for(;x>=a.N;)x=c[x];let m=x;for(;m>=d.N;)m=c[m];for(let g=0;g<3;g++){let v=a.x[x*3+g],M=o.x[f*3+g],y=(M-d.x[m*3+g])*.5,b=f<p.N?(p.x[f*3+g]-v)*.5:M-v,S=l*l,_=S*l;h[f*3+g]=(2*_-3*S+1)*v+(_-2*S+l)*y+(3*S-2*_)*M+(_-S)*b}this.heat[f]=(f<a.N?a.heat[f]+(o.heat[f]-a.heat[f])*l:o.heat[f]*l)/255}if(this.p){let f=this.gas.later?.find(v=>v.time>a.t&&v.time<=o.t),x=f?+(t>=f.time):l,m=a.p,g=o.p;for(let v=0;v<this.p.length;v++)this.p[v]=m[v]+(g[v]-m[v])*x}this.N=u,this.q=o.q,this.tears=t<=0?0:this.tearsAt(t)}tearsAt(t){let e=this.sim.events,n=0,s=e.length;for(;n<s;){let r=n+s>>1;e[r].time<=t+1e-9?n=r+1:s=r}return n}live(){let{sim:t,gas:e}=this;return{t:this.ticks*ze,N:t.N,x:t.x,tears:t.tears,heat:Uint8Array.from(t.heat.subarray(0,t.N),n=>n*255),p:e?e.p:null,q:t.q}}get pose(){return this}bytes(){let t=0,e=null;for(let n of this.tape)t+=n.x.byteLength+n.heat.byteLength+(n.p?n.p.byteLength:0),n.q!==e&&(t+=n.q.byteLength),e=n.q;return t}},xl=class extends Vr{constructor(t,e,n){super(t,e,n,{every:30}),this.ready=0}bake(t){let e=performance.now(),n=Math.round(this.end/ze);for(;this.ticks<n&&performance.now()-e<t;)this.run(Math.min(30,n-this.ticks));return this.ready=this.ticks/n,this.ready>=1}to(t){this.t=t;let e=performance.now();this.play(Math.min(this.end-.001,Math.max(0,t))),this.late=!1,this.cost=performance.now()-e}},Tf=(i,t)=>[150*Math.exp(-t/.25)+14*Math.exp(-t/1.3),i.map((e,n)=>n?e*1.25:e)],vl=class{constructor(t,e,n){this.s=t,this.def=e,this.run=n;let s=Ne("lamps"),r=e.source,a=Array.from({length:t.bays},()=>[0,0,0,0]);for(let o=0;o<t.Q;o++){let l=a[t.bay[o]];for(let c=0;c<3;c++)l[c]+=t.centre[o*3+c];l[3]++}this.mid=a.map(o=>o.slice(0,3).map(l=>l/(o[3]||1))),this.dark=this.mid.map((o,l)=>{let c=t.hulls.length>1&&l>=t.hulls[1].firstBay,u=e.hulls.length>1?Math.abs(c?o[0]:o[0]-600):Math.abs(o[0]-r[0]);return e.hits?Math.min(...e.hits.map(h=>h.time+Math.abs(o[0]-h.at[0])/330))+.12+s()*1.6:(e.hulls.length>1?1+u/190:u/330+.12)+s()*1.6+0}),this.scorch=new Float32Array(t.N),this.seed=this.dark.map(()=>s()*50),this.flashes=null}list(){let t=this.run.gas;return t?t.flash:this.flashes?this.flashes:this.def.hits?this.flashes=this.def.hits.map(({at:e,time:n,burst:s})=>({time:Math.max(.02,n),at:[e[0],e[1]*.5,e[2]*.45],energy:s*this.run.energy})):this.def.name==="Reactor blast"?this.flashes=[{time:.02,at:this.def.source,energy:6e13},{time:2.9,at:[-370,0,0],energy:24e12},{time:5.2,at:[310,0,0],energy:3e13}]:this.flashes=[]}lights(t,e,n){let{s}=this;e.forEach(o=>o.set(0,0,0,0));let r=[];for(let o of this.list()){let l=t-o.time;if(l<0)continue;let c=Math.cbrt(o.energy/6e13),u=(260*Math.exp(-l/.22)+70*Math.exp(-l/1.5)+13*Math.exp(-l/5.5))*c*(.86+.14*Math.sin(l*31+o.time*9)*Math.sin(l*13));r.push([u,o.at])}let a=this.hit(t);a&&r.push(a);for(let{at:o,time:l}of this.def.hits??[])t>l&&t<l+4&&r.push(Tf(o,t-l));r.sort((o,l)=>l[0]-o[0]),r.slice(0,4).forEach(([o,l],c)=>e[c].set(l[0],l[1],l[2],o));for(let o=0;o<s.bays&&o<40;o++){let l=t-this.dark[o],c=this.seed[o];n[o]=t<0?1:l>0?0:l>-.9?Math.sin(t*47+c)*Math.sin(t*23+c*2)>.1?.85:.12:1}this.flash=r.length?r[0][0]:0}hit(t){if(this.run.well)return[this.run.well.core(t)*.32,this.def.source];if(this.def.name==="Broken back"&&t>0&&t<4)return Tf(this.def.source,t);let e=this.run.sim?.hitAt??this.run.hitAt,n=this.run.sim?.firstHit??this.run.contact;if(this.def.hulls.length>1&&e&&t>n){let s=t-n;return[26*Math.exp(-s/3.5)*(.6+.4*Math.sin(t*37)*Math.sin(t*61)),e]}return null}soot(t){let{s:e,scorch:n,def:s}=this;if(s.hits){for(let o=0;o<e.N;o++){let l=0;for(let{at:c,time:u}of s.hits){if(t<=u)break;l=Math.max(l,Math.exp(-((e.rest[o*3]-c[0])**2+(e.rest[o*3+1]-c[1])**2+(e.rest[o*3+2]-c[2])**2)/6400)*me(t-u,0,.5))}n[o]=l}return n}let r=this.def.name==="Reactor blast"?165:this.def.name==="Broken back"?70:0;if(!r)return n;let a=this.list().slice(0,6);for(let o=0;o<e.N;o++){let l=0;for(let c of a){let u=t-c.time;if(u<=0)continue;let h=r*Math.cbrt(c.energy/6e13),d=(e.rest[o*3]-c.at[0])**2+(e.rest[o*3+1]-c.at[1])**2+(e.rest[o*3+2]-c.at[2])**2;l=Math.max(l,Math.exp(-d/(h*h))*me(u,0,1.4))}if(r===70&&t>0){let c=this.def.source;l=Math.exp(-((e.rest[o*3]-c[0])**2+(e.rest[o*3+1]-c[1])**2+(e.rest[o*3+2]-c[2])**2)/5200)*me(t,0,.5)}n[o]=l}return n}};var Ae=(...i)=>new X(...i),_l=class{constructor(t,e,{energy:n=1,strength:s=1,bent:r=!1,seed:a="chunks"}){this.s=t,this.def=e,this.bent=r,this.end=e.end,this.energy=n,this.well=e.makeWell?.(t,n),this.well&&(this.flex=Math.pow(n/(r?s:1),.25));let o=this.r=Ne(a+e.name),l=t.hulls;this.parts=[],this.chunkOf=new Int16Array(t.Q),l.forEach((v,M)=>{let b=[-.31,-.12,.075,.27].map(w=>(w+o.range(-.02,.02))*v.length),S=o.range(.2,.5)*(o()<.5?-1:1),_=new Map;for(let w=v.firstQuad;w<v.firstQuad+v.quads.length/4;w++){let[R,E,C]=[0,1,2].map(Q=>t.centre[w*3+Q]),P=0;for(;P<4&&R+S*E-.2*C>b[P];)P++;let D=E>24?3:C<-36?1:C>36?2:0,I=r&&e.glide&&e.short!=="Blast",F=Q=>b.filter(U=>Q>U).length,z=I?e.hits?e.hits.map(Q=>F(Q.at[0])):[F(e.source[0])+(e.short==="Twist"?1:0)]:[],G=I?z.includes(P)?P*4+D:P*4:P===0?D===3?1:0:P===4?D===2?18:17:P===2?P*4+D:P*4+(D===3?3:D===1?1:0);_.has(G)||(_.set(G,this.parts.length),this.parts.push({hull:M,col:P,quads:0,min:Ae(1e9,1e9,1e9),max:Ae(-1e9,-1e9,-1e9),mass:0,nodes:[]}));let j=_.get(G),Y=this.parts[j];this.chunkOf[w]=j,Y.quads++,Y.mass+=t.quadMass[w],Y.min.min(Ae(R,E,C)),Y.max.max(Ae(R,E,C))}});let c=new Map,u=[],h=[];this.q=new Int32Array(t.Q*4);for(let v=0;v<t.Q*4;v++){let M=t.quads[v],y=this.chunkOf[v>>2],b=M*256+y;c.has(b)||(c.set(b,u.length),u.push(M),h.push(y),this.parts[y].nodes.push(u.length-1)),this.q[v]=c.get(b)}this.N=u.length,this.origin=Int32Array.from(u),this.home=Int16Array.from(h),this.x=new Float64Array(this.N*3),this.heat=new Float32Array(this.N);let d=new Map;u.forEach((v,M)=>{d.has(v)||d.set(v,[]),d.get(v).push(M)}),this.edge=new Float32Array(this.N).fill(1e6),this.other=new Int16Array(this.N).fill(-1);let p=[];for(let v of d.values())if(v.length>1)for(let M of v)this.edge[M]=0,this.other[M]=h[v.find(y=>y!==M)],p.push(M);let f=Array.from({length:this.N},()=>new Set);for(let v=0;v<t.Q;v++)for(let M=0;M<4;M++){let y=this.q[v*4+M],b=this.q[v*4+(M+1)%4];f[y].add(b),f[b].add(y)}for(let v=0;v<p.length;v++){let M=p[v];if(!(this.edge[M]>130))for(let y of f[M]){let b=u[M]*3,S=u[y]*3,_=this.edge[M]+Math.hypot(...[0,1,2].map(w=>t.rest[b+w]-t.rest[S+w]));_<this.edge[y]-.5&&(this.edge[y]=_,this.other[y]=this.other[M],p.push(y))}}let x=Ae(...e.source),m=1200,g=v=>{let M=0,y=0;for(let b=0;b<t.Q;b++)this.parts[this.chunkOf[b]].col===v&&(M+=t.centre[b*3],y++);return M/(y||1)};for(let v of this.parts){v.center=v.min.clone().add(v.max).multiplyScalar(.5);let M=v.max.clone().sub(v.min).divideScalar(m);v.radius=M.length()*m*.5;let y=Math.max(.15,M.x*.78+M.z*.95+M.y*.42),b=v.center.clone().sub(x),S=b.length()/m,_=b.clone();_.y*=2.1,_.z*=1.45,_.normalize();let w=Ae(o.range(-.24,.24),o.range(-.24,.24),o.range(-.24,.24));if(w.addScaledVector(_,-w.dot(_)),v.dir=_.clone().add(w).normalize(),v.dist=S*m,v.drift=v.dir.clone().multiplyScalar(m*n*o.range(.046,.078)/(.38+S*1.45)/y),v.axis=Ae(o()-.5,o()-.5,o()-.5).normalize(),v.spin=o.range(.14,.32)/y,v.start=r?.06+v.dist/1100+o.range(0,.12):.064+S*.24+o.range(.024,.121),v.bendAxis=Ae(0,o.range(-1,1),o.range(-1,1)).normalize(),v.bend=o.range(.5,1)*(o()<.5?-1:1)*Math.min(1.4,n)*.0011/Math.sqrt(s),v.wring=o.range(-1,1)*.0015*Math.min(1.5,n)/Math.sqrt(s),this.well){let R=this.flex,E=e.glide(v.center,o);v.drift.set(...E.v).multiplyScalar(R),v.axis.set(...E.w),v.spin=v.axis.length()*R,v.axis.normalize()}else if(e.hits){let R=Math.sqrt(n/(r?s:1));v.kicks=e.hits.map(E=>{let C=v.center.clone().sub(Ae(...E.at)),P=C.length();if(r){let F=e.glide(v.center,o,E);return{start:E.time+.05+P/1100+o.range(0,.08),v:Ae(...F.v).multiplyScalar(R),w:Ae(...F.w).multiplyScalar(R),near:Math.exp(-P*P/9e4)}}let D=P/m,I=C;return I.y*=2.1,I.z*=1.45,I.normalize(),I.x=Math.abs(I.x)*Math.sign(v.center.x-x.x),{start:E.time+.03+D*.24+o.range(0,.06),v:I.multiplyScalar(m*n*o.range(.009,.015)/(.38+D*1.45)/y*Math.exp(-D*2.2)),w:v.axis.clone().multiplyScalar(v.spin*Math.exp(-D*3)*.6),near:Math.exp(-P*P/9e4)}}),v.start=Math.min(...v.kicks.map(E=>E.start))}else if(r&&e.glide){let R=Math.sqrt(n/s),E=e.glide(e.short==="Blast"?v.center:Ae(g(v.col),v.center.y,v.center.z),o);v.pivot=e.short==="Blast"?v.center:Ae(g(v.col),0,0),v.arm=v.center.clone().sub(v.pivot),v.drift.set(...E.v).multiplyScalar(R);let C=Math.hypot(...E.w)||1e-6;v.axis.set(...E.w).divideScalar(C),v.spin=C*R}v.pos=Ae(),v.rot=new nn}this.power=1,this.dent=34*Math.min(1.7,Math.sqrt(n/s)),this.history=[{t:0,tears:0,strain:0,meanStrain:0,spread:1}],this.maxSampled=0,this.damageRef=null,this._tip=null,this._cur=null,e.hulls.length>1&&this.collide()}collide(){let{s:t,def:e,parts:n}=this,s=1/60,r=new Float64Array(t.N*3),a=this.rate=30;zs(e,t,1,r);let o=Math.sqrt(this.energy),l=e.hulls.map((f,x)=>{let m=n.filter(y=>y.hull===x),g=t.hulls[x],v=[0,0,0].map((y,b)=>Ae(r[(g.firstNode+0)*3],r[g.firstNode*3+1],r[g.firstNode*3+2]).getComponent(b)),M=new nn().setFromAxisAngle(Ae(0,1,0),f.yaw??0).multiply(new nn().setFromAxisAngle(Ae(0,0,1),f.pitch??0));return{own:m,at:Ae(...f.at),v:Ae(...f.v).multiplyScalar(o),rot:M}}),c=n.map(f=>f.nodes.filter((x,m)=>m%(t.N>3e3?4:2)===0).map(x=>Ae(...[0,1,2].map(m=>t.rest[this.origin[x]*3+m])).sub(f.center)));for(let f of l)for(let x of f.own)x.body=f,x.p=x.center.clone().applyQuaternion(f.rot).add(f.at),x.o=f.rot.clone(),x.v=f.v.clone(),x.w=Ae(),x.I=.4*x.mass*x.radius*x.radius;this.frames=[];let u=!1,h=34,d=Ae(),p=Ae();for(let f=0;f<=this.end*60;f++){if(f%2===0){let M=new Float32Array(n.length*7);n.forEach((y,b)=>M.set([y.p.x,y.p.y,y.p.z,y.o.x,y.o.y,y.o.z,y.o.w],b*7)),this.frames.push(M)}let x=new Map,m=M=>(Math.floor(M.x/h)+500)*1e6+(Math.floor(M.y/h)+500)*1e3+Math.floor(M.z/h)+500,g=c.map((M,y)=>M.map(b=>b.clone().applyQuaternion(n[y].o).add(n[y].p)));n.forEach((M,y)=>{if(M.hull===1)for(let b of g[y]){let S=m(b);x.has(S)||x.set(S,[]),x.get(S).push([y,b])}});let v=new Map;if(n.forEach((M,y)=>{if(M.hull===0)for(let b of g[y])for(let S=-1;S<2;S++)for(let _=-1;_<2;_++)for(let w=-1;w<2;w++){let R=x.get(m(d.set(b.x+S*h,b.y+_*h,b.z+w*h)));if(R)for(let[E,C]of R){let P=C.distanceTo(b);if(P<h){let D=v.get(y*99+E)??{i:y,j:E,n:Ae(),p:Ae(),k:0,deep:0};D.n.add(p.subVectors(C,b).divideScalar(P+.01)),D.p.add(b),D.k++,D.deep=Math.max(D.deep,h-P),v.set(y*99+E,D)}}}}),v.size&&!u){u=!0,this.contact=f*s;let M=[...v.values()][0],y=M.p.clone().divideScalar(M.k);this.hitAt=y.toArray();for(let b of n){let S=b.p.clone().sub(y),_=S.length();if(b.start=this.contact+_/2600,_<520){let w=this.bent?.2:1;b.v.addScaledVector(S.normalize(),26*w*o*(1-_/520)*(1+this.r())),b.w.copy(b.axis).multiplyScalar(.22*w*(1-_/520))}}}for(let M of v.values()){let y=n[M.i],b=n[M.j],S=M.n.normalize(),_=M.p.divideScalar(M.k),w=_.clone().sub(y.p),R=_.clone().sub(b.p),E=b.v.clone().add(p.crossVectors(b.w,R)).sub(y.v).sub(d.crossVectors(y.w,w)),C=E.dot(S),P=w.clone().cross(S),D=R.clone().cross(S),I=1/y.mass+1/b.mass+P.lengthSq()/y.I+D.lengthSq()/b.I,F=Math.min(M.deep,2.5)*.25/(1/y.mass+1/b.mass);if(y.p.addScaledVector(S,-F/y.mass),b.p.addScaledVector(S,F/b.mass),C<0){let z=-(this.bent?1:1.42)*C/I;y.v.addScaledVector(S,-z/y.mass),b.v.addScaledVector(S,z/b.mass),y.w.addScaledVector(P,-z/y.I),b.w.addScaledVector(D,z/b.I)}if(this.bent){let z=p.copy(y.v).multiplyScalar(y.mass).addScaledVector(b.v,b.mass).divideScalar(y.mass+b.mass);y.v.lerp(z,.05),b.v.lerp(z,.05),y.w.multiplyScalar(.985),b.w.multiplyScalar(.985)}}for(let M of n){M.p.addScaledVector(M.v,s);let y=M.w.length();y>1e-6&&M.o.premultiply(new nn().setFromAxisAngle(p.copy(M.w).divideScalar(y),y*s))}}}move(t){let{parts:e,frames:n,bent:s}=this;if(n){let a=se(t*this.rate,0,n.length-1.001),o=Math.floor(a),l=a-o,c=n[o],u=n[o+1],h=new nn;e.forEach((d,p)=>{let f=p*7;d.pos.set(...[0,1,2].map(x=>c[f+x]+(u[f+x]-c[f+x])*l)),d.rot.set(c[f+3],c[f+4],c[f+5],c[f+6]).slerp(h.set(u[f+3],u[f+4],u[f+5],u[f+6]),l)});return}let r=Ae();for(let a of e){let o=Math.max(0,t-a.start);if(this.well){let l=me(o,0,1.35)+.052*Math.max(0,o-1.35);a.rot.setFromAxisAngle(a.axis,a.spin*l),a.pos.copy(a.center).addScaledVector(a.drift,l)}else if(a.kicks){a.pos.copy(a.center),r.set(0,0,0);for(let c of a.kicks){let u=t-c.start;if(u<=0)continue;let h=1-Math.exp(-u*15),d=u-.7*(1-Math.exp(-u/.7));a.pos.addScaledVector(c.v,s?d:h*1.02+u*.36),r.addScaledVector(c.w,s?d:h*.65+u*.85)}let l=r.length();a.rot.setFromAxisAngle(r.divideScalar(l||1),l)}else if(s){let l=o-.9*(1-Math.exp(-o/.9));a.rot.setFromAxisAngle(a.axis,a.spin*l),a.pos.copy(a.arm).applyQuaternion(a.rot).add(a.pivot).addScaledVector(a.drift,l)}else{let l=1-Math.exp(-o*15);a.pos.copy(a.center).addScaledVector(a.drift,l*1.02+o*.36),a.rot.setFromAxisAngle(a.axis,a.spin*(l*.65+o*.85))}}}evalPose(t){this.move(t);let{s:e,x:n,parts:s,home:r,origin:a,N:o,bent:l,edge:c,other:u,heat:h}=this,d=e.rest,p=this.def.source,f=s.map(x=>{let{x:m,y:g,z:v,w:M}=x.rot;return[1-2*(g*g+v*v),2*(m*g-v*M),2*(m*v+g*M),2*(m*g+v*M),1-2*(m*m+v*v),2*(g*v-m*M),2*(m*v-g*M),2*(g*v+m*M),1-2*(m*m+g*g),x.pos.x,x.pos.y,x.pos.z]});for(let x=0;x<o;x++){let m=s[r[x]],g=m.center,v=a[x]*3,M=f[r[x]],y=x*3,b=d[v]-g.x,S=d[v+1]-g.y,_=d[v+2]-g.z,w=t-m.start;if(h[x]=c[x]<2&&w>0?Math.exp(-w/2.6)*(this.def.short==="Blast"?.95:.5):0,m.kicks&&c[x]<2){let P=0;for(let D of m.kicks)t>D.start&&(P=Math.max(P,D.near*Math.exp((D.start-t)/2.6)));h[x]=P*.8}if(this.well&&(h[x]*=Math.exp(-m.dist*m.dist/6e4)),l){let P=this.shape(d,v,m,t,c[x],b,S,_,p);b=P[0],S=P[1],_=P[2]}let R=M[0]*b+M[1]*S+M[2]*_+M[9],E=M[3]*b+M[4]*S+M[5]*_+M[10],C=M[6]*b+M[7]*S+M[8]*_+M[11];if(l&&c[x]<120&&u[x]>=0){let P=u[x],D=f[P],I=s[P].center,F=b+g.x-I.x,z=S+g.y-I.y,G=_+g.z-I.z,j=D[0]*F+D[1]*z+D[2]*G+D[9],Y=D[3]*F+D[4]*z+D[5]*G+D[10],Q=D[6]*F+D[7]*z+D[8]*G+D[11],U=Math.hypot(j-R,Y-E,Q-C),B=.5*Math.exp(-c[x]/42)*(1-me(U,16,52));R+=(j-R)*B,E+=(Y-E)*B,C+=(Q-C)*B}n[y]=R,n[y+1]=E,n[y+2]=C}}to(t){this.t=t;let e=Math.max(0,t),n=performance.now();this.evalPose(e),this.cost=performance.now()-n,this.recordDamage(e)}recordDamage(t){if(!this.damageRef){if(t<=0){this.damageRef=zr(this.s,this.x),this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return}this.evalPose(0),this.damageRef=zr(this.s,this.x),this.evalPose(t)}if(t<=0){this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return}let e=.15;if(t>this.maxSampled&&t-this.maxSampled>.35){let s=this.maxSampled;for(;;){let a=s<(this.def.hits?.at(-1).time??0)+3||this.contact!=null&&Math.abs(s-this.contact)<2?this.bent?.2:.15:this.bent?.45:.35;if(s+=a,s>=t-.05)break;this.evalPose(s),this.history.push({t:s,...Vs(this.s,this.x,this.q,this.damageRef,0,!this.bent,this.well,s)})}this.evalPose(t)}let n={t,...Vs(this.s,this.x,this.q,this.damageRef,0,!this.bent,this.well,t)};this._cur=n,t>this.maxSampled&&(t>=this.maxSampled+e||t>=this.end-.001||this.history.length===1?(this.history.push(n),this.maxSampled=t,this._tip=null):this._tip=n)}damageSeries(){return this._tip&&this._tip.t>this.maxSampled?[...this.history,this._tip]:this.history}damageAt(t){return t<=0?{t,tears:0,strain:0,meanStrain:0,spread:1}:this._cur&&Math.abs(t-this._cur.t)<1e-6?this._cur:gl(this.damageSeries(),t,0)}shape(t,e,n,s,r,a,o,l,c){let u=t[e]-c[0],h=t[e+1]-c[1],d=t[e+2]-c[2],p=Math.hypot(u,h,d);if(this.well){let E=.48*this.flex*me(s,.06,1.25)*(1-me(p/this.well.radius,.45,1.48));return[a-E*(u-.24*d),o-E*h,l-E*(d+.24*u)]}if(this.def.hits)return this.battered(t,e,n,s,r,a,o,l);let f=this.frames?se((s-(this.contact??99))*.5,0,1)*Math.exp(-n.dist/500):1,x=me(s-(this.frames?n.start??99:p/520),0,1.9)*(this.frames?f*.8:1);if(x<=0)return[a,o,l];let m=n.bend*a*a*x*(this.frames?1.2:1),g=n.wring*a*x,v=Math.cos(g),M=Math.sin(g),y=o*v-l*M+n.bendAxis.y*m,b=o*M+l*v+n.bendAxis.z*m,S=Math.hypot(t[e+1],t[e+2])+1,_=Math.exp(-r/46)*x*(9+15*Math.sin(t[e+1]*.043+t[e+2]*.037+n.dist)),w=this.frames||this.def.short!=="Blast"?0:Math.exp(-p*p/30625)*40*x;y+=t[e+1]/S*(_+w),b+=t[e+2]/S*(_+w);let R=Math.exp(-r/34)*x*4.5;return[a+Math.sin(t[e+1]*.075+t[e]*.05)*R,y+Math.sin(t[e]*.07+t[e+2]*.05)*R,b+Math.sin(t[e]*.062+t[e+1]*.07)*R]}battered(t,e,n,s,r,a,o,l){let c=t[e],u=t[e+1],h=t[e+2],d=Math.hypot(u,h)+1,p=0,f=o,x=l,m=0;for(let{at:R,time:E}of this.def.hits){if(s<=E)break;let C=Math.hypot(c-R[0],u-R[1],h-R[2]),P=me(s-E-C/1100,0,.9),D=Math.exp(-C*C/9e4)*P;if(P<=0)continue;let I=this.dent*(1+m)*Math.exp(-C*C/7200)*P,F=Math.hypot(R[1],R[2]);f-=R[1]/F*I,x-=R[2]/F*I,p+=D*(1+m),m+=.6*D}if(!p)return[a,o,l];let g=n.bend*a*a*p,v=n.wring*a*p,M=Math.cos(v),y=Math.sin(v),b=f*M-x*y,S=f*y+x*M,_=Math.exp(-r/46)*p*(6+12*Math.sin(u*.043+h*.037+n.dist)),w=Math.exp(-r/34)*p*4.5;return[a+Math.sin(u*.075+c*.05)*w,b+n.bendAxis.y*g+u/d*_+Math.sin(c*.07+h*.05)*w,S+n.bendAxis.z*g+h/d*_+Math.sin(c*.062+u*.07)*w]}get pose(){return this}bytes(){return this.parts.length*32}};var Ef=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]],C_=["Outer hull","Deck","Keel web","Bulkhead","End cap"],Cf=new yr,R_=new ee,ns=new X,Wn=new X,Gr=new X,oh=new X,Hr=new X,lh=new X,yl=new Nn;function ch(i,t,e){let n=i[t*3]-i[e*3],s=i[t*3+1]-i[e*3+1],r=i[t*3+2]-i[e*3+2];return Math.sqrt(n*n+s*s+r*r)}function Df(i,t){let e=0,n=i.length;for(;e<n;){let s=e+n>>1;i[s].other<t?e=s+1:n=s}return e}function P_(i,t){return i?.[Df(i,t)]?.time??1/0}function Rf(i,t,e){let n=i.s.N,s=i.events,r=i.parent,a=t;for(;a>=n&&P_(s,a)>e+1e-6;){let o=r[a];if(o<0)break;a=o}return a}function Pf(i,t,e){let n=1/0;for(;t!==e;){if(t<e&&([t,e]=[e,t]),t<i.s.N)return 1/0;n=Math.min(n,Df(i.events,t)),t=i.parent[t]}return n}function Ff(i,t){let{s:e,skin:n}=i,s=new Uint8Array(e.bays);if(t)s.fill(1);else if(n?.bays){for(let r=0;r<e.bays;r++)if(n.bays[r])for(let a=r-1;a<=r+1;a++)a>=0&&a<e.bays&&(s[a]=1)}return s}function Uf(i,t,e,n,s=[0,0,0,0],r=6,a=!1){let{s:o,run:l}=i,c=l.x,u=l.q,h=o.rest,d=o.quads,p=o.Q;Cf.setFromCamera(R_.set(e,n),t);let f=Cf.ray,x=f.origin,m=r*r,g=s[0]*s[0]+s[1]*s[1]+s[2]*s[2]>.5,v=l.well?.cut(l.t)??0,M=Ff(i,g),y=(_,w,R,E,C,P,D)=>{if(!g&&!v||($n.getBarycoord(ns,C,P,D,Wn),!Number.isFinite(Wn.x)))return!1;let I=d[_*4+w]*3,F=d[_*4+R]*3,z=d[_*4+E]*3,G=Wn.x*h[I]+Wn.y*h[F]+Wn.z*h[z],j=Wn.x*h[I+1]+Wn.y*h[F+1]+Wn.z*h[z+1],Y=Wn.x*h[I+2]+Wn.y*h[F+2]+Wn.z*h[z+2];return G*s[0]+j*s[1]+Y*s[2]>s[3]||v>0&&l.well.contains(G,j,Y,v)},b=null,S=1/0;l.well&&(yl.center.fromArray(l.well.source),yl.radius=l.well.core(l.t,s),yl.radius>.1&&f.intersectSphere(yl,ns)&&(S=ns.distanceToSquared(x)));for(let _=0;_<p;_++){let w=o.kind[_];if(w!==de.shell&&w!==de.cap&&(a||!M[o.bay[_]]))continue;let R=_*4,E=u[R]*3,C=u[R+1]*3,P=u[R+2]*3,D=u[R+3]*3;if(Gr.set(c[E],c[E+1],c[E+2]),oh.set(c[C],c[C+1],c[C+2]),Hr.set(c[P],c[P+1],c[P+2]),lh.set(c[D],c[D+1],c[D+2]),f.intersectTriangle(Gr,oh,Hr,!1,ns)){let I=ns.distanceToSquared(x);I>=m&&I<S&&!y(_,0,1,2,Gr,oh,Hr)&&(S=I,b=_)}if(f.intersectTriangle(Gr,Hr,lh,!1,ns)){let I=ns.distanceToSquared(x);I>=m&&I<S&&!y(_,0,2,3,Gr,Hr,lh)&&(S=I,b=_)}}return b}function Of(i,t){let{s:e,run:n}=i,{x:s,q:r}=n,a=n.sim??null,o=t*4,l=a?a.tear0??a.tear:null,c=0,u=0,h=0,d=0,p=null,f=null,x=0,m=null,g=0,v=null,M=(n.t??0)>0&&!!(a||n.bent);for(let y=0;y<6;y++){let b=t*6+y,S=Ef[y][0],_=Ef[y][1],w=a?a.L0[b]:ch(e.rest,e.quads[o+S],e.quads[o+_]);if(w<1e-6)continue;let R=null;if(a){let D=a.y0[b];(f===null||D<f)&&(f=D),R=Math.max(1e-6,l[b]-1),y<4&&(m===null||R<m)&&(m=R)}if(!M)continue;let E=ch(s,r[o+S],r[o+_]),C=E/w-1,P=Math.abs(C);if(P>u&&(u=P,c=C),C>h&&(h=C),-C>d&&(d=-C),a&&C>0){let D=C/R;D>x&&(x=D,g=C,v=R)}}return a&&(v!==null&&x>=.25?(c=g,p=v):d>h?(c=-d,p=m??.2):(c=h,p=m??.2)),{strain:c,absStrain:u,stretch:h,compress:d,tearLimit:p,yieldLimit:f,load:x}}var Sl=i=>!!(i?.run.sim||i?.run.bent);function Bf(i,{cut:t=[0,0,0,0],mode:e="strain",limit:n=5}={}){let{s,run:r}=i,a=r.sim??null,o=r.t??0;if(!Sl(i)||o<=0)return[];let l=t[0]*t[0]+t[1]*t[1]+t[2]*t[2]>.5,c=Ff(i,l),u=r.well?.cut(o)??0,h=p=>{let f=s.kind[p];if(f!==de.shell&&f!==de.cap&&!c[s.bay[p]])return!1;let x=0,m=0,g=0;for(let v=0;v<4;v++){let M=s.quads[p*4+v]*3;x+=s.rest[M]/4,m+=s.rest[M+1]/4,g+=s.rest[M+2]/4}return!(l&&x*t[0]+m*t[1]+g*t[2]>t[3]||u>0&&r.well.contains(x,m,g,u))},d=p=>{let f=[];for(let x=0;x<s.Q;x++)if(h(x)){let m=p(x);m&&f.push({plate:x,...m})}return f.sort((x,m)=>m.score-x.score||x.plate-m.plate).slice(0,n)};if(e==="tears"&&a){let p=a.events,f=r.q,x=d(m=>{let g=1/0;for(let v=0;v<4;v++){let M=m*4+v,y=s.next[M];y<0||(g=Math.min(g,Pf(a,f[M],f[y*4+s.nextA[M]]),Pf(a,f[m*4+(v+1&3)],f[y*4+s.nextB[M]])))}return p[g]?.time<=o+1e-6?{score:-g+(p[g].quad===m?.5:0),time:p[g].time,mode:"tears"}:null});if(x.length)return x}return d(p=>{let{load:f,absStrain:x}=Of(i,p);return x<5e-4?null:{score:a?f:x,mode:"strain"}})}function Wr(i,t,e=1200){if(!i||t==null||t<0||t>=i.s.Q)return null;let{s:n,def:s,run:r,tech:a}=i,o=r.x,l=r.q,c=r.sim??null,u=!!c,h=r.t??0,d=n.kind[t],p=C_[d]??"Plate",f=n.hulls??[{design:n.design??"ship",firstQuad:0,firstBay:0,bays:n.bays}],x=f[0];for(let Et=f.length-1;Et>=0;Et--)if(t>=(f[Et].firstQuad??0)){x=f[Et];break}let m=f.length>1?x.design==="spine"?"Station":"Ship":null,g=n.bay[t]-(x.firstBay??0)+1,v=`${m?m+" \xB7 ":""}${p} \xB7 Bay ${g}`,M=t*4,y=l[M],b=l[M+1],S=l[M+2],_=l[M+3],w=(o[y*3]+o[b*3]+o[S*3]+o[_*3])*.25,R=(o[y*3+1]+o[b*3+1]+o[S*3+1]+o[_*3+1])*.25,E=(o[y*3+2]+o[b*3+2]+o[S*3+2]+o[_*3+2])*.25,C=s.hulls.length>1&&(r.sim?.hitAt??r.hitAt),P=r.sim?.firstHit??r.contact??1/0,D=Et=>Math.hypot(...[0,1,2].map(qt=>n.centre[t*3+qt]-Et.at[qt])),F=s.hits?.reduce((Et,qt)=>D(qt)<D(Et)?qt:Et).at??(C&&h>=P?C:s.source),z=Math.hypot(w-F[0],R-F[1],E-F[2])*(e/1200),G=r.well?"From well":s.short==="Blast"?"From blast":s.short==="Twist"?"From source":"From impact",{strain:j,absStrain:Y,stretch:Q,compress:U,tearLimit:B,yieldLimit:et,load:H}=Of(i,t),st=H,it=u&&h>0&&(c.yieldAt?c.yieldAt[t]>=0&&c.yieldAt[t]<=h+1e-6:et!==null&&Y>et),W=0,J=0,ft=0,dt=(Et,qt)=>Et===qt||h<=0?!1:u?Rf(c,Et,h)!==Rf(c,qt,h):ch(o,Et,qt)>.05;for(let Et=0;Et<4;Et++){let qt=M+Et,It=n.next[qt];if(It<0)continue;W++;let Jt=l[qt],kt=l[It*4+n.nextA[qt]],Yt=l[M+(Et+1&3)],Me=l[It*4+n.nextB[qt]],le=dt(Jt,kt),V=dt(Yt,Me);(le||V)&&J++,le&&V&&ft++}let lt=0;h>0&&r.heat&&(lt=se(Math.max(r.heat[y],r.heat[b],r.heat[S],r.heat[_]),0,1));let ut="Intact",vt="intact",ht=null;u?(W>0&&ft===W?(ut="Detached",vt="detached",st=1):J>0?(ut="Torn",vt="torn",st=1):it&&(ut="Yielded",vt="yielded"),st=se(st,0,1)):r.bent?(h>0&&J>0?(ut="Section seam",vt="bent"):Y>.003&&(ut="Bent",vt="bent"),ht="Bent pre-cut sections \u2014 switch to Live plates or Baked for yield and fracture."):(h>0&&J>0&&(ut="Section seam",vt="intact"),ht="Rigid pre-cut blocks \u2014 switch to Live plates or Baked for strain and fracture.");let Ot=r.well&&r.well.outer[t]<r.well.cut(h);return Ot&&(ut="Consumed",vt="detached",ht="The whole plate has fallen into the well. Rewind to inspect it."),{index:t,id:t+1,total:n.Q,tech:a,kind:d,kindLabel:p,bodyLabel:m,bay:g,zone:v,hasSim:u,bent:!!r.bent,strain:j,stretch:Q,compress:U,tearLimit:B,tearRatio:st,yieldLimit:et,yielded:it,tornSeams:J,openSeams:ft,joinedSeams:W,heat:lt,distance:z,distLabel:G,status:ut,statusKey:vt,note:ht,consumed:Ot,section:r.chunkOf?r.chunkOf[t]+1:null}}var hh=4,If=hh*4,Lf=`precision highp float;
uniform mat4 viewMatrix,projectionMatrix;
in vec3 position,rest;
out vec3 vRest;
void main(){
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Nf=`precision highp float;
${Br}
uniform vec3 uColor;
uniform float uAlpha;
in vec3 vRest;
out vec4 o;
void main(){
  if(clipped(vRest))discard;
  o=vec4(uColor,uAlpha);
}`,I_=`precision highp float;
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
}`,L_=`precision highp float;
${Br}
uniform vec3 uColor,uRest;
in float vEdge;
out vec4 o;
void main(){
  if(clipped(uRest))discard;
  float a=abs(vEdge);
  o=vec4(mix(uColor,vec3(0.),smoothstep(.3,.5,a)),.95*(1.-smoothstep(.6,1.,a)));
}`;function N_(i=56){let t=[];for(let n=0;n<i;n++){let[s,r]=[n,n+1].map(l=>l/i*Math.PI*2),[a,o]=[[Math.cos(s),Math.sin(s)],[Math.cos(r),Math.sin(r)]];t.push(...a,-1,...a,1,...o,1,...a,-1,...o,1,...o,-1)}let e=new Le;return e.setAttribute("position",new Pe(Float32Array.from(t),3)),e}var Ml=class{constructor(t,e){this.pos=new Float32Array(If*3),this.rest=new Float32Array(If*3);let n=this.geometry=new Le;n.setAttribute("position",new Pe(this.pos,3)),n.setAttribute("rest",new Pe(this.rest,3)),this.uColor={value:new X(.45,.94,1)},this.material=new bn({glslVersion:Un,vertexShader:Lf,fragmentShader:Nf,uniforms:{uCut:t,uWell:e,uColor:this.uColor,uAlpha:{value:1}},depthTest:!0,depthWrite:!1}),this.through=new bn({glslVersion:Un,vertexShader:Lf,fragmentShader:Nf,uniforms:{uCut:t,uWell:e,uColor:this.uColor,uAlpha:{value:.6}},depthTest:!1,depthWrite:!1,transparent:!0}),this.line=new Es(n,this.material),this.line.frustumCulled=!1,this.scene=new xn,this.scene.add(this.line),this.ghost=new Es(n,this.through),this.ghost.frustumCulled=!1,this.scene.add(this.ghost),this.ringAt=new pe,this.ringRest=new X,this.screen=new pe(1,1,1,0),this.ring=new ke(N_(),new bn({glslVersion:Un,vertexShader:I_,fragmentShader:L_,uniforms:{uCut:t,uWell:e,uColor:this.uColor,uAt:{value:this.ringAt},uRest:{value:this.ringRest},uScreen:{value:this.screen}},depthTest:!1,depthWrite:!1,transparent:!0,side:Je})),this.ring.frustumCulled=!1,this.scene.add(this.ring),this.visible=!1}update(t,e,n,s=!1,r=null){this.ghost.visible=this.ring.visible=!!r,r&&this.screen.set(...r,0);let{s:a,run:o}=t;if(e==null||e<0||e>=a.Q){this.visible=!1;return}let l=o.x,c=o.q,u=a.rest,h=a.quads,d=e*4,p=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],f=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],x=0,m=0,g=0;for(let F=0;F<4;F++){let z=c[d+F]*3,G=h[d+F]*3;p[F][0]=l[z],p[F][1]=l[z+1],p[F][2]=l[z+2],f[F][0]=u[G],f[F][1]=u[G+1],f[F][2]=u[G+2],x+=p[F][0]*.25,m+=p[F][1]*.25,g+=p[F][2]*.25}let v=0;for(let F of p)v=Math.max(v,Math.hypot(F[0]-x,F[1]-m,F[2]-g));this.ringAt.set(x,m,g,v*1.15),this.ringRest.set(...[0,1,2].map(F=>(f[0][F]+f[1][F]+f[2][F]+f[3][F])*.25));let M=p[2][0]-p[0][0],y=p[2][1]-p[0][1],b=p[2][2]-p[0][2],S=p[3][0]-p[1][0],_=p[3][1]-p[1][1],w=p[3][2]-p[1][2],R=y*w-b*_,E=b*S-M*w,C=M*_-y*S,P=Math.hypot(R,E,C)||1;R/=P,E/=P,C/=P,(n.x-x)*R+(n.y-m)*E+(n.z-g)*C<0&&(R=-R,E=-E,C=-C);let D=a.kind[e]===de.shell||a.kind[e]===de.cap?2.2:1.1,I=0;for(let F=0;F<4;F++){let z=p[F],G=p[F+1&3],j=f[F],Y=f[F+1&3];for(let Q=0;Q<hh;Q++){let U=Q/hh,B=1-U;this.pos[I]=z[0]*B+G[0]*U+R*D,this.pos[I+1]=z[1]*B+G[1]*U+E*D,this.pos[I+2]=z[2]*B+G[2]*U+C*D,this.rest[I]=j[0]*B+Y[0]*U,this.rest[I+1]=j[1]*B+Y[1]*U,this.rest[I+2]=j[2]*B+Y[2]*U,I+=3}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.rest.needsUpdate=!0,s?this.uColor.value.set(1,1,1):this.uColor.value.set(.48,.96,1),this.visible=!0}hide(){this.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose(),this.through.dispose(),this.ring.geometry.dispose(),this.ring.material.dispose()}};function kf(i,t,e){t.orbitAuto?(i.yaw+=e*2*Math.PI/30,i.turnTime+=e):!i.held&&i.angle==="quarter"&&t.playing&&t.pace==="cinematic"&&(i.idle+=e)}function zf(i,t,e,n,s){let r=new X(0,1,0).cross(e).normalize(),a=e.clone().cross(r),o=new X,l=Math.tan(n*Math.PI/360),c=l*s*.92,u=l*.8,h=0;for(let d of i)o.copy(d).sub(t),h=Math.max(h,o.dot(e)+Math.max(460,Math.abs(o.dot(r))/c,Math.abs(o.dot(a))/u));return h}var q=i=>document.getElementById(i),pn=new URLSearchParams(location.search),mn={rigid:{name:"Rigid sections",short:"Rigid",line:"A dozen pieces that stay stiff"},bent:{name:"Bent sections",short:"Bent",line:"Pieces that bend before they part"},baked:{name:"Baked",short:"Baked",line:"Solved once, then played back"},live:{name:"Live plates",short:"Live",line:"Every plate stretches, buckles and tears"}},Jr={steel:{strength:50,ductility:50,title:"Balanced hull steel (1.00\xD7 strength, 20% stretch)"},armour:{strength:80,ductility:45,title:"Heavy armour plate (2.30\xD7 strength, 18% stretch)"},glass:{strength:40,ductility:12,title:"Brittle shattering hull (0.76\xD7 strength, 8% stretch)"},alloy:{strength:28,ductility:82,title:"Soft ductile alloy (0.54\xD7 strength, 42% stretch)"}},rn=matchMedia("(max-width:820px),(max-height:480px)"),np=matchMedia("(max-width:560px),(max-width:740px) and (max-height:480px)"),xh=matchMedia("(max-width:740px) and (max-height:480px)"),vh=matchMedia("(pointer:coarse)").matches,ip=matchMedia("(prefers-reduced-motion:reduce)"),$s=ip.matches,Pl=(i,t,e)=>t.includes(i)?i:e,sp=Object.keys(mn),rp=Object.fromEntries(Object.entries(ge).map(([i,t])=>[i,[...t.source]])),qr=(i,t)=>{let e=pn.get(i);return e!==null&&e!==""&&Number.isFinite(+e)?Math.round(se(+e,0,100)):t},Il=Pl(pn.get("tech"),sp,"live"),ap=pn.has("with"),_h=Pl(pn.get("with"),sp,Il==="rigid"?"live":"rigid");ap&&_h===Il&&(_h=Il==="rigid"?"live":"rigid");var Gs=55;function D_(i){if(i===null||i==="")return{cutaway:!1,cutAxis:"side",cutDepth:Gs};let t=i.trim().toLowerCase();if(t==="0"||t==="false")return{cutaway:!1,cutAxis:"side",cutDepth:Gs};if(t==="1"||t==="true")return{cutaway:!0,cutAxis:"side",cutDepth:Gs};let e=/^(side|slice)(?:[-,:](-?\d+(?:\.\d+)?))?$/.exec(t);return e?{cutaway:!0,cutAxis:e[1],cutDepth:e[2]!==void 0?Math.round(se(+e[2],0,100)):Gs}:{cutaway:!1,cutAxis:"side",cutDepth:Gs}}var F_=D_(pn.get("cut")),Xr=i=>pn.has(i)&&!["0","false"].includes((pn.get(i)??"").trim().toLowerCase()),L={scene:Pl(pn.get("scene"),Object.keys(ge),"reactor"),tech:Il,other:_h,compare:ap,wipe:Xr("wipe"),cut:50,size:qr("size",50),strength:qr("strength",50),ductility:qr("ductility",50),energy:qr("energy",50),speed:qr("speed",60),pace:pn.get("pace")==="real"?"real":"cinematic",stress:Xr("stress"),plates:Xr("plates"),...F_,loop:Xr("loop"),quality:Pl(pn.get("detail"),["low","medium","high"],"auto"),orbitAuto:Xr("orbit")&&!$s,t:-1.6,playing:!0},Vf=pn.get("at");if(Vf&&ge[L.scene].movable){let i=Vf.split(",").map(Number);i.length===3&&i.every(Number.isFinite)&&(ge[L.scene].source=[se(i[0],-700,700),se(i[1],-200,200),se(i[2],-200,200)])}var qs=pn.get("t"),Gf=qs!==null&&qs!==""&&Number.isFinite(+qs)?se(+qs,ge[L.scene].pace[0][0],ge[L.scene].end):null,Bi=pn.has("test"),Nh=()=>({strength:2**((L.strength-50)/25),ductility:2**((L.ductility-50)/30),energy:2**((L.energy-50)/25)}),an=()=>Math.round(1200*5**((L.size-50)/50)/10)*10,op=()=>L.speed===60?1:L.speed<60?.1*10**(L.speed/60):4**((L.speed-60)/40),Wt,_n="medium",uh=new Map,xt=[],fe,$e=0,ss=1,qn={},fn=q("view");function Dh(i){q("note").hidden=!1,q("note").textContent=i}function U_(){let i=sh([ih({tier:"low"})]),t=new Os(i);t.advance(30);let e=performance.now();return t.advance(60),(performance.now()-e)/60*4}function O_(i){let t=i.hulls.length>1?{high:"medium",medium:"low",low:"low"}[_n]:_n,e=i.hulls.map(n=>n.design).join("+")+t;if(!uh.has(e)){let n=sh(i.hulls.map(s=>ih({design:s.design,tier:t,stations:s.design==="spine"?Math.round(Us[t].stations*.8):void 0})));uh.set(e,{s:n,geometry:$d(n,Us[t],{detail:t==="low"?.55:1}),wave:1200/Us[t].stations/(Us[t].skin>3?2:1.4)})}return uh.get(e)}var yh=class{constructor(t){this.tech=t;let e=this.def=ge[L.scene],{s:n,geometry:s,wave:r}=O_(e);this.s=n,this.wave=r;let a=Nh();this.load=JSON.stringify(a),this.run=t==="live"?new Vr(n,e,a):t==="baked"?new xl(n,e,a):new _l(n,e,{...a,bent:t==="bent"});let o=this.run.sim?this.run.sim.cap:this.run.N;this.skin=new cl(n,o),this.model=new dl(s,this.skin,n),this.story=new vl(n,e,this.run);let l=_n==="low";this.effects=new fl(Wt.u,e.hits?l?{sparks:7e3,plates:1100,puffs:4e3}:{sparks:15e3,plates:2700,puffs:13e3}:l?{sparks:2400,plates:600,puffs:900}:{}),this.run.well&&(this.horizon=new pl(Wt.u,this.run.well)),this.outline=new Ml(Wt.u.uCut,Wt.u.uWell),this.solids=new xn,this.solids.add(this.effects.sparks.m,this.effects.plates.m),this.gas=new xn,this.gas.add(this.effects.puffs.m),this.shown=0,this.struck=0,this.seen=-9,this.before=new Float64Array(o*3),this.rect=[0,0,1,1],this.scissor=[0,0,1,1],this.bayOpen=new Float32Array(n.bays),this.run.to(-1),this.spread();let c=Float64Array.from(n.rest);zs(e,n,1,c),this.points=[];let u=1e9,h=-1e9,d=1e9,p=-1e9,f=1e9,x=-1e9;for(let m=0;m<n.N;m+=11){let g=c[m*3],v=c[m*3+1],M=c[m*3+2];this.points.push(new X(g,v,M)),g<u&&(u=g),g>h&&(h=g),v<d&&(d=v),v>p&&(p=v),M<f&&(f=M),M>x&&(x=M)}this.centre=new X((u+h)/2,(d+p)/2,(f+x)/2)}reset(){this.effects.clear(),this.skin.reset(),this.shown=0,this.seen=-9,this.count=0,this.met=!1,this.struck=0,this.joins=!1,this.bayOpen.fill(0)}to(t,e){let{run:n,skin:s,model:r,story:a}=this;n.to(t,e);let o=n.t,l=performance.now();if(s.pose({x:n.x,q:n.q,N:n.N,origin:n.origin,heat:n.heat,scorch:a.soot(o),well:n.well,t:o}),this.skinCost=performance.now()-l,o>this.seen&&this.spawn(o),a.lights(o,r.fires,r.power),n.p&&o>0){let c=me(o,0,.06);for(let u=0;u<this.s.bays&&u<40;u++)r.gas[u]=se(n.p[u]/4e6,0,1)*c}else r.gas.fill(0);return r.upload(),this.effects.flush(),o}spawn(t){let{run:e,skin:n,s,effects:r,before:a,story:o}=this,l=Math.max(.001,t-this.seen),c=e.x,u=e.q,h=this.seen<-8,d=y=>h||l>.5?[0,0,0]:(y>=(this.count??0)?-1:y)<0?null:[0,1,2].map(S=>se((c[y*3+S]-a[y*3+S])/l,-300,300)),p=n.opened,f=_n==="low"?70:160,x=Math.max(1,Math.ceil(p.length/f));for(let y=0;y<p.length;y+=x){let b=p[y],S=b>>2,_=b&3,w=u[b],R=u[S*4+(_+1)%4],E=u[S*4+(_+2)%4],C=s.bay[S],P=s.kind[S],D=[0,1,2].map(H=>(c[w*3+H]+c[R*3+H])/2),I=d(E)??d(w)??[0,0,0],F=n.nodes,z=w*16,G=[0,1,2].map(H=>s.normal[S*3+H]),j=o.mid[C],Y=(s.centre[S*3+1]-j[1])*G[1]+(s.centre[S*3+2]-j[2])*G[2]<0?-1:1,Q=[0,1,2].map(H=>(F[z+H*4]*G[0]+F[z+H*4+1]*G[1]+F[z+H*4+2]*G[2])*Y),U=Math.hypot(...Q)||1,B=P===0||P===4;if(e.well){let H=e.well;if(t<1.6){if(r.accrete(D,t,H),B&&this.bayOpen[C]<5&&H.contains(...D,H.radius*1.45)){this.bayOpen[C]++;let st=r.r;r.puff(D,Q.map(it=>it/U*45),1.6+st()*.45,2.4,4,26,.36,1)}continue}if(H.contains(...D,H.core(t)))continue}let et=e.p?se(e.p[C]/4e6,0,1):this.def.name==="Reactor blast"?Math.exp(-t/2):0;if(!e.p&&this.def.hits)for(let H of this.def.hits)t>=H.time&&(et=Math.max(et,.3*Math.exp((H.time-t)/1.2)*Math.exp(-(((D[0]-H.at[0])/170)**2))));B&&this.bayOpen[C]<14&&(et=Math.max(et,.42),this.bayOpen[C]++),B||(et*=.4),r.tear(D,I,Q.map(H=>H/U),t,et,this.def.name==="Reactor blast"?1:.45,this.def.name==="Reactor blast"?et:0)}p.length=0;let m=o.list();for(;this.shown<m.length&&m[this.shown].time<=t;){let y=m[this.shown++];r.blast(y.at,[0,0,0],Math.max(0,y.time),y.energy*(this.shown>1&&y.energy<15e12?.5:1)),$e=Math.max($e,Math.cbrt(y.energy/6e13))}let g=e.sim?.hitAt??e.hitAt,v=e.sim?.firstHit??e.contact;if(this.def.hulls.length>1&&g&&t>=v){this.met||(this.met=!0,$e=Math.max($e,.5));let y=r.r,b=26*Math.exp(-(t-v)/5)*Math.min(l,.1)*(_n==="low"?.5:1);for(let S=0;S<b*8;S++){let _=this.rub(y);_&&r.spark(_,[y.range(-70,70),y.range(-90,90),y.range(-90,90)],t,y.range(1,3.5),y.range(.3,.9),y.range(.6,1))}for(let S=0;S<b*.7;S++){let _=this.rub(y);_&&r.puff(_,[y.range(-22,22),y.range(-45,45),y.range(-45,45)],t,y.range(3,6),y.range(5,12),y.range(10,24),y.range(.12,.32),y()<.5?1:2)}}let M=this.def.hits??(this.def.name==="Broken back"?[{at:this.def.source,time:0}]:[]);for(;this.struck<M.length&&t>=M[this.struck].time;){let{at:y,time:b}=M[this.struck++],S=r.r,_=y.map((E,C)=>C?E*1.04:E),w=ks(y).map(E=>-E);$e=Math.max($e,.8);let R=(E,C,P)=>{let D=S.range(E,C);return w.map((I,F)=>I*D+S.range(-P,P))};for(let E=0;E<420;E++)r.spark(_.map(C=>C+S.range(-22,22)),R(30,330,150),b,S.range(1.4,5),S.range(.4,1.3),S.range(.7,1.2));for(let E=0;E<54;E++){let C=S()**.6;r.puff(_.map(P=>P+S.range(-14,14)),R(15,260*C,26+80*C),b+S()*.35,S.range(.8,3.4),S.range(4,11),S.range(12,46),S.range(.18,.55),E%3===0?0:E%3)}for(let E=0;E<46;E++)r.plate(_.map(C=>C+S.range(-34,34)),R(20,150,70),b+S()*.3,S.range(1.5,7),.25)}for(let y=0;y<e.N*3;y++)a[y]=c[y];this.count=e.N,this.seen=t}drift(){let{run:t,s:e}=this,n=t.x,s=[0,0,0],r=0;for(let a=0;a<e.N;a+=5){r++;for(let o=0;o<3;o++)s[o]+=n[a*3+o]}for(let a=0;a<3;a++)s[a]/=r;return this.home??=s,s.map((a,o)=>a-this.home[o])}frame(t,e="quarter"){let n=Ep(e,this.def),[,,s,r]=this.rect,a=e+"|"+s+"x"+r;if(this.fitted===a)return;this.fitted=a;let o=Math.tan(t.fov*Math.PI/360),l=s/r,c=new X(Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),Math.cos(n.yaw)*Math.cos(n.pitch)),u=new X(0,1,0).cross(c).normalize(),h=c.clone().cross(u),d=n.target?new X(...n.target):this.centre.clone(),p=d.clone(),f=new X,x=e==="quarter"?this.def.camera.fill??(this.def.hulls.length>1?1.06:.9):.9,m=.72,g=0;if(e!=="quarter")for(let y of this.points)g=Math.max(g,f.copy(y).sub(d).dot(c));let v=e!=="quarter"?g+460:0,M=Math.max(900,v);for(let y=0;y<14;y++){let b=9,S=-9,_=9,w=-9;for(let R of this.points){f.copy(R).sub(p);let E=Math.max(50,M-f.dot(c)),C=f.dot(u)/E/o/l,P=f.dot(h)/E/o;b=Math.min(b,C),S=Math.max(S,C),_=Math.min(_,P),w=Math.max(w,P)}p.addScaledVector(u,(b+S)/2*o*l*M).addScaledVector(h,(_+w)/2*o*M),M=Math.max(v,M*(1+(Math.max((S-b)/2/x,(w-_)/2/m)-1)*.8))}this.base={scale:M/n.dist,shift:p.sub(d)}}spread(){let{run:t,s:e}=this,n=t.x,s=this.drift(),r=0;for(let a=0;a<e.N;a+=5)for(let o=0;o<3;o++)r+=(n[a*3+o]-s[o]-this.home[o])**2;return r=Math.sqrt(r),this.wide??=r,r/this.wide}rub(t){let e=this.run.sim?.pairs;if(!e?.length)return this.run.hitAt?this.run.hitAt.map(r=>r+t.range(-40,40)):null;let n=e[Math.floor(t()*e.length/2)*2]*3,s=this.run.x;return[s[n],s[n+1],s[n+2]]}dispose(){this.model.dispose(),this.outline.dispose(),this.horizon?.dispose();for(let t of this.effects.layers)t.m.geometry.dispose(),t.m.material.dispose()}};function Fh(i=[]){xt.forEach(t=>i.includes(t)||t.dispose()),xt=[L.tech,...L.compare?[L.other]:[]].map(t=>i.find(e=>e.tech===t)??new yh(t)),ye&&(!xt[0]||xt[0].s!==ye.s||ye.plate>=xt[0].s.Q)&&gi(!1),Wt.u.uWave.value=xt[0].wave,pi(),Wt.lost||(q("note").hidden=!0)}function Hf(){L.t=ie??=L.t,dn=!0;let i=[L.tech,...L.compare?[L.other]:[]],t=JSON.stringify(Nh());Fh(xt.filter(e=>i.includes(e.tech)&&e.load===t)),De()}function lp(i=L.scene){let t=ge[i],e=rp[i];return!!(t.movable&&t.source.some((n,s)=>Math.abs(n-e[s])>.05))}function cp(){return L.size!==50||L.strength!==50||L.ductility!==50||L.energy!==50||lp()}var B_=()=>Object.keys(Jr).find(i=>Jr[i].strength===L.strength&&Jr[i].ductility===L.ductility)??null;function hp(i){let t=Jr[i];!t||[L.tech,...L.compare?[L.other]:[]].every(n=>n==="rigid")||L.strength===t.strength&&L.ductility===t.ductility||(clearTimeout(ta),L.strength=t.strength,L.ductility=t.ductility,un(),Xn(!0))}function up(){cp()&&(clearTimeout(ta),L.size=L.strength=L.ductility=L.energy=50,ge[L.scene].source=[...rp[L.scene]],un(),Xn(!0))}function Ll(i=!1){let t=new URL(location.href),e=new URLSearchParams,n=ge[L.scene];if(L.scene!=="reactor"&&e.set("scene",L.scene),(L.tech!=="live"||L.compare)&&e.set("tech",L.tech),L.compare&&e.set("with",L.other),L.compare&&L.wipe&&e.set("wipe","1"),L.size!==50&&e.set("size",String(L.size)),L.strength!==50&&e.set("strength",String(L.strength)),L.ductility!==50&&e.set("ductility",String(L.ductility)),L.energy!==50&&e.set("energy",String(L.energy)),L.speed!==60&&e.set("speed",String(L.speed)),L.pace!=="cinematic"&&e.set("pace",L.pace),L.stress&&e.set("stress","1"),L.plates&&e.set("plates","1"),L.cutaway&&e.set("cut",L.cutDepth===Gs?L.cutAxis:`${L.cutAxis}-${L.cutDepth}`),L.loop&&e.set("loop","1"),L.orbitAuto&&e.set("orbit","1"),L.quality!=="auto"&&e.set("detail",L.quality),lp()&&e.set("at",n.source.map(r=>+r.toFixed(1)).join(",")),i){let r=se(ie??L.t,n.pace[0][0],n.end);e.set("t",String(+r.toFixed(3)))}let s=e.toString();return t.search=s?"?"+s:"",t.hash="",t.href}var Mh=0,dp=0,Sh="",jr=!1,Wf=0,qf=0,Xf=0,Yf=0;function Nl(i){if(!(Bi||jr||i===Sh)){clearTimeout(Mh),Sh=i,dp=performance.now();try{history.replaceState(null,"",i)}catch{}}}function Xn(i=!1){if(Bi||jr)return;let t=Ll(!L.playing);if(t===Sh)return;clearTimeout(Mh);let e=i?0:Math.max(0,150-(performance.now()-dp));e?Mh=setTimeout(()=>Nl(Ll(!L.playing)),e):Nl(t)}function bh(){return np.matches?"Link":"Copy link"}async function k_(){let i=Ll(!0);L.playing||Nl(i);let t=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(i),t=!0)}catch{}if(!t){let s=document.activeElement;try{let r=document.createElement("textarea");r.value=i,r.setAttribute("readonly",""),r.style.cssText="position:fixed;top:-9999px;opacity:0",document.body.append(r),r.select(),t=document.execCommand("copy"),r.remove()}catch{}s?.focus?.({preventScroll:!0})}t||Nl(i),clearTimeout(Wf);let e=q("share"),n=t?"Link copied":"Link updated in address bar";e.textContent=t?"Copied":"Use URL",e.setAttribute("aria-label",n),e.classList.add("copied"),q("announced").textContent=n,Wf=setTimeout(()=>{e.textContent=bh(),e.setAttribute("aria-label","Copy link"),e.classList.remove("copied"),q("announced").textContent=""},1800)}function un(i=null,t=1){clearTimeout(ta);let e=ge[L.scene];if(Ys){_n=Ys,Ys=null;for(let n in qn)delete qn[n]}$e=0,ei=t,typeof i!="number"?(ie=null,dn=!1,L.t=e.pace[0][0],L.playing=!0):(ie=i,dn=!0,L.t=i,L.playing=!1,q("time").value=Math.round((i-e.pace[0][0])/(e.end-e.pace[0][0])*1e3)),Fh(),De()}function z_(){let i=ge[L.scene];$e=0,ei=1,ie=null,dn=!1,!fe.held&&fe.angle==="quarter"&&(fe.idle=0),L.t=i.pace[0][0],L.playing=!0;for(let t of xt)t.reset();Ul(L.t)}function fp(i){return typeof i=="boolean"&&i!==L.loop&&(L.loop=i,De(!1),Xn(!0)),L.loop}var ta=0;function V_(){clearTimeout(ta),ta=setTimeout(()=>un(),180)}var Uh=()=>xt.length>1&&L.wipe;function Oh(i=!1){let t=innerWidth,e=innerHeight,n=Wt.dpr,s=document.body.classList.contains("plain"),r=rn.matches||s?0:296,a=!i&&rn.matches&&!s&&document.body.classList.contains("open"),o=document.querySelector("footer").offsetHeight,l=a&&e>t?q("panel").offsetHeight:0,c=s?0:o+l,u=Math.min(fn.width,Math.max(1,Math.round((t-r)*n))),h=Math.round(c*n),d=Math.max(1,fn.height-h),p=Uh(),f=!p&&xt.length>1&&rn.matches&&e>t,x,m;if(xt.length<2)x=[[0,h,u,d]],m=x;else if(p){let g=se(Math.round(u*L.cut/100),0,u);x=[[0,h,u,d],[0,h,u,d]],m=[[0,h,g,d],[g,h,u-g,d]]}else f?(x=[[0,h+(d>>1),u,d-(d>>1)],[0,h,u,d>>1]],m=x):(x=[[0,h,u>>1,d],[u>>1,h,u-(u>>1),d]],m=x);return{x:0,y:h,W:u,H:d,wipe:p,stacked:f,rects:x,scissors:m,open:a,foot:o}}function pp(){let i=document.querySelector("header").getBoundingClientRect();i.height>0&&document.documentElement.style.setProperty("--split-top",Math.max(16,Math.round(i.bottom+10))+"px")}function mp(){let i=L.compare&&L.wipe,t=L.cut,e=Math.round(t);q("split").classList.toggle("wipe",i),q("split").style.setProperty("--cut",t+"%");let n=q("curtain");n.hidden=!i,n.setAttribute("aria-valuenow",String(e)),n.setAttribute("aria-valuetext",e+"%"),q("nameA").classList.toggle("dim",i&&t<=1),q("nameB").classList.toggle("dim",i&&t>=99)}function Oi(i){let t=se(Math.round(i*10)/10,0,100);if(t===L.cut)return;L.cut=t,mp();let e=Oh(!1);xt.forEach((n,s)=>n.scissor=e.scissors[s]),Pn()}function gp(i){let t=i==="curtain";t!==L.wipe&&(L.wipe=t,pi(),De())}function xp(){!L.compare||xt.length!==2||([L.tech,L.other]=[L.other,L.tech],xt=[xt[1],xt[0]],pi(),De(!1),Xn(!0),Hh(),q("announced").textContent=`Technique A is now ${mn[L.tech].name}. Technique B is now ${mn[L.other].name}.`)}function pi(){let i=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,_n==="low"?1.6:_n==="medium"?1.5:2);i*t*n*n>34e5&&(n=Math.sqrt(34e5/(i*t))),n*=Eh,Bi&&pn.has("dpr")&&(n=+pn.get("dpr")),(Wt.w!==i||Wt.h!==t||Wt.dpr!==n)&&Wt.size(i,t,n);let s=Oh(!1);s.open&&t>480?document.documentElement.style.setProperty("--note-y",Math.round((t-s.foot-q("panel").offsetHeight)/2)+"px"):document.documentElement.style.removeProperty("--note-y"),xt.forEach((r,a)=>{r.rect=s.rects[a],r.scissor=s.scissors[a]}),pp(),Zs(),Pn()}function G_(){let i=L.t*an()/1200,t=Math.abs(i)<5e-4?0:i;return`deform-${L.scene}-${L.tech}${xt.length>1?"-vs-"+L.other:""}-${t<0?"m":""}${Math.abs(t).toFixed(ei)}s.png`}var vp=()=>xt.length>0&&!Wt?.lost&&!xi()&&xt.every(i=>i.seen>=-8&&Math.abs(i.run.t-L.t)<.001);function _p(){let i=q("savePng"),t=vp();t?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=t?L.compare?L.wipe?"Save curtain comparison as PNG":"Save side-by-side comparison as PNG":"Save current view as PNG":"Waiting for all views to reach the same moment"}var yp=()=>xt.length>0&&!xi();function H_(){let i=q("exportCsv"),t=yp();t?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=t?xt.length>1?"Export A/B damage curves as CSV":"Export damage curve as CSV":"Waiting for bake to finish"}function W_(){return`deform-${L.scene}-${L.tech}${xt.length>1?"-vs-"+L.other:""}.csv`}function Mp(){return Af(xt.map(i=>({tech:i.tech,hasSim:!!i.run.sim,series:i.run.damageSeries(),at:t=>i.run.damageAt(t)})),an()/1200)}function Sp(){if(!yp())return;let i=Mp(),t=W_(),e=new Blob([i],{type:"text/csv;charset=utf-8"}),n=URL.createObjectURL(e),s=document.createElement("a");s.href=n,s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4),clearTimeout(Xf);let r=q("exportCsv");r.textContent="Saved",r.setAttribute("aria-label","CSV saved"),r.classList.add("saved"),q("announced").textContent="CSV saved",Xf=setTimeout(()=>{r.textContent="Export CSV",r.setAttribute("aria-label","Export CSV"),r.classList.remove("saved"),q("announced").textContent=""},1800)}function bp(){let i=xt[0],t=i.run,e=fe.target,n=i.drift();i.frame(Wt.camera,fe.preset);let s=fe.raw?n:[i.base.shift.x+n[0],i.base.shift.y+n[1],i.base.shift.z+n[2]],r=300;for(let a=0;a<t.N;a+=7){let o=Math.hypot(t.x[a*3]-e.x-s[0],t.x[a*3+1]-e.y-s[1],t.x[a*3+2]-e.z-s[2]);o>r&&(r=o)}return Math.min(r+40,1500)}function ia(){return L.cutaway?L.cutAxis==="slice"?[1,0,0,fi(560,-560,L.cutDepth/100)]:[0,0,1,fi(130,-120,L.cutDepth/100)]:[0,0,0,0]}function wp(){let[i,t,e,n]=ia();Wt.u.uCut.value.set(i,t,e,n)}function wh(i=0){let t=fe.target,e=bp();Wt.u.uStressView.value=L.stress?1:0,Wt.u.uPlateGrid.value=L.plates?1:0,wp(),Wt.u.uDetail.value=se(an()/1200,.35,5),Wt.u.uStreak.value=.05,sa(i,i===0);for(let n of xt){Wt.u.uTime.value=n.run.t,ra(L.t,n),Pp(n);let[,,s,r]=n.scissor??n.rect;s>0&&r>0&&Wt.render(n,{focus:t.clone().add(new X(...n.off)),radius:e,exposure:ss})}}function Ap(){if(!vp())return;let i=Oh(!0),t=xt.map(h=>h.rect),e=xt.map(h=>h.scissor),n=t.some((h,d)=>h.some((p,f)=>p!==i.rects[d][f]))||e.some((h,d)=>!h||h.some((p,f)=>p!==i.scissors[d][f]));n&&xt.forEach((h,d)=>{h.rect=i.rects[d],h.scissor=i.scissors[d]}),wh();let s=Math.max(0,fn.height-(i.y+i.H)),r=Math.min(i.W,fn.width-i.x),a=Math.min(i.H,fn.height-s),o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d");if(l.drawImage(fn,i.x,s,r,a,0,0,r,a),n&&(Wt.clear(),xt.forEach((h,d)=>{h.rect=t[d],h.scissor=e[d]}),wh()),xt.length>1){let h=Wt.dpr,d=Math.max(1,Math.round(h)),p=mn[xt[0].tech].name,f=mn[xt[1].tech].name;l.save();let x=()=>{l.font=`600 ${Math.round(14*h)}px "Inter",system-ui,-apple-system,"Segoe UI",sans-serif`,l.fillStyle="#e9e6df",l.shadowColor="#000",l.shadowBlur=8*h,l.shadowOffsetY=1*h};if(i.wipe){let m=i.scissors[0][2];m>0&&m<r&&(l.fillStyle="rgba(255,255,255,0.45)",l.fillRect(m-Math.floor(d/2),0,d,a)),x(),l.textBaseline="top",m>0&&(l.textAlign="left",l.fillText(p,16*h,16*h)),m<r&&(l.textAlign="right",l.fillText(f,r-16*h,16*h))}else if(i.stacked){let m=a-i.rects[1][3];l.fillStyle="rgba(255,255,255,0.25)",l.fillRect(0,m-Math.floor(d/2),r,d),x(),l.textAlign="left",l.textBaseline="bottom",l.fillText(p,16*h,m-10*h),l.textBaseline="top",l.fillText(f,16*h,m+10*h)}else{let m=i.rects[1][0];l.fillStyle="rgba(255,255,255,0.25)",l.fillRect(m-Math.floor(d/2),0,d,a),x(),l.textBaseline="bottom",l.textAlign="right",l.fillText(p,m-14*h,a-16*h),l.textAlign="left",l.fillText(f,m+14*h,a-16*h)}l.restore()}let c=G_(),u=h=>{let d=document.createElement("a");d.href=h,d.download=c,document.body.append(d),d.click(),d.remove(),h.startsWith("blob:")&&setTimeout(()=>URL.revokeObjectURL(h),3e4),clearTimeout(qf);let p=q("savePng");p.textContent="Saved",p.setAttribute("aria-label","PNG saved"),p.classList.add("saved"),q("announced").textContent="PNG saved",qf=setTimeout(()=>{p.textContent="Save PNG",p.setAttribute("aria-label","Save PNG"),p.classList.remove("saved"),q("announced").textContent=""},1800)};o.toBlob?o.toBlob(h=>u(h?URL.createObjectURL(h):o.toDataURL("image/png")),"image/png"):u(o.toDataURL("image/png"))}function q_(i){let t=1200/an();return L.pace==="real"?t:t*Tp(i)}function Tp(i){let t=ge[L.scene].pace,e=1;for(;e<t.length-1&&i>t[e][0];)e++;let[n,s]=[t[e-1],t[e]];return fi(n[1],s[1],me(i,n[0],s[0]))}var X_=["quarter","side","top","bow"];function Ep(i,t){return i==="side"?{yaw:0,pitch:0,dist:t.camera.dist,target:null}:i==="top"?{yaw:0,pitch:1.48,dist:t.camera.dist,target:null}:i==="bow"?t.hulls.length>1?{yaw:1.12,pitch:.48,dist:t.camera.dist,target:null}:{yaw:Math.PI/2,pitch:.16,dist:t.camera.dist,target:null}:t.camera}function Cp(){document.querySelectorAll("#angles button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.angle===fe?.angle)))}function Bh(){fe?.angle&&(fe.angle=null,Cp())}function rs(i){return typeof i=="boolean"&&i!==L.orbitAuto&&(L.orbitAuto=q("orbit").checked=i,i&&(fe.turnFrom=fe.turnScale,fe.turnTime=0,Bh(),Pn()),Xn(!0)),L.orbitAuto}function kh(i="quarter"){fe&&rs(!1);let t=X_.includes(i)?i:"quarter",e=ge[L.scene],n=Ep(t,e),s=n.target?new X(...n.target):xt[0]?.centre.clone()??new X(...e.camera.target);fe=Object.assign(r=>rs(r),{yaw:n.yaw,pitch:n.pitch,dist:n.dist,target:s,held:!1,push:0,idle:0,turnTime:0,turnFrom:1,turnScale:1,manualFraming:!1,preset:t,angle:L.orbitAuto?null:t}),Cp(),Pn()}function Dl(){kh("quarter")}function Xs(i=!1){document.body.classList.contains("open")&&(document.body.classList.remove("open"),q("more").setAttribute("aria-expanded","false"),i&&rn.matches&&!document.body.classList.contains("plain")?q("more").focus({preventScroll:!0}):rn.matches&&q("panel").contains(document.activeElement)&&document.activeElement.blur(),pi())}var mi=new Map,Ke=null,ea=!1,Rn=0;fn.addEventListener("pointerdown",i=>{rs(!1);let t=rn.matches&&document.body.classList.contains("open");t&&Xs(),fn.setPointerCapture(i.pointerId),mi.set(i.pointerId,[i.clientX,i.clientY,i.button]),fe.held=!0,mi.size>1?(ea=!0,Ke=null,clearTimeout(Rn),Rn=0):i.button===0&&!t&&!document.body.classList.contains("plain")?(ea=!1,Ke={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}):Ke=null});fn.addEventListener("pointercancel",i=>{mi.delete(i.pointerId),Ke&&i.pointerId===Ke.id&&(Ke=null),mi.size||(ea=!1)});fn.addEventListener("pointermove",i=>{let t=mi.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(!(!e&&!n)){if(Ke&&i.pointerId===Ke.id&&Math.hypot(i.clientX-Ke.x,i.clientY-Ke.y)>6&&(Ke.moved=!0,clearTimeout(Rn),Rn=0),mi.size===2){let[s]=[...mi].filter(([o])=>o!==i.pointerId).map(([,o])=>o),r=Math.hypot(t[0]-s[0],t[1]-s[1]),a=Math.hypot(i.clientX-s[0],i.clientY-s[1]);fe.dist=se(fe.dist*r/Math.max(a,1),130,9e3),$f(e/2,n/2)}else t[2]===2||i.shiftKey?$f(e,n):(fe.yaw-=e*.005,fe.pitch=se(fe.pitch+n*.005,-1.5,1.5));t[0]=i.clientX,t[1]=i.clientY,Bh(),Pn()}});function $f(i,t){fe.manualFraming=!0;let e=fe.dist/innerHeight*.7;fe.target.addScaledVector(Wt.u.uRight.value,-i*e).addScaledVector(Wt.u.uUp.value,t*e)}function Rp(i){i.preventDefault(),rs(!1),fe.held=!0,fe.manualFraming=!0,fe.dist=se(fe.dist*Math.exp(i.deltaY*.001),130,9e3),Bh(),Pn()}fn.addEventListener("contextmenu",i=>i.preventDefault());fn.addEventListener("wheel",Rp,{passive:!1});var dh=0,fh=[0,0];fn.addEventListener("pointerup",i=>{mi.delete(i.pointerId);let t=Ke&&i.pointerId===Ke.id&&!Ke.moved&&!ea;if(Ke&&i.pointerId===Ke.id&&(Ke=null),mi.size||(ea=!1),!t)return;let e=performance.now(),n=Math.hypot(i.clientX-fh[0],i.clientY-fh[1])<24;if(e-dh<360&&n)clearTimeout(Rn),Rn=0,dh=0,ge[L.scene].movable?K_(i.clientX,i.clientY):Ah(i.clientX,i.clientY);else if(dh=e,fh=[i.clientX,i.clientY],ge[L.scene].movable){clearTimeout(Rn);let s=zh(i.clientX,i.clientY);Rn=setTimeout(()=>{Rn=0,Gh(s)},250)}else Ah(i.clientX,i.clientY)});var ye=null,na="";function Fl(){if(!ye||!xt.length)return null;let i=xt.find(t=>t.tech===ye.tech);return i||(i=xt[0],ye.tech=i.tech),i}function Y_(){return!ye||document.body.classList.contains("plain")||!xt[0]||xt[0].s!==ye.s||ye.plate>=xt[0].s.Q?-1:ye.plate}function Pp(i){let t=Y_();Wt.u.uPick.value=t,t>=0&&i.seen>=-8?i.outline.update(i,t,Wt.camera.position,L.stress,ye.peak?[i.rect[2],i.rect[3],Wt.dpr]:null):i.outline.hide()}function gi(i=!0){if(clearTimeout(Rn),Rn=0,!!ye){ye=null,na="",q("inspector").hidden=!0,q("inspector").classList.remove("top","left");for(let t of xt)t.outline.hide();i&&Pn()}}function Zf(){let i=q("inspector").contains(document.activeElement),t=ye?.peak;gi(!0),q("announced").textContent="Plate inspector closed",i&&(rn.matches?q("more"):t?q("inspectPeak"):null)?.focus({preventScroll:!0})}function $_(i,t=null){if(clearTimeout(Rn),Rn=0,i===null||i===!1)return gi(!0),null;let e=(t&&xt.find(n=>n.tech===t))??xt[0];return!e||!Number.isInteger(i)||i<0||i>=e.s.Q?null:(ye={plate:i,tech:e.tech,s:e.s},na="",Zs(!0),Pn(),Wr(e,i,an()))}function Zs(i=!1){if(!ye){q("inspector").hidden=!0;return}let t=Fl();if(!t||t.s!==ye.s||ye.plate>=t.s.Q){gi(!1);return}J_();let e=Wr(t,ye.plate,an()),n=Math.abs(e.strain)*100,s=n<.05?"0.0%":(e.strain>0?"+":"\u2212")+(n<99.95?n.toFixed(1):Math.round(n))+"%",r=n<.05?"":e.strain>0?"insPull":"insPress",a=e.hasSim?(e.tearLimit*100).toFixed(1)+"%":"\u2013",o=Math.round(e.heat*100),l=o+"%",c=Math.round(e.distance).toLocaleString("en")+" m",u=!e.consumed&&e.hasSim&&e.tornSeams>0?` \xB7 ${e.tornSeams}/${e.joinedSeams} seams torn`:"",h=e.zone+u,d=xt.indexOf(t),p=xt.length>1,f=mn[t.tech].short,x=p&&!L.wipe&&rn.matches&&innerHeight>innerWidth&&d===1,m=e.hasSim?Math.round(e.tearRatio*100):0,g=e.statusKey==="torn"||e.statusKey==="detached"?"torn":e.tearRatio>=.5?"warn":"",v=`${e.id}|${e.status}|${h}|${s}|${a}|${l}|${c}|${e.distLabel}|${m}|${g}|${p?d+":"+f:"-"}|${x?1:0}${innerHeight>innerWidth?1:0}|${e.note??""}`;if(!i&&v===na)return;na=v;let M=q("insTechWrap"),y=q("insSw");M.hidden=!p,p&&(y.className=d?"sw b":"sw a",q("insTech").textContent=f),q("insId").textContent=`Plate #${e.id}`;let b=q("insStatus");b.textContent=e.status,b.dataset.status=e.statusKey,q("insZoneText").textContent=h,q("inspector").querySelector(".insGrid").hidden=!!e.consumed,q("insMeter").hidden=!e.hasSim||!!e.consumed;let S=q("insBar");S.style.width=m+"%",S.className=g;let _=q("insStrain");_.textContent=s,_.className=r;let w=q("insLimit");w.textContent=a,w.className=e.hasSim?"":"na";let R=q("insHeat");R.textContent=l,R.className=o>=10?"insHot":"",q("insDistLabel").textContent=e.distLabel,q("insDist").textContent=c;let E=q("insNote");E.hidden=!e.note,e.note&&(E.textContent=e.note);let C=!!ye.peak?.away,P=rn.matches&&innerHeight>innerWidth;q("inspector").classList.toggle("top",x!==(C&&P)),q("inspector").classList.toggle("left",C&&!P),q("inspector").hidden=!1}function zh(i,t,e=!1){if(xi()||document.body.classList.contains("plain"))return{skip:!0};let n=i*Wt.dpr,s=(innerHeight-t)*Wt.dpr,r=xt.find(u=>{let h=u.scissor??u.rect;return n>=h[0]&&n<h[0]+h[2]&&s>=h[1]&&s<h[1]+h[3]});if(!r||r.seen<-8)return{skip:!0};sa(0,!0),ra(L.t,r);let a=Wt.camera;a.aspect=r.rect[2]/r.rect[3],a.updateProjectionMatrix(),a.updateMatrixWorld();let o=(n-r.rect[0])/r.rect[2]*2-1,l=(s-r.rect[1])/r.rect[3]*2-1;return{hit:Uf(r,a,o,l,ia(),6,e),tech:r.tech,s:r.s}}var Ip=()=>Te==="tears"?"tears":"strain",Lp=i=>[i.run.t,...ia(),Te].join(),Np=()=>{let i=ye?.peak,t=i&&Fl();return i&&!i.stale&&(i.stale=t!==Ol()||i.run!==t.run||i.key!==Lp(t)),!!(i&&!i.stale)};function Ol(){let i=xt.filter(t=>Sl(t)&&t.seen>=-8);return i.find(t=>t.tech===ye?.tech)??i.find(t=>(t.scissor??t.rect)[2]>0)??i[0]??null}function Z_(i,t){sa(0,!0),ra(L.t,i);let e=Wt.camera,n=new X,{x:s,q:r}=i.run;e.aspect=i.rect[2]/i.rect[3],e.updateProjectionMatrix(),e.updateMatrixWorld();for(let u=0;u<4;u++){let h=r[t*4+u]*3;n.x+=s[h]/4,n.y+=s[h+1]/4,n.z+=s[h+2]/4}if(n.project(e),Uh()){let u=(n.x+1)*50,h=2600/innerWidth;Oi(i===xt[0]?Math.max(L.cut,u+h):Math.min(L.cut,u-h))}let a=(i.rect[0]+(n.x+1)/2*i.rect[2])/Wt.dpr,o=innerHeight-(i.rect[1]+(n.y+1)/2*i.rect[3])/Wt.dpr,l=q("inspector").getBoundingClientRect(),c=24;a>l.left-c&&a<l.right+c&&o>l.top-c&&o<l.bottom+c&&(ye.peak.away=!0,Zs(!0))}function Dp(){let i=q("inspectPeak"),t=Ol(),e=!!(t&&!xi()&&t.run.t>0);e?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=e?Ip()==="tears"&&t.run.sim?"Inspect the plate that tore first":"Inspect the most strained plate right now":xi()?"Waiting for bake to finish":xt.some(Sl)?"Nothing is strained yet":"Rigid sections do not strain or tear"}function J_(){let i=q("insNext"),t=ye?.peak;if(i.hidden=!t||!Ol(),q("inspector").classList.toggle("peak",!!t),!t)return;let e=Np(),n=e?t.mode==="tears"?"Next plate to tear":"Next most strained plate":"Find the peak plate at this moment",s=e?`${n} (${t.rank} of ${t.count})`:n;i.getAttribute("aria-label")!==s&&(i.textContent=e?`${t.rank}/${t.count} \u203A`:"Peak \u203A",i.title=n,i.setAttribute("aria-label",s))}function Vh(i=1){if(document.body.classList.contains("plain")||xi())return null;let t=Ol();if(!t)return null;let e=Bf(t,{cut:ia(),mode:Ip()});if(!e.length){let a=q("inspectPeak");return clearTimeout(Yf),a.textContent=q("announced").textContent="No strain yet",Yf=setTimeout(()=>{a.textContent="Inspect peak",q("announced").textContent=""},1800),null}let n=((i-1)%e.length+e.length)%e.length,s=e[n],r=rn.matches&&document.body.classList.contains("open");return Xs(),Gh({hit:s.plate,tech:t.tech,s:t.s},{run:t.run,key:Lp(t),mode:s.mode,rank:n+1,count:e.length}),Z_(t,s.plate),r&&q("insNext").focus({preventScroll:!0}),s.plate}var Fp=()=>Vh(Np()?ye.peak.rank+1:1);function Gh(i,t=null){if(!i||i.skip||document.body.classList.contains("plain")||xi())return null;if(i.hit===null)return gi(!0),null;let e=xt.find(s=>s.tech===i.tech&&s.s===i.s)??(xt[0]?.s===i.s?xt[0]:null);if(!e||i.hit>=e.s.Q)return null;ye={plate:i.hit,tech:e.tech,s:e.s,peak:t},na="",Zs(!0),Pn();let n=Wr(e,i.hit,an());return q("announced").textContent=`${t?`${t.rank} of ${t.count}: `:""}Plate #${n.id}, ${n.zone}, ${n.status}`,i.hit}function Ah(i,t){return Gh(zh(i,t))}function K_(i,t){let e=ge[L.scene];if(!e.movable)return;if(e.makeWell){let{hit:y,s:b}=zh(i,t,!0);if(y==null)return;gi(!1),e.source=[0,1,2].map(S=>+b.centre[y*3+S].toFixed(1)),un();return}let n=i*Wt.dpr,s=(innerHeight-t)*Wt.dpr,r=xt.find(y=>{let b=y.scissor??y.rect;return n>=b[0]&&n<b[0]+b[2]&&s>=b[1]&&s<b[1]+b[3]});if(!r)return;sa(0,!0),ra(0,r);let a=Wt.camera,o=new X;a.aspect=r.rect[2]/r.rect[3],a.updateProjectionMatrix(),a.updateMatrixWorld();let l=(n-r.rect[0])/r.rect[2]*2-1,c=(s-r.rect[1])/r.rect[3]*2-1,u=null,h=.004,d=r.run.x,p=r.run.q,[f,x,m,g]=ia(),v=L.cutaway;for(let y=0;y<r.s.Q;y++)if(r.s.kind[y]===0){if(v&&r.s.centre[y*3]*f+r.s.centre[y*3+1]*x+r.s.centre[y*3+2]*m>g)continue;o.set(0,0,0);for(let w=0;w<4;w++){let R=p[y*4+w]*3;o.x+=d[R]/4,o.y+=d[R+1]/4,o.z+=d[R+2]/4}let b=o.distanceTo(a.position);o.project(a);let S=(o.x-l)**2*a.aspect**2+(o.y-c)**2,_=S+b*1e-6;S<.004&&_<h&&(h=_,u=y)}if(u===null)return;gi(!1);let M=[0,1,2].map(y=>r.s.centre[u*3+y]);e.source=e.short==="Blast"?[M[0],M[1]*.3,M[2]*.3]:M,un()}var Th=[0,0];function sa(i,t=!1){t||kf(fe,L,i),!t&&i>0&&($e*=Math.exp(-i*1.6),$e<.005&&($e=0));let e=!t&&L.pace==="cinematic"&&!$s?$e*$e*7:0,n=performance.now()*.001;Th=[Math.sin(n*31)*e,Math.sin(n*37+1)*e]}function ra(i,t){let e=Uh()?xt[0]:t,n=e.drift(),s=fe.raw,r=fe,a=Wt.camera,o=r.idle*.021,l=1-.08*me(r.idle,0,16);e.frame(a,r.preset),e!==t&&t.frame(a,r.preset);let c=r.held?r.apart??1:r.apart=se(Math.max(...xt.map(x=>x.spread())),1,1.5),u=r.yaw+o,h=r.pitch,d=s?r.dist:r.dist*l*e.base.scale*c;if(a.position.set(Math.sin(u)*Math.cos(h),Math.sin(h),Math.cos(u)*Math.cos(h)),r.turnTime&&!s&&!r.manualFraming&&(!r.held||L.orbitAuto)){let x=zf(e.points,r.target.clone().add(e.base.shift),a.position,a.fov,e.rect[2]/e.rect[3]);r.turnScale=fi(r.turnFrom,Math.max(1,x/d),me(r.turnTime,0,.6))}a.position.multiplyScalar(s?d:d*r.turnScale).add(r.target);let p=r.target.clone(),f=s?n:[e.base.shift.x+n[0],e.base.shift.y+n[1],e.base.shift.z+n[2]];t.off=f;for(let x of[a.position,p])x.x+=f[0],x.y+=f[1],x.z+=f[2];p.x+=Th[0],p.y+=Th[1],a.lookAt(p)}var Al=0,Tl=0,Hs=0,El=0,bl=0,Eh=1,Ys=null,ie=null,dn=!1,Yr=1,Cl=!0,as=0,Ch=!1,xi=()=>xt.some(i=>i.run.bake&&i.run.ready<1),Q_=()=>$e>0&&L.pace==="cinematic"&&!$s,Jf=()=>L.playing||ie!==null||xi()||Q_()||Math.abs(Yr-ss)>=.001;function Pn(){Cl=!0,!Ch&&!as&&!Bi&&!document.hidden&&!Wt?.lost&&xt.length&&(as=requestAnimationFrame(Up))}function Kr(){as&&(cancelAnimationFrame(as),as=0),Al=0,Tl=0,Hs=0,q("fps").textContent="\u2013"}function Up(i){if(as=0,document.hidden||Wt.lost){Kr();return}let t=!Cl&&!Jf();if(t&&!L.orbitAuto){Kr();return}Cl=!1,Ch=!0;try{let e=Al?Math.min(.1,(i-Al)/1e3):.016;Al=i,Hs||(Hs=i),t?wh(e):Ih(e),xt.length===1&&!L.compare&&e<.1&&Lh(xt[0].tech,{fps:1/e}),Tl++,i-Hs>500&&(El=Tl*1e3/(i-Hs),Tl=0,Hs=i,Rl())}finally{Ch=!1}!document.hidden&&!Wt.lost&&(Cl||L.orbitAuto||Jf())?as||=requestAnimationFrame(Up):Kr()}function j_(){return xt.find(i=>i.tech==="live")??xt.find(i=>i.run.sim&&(i.run.ready??1)>=1)??null}function Bl(){let i=j_(),t=i?.run.sim?.events.find(n=>n.type==="tear");if(!t)return null;let e=ge[L.scene];return se(Math.ceil((t.time+1e-6)*1e3)/1e3,e.pace[0][0],e.end)}var Kf="",Ws=!1;function Rh(){let i=ge[L.scene],t=Bl(),e=q("firstTear"),n=q("tearMark"),s=t!==null&&!L.playing&&Math.abs((ie??L.t)-t)<.001,r=t!==null&&(!Ws||!e.hidden),a=an()/1200,o=t===null?"":`${t}|${a}|${s?1:0}|${r?1:0}|${xh.matches?1:0}|${L.scene}`;if(o===Kf)return;if(Kf=o,t===null){e.hidden=n.hidden=!0,e.removeAttribute("aria-current");return}let l=se((t-i.pace[0][0])/(i.end-i.pace[0][0]),0,1),c=(t*a).toFixed(1)+" s";if(n.style.setProperty("--at",l.toFixed(4)),n.hidden=!1,!r)return;e.hidden=!1,s?e.setAttribute("aria-current","time"):e.removeAttribute("aria-current"),e.setAttribute("aria-label",`Jump to first tear at ${c}`),e.title=`First tear at ${c} (T)`;let u=document.createElement("span");u.className="at",u.textContent=c,e.replaceChildren(document.createTextNode((xh.matches?"Tear":"First tear")+" "),u)}var $r=.1,Zr=.02,ei=1,Te="tears",Op=!0,Qf="",jf=i=>{let t=i*an()/1200;return(t>=1?t.toFixed(1):t>=.095?+t.toFixed(2):+t.toFixed(3))+" s"};function ty(){return Op?xt.some(i=>i.run.sim)?"tears":xt.some(i=>i.tech==="bent")?"strain":"spread":Te}function Bp(i,t=!0){["tears","strain","spread"].includes(i)&&(t&&(Op=!1),Te=i,document.querySelectorAll("#damageMetric button").forEach(e=>e.setAttribute("aria-checked",String(e.dataset.metric===Te))),Qr(ie??L.t,!0),Zs(),Dp())}function ph(i,t){if(i<=t)return t;let e=i*1.06,n=10**Math.floor(Math.log10(e)),s=e/n;for(let r of[1,1.5,2,2.5,3,4,5,6,8,10])if(s<=r)return r*n;return 10*n}var tp=i=>{let t=i*100;return t<.05?"0%":t<9.95?t.toFixed(1)+"%":Math.round(t)+"%"},mh=(i,t)=>t==="tears"?i>=1e3?(i/1e3).toFixed(i%1e3===0?0:1)+"k":String(Math.round(i)):t==="strain"?Math.round(i)+"%":(i>=10?i.toFixed(0):i.toFixed(1))+"\xD7",gh=(i,t)=>{let e=i*t,n=Math.abs(e);return(e<-.05?"\u2212":"")+(n>=10?Math.round(n):n<.05?"0":n.toFixed(1))+" s"};function Qr(i,t=!1){if(!xt.length)return;let e=ty();if(e!==Te&&(Te=e,document.querySelectorAll("#damageMetric button").forEach(W=>W.setAttribute("aria-checked",String(W.dataset.metric===Te)))),!q("damageDetails")?.open||rn.matches&&!document.body.classList.contains("open"))return;let n=ge[L.scene],s=n.pace[0][0],r=n.end,a=r-s||1,o=an()/1200,l=Bl(),c=xt.map(W=>{let J=ie!==null?W.run.t:i;return{v:W,vt:J,cur:W.run.damageAt(J),series:W.run.damageSeries()}}),u=`${L.scene}|${Te}|${o.toFixed(4)}|${i.toFixed(3)}|${l??""}|`+c.map(({v:W,vt:J,cur:ft,series:dt})=>{let lt=dt[dt.length-1];return`${W.tech}:${J.toFixed(3)}:${ft.tears}:${dt.length}:${lt?lt.t.toFixed(3):0}:${lt?lt.tears:0}`}).join("|");if(!t&&u===Qf)return;Qf=u,document.querySelectorAll("#damageStats thead th[data-col]").forEach(W=>W.classList.toggle("on",W.dataset.col===Te));let h=q("damageStats").tBodies[0];for(;h.rows.length>c.length;)h.deleteRow(h.rows.length-1);c.forEach(({v:W,cur:J},ft)=>{let dt=h.rows[ft];if(!dt){dt=h.insertRow();let ut=document.createElement("th");ut.scope="row";let vt=document.createElement("i");vt.className=ft?"sw b":"sw a",ut.append(vt,document.createTextNode("")),dt.append(ut,document.createElement("td"),document.createElement("td"),document.createElement("td"))}dt.cells[0].lastChild.nodeValue=mn[W.tech].short;let lt=!!W.run.sim;dt.cells[1].textContent=lt?J.tears.toLocaleString("en"):"\u2013",dt.cells[1].className=(Te==="tears"?"on ":"")+(lt?"":"na"),dt.cells[1].title=lt?"":"Pre-cut sections do not tear new plates",dt.cells[2].textContent=tp(J.strain),dt.cells[2].className=Te==="strain"?"on":"",dt.cells[3].textContent=J.spread.toFixed(2)+"\xD7",dt.cells[3].className=Te==="spread"?"on":""});let d=W=>Te==="tears"?W.tears:Te==="strain"?W.strain*100:W.spread,p=Te==="spread"?1:0,f=p,x=p;for(let{cur:W,series:J}of c){let ft=d(W);ft<f&&(f=ft),ft>x&&(x=ft);for(let dt=0;dt<J.length;dt++){let lt=d(J[dt]);lt<f&&(f=lt),lt>x&&(x=lt)}}let m=0,g=10;Te==="tears"?(m=0,g=ph(x,10)):Te==="strain"?(m=0,g=ph(x,20)):(m=f<.98?Math.max(0,Math.floor(f*5)/5):.8,g=Math.max(1.2,ph(x,1.5)));let v=34,M=216,y=7,b=77,S=70,_=W=>v+se((W-s)/a,0,1)*M,w=W=>b-se((W-m)/(g-m||1),0,1)*S,R=W=>W.toFixed(1),E=(W,J)=>W.toggleAttribute("hidden",!J);q("dmgYMax").textContent=mh(g,Te),q("dmgYMid").textContent=mh((m+g)/2,Te),q("dmgYMin").textContent=mh(m,Te),q("dmgX0").textContent=gh(s,o),q("dmgX1").textContent=gh((s+r)/2,o),q("dmgX2").textContent=gh(r,o);let C=q("dmgRef");if(Te==="spread"){let W=R(w(1));C.setAttribute("y1",W),C.setAttribute("y2",W),E(C,!0)}else E(C,!1);let P=q("dmgZero");if(s<0){let W=R(_(0));P.setAttribute("x1",W),P.setAttribute("x2",W),E(P,!0)}else E(P,!1);let D=q("dmgTear"),I=q("dmgTearTip");if(l!==null){let W=_(l),J=R(W);D.setAttribute("x1",J),D.setAttribute("x2",J),E(D,!0),I.setAttribute("points",`${R(W)},7 ${R(W+3)},10 ${R(W)},13 ${R(W-3)},10`),E(I,!0)}else E(D,!1),E(I,!1);let F=({v:W,vt:J,series:ft})=>{let dt=[[s,p]],lt=ft[ft.length-1],ut=ft.length>1?lt.t:Math.max(s,Math.min(0,J));if(s<0&&ut>=0?dt.push([0,p]):ut<0&&dt.push([ut,p]),ft.length>1){let Et=Math.max(1,Math.ceil(ft.length/96));for(let qt=0;qt<ft.length;qt+=Et){let It=ft[qt];qt===0&&It.t===0&&dt[dt.length-1][0]===0||dt.push([It.t,d(It)])}dt[dt.length-1][0]<lt.t&&dt.push([lt.t,d(lt)])}let vt="",ht=v,Ot=b;for(let Et=0;Et<dt.length;Et++)ht=_(dt[Et][0]),Ot=w(dt[Et][1]),vt+=(Et?"L":"M")+R(ht)+","+R(Ot);return{d:vt,lx:ht,ly:Ot,flat:Te==="tears"&&!W.run.sim}},z=F(c[0]),G=q("dmgLineA"),j=q("dmgAreaA"),Y=q("dmgDotA");G.setAttribute("d",z.d),G.classList.toggle("flat",z.flat),Te==="spread"||z.flat?E(j,!1):(j.setAttribute("d",`${z.d}L${R(z.lx)},${b}L${v},${b}Z`),E(j,!0)),Y.setAttribute("cx",R(_(c[0].vt))),Y.setAttribute("cy",R(w(d(c[0].cur))));let Q=q("dmgLineB"),U=q("dmgDotB");if(c.length>1){let W=F(c[1]);Q.setAttribute("d",W.d),Q.classList.toggle("flat",W.flat),E(Q,!0),U.setAttribute("cx",R(_(c[1].vt))),U.setAttribute("cy",R(w(d(c[1].cur)))),E(U,!0)}else E(Q,!1),E(U,!1);let B=_(i),et=R(B);q("dmgHead").setAttribute("x1",et),q("dmgHead").setAttribute("x2",et),q("dmgHeadTip").setAttribute("points",`${R(B-3)},3 ${R(B+3)},3 ${et},7`);let H=q("damageChart"),st=Math.round(se((i-s)/a,0,1)*1e3);H.setAttribute("aria-valuenow",String(st));let it=c.map(({v:W,cur:J})=>`${mn[W.tech].short} ${Te==="tears"?W.run.sim?J.tears+" tears":"no plate tears":Te==="strain"?tp(J.strain)+" peak strain":J.spread.toFixed(2)+"x spread"}`).join(", ");H.setAttribute("aria-valuetext",`${q("clock").textContent}, ${it}`)}function is(i,t=!1,e=!0){let n=ge[L.scene],s=n.pace[0][0],r=n.end,a=ie??L.t,o=se(Math.round((a+i)*1e3)/1e3,s,r),l=Math.abs(i*an()/1200);(t||l<.095)&&(ei=Math.max(ei,l<.0095?3:2)),L.playing=!1,dn=!1;for(let c of xt)c.joins=!1;(Math.abs(o-L.t)>1e-6||ie!==null)&&(ie=o,q("time").value=Math.round((o-s)/(r-s)*1e3)),De(),Xn(e)}function Ph(){let i=Bl();if(i===null)return;let t=ge[L.scene];ei=1,L.playing=!1,dn=!1,ie=i;for(let e of xt)e.joins=!1;q("time").value=Math.round((i-t.pace[0][0])/(t.end-t.pace[0][0])*1e3),q("note").hidden=!0,De(),Xn(!0)}function Ul(i){let t=ge[L.scene];ie===null&&(q("time").value=Math.round((i-t.pace[0][0])/(t.end-t.pace[0][0])*1e3));let e=i*an()/1200,n=Math.abs(e).toFixed(ei);q("clock").textContent=(e<0&&+n>0?"\u2212":"")+n+" s";let s=ie??i,r=!L.playing&&s<=t.pace[0][0]+1e-6,a=!L.playing&&s>=t.end-1e-6;r?q("stepBack").setAttribute("aria-disabled","true"):q("stepBack").removeAttribute("aria-disabled"),a?q("stepFwd").setAttribute("aria-disabled","true"):q("stepFwd").removeAttribute("aria-disabled"),Rh(),Hh(!1),Qr(s),Zs(),_p(),H_(),Dp()}function Ih(i){let t=ge[L.scene];for(let c of xt)if(c.run.bake&&c.run.ready<1){let u=c.run.bake(Bi?1e9:24);if(Dh(`Baking ${Math.round(c.run.ready*100)} %`),!u){if(dn)continue;Ul(L.t);return}q("note").hidden=!0}let e=L.playing?i*q_(L.t)*op():0,n=Math.min(t.end,L.t+e),s=Bi?1/0:14;if(ie!==null&&!dn&&(n=ie,s=48),dn){let c=performance.now(),u=()=>xt.filter(h=>h.joins&&h.run.t<ie&&(h.run.ready??1)>=1);n=ie,$e=0;for(let h of xt)h.seen<-8?(h.joins=!0,h.to(t.pace[0][0])):(h.run.t>ie||!h.joins&&h.run.t<ie)&&h.to(ie,48);for(let h=u();h.length&&(Bi||performance.now()-c<30);h=u())for(let d of h)d.to(Math.min(ie,d.run.t+Tp(d.run.t)/60));$e=0}else for(let c of xt){let u=c.to(n,s);u<n&&(n=u)}if(!dn&&xt.length>1&&xt[0].run.t!==xt[1].run.t)for(let c of xt)c.run.t>n&&c.to(n,s);let r=!1;if(ie!==null){let c=xt.every(h=>(h.run.ready??1)>=1),u=c&&xt.every(h=>h.run.t>=ie-1e-6);if(u){ie=null,dn=!1;for(let h of xt)h.joins=!1;r=!0}q("note").hidden=u,!u&&c&&(q("note").textContent=`Solving to ${(ie*an()/1200).toFixed(1)} s`)}L.t=n;let a=fe.target,o=bp();Wt.u.uStressView.value=L.stress?1:0,Wt.u.uPlateGrid.value=L.plates?1:0,wp(),Wt.u.uDetail.value=se(an()/1200,.35,5),Wt.u.uStreak.value=.05;let l=Math.max(0,...xt.filter(c=>!dn||c.run.t===n).map(c=>c.story.flash??0));Yr=L.stress?1.1:1.06/(1+l*.0035),i>0&&(ss+=(Yr-ss)*(1-Math.exp(-i*7)),Math.abs(Yr-ss)<.001&&(ss=Yr)),sa(i,!1);for(let c of xt){Wt.u.uTime.value=c.run.t,ra(n,c),Pp(c);let u=performance.now(),[,,h,d]=c.scissor??c.rect;h>0&&d>0&&(Wt.begin(c.tech),Wt.render(c,{focus:a.clone().add(new X(...c.off)),radius:o,exposure:ss}),Wt.end()),Lh(c.tech,{...c.tech==="live"&&c.run.replayed?{}:{solve:c.run.cost},skin:c.skinCost,draw:performance.now()-u})}if(Wt.poll((c,u)=>Lh(c,{gpu:u})),r&&(L.playing||($e=0),Rl()),L.playing&&ie===null&&!xi()&&n>=t.end-.001){if(L.loop&&!Bi&&!jr){Rl(),z_();return}L.playing=!1,Rl(),De(!1)}!L.playing&&ie===null&&(L.pace!=="cinematic"||$s)&&($e=0),Ul(n)}function Lh(i,t){if(L.t<.1||!L.playing||ie!==null)return;let e=qn[L.scene+i]??={};for(let n in t){let s=e[n]??=[];s.push(t[n]),s.length>240&&s.shift()}}var wl=i=>i?.length?[...i].sort((t,e)=>t-e)[i.length>>1]:null;function Rl(){q("fps").textContent=Math.round(El)+" fps";let i=wl(qn[L.scene+L.tech]?.gpu?.slice(-30));bl=L.quality==="auto"&&L.playing&&ie===null&&!document.hidden&&(El<42||i>17)&&El>4?bl+1:0;let t=qn[L.scene+L.tech],e=(wl(t?.solve?.slice(-60))??0)+(wl(t?.skin?.slice(-60))??0);L.quality==="auto"&&!Ys&&t?.solve?.length>60&&e>13&&_n!=="low"&&(Ys=_n==="high"?"medium":"low"),bl>4&&Eh>.62&&(Eh*=.86,bl=0,pi());let n=q("costs").tBodies[0],s=r=>r===null?"\u2013":r<.095?"<0.1":r<10?r.toFixed(1):Math.round(r);n.replaceChildren(...Object.entries(mn).map(([r,a])=>{let o=qn[L.scene+r]??{},l=document.createElement("tr");xt.some(u=>u.tech===r)&&(l.className="now");let c=document.createElement("th");c.scope="row",c.textContent=a.short,l.append(c);for(let u of["fps","solve","skin","gpu"]){let h=document.createElement("td");h.textContent=s(wl(o[u])),l.append(h)}return l})),Hh()}var ep;function Hh(i=!0){let t=xt[0]?.s,e=xt.find(s=>s.run.sim),n=e?e.run.tears??0:null;!i&&n===ep||(ep=n,t&&(q("fine").textContent=`Milliseconds, median. ${t.Q.toLocaleString("en")} plates, ${((xt[0].model.triangles||0)/1e3).toFixed(0)}k triangles`+(e?`, ${n.toLocaleString("en")} tear${n===1?"":"s"}`:"")+(xt.some(s=>s.tech==="baked")?`, ${(xt.find(s=>s.tech==="baked").run.bytes()/1e6).toFixed(1)} MB of keys`:"")+"."+(Wt.timer?"":" This browser hides GPU time.")))}function De(i=!0){let t=ge[L.scene],e=vh?"Tap":"Click",n=vh?"Double-tap":"Double-click",s=t.makeWell?"move the well":"move the strike point";q("line").textContent=t.line+` ${e} a plate to inspect it.`+(t.movable?` ${n} to ${s}.`:""),document.querySelectorAll("#scenes button").forEach(f=>f.setAttribute("aria-pressed",f.dataset.scene===L.scene)),document.querySelectorAll("#techniques button").forEach(f=>f.setAttribute("aria-checked",f.dataset.tech===L.tech)),document.querySelectorAll("#pace button").forEach(f=>f.setAttribute("aria-checked",f.dataset.pace===L.pace)),q("compare").checked=L.compare,q("other").value=L.other,q("quality").value=L.quality,q("stress").checked=L.stress,q("plates").checked=L.plates,q("cutaway").checked=L.cutaway,q("cutControls").hidden=!L.cutaway,q("loop").checked=L.loop,q("orbit").checked=L.orbitAuto,document.querySelectorAll("#cutAxis button").forEach(f=>f.setAttribute("aria-checked",String(f.dataset.axis===L.cutAxis))),q("cutDepth").value=L.cutDepth,q("cutDepthOut").textContent=L.cutDepth+" %",q("compareMode").hidden=q("swapCompare").hidden=!L.compare,document.querySelectorAll("#compareMode button").forEach(f=>f.setAttribute("aria-checked",String(f.dataset.mode==="curtain"===L.wipe)));for(let f of["size","strength","ductility","energy","speed"])q(f).value=L[f];let r=Nh(),a=an();q("sizeOut").textContent=a>=1e3?(a/1e3).toFixed(1)+" km":a+" m",q("strengthOut").textContent=r.strength.toFixed(2)+"\xD7",q("ductilityOut").textContent=Math.round(r.ductility*20)+" %",q("energyOut").textContent=r.energy.toFixed(2)+"\xD7",q("speedOut").textContent=op().toFixed(2)+"\xD7",q("split").hidden=!L.compare,q("nameA").textContent=mn[L.tech].name,q("nameB").textContent=mn[L.other].name,mp(),pp();let o=[L.tech,...L.compare?[L.other]:[]],l={strength:o.every(f=>f==="rigid"),ductility:o.every(f=>f==="rigid"||f==="bent")};for(let f in l)q(f).disabled=l[f],q(f).parentElement.classList.toggle("off",l[f]),l[f]&&(q(f+"Out").textContent="not used here");let c=B_(),u=l.strength&&l.ductility;q("materials").classList.toggle("off",u),document.querySelectorAll("#materials button").forEach(f=>{f.setAttribute("aria-pressed",String(f.dataset.material===c)),u?(f.setAttribute("aria-disabled","true"),f.title="Not used by rigid sections"):(f.removeAttribute("aria-disabled"),f.title=Jr[f.dataset.material].title)});let h=q("resetHull");cp()?h.removeAttribute("aria-disabled"):h.setAttribute("aria-disabled","true"),h.title=t.movable?"Reset hull sliders and strike point":"Reset hull sliders",q("legend").hidden=!L.stress,q("plateLegend").hidden=!L.plates,q("plateLegend").classList.toggle("strain",L.stress),q("play").classList.toggle("paused",!L.playing),q("play").setAttribute("aria-label",L.playing?"Pause":"Play");let d=jf($r),p=jf(Zr);q("stepBack").setAttribute("aria-label",`Step back ${d}`),q("stepBack").title=`Step back ${d} (\u2190, Shift+\u2190 for ${p})`,q("stepFwd").setAttribute("aria-label",`Step forward ${d}`),q("stepFwd").title=`Step forward ${d} (\u2192, Shift+\u2192 for ${p})`,Ul(L.t),Xn(),i&&Pn()}function ey(){let i=matchMedia("(max-width:1200px),(max-height:480px)");for(let[n,s]of Object.entries(ge)){let r=document.createElement("button");r.type="button",r.dataset.scene=n,r.title=s.name;let a=()=>r.textContent=i.matches?s.short:s.name;a(),i.addEventListener("change",a),r.onclick=()=>{L.scene=n,gi(!1),Dl(),un()},q("scenes").append(r)}for(let[n,s]of Object.entries(mn)){let r=document.createElement("button");r.type="button",r.dataset.tech=n,r.setAttribute("role","radio"),r.textContent=s.name;let a=document.createElement("small");a.textContent=s.line,r.append(a),r.onclick=()=>{L.compare&&n===L.other&&(L.other=L.tech),L.tech=n,un()},q("techniques").append(r),q("other").add(new Option(s.name,n))}for(let n of["techniques","pace","compareMode","damageMetric","cutAxis"])q(n).addEventListener("keydown",s=>{let r={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[s.key];if(!r)return;s.preventDefault();let a=[...q(n).querySelectorAll("button")],o=a[(a.indexOf(document.activeElement)+r+a.length)%a.length];o.focus(),o.click()});q("compare").onchange=n=>{L.compare=n.target.checked,L.other===L.tech&&(L.other=L.tech==="rigid"?"live":"rigid"),Hf()},q("other").onchange=n=>{L.other=n.target.value,L.other===L.tech&&(L.tech=Object.keys(mn).find(s=>s!==L.other)),L.compare=!0,Hf()},q("swapCompare").onclick=xp,document.querySelectorAll("#compareMode button").forEach(n=>n.onclick=()=>gp(n.dataset.mode)),document.querySelectorAll("#damageMetric button").forEach(n=>n.onclick=()=>Bp(n.dataset.metric,!0)),q("damageDetails").addEventListener("toggle",()=>{q("damageDetails").open&&Qr(ie??L.t,!0),rn.matches&&document.body.classList.contains("open")&&pi()});{let n=q("damageChart"),s=null,r=!1,a=[0,0],o=(l,c=!1)=>{let u=n.getBoundingClientRect();if(u.width<=0)return;let h=(l-u.left)/u.width*256,d=se((h-34)/216,0,1),p=ge[L.scene],f=p.pace[0][0];ei=1,L.playing=!1,dn=!1;for(let x of xt)x.joins=!1;ie=f+d*(p.end-f),q("time").value=Math.round(d*1e3),De(),c&&Xn(!0)};n.addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"){if(l.button!==0)return;n.setPointerCapture(l.pointerId),s=l.pointerId,r=!0,Ws=!0,o(l.clientX,!1)}else s=l.pointerId,r=!1,a=[l.clientX,l.clientY]}),n.addEventListener("pointermove",l=>{if(l.pointerId===s){if(!r){let c=l.clientX-a[0],u=l.clientY-a[1];if(Math.abs(u)>8&&Math.abs(u)>=Math.abs(c)){s=null;return}if(Math.abs(c)>8&&Math.abs(c)>Math.abs(u)){r=!0,Ws=!0;try{n.setPointerCapture(l.pointerId)}catch{}o(l.clientX,!1)}return}o(l.clientX,!1)}}),n.addEventListener("pointerup",l=>{if(l.pointerId!==s)return;let c=r;s=null,r=!1,c?(e(),Xn(!0)):Math.hypot(l.clientX-a[0],l.clientY-a[1])<=10&&o(l.clientX,!0)}),n.addEventListener("pointercancel",l=>{if(l.pointerId!==s)return;let c=r;s=null,r=!1,c&&(e(),Xn(!0))}),n.addEventListener("keydown",l=>{if(l.ctrlKey||l.metaKey||l.altKey)return;let c=ge[L.scene],u=c.pace[0][0];if(l.key==="ArrowLeft"||l.key==="ArrowRight"||l.key==="ArrowUp"||l.key==="ArrowDown"){let h=l.key==="ArrowRight"||l.key==="ArrowUp"?1:-1;l.preventDefault(),is(h*(l.shiftKey?Zr:$r),l.shiftKey,!l.repeat)}else l.key==="PageDown"||l.key==="PageUp"?(l.preventDefault(),is(l.key==="PageUp"?1:-1,!1,!l.repeat)):(l.key==="Home"||l.key==="End")&&(l.preventDefault(),is((l.key==="Home"?u:c.end)-(ie??L.t),!1,!0))})}{let n=q("curtain"),s=null,r=[0,0],a=0,o=!1,l=0,c=h=>{let d=q("split").getBoundingClientRect();if(!(d.width<=0)){if(h<=d.left+2){Oi(0);return}if(h>=d.right-2){Oi(100);return}Oi((h-a-d.left)/d.width*100)}};n.addEventListener("pointerdown",h=>{if(h.button!==0&&h.pointerType==="mouse")return;h.stopPropagation(),h.pointerType!=="mouse"&&h.preventDefault(),n.setPointerCapture(h.pointerId);let d=n.getBoundingClientRect();s=h.pointerId,r=[h.clientX,h.clientY],a=h.clientX-(d.left+d.width/2),o=!1,n.classList.add("dragging")}),n.addEventListener("pointermove",h=>{h.pointerId===s&&(!o&&Math.hypot(h.clientX-r[0],h.clientY-r[1])<=3||(o=!0,c(h.clientX)))});let u=h=>{if(h.pointerId===s&&(s=null,n.classList.remove("dragging"),h.type==="pointerup"&&!o&&h.pointerType!=="mouse")){let d=performance.now();d-l<360?(l=0,Oi(50)):l=d}};n.addEventListener("pointerup",u),n.addEventListener("pointercancel",u),n.addEventListener("dblclick",h=>{h.stopPropagation(),Oi(50)}),n.addEventListener("contextmenu",h=>h.preventDefault()),n.addEventListener("wheel",Rp,{passive:!1}),n.addEventListener("keydown",h=>{if(h.ctrlKey||h.metaKey||h.altKey)return;let d=h.shiftKey?1:5,p={ArrowLeft:L.cut-d,ArrowDown:L.cut-d,ArrowRight:L.cut+d,ArrowUp:L.cut+d,PageDown:L.cut-10,PageUp:L.cut+10,Home:0,End:100}[h.key];p!==void 0&&(h.preventDefault(),Oi(p))})}for(let n of["size","speed"])q(n).oninput=s=>{L[n]=+s.target.value,n==="speed"&&Math.abs(L.speed-60)<3&&(L.speed=60),De()};for(let n of["strength","ductility","energy"])q(n).oninput=s=>{L[n]=+s.target.value,De(),V_()};q("stress").onchange=n=>{L.stress=n.target.checked,De()},q("plates").onchange=n=>{L.plates=n.target.checked,De()},q("cutaway").onchange=n=>{L.cutaway=n.target.checked,De()},q("loop").onchange=n=>fp(n.target.checked),q("orbit").onchange=n=>rs(n.target.checked),document.querySelectorAll("#cutAxis button").forEach(n=>n.onclick=()=>{L.cutAxis!==n.dataset.axis&&(L.cutAxis=n.dataset.axis,De())}),q("cutDepth").oninput=n=>{L.cutDepth=+n.target.value,De()},q("quality").onchange=n=>{L.quality=n.target.value,gi(!1),kp();for(let s in qn)delete qn[s];un()},document.querySelectorAll("#pace button").forEach(n=>n.onclick=()=>{L.pace=n.dataset.pace,De()});let t=()=>{if(!L.playing&&L.t>=ge[L.scene].end-.01){un();return}L.playing=!L.playing,L.playing&&(ei=1),ie!==null&&!dn&&(ie=null,q("note").hidden=!0),De()};q("play").onclick=t,q("again").onclick=()=>un(),q("stepBack").onclick=n=>{n.currentTarget.getAttribute("aria-disabled")!=="true"&&is(-(n.shiftKey?Zr:$r),n.shiftKey,!0)},q("stepFwd").onclick=n=>{n.currentTarget.getAttribute("aria-disabled")!=="true"&&is(n.shiftKey?Zr:$r,n.shiftKey,!0)},q("share").textContent=bh(),np.addEventListener("change",()=>{q("share").classList.contains("copied")||(q("share").textContent=bh())}),q("share").onclick=k_,q("firstTear").onclick=Ph,xh.addEventListener("change",Rh);let e=()=>{Ws&&(Ws=!1,Rh())};q("time").addEventListener("pointerdown",()=>{Ws=!0}),q("time").addEventListener("change",e),q("time").addEventListener("blur",e),addEventListener("pointerup",e),addEventListener("pointercancel",e),q("time").oninput=n=>{let s=ge[L.scene];ei=1,L.playing=!1,dn=!1,ie=s.pace[0][0]+n.target.value/1e3*(s.end-s.pace[0][0]),De()},q("more").onclick=()=>{document.body.classList.contains("open")?Xs(!0):(document.body.classList.add("open"),q("more").setAttribute("aria-expanded","true"),pi(),Qr(ie??L.t,!0))},q("closePanel").onclick=()=>Xs(!0),q("closeInspect").onclick=Zf,rn.addEventListener("change",()=>{rn.matches||(Xs(),Qr(ie??L.t,!0))}),q("measure").onclick=ny,q("exportCsv").onclick=Sp,q("inspectPeak").onclick=()=>{q("inspectPeak").getAttribute("aria-disabled")!=="true"&&Vh()},q("insNext").onclick=Fp,q("resetHull").onclick=up,q("home").onclick=Dl,q("savePng").onclick=Ap,document.querySelectorAll("#materials button").forEach(n=>n.onclick=()=>{n.getAttribute("aria-disabled")!=="true"&&hp(n.dataset.material)}),document.querySelectorAll("#angles button").forEach(n=>n.onclick=()=>kh(n.dataset.angle)),addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;if(n.key==="Escape"&&!n.defaultPrevented&&rn.matches&&!document.body.classList.contains("plain")&&document.body.classList.contains("open")){n.preventDefault(),Xs(!0);return}if(n.key==="Escape"&&!n.defaultPrevented&&!document.body.classList.contains("plain")&&ye){n.preventDefault(),Zf();return}if((n.key==="ArrowLeft"||n.key==="ArrowRight")&&!n.defaultPrevented&&(n.target.id==="time"||!n.target.matches("input,select,textarea")&&!n.target.isContentEditable&&!n.target.closest('[role="radiogroup"],[role="slider"]'))){n.preventDefault(),is((n.key==="ArrowRight"?1:-1)*(n.shiftKey?Zr:$r),n.shiftKey,!n.repeat);return}let s=n.key.toLowerCase(),r=n.target.matches("input,select,textarea")||n.target.isContentEditable;if(s==="o"&&!n.repeat&&(!r||n.target.matches("input[type=checkbox]"))&&rs(!L.orbitAuto),!r){if(n.key===" "){if(n.target.matches("button"))return;n.preventDefault(),t()}s==="r"&&un(),s==="t"&&Ph(),s==="h"&&(document.body.classList.toggle("plain"),pi())}}),addEventListener("resize",pi),document.addEventListener("visibilitychange",()=>{document.hidden?Kr():Pn()}),ip.addEventListener("change",n=>{$s=n.matches,$s&&rs(!1),Pn()}),fn.addEventListener("webglcontextlost",n=>{n.preventDefault(),Wt.lost=!0,Kr(),_p(),Dh("The graphics card dropped the page. Reload to continue.")})}async function ny(){let i={...L};q("measure").disabled=!0,jr=!0;for(let t in qn)t.startsWith(L.scene)&&delete qn[t];for(let t of Object.keys(mn))q("measure").textContent=`Measuring ${mn[t].name.toLowerCase()}`,Object.assign(L,{tech:t,compare:!1,pace:"real",speed:60}),un(),L.t=0,await new Promise(e=>{let n=performance.now(),s=()=>{L.t>4||performance.now()-n>25e3?e():setTimeout(s,100)};s()});jr=!1,Object.assign(L,{tech:i.tech,compare:i.compare,pace:i.pace,speed:i.speed}),q("measure").disabled=!1,q("measure").textContent="Measure all four",un()}function kp(){if(Ys=null,L.quality!=="auto"){_n=L.quality;return}let i=U_();_n=vh||rn.matches||i>5?"low":i>1.9?"medium":"high"}try{kp(),Wt=new ul(fn,{low:_n==="low"}),ey(),Dl(),un(Gf,Gf!==null&&qs&&/^-?\d+\.\d{2}$/.test(qs.trim())?2:1),window.lab={state:L,stage:Wt,costs:qn,scenarios:ge,get views(){return xt},get goal(){return ie},firstTear:Bl,jumpFirstTear:Ph,step:is,restart:un,resetHull:up,material:hp,controls:Dl,angle:kh,cut:Oi,compareMode:gp,swapCompare:xp,damageMetric:Bp,damageCsv:Mp,exportCsv:Sp,loop:fp,inspect:(i,t)=>i===void 0?ye&&Fl()?Wr(Fl(),ye.plate,an()):null:$_(i,t),inspectAt:Ah,inspectPeak:Vh,nextPeak:Fp,cutaway(i,t,e){typeof i=="boolean"&&(L.cutaway=i),(t==="side"||t==="slice")&&(L.cutAxis=t),typeof e=="number"&&Number.isFinite(e)&&(L.cutDepth=Math.round(se(e,0,100))),De()},link:Ll,savePng:Ap,get orbit(){return fe},tier:()=>_n,seek(i,t=1/30){for(;L.t<i-1e-6;){L.t=Math.min(i,L.t+t);for(let e of xt)e.run.bake&&e.run.bake(1e9),e.to(L.t)}L.playing=!1,Ih(0),De()},draw:Ih,sync:De,rebuild:Fh},Pn()}catch(i){console.error(i),Dh("This page needs WebGL 2 with float textures.")}
