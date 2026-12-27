/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bu=0,fc=1,wu=2;var vr=1,Au=2,Es=3,Kn=0,ln=1,cn=2,$i=0,Cs=1,_r=2,pc=3,mc=4,Zi=5;var Ji=100,Tu=101,Eu=102,Cu=103,Ru=104,ao=200,Vn=201,Pu=202,Iu=203,gc=204,Rs=205,Lu=206,Du=207,Nu=208,Fu=209,Uu=210,Ou=211,Bu=212,ku=213,zu=214,Ea=0,Ca=1,Ra=2,ys=3,Pa=4,Ia=5,La=6,Da=7,xc=0,Vu=1,Gu=2,Nn=0,vc=1,_c=2,yc=3,Mc=4,Sc=5,bc=6,wc=7;var Ac=300,Ki=301,Ps=302,oo=303,lo=304,Ms=1e3,$n=1001,Na=1002,Xe=1003,Hu=1004;var yr=1005;var ze=1006,co=1007;var Gn=1008;var bn=1009,Tc=1010,Ec=1011,Is=1012,ho=1013,xn=1014,wn=1015,An=1016,uo=1017,fo=1018,Qi=1020,Cc=35902,Rc=35899,Pc=1021,Ic=1022,Tn=1023,hi=1026,di=1027,Lc=1028,po=1029,Di=1030,mo=1031;var go=1033,Mr=33776,Sr=33777,br=33778,wr=33779,xo=35840,vo=35841,_o=35842,yo=35843,Mo=36196,So=37492,bo=37496,wo=37488,Ao=37489,Ar=37490,To=37491,Eo=37808,Co=37809,Ro=37810,Po=37811,Io=37812,Lo=37813,Do=37814,No=37815,Fo=37816,Uo=37817,Oo=37818,Bo=37819,ko=37820,zo=37821,Vo=36492,Go=36494,Ho=36495,Wo=36283,qo=36284,Tr=36285,Xo=36286;var js=2300,Fa=2301,Aa=2302,rc=2303,ac=2400,oc=2401,lc=2402;var Wu=3200;var Dc=0,qu=1,fi="",Mn="srgb",qi="srgb-linear",tr="linear",ve="srgb";var Ta=7680;var Xu=519,Yu=512,$u=513,Zu=514,Er=515,Ju=516,Ku=517,Nc=518,Fc=519,Qu=35044,Uc=35048;var Qn="300 es",In=2e3,er=2001;function Ep(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=nr("canvas");return i.style.display="block",i}var Jh={},Ss=null;function Oc(...i){let t="THREE."+i.shift();Ss?Ss("log",t,...i):console.log(t,...i)}function td(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=td(i);let t="THREE."+i.shift();if(Ss)Ss("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=td(i);let t="THREE."+i.shift();if(Ss)Ss("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qs(...i){let t=i.join(" ");t in Jh||(Jh[t]=!0,Xt(...i))}function ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nd={[Ea]:Ea,[Ra]:La,[Pa]:Pa,[ys]:Ia,[Ca]:Ca,[La]:Ra,[Da]:Da,[Ia]:ys},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,Ua=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Rp(i,t){return(i%t+t)%t}function Bl(i,t,e){return(1-e)*i+e*t}function id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,t){if(t.constructor===Float32Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ip(i,t){if(t.constructor===Float32Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ee=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],f=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==p||u!==f){let m=l*h+c*p+u*f+d*v;m<0&&(h=-h,p=-p,f=-f,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+h*o,c=c*g+p*o,u=u*g+f*o,d=d*g+v*o}else{l=l*g+h*o,c=c*g+p*o,u=u*g+f*o,d=d*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+u*d+l*p-c*h,t[e+1]=l*f+u*h+c*d-o*p,t[e+2]=c*f+u*p+o*h-l*d,t[e+3]=u*f-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d-h*p*f;break;case"YXZ":this._x=h*u*d+c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d+h*p*f;break;case"ZXY":this._x=h*u*d-c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d-h*p*f;break;case"ZYX":this._x=h*u*d-c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d+h*p*f;break;case"YZX":this._x=h*u*d+c*p*f,this._y=c*p*d+h*u*f,this._z=c*u*f-h*p*d,this._w=c*u*d-h*p*f;break;case"XZY":this._x=h*u*d-c*p*f,this._y=c*p*d-h*u*f,this._z=c*u*f+h*p*d,this._w=c*u*d+h*p*f;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new X,Kh=new en,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],f=n[8],v=s[0],m=s[3],g=s[6],_=s[1],M=s[4],y=s[7],S=s[2],b=s[5],x=s[8];return r[0]=a*v+o*_+l*S,r[3]=a*m+o*M+l*b,r[6]=a*g+o*y+l*x,r[1]=c*v+u*_+d*S,r[4]=c*m+u*M+d*b,r[7]=c*g+u*y+d*x,r[2]=h*v+p*_+f*S,r[5]=h*m+p*M+f*b,r[8]=h*g+p*y+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,f=e*d+n*h+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=d*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new Zt,Qh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let i={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qi]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var ce=Lp();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=nr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vl(s[a].image)):r.push(Vl(s[a]))}else r=Vl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Np=0,Gl=new X,on=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=ze,a=Gn,o=Tn,l=bn,c=i.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Cr(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ac;on.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,S=(g+1)/2,b=(u+h)/4,x=(d+v)/4,w=(f+m)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=x/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-f)*(m-f)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ir=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,d,h,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,p,f,v,m)}set(t,e,n,s,r,a,o,l,c,u,d,h,p,f,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*d,f=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*d,f=c*u,v=c*d;e[0]=h+v*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-f,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*d,f=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*d,f=o*u,v=o*d;e[0]=l*u,e[4]=f*c-p,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=f*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+f,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=p*d-f,e[2]=f*d-p,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Up)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),_i.crossVectors(n,_n),_i.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),_i.crossVectors(n,_n)),_i.normalize(),ea.crossVectors(_n,_i),s[0]=_i.x,s[4]=ea.x,s[8]=_n.x,s[1]=_i.y,s[5]=ea.y,s[9]=_n.y,s[2]=_i.z,s[6]=ea.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],f=n[2],v=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],S=n[15],b=s[0],x=s[4],w=s[8],C=s[12],E=s[1],I=s[5],R=s[9],N=s[13],P=s[2],B=s[6],V=s[10],G=s[14],j=s[3],q=s[7],K=s[11],F=s[15];return r[0]=a*b+o*E+l*P+c*j,r[4]=a*x+o*I+l*B+c*q,r[8]=a*w+o*R+l*V+c*K,r[12]=a*C+o*N+l*G+c*F,r[1]=u*b+d*E+h*P+p*j,r[5]=u*x+d*I+h*B+p*q,r[9]=u*w+d*R+h*V+p*K,r[13]=u*C+d*N+h*G+p*F,r[2]=f*b+v*E+m*P+g*j,r[6]=f*x+v*I+m*B+g*q,r[10]=f*w+v*R+m*V+g*K,r[14]=f*C+v*N+m*G+g*F,r[3]=_*b+M*E+y*P+S*j,r[7]=_*x+M*I+y*B+S*q,r[11]=_*w+M*R+y*V+S*K,r[15]=_*C+M*N+y*G+S*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],f=t[3],v=t[7],m=t[11],g=t[15],_=l*p-c*h,M=o*p-c*d,y=o*h-l*d,S=a*p-c*u,b=a*h-l*u,x=a*d-o*u;return e*(v*_-m*M+g*y)-n*(f*_-m*S+g*b)+s*(f*M-v*S+g*x)-r*(f*y-v*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],f=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,M=e*l-s*a,y=e*c-r*a,S=n*l-s*o,b=n*c-r*o,x=s*c-r*l,w=u*v-d*f,C=u*m-h*f,E=u*g-p*f,I=d*m-h*v,R=d*g-p*v,N=h*g-p*m,P=_*N-M*R+y*I+S*E-b*C+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*N-l*R+c*I)*B,t[1]=(s*R-n*N-r*I)*B,t[2]=(v*x-m*b+g*S)*B,t[3]=(h*b-d*x-p*S)*B,t[4]=(l*E-a*N-c*C)*B,t[5]=(e*N-s*E+r*C)*B,t[6]=(m*y-f*x-g*M)*B,t[7]=(u*x-h*y+p*M)*B,t[8]=(a*R-o*E+c*w)*B,t[9]=(n*E-e*R-r*w)*B,t[10]=(f*b-v*y+g*_)*B,t[11]=(d*y-u*b-p*_)*B,t[12]=(o*C-a*I-l*w)*B,t[13]=(e*I-n*C+s*w)*B,t[14]=(v*M-f*S-m*_)*B,t[15]=(u*S-d*M+h*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,f=r*d,v=a*u,m=a*d,g=o*d,_=l*c,M=l*u,y=l*d,S=n.x,b=n.y,x=n.z;return s[0]=(1-(v+g))*S,s[1]=(p+y)*S,s[2]=(f-M)*S,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(h+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(f+M)*x,s[9]=(m-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,u=1/o,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),f,v;if(l)f=r/(a-r),v=a*r/(a-r);else if(o===In)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===er)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),f,v;if(l)f=1/(a-r),v=a/(a-r);else if(o===In)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===er)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},os=new X,Un=new Se,Fp=new X(0,0,0),Up=new X(1,1,1),_i=new X,ea=new X,_n=new X,tu=new Se,eu=new en,wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,nu=new X,ls=new en,si=new Se,na=new X,Ys=new X,Bp=new X,kp=new en,iu=new X(1,0,0),su=new X(0,1,0),ru=new X(0,0,1),au={type:"added"},zp={type:"removed"},cs={type:"childadded",child:null},Hl={type:"childremoved",child:null},mn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new wi,n=new en,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Zt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Ys,na,this.up):si.lookAt(na,Ys,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(si),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),cs.child=t,this.dispatchEvent(cs),cs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new X(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&h>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Rp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wl(a,r,t+1/3),this.g=Wl(a,r,t),this.b=Wl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ce.workingToColorSpace(tn.copy(this),t),Math.round(he(tn.r*255,0,255))*65536+Math.round(he(tn.g*255,0,255))*256+Math.round(he(tn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Mn){ce.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(ia);let n=Bl(yi.h,ia.h,e),s=Bl(yi.s,ia.s,e),r=Bl(yi.l,ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ue;ue.NAMES=sd;var gn=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new X,ri=new X,ql=new X,ai=new X,hs=new X,us=new X,ou=new X,Xl=new X,Yl=new X,$l=new X,Zl=new ye,Jl=new ye,Kl=new ye,Yn=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ri.subVectors(n,e),ql.subVectors(t,e);let a=On.dot(On),o=On.dot(ri),l=On.dot(ql),c=ri.dot(ri),u=ri.dot(ql),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,f=(a*u-o*l)*h;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zl.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ri.subVectors(t,e),On.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),On.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hs.subVectors(s,n),us.subVectors(r,n),Xl.subVectors(t,n);let l=hs.dot(Xl),c=us.dot(Xl);if(l<=0&&c<=0)return e.copy(n);Yl.subVectors(t,s);let u=hs.dot(Yl),d=us.dot(Yl);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(hs,a);$l.subVectors(t,r);let p=hs.dot($l),f=us.dot($l);if(f>=0&&p<=f)return e.copy(r);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(us,o);let m=u*f-p*d;if(m<=0&&d-u>=0&&p-f>=0)return ou.subVectors(r,s),o=(d-u)/(d-u+(p-f)),e.copy(s).addScaledVector(ou,o);let g=1/(m+v+h);return a=v*g,o=h*g,e.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),ra.subVectors(this.max,$s),ds.subVectors(t.a,$s),fs.subVectors(t.b,$s),ps.subVectors(t.c,$s),Mi.subVectors(fs,ds),Si.subVectors(ps,fs),zi.subVectors(ds,ps);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-zi.z,zi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,zi.z,0,-zi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-zi.y,zi.x,0];return!Ql(e,ds,fs,ps,ra)||(e=[1,0,0,0,1,0,0,0,1],!Ql(e,ds,fs,ps,ra))?!1:(aa.crossVectors(Mi,Si),e=[aa.x,aa.y,aa.z],Ql(e,ds,fs,ps,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new X,new X,new X,new X,new X,new X,new X,new X],Bn=new X,sa=new Ai,ds=new X,fs=new X,ps=new X,Mi=new X,Si=new X,zi=new X,$s=new X,ra=new X,aa=new X,Vi=new X;function Ql(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Oe=new X,oa=new ee,Gp=0,Ce=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qu,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ip(t,this.array)}};var sr=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=new Ai,Zs=new X,jl=new X,Ln=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(jl)),this.expandByPoint(Zs.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wp=0,Pn=new Se,tc=new mn,ms=new X,yn=new Ai,Js=new Ai,qe=new X,De=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ep(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(yn.min,Js.min),yn.expandByPoint(qe),qe.addVectors(yn.max,Js.max),yn.expandByPoint(qe)):(yn.expandByPoint(Js.min),yn.expandByPoint(Js.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qe.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),qe.add(ms)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new X,l[C]=new X;let u=new X,d=new X,h=new X,p=new ee,f=new ee,v=new ee,m=new X,g=new X;function _(C,E,I){c[C]=c[E]=c[I]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,I),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),d.sub(u),h.sub(u),f.sub(p),v.sub(p);let R=1/(f.x*v.y-v.x*f.y);isFinite(R)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-v.x).multiplyScalar(R),o[C].add(m),o[E].add(m),o[I].add(m),l[C].add(g),l[E].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,E=M.length;C<E;++C){let I=M[C],R=I.start,N=I.count;for(let P=R,B=R+N;P<B;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new X,S=new X,b=new X,x=new X;function w(C){b.fromBufferAttribute(s,C),x.copy(b);let E=o[C];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),S.crossVectors(x,E);let R=S.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,E=n.count;C<E;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,d=new X;if(t)for(let h=0,p=t.count;h<p;h+=3){let f=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let g=0;g<u;g++)h[f++]=c[p++]}return new Ce(h,u,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=new X,qp=new X,Xp=new Zt,kn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ec.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xp.getNormalMatrix(t),s=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yp=0,ui=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Cs,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=Rs,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new X,nc=new X,la=new X,ca=new X,Xi=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(la),o=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),u=Math.abs(1-a*a),d,h,p,f;if(u>0)if(d=a*l-o,h=a*o-l,f=r*u,d>=0)if(h>=-f)if(h<=f){let v=1/u;d*=v,h*=v,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-f?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=f?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nc).addScaledVector(la,h),p}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,p=t.z-a.z,f=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(u),x,w,C,E,I,R,N,P,B,V,G,j;if(y>=S&&y>=b?(C=l,R=d,B=f,j=g,l>=0?(x=c,w=u,E=h,I=p,N=v,P=m,V=_,G=M):(x=u,w=c,E=p,I=h,N=m,P=v,V=M,G=_)):S>=b?(C=c,R=h,B=v,j=_,c>=0?(x=u,w=l,E=p,I=d,N=m,P=f,V=M,G=g):(x=l,w=u,E=d,I=p,N=f,P=m,V=g,G=M)):(C=u,R=p,B=m,j=M,u>=0?(x=l,w=c,E=d,I=h,N=f,P=v,V=g,G=_):(x=c,w=l,E=h,I=d,N=v,P=f,V=_,G=g)),C===0)return null;let q=x/C,K=w/C,F=1/C,O=E-q*R,tt=I-K*R,W=N-q*B,rt=P-K*B,it=V-q*j,H=G-K*j,Q=it*rt-H*W,dt=O*H-tt*it,ut=W*tt-rt*O;if(s){if(Q<0||dt<0||ut<0)return null}else if((Q<0||dt<0||ut<0)&&(Q>0||dt>0||ut>0))return null;let lt=Q+dt+ut;if(lt===0)return null;let ft=F*(Q*R+dt*B+ut*j);return(lt>0?ft<0:ft>0)?null:this.at(ft/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},za=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new Se,Gi=new Xi,ha=new Ln,cu=new X,ua=new X,da=new X,fa=new X,ic=new X,pa=new X,hu=new X,ma=new X,Ye=class extends mn{constructor(t=new De,e=new za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(ic.fromBufferAttribute(d,t),a?pa.addScaledVector(ic,u):pa.addScaledVector(ic.sub(e),u))}e.add(pa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(ha.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(ha,cu)===null||Gi.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=h.length;f<v;f++){let m=h[f],g=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,S=M;y<S;y+=3){let b=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);s=ga(this,g,t,n,c,u,d,b,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=ga(this,a,t,n,c,u,d,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=h.length;f<v;f++){let m=h[f],g=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,S=M;y<S;y+=3){let b=y,x=y+1,w=y+2;s=ga(this,g,t,n,c,u,d,b,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let _=m,M=m+1,y=m+2;s=ga(this,a,t,n,c,u,d,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $p(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Kn,o),l===null)return null;ma.copy(o),ma.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ma);return c<e.near||c>e.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ua),i.getVertexPosition(l,da),i.getVertexPosition(c,fa);let u=$p(i,t,e,n,ua,da,fa,hu);if(u){let d=new X;Yn.getBarycoord(hu,ua,da,fa,d),s&&(u.uv=Yn.getInterpolatedAttribute(s,o,l,c,d,new ee)),r&&(u.uv1=Yn.getInterpolatedAttribute(r,o,l,c,d,new ee)),a&&(u.normal=Yn.getInterpolatedAttribute(a,o,l,c,d,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new X,materialIndex:0};Yn.getNormal(ua,da,fa,h.normal),u.face=h,u.barycoord=d}return u}var Ti=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Xe,u=Xe,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Hi=new Ln,Zp=new ee(.5,.5),xa=new X,Yi=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],f=r[8],v=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,g-f,S-_).normalize(),s[1].setComponents(c+a,p+u,g+f,S+_).normalize(),s[2].setComponents(c+o,p+d,g+v,S+M).normalize(),s[3].setComponents(c-o,p-d,g-v,S-M).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,p-h,g-m,S-y).normalize();else if(s[4].setComponents(c-l,p-h,g-m,S-y).normalize(),e===In)s[5].setComponents(c+l,p+h,g+m,S+y).normalize();else if(e===er)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Zp.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new Se,Va=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ga=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ha=new X,Wa=new X,du=new Se,Ks=new Xi,va=new Ln,sc=new X,fu=new X,qa=class extends mn{constructor(t=new De,e=new Ga){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ha.fromBufferAttribute(e,s-1),Wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ha.distanceTo(Wa);t.setAttribute("lineDistance",new Re(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;du.copy(s).invert(),Ks.copy(t.ray).applyMatrix4(du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let v=p,m=f-1;v<m;v+=c){let g=u.getX(v),_=u.getX(v+1),M=_a(this,t,Ks,l,g,_,v);M&&e.push(M)}if(this.isLineLoop){let v=u.getX(f-1),m=u.getX(p),g=_a(this,t,Ks,l,v,m,f-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let v=p,m=f-1;v<m;v+=c){let g=_a(this,t,Ks,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=_a(this,t,Ks,l,f-1,p,f-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _a(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ha.fromBufferAttribute(o,s),Wa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ha,Wa,sc,fu)>n)return;sc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sc);if(!(c<t.near||c>t.far))return{distance:c,point:fu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var or=class extends qa{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Xa=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new Se,cc=new Xi,ya=new Ln,Ma=new X,lr=class extends mn{constructor(t=new De,e=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;pu.copy(s).invert(),cc.copy(t.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=h,v=p;f<v;f++){let m=c.getX(f);Ma.fromBufferAttribute(d,m),mu(Ma,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=h,v=p;f<v;f++)Ma.fromBufferAttribute(d,f),mu(Ma,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(i,t,e,n,s,r,a){let o=cc.distanceSqToPoint(i);if(o<e){let l=new X;cc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var cr=class extends on{constructor(t=[],e=Ki,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hr=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends on{constructor(t,e,n=xn,s,r,a,o=Xe,l=Xe,c,u=hi,d=1){if(u!==hi&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends Dn{constructor(t,e=xn,n=Ki,s,r,a=Xe,o=Xe,l,c=hi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ei=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(d,2));function f(v,m,g,_,M,y,S,b,x,w,C){let E=y/x,I=S/w,R=y/2,N=S/2,P=b/2,B=x+1,V=w+1,G=0,j=0,q=new X;for(let K=0;K<V;K++){let F=K*I-N;for(let O=0;O<B;O++){let tt=O*E-R;q[v]=tt*_,q[m]=F*M,q[g]=P,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=b>0?1:-1,u.push(q.x,q.y,q.z),d.push(O/x),d.push(1-K/w),G+=1}}for(let K=0;K<w;K++)for(let F=0;F<x;F++){let O=h+F+B*K,tt=h+F+B*(K+1),W=h+(F+1)+B*(K+1),rt=h+(F+1)+B*K;l.push(O,tt,rt),l.push(tt,W,rt),j+=6}o.addGroup(p,j,C),p+=j,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ci=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,p=[],f=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*h-a;for(let M=0;M<c;M++){let y=M*d-r;f.push(y,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,y=_+c*(g+1),S=_+1+c*(g+1),b=_+1+c*g;p.push(M,y,b),p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fr=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new X,h=new X,p=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let C=w/e,E=s+C*r;d.x=-b*Math.cos(E),d.y=S,d.z=b*Math.sin(E),f.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(C+x,1-M),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=u[g][_+1],y=u[g][_],S=u[g+1][_],b=u[g+1][_+1];(g!==0||a>0)&&p.push(M,y,b),(g!==n-1||l<Math.PI)&&p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=ji(i[e]);for(let s in n)t[s]=n[s]}return t}function gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var rd={clone:ji,merge:nn},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zn=class extends Jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ya=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:r=t,o=2*e-n;break;case lc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:a=t,l=2*n-e;break;case lc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),v=f*f,m=v*f,g=-h*m+2*h*v-h*f,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*f+1,M=(-1-p)*m+(1.5+p)*v+.5*f,y=p*m-p*v;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+_*a[c+S]+M*a[l+S]+y*a[d+S];return r}},Ja=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Ka=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends Ri{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let f=(n-e)/(s-e),v=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*f;return r}let h=o*2,p=t-1;for(let f=0;f!==o;++f){let v=a[c+f],m=a[l+f],g=p*h+f*2,_=d[g],M=d[g+1],y=t*h+f*2,S=u[y],b=u[y+1],x=tm(n,e,_,S,s);r[f]=ad(x,v,M,b,m)}return r}};function ad(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ad(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Sa(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break;case rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Sa(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Sa(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let f=0;f!==n;++f){let v=e[d+f];if(v!==e[h+f]||v!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Fa;var Pi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=js;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="color";var to=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="number";var eo=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=js;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new io,so=class{constructor(t){this.manager=t!==void 0?t:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=new X,wa=new en,Xn=new X,mr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ba,wa,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ba,wa,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new X,_u=new ee,yu=new ee,an=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,_u,yu),e.subVectors(yu,_u)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Li=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gr=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xs=-90,vs=1,Ts=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(xs,vs,t,e);s.layers=this.layers,this.add(s);let r=new an(xs,vs,t,e);r.layers=this.layers,this.add(r);let a=new an(xs,vs,t,e);a.layers=this.layers,this.add(a);let o=new an(xs,vs,t,e);o.layers=this.layers,this.add(o);let l=new an(xs,vs,t,e);l.layers=this.layers,this.add(l);let c=new an(xs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},ro=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zc="\\[\\]\\.:\\/",em=new RegExp("["+zc+"]","g"),Vc="[^"+zc+"]",nm="[^"+zc.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Vc),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),om=new RegExp("^"+im+sm+rm+am+"$"),lm=["material","materials","bones","map"],hc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=hc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var Mu=new Se,xr=class{constructor(t,e,n=0,s=1/0){this.ray=new Xi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(t,e=!0,n=[]){return uc(t,this,n,e),n.sort(Su),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uc(t[s],this,n,e);return n.sort(Su),n}};function Su(i,t){return i.distance-t.distance}function uc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)uc(r[a],t,e,!0)}}var dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Gc(i,t,e,n){let s=cm(n);switch(e){case Pc:return i*t;case Lc:return i*t/s.components*s.byteLength;case po:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case mo:return i*t*2/s.components*s.byteLength;case Ic:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case go:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case yo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case _o:return Math.max(i,8)*Math.max(t,8)/2;case Mo:case So:case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case Ar:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Go:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tr:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(i){switch(i){case bn:case Tc:return{byteLength:1,components:1};case Is:case Ec:case An:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case xn:case ho:case wn:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function um(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,f)=>p.start-f.start);let h=0;for(let p=1;p<d.length;p++){let f=d[h],v=d[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,f=d.length;p<f;p++){let v=d[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,cg=`uniform sampler2D dfgLUT;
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
}`,hg=`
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform float backgroundBlurriness;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,B0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:vm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:Sm,beginnormal_vertex:bm,bsdfs:wm,iridescence_fragment:Am,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Pm,color_fragment:Im,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Nm,common:Fm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:km,emissivemap_pars_fragment:zm,colorspace_fragment:Vm,colorspace_pars_fragment:Gm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:qm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:ig,envmap_vertex:Ym,fog_vertex:$m,fog_pars_vertex:Zm,fog_fragment:Jm,fog_pars_fragment:Km,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:jm,lights_lambert_fragment:tg,lights_lambert_pars_fragment:eg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:og,lights_physical_fragment:lg,lights_physical_pars_fragment:cg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:dg,lightprobes_pars_fragment:fg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:vg,map_pars_fragment:_g,map_particle_fragment:yg,map_particle_pars_fragment:Mg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:bg,morphinstance_vertex:wg,morphcolor_vertex:Ag,morphnormal_vertex:Tg,morphtarget_pars_vertex:Eg,morphtarget_vertex:Cg,normal_fragment_begin:Rg,normal_fragment_maps:Pg,normal_pars_fragment:Ig,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Bg,opaque_fragment:kg,packing:zg,premultiplied_alpha_fragment:Vg,project_vertex:Gg,dithering_fragment:Hg,dithering_pars_fragment:Wg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:$g,shadowmap_vertex:Zg,shadowmask_pars_fragment:Jg,skinbase_vertex:Kg,skinning_pars_vertex:Qg,skinning_vertex:jg,skinnormal_vertex:t0,specularmap_fragment:e0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:s0,transmission_fragment:r0,transmission_pars_fragment:a0,uv_pars_fragment:o0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:x0,depth_frag:v0,distance_vert:_0,distance_frag:y0,equirect_vert:M0,equirect_frag:S0,linedashed_vert:b0,linedashed_frag:w0,meshbasic_vert:A0,meshbasic_frag:T0,meshlambert_vert:E0,meshlambert_frag:C0,meshmatcap_vert:R0,meshmatcap_frag:P0,meshnormal_vert:I0,meshnormal_frag:L0,meshphong_vert:D0,meshphong_frag:N0,meshphysical_vert:F0,meshphysical_frag:U0,meshtoon_vert:O0,meshtoon_frag:B0,points_vert:k0,points_frag:z0,shadow_vert:V0,shadow_frag:G0,sprite_vert:H0,sprite_frag:W0},Rt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ti={basic:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:nn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:nn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:nn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:nn([Rt.points,Rt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:nn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:nn([Rt.common,Rt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:nn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:nn([Rt.sprite,Rt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:nn([Rt.common,Rt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:nn([Rt.lights,Rt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ti.physical={uniforms:nn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Yo={r:0,b:0,g:0},q0=new Se,Pd=new Zt;Pd.set(-1,0,0,0,1,0,0,0,1);function X0(i,t,e,n,s,r){let a=new ue(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function p(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=t.get(M,y)}return M}function f(_){let M=!1,y=p(_);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){let y=p(M);y&&y.isCubeTexture?(c===void 0&&(c=new Ye(new Ei(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:ji(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pd),c.material.toneMapped=ce.getTransfer(y.colorSpace)!==ve,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ye(new Ci(2,2),new Jn({name:"BackgroundMaterial",uniforms:ji(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ce.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(Yo,kc(i)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:f,addToRenderList:v,dispose:g}}function Y0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(I,R,N,P,B){let V=!1,G=d(I,P,N,R);r!==G&&(r=G,c(r.object)),V=p(I,P,N,B),V&&f(I,P,N,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(I,R,N,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function d(I,R,N,P){let B=P.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let G=I.isInstancedMesh===!0?I.id:0,j=V[G];j===void 0&&(j={},V[G]=j);let q=j[N.id];q===void 0&&(q={},j[N.id]=q);let K=q[B];return K===void 0&&(K=h(l()),q[B]=K),K}function h(I){let R=[],N=[],P=[];for(let B=0;B<e;B++)R[B]=0,N[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,R,N,P){let B=r.attributes,V=R.attributes,G=0,j=N.getAttributes();for(let q in j)if(j[q].location>=0){let F=B[q],O=V[q];if(O===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),F===void 0||F.attribute!==O||O&&F.data!==O.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function f(I,R,N,P){let B={},V=R.attributes,G=0,j=N.getAttributes();for(let q in j)if(j[q].location>=0){let F=V[q];F===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(F=I.instanceColor));let O={};O.attribute=F,F&&F.data&&(O.data=F.data),B[q]=O,G++}r.attributes=B,r.attributesNum=G,r.index=P}function v(){let I=r.newAttributes;for(let R=0,N=I.length;R<N;R++)I[R]=0}function m(I){g(I,0)}function g(I,R){let N=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;N[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),B[I]!==R&&(i.vertexAttribDivisor(I,R),B[I]=R)}function _(){let I=r.newAttributes,R=r.enabledAttributes;for(let N=0,P=R.length;N<P;N++)R[N]!==I[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function M(I,R,N,P,B,V,G){G===!0?i.vertexAttribIPointer(I,R,N,B,V):i.vertexAttribPointer(I,R,N,P,B,V)}function y(I,R,N,P){v();let B=P.attributes,V=N.getAttributes(),G=R.defaultAttributeValues;for(let j in V){let q=V[j];if(q.location>=0){let K=B[j];if(K===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let F=K.normalized,O=K.itemSize,tt=t.get(K);if(tt===void 0)continue;let W=tt.buffer,rt=tt.type,it=tt.bytesPerElement,H=rt===i.INT||rt===i.UNSIGNED_INT||K.gpuType===ho;if(K.isInterleavedBufferAttribute){let Q=K.data,dt=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,ut=K.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let lt=0;lt<q.locationSize;lt++)g(q.location+lt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let lt=0;lt<q.locationSize;lt++)m(q.location+lt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let lt=0;lt<q.locationSize;lt++)M(q.location+lt,O/q.locationSize,rt,F,dt*it,(ut+O/q.locationSize*lt)*it,H)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)g(q.location+Q,K.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Q=0;Q<q.locationSize;Q++)M(q.location+Q,O/q.locationSize,rt,F,O*it,O/q.locationSize*Q*it,H)}}else if(G!==void 0){let F=G[j];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(q.location,F);break;case 3:i.vertexAttrib3fv(q.location,F);break;case 4:i.vertexAttrib4fv(q.location,F);break;default:i.vertexAttrib1fv(q.location,F)}}}}_()}function S(){C();for(let I in n){let R=n[I];for(let N in R){let P=R[N];for(let B in P){let V=P[B];for(let G in V)u(V[G].object),delete V[G];delete P[B]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let R=n[I.id];for(let N in R){let P=R[N];for(let B in P){let V=P[B];for(let G in V)u(V[G].object),delete V[G];delete P[B]}}delete n[I.id]}function x(I){for(let R in n){let N=n[R];for(let P in N){let B=N[P];if(B[I.id]===void 0)continue;let V=B[I.id];for(let G in V)u(V[G].object),delete V[G];delete B[I.id]}}}function w(I){for(let R in n){let N=n[R],P=I.isInstancedMesh===!0?I.id:0,B=N[P];if(B!==void 0){for(let V in B){let G=B[V];for(let j in G)u(G[j].object),delete G[j];delete B[V]}delete N[P],Object.keys(N).length===0&&delete n[R]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function $0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Tn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bn&&x!==wn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function J0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let f=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||f===null||f.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=u(f,h,M,p);for(let S=0;S!==M;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,f){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=p+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=p;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Ir=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:$i});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),o=e.minFilter;return e.minFilter===Gn&&(e.minFilter=ze),new Ts(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ld=256,K0=3,Q0=20,Id=256,Ld=16,j0=3,tx=new X,ex=new ue,Zo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new Ye(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=tx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ex));let m=new Ts(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=f,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ld,id(t))}_fromTexture(t,e){t.mapping===Ki||t.mapping===Ps?this._setSize(t.image.length===0?ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=cd(t,!1,!1),n=Math.log2(t)-K0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ki||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nx(),this._integrationMaterial=ix());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ld);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-j0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Id*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function cd(i,t,e){return new Ir(i,{minFilter:Gn,generateMipmaps:t,type:An,colorSpace:qi,depthBuffer:e})}function Lr(i,t,e){return new Jn({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:ln,blending:$i,depthTest:!1,depthWrite:!1})}function nx(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Id}u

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
	`)}function ix(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ld}},`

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
	`)}function sx(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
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
	`)}function hd(){return Lr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ud(){return Lr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===oo||p===lo)if(t.has(h)){let f=t.get(h).texture;return o(f,h.mapping)}else{let f=h.image;if(f&&f.height>0){let v=new Ir(f.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,f=p===oo||p===lo,v=p===Ki||p===Ps;if(f||v){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Zo(i)),m=f?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return f&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Zo(i)),m=f?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===oo?h.mapping=Ki:p===lo&&(h.mapping=Ps),h}function l(h){let p=0,f=6;for(let v=0;v<f;v++)h[v]!==void 0&&p++;return p===f}function c(h){let p=h.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("WebGLRenderer: "+n+" extension not supported."),s}}}function ox(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(f){let v=f.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?rr:sr,y=new M(Math.ceil(_/3)*6,1),S=y.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,C=0;w<_;w+=3){let E=x[w+0],I=x[w+1],R=x[w+2];S[C++]=E,S[C++]=I,S[C++]=I,S[C++]=R,S[C++]=R,S[C++]=E}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let C=x+0,E=x+1,I=x+2;S[w++]=C,S[w++]=E,S[w++]=E,S[w++]=I,S[w++]=I,S[w++]=C}}y.version=g;let b=r.get(f);b&&t.remove(b),r.set(f,y)}function h(f){let v=r.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in s){let v=s[f].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function lx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*a,p),e.update(h,n,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let v=0;for(let m=0;m<p;m++)v+=h[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hx(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*d),x=new ir(b,y,S,d);x.type=wn,x.needsUpdate=!0;let w=M*4;for(let E=0;E<d;E++){let I=m[E],R=g[E],N=_[E],P=y*S*4*E;for(let B=0;B<I.count;B++){let V=B*w;p===!0&&(s.fromBufferAttribute(I,B),b[P+V+0]=s.x,b[P+V+1]=s.y,b[P+V+2]=s.z,b[P+V+3]=0),f===!0&&(s.fromBufferAttribute(R,B),b[P+V+4]=s.x,b[P+V+5]=s.y,b[P+V+6]=s.z,b[P+V+7]=0),v===!0&&(s.fromBufferAttribute(N,B),b[P+V+8]=s.x,b[P+V+9]=s.y,b[P+V+10]=s.z,b[P+V+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new ee(y,S)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ux(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var dx={[vc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function fx(i,t,e,n,s,r){let a=new Be(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new De;u.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Re([0,2,0,0,2,0],2));let d=new zn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,d),p=new Li(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,_=null,M=[],y=!1;this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let x=0;x<M.length;x++){let w=M[x];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let b=a.width,x=a.height;M.length>0&&o===null&&(o=new Be(b,x,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new Be(b,x,{type:An,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Dn(b,x),r===!0&&(c.format=di,c.type=Qi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<M.length;C++){let E=M[C];E.setSize&&E.setSize(b,x),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===Nn&&M.length===0)return!1;if(_=b,b!==null){let x=b.width,w=b.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Nn,!0},this.hasRenderPass=function(){return y},this.end=function(S,b){S.toneMapping=g,m=!0;let x=a,w=o;for(let C=0;C<M.length;C++){let E=M[C];E.enabled!==!1&&(E.render(S,w,x,b),E.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(f!==S.outputColorSpace||v!==S.toneMapping){f=S.outputColorSpace,v=S.toneMapping,d.defines={},ce.getTransfer(f)===ve&&(d.defines.SRGB_TRANSFER="");let C=dx[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(h,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Dd=new on,Nd=new Dn(1,1),Fd=new ur(1),Ud=new ir,Od=new ka,Bd=new cr,dd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=fd[t];e===void 0&&(e=new Int32Array(t),fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),Ge(e,n)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),Ge(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),Ge(e,n)}}function Mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function Qo(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qo(Nd):r=Dd,e.setTexture2D(t||r,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Od,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qo(Fd):r=Bd,e.setTextureCube(t||r,s)}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ud,s)}function Dx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return bx;case 35669:case 35673:return wx;case 5125:return Ax;case 36294:return Tx;case 36295:return Ex;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}function Nx(i,t){i.uniform1fv(this.addr,t)}function Fx(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function Ux(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Ox(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Bx(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kx(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zx(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vx(i,t){i.uniform1iv(this.addr,t)}function Gx(i,t){i.uniform2iv(this.addr,t)}function Hx(i,t){i.uniform3iv(this.addr,t)}function Wx(i,t){i.uniform4iv(this.addr,t)}function qx(i,t){i.uniform1uiv(this.addr,t)}function Xx(i,t){i.uniform2uiv(this.addr,t)}function Yx(i,t){i.uniform3uiv(this.addr,t)}function $x(i,t){i.uniform4uiv(this.addr,t)}function Zx(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qo(Nd):a=Dd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Od,r[a])}function Kx(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qo(Fd):a=Bd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Qx(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ud,r[a])}function jx(i){switch(i){case 5126:return Nx;case 35664:return Fx;case 35665:return Ux;case 35666:return Ox;case 35674:return Bx;case 35675:return kx;case 35676:return zx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Hx;case 35669:case 35673:return Wx;case 5125:return qx;case 36294:return Xx;case 36295:return Yx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Qx}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dx(e.type)}},Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function xd(i,t){i.seq.push(t),i.map[t.id]=t}function tv(i,t,e){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xd(e,c===void 0?new qc(o,i,t):new Xc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Yc(o),xd(e,d)),e=d}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);tv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function vd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ev=37297,nv=0;function iv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _d=new Zt;function sv(i){ce._getMatrix(_d,ce.workingColorSpace,i);let t=`mat3( ${_d.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case tr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(t),o)}else return r}function rv(i,t){let e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var av={[vc]:"Linear",[_c]:"Reinhard",[yc]:"Cineon",[Mc]:"ACESFilmic",[bc]:"AgX",[wc]:"Neutral",[Sc]:"Custom"};function ov(i,t){let e=av[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new X;function lv(){ce.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function hv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pr(i){return i!==""}function Md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(dv,fv)}function fv(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $c(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(i){return i.replace(pv,mv)}function mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var gv={[vr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function xv(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vv={[Ps]:"ENVMAP_MODE_REFRACTION"};function _v(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Vu]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function Mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yv[i.combine]||"ENVMAP_BLENDING_NONE"}function Sv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_v(e),d=Mv(e),h=cv(e),p=hv(r),f=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),m.length>0&&(m+=`
`)):(v=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),m=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Nn?ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=$c(a),a=Md(a,e),a=Sd(a,e),o=$c(o),o=Md(o,e),o=Sd(o,e),a=bd(a),o=bd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Qn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,M=g+m+o,y=vd(s,s.VERTEX_SHADER,_),S=vd(s,s.FRAGMENT_SHADER,M);s.attachShader(f,y),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function b(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(f)||"",R=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(S)||"",P=I.trim(),B=R.trim(),V=N.trim(),G=!0,j=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,y,S);else{let q=yd(s,y,"vertex"),K=yd(s,S,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+q+`
`+K)}else P!==""?Xt("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(j=!1);j&&(E.diagnostics={runnable:G,programLog:P,vertexShader:{log:B,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(y),s.deleteShader(S),x=new Ls(s,f),w=uv(s,f)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,ev)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=S,this}var bv=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jc(t),e.set(t,n)),n}},Jc=class{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}};function wv(i){return i===Di||i===Ar||i===Tr}function Av(i,t,e,n,s,r){let a=new ws,o=new Zc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,w,C,E,I,R){let N=E.fog,P=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||B,V),j=h[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,F=K!==void 0?K.length:0,O=0;P.morphAttributes.position!==void 0&&(O=1),P.morphAttributes.normal!==void 0&&(O=2),P.morphAttributes.color!==void 0&&(O=3);let tt,W,rt,it;if(j){let Ct=ti[j];tt=Ct.vertexShader,W=Ct.fragmentShader}else{tt=x.vertexShader,W=x.fragmentShader;let Ct=o.getVertexShaderStage(x),_e=o.getFragmentShaderStage(x);o.update(x,Ct,_e),rt=Ct.id,it=_e.id}let H=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),dt=I.isInstancedMesh===!0,ut=I.isBatchedMesh===!0,lt=!!x.map,ft=!!x.matcap,wt=!!G,ct=wt&&G.isPMREMTexture===!0,Lt=!!x.aoMap,Bt=!!x.lightMap,se=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,Ht=!!x.displacementMap,Nt=!!x.emissiveMap,qt=!!x.metalnessMap,me=!!x.roughnessMap,Qt=x.anisotropy>0,k=x.clearcoat>0,re=x.diffuseRoughness>0,It=x.dispersion>0,kt=x.retroreflectivity>0,gt=x.iridescence>0,jt=x.sheen>0,Dt=x.transmission>0,Vt=Qt&&!!x.anisotropyMap,D=k&&!!x.clearcoatMap,A=k&&!!x.clearcoatNormalMap,$=k&&!!x.clearcoatRoughnessMap,pt=re&&!!x.diffuseRoughnessMap,ht=gt&&!!x.iridescenceMap,yt=gt&&!!x.iridescenceThicknessMap,Tt=jt&&!!x.sheenColorMap,st=jt&&!!x.sheenRoughnessMap,at=!!x.specularMap,St=!!x.specularColorMap,U=!!x.specularIntensityMap,ot=Dt&&!!x.transmissionMap,nt=Dt&&!!x.thicknessMap,bt=!!x.gradientMap,xt=!!x.alphaMap,Mt=x.alphaTest>0,Gt=!!x.alphaHash,te=!!x.extensions,mt=Nn;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Wt=ct?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Kt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:W,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:ut,batchingColor:ut&&I._colorsTexture!==null,instancing:dt,instancingColor:dt&&I.instanceColor!==null,instancingMorph:dt&&I.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:lt,matcap:ft,envMap:wt,envMapMode:wt&&G.mapping,envMapPMREM:ct,envMapMaxLod:ct?Wt.length-1:null,envMapSize:ct?Wt[0].width:null,aoMap:Lt,lightMap:Bt,bumpMap:se,normalMap:_t,displacementMap:Ht,emissiveMap:Nt,normalMapObjectSpace:_t&&x.normalMapType===qu,normalMapTangentSpace:_t&&x.normalMapType===Dc,packedNormalMap:_t&&x.normalMapType===Dc&&wv(x.normalMap.format),metalnessMap:qt,roughnessMap:me,anisotropy:Qt,anisotropyMap:Vt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:re,diffuseRoughnessMap:pt,dispersion:It,retroreflection:kt,iridescence:gt,iridescenceMap:ht,iridescenceThicknessMap:yt,sheen:jt,sheenColorMap:Tt,sheenRoughnessMap:st,specularMap:at,specularColorMap:St,specularIntensityMap:U,transmission:Dt,transmissionMap:ot,thicknessMap:nt,gradientMap:bt,opaque:x.transparent===!1&&x.blending===Cs&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:Mt,alphaHash:Gt,combine:x.combine,mapUv:lt&&p(x.map.channel),aoMapUv:Lt&&p(x.aoMap.channel),lightMapUv:Bt&&p(x.lightMap.channel),bumpMapUv:se&&p(x.bumpMap.channel),normalMapUv:_t&&p(x.normalMap.channel),displacementMapUv:Ht&&p(x.displacementMap.channel),emissiveMapUv:Nt&&p(x.emissiveMap.channel),metalnessMapUv:qt&&p(x.metalnessMap.channel),roughnessMapUv:me&&p(x.roughnessMap.channel),anisotropyMapUv:Vt&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(x.sheenRoughnessMap.channel),specularMapUv:at&&p(x.specularMap.channel),specularColorMapUv:St&&p(x.specularColorMap.channel),specularIntensityMapUv:U&&p(x.specularIntensityMap.channel),transmissionMapUv:ot&&p(x.transmissionMap.channel),thicknessMapUv:nt&&p(x.thicknessMap.channel),alphaMapUv:xt&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_t||Qt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(lt||xt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Q,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:O,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:R.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:lt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===ve,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=h[x.type],C;if(w){let E=ti[w];C=rd.clone(E.uniforms)}else C=x.uniforms;return C}function M(x,w){let C=u.get(w);return C!==void 0?++C.usedTimes:(C=new Sv(i,w,x,s),c.push(C),u.set(w,C)),C}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function b(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function Tv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ev(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ad(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,f,v,m,g){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:p,material:f,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[t]=_):(_.id=h.id,_.object=h,_.geometry=p,_.material=f,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=m,_.group=g),t++,_}function l(h,p,f,v,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(h,p,f,v,m,g);f.transmission>0?n.push(M):f.transparent===!0?s.push(M):e.push(M)}function c(h,p,f,v,m,g){let _=o(h,p,f,v,m,g);f.transmission>0?n.unshift(_):f.transparent===!0?s.unshift(_):e.unshift(_)}function u(h,p){e.length>1&&e.sort(h||Ev),n.length>1&&n.sort(p||Ad),s.length>1&&s.sort(p||Ad)}function d(){for(let h=t,p=i.length;h<p;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Cv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Td,i.set(n,[a])):s>=r.length?(a=new Td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ue};break;case"SpotLight":e={position:new X,direction:new X,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Iv=0;function Lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dv(i){let t=new Rv,e=Pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Se,a=new Se;function o(c){let u=0,d=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let p=0,f=0,v=0,m=0,g=0,_=0,M=0,y=0,S=0,b=0,x=0,w=0,C=0,E=0;c.sort(Lv);for(let R=0,N=c.length;R<N;R++){let P=c[R],B=P.color,V=P.intensity,G=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Di?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*V,d+=B.g*V,h+=B.b*V;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],V);E++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,F=e.get(P);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[f]=F,n.sunShadowMap[f]=j;let O=K.getViewportCount();for(let tt=0;tt<O;tt++)n.sunShadowMatrix[v+tt]=K.getMatrix(tt),n.sunShadowCascade[v+tt]=K._cascadeData[tt];v+=O,f++}n.sun[p]=q,p++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,F=e.get(P);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=P.shadow.matrix,S++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(B).multiplyScalar(V),q.distance=G,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;let K=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,K.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,P.castShadow){let F=e.get(P);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=j,x++}_++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(B).multiplyScalar(V),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=q,M++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let K=P.shadow,F=e.get(P);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,F.shadowCameraNear=K.camera.near,F.shadowCameraFar=K.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(V),q.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[y]=q,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==f||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==w||I.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,I.sunLength=p,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=f,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=w,I.numLightProbes=E,n.version=Iv++)}function l(c,u){let d=0,h=0,p=0,f=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),h++}else if(y.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ed(i){let t=new Dv(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Nv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ed(i),t.set(s,[o])):r>=a.length?(o=new Ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`,Ov=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Bv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Cd=new Se,Rr=new X,Wc=new X;function kv(i,t,e){let n=new Yi,s=new ee,r=new ee,a=new ye,o=new Ya,l=new $a,c={},u=e.maxTextureSize,d={[Kn]:ln,[ln]:Kn,[cn]:cn},h=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Fv,fragmentShader:Uv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let f=new De;f.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ye(f,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let g=this.type;this.render=function(b,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Au&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending($i),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=b.length;P<B;P++){let V=b[P],G=V.shadow;if(G===void 0){Xt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Es){if(V.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Be(s.x,s.y,{format:Di,type:An,minFilter:ze,magFilter:ze,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new Dn(s.x,s.y,wn),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=hi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xe,G.map.depthTexture.magFilter=Xe}else V.isPointLight?(G.map=new Ir(s.x),G.map.depthTexture=new ur(s.x,xn)):(G.map=new Be(s.x,s.y),G.map.depthTexture=new Dn(s.x,s.y,xn)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=hi,this.type===vr?(G.map.depthTexture.compareFunction=q?Nc:Er,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xe,G.map.depthTexture.magFilter=Xe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,w);let F=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let O=0;O<K;O++){let tt=G.getCamera(O);if(V.isPointLight){let W=G.camera,rt=G.matrix,it=V.distance||W.far;it!==W.far&&(W.far=it,W.updateProjectionMatrix()),Rr.setFromMatrixPosition(V.matrixWorld),W.position.copy(Rr),Wc.copy(W.position),Wc.add(Ov[O]),W.up.copy(Bv[O]),W.lookAt(Wc),W.updateMatrixWorld(),rt.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Cd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Cd,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,O),i.clear();else{O===0&&(i.setRenderTarget(G.map),i.clear());let W=G.getViewport(O);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),R.viewport(a)}n=G.getFrustum(O),y(x,w,tt,V,F,this.type)}G.isPointLightShadow!==!0&&this.type===Es&&_(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,I)};function _(b,x){let w=t.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Be(s.x,s.y,{format:Di,type:An}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,w,h,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,w,p,v,null)}function M(b,x,w,C){let E=null,I=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=E.uuid,N=x.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let B=P[N];B===void 0&&(B=E.clone(),P[N]=B,x.addEventListener("dispose",S)),E=B}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Es?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=w}return E}function y(b,x,w,C,E,I){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Es)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let P=t.update(b),B=b.material;if(Array.isArray(B)){let V=P.groups;for(let G=0,j=V.length;G<j;G++){let q=V[G],K=B[q.materialIndex];if(K&&K.visible){let F=M(b,K,C,I);b.onBeforeShadow(i,b,x,w,P,F,q),i.renderBufferDirect(w,null,P,F,b,q),b.onAfterShadow(i,b,x,w,P,F,q)}}}else if(B.visible){let V=M(b,B,C,I);b.onBeforeShadow(i,b,x,w,P,V,null),i.renderBufferDirect(w,null,P,V,b,null),b.onAfterShadow(i,b,x,w,P,V,null)}}let N=b.children;for(let P=0,B=N.length;P<B;P++)y(N[P],x,w,C,E,I)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],E=b.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function zv(i,t){function e(){let U=!1,ot=new ye,nt=null,bt=new ye(0,0,0,0);return{setMask:function(xt){nt!==xt&&!U&&(i.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){U=xt},setClear:function(xt,Mt,Gt,te,mt){mt===!0&&(xt*=te,Mt*=te,Gt*=te),ot.set(xt,Mt,Gt,te),bt.equals(ot)===!1&&(i.clearColor(xt,Mt,Gt,te),bt.copy(ot))},reset:function(){U=!1,nt=null,bt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,nt=null,bt=null,xt=null;return{setReversed:function(Mt){if(ot!==Mt){let Gt=t.get("EXT_clip_control");Mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),ot=Mt;let te=xt;xt=null,this.setClear(te)}},getReversed:function(){return ot},setTest:function(Mt){Mt?Q(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!U&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if(ot&&(Mt=nd[Mt]),bt!==Mt){switch(Mt){case Ea:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){xt!==Mt&&(xt=Mt,ot&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){U=!1,nt=null,bt=null,xt=null,ot=!1}}}function s(){let U=!1,ot=null,nt=null,bt=null,xt=null,Mt=null,Gt=null,te=null,mt=null;return{setTest:function(Wt){U||(Wt?Q(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Wt){ot!==Wt&&!U&&(i.stencilMask(Wt),ot=Wt)},setFunc:function(Wt,Kt,Ct){(nt!==Wt||bt!==Kt||xt!==Ct)&&(i.stencilFunc(Wt,Kt,Ct),nt=Wt,bt=Kt,xt=Ct)},setOp:function(Wt,Kt,Ct){(Mt!==Wt||Gt!==Kt||te!==Ct)&&(i.stencilOp(Wt,Kt,Ct),Mt=Wt,Gt=Kt,te=Ct)},setLocked:function(Wt){U=Wt},setClear:function(Wt){mt!==Wt&&(i.clearStencil(Wt),mt=Wt)},reset:function(){U=!1,ot=null,nt=null,bt=null,xt=null,Mt=null,Gt=null,te=null,mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},p=new WeakMap,f=[],v=null,m=!1,g=null,_=null,M=null,y=null,S=null,b=null,x=null,w=new ue(0,0,0),C=0,E=!1,I=null,R=null,N=null,P=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=j>=2);let K=null,F={},O=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),W=new ye().fromArray(O),rt=new ye().fromArray(tt);function it(U,ot,nt,bt){let xt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(U,Mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<nt;Gt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ot+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Mt}let H={};H[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(ys),se(!1),_t(fc),Q(i.CULL_FACE),Lt($i);function Q(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function dt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ut(U,ot){return h[U]!==ot?(i.bindFramebuffer(U,ot),h[U]=ot,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function lt(U,ot){let nt=f,bt=!1;if(U){nt=p.get(ot),nt===void 0&&(nt=[],p.set(ot,nt));let xt=U.textures;if(nt.length!==xt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Gt=xt.length;Mt<Gt;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=xt.length,bt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(nt)}function ft(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let wt={[Ji]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};wt[Cu]=i.MIN,wt[Ru]=i.MAX;let ct={[ao]:i.ZERO,[Vn]:i.ONE,[Pu]:i.SRC_COLOR,[gc]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Lu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[Rs]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[Ou]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(U,ot,nt,bt,xt,Mt,Gt,te,mt,Wt){if(U===$i){m===!0&&(dt(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),U!==Zi){if(U!==g||Wt!==E){if((_!==Ji||S!==Ji)&&(i.blendEquation(i.FUNC_ADD),_=Ji,S=Ji),Wt)switch(U){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",U);break}else switch(U){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",U);break}M=null,y=null,b=null,x=null,w.set(0,0,0),C=0,g=U,E=Wt}return}xt=xt||ot,Mt=Mt||nt,Gt=Gt||bt,(ot!==_||xt!==S)&&(i.blendEquationSeparate(wt[ot],wt[xt]),_=ot,S=xt),(nt!==M||bt!==y||Mt!==b||Gt!==x)&&(i.blendFuncSeparate(ct[nt],ct[bt],ct[Mt],ct[Gt]),M=nt,y=bt,b=Mt,x=Gt),(te.equals(w)===!1||mt!==C)&&(i.blendColor(te.r,te.g,te.b,mt),w.copy(te),C=mt),g=U,E=!1}function Bt(U,ot){U.side===cn?dt(i.CULL_FACE):Q(i.CULL_FACE);let nt=U.side===ln;ot&&(nt=!nt),se(nt),U.blending===Cs&&U.transparent===!1?Lt($i):Lt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let bt=U.stencilWrite;o.setTest(bt),bt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function _t(U){U!==bu?(Q(i.CULL_FACE),U!==R&&(U===fc?i.cullFace(i.BACK):U===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=U}function Ht(U){U!==N&&(G&&i.lineWidth(U),N=U)}function Nt(U,ot,nt){U?(Q(i.POLYGON_OFFSET_FILL),(P!==ot||B!==nt)&&(P=ot,B=nt,a.getReversed()&&(ot=-ot,nt=-nt),i.polygonOffset(ot,nt))):dt(i.POLYGON_OFFSET_FILL)}function qt(U){U?Q(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function me(U){U===void 0&&(U=i.TEXTURE0+V-1),K!==U&&(i.activeTexture(U),K=U)}function Qt(U,ot,nt){nt===void 0&&(K===null?nt=i.TEXTURE0+V-1:nt=K);let bt=F[nt];bt===void 0&&(bt={type:void 0,texture:void 0},F[nt]=bt),(bt.type!==U||bt.texture!==ot)&&(K!==nt&&(i.activeTexture(nt),K=nt),i.bindTexture(U,ot||H[U]),bt.type=U,bt.texture=ot)}function k(){let U=F[K];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function kt(){try{i.texSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function gt(){try{i.texSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function Vt(){try{i.texStorage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function D(){try{i.texStorage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function A(){try{i.texImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function $(){try{i.texImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function pt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function ht(U,ot){d[U]!==ot&&(i.pixelStorei(U,ot),d[U]=ot)}function yt(U){W.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function Tt(U){rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function st(U,ot){let nt=c.get(ot);nt===void 0&&(nt=new WeakMap,c.set(ot,nt));let bt=nt.get(U);bt===void 0&&(bt=i.getUniformBlockIndex(ot,U.name),i.uniformBlockBinding(ot,bt,bt),nt.set(U,bt))}function at(U,ot,nt){let xt=c.get(ot).get(U);l[xt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,F={},h={},l={},p=new WeakMap,f=[],v=null,m=!1,g=null,_=null,M=null,y=null,S=null,b=null,x=null,w=new ue(0,0,0),C=0,E=!1,I=null,R=null,N=null,P=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:dt,bindFramebuffer:ut,drawBuffers:lt,useProgram:ft,setBlending:Lt,setMaterial:Bt,setFlipSided:se,setCullFace:_t,setLineWidth:Ht,setPolygonOffset:Nt,setScissorTest:qt,activeTexture:me,bindTexture:Qt,unbindTexture:k,compressedTexImage2D:re,compressedTexImage3D:It,texImage2D:A,texImage3D:$,pixelStorei:ht,getParameter:pt,updateUBOMapping:st,uniformBlockBinding:at,texStorage2D:Vt,texStorage3D:D,texSubImage2D:kt,texSubImage3D:gt,compressedTexSubImage2D:jt,compressedTexSubImage3D:Dt,scissor:yt,viewport:Tt,reset:St}}function Vv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,d=new Set,h,p=new WeakMap,f=new Set,v=new FinalizationRegistry(D=>f.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return m?new OffscreenCanvas(D,A):nr("canvas")}function _(D,A,$){let pt=1,ht=Vt(D);if((ht.width>$||ht.height>$)&&(pt=$/Math.max(ht.width,ht.height)),pt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let yt=Math.floor(pt*ht.width),Tt=Math.floor(pt*ht.height);h===void 0&&(h=g(yt,Tt));let st=A?g(yt,Tt):h;return st.width=yt,st.height=Tt,st.getContext("2d").drawImage(D,0,0,yt,Tt),Xt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+yt+"x"+Tt+")."),st}else return"data"in D&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),D;return D}function M(D){return D.generateMipmaps}function y(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,A,$,pt,ht,yt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Tt;pt&&(Tt=t.get("EXT_texture_norm16"),Tt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=A;if(A===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8),$===i.UNSIGNED_SHORT&&Tt&&(st=Tt.R16_EXT),$===i.SHORT&&Tt&&(st=Tt.R16_SNORM_EXT)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),A===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8),$===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RG16_EXT),$===i.SHORT&&Tt&&(st=Tt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RGB16_EXT),$===i.SHORT&&Tt&&(st=Tt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),A===i.RGBA){let at=yt?tr:ce.getTransfer(ht);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=at===ve?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Tt&&(st=Tt.RGBA16_EXT),$===i.SHORT&&Tt&&(st=Tt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(D,A){let $;return D?A===null||A===xn||A===Qi?$=i.DEPTH24_STENCIL8:A===wn?$=i.DEPTH32F_STENCIL8:A===Is&&($=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===xn||A===Qi?$=i.DEPTH_COMPONENT24:A===wn?$=i.DEPTH_COMPONENT32F:A===Is&&($=i.DEPTH_COMPONENT16),$}function w(D,A){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xe&&D.minFilter!==ze?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function C(D){let A=new WeakRef(D);n.get(D).__ref=A,f.add(A),v.register(D,A,A)}function E(D){let A=n.get(D).__ref;A!==void 0&&(f.delete(A),v.unregister(A))}function I(D){N(D.target)}function R(D){P(D.target)}function N(D){D.removeEventListener("dispose",I),E(D),V(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function P(D){D.removeEventListener("dispose",R),E(D),j(D)}function B(){for(let D of f){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):N(A))}f.clear(),d.clear()}function V(D){let A=n.get(D);if(A.__webglInit===void 0)return;let $=D.source,pt=p.get($);if(pt){let ht=pt[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&G(D),Object.keys(pt).length===0&&p.delete($)}n.remove(D)}function G(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let $=D.source,pt=p.get($);delete pt[A.__cacheKey],a.memory.textures--}function j(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&N($),D.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let yt=0;yt<A.__webglFramebuffer[ht].length;yt++)i.deleteFramebuffer(A.__webglFramebuffer[ht][yt]);else i.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)i.deleteFramebuffer(A.__webglFramebuffer[ht]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pt=D.textures;for(let ht=0,yt=pt.length;ht<yt;ht++){let Tt=n.get(pt[ht]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(pt[ht])}n.remove(D)}let q=0;function K(){q=0}function F(){return q}function O(D){q=D}function tt(){let D=q;return D>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,D}function W(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function rt(D,A){let $=n.get(D);if(D.isVideoTexture&&jt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let pt=D.image;if(pt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt($,D,A);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function it(D,A){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Bt($,D,A);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function H(D,A){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Bt($,D,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function Q(D,A){let $=n.get(D);if(D.version>0&&$.__version!==D.version){se($,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let dt={[Ms]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},ut={[Xe]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},lt={[Yu]:i.NEVER,[Fc]:i.ALWAYS,[$u]:i.LESS,[Er]:i.LEQUAL,[Zu]:i.EQUAL,[Nc]:i.GEQUAL,[Ju]:i.GREATER,[Ku]:i.NOTEQUAL};function ft(D,A){if(A.type===wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ze||A.magFilter===co||A.magFilter===yr||A.magFilter===Gn||A.minFilter===ze||A.minFilter===co||A.minFilter===yr||A.minFilter===Gn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,dt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,dt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,dt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ut[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ut[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xe||A.minFilter!==yr&&A.minFilter!==Gn||A.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function wt(D,A){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",I),C(A));let pt=A.source,ht=p.get(pt);ht===void 0&&(ht={},p.set(pt,ht));let yt=W(A);if(yt!==D.__cacheKey){ht[yt]===void 0&&(ht[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ht[yt].usedTimes++;let Tt=ht[D.__cacheKey];Tt!==void 0&&(ht[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&G(A)),D.__cacheKey=yt,D.__webglTexture=ht[yt].texture}return $}function ct(D,A,$){return Math.floor(Math.floor(D/$)/A)}function Lt(D,A,$,pt){let yt=D.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,pt,A.data);else{yt.sort((U,ot)=>U.start-ot.start);let Tt=0;for(let U=1;U<yt.length;U++){let ot=yt[Tt],nt=yt[U],bt=ot.start+ot.count,xt=ct(nt.start,A.width,4),Mt=ct(ot.start,A.width,4);nt.start<=bt+1&&xt===Mt&&ct(nt.start+nt.count-1,A.width,4)===xt?ot.count=Math.max(ot.count,nt.start+nt.count-ot.start):(++Tt,yt[Tt]=nt)}yt.length=Tt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let U=0,ot=yt.length;U<ot;U++){let nt=yt[U],bt=Math.floor(nt.start/4),xt=Math.ceil(nt.count/4),Mt=bt%A.width,Gt=Math.floor(bt/A.width),te=xt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Gt,te,mt,$,pt,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function Bt(D,A,$){let pt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=i.TEXTURE_3D);let ht=wt(D,A),yt=A.source;e.bindTexture(pt,D.__webglTexture,i.TEXTURE0+$);let Tt=n.get(yt);if(yt.version!==Tt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let mt=ce.getPrimaries(ce.workingColorSpace),Wt=A.colorSpace===fi?null:ce.getPrimaries(A.colorSpace),Kt=A.colorSpace===fi||mt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let at=_(A.image,!1,s.maxTextureSize);at=Dt(A,at);let St=r.convert(A.format,A.colorSpace),U=r.convert(A.type),ot=b(A.internalFormat,St,U,A.normalized,A.colorSpace,A.isVideoTexture);ft(pt,A);let nt,bt=A.mipmaps,xt=A.isVideoTexture!==!0,Mt=Tt.__version===void 0||ht===!0,Gt=yt.dataReady,te=w(A,at);if(A.isDepthTexture)ot=x(A.format===di,A.type),Mt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,ot,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ot,at.width,at.height,0,St,U,null));else if(A.isDataTexture)if(bt.length>0){xt&&Mt&&e.texStorage2D(i.TEXTURE_2D,te,ot,bt[0].width,bt[0].height);for(let mt=0,Wt=bt.length;mt<Wt;mt++)nt=bt[mt],xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,U,nt.data):e.texImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,St,U,nt.data);A.generateMipmaps=!1}else xt?(Mt&&e.texStorage2D(i.TEXTURE_2D,te,ot,at.width,at.height),Gt&&Lt(A,at,St,U)):e.texImage2D(i.TEXTURE_2D,0,ot,at.width,at.height,0,St,U,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,ot,bt[0].width,bt[0].height,at.depth);for(let mt=0,Wt=bt.length;mt<Wt;mt++)if(nt=bt[mt],A.format!==Tn)if(St!==null)if(xt){if(Gt)if(A.layerUpdates.size>0){let Kt=Gc(nt.width,nt.height,A.format,A.type);for(let Ct of A.layerUpdates){let _e=nt.data.subarray(Ct*Kt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*Kt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ct,nt.width,nt.height,1,St,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,at.depth,St,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ot,nt.width,nt.height,at.depth,0,nt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,at.depth,St,U,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ot,nt.width,nt.height,at.depth,0,St,U,nt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xt&&Mt&&e.texStorage2D(i.TEXTURE_2D,te,ot,bt[0].width,bt[0].height);for(let mt=0,Wt=bt.length;mt<Wt;mt++)nt=bt[mt],A.format!==Tn?St!==null?xt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,nt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,St,U,nt.data):e.texImage2D(i.TEXTURE_2D,mt,ot,nt.width,nt.height,0,St,U,nt.data)}else if(A.isDataArrayTexture)if(xt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,ot,at.width,at.height,at.depth),Gt)if(A.layerUpdates.size>0){let mt=Gc(at.width,at.height,A.format,A.type);for(let Wt of A.layerUpdates){let Kt=at.data.subarray(Wt*mt/at.data.BYTES_PER_ELEMENT,(Wt+1)*mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,at.width,at.height,1,St,U,Kt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,U,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,at.width,at.height,at.depth,0,St,U,at.data);else if(A.isData3DTexture)xt?(Mt&&e.texStorage3D(i.TEXTURE_3D,te,ot,at.width,at.height,at.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,U,at.data)):e.texImage3D(i.TEXTURE_3D,0,ot,at.width,at.height,at.depth,0,St,U,at.data);else if(A.isFramebufferTexture){if(Mt)if(xt)e.texStorage2D(i.TEXTURE_2D,te,ot,at.width,at.height);else{let mt=at.width,Wt=at.height;for(let Kt=0;Kt<te;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,ot,mt,Wt,0,St,U,null),mt>>=1,Wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),at.parentNode!==mt){mt.appendChild(at),d.add(A),mt.onpaint=Wt=>{let Kt=Wt.changedElements;for(let Ct of d)Kt.includes(Ct.image)&&(Ct.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let Kt=i.RGBA,Ct=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Kt,Ct,_e,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(xt&&Mt){let mt=Vt(bt[0]);e.texStorage2D(i.TEXTURE_2D,te,ot,mt.width,mt.height)}for(let mt=0,Wt=bt.length;mt<Wt;mt++)nt=bt[mt],xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,St,U,nt):e.texImage2D(i.TEXTURE_2D,mt,ot,St,U,nt);A.generateMipmaps=!1}else if(xt){if(Mt){let mt=Vt(at);e.texStorage2D(i.TEXTURE_2D,te,ot,mt.width,mt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,U,at)}else e.texImage2D(i.TEXTURE_2D,0,ot,St,U,at);M(A)&&A.mipmapsAutoUpdate===!0&&y(pt),Tt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function se(D,A,$){if(A.image.length!==6)return;let pt=wt(D,A),ht=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let yt=n.get(ht);if(ht.version!==yt.__version||pt===!0){e.activeTexture(i.TEXTURE0+$);let Tt=ce.getPrimaries(ce.workingColorSpace),st=A.colorSpace===fi?null:ce.getPrimaries(A.colorSpace),at=A.colorSpace===fi||Tt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,ot=[];for(let Ct=0;Ct<6;Ct++)!St&&!U?ot[Ct]=_(A.image[Ct],!0,s.maxCubemapSize):ot[Ct]=U?A.image[Ct].image:A.image[Ct],ot[Ct]=Dt(A,ot[Ct]);let nt=ot[0],bt=r.convert(A.format,A.colorSpace),xt=r.convert(A.type),Mt=b(A.internalFormat,bt,xt,A.normalized,A.colorSpace),Gt=A.isVideoTexture!==!0,te=yt.__version===void 0||pt===!0,mt=ht.dataReady,Wt=w(A,nt);ft(i.TEXTURE_CUBE_MAP,A);let Kt;if(A.isDepthTexture){if(Mt=x(A.format===di,A.type),te)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,nt.width,nt.height,0,bt,xt,null)}else if(St){Gt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Mt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){Kt=ot[Ct].mipmaps;for(let _e=0;_e<Kt.length;_e++){let He=Kt[_e];A.format!==Tn?bt!==null?Gt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,0,0,He.width,He.height,bt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,Mt,He.width,He.height,0,He.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,0,0,He.width,He.height,bt,xt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,Mt,He.width,He.height,0,bt,xt,He.data)}}}else{if(Kt=A.mipmaps,Gt&&te){Kt.length>0&&Wt++;let Ct=Vt(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Mt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(U){Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ot[Ct].width,ot[Ct].height,bt,xt,ot[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,ot[Ct].width,ot[Ct].height,0,bt,xt,ot[Ct].data);for(let _e=0;_e<Kt.length;_e++){let xi=Kt[_e].image[Ct].image;Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,0,0,xi.width,xi.height,bt,xt,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,Mt,xi.width,xi.height,0,bt,xt,xi.data)}}else{Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,bt,xt,ot[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,bt,xt,ot[Ct]);for(let _e=0;_e<Kt.length;_e++){let He=Kt[_e];Gt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,0,0,bt,xt,He.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,Mt,bt,xt,He.image[Ct])}}}M(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),yt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function _t(D,A,$,pt,ht,yt){let Tt=r.convert($.format,$.colorSpace),st=r.convert($.type),at=b($.internalFormat,Tt,st,$.normalized,$.colorSpace),St=n.get(A),U=n.get($);if(U.__renderTarget=A,!St.__hasExternalTextures){let ot=Math.max(1,A.width>>yt),nt=Math.max(1,A.height>>yt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,yt,at,ot,nt,A.depth,0,Tt,st,null):e.texImage2D(ht,yt,at,ot,nt,0,Tt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,ht,U.__webglTexture,0,kt(A)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,ht,U.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(D,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let pt=A.depthTexture,ht=pt&&pt.isDepthTexture?pt.type:null,yt=x(A.stencilBuffer,ht),Tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(A),yt,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(A),yt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,yt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,D)}else{let pt=A.textures;for(let ht=0;ht<pt.length;ht++){let yt=pt[ht],Tt=r.convert(yt.format,yt.colorSpace),st=r.convert(yt.type),at=b(yt.internalFormat,Tt,st,yt.normalized,yt.colorSpace);gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(A),at,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(A),at,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,at,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(D,A,$){let pt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(A.depthTexture);ht.__renderTarget=A;let yt=pt?A.depthTexture.image[0]:A.depthTexture.image;(!ht.__webglTexture||yt.width!==A.width||yt.height!==A.height)&&(yt.width=A.width,yt.height=A.height,A.depthTexture.needsUpdate=!0),pt?Q(A.depthTexture,0):rt(A.depthTexture,0);let Tt=ht.__webglTexture,st=kt(A),at=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,St=A.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===hi)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Tt,0);else if(A.depthTexture.format===di)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Tt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(D){let A=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let pt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){let ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",ht)};pt.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=pt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let pt=0;pt<6;pt++)Nt(A.__webglFramebuffer[pt],D,pt);else D.texture.mipmaps.length>0?Nt(A.__webglFramebuffer[0],D,0):Nt(A.__webglFramebuffer,D,0);else if($){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=i.createRenderbuffer(),Ht(A.__webglDepthbuffer[pt],D,!1);else{let ht=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,yt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ht(A.__webglDepthbuffer,D,!1);else{let ht=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(D,A,$){let pt=n.get(D);A!==void 0&&_t(pt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&qt(D)}function Qt(D){let A=D.texture,$=n.get(D),pt=n.get(A);D.addEventListener("dispose",R),C(D);let ht=D.textures,yt=D.isWebGLCubeRenderTarget===!0,Tt=ht.length>1;if(Tt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=A.version,a.memory.textures++),yt){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(A.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let at=0;at<A.mipmaps.length;at++)$.__webglFramebuffer[st][at]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<A.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let st=0,at=ht.length;st<at;st++){let St=n.get(ht[st]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&gt(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<ht.length;st++){let at=ht[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let St=r.convert(at.format,at.colorSpace),U=r.convert(at.type),ot=b(at.internalFormat,St,U,at.normalized,at.colorSpace,D.isXRRenderTarget===!0),nt=kt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ot,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),ft(i.TEXTURE_CUBE_MAP,A);for(let st=0;st<6;st++)if(A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)_t($.__webglFramebuffer[st][at],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else _t($.__webglFramebuffer[st],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);M(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let st=0,at=ht.length;st<at;st++){let St=ht[st],U=n.get(St),ot=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,U.__webglTexture),ft(ot,St),_t($.__webglFramebuffer,D,St,i.COLOR_ATTACHMENT0+st,ot,0),M(St)&&y(ot)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,pt.__webglTexture),ft(st,A),A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)_t($.__webglFramebuffer[at],D,A,i.COLOR_ATTACHMENT0,st,at);else _t($.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,st,0);M(A)?y(st):A.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&qt(D)}function k(D){let A=D.textures;for(let $=0,pt=A.length;$<pt;$++){let ht=A[$];if(M(ht)&&ht.mipmapsAutoUpdate===!0){let yt=S(D),Tt=n.get(ht).__webglTexture;e.bindTexture(yt,Tt),y(yt),e.unbindTexture()}}}let re=[];function It(D){if(D.samples>0){if(gt(D)===!1){let A=D.textures,$=D.width,pt=D.height,ht=i.COLOR_BUFFER_BIT,yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(D),st=A.length>1;if(st)for(let St=0;St<A.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<A.length;St++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let U=n.get(A[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,$,pt,0,0,$,pt,ht,i.NEAREST),l===!0&&(re.length=0,re.push(i.COLOR_ATTACHMENT0+St),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&re.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let St=0;St<A.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let U=n.get(A[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function kt(D){return Math.min(s.maxSamples,D.samples)}function gt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(D){let A=a.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function Dt(D,A){let $=D.colorSpace,pt=D.format,ht=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==qi&&$!==fi&&(ce.getTransfer($)===ve?(pt!==Tn||ht!==bn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",$)),A}function Vt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=K,this.getTextureUnits=F,this.setTextureUnits=O,this.setTexture2D=rt,this.setTexture2DArray=it,this.setTexture3D=H,this.setTextureCube=Q,this.rebindTextures=me,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt,this.dispose=B}function Gv(i,t){function e(n,s=fi){let r,a=ce.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===ho)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===Tn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===po)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===br||n===wr)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===vo||n===_o||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===So||n===bo||n===wo||n===Ao||n===Ar||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===So)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wo)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eo||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===No||n===Fo||n===Uo||n===Oo||n===Bo||n===ko||n===zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ro)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Go||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===qo||n===Tr||n===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:Hv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,f=null,v=typeof XRWebGLBinding<"u",m=new Kc,g={},_=e.getContextAttributes(),M=null,y=null,S=[],b=[],x=new ee,w=null,C=null,E=new an;E.viewport=new ye;let I=new an;I.viewport=new ye;let R=[E,I],N=new ro,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=S[W];return rt===void 0&&(rt=new As,S[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=S[W];return rt===void 0&&(rt=new As,S[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=S[W];return rt===void 0&&(rt=new As,S[W]=rt),rt.getHandSpace()};function V(W){let rt=b.indexOf(W.inputSource);if(rt===-1)return;let it=S[rt];it!==void 0&&(it.update(W.inputSource,W.frame,c||a),it.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let W=0;W<S.length;W++){let rt=b[W];rt!==null&&(b[W]=null,S[W].disconnect(rt))}P=null,B=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),p=null,h=null,d=null,s=null,y=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,H=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?di:hi,H=_.stencil?Qi:xn);let dt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(dt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Be(h.textureWidth,h.textureHeight,{format:Tn,type:bn,depthTexture:new Dn(h.textureWidth,h.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Be(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(W){for(let rt=0;rt<W.removed.length;rt++){let it=W.removed[rt],H=b.indexOf(it);H>=0&&(b[H]=null,S[H].disconnect(it))}for(let rt=0;rt<W.added.length;rt++){let it=W.added[rt],H=b.indexOf(it);if(H===-1){for(let dt=0;dt<S.length;dt++)if(dt>=b.length){b.push(it),H=dt;break}else if(b[dt]===null){b[dt]=it,H=dt;break}if(H===-1)break}let Q=S[H];Q&&Q.connect(it)}}function q(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let rt=W.near,it=W.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(it=m.depthFar)),N.near=I.near=E.near=rt,N.far=I.far=E.far=it,(P!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,B=N.far),N.layers.mask=W.layers.mask|6,E.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let H=W.parent,Q=N.cameras;q(N,H);for(let dt=0;dt<Q.length;dt++)q(Q[dt],H);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),K(W,N,H)};function K(W,rt,it){it===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(it.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ua*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(W){return g[W]};let F=null;function O(W,rt){if(u=rt.getViewerPose(c||a),f=rt,u!==null){let it=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let H=!1;it.length!==N.cameras.length&&(N.cameras.length=0,H=!0);for(let lt=0;lt<it.length;lt++){let ft=it[lt],wt=null;if(p!==null)wt=p.getViewport(ft);else{let Lt=d.getViewSubImage(h,ft);wt=Lt.viewport,lt===0&&(t.setRenderTargetTextures(y,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(y))}let ct=R[lt];ct===void 0&&(ct=new an,ct.layers.enable(lt),ct.viewport=new ye,R[lt]=ct),ct.matrix.fromArray(ft.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ft.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(wt.x,wt.y,wt.width,wt.height),lt===0&&(N.matrix.copy(ct.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),H===!0&&N.cameras.push(ct)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let lt=d.getDepthInformation(it[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,s.renderState)}if(Q&&Q.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let lt=0;lt<it.length;lt++){let ft=it[lt].camera;if(ft){let wt=g[ft];wt||(wt=new dr,g[ft]=wt);let ct=d.getCameraImage(ft);wt.sourceTexture=ct}}}}for(let it=0;it<S.length;it++){let H=b[it],Q=S[it];H!==null&&Q!==void 0&&Q.update(H,rt,c||a)}F&&F(W,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),f=null}let tt=new Rd;tt.setAnimationLoop(O),this.setAnimationLoop=function(W){F=W},this.dispose=function(){}}},qv=new Se,kd=new Zt;kd.set(-1,0,0,0,1,0,0,0,1);function Xv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,kc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(f(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let w=y[b];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)u(w[C],b,C,S);else u(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,y,S){if(h(_,M,y,S)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let E=x[C],I=v(E,!0);d(E,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function d(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function h(_,M,y,S){let b=_.value,x=M+"_"+y;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let w=S[x],C=!1;for(let E=0;E<b.length;E++)p(b[E],w,E)===!0&&(C=!0);return C}return p(b,S,x)}function p(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let S=M[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function f(_){let M=_.uniforms,y=0,S=16;for(let x=0,w=M.length;x<w;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,I=C.length;E<I;E++){let R=C[E],N=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(M[x])||Array.isArray(R.value),B=y;for(let G=0,j=N.length;G<j;G++){let q=N[G],K=v(q,P),F=y%S,O=F%K.boundary,tt=F+O;y+=O,tt!==0&&S-tt<K.storage&&(y+=S-tt),G===0&&(B=y),y+=K.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((y-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let b=y%S;return b>0&&(y+=S-b),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Zv(){return jn===null&&(jn=new Ti($v,16,16,Di,An),jn.name="DFG_LUT",jn.minFilter=ze,jn.magFilter=ze,jn.wrapS=$n,jn.wrapT=$n,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Jo=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=bn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=p,m=new Set([go,mo,po]),g=new Set([bn,xn,Is,Qi,uo,fo]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,b=null,x=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,R=null,N=null,P=null,B=null;this._outputColorSpace=Mn;let V=0,G=0,j=null,q=-1,K=null,F=new ye,O=new ye,tt=null,W=new ue(0),rt=0,it=e.width,H=e.height,Q=1,dt=null,ut=null,lt=new ye(0,0,it,H),ft=new ye(0,0,it,H),wt=!1,ct=new Yi,Lt=new Va,Bt=!1,se=!1,_t=new Se,Ht=new X,Nt=new ye,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Qt(){return j===null?Q:1}let k=n;function re(T,z){return e.getContext(T,z)}let It,kt,gt,jt,Dt,Vt,D,A,$,pt,ht,yt,Tt,st,at,St,U,ot,nt,bt,xt,Mt,Gt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),k===null){let z="webgl2";if(k=re(z,T),k===null)throw re(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(T){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),$t("WebGLRenderer: "+T.message),T}function te(){It=new ax(k),It.init(),xt=new Gv(k,It),kt=new Z0(k,It,t,xt),gt=new zv(k,It),kt.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),N=k.createFramebuffer(),P=k.createFramebuffer(),B=k.createFramebuffer(),jt=new cx(k),Dt=new Tv,Vt=new Vv(k,It,gt,Dt,kt,xt,jt),D=new rx(E),A=new um(k),Mt=new Y0(k,A),$=new ox(k,A,jt,Mt),pt=new ux(k,$,A,Mt,jt),ot=new hx(k,kt,Vt),at=new J0(Dt),ht=new Av(E,D,It,kt,Mt,at),yt=new Xv(E,Dt),Tt=new Cv,st=new Nv(It),U=new X0(E,D,gt,pt,f,l),St=new kv(E,pt,kt),Gt=new Yv(k,jt,kt,gt),nt=new $0(k,It,jt),bt=new lx(k,It,jt),jt.programs=ht.programs,E.capabilities=kt,E.extensions=It,E.properties=Dt,E.renderLists=Tt,E.shadowMap=St,E.state=gt,E.info=jt}v!==bn&&(C=new fx(v,e.width,e.height,o,s,r));let mt=new Qc(E,k);this.xr=mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=It.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=It.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(it,H,!1))},this.getSize=function(T){return T.set(it,H)},this.setSize=function(T,z,et=!0){if(mt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,H=z,e.width=Math.floor(T*Q),e.height=Math.floor(z*Q),et===!0&&(e.style.width=T+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(it*Q,H*Q).floor()},this.setDrawingBufferSize=function(T,z,et){it=T,H=z,Q=et,e.width=Math.floor(T*et),e.height=Math.floor(z*et),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(v===bn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,z,et,Z){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,z,et,Z),gt.viewport(F.copy(lt).multiplyScalar(Qt()).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,z,et,Z){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,z,et,Z),gt.scissor(O.copy(ft).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){gt.setScissorTest(wt=T)},this.setOpaqueSort=function(T){dt=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,et=!0){let Z=0;if(T){let J=!1;if(j!==null){let Et=j.texture.format;J=m.has(Et)}if(J){let Et=j.texture.type,Ft=g.has(Et),At=U.getClearColor(),Pt=U.getClearAlpha(),zt=At.r,Jt=At.g,oe=At.b;Ft?(_[0]=zt,_[1]=Jt,_[2]=oe,_[3]=Pt,k.clearBufferuiv(k.COLOR,0,_)):(M[0]=zt,M[1]=Jt,M[2]=oe,M[3]=Pt,k.clearBufferiv(k.COLOR,0,M))}else Z|=k.COLOR_BUFFER_BIT}z&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),U.dispose(),Tt.dispose(),st.dispose(),Vt.dispose(),Dt.dispose(),D.dispose(),pt.dispose(),$.dispose(),Mt.dispose(),Gt.dispose(),ht.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",zh),mt.removeEventListener("sessionend",Vh),Oi.stop()};function Wt(T){T.preventDefault(),Oc("WebGLRenderer: Context Lost."),I=!0}function Kt(){Oc("WebGLRenderer: Context Restored."),I=!1;let T=jt.autoReset,z=St.enabled,et=St.autoUpdate,Z=St.needsUpdate,J=St.type;te(),jt.autoReset=T,St.enabled=z,St.autoUpdate=et,St.needsUpdate=Z,St.type=J}function Ct(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let z=T.target;z.removeEventListener("dispose",_e),He(z)}function He(T){xi(T),Dt.remove(T)}function xi(T){let z=Dt.get(T).programs;z!==void 0&&(z.forEach(function(et){ht.releaseProgram(et)}),T.isShaderMaterial&&ht.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,et,Z,J,Et){z===null&&(z=qt);let Ft=J.isMesh&&J.matrixWorld.determinantAffine()<0,At=wp(T,z,et,Z,J);gt.setMaterial(Z,Ft);let Pt=et.index,zt=1;if(Z.wireframe===!0){if(Pt=$.getWireframeAttribute(et),Pt===void 0)return;zt=2}let Jt=et.drawRange,oe=et.attributes.position,Ut=Jt.start*zt,le=(Jt.start+Jt.count)*zt;Et!==null&&(Ut=Math.max(Ut,Et.start*zt),le=Math.min(le,(Et.start+Et.count)*zt)),Pt!==null?(Ut=Math.max(Ut,0),le=Math.min(le,Pt.count)):oe!=null&&(Ut=Math.max(Ut,0),le=Math.min(le,oe.count));let Ue=le-Ut;if(Ue<0||Ue===1/0)return;Mt.setup(J,Z,At,et,Pt);let we,be=nt;if(Pt!==null&&(we=A.get(Pt),be=bt,be.setIndex(we)),J.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*Qt()),be.setMode(k.LINES)):be.setMode(k.TRIANGLES);else if(J.isLine){let Ke=Z.linewidth;Ke===void 0&&(Ke=1),gt.setLineWidth(Ke*Qt()),J.isLineSegments?be.setMode(k.LINES):J.isLineLoop?be.setMode(k.LINE_LOOP):be.setMode(k.LINE_STRIP)}else J.isPoints?be.setMode(k.POINTS):J.isSprite&&be.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(It.get("WEBGL_multi_draw"))be.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ke=J._multiDrawStarts,Ot=J._multiDrawCounts,rn=J._multiDrawCount,ge=Pt?A.get(Pt).bytesPerElement:1,Bi=Dt.get(Z).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)Bi.setValue(k,"_gl_DrawID",Qe),be.render(Ke[Qe]/ge,Ot[Qe])}else if(J.isInstancedMesh)be.renderInstances(Ut,Ue,J.count);else if(et.isInstancedBufferGeometry){let Ke=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ot=Math.min(et.instanceCount,Ke);be.renderInstances(Ut,Ue,Ot)}else be.render(Ut,Ue)};function kh(T,z,et,Z){R!==null&&T.isNodeMaterial&&R.setObject(Z,T),Bt===!0&&at.setState(T,et,!1),T.transparent===!0&&T.side===cn&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,Xs(T,z,Z),T.side=Kn,T.needsUpdate=!0,Xs(T,z,Z),T.side=cn):Xs(T,z,Z)}this.compile=function(T,z,et=null){et===null&&(et=T),R!==null&&R.renderStart(T,z,et),b=st.get(et),b.init(z),w.push(b),et.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),T!==et&&T.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),se=this.localClippingEnabled,Bt=at.init(this.clippingPlanes,se),Bt===!0&&at.setGlobalState(this.clippingPlanes,z),R!==null&&St.render(b.state.shadowsArray,et,z);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Et=J.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let At=Et[Ft];kh(At,et,z,J),Z.add(At)}else kh(Et,et,z,J),Z.add(Et)}),b=w.pop(),R!==null&&R.renderEnd(),Z},this.compileAsync=function(T,z,et=null){let Z=this.compile(T,z,et);return new Promise(J=>{function Et(){if(Z.forEach(function(Ft){let Pt=Dt.get(Ft).currentProgram;(Pt===void 0||Pt.isReady())&&Z.delete(Ft)}),Z.size===0){J(T);return}setTimeout(Et,10)}It.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Fl=null;function Sp(T){Fl&&Fl(T)}function zh(){Oi.stop()}function Vh(){Oi.start()}let Oi=new Rd;Oi.setAnimationLoop(Sp),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(T){Fl=T,mt.setAnimationLoop(T),T===null?Oi.stop():Oi.start()},mt.addEventListener("sessionstart",zh),mt.addEventListener("sessionend",Vh),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(T,z);let et=mt.enabled===!0&&mt.isPresenting===!0,Z=C!==null&&(j===null||et)&&C.begin(E,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(z),z=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,z,j),b=st.get(T,w.length),b.init(z),b.state.textureUnits=Vt.getTextureUnits(),w.push(b),_t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Lt.setFromArrayCamera(z):ct.setFromProjectionMatrix(_t,In,z.reversedDepth),se=this.localClippingEnabled,Bt=at.init(this.clippingPlanes,se),S=Tt.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ft=E.xr.getDepthSensingMesh();Ft!==null&&Ul(Ft,z,-1/0,E.sortObjects)}Ul(T,z,0,E.sortObjects),S.finish(),R!==null&&R.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(dt,ut),me=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,me&&U.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&at.beginShadows();let J=b.state.shadowsArray;if(St.render(J,T,z),Bt===!0&&at.endShadows(),(Z&&C.hasRenderPass())===!1){let Ft=S.opaque,At=S.transmissive;if(b.setupLights(),z.isArrayCamera){let Pt=z.cameras;if(At.length>0)for(let zt=0,Jt=Pt.length;zt<Jt;zt++){let oe=Pt[zt];Hh(Ft,At,T,oe)}me&&U.render(T);for(let zt=0,Jt=Pt.length;zt<Jt;zt++){let oe=Pt[zt];Gh(S,T,oe,oe.viewport)}}else At.length>0&&Hh(Ft,At,T,z),me&&U.render(T),Gh(S,T,z)}j!==null&&G===0&&(Vt.updateMultisampleRenderTarget(j),Vt.updateRenderTargetMipmap(j)),Z&&C.end(E),T.isScene===!0&&T.onAfterRender(E,T,z),Mt.resetDefaultState(),q=-1,K=null,w.pop(),w.length>0?(b=w[w.length-1],Vt.setTextureUnits(b.state.textureUnits),Bt===!0&&at.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,R!==null&&R.renderEnd()};function Ul(T,z,et,Z){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)et=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ft=z.isArrayCamera?Lt:ct;if(!T.frustumCulled||T.intersectsFrustum(Ft)){Z&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let At=pt.update(T),Pt=T.material;Pt.visible&&S.push(T,At,Pt,et,Nt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=z.isArrayCamera?Lt:ct;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let At=pt.update(T),Pt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(Pt)){let zt=At.groups;for(let Jt=0,oe=zt.length;Jt<oe;Jt++){let Ut=zt[Jt],le=Pt[Ut.materialIndex];le&&le.visible&&S.push(T,At,le,et,Nt.z,Ut,z)}}else Pt.visible&&S.push(T,At,Pt,et,Nt.z,null,z)}}}let Et=T.children;for(let Ft=0,At=Et.length;Ft<At;Ft++)Ul(Et[Ft],z,et,Z)}function Gh(T,z,et,Z){let{opaque:J,transmissive:Et,transparent:Ft}=T;b.setupLightsView(et),Bt===!0&&at.setGlobalState(E.clippingPlanes,et),Z&&gt.viewport(F.copy(Z)),J.length>0&&jr(J,z,et),Et.length>0&&jr(Et,z,et),Ft.length>0&&jr(Ft,z,et),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Hh(T,z,et,Z){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Ut=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Be(1,1,{generateMipmaps:!0,type:Ut?An:bn,minFilter:Gn,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Et=b.state.transmissionRenderTarget[Z.id],Ft=Z.viewport||F;Et.setSize(Ft.z*E.transmissionResolutionScale,Ft.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),Pt=E.getActiveCubeFace(),zt=E.getActiveMipmapLevel();E.setRenderTarget(Et),E.getClearColor(W),rt=E.getClearAlpha(),rt<1&&E.setClearColor(16777215,.5),E.clear(),me&&U.render(et);let Jt=E.toneMapping;E.toneMapping=Nn;let oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),Bt===!0&&at.setGlobalState(E.clippingPlanes,Z),jr(T,et,Z),Vt.updateMultisampleRenderTarget(Et),Vt.updateRenderTargetMipmap(Et),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let le=0,Ue=z.length;le<Ue;le++){let we=z[le],{object:be,geometry:Ke,material:Ot,group:rn}=we;if(Ot.side===cn&&be.layers.test(Z.layers)){let ge=Ot.side;Ot.side=ln,Ot.needsUpdate=!0,Wh(be,et,Z,Ke,Ot,rn),Ot.side=ge,Ot.needsUpdate=!0,Ut=!0}}Ut===!0&&(Vt.updateMultisampleRenderTarget(Et),Vt.updateRenderTargetMipmap(Et))}E.setRenderTarget(At,Pt,zt),E.setClearColor(W,rt),oe!==void 0&&(Z.viewport=oe),E.toneMapping=Jt}function jr(T,z,et){let Z=z.isScene===!0?z.overrideMaterial:null;for(let J=0,Et=T.length;J<Et;J++){let Ft=T[J],{object:At,geometry:Pt,group:zt}=Ft,Jt=Ft.material;Jt.allowOverride===!0&&Z!==null&&(Jt=Z),At.layers.test(et.layers)&&Wh(At,z,et,Pt,Jt,zt)}}function Wh(T,z,et,Z,J,Et){R!==null&&J.isNodeMaterial&&R.setObject(T,J),T.onBeforeRender(E,z,et,Z,J,Et),T.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(E,z,et,Z,T,Et),J.transparent===!0&&J.side===cn&&J.forceSinglePass===!1?(J.side=ln,J.needsUpdate=!0,E.renderBufferDirect(et,z,Z,J,T,Et),J.side=Kn,J.needsUpdate=!0,E.renderBufferDirect(et,z,Z,J,T,Et),J.side=cn):E.renderBufferDirect(et,z,Z,J,T,Et),T.onAfterRender(E,z,et,Z,J,Et)}function qh(T){let z=0;for(let et of T)et.texture!==null&&z++;return z}function Xs(T,z,et){z.isScene!==!0&&(z=qt);let Z=Dt.get(T),J=b.state.lights,Et=b.state.shadowsArray,Ft=J.state.version,At=ht.getParameters(T,J.state,Et,z,et,b.state.lightProbeGridArray),Pt=ht.getProgramCacheKey(At),zt=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let Jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=D.get(T.envMap||Z.environment,Jt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",_e),zt=new Map,Z.programs=zt,Z.programVariants=new Map);let oe=zt.get(Pt);if(oe!==void 0){if(Z.currentProgram===oe&&Z.lightsStateVersion===Ft)return Yh(T,At),oe}else At.uniforms=ht.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,et,At),T.onBeforeCompile(At,E),oe=ht.acquireProgram(At,Pt),zt.set(Pt,oe),Z.uniforms=At.uniforms;let Ut=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=at.uniform),Yh(T,At),Z.needsLights=Tp(T),Z.lightsStateVersion=Ft,Z.needsLights&&(Ut.ambientLightColor.value=J.state.ambient,Ut.lightProbe.value=J.state.probe,Ut.sunLights.value=J.state.sun,Ut.sunLightShadows.value=J.state.sunShadow,Ut.directionalLights.value=J.state.directional,Ut.directionalLightShadows.value=J.state.directionalShadow,Ut.spotLights.value=J.state.spot,Ut.spotLightShadows.value=J.state.spotShadow,Ut.rectAreaLights.value=J.state.rectArea,Ut.ltc_1.value=J.state.rectAreaLTC1,Ut.ltc_2.value=J.state.rectAreaLTC2,Ut.pointLights.value=J.state.point,Ut.pointLightShadows.value=J.state.pointShadow,Ut.hemisphereLights.value=J.state.hemi,Ut.sunShadowMatrix.value=J.state.sunShadowMatrix,Ut.sunShadowCascade.value=J.state.sunShadowCascade,Ut.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ut.spotLightMatrix.value=J.state.spotLightMatrix,Ut.spotLightMap.value=J.state.spotLightMap,Ut.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=qh(b.state.lightProbeGridArray),Z.currentProgram=oe,Z.uniformsList=null,oe}function bp(T,z,et,Z,J){let Et=Dt.get(T),Ft=Et.currentProgram.id+","+Z+","+J,At=Et.programVariants.get(Ft);return At===void 0?(At=Xs(T,z,et),Et.programVariants.set(Ft,At)):(Et.currentProgram=At,Et.uniformsList=null,Et.outputColorSpace=Z,Et.toneMapping=J),At}function Xh(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Ls.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Yh(T,z){let et=Dt.get(T);et.outputColorSpace=z.outputColorSpace,et.batching=z.batching,et.batchingColor=z.batchingColor,et.instancing=z.instancing,et.instancingColor=z.instancingColor,et.instancingMorph=z.instancingMorph,et.skinning=z.skinning,et.morphTargets=z.morphTargets,et.morphNormals=z.morphNormals,et.morphColors=z.morphColors,et.morphTargetsCount=z.morphTargetsCount,et.numClippingPlanes=z.numClippingPlanes,et.numIntersection=z.numClipIntersection,et.vertexAlphas=z.vertexAlphas,et.vertexTangents=z.vertexTangents,et.toneMapping=z.toneMapping}function wp(T,z,et,Z,J){z.isScene!==!0&&(z=qt),Vt.resetTextureUnits();let Et=z.fog,Ft=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,At=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ce.workingColorSpace,Pt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,zt=D.get(Z.envMap||Ft,Pt),Jt=Z.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,oe=!!et.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ut=!!et.morphAttributes.position,le=!!et.morphAttributes.normal,Ue=!!et.morphAttributes.color,we=Nn;Z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(we=E.toneMapping);let be=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ke=be!==void 0?be.length:0,Ot=Dt.get(Z),rn=b.state.lights;if(Bt===!0&&(se===!0||T!==K)){let Ee=T===K&&Z.id===q;at.setState(Z,T,Ee)}let ge=!1,Bi=!1;Z.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==rn.state.version||J.isBatchedMesh&&Ot.batching===!1||!J.isBatchedMesh&&Ot.batching===!0||J.isBatchedMesh&&Ot.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ot.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ot.instancing===!1||!J.isInstancedMesh&&Ot.instancing===!0||J.isSkinnedMesh&&Ot.skinning===!1||!J.isSkinnedMesh&&Ot.skinning===!0||J.isInstancedMesh&&Ot.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ot.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ot.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ot.instancingMorph===!1&&J.morphTexture!==null||Ot.envMap!==zt||Z.fog===!0&&Ot.fog!==Et||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==at.numPlanes||Ot.numIntersection!==at.numIntersection)||Ot.vertexAlphas!==Jt||Ot.vertexTangents!==oe||Ot.morphTargets!==Ut||Ot.morphNormals!==le||Ot.morphColors!==Ue||Ot.morphTargetsCount!==Ke||Ot.numLightProbeGrids!==qh(b.state.lightProbeGridArray)?ge=!0:(Ot.outputColorSpace!==At||Ot.toneMapping!==we)&&(Bi=!0):(ge=!0,Ot.__version=Z.version);let Qe=Ot.currentProgram;(ge===!0||Bi===!0)&&(Qe=Bi===!0?bp(Z,z,J,At,we):Xs(Z,z,J),R&&Z.isNodeMaterial&&R.onUpdateProgram(Z,Qe,Ot));let ta=!1,vi=!1,ki=!1,de=Qe.getUniforms(),Ze=Ot.uniforms;if(gt.useProgram(Qe.program)&&(ta=!0,vi=!0,ki=!0),Z.id!==q&&(q=Z.id,vi=!0),ta||K!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(k,"projectionMatrix",T.projectionMatrix),de.setValue(k,"viewMatrix",T.matrixWorldInverse);let We=de.map.cameraPosition;We!==void 0&&We.setValue(k,Ht.setFromMatrixPosition(T.matrixWorld)),kt.logarithmicDepthBuffer&&de.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&de.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,vi=!0,ki=!0)}if(Ot.needsLights&&(rn.state.sunShadowMap.length>0&&de.setValue(k,"sunShadowMap",rn.state.sunShadowMap,Vt),rn.state.directionalShadowMap.length>0&&de.setValue(k,"directionalShadowMap",rn.state.directionalShadowMap,Vt),rn.state.spotShadowMap.length>0&&de.setValue(k,"spotShadowMap",rn.state.spotShadowMap,Vt),rn.state.pointShadowMap.length>0&&de.setValue(k,"pointShadowMap",rn.state.pointShadowMap,Vt)),J.isSkinnedMesh){de.setOptional(k,J,"bindMatrix"),de.setOptional(k,J,"bindMatrixInverse");let Ee=J.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),de.setValue(k,"boneTexture",Ee.boneTexture,Vt))}J.isBatchedMesh&&(de.setOptional(k,J,"batchingTexture"),de.setValue(k,"batchingTexture",J._matricesTexture,Vt),de.setOptional(k,J,"batchingIdTexture"),de.setValue(k,"batchingIdTexture",J._indirectTexture,Vt),de.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&de.setValue(k,"batchingColorTexture",J._colorsTexture,Vt));let Fn=et.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ot.update(J,et,Qe),(vi||Ot.receiveShadow!==J.receiveShadow)&&(Ot.receiveShadow=J.receiveShadow,de.setValue(k,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(Ze.envMapIntensity.value=z.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Zv()),vi){if(de.setValue(k,"toneMappingExposure",E.toneMappingExposure),Ot.needsLights&&Ap(Ze,ki),Et&&Z.fog===!0&&yt.refreshFogUniforms(Ze,Et),yt.refreshMaterialUniforms(Ze,Z,Q,H,b.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ee=y,We=0;for(let ii of b.state.lightProbeGridArray)ii.texture!==null&&(Ee.textures[We]=ii.texture,Ee.min[We]=ii.boundingBox.min,Ee.max[We]=ii.boundingBox.max,Ee.resolution[We]=ii.resolution,We++);for(let ii in Ee)Ee[ii].length=We;Ze.probesSH.value=Ee.textures,Ze.probesMin.value=Ee.min,Ze.probesMax.value=Ee.max,Ze.probesResolution.value=Ee.resolution}Ls.upload(k,Xh(Ot),Ze,Vt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ls.upload(k,Xh(Ot),Ze,Vt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&de.setValue(k,"center",J.center),de.setValue(k,"modelViewMatrix",J.modelViewMatrix),de.setValue(k,"normalMatrix",J.normalMatrix),de.setValue(k,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ee=Z.uniformsGroups;for(let We=0,ii=Ee.length;We<ii;We++){let Zh=Ee[We];Gt.update(Zh,Qe),Gt.bind(Zh,Qe)}}return Qe}function Ap(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Tp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,z,et){let Z=Dt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Dt.get(T.texture).__webglTexture=z,Dt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:et,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let et=Dt.get(T);et.__webglFramebuffer=z,et.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,et=0){j=T,V=z,G=et;let Z=null,J=!1,Et=!1;if(T){let At=Dt.get(T);if(At.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(k.FRAMEBUFFER,At.__webglFramebuffer),F.copy(T.viewport),O.copy(T.scissor),tt=T.scissorTest,gt.viewport(F),gt.scissor(O),gt.setScissorTest(tt),q=-1;return}else if(At.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(At.__hasExternalTextures)Vt.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Jt=T.depthTexture;if(At.__boundDepthTexture!==Jt){if(Jt!==null&&Dt.has(Jt)&&(T.width!==Jt.image.width||T.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Et=!0);let zt=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?Z=zt[z][et]:Z=zt[z],J=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?Z=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?Z=zt[et]:Z=zt,F.copy(T.viewport),O.copy(T.scissor),tt=T.scissorTest}else F.copy(lt).multiplyScalar(Q).floor(),O.copy(ft).multiplyScalar(Q).floor(),tt=wt;if(et!==0&&(Z=N),gt.bindFramebuffer(k.FRAMEBUFFER,Z)&&gt.drawBuffers(T,Z),gt.viewport(F),gt.scissor(O),gt.setScissorTest(tt),J){let At=Dt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,et)}else if(Et){let At=z;for(let Pt=0;Pt<T.textures.length;Pt++){let zt=Dt.get(T.textures[Pt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,et,At)}}else if(T!==null&&et!==0){let At=Dt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,At.__webglTexture,et)}q=-1};function $h(T){let z=Dt.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=kt.textureFormatReadable(T.format),z.__typeReadable=kt.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,et,Z,J,Et,Ft,At=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){gt.bindFramebuffer(k.FRAMEBUFFER,Pt);try{let zt=T.textures[At],Jt=zt.format,oe=zt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+At);let Ut=$h(zt);if(Ut.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Z&&et>=0&&et<=T.height-J&&k.readPixels(z,et,Z,J,xt.convert(Jt),xt.convert(oe),Et)}finally{let zt=j!==null?Dt.get(j).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,z,et,Z,J,Et,Ft,At=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(z>=0&&z<=T.width-Z&&et>=0&&et<=T.height-J){gt.bindFramebuffer(k.FRAMEBUFFER,Pt);let zt=T.textures[At],Jt=zt.format,oe=zt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+At);let Ut=$h(zt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,le),k.bufferData(k.PIXEL_PACK_BUFFER,Et.byteLength,k.STREAM_READ),k.readPixels(z,et,Z,J,xt.convert(Jt),xt.convert(oe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ue=j!==null?Dt.get(j).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,Ue);let we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ed(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,le),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Et),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(le),k.deleteSync(we),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,et=0){let Z=Math.pow(2,-et),J=Math.floor(T.image.width*Z),Et=Math.floor(T.image.height*Z),Ft=z!==null?z.x:0,At=z!==null?z.y:0;Vt.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,et,0,0,Ft,At,J,Et),gt.unbindTexture()},this.copyTextureToTexture=function(T,z,et=null,Z=null,J=0,Et=0){let Ft,At,Pt,zt,Jt,oe,Ut,le,Ue,we=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(et!==null)Ft=et.max.x-et.min.x,At=et.max.y-et.min.y,Pt=et.isBox3?et.max.z-et.min.z:1,zt=et.min.x,Jt=et.min.y,oe=et.isBox3?et.min.z:0;else{let de=Math.pow(2,-J);Ft=Math.floor(we.width*de),At=Math.floor(we.height*de),T.isDataArrayTexture?Pt=we.depth:T.isData3DTexture?Pt=Math.floor(we.depth*de):Pt=1,zt=0,Jt=0,oe=0}Z!==null?(Ut=Z.x,le=Z.y,Ue=Z.z):(Ut=0,le=0,Ue=0);let be=xt.convert(z.format),Ke=xt.convert(z.type),Ot;z.isData3DTexture?(Vt.setTexture3D(z,0),Ot=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Vt.setTexture2DArray(z,0),Ot=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(z,0),Ot=k.TEXTURE_2D),gt.activeTexture(k.TEXTURE0),gt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),gt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),gt.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let rn=gt.getParameter(k.UNPACK_ROW_LENGTH),ge=gt.getParameter(k.UNPACK_IMAGE_HEIGHT),Bi=gt.getParameter(k.UNPACK_SKIP_PIXELS),Qe=gt.getParameter(k.UNPACK_SKIP_ROWS),ta=gt.getParameter(k.UNPACK_SKIP_IMAGES);gt.pixelStorei(k.UNPACK_ROW_LENGTH,we.width),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we.height),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,zt),gt.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,oe);let vi=T.isDataArrayTexture||T.isData3DTexture,ki=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let de=Dt.get(T),Ze=Dt.get(z),Fn=Dt.get(de.__renderTarget),Ee=Dt.get(Ze.__renderTarget);gt.bindFramebuffer(k.READ_FRAMEBUFFER,Fn.__webglFramebuffer),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let We=0;We<Pt;We++)vi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,J,oe+We),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(z).__webglTexture,Et,Ue+We)),k.blitFramebuffer(zt,Jt,zt+Ft,Jt+At,Ut,le,Ut+Ft,le+At,k.DEPTH_BUFFER_BIT,k.NEAREST);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||Dt.has(T)){let de=Dt.get(T),Ze=Dt.get(z);gt.bindFramebuffer(k.READ_FRAMEBUFFER,P),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Fn=0;Fn<Pt;Fn++)vi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.__webglTexture,J,oe+Fn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,J),ki?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.__webglTexture,Et,Ue+Fn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ze.__webglTexture,Et),J!==0?k.blitFramebuffer(zt,Jt,zt+Ft,Jt+At,Ut,le,Ut+Ft,le+At,k.COLOR_BUFFER_BIT,k.NEAREST):ki?k.copyTexSubImage3D(Ot,Et,Ut,le,Ue+Fn,zt,Jt,Ft,At):k.copyTexSubImage2D(Ot,Et,Ut,le,zt,Jt,Ft,At);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ki?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Ot,Et,Ut,le,Ue,Ft,At,Pt,be,Ke,we.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ot,Et,Ut,le,Ue,Ft,At,Pt,be,we.data):k.texSubImage3D(Ot,Et,Ut,le,Ue,Ft,At,Pt,be,Ke,we):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Et,Ut,le,Ft,At,be,Ke,we.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Et,Ut,le,we.width,we.height,be,we.data):k.texSubImage2D(k.TEXTURE_2D,Et,Ut,le,Ft,At,be,Ke,we);gt.pixelStorei(k.UNPACK_ROW_LENGTH,rn),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ge),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,Bi),gt.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,ta),Et===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Ot),gt.unbindTexture()},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){V=0,G=0,j=null,gt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var ae=(i,t,e)=>i<t?t:i>e?e:i,pi=(i,t,e)=>i+(t-i)*e,Me=(i,t,e)=>{let n=ae((i-t)/(e-t),0,1);return n*n*(3-2*n)};function Pe(i){let t=2166136261;for(let n of String(i))t^=n.charCodeAt(0),t=Math.imul(t,16777619);let e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e}var xe={shell:0,deck:1,web:2,bulkhead:3,cap:4},Jv=1200,Kv=3600,Qv=[1,.62,.75,.8,1],jv={knots:[[0,92,64,0],[.125,104,72,0],[.14,72,50,0],[.215,68,48,0],[.235,118,54,0],[.4,128,64,2],[.62,120,60,2],[.7,104,52,0],[.715,80,40,-3],[.79,76,38,-3],[.81,98,40,-3],[.93,62,27,-5],[1,24,12,-8]],corner:1.6,taper:.16},t_={knots:[[0,84,84,0],[.09,84,84,0],[.1,62,62,0],[.3,62,62,0],[.31,92,92,0],[.42,92,92,0],[.43,64,64,0],[.57,64,64,0],[.58,92,92,0],[.69,92,92,0],[.7,62,62,0],[.9,62,62,0],[.91,84,84,0],[1,84,84,0]],corner:1.3},e_={ship:jv,spine:t_},Ns={high:{stations:72,wide:10,tall:6,every:6,decks:[2,4],skin:6,plate:3},medium:{stations:60,wide:8,tall:6,every:6,decks:[2,4],skin:5,plate:2},low:{stations:46,wide:6,tall:4,every:5,decks:[2],skin:3,plate:2}};function zd(i,t){let e=i.knots,n=1;for(;n<e.length-1&&t>e[n][0];)n++;let s=e[n-1],r=e[n],a=(t-s[0])/(r[0]-s[0]);return{w:pi(s[1],r[1],a),h:pi(s[2],r[2],a),y:pi(s[3],r[3],a)}}function jc({design:i="ship",tier:t="high",length:e=Jv,seed:n="hull",stations:s}={}){let r=e_[i],a=Ns[t],o=Pe(n),l=s??a.stations,c=a.wide,u=i==="spine"?a.wide:a.tall,d=i==="spine"?[Math.floor(c/2)]:a.decks,h=c/2,p=Array.from({length:l+1},(R,N)=>N/l);for(let[R]of r.knots){let N=Math.round(R*l);Math.abs(p[N]-R)<.6/l&&(p[N]=R)}let f=new Map,v=[],m=[],g=2*(c+u),_=R=>(R=(R%g+g)%g,R<c?[R,0]:R<c+u?[c,R-c]:R<2*c+u?[2*c+u-R,u]:[0,g-R]),M=new Map,y=(R,N,P)=>{let B=(P*64+N)*64+R,V=f.get(B);if(V===void 0){let G=zd(r,p[P]),j=2*R/c-1,q=2*N/u-1,K=Math.abs(j)+Math.abs(q),F=Math.min(1,r.corner/Math.max(K,1e-6)),O=P===0||P===l||a.every&&P%a.every===0;M.has(B)||M.set(B,O?0:o.range(-.2,.2));let tt=(p[P]-.5)*e+M.get(B)*e/l;V=v.length/3,v.push(tt,G.y+q*F*G.h,j*F*G.w*(1-(r.taper??0)*q)),m.push([R,N,P]),f.set(B,V)}return V},S=[],b=[],x=[],w=[],C=R=>Math.min(Math.floor(R/a.every),Math.ceil(l/a.every)-1),E=(R,N,P,B,V,G)=>{S.push(R,N,P,B),b.push(V),x.push(C(G)),w.push(o())};for(let R=0;R<=l;R++){if(R===0||R===l||R%a.every===0){let N=R===0||R===l?xe.cap:xe.bulkhead;for(let P=0;P<u;P++)for(let B=0;B<c;B++){let V=[y(B,P,R),y(B+1,P,R),y(B+1,P+1,R),y(B,P+1,R)];R===0&&V.reverse(),E(...V,N,R)}}if(R===l)break;for(let N=0;N<g;N++){let[P,B]=_(N),[V,G]=_(N+1);E(y(P,B,R),y(V,G,R),y(V,G,R+1),y(P,B,R+1),xe.shell,R)}for(let N of d)for(let P=0;P<c;P++)E(y(P,N,R),y(P+1,N,R),y(P+1,N,R+1),y(P,N,R+1),xe.deck,R);for(let N=0;N<u;N++)E(y(h,N,R),y(h,N+1,R),y(h,N+1,R+1),y(h,N,R+1),xe.web,R)}let I=Math.ceil(l/a.every);return Vd({rest:v,quads:S,kind:b,bay:x,tint:w,bays:I,perimeter:g,stations:l,length:e,design:i,every:a.every,us:p,profile:R=>zd(r,R)})}function th(i){let t={rest:[],quads:[],kind:[],bay:[],tint:[],body:[],hulls:i,bays:0};return i.forEach((e,n)=>{let s=t.rest.length/3;for(let r of e.rest)t.rest.push(r);for(let r of e.quads)t.quads.push(r+s);for(let r of e.kind)t.kind.push(r);for(let r of e.bay)t.bay.push(r+t.bays);for(let r of e.tint)t.tint.push(r);for(let r=0;r<e.rest.length/3;r++)t.body.push(n);e.firstNode=s,e.firstBay=t.bays,e.firstQuad=t.quads.length/4-e.quads.length/4,t.bays+=e.bays}),Vd(t)}function Vd(i){let t=i.quads.length/4,e=i.rest.length/3;i.Q=t,i.N=e,i.rest=Float64Array.from(i.rest),i.quads=Int32Array.from(i.quads),i.kind=Uint8Array.from(i.kind),i.bay=Int16Array.from(i.bay),i.body=i.body?Uint8Array.from(i.body):new Uint8Array(e);let n=i.rest,s=i.quads;i.normal=new Float64Array(t*3),i.area=new Float64Array(t),i.centre=new Float64Array(t*3),i.mass=new Float64Array(e),i.quadMass=new Float64Array(t);for(let a=0;a<t;a++){let[o,l,c,u]=[0,1,2,3].map(v=>s[a*4+v]*3),d=[0,1,2].map(v=>n[c+v]-n[o+v]),h=[0,1,2].map(v=>n[u+v]-n[l+v]),p=[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]].map(v=>v/2),f=Math.hypot(...p)||1;i.area[a]=f;for(let v=0;v<3;v++)i.normal[a*3+v]=p[v]/f,i.centre[a*3+v]=(n[o+v]+n[l+v]+n[c+v]+n[u+v])/4;i.quadMass[a]=f*Kv*Qv[i.kind[a]];for(let v=0;v<4;v++)i.mass[s[a*4+v]]+=i.quadMass[a]/4}let r=new Map;for(let a=0;a<t;a++)for(let o=0;o<4;o++){let l=s[a*4+o],c=s[a*4+(o+1)%4],u=Math.min(l,c)*1e6+Math.max(l,c);r.has(u)||r.set(u,[]),r.get(u).push(a*4+o)}i.next=new Int32Array(t*4).fill(-1),i.nextA=new Uint8Array(t*4),i.nextB=new Uint8Array(t*4);for(let a of r.values())for(let o of a){let l=o>>2,c=m=>m===xe.shell||m===xe.cap,u=-1,d=-9;for(let m of a){if(m===o)continue;let g=m>>2,_=[0,1,2].reduce((y,S)=>y+i.normal[l*3+S]*i.normal[g*3+S],0),M=(i.kind[l]===i.kind[g]?4:0)+(c(i.kind[l])&&c(i.kind[g])?3:0)+Math.abs(_);M>d&&(d=M,u=m)}if(u<0)continue;let h=u>>2,p=s[l*4+(o&3)],f=[0,1,2,3].find(m=>s[h*4+m]===p),v=[0,1,2,3].find(m=>s[h*4+m]===s[l*4+((o&3)+1)%4]);i.next[o]=h,i.nextA[o]=f,i.nextB[o]=v}return i}var tl=2400,ke=1/240,el=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]],Dr=16,Fs=class{constructor(t,{strength:e=1,ductility:n=1,seed:s="steel",capacity:r=3}={}){this.s=t,this.r=Pe(s),this.time=0,this.sweep=0,this.strength=e,this.ductility=n;let{N:a,Q:o}=t,l=this.cap=a*r|0;this.N=a,this.Q=o,this.x=new Float64Array(l*3),this.p=new Float64Array(l*3),this.v=new Float64Array(l*3),this.f=new Float64Array(l*3),this.w=new Float64Array(l),this.m=new Float64Array(l),this.x.set(t.rest),this.origin=new Int32Array(l),this.body=new Uint8Array(l),this.heat=new Float32Array(l),this.parent=new Int32Array(l).fill(-1);for(let m=0;m<a;m++)this.m[m]=t.mass[m],this.w[m]=1/t.mass[m],this.origin[m]=m,this.body[m]=t.body[m];this.q=Int32Array.from(t.quads),this.fan=new Int32Array(l*Dr),this.fans=new Uint8Array(l);for(let m=0;m<o*4;m++){let g=this.q[m];this.fan[g*Dr+this.fans[g]++]=m}let c=this.B=o*6;this.a=new Int32Array(c),this.b=new Int32Array(c),this.L=new Float64Array(c),this.L0=new Float64Array(c),this.y=new Float64Array(c),this.y0=new Float64Array(c),this.tear=new Float64Array(c),this.soft=new Float64Array(c),this.yieldAt=new Float32Array(o).fill(-1);let u=t.rest,d=ke*ke,h=(m,g)=>Math.hypot(u[m*3]-u[g*3],u[m*3+1]-u[g*3+1],u[m*3+2]-u[g*3+2]);for(let m=0;m<o;m++){let g=t.kind[m],_=(.72+.56*this.r())*(g===xe.bulkhead?.62:g===xe.deck?.7:g===xe.web?1.1:1);for(let M=0;M<6;M++){let y=m*6+M,S=this.q[m*4+el[M][0]],b=this.q[m*4+el[M][1]],x=h(S,b);this.a[y]=S,this.b[y]=b,this.L[y]=this.L0[y]=x;let w=x<1e-6?0:(this.m[S]+this.m[b])*.5*tl*tl/(x*x)*.45;this.soft[y]=x<1e-6?0:1/(w*d),this.y[y]=this.y0[y]=.0028*e*_,this.tear[y]=1+(M<4?.2:.34)*n*(.7+.6*this.r())}}this.tear0=Float64Array.from(this.tear);let p=[],f=new Set;for(let m=0;m<o;m++)for(let g=0;g<4;g++){let _=m*4+g,M=t.next[_];if(M<=m||t.kind[M]!==t.kind[m])continue;let y=(g+3)%4,S=(g+2)%4,b=t.nextA[_],x=t.nextB[_],w=(b-x+4)%4,C=(b+w)%4,E=(x-w+8)%4;for(let[I,R]of[[y,C],[S,E]]){let N=this.q[m*4+I],P=this.q[M*4+R],B=Math.min(N,P)*1e6+Math.max(N,P);f.has(B)||(f.add(B),p.push([m,I,M,R,_]))}}let v=this.D=p.length;this.ba=new Int32Array(v),this.bb=new Int32Array(v),this.bL=new Float64Array(v),this.bL0=new Float64Array(v),this.by=new Float64Array(v),this.bs=new Float64Array(v),this.bend=p,this.near=Array.from({length:o},()=>[]),p.forEach(([m,g,_,M],y)=>{let S=this.q[m*4+g],b=this.q[_*4+M],x=h(S,b);this.ba[y]=S,this.bb[y]=b,this.bL[y]=this.bL0[y]=x,this.by[y]=.0035*e,this.bs[y]=1/((this.m[S]+this.m[b])*.5*tl*tl/(x*x)*.4*d),this.near[m].push(y),this.near[_].push(y)}),this.glow=.5,this.torn=[],this.events=[],this.tears=0,this.fields=[],this.touch=null,this.contactAt=0,this.hits=0}place(t,e){for(let n=0;n<this.N;n++)this.body[n]===t&&e(this.x,this.v,n*3)}advance(t){for(let e=0;e<t;e++)this.touch&&this.contactAt++%4===0&&this.findPairs(4),this.tick()}consume(t){this.a.fill(-1,t*6,t*6+6);for(let e of this.near[t])this.ba[e]=-1;for(let e=t*4;e<t*4+4;e++){let n=this.q[e],s=n*Dr,r=s+this.fans[n];for(let a=s;a<r;a++)if(this.fan[a]===e){this.fan[a]=this.fan[r-1],this.fans[n]--;break}this.fans[n]?(this.m[n]-=this.s.quadMass[t]/4,this.w[n]=1/this.m[n]):(this.m[n]=this.w[n]=0,this.v.fill(0,n*3,n*3+3))}}tick(){let{x:t,p:e,v:n,f:s,w:r,N:a}=this,o=ke;s.fill(0,0,a*3);for(let c of this.fields)c(this,o);for(let c=0,u=0;c<a;c++,u+=3){let d=r[c]*o;e[u]=t[u],e[u+1]=t[u+1],e[u+2]=t[u+2],t[u]+=(n[u]+=s[u]*d)*o,t[u+1]+=(n[u+1]+=s[u+1]*d)*o,t[u+2]+=(n[u+2]+=s[u+2]*d)*o}this.solve(),this.touch&&this.pairs&&this.collide();let l=1/o;for(let c=0,u=a*3;c<u;c++)n[c]=(t[c]-e[c])*l;this.time+=o,this.torn.length&&this.rip()}solve(){let{x:t,p:e,w:n,a:s,b:r,L:a,L0:o,y:l,y0:c,tear:u,soft:d,B:h}=this,p=.5,f=this.sweep++&1;for(let b=0;b<h;b++){let x=f?h-1-b:b;if(o[x]<1e-6||s[x]<0)continue;let w=s[x],C=r[x],E=w*3,I=C*3,R=t[I]-t[E],N=t[I+1]-t[E+1],P=t[I+2]-t[E+2],B=Math.sqrt(R*R+N*N+P*P)+1e-9,V=a[x],G=B-V,j=V*l[x];if(G>j){V+=G-j;let it=V/o[x]-1;l[x]=c[x]*(it<.05?1+it*9:Math.max(.4,1.45-(it-.05)*5)),a[x]=V,G=j;let H=x/6|0;this.yieldAt[H]<0&&(this.yieldAt[H]=this.time+ke),V>o[x]*u[x]&&this.torn.push(x)}else if(G<-j){let it=1-V/o[x];if(it<.72){V+=G+j,a[x]=V,l[x]=c[x]*(it<.45?Math.max(.38,1-it*4):.38+(it-.45)*9);let H=x/6|0;this.yieldAt[H]<0&&(this.yieldAt[H]=this.time+ke)}G=-j}let q=n[w],K=n[C],F=d[x],O=((t[I]-e[I]-t[E]+e[E])*R+(t[I+1]-e[I+1]-t[E+1]+e[E+1])*N+(t[I+2]-e[I+2]-t[E+2]+e[E+2])*P)/B,tt=(G+p*O*.5)/(B*((1+p*.5)*(q+K)+F)),W=tt*q,rt=tt*K;t[E]+=R*W,t[E+1]+=N*W,t[E+2]+=P*W,t[I]-=R*rt,t[I+1]-=N*rt,t[I+2]-=P*rt}let{ba:v,bb:m,bL:g,bL0:_,by:M,bs:y,D:S}=this;for(let b=0;b<S;b++){let x=v[b];if(x<0)continue;let w=m[b],C=x*3,E=w*3,I=t[E]-t[C],R=t[E+1]-t[C+1],N=t[E+2]-t[C+2],P=Math.sqrt(I*I+R*R+N*N)+1e-9,B=g[b],V=P-B,G=_[b]*M[b];V>G?(g[b]=B+V-G,V=G):V<-G&&(B>_[b]*.3&&(g[b]=B+V+G),V=-G);let j=V/(P*(n[x]+n[w]+y[b])),q=j*n[x],K=j*n[w];t[C]+=I*q,t[C+1]+=R*q,t[C+2]+=N*q,t[E]-=I*K,t[E+1]-=R*K,t[E+2]-=N*K}}centroid(t,e){let{q:n,x:s}=this;for(let r=0;r<3;r++)e[r]=(s[n[t*4]*3+r]+s[n[t*4+1]*3+r]+s[n[t*4+2]*3+r]+s[n[t*4+3]*3+r])/4;return e}rip(){let t=this.torn,e=Math.max(6,this.Q>>7),n=0;for(let s of t){if(n>=e)break;this.split(s)&&n++}t.length=0}loose(t){let{s:e,q:n}=this,s=0;for(let r=0;r<4;r++){let a=t*4+r,o=e.next[a];(o<0||n[a]!==n[o*4+e.nextA[a]]&&n[t*4+(r+1&3)]!==n[o*4+e.nextB[a]])&&s++}return s}split(t){let e=t/6|0;if(this.loose(e)>1&&this.r()<.93)return this.tear[t]*=1.35,!1;let{a:n,b:s,x:r,fan:a,fans:o}=this,l=[n[t],s[t]],c=[0,1,2].map(m=>r[s[t]*3+m]-r[n[t]*3+m]),u=null;for(let m of l){if(this.N+3>=this.cap)return!1;let g=o[m];if(g<2)continue;let _=[0,0,0],M=[],y=[];for(let b=0;b<g;b++){let x=a[m*Dr+b];this.centroid(x>>2,_),((_[0]-r[m*3])*c[0]+(_[1]-r[m*3+1])*c[1]+(_[2]-r[m*3+2])*c[2]>0?M:y).push(x)}if(!M.length||!y.length)continue;let S=g+this.r()*1.5;(!u||S<u.score)&&(u={n:m,front:M,rear:y,score:S})}if(!u)return!1;let{n:d,front:h,rear:p}=u,f=[...this.islands(d,p),...this.islands(d,h)];o[d]=0;let v=new Set;f.forEach((m,g)=>{let _=g?this.N++:d;if(g||(this.heat[d]=Math.max(this.heat[d],this.glow)),g){for(let y=0;y<3;y++)r[_*3+y]=r[d*3+y],this.v[_*3+y]=this.v[d*3+y],this.p[_*3+y]=this.p[d*3+y];this.origin[_]=this.origin[d],this.parent[_]=d,this.body[_]=this.body[d]}g&&(this.heat[_]=Math.max(this.heat[d],this.glow));let M=0;o[_]=0;for(let y of m)a[_*Dr+o[_]++]=y,this.q[y]=_,M+=this.s.quadMass[y>>2]/4,v.add(y>>2);this.m[_]=M,this.w[_]=1/M});for(let m of v)for(let g=0;g<6;g++)n[m*6+g]=this.q[m*4+el[g][0]],s[m*6+g]=this.q[m*4+el[g][1]];for(let m of v)for(let g of this.near[m]){if(this.ba[g]<0)continue;let[_,M,y,S,b]=this.bend[g],x=this.q[_*4+(b&3)]===this.q[y*4+this.s.nextA[b]],w=this.q[_*4+((b&3)+1)%4]===this.q[y*4+this.s.nextB[b]];x&&w?(this.ba[g]=this.q[_*4+M],this.bb[g]=this.q[y*4+S]):this.ba[g]=-1}return this.tears++,this.events.push({type:"tear",time:this.time,node:d,other:this.N-1,quad:t/6|0,dir:c}),!0}islands(t,e){let n=[],s=new Set(e);for(;s.size;){let[r]=s;s.delete(r);let a=[r];for(let o=0;o<a.length;o++)for(let l of s)this.share(a[o]>>2,l>>2,t)&&(s.delete(l),a.push(l));n.push(a)}return n}share(t,e,n){for(let s=0;s<4;s++){let r=this.q[t*4+s];if(r!==n){for(let a=0;a<4;a++)if(this.q[e*4+a]===r)return!0}}return!1}findPairs(t){let{x:e,v:n,N:s}=this,r=this.touch,a=r*1.6,o=this.cells??=new Map;o.clear();let l=(f,v,m)=>((f+512)*1024+(v+512))*1024+(m+512),c=this.pairs??=[];c.length=0;let u=this.s.rest,d=0;for(let f=0;f<s*3;f++)Math.abs(n[f])>d&&(d=Math.abs(n[f]));let h=r+Math.min(r*.6,d*ke*t*2),p=h*h;for(let f=0;f<s;f++){let v=Math.floor(e[f*3]/a),m=Math.floor(e[f*3+1]/a),g=Math.floor(e[f*3+2]/a);for(let y=-1;y<=1;y++)for(let S=-1;S<=1;S++)for(let b=-1;b<=1;b++){let x=o.get(l(v+y,m+S,g+b));if(x)for(let w of x){let C=e[f*3]-e[w*3],E=e[f*3+1]-e[w*3+1],I=e[f*3+2]-e[w*3+2];if(!(C*C+E*E+I*I>p)){if(this.body[f]===this.body[w]){let R=this.origin[f]*3,N=this.origin[w]*3,P=u[R]-u[N],B=u[R+1]-u[N+1],V=u[R+2]-u[N+2];if(P*P+B*B+V*V<r*r*4.8)continue}c.push(f,w)}}}let _=l(v,m,g),M=o.get(_);M?M.push(f):o.set(_,[f])}}collide(){let{x:t,p:e,w:n,pairs:s,heat:r}=this,a=this.touch,o=.35;for(let l=0;l<s.length;l+=2){let c=s[l],u=s[l+1],d=c*3,h=u*3,p=t[h]-t[d],f=t[h+1]-t[d+1],v=t[h+2]-t[d+2],m=p*p+f*f+v*v;if(m>=a*a||m<1e-6)continue;let g=Math.sqrt(m),_=n[c]+n[u],M=p/g,y=f/g,S=v/g,b=Math.min(a-g,.35)/_;t[d]-=M*b*n[c],t[d+1]-=y*b*n[c],t[d+2]-=S*b*n[c],t[h]+=M*b*n[u],t[h+1]+=y*b*n[u],t[h+2]+=S*b*n[u];let x=t[h]-e[h]-t[d]+e[d],w=t[h+1]-e[h+1]-t[d+1]+e[d+1],C=t[h+2]-e[h+2]-t[d+2]+e[d+2],E=x*M+w*y+C*S;x-=M*E,w-=y*E,C-=S*E;let I=o/_;if(t[d]+=x*I*n[c],t[d+1]+=w*I*n[c],t[d+2]+=C*I*n[c],t[h]-=x*I*n[u],t[h+1]-=w*I*n[u],t[h+2]-=C*I*n[u],this.body[c]!==this.body[u]){this.hits++;let R=Math.hypot(x,w,C)/ke;R>25&&(r[c]=Math.min(1,r[c]+R*2e-5),r[u]=Math.min(1,r[u]+R*2e-5)),this.firstHit===void 0&&(this.firstHit=this.time,this.hitAt=[(t[d]+t[h])/2,(t[d+1]+t[h+1])/2,(t[d+2]+t[h+2])/2])}}}momentum(){let{m:t,v:e,x:n,N:s}=this,r=[0,0,0],a=[0,0,0],o=0;for(let l=0;l<s;l++){let c=l*3,u=t[l];o+=u;for(let d=0;d<3;d++)r[d]+=u*e[c+d];a[0]+=u*(n[c+1]*e[c+2]-n[c+2]*e[c+1]),a[1]+=u*(n[c+2]*e[c]-n[c]*e[c+2]),a[2]+=u*(n[c]*e[c+1]-n[c+1]*e[c])}return{P:r,A:a,mass:o}}};var nl=class{constructor(t,e){this.s=t,this.cap=e,this.nodeRows=Math.ceil(e*4/1024),this.nodes=new Float32Array(this.nodeRows*1024*4),this.cellRows=Math.ceil(t.Q*3/1024),this.cells=new Float32Array(this.cellRows*1024*4),this.D=new Float64Array(e*9),this.n=new Float32Array(e),this.es=new Float32Array(e),this.ex=new Float32Array(e),this.inv=new Float64Array(t.Q*9),this.len=new Float64Array(t.Q*2),this.amp=new Float32Array(t.Q*8),this.opened=[],this.wasOpen=new Uint8Array(t.Q*4),this.bays=new Uint8Array(t.bays);let n=t.rest,s=t.quads;for(let r=0;r<t.Q;r++){let[a,o,l,c]=[0,1,2,3].map(_=>s[r*4+_]*3),u=[],d=[],h=[0,1,2].map(_=>t.normal[r*3+_]);for(let _=0;_<3;_++)u[_]=(n[o+_]+n[l+_]-n[a+_]-n[c+_])/2,d[_]=(n[c+_]+n[l+_]-n[a+_]-n[o+_])/2;let p=(_,M)=>[_[1]*M[2]-_[2]*M[1],_[2]*M[0]-_[0]*M[2],_[0]*M[1]-_[1]*M[0]],f=p(d,h),v=p(h,u),m=p(u,d),g=u[0]*f[0]+u[1]*f[1]+u[2]*f[2]||1;for(let _=0;_<3;_++)this.inv[r*9+_]=f[_]/g,this.inv[r*9+3+_]=v[_]/g,this.inv[r*9+6+_]=m[_]/g;this.len[r*2]=Math.hypot(...u),this.len[r*2+1]=Math.hypot(...d)}}reset(){this.wasOpen.fill(0),this.bays.fill(0),this.opened.length=0}pose({x:t,q:e,N:n,origin:s,heat:r,scorch:a,well:o,t:l}){let{s:c,D:u,n:d,es:h,ex:p,inv:f,len:v,nodes:m}=this,g=c.rest,_=c.Q,M=o?.cut(l)??0;u.fill(0,0,n*9),d.fill(0,0,n),h.fill(0,0,n),p.fill(0,0,n);for(let y=0;y<_;y++){if(M&&o.outer[y]<M)continue;let S=y*4,b=e[S],x=e[S+1],w=e[S+2],C=e[S+3],E=b*3,I=x*3,R=w*3,N=C*3,P=y*9,B=(t[I]+t[R]-t[E]-t[N])*.5,V=(t[I+1]+t[R+1]-t[E+1]-t[N+1])*.5,G=(t[I+2]+t[R+2]-t[E+2]-t[N+2])*.5,j=(t[N]+t[R]-t[E]-t[I])*.5,q=(t[N+1]+t[R+1]-t[E+1]-t[I+1])*.5,K=(t[N+2]+t[R+2]-t[E+2]-t[I+2])*.5,F=V*K-G*q,O=G*j-B*K,tt=B*q-V*j,W=1/(Math.sqrt(F*F+O*O+tt*tt)+1e-9);F*=W,O*=W,tt*=W;let rt=f[P],it=f[P+1],H=f[P+2],Q=f[P+3],dt=f[P+4],ut=f[P+5],lt=f[P+6],ft=f[P+7],wt=f[P+8],ct=B*rt+j*Q+F*lt,Lt=B*it+j*dt+F*ft,Bt=B*H+j*ut+F*wt,se=V*rt+q*Q+O*lt,_t=V*it+q*dt+O*ft,Ht=V*H+q*ut+O*wt,Nt=G*rt+K*Q+tt*lt,qt=G*it+K*dt+tt*ft,me=G*H+K*ut+tt*wt,Qt=Math.sqrt(B*B+V*V+G*G)/v[y*2]-1,k=Math.sqrt(j*j+q*q+K*K)/v[y*2+1]-1;for(let re=0;re<4;re++){let It=e[S+re],kt=It*9;u[kt]+=ct,u[kt+1]+=Lt,u[kt+2]+=Bt,u[kt+3]+=se,u[kt+4]+=_t,u[kt+5]+=Ht,u[kt+6]+=Nt,u[kt+7]+=qt,u[kt+8]+=me,d[It]++,h[It]+=Qt,p[It]+=k}}for(let y=0;y<n;y++){let S=1/(d[y]||1),b=y*9,x=s[y]*3,w=y*3,C=y*16,E=g[x],I=g[x+1],R=g[x+2];for(let N=0;N<3;N++){let P=u[b+N*3]*S,B=u[b+N*3+1]*S,V=u[b+N*3+2]*S;m[C+N*4]=P,m[C+N*4+1]=B,m[C+N*4+2]=V,m[C+N*4+3]=t[w+N]-P*E-B*I-V*R}m[C+12]=h[y]*S,m[C+13]=p[y]*S,m[C+14]=r?r[y]:0,m[C+15]=a?a[x/3]:0}this.rims(t,e,o,M)}rims(t,e,n,s){let{s:r,amp:a,cells:o,wasOpen:l}=this,c=r.Q,u=r.next,d=r.nextA,h=r.nextB;if(this.bays.fill(0),s)for(let p=0;p<r.bays;p++)n.bayReach[p]<s&&(this.bays[p]=1);for(let p=0;p<c;p++){let f=p*12,v=p*4;if(s&&n.outer[p]<s){o[f]=-1;continue}o[f]=e[v],o[f+1]=e[v+1],o[f+2]=e[v+2],o[f+3]=e[v+3];for(let m=0;m<4;m++){let g=v+m,_=u[g],M=0,y=0;if(_>=0&&!(s&&n.outer[_]<s)){let S=e[g],b=e[_*4+d[g]],x=e[v+(m+1&3)],w=e[_*4+h[g]];S!==b&&(M=Gd(t,S*3,b*3)),x!==w&&(y=Gd(t,x*3,w*3)),(M>0||y>0)&&(this.bays[r.bay[p]]=1),M>.3&&y>.3&&!l[g]&&(l[g]=1,this.opened.push(g))}o[f+4+m*2]=a[p*8+m*2]=M,o[f+5+m*2]=a[p*8+m*2+1]=y}}}};function Gd(i,t,e){let n=Math.sqrt((i[t]-i[e])**2+(i[t+1]-i[e+1])**2+(i[t+2]-i[e+2])**2)/11;return n>1?1:n}var Ne={hull:0,lining:1,rim:2,deck:3,truss:4,fitting:5,engine:6,machine:7,glass:8},Nr=3.2;function Hd(i,{skin:t,plate:e},{detail:n=1}={}){let s=[],r=[],a=[],o=[],l=[],c=[],u=[],d=[],h=Array.from({length:i.bays},()=>[]),p=Array.from({length:i.bays},()=>[]),f=u,v=null,m=i.rest,g=i.quads,_=0,M=(F,O,tt)=>m[g[F*4+O]*3+tt],y=(F,O,tt,W)=>(M(F,0,W)*(1-O)+M(F,1,W)*O)*(1-tt)+(M(F,3,W)*(1-O)+M(F,2,W)*O)*tt,S=(F,O,tt,W,rt,it,H,Q,dt)=>(s.push(O[0],O[1],O[2]),r.push(Math.round(tt[0]*127),Math.round(tt[1]*127),Math.round(tt[2]*127),0),a.push(F),o.push(Math.round(Math.min(1,Math.max(0,W))*65535),Math.round(Math.min(1,Math.max(0,rt))*65535)),Math.abs(tt[0])>.7?l.push(O[2],O[1]):Math.abs(tt[1])>Math.abs(tt[2])?l.push(O[0],O[2]):l.push(O[0],O[1]),c.push(it,H,Math.round(Q*255),Math.round(dt*255)),_++),b=(F,O,tt,W)=>{let rt=W?[F,tt,O]:[F,O,tt];f.push(...rt),v?.push(...rt)},x=(F,O,tt,W,rt,it,H)=>{let Q=_,dt=it?H.map(ut=>-ut):H;for(let ut=0;ut<=O;ut++)for(let lt=0;lt<=O;lt++){let ft=lt/O,wt=ut/O;S(F,[0,1,2].map(ct=>y(F,ft,wt,ct)+H[ct]*tt),dt,ft,wt,W,255,rt,i.tint[F])}for(let ut=0;ut<O;ut++)for(let lt=0;lt<O;lt++){let ft=Q+ut*(O+1)+lt;b(ft,ft+1,ft+O+2,it),b(ft,ft+O+2,ft+O+1,it)}},w=(F,O,tt,W,rt)=>{for(let it=0;it<4;it++){let H=_,Q=ft=>it===0?[ft,0]:it===1?[1,ft]:it===2?[1-ft,1]:[0,1-ft],dt=Q(.5),ut=[0,1,2].map(ft=>y(F,dt[0],dt[1],ft)-i.centre[F*3+ft]),lt=Math.hypot(...ut)||1;for(let ft=0;ft<3;ft++)ut[ft]/=lt;for(let ft=0;ft<=O;ft++){let[wt,ct]=Q(ft/O);for(let Lt of[tt,W])S(F,[0,1,2].map(Bt=>y(F,wt,ct,Bt)+rt[Bt]*Lt),ut,wt,ct,Ne.rim,it,1,i.tint[F])}for(let ft=0;ft<O;ft++){let wt=H+ft*2;b(wt,wt+1,wt+3),b(wt,wt+3,wt+2)}}},C=(F,O,tt,W,rt,it,H,{type:Q=Ne.fitting,base:dt=0,ao:ut=.55,rnd:lt=.5,taper:ft=0,turn:wt=0}={})=>{let ct=[0,1,2].map(It=>M(F,1,It)-M(F,0,It)),Lt=[0,1,2].map(It=>M(F,3,It)-M(F,0,It)),Bt=Math.hypot(...ct)||1,se=Math.hypot(...Lt)||1,_t=v;H<4&&Math.min(rt,it)<9&&(v=null);let Ht=[0,1,2].map(It=>y(F,tt,W,It)),Nt=ct.map(It=>It/Bt);if(Math.abs(O[0])<.8){let It=[0,-O[2],O[1]],kt=Math.hypot(...It),gt=It[1]*ct[1]+It[2]*ct[2]<0?-1:1;Math.abs(ct[0])<Bt*.5&&(Nt=It.map(jt=>jt/kt*gt))}let qt=[O[1]*Nt[2]-O[2]*Nt[1],O[2]*Nt[0]-O[0]*Nt[2],O[0]*Nt[1]-O[1]*Nt[0]],me=qt[0]*Lt[0]+qt[1]*Lt[1]+qt[2]*Lt[2]<0?-1:1;if(qt=qt.map(It=>It*me),wt){let It=Math.cos(wt),kt=Math.sin(wt),gt=Nt.map((jt,Dt)=>jt*It+qt[Dt]*kt);qt=qt.map((jt,Dt)=>jt*It-Nt[Dt]*kt),Nt=gt}let Qt=(It,kt,gt)=>{let jt=gt>0?1-ft:1;return[[0,1,2].map(Vt=>Ht[Vt]+Nt[Vt]*It*rt*.5*jt+qt[Vt]*kt*it*.5*jt+O[Vt]*(dt+(gt>0?H:-1))),tt+It*rt*.5/Bt,W+kt*it*.5/se]},k=(It,kt,gt)=>{let jt=_;It.forEach((A,$)=>S(F,A[0],kt,A[1],A[2],Q,255,gt[$],lt));let Dt=[0,1,2].map(A=>It[1][0][A]-It[0][0][A]),Vt=[0,1,2].map(A=>It[2][0][A]-It[0][0][A]),D=(Dt[1]*Vt[2]-Dt[2]*Vt[1])*kt[0]+(Dt[2]*Vt[0]-Dt[0]*Vt[2])*kt[1]+(Dt[0]*Vt[1]-Dt[1]*Vt[0])*kt[2]<0;b(jt,jt+1,jt+2,D),b(jt,jt+2,jt+3,D)},re=1;k([Qt(-1,-1,1),Qt(1,-1,1),Qt(1,1,1),Qt(-1,1,1)],O,[re,re,re,re]);for(let[It,kt]of[[0,1],[0,-1],[1,1],[1,-1]]){let gt=(It?qt:Nt).map(Dt=>Dt*kt),jt=It?[[-1,kt],[1,kt]]:[[kt,-1],[kt,1]];k([Qt(...jt[0],0),Qt(...jt[1],0),Qt(...jt[1],1),Qt(...jt[0],1)],gt,[ut,ut,re,re])}v=_t},E=(F,O,tt,W,rt,it,H)=>{let Q=[0,1,2].map(ct=>y(F,tt,W,ct)),dt=18,ut=Math.abs(O[1])<.9?[0,1,0]:[1,0,0],lt=[O[1]*ut[2]-O[2]*ut[1],O[2]*ut[0]-O[0]*ut[2],O[0]*ut[1]-O[1]*ut[0]],ft=Math.hypot(...lt);for(let ct=0;ct<3;ct++)lt[ct]/=ft;let wt=[O[1]*lt[2]-O[2]*lt[1],O[2]*lt[0]-O[0]*lt[2],O[0]*lt[1]-O[1]*lt[0]];for(let ct of[0,1])for(let Lt=0;Lt<2;Lt++){let Bt=_,se=[[rt,0],[rt+(it-rt)*.62,H*.4],[it,H]].slice(Lt,Lt+2);for(let[_t,Ht]of se)for(let Nt=0;Nt<=dt;Nt++){let qt=Nt/dt*6.2832,me=[0,1,2].map(k=>(lt[k]*Math.cos(qt)+wt[k]*Math.sin(qt))*(ct?-1:1)),Qt=_t-ct*1.2;S(F,[0,1,2].map(k=>Q[k]+(lt[k]*Math.cos(qt)+wt[k]*Math.sin(qt))*Qt+O[k]*Ht),me,tt,W,ct?Ne.engine:Ne.fitting,255,ct?1-Ht/H:.8,.3)}for(let _t=0;_t<dt;_t++){let Ht=Bt+_t;b(Ht,Ht+1,Ht+dt+2,ct),b(Ht,Ht+dt+2,Ht+dt+1,ct)}}},I=(F,O,tt,W,rt)=>{let it=[0,1,2].map(ct=>y(F,tt,W,ct)),H=Math.abs(O[1])<.9?[0,1,0]:[1,0,0],Q=[O[1]*H[2]-O[2]*H[1],O[2]*H[0]-O[0]*H[2],O[0]*H[1]-O[1]*H[0]],dt=Math.hypot(...Q);for(let ct=0;ct<3;ct++)Q[ct]/=dt;let ut=[O[1]*Q[2]-O[2]*Q[1],O[2]*Q[0]-O[0]*Q[2],O[0]*Q[1]-O[1]*Q[0]],lt=_,ft=12,wt=4;for(let ct=0;ct<=wt;ct++)for(let Lt=0;Lt<=ft;Lt++){let Bt=Lt/ft*6.2832,se=ct/wt*1.5708,_t=[0,1,2].map(Ht=>(Q[Ht]*Math.cos(Bt)+ut[Ht]*Math.sin(Bt))*Math.cos(se)+O[Ht]*Math.sin(se));S(F,[0,1,2].map(Ht=>it[Ht]+_t[Ht]*rt),_t,tt,W,Ne.fitting,255,.5+.5*ct/wt,.8)}for(let ct=0;ct<wt;ct++)for(let Lt=0;Lt<ft;Lt++){let Bt=lt+ct*(ft+1)+Lt;b(Bt,Bt+1,Bt+ft+2),b(Bt,Bt+ft+2,Bt+ft+1)}};for(let F=0;F<i.Q;F++){let O=i.kind[F],tt=[0,1,2].map(H=>i.normal[F*3+H]),W=i.hulls?.findLast(H=>F>=H.firstQuad)??i,rt=()=>{f=u,v=d},it=H=>{f=h[i.bay[F]],v=H?p[i.bay[F]]:null};if(O===xe.shell||O===xe.cap){let[H,Q,dt]=[0,1,2].map(_t=>i.centre[F*3+_t]),ut=H/W.length+.5,lt=W.profile(Math.min(1,Math.max(0,ut))),wt=(O===xe.cap?Math.sign(H)*tt[0]:(Q-lt.y)*tt[1]+dt*tt[2])<0,ct=wt?tt.map(_t=>-_t):tt;rt(),R(F,t,0,Ne.hull,1,wt,ct,tt),it(!1),R(F,Math.max(2,t>>1),-Nr,Ne.lining,.75,!wt,ct,tt,!0),w(F,t,0,-Nr,ct);let Lt=Pe("fit"+W.design+Math.round(H/9)+"/"+Math.round(Q/9)+"/"+Math.round(Math.abs(dt)/9)),Bt=dt<0,se=_t=>Bt?1-_t:_t;if(O===xe.shell)C(F,ct.map(_t=>-_t),.5,.04,N(F,0)*.98,1.6,5.5,{type:Ne.lining,base:Nr,ao:.6,rnd:.2}),C(F,ct.map(_t=>-_t),.04,.5,1.3,N(F,3)*.98,3.4,{type:Ne.lining,base:Nr,ao:.6,rnd:.3}),t>3&&C(F,ct.map(_t=>-_t),.54,.5,1,N(F,3)*.98,2.4,{type:Ne.lining,base:Nr,ao:.6,rnd:.4}),rt(),G(F,ct,ut,lt,Q,dt,Lt,se,W);else if(H<0&&W.design==="ship"){rt();let _t=[[0,0,27],[-52,18,17],[52,18,17],[-52,-22,17],[52,-22,17]];for(let[Ht,Nt,qt]of _t)P(F,Ht,Nt+lt.y)&&(E(F,ct,...B(F,Ht,Nt+lt.y),qt*.5,qt,qt*1.5),C(F,ct,...B(F,Ht,Nt+lt.y),qt*1.5,qt*1.5,5,{rnd:.2,turn:.78}))}else for(let _t=(rt(),0);_t<3*n;_t++)C(F,ct,Lt(),Lt(),Lt.range(3,12),Lt.range(3,12),Lt.range(1,7),{rnd:Lt()})}else{let H=O===xe.deck?Ne.deck:Ne.truss,Q=Pe("in"+F);if(it(!0),x(F,e,.9,H,.8,!1,tt),it(!1),x(F,e,-.9,H,.55,!0,tt),w(F,e,.9,-.9,tt),O===xe.deck){let dt=tt[1]>0?tt:tt.map(ut=>-ut);for(let ut=0;ut<(n>.7?3:1);ut++){let lt=Q()<.25;C(F,dt,Q.range(.15,.85),Q.range(.15,.85),Q.range(2.5,8),Q.range(2.5,8),lt?Q.range(9,19):Q.range(1.5,6),{type:Ne.machine,base:.9,rnd:Q()})}C(F,dt.map(ut=>-ut),.5,.5,N(F,0)*.98,1.4,3,{type:Ne.truss,base:.9,rnd:.5})}else(O===xe.web||O===xe.bulkhead)&&(C(F,tt,.5,.5,1.6,N(F,3),2.2,{type:Ne.truss,base:.9,rnd:.5}),C(F,tt.map(dt=>-dt),.5,.5,N(F,0),1.6,2.2,{type:Ne.truss,base:.9,rnd:.5}))}}function R(F,O,tt,W,rt,it,H,Q,dt){let ut=_,lt=dt?H.map(ft=>-ft):H;for(let ft=0;ft<=O;ft++)for(let wt=0;wt<=O;wt++)S(F,[0,1,2].map(ct=>y(F,wt/O,ft/O,ct)+H[ct]*tt),lt,wt/O,ft/O,W,255,rt,i.tint[F]);for(let ft=0;ft<O;ft++)for(let wt=0;wt<O;wt++){let ct=ut+ft*(O+1)+wt,Lt=v;if(O%2===0&&(v=null),b(ct,ct+1,ct+O+2,it),b(ct,ct+O+2,ct+O+1,it),v=Lt,v&&O%2===0&&wt%2===0&&ft%2===0){let Bt=O+1,se=[[ct,ct+2,ct+2*Bt+2],[ct,ct+2*Bt+2,ct+2*Bt]];for(let[_t,Ht,Nt]of se)v.push(...it?[_t,Nt,Ht]:[_t,Ht,Nt])}}}function N(F,O){return Math.hypot(...[0,1,2].map(tt=>M(F,O,tt)-M(F,(O+1)%4,tt)))}function P(F,O,tt){let W=[0,1,2,3].map(it=>M(F,it,2)),rt=[0,1,2,3].map(it=>M(F,it,1));return O>=Math.min(...W)&&O<Math.max(...W)&&tt>=Math.min(...rt)&&tt<Math.max(...rt)}function B(F,O,tt){let W=[.5,.5],rt=1e9;for(let it=0;it<=8;it++)for(let H=0;H<=8;H++){let Q=(y(F,it/8,H/8,2)-O)**2+(y(F,it/8,H/8,1)-tt)**2;Q<rt&&(rt=Q,W=[it/8,H/8])}return W}function V(F){return F<0}function G(F,O,tt,W,rt,it,H,Q,dt){let ut=N(F,0),lt=N(F,3),ft=O[1]>.8,wt=O[1]<-.8,ct=Math.abs(O[2])>.7,Lt=dt.design==="ship"?W.w<82&&tt<.85:W.w<70,Bt=lt/dt.length,se=ct&&Math.abs(rt-W.y)<14,_t=(ft||wt)&&Math.abs(it)<ut*1.1,Ht=(Nt,qt,me,Qt)=>{for(let k=0;k<Nt;k++){let re=H.range(1.5,qt),It=H.range(1.5,me),kt=H.range(.8,Qt);C(F,O,Q(H.range(.08,.92)),H.range(.08,.92),re,It,kt,{rnd:H(),taper:H()<.25?.2:0})}};if(!Lt&&!se&&(H()<.86&&C(F,O,Q(.5),.5,ut*.93,lt*H.pick([.95,.95,.62]),H.range(.7,1.7),{type:Ne.hull,ao:.7,rnd:H(),taper:.02}),H()<.2*n&&Ht(2+H()*3,5,8,2.2),H()<.12*n&&C(F,O,Q(H.range(.3,.7)),.5,ut*.3,lt*.7,H.range(2,3.4),{type:Ne.hull,ao:.6,rnd:H(),taper:.12})),Lt&&(Ht((5+H()*6)*n,6,8,5),H()<.4&&C(F,O,Q(.5),.5,ut*.6,lt*.8,H.range(3,6),{rnd:H(),taper:.1})),se&&Ht((4+H()*4)*n,5,6,2.6),(Lt||se)&&n>.5)for(let Nt=0;Nt<3;Nt++)C(F,O,Q(H.range(.1,.9)),.5,H.range(.6,1.5),lt*1.01,H.range(1,2.4),{rnd:H()});if((Lt||_t)&&H()<.06&&C(F,O,Q(H()),H(),.6,.6,H.range(10,26),{rnd:.9}),dt.design==="ship"){if(ft&&Math.abs(it)<ut*1.1&&tt>.3&&tt<.665){let Nt=Math.max(0,1-Math.abs(tt-.56)/.11),qt=Math.max(Nt*Nt*46,7*H.range(.6,1.3)),me=Q(.36),Qt=ut*.8*(1-.15*Nt);C(F,O,me,.5,Qt,lt*.9,qt*.55+3,{type:Ne.hull,rnd:H(),taper:.05,ao:.5}),C(F,O,me-(V(it)?-.05:.05),.5,Qt*.68,lt*.74,qt*.45+2,{base:qt*.55+3,type:Ne.hull,rnd:H(),taper:.08,ao:.5}),Nt>.55&&(C(F,O,me,.5,Qt*.72,lt*.4,5,{base:qt+5,type:Ne.glass,rnd:.5}),C(F,O,me,.5,Qt*.8,lt*.5,2.4,{base:qt+10,rnd:.4}),C(F,O,me,.4,.9,.9,34*Nt,{base:qt+12,rnd:.9})),Ht(4*n,3,4,2)}for(let Nt of[.27,.32,.62,.67])if((ft||wt)&&Math.abs(tt-Nt)<Bt*.5&&Math.abs(it)>ut*1.6&&Math.abs(it)<ut*2.7){C(F,O,.5,.5,17,16,3,{rnd:.3,taper:.1}),C(F,O,.5,.5,13,14,6.5,{base:3,rnd:.6,taper:.28});for(let qt of[-.12,.12])C(F,O,.5+qt,1.05,1.5,30,1.7,{base:5,rnd:.1})}}else!Lt&&H()<.1&&I(F,O,Q(.5),.5,H.range(5,8))}let j=new De;j.setAttribute("position",new Ce(new Float32Array(s),3)),j.setAttribute("normal",new Ce(new Int8Array(r),4,!0)),j.setAttribute("cell",new Ce(new Float32Array(a),1)),j.setAttribute("st",new Ce(new Uint16Array(o),2,!0)),j.setAttribute("uv",new Ce(new Float32Array(l),2)),j.setAttribute("mat",new Ce(new Uint8Array(c),4));let q=(F,O,tt)=>{let W=O.length,rt=[[0,W]];for(let Q of tt)rt.push([W,Q.length]),W+=Q.length;let it=new Uint32Array(W),H=0;for(let Q of[O,...tt])it.set(Q,H),H+=Q.length;F.setIndex(new Ce(it,1)),F.boundingSphere=new Ln(new X,1e6),F.userData.range=rt};q(j,u,h);let K=new De;for(let F of["position","normal","cell","st","uv","mat"])K.setAttribute(F,j.attributes[F]);return q(K,d,p),{hull:j,shade:K}}var n_=new Li(-1,1,1,-1,0,1),eh=class extends De{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},i_=new eh,Ni=class{constructor(t){this._mesh=new Ye(i_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,n_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Wd=`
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
`,qd=`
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
`,Xd=Wd+`
uniform mat4 viewMatrix,projectionMatrix;
uniform float uPower[40],uGas[40],uPick;
out vec3 vN,vT,vB,vP,vRest;out vec2 vUV,vST;out vec4 vMat,vS,vSeam;out float vRim,vPower,vGas,vPick;
out vec2 vSlope;
void main(){${qd}
  vN=n;
  vT=M*(ends?vec3(0.,0.,1.):vec3(1.,0.,0.));
  vB=M*(ends?vec3(0.,1.,0.):flat_?vec3(0.,0.,1.):vec3(0.,1.,0.));
  vP=world;vRest=rest;vUV=uv;vST=st;vMat=mat;vS=vec4(strain,S.zw);vSeam=seam;vRim=edge<4?1.:rim;vSlope=b3.yz;
  int bay=clamp(int(at(tFixed,id*3).w+.5),0,39);
  vPower=uPower[bay];vGas=uGas[bay];vPick=uPick>=-.5&&id==int(uPick+.5)?1.:0.;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Yd=Wd+`
uniform mat4 viewMatrix,projectionMatrix;
out vec3 vRest;
void main(){${qd}
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,il=`
uniform vec4 uCut,uWell;
float wellDistance(vec3 p){return uWell.w>0.?length(p-uWell.xyz)-uWell.w:1e5;}
bool clipped(vec3 p){return dot(p,uCut.xyz)>uCut.w||wellDistance(p)<0.;}
`,$d=`precision highp float;in vec3 vRest;out vec4 o;
${il}
void main(){if(clipped(vRest))discard;o=vec4(1.);}`,Zd=`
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
`,Jd=`
precision highp float;precision highp int;
uniform sampler2D tPanel,tCloud,tMark;
uniform float uDetail,uWave,uTime,uStressView,uPlateGrid,uPaint;
uniform vec3 uEye;
${il}
in vec3 vN,vT,vB,vP,vRest;in vec2 vUV,vST;in vec4 vMat,vS,vSeam;in float vRim,vPower,vGas,vPick;in vec2 vSlope;
out vec4 o;
${Zd}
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
}`,Kd=`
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
}`,Qd=`
precision highp float;uniform vec3 uEye;uniform sampler2D tCloud;
in vec3 vP,vN,vL;in float vHot,vSeed;out vec4 o;
${Zd}
void main(){
  vec3 v=normalize(uEye-vP),n=normalize(vN);
  float f=texture(tCloud,vL.xz*.31+vSeed*5.).r,edge=smoothstep(.55,1.,max(abs(vL.x),abs(vL.z)));
  vec3 c=surface(vP,n,v,mix(vec3(.13,.14,.15),vec3(.5,.47,.43),step(.5,vSeed))*(.4+f),.42,.6,1.,shade(vP,n));
  c+=ember(vHot*(.35+.65*edge)*(.6+.6*f))*1.1;
  o=vec4(min(c,vec3(60.)),1.);
}`,jd=`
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
}`,tf=`
precision highp float;in float vHeat,vAcross;out vec4 o;
void main(){float t=max(vHeat,0.);o=vec4(vec3(pow(t,.8)*4.,pow(t,1.7)*2.1,pow(t,3.)*1.2)*(1.-vAcross*vAcross),0.);}`,ef=`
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
}`,nf=`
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
}`,sf=`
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
}`,Us="in vec3 position;in vec2 uv;out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",rf=`precision highp float;uniform mat4 viewMatrix,projectionMatrix;uniform float uPoint;uniform vec3 uPlanet;in vec3 position;in vec4 tint;out vec3 vC;
void main(){vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;gl_Position.z=p.w*.999999;
float m=dot(position,uPlanet);if(m>0.&&sqrt(1.-m*m)<.63)gl_Position=vec4(0.,0.,2.,1.);
vC=tint.rgb*min(1.,tint.a);gl_PointSize=max(1.,tint.a)*uPoint;}`,af="precision highp float;in vec3 vC;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(vC*smoothstep(1.,.1,r),0.);}",of=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t;uniform vec2 uTexel;uniform float uFirst;
vec3 s(vec2 d){vec3 c=texture(t,vUv+d*uTexel).rgb;if(uFirst>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.7,2.4,l)/(1.+l*.05);}return c;}
void main(){o=vec4(s(vec2(0.))*.25+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.);}`,lf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tBase;uniform vec2 uTexel;uniform float uMix;
void main(){vec3 c=texture(t,vUv).rgb*.25;
for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;c+=texture(t,vUv+d*uTexel).rgb*.0625;}
c+=(texture(t,vUv+vec2(1.,0.)*uTexel).rgb+texture(t,vUv-vec2(1.,0.)*uTexel).rgb+texture(t,vUv+vec2(0.,1.)*uTexel).rgb+texture(t,vUv-vec2(0.,1.)*uTexel).rgb)*.125;
o=vec4(texture(tBase,vUv).rgb+c*uMix,1.);}`,cf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D tScene,tPuff;
void main(){vec4 p=texture(tPuff,vUv);o=vec4(texture(tScene,vUv).rgb*(1.-p.a)+p.rgb,1.);}`,hf=`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D t,tBloom;uniform float uExposure,uTime,uBloom;uniform vec2 uView;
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
}`;function uf(i=1024){let t=Pe("plating"),e=new Float32Array(i*i).fill(1),n=new Float32Array(i*i).fill(.5),s=new Float32Array(i*i),r=d=>(d%i+i)%i,a=(d,h,p,f,v,m,g)=>{for(let _=0;_<v;_++)for(let M=0;M<f;M++){let y=r(p+_)*i+r(h+M);d[y]=g?d[y]+m:m}},o=(d,h,p,f,v)=>{let m=p>f?p/f:f/p;if(v>0&&(Math.max(p,f)>150||t()<.86)&&Math.max(p,f)>26){let y=t.range(.3,.7);if(m>1.5?p>f:t()<.5){let S=Math.round(p*y);o(d,h,S,f,v-1),o(d+S,h,p-S,f,v-1)}else{let S=Math.round(f*y);o(d,h,p,S,v-1),o(d,h+S,p,f-S,v-1)}return}let g=t.range(-.5,.5),_=.5+(t()-.5)*(t()<.2?.95:.42);a(e,d,h,p,f,1+g),a(n,d,h,p,f,_),a(e,d,h,p,1,.1),a(e,d,h,1,f,.1),a(n,d,h,p,1,-.34,!0),a(n,d,h,1,f,-.34,!0);let M=t();if(M<.13&&p>20&&f>14){for(let y=4;y<f-4;y+=4)a(e,d+4,h+y,p-8,2,.2);a(n,d+4,h+4,p-8,f-8,-.16,!0)}else if(M<.24&&p>22&&f>16)a(e,d+5,h+5,p-10,f-10,1.8+g),a(n,d+5,h+5,p-10,f-10,.07,!0);else if(M<.33&&p>30&&f>12){let y=f>34?2:1;for(let S=0;S<y;S++){let b=h+Math.round(f*(S+1)/(y+1));for(let x=6;x<p-7;x+=7)a(e,d+x,b,3,5,.3),t()<.7&&a(s,d+x,b,3,5,t.range(.4,1))}}else if(M<.42)for(let y=0;y<4;y++)a(e,d+3+Math.floor(t()*Math.max(1,p-10)),h+3+Math.floor(t()*Math.max(1,f-10)),t.range(2,7)|0,t.range(2,7)|0,2.2+g)},l=i/2;for(let d of[0,l])for(let h of[0,l])o(d,h,l,l,7);let c=new Uint8Array(i*i*4),u=sl(i,t);for(let d=0;d<i;d++)for(let h=0;h<i;h++){let p=d*i+h,f=e[d*i+r(h+1)]-e[d*i+r(h-1)],v=e[r(d+1)*i+h]-e[r(d-1)*i+h];c[p*4]=128-f*52,c[p*4+1]=128-v*52,c[p*4+2]=Math.max(0,Math.min(255,(n[p]+(u[p]-.5)*.42)*255)),c[p*4+3]=s[p]*255}return ff(c,i)}function sl(i,t){let e=new Float32Array(i*i),n=0;for(let s=3;s<9;s++){let r=1<<s,a=Float32Array.from({length:r*r},t),o=.62**(s-3);n+=o;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let u=c/i*r,d=l/i*r,h=u|0,p=d|0,f=u-h,v=d-p;f=f*f*(3-2*f),v=v*v*(3-2*v);let m=(g,_)=>a[_%r*r+g%r];e[l*i+c]+=o*((m(h,p)*(1-f)+m(h+1,p)*f)*(1-v)+(m(h,p+1)*(1-f)+m(h+1,p+1)*f)*v)}}for(let s=0;s<e.length;s++)e[s]/=n;return e}function df(i=256){let t=sl(i,Pe("a")),e=sl(i,Pe("b")),n=sl(i,Pe("c")),s=new Uint8Array(i*i*4),r=a=>Math.max(0,Math.min(255,((a-.5)*2.1+.5)*255));for(let a=0;a<t.length;a++)s[a*4]=r(t[a]),s[a*4+1]=r(e[a]),s[a*4+2]=r(n[a]),s[a*4+3]=255;return ff(s,i)}function ff(i,t){let e=new Ti(i,t,t);return e.wrapS=e.wrapT=Ms,e.magFilter=ze,e.minFilter=Gn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e}function pf(){let i=document.createElement("canvas");i.width=1024,i.height=256;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,256),t.fillStyle="#fff",t.font='700 200px "Arial Narrow", "Roboto Condensed", Arial, sans-serif',t.textBaseline="middle",t.fillText("ITHACA",30,136,960);let e=new hr(i);return e.anisotropy=8,e}var Fi=(i,t,e,n={})=>new zn({glslVersion:Qn,vertexShader:i,fragmentShader:t,uniforms:e,...n}),mf=6,gf=6e4,rl=class{constructor(t,{low:e=!1}={}){let n=this.renderer=new Jo({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});n.autoClear=!1,n.outputColorSpace=qi,n.toneMapping=Nn,this.low=e,this.gl=n.getContext();let s=this.timer=this.gl.getExtension("EXT_disjoint_timer_query_webgl2");this.queries=[];let r=uf(1024),a=df(256),o=pf(),l=new X(-.7,.55,.36).normalize(),c=new X(.36,-.62,-.7).normalize();this.u={uSun:{value:l},uSunColor:{value:new X(1,.945,.87).multiplyScalar(8.6)},uPlanet:{value:c},uPlanetColor:{value:new X(.3,.46,.72).multiplyScalar(.62)},uFire:{value:[0,1,2,3].map(()=>new ye)},uTime:{value:0},uEye:{value:new X},tShadow:{value:null},uShadow:{value:new Se},uShadowStep:{value:1/2048},tPanel:{value:r},tCloud:{value:a},tMark:{value:o},uDetail:{value:1},uWave:{value:10},uSize:{value:1},uStressView:{value:0},uPlateGrid:{value:0},uPick:{value:-1},uPaint:{value:1},uCut:{value:new ye},uPower:{value:new Float32Array(40).fill(1)},uGas:{value:new Float32Array(40)},uWell:{value:new ye(0,0,0,0)},tNode:{value:null},tCell:{value:null},tFixed:{value:null},uStreak:{value:.05},uPixel:{value:new ee},uRight:{value:new X},uUp:{value:new X},tDepth:{value:null},uNearFar:{value:new ee(mf,gf)},uView:{value:new ee},uRect:{value:new ye(0,0,1,1)},uUnproject:{value:new Se},uPoint:{value:1}};let u=e?1024:2048;this.shadow=new Be(u,u,{depthBuffer:!0,generateMipmaps:!1}),this.shadow.depthTexture=new Dn(u,u,xn),this.shadow.depthTexture.compareFunction=Er,this.shadow.depthTexture.minFilter=this.shadow.depthTexture.magFilter=ze,this.u.tShadow.value=this.shadow.depthTexture,this.u.uShadowStep.value=1/u,this.sunCamera=new Li(-1,1,1,-1,1,10),this.hullMaterial=Fi(Xd,Jd,this.u,{side:Kn}),this.depthMaterial=Fi(Yd,$d,this.u,{side:cn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4}),this.sky=new Ni(Fi(Us,sf,this.u,{depthTest:!1,depthWrite:!1})),this.down=new Ni(Fi(Us,of,{t:{value:null},uTexel:{value:new ee},uFirst:{value:0}},{depthTest:!1,depthWrite:!1})),this.up=new Ni(Fi(Us,lf,{t:{value:null},tBase:{value:null},uTexel:{value:new ee},uMix:{value:.9}},{depthTest:!1,depthWrite:!1})),this.merge=new Ni(Fi(Us,cf,{tScene:{value:null},tPuff:{value:null}},{depthTest:!1,depthWrite:!1})),this.finish=new Ni(Fi(Us,hf,{t:{value:null},tBloom:{value:null},uExposure:{value:1},uTime:this.u.uTime,uBloom:{value:.11},uView:this.u.uView},{depthTest:!1,depthWrite:!1})),this.stars=this.makeStars(),this.camera=new an(38,1,mf,gf),this.dpr=1}makeStars(){let t=Pe("stars"),e=[],n=[];for(let o=0;o<2600;o++){let l=t.range(-1,1),c=t()*6.2832,u=Math.sqrt(1-l*l),d=Math.pow(t(),7)*2.3+.32,h=t();e.push(u*Math.cos(c),l,u*Math.sin(c)),n.push(.8+.4*h,.92,1.25-.45*h,d)}let s=new De;s.setAttribute("position",new Re(e,3)),s.setAttribute("tint",new Re(n,4));let r=new lr(s,Fi(rf,af,this.u,{transparent:!0,depthWrite:!1,blending:Zi,blendSrc:Vn,blendDst:Vn}));r.frustumCulled=!1;let a=new gn;return a.add(r),a}size(t,e,n){this.w=t,this.h=e,this.dpr=n,this.renderer.setPixelRatio(1),this.renderer.setSize(Math.round(t*n),Math.round(e*n),!1);for(let s of["full","half"])this[s]?.dispose();this.chain?.forEach(s=>s.dispose()),this.targets=null}clear(){let t=this.renderer;t.setRenderTarget(null),t.setScissorTest(!1),t.setViewport(0,0,this.gl.drawingBufferWidth,this.gl.drawingBufferHeight),t.setClearColor(0,1),t.clear(!0,!1,!1)}buffers(t,e){if(this.targets===t+"x"+e)return;this.targets=t+"x"+e,this.full?.dispose(),this.half?.dispose(),this.sum?.dispose(),this.chain?.forEach(r=>r.dispose());let n={type:An,generateMipmaps:!1,depthBuffer:!1};this.full=new Be(t,e,{...n,depthBuffer:!0,samples:4}),this.full.depthTexture=new Dn(t,e,xn);let s=this.low?3:2;this.half=new Be(Math.ceil(t/s),Math.ceil(e/s),n),this.sum=new Be(t,e,n),this.chain=[];for(let r=1;r<=6;r++)this.chain.push(new Be(Math.max(2,t>>r),Math.max(2,e>>r),n),new Be(Math.max(2,t>>r),Math.max(2,e>>r),n))}begin(t){if(!this.timer||this.queries.length>8)return;let e=this.gl.createQuery();this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,e),this.queries.push({q:e,tag:t}),this.running=!0}end(){this.running&&(this.gl.endQuery(this.timer.TIME_ELAPSED_EXT),this.running=!1)}poll(t){for(;this.queries.length;){let{q:e,tag:n}=this.queries[0],s=this.gl;if(!s.getQueryParameter(e,s.QUERY_RESULT_AVAILABLE)||this.running&&this.queries.length===1)break;s.getParameter(this.timer.GPU_DISJOINT_EXT)||t(n,s.getQueryParameter(e,s.QUERY_RESULT)/1e6),s.deleteQuery(e),this.queries.shift()}}render(t,{focus:e,radius:n,exposure:s}){let{renderer:r,u:a,camera:o}=this,[l,c,u,d]=t.rect,[h,p,f,v]=t.scissor??t.rect;if(f<=0||v<=0)return;this.buffers(u,d),o.aspect=u/d,o.updateProjectionMatrix(),o.updateMatrixWorld();let m=o.matrixWorld.elements;a.uRight.value.set(m[0],m[1],m[2]),a.uUp.value.set(m[4],m[5],m[6]),a.uEye.value.copy(o.position),a.uUnproject.value.multiplyMatrices(o.matrixWorld,o.projectionMatrixInverse),a.uPixel.value.set(2/u,2/d),a.uPoint.value=Math.max(1,d/700),t.model.bind(a);let{well:g,t:_}=t.run;g?a.uWell.value.set(...g.source,g.cut(_)):a.uWell.value.set(0,0,0,0);let M=this.sunCamera,y=n;if(M.left=M.bottom=-y,M.right=M.top=y,M.near=1,M.far=y*4,M.position.copy(e).addScaledVector(a.uSun.value,y*2),M.lookAt(e),M.updateMatrixWorld(),M.updateProjectionMatrix(),a.uShadow.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),r.setRenderTarget(this.shadow),r.clear(),t.model.show(this),r.render(t.model.shadeScene,M),r.setRenderTarget(this.full),r.clear(),this.sky.render(r),r.render(this.stars,o),r.render(t.model.scene,o),t.outline?.visible&&r.render(t.outline.scene,o),g){let I=g.core(_,a.uCut.value.toArray());I>.1&&(t.horizon.scene.scale.setScalar(I),r.render(t.horizon.scene,o))}let S=a.uStressView.value>.5;S||r.render(t.solids,o),a.tDepth.value=this.full.depthTexture,a.uView.value.set(this.half.width,this.half.height),r.setRenderTarget(this.half),r.setClearColor(0,0),r.clear(),S||r.render(t.gas,o),this.merge.material.uniforms.tScene.value=this.full.texture,this.merge.material.uniforms.tPuff.value=this.half.texture,r.setRenderTarget(this.sum),this.merge.render(r);let b=this.sum,x=this.down.material.uniforms,w=this.up.material.uniforms,C=this.chain.length/2;for(let I=0;I<C;I++)x.t.value=b.texture,x.uTexel.value.set(1/b.width,1/b.height),x.uFirst.value=I?0:1,r.setRenderTarget(this.chain[I*2]),this.down.render(r),b=this.chain[I*2];for(let I=C-2;I>=0;I--)w.t.value=b.texture,w.tBase.value=this.chain[I*2].texture,w.uTexel.value.set(1/b.width,1/b.height),r.setRenderTarget(this.chain[I*2+1]),this.up.render(r),b=this.chain[I*2+1];let E=this.finish.material.uniforms;E.t.value=this.sum.texture,E.tBloom.value=b.texture,E.uExposure.value=s,r.setRenderTarget(null),r.setViewport(l,c,u,d),r.setScissor(h,p,f,v),r.setScissorTest(!0),this.finish.render(r),r.setScissorTest(!1)}},al=class{constructor(t,e,n){this.s=n,this.geometry=t,this.mesh=new Ye(t.hull),this.shade=new Ye(t.shade),this.mesh.frustumCulled=this.shade.frustumCulled=!1,this.shadeScene=new gn,this.shadeScene.add(this.shade),this.scene=new gn,this.scene.add(this.mesh),this.skin=e;let s=(c,u)=>{let d=new Ti(c,1024,u,Tn,wn);return d.needsUpdate=!0,d};this.node=s(e.nodes,e.nodeRows),this.cell=s(e.cells,e.cellRows);let r=Math.ceil(n.Q*3/1024),a=new Float32Array(r*1024*4),o=n.rest,l=n.quads;for(let c=0;c<n.Q;c++){let[u,d,h,p]=[0,1,2,3].map(f=>l[c*4+f]*3);for(let f=0;f<3;f++)a[c*12+f]=o[u+f],a[c*12+4+f]=(o[d+f]-o[u+f]+o[h+f]-o[p+f])/2,a[c*12+8+f]=(o[p+f]-o[u+f]+o[h+f]-o[d+f])/2;a[c*12+3]=n.bay[c]}this.fixed=s(a,r),this.power=new Float32Array(40).fill(1),this.gas=new Float32Array(40),this.fires=[0,1,2,3].map(()=>new ye)}show(t){this.mesh.material=[t.hullMaterial],this.shade.material=[t.depthMaterial];let{s:e,skin:n}=this,s=n.bays,r=new Uint8Array(e.bays),a=t.u.uCut.value;if(a.x!==0||a.y!==0||a.z!==0)r.fill(1);else for(let o=0;o<e.bays;o++)if(s[o])for(let l=o-1;l<=o+1;l++)l>=0&&l<e.bays&&(r[l]=1);this.triangles=0;for(let o of[this.geometry.hull,this.geometry.shade]){let l=o.userData.range;o.clearGroups();let[c,u]=l[0];for(let d=0;d<e.bays;d++)if(r[d]){let[h,p]=l[d+1];h===c+u?u+=p:(o.addGroup(c,u,0),c=h,u=p)}o.addGroup(c,u,0),o===this.geometry.hull&&(this.triangles=o.groups.reduce((d,h)=>d+h.count/3,0))}}upload(){this.node.needsUpdate=!0,this.cell.needsUpdate=!0}bind(t){t.tNode.value=this.node,t.tCell.value=this.cell,t.tFixed.value=this.fixed,t.uPower.value=this.power,t.uGas.value=this.gas;for(let e=0;e<4;e++)t.uFire.value[e].copy(this.fires[e])}dispose(){this.node.dispose(),this.cell.dispose(),this.fixed.dispose()}};var ol=class{constructor(t,{sparks:e=5e3,plates:n=1300,puffs:s=2600}={}){this.r=Pe("fx");let r=(c,u,d,h,p,f)=>{let v=new gr;v.index=c.index;for(let _ in c.attributes)v.setAttribute(_,c.attributes[_]);let m={};for(let _ in u){let M=new ar(new Float32Array(d*u[_]),u[_]);M.setUsage(Uc),v.setAttribute(_,M),m[_]=M}m.a.array.fill(1e9),v.instanceCount=d;let g=new Ye(v,new zn({glslVersion:Qn,vertexShader:h,fragmentShader:p,uniforms:t,side:cn,...f}));return g.frustumCulled=!1,{m:g,data:m,n:d,at:0,low:1/0,high:-1}},a=new Ci(2,2),o=new Ei(2,.5,2,3,1,2),l={transparent:!0,depthWrite:!1,blending:Zi,blendSrc:Vn,blendDst:Vn,blendSrcAlpha:ao,blendDstAlpha:Vn};this.sparks=r(a,{a:4,b:4,c:2},e,jd,tf,l),this.plates=r(o,{a:4,b:4,c:4,d:4},n,Kd,Qd,{}),this.puffs=r(a,{a:4,b:4,c:4,d:2},s,ef,nf,{transparent:!0,depthWrite:!1,depthTest:!1,blending:Zi,blendSrc:Vn,blendDst:Rs,blendSrcAlpha:Vn,blendDstAlpha:Rs}),this.layers=[this.sparks,this.plates,this.puffs]}clear(){for(let t of this.layers){t.data.a.array.fill(1e9),t.at=0;for(let e in t.data)t.data[e].clearUpdateRanges(),t.data[e].needsUpdate=!0;t.low=1/0,t.high=-1}this.r=Pe("fx")}put(t,e){let n=t.at++%t.n;for(let s in e){if(e[s].length!==t.data[s].itemSize)throw new Error(`effect ${s} has ${e[s].length} values`);t.data[s].array.set(e[s],n*t.data[s].itemSize)}t.low=Math.min(t.low,n),t.high=Math.max(t.high,n)}flush(){for(let t of this.layers)if(t.high>=0){for(let e in t.data){let n=t.data[e];n.clearUpdateRanges(),n.addUpdateRange(t.low*n.itemSize,(t.high-t.low+1)*n.itemSize),n.needsUpdate=!0}t.low=1/0,t.high=-1}}spark(t,e,n,s,r,a=1){this.put(this.sparks,{a:[...t,n],b:[...e,r],c:[s,a]})}plate(t,e,n,s,r=.25,a=1){let o=this.r;this.put(this.plates,{a:[...t,n],b:[...e,r],c:[o()-.5,o()-.5,o()-.5,(o()<.5?-1:1)*o.range(.15,2.6)],d:[s*o.range(.4,1.3),s*o.range(.1,.3),s*o.range(.3,1),o()]})}puff(t,e,n,s,r,a,o,l){let c=this.r;this.put(this.puffs,{a:[...t,n],b:[...e,s],c:[r,a,o,l],d:[c(),c.range(-.12,.12)]})}accrete(t,e,n){let s=this.r,[r,a,o]=t.map((h,p)=>h-n.source[p]),l=Math.hypot(r,a,o);if(l<n.core(e)||l>n.radius*1.65)return;let c=s.range(.42,.85),u=[o*.72,-a*.15,-r*.72];s()<.48&&this.put(this.plates,{a:[...t,e],b:[...u,-c],c:[s()-.5,s()-.5,s()-.5,s.range(-4,4)],d:[s.range(4,11),.18,s.range(.55,2),s()]});let d=s.range(.4,.8);this.spark(t,[r,a,o].map((h,p)=>-h/d+u[p]*.32),e,d,.48,.86)}tear(t,e,n,s,r,a,o){let l=this.r,c=h=>[l.range(-h,h),l.range(-h,h),l.range(-h,h)],u=(h,p)=>{let f=c(p);return[0,1,2].map(v=>e[v]+n[v]*h+f[v])},d=1+Math.floor((r*4+l()*2)*a);for(let h=0;h<d;h++)this.spark(t.map(p=>p+l.range(-5,5)),u(l.range(10,60+150*r),18+60*r),s+l()*.25,l.range(.8,3.6),l.range(.16,.5),a*l.range(.5,1.1));if(l()<.2+.3*r&&this.plate(t.map(h=>h+l.range(-4,4)),u(l.range(4,30+80*r),9+22*r),s,Math.pow(l(),2.2)*4.4+.7,l.range(.35,.9),a*.8),!(r<=.04)){if(l()<.42){let h=u(l.range(70,140+190*r),12),p=5+Math.floor(r*6+l()*3),f=l.range(.25,.55)*Math.min(1,.45+r);for(let v=0;v<p;v++){let m=v*l.range(.03,.055),g=c(7);this.puff(t.map((_,M)=>_+e[M]*m),h.map((_,M)=>_*(1-v*.06)+g[M]),s+m,l.range(1.6,3.8),l.range(1.6,4)+v*.5,l.range(10,20+16*r),f,1)}}if(o>.12&&l()<.55)for(let h=0;h<3;h++)this.puff(t.map((p,f)=>p-n[f]*l()*12),u(l.range(30,60+170*o),14),s+.08+l()*.8,l.range(.6,2.1),l.range(3,8),l.range(14,38),l.range(.3,.7),0)}}blast(t,e,n,s){let r=this.r,a=Math.cbrt(s/6e13),o=Math.round(34*Math.min(1.4,a));for(let l=0;l<o;l++){let c=r()*6.2832,u=r.range(-1,1),d=Math.sqrt(1-u*u),h=[u*.7,d*Math.cos(c),d*Math.sin(c)],p=r.range(.15,1)*230*a;this.puff(t.map((f,v)=>f+h[v]*r()*26*a),h.map((f,v)=>f*p+e[v]),n+.25+r()*1.1,r.range(1.6,5),r.range(8,22)*a,r.range(18,52)*a,r.range(.35,.8),0)}for(let l=0;l<o*.6;l++){let c=r()*6.2832,u=r.range(-1,1),d=Math.sqrt(1-u*u),h=[u,d*Math.cos(c),d*Math.sin(c)],p=r.range(.3,1)*120*a;this.puff([...t],h.map((f,v)=>f*p+e[v]),n+r.range(.8,2.4),r.range(5,10),r.range(20,36)*a,r.range(18,34)*a,r.range(.12,.3),2)}for(let l=0;l<o*9;l++){let c=r()*6.2832,u=r.range(-1,1),d=Math.sqrt(1-u*u),h=[u,d*Math.cos(c),d*Math.sin(c)],p=r.range(60,420)*a;this.spark([...t],h.map((f,v)=>f*p+e[v]),n+.12+r()*.9,r.range(2,7),r.range(.4,1.3),r.range(.7,1.2))}}},ll=class{constructor(t,e){this.scene=new gn,this.scene.position.set(...e.source);let n=`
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
        void main(){${o}}`,u=new Ye(a,new zn({glslVersion:Qn,vertexShader:n,fragmentShader:c,uniforms:t,...l}));return this.scene.add(u),u};s(new fr(1,80,48),`
      vec3 n=normalize(local);
      float mu=max(0.,dot(n,normalize(uEye-world)));
      float edge=exp(-mu*mu*19.);
      float angle=atan(n.y,n.x+1e-6);
      float strand=.68+.32*sin(4.*angle+2.*uTime+mu*13.);
      vec3 c=vec3(9.,3.8,1.3)*edge*strand+vec3(.44,.07,.015)*exp(-mu*mu*5.);
      o=vec4(c,1.);`),s(new Ci(5,5),`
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
      o=vec4(c*band*light,1.);`,{transparent:!0,side:cn,depthWrite:!1,blending:_r}).rotation.set(-1.42,.14,.12)}dispose(){for(let t of this.scene.children)t.geometry.dispose(),t.material.dispose()}};var xf=1150,r_=900,cl=class{constructor(t,{at:e,energy:n=15e12}){let s=t.s;this.sim=t,this.at=e,this.p=new Float64Array(s.bays),this.lit=new Float64Array(s.bays).fill(1/0),this.leak=new Float64Array(s.bays),this.volume=new Float64Array(s.bays),this.from=Array.from({length:s.bays},()=>[0,0,0]),this.flash=[],this.skin=[],this.inner=[],this.walls=[],this.middle=Array.from({length:s.bays},()=>[0,0,0,0]);for(let o=0;o<s.Q;o++){let l=s.bay[o],c=s.kind[o];if(c===xe.shell||c===xe.cap){this.skin.push(o);let u=o*3;if(c===xe.shell){this.volume[l]+=(s.centre[u+1]*s.normal[u+1]+s.centre[u+2]*s.normal[u+2])*s.area[o]/2;for(let d=0;d<3;d++)this.middle[l][d]+=s.centre[u+d]*s.area[o];this.middle[l][3]+=s.area[o]}}else c===xe.bulkhead?this.walls.push(o):this.inner.push(o)}for(let o of this.middle)for(let l=0;l<3;l++)o[l]/=o[3]||1;this.sign=new Int8Array(s.Q).fill(1);for(let o of this.skin){let l=this.middle[s.bay[o]],c=0;for(let u=0;u<3;u++)c+=(s.centre[o*3+u]-l[u])*s.normal[o*3+u];this.sign[o]=c<0?-1:1}this.gone=new Float32Array(s.Q),this.count=0;let r=0,a=1/0;this.middle.forEach((o,l)=>{let c=Math.hypot(o[0]-e[0],o[1]-e[1],o[2]-e[2]);c<a&&(a=c,r=l)}),this.first=r,this.wallTotal=new Float64Array(s.bays),this.wallGone=new Float64Array(s.bays);for(let o of this.walls)this.wallTotal[s.bay[o]]++;t.glow=.95,this.ignite(r,e,n,0)}ignite(t,e,n,s){this.p[t]+=n*.4/Math.max(1e5,Math.abs(this.volume[t])),this.flash.push({time:s,bay:t,at:[...e],energy:n}),s<this.lit[t]&&(this.lit[t]=s,this.from[t]=[...e])}charge(t,e,n){(this.later??=[]).push({bay:t,energy:e,time:n})}open(t){let{s:e,q:n,x:s}=this.sim,r=0;for(let a=0;a<4;a++){let o=t*4+a,l=e.next[o];if(l<0)continue;let c=n[o]*3,u=n[l*4+e.nextA[o]]*3;c!==u&&(r+=Math.min(1,Math.hypot(s[c]-s[u],s[c+1]-s[u+1],s[c+2]-s[u+2])/14))}return r/4}apply(t,e){let{s:n,q:s,x:r,f:a}=t,o=t.time,l=this.p;if(this.later){for(let h of this.later)if(!h.done&&o>=h.time){h.done=!0;let p=this.middle[h.bay];this.ignite(h.bay,p.slice(0,3),h.energy,o)}}if(this.count++%8===0){this.leak.fill(0);for(let h of this.skin){let p=this.gone[h]=this.open(h);this.leak[n.bay[h]]+=p*n.area[h]*.55}this.wallGone.fill(0);for(let h of this.walls)this.wallGone[n.bay[h]]+=this.open(h)>.12?1:0}let c=(h,p)=>this.lit[h]<o&&xf*(o-this.lit[h])>=Math.abs((this.middle[h][0]+this.middle[p][0])/2-this.from[h][0]);for(let h=0;h<l.length;h++)if(l[h]*=Math.exp(-e*(.12+this.leak[h]*r_/Math.max(1e5,this.volume[h]))),h+1<l.length&&this.sameHull(h)&&c(l[h]>l[h+1]?h:h+1,l[h]>l[h+1]?h+1:h)){let p=.012+(this.wallTotal[h+1]?this.wallGone[h+1]/this.wallTotal[h+1]:0),f=18e3*Math.min(1,p*1.6),v=(l[h]-l[h+1])*f*700*e/Math.max(this.volume[h],1e5),m=ae(v,-l[h+1]*.4,l[h]*.4);l[h]-=m,l[h+1]+=m*this.volume[h]/this.volume[h+1];for(let[g,_]of[[h,h+1],[h+1,h]])if(this.lit[g]<o&&this.lit[_]===1/0&&l[_]>22e4){let M=[(this.middle[h][0]+this.middle[h+1][0])/2,this.middle[g][1],this.middle[g][2]];this.lit[_]=o,this.from[_]=M,this.flash.push({time:o,bay:_,at:M,energy:l[_]*this.volume[_]/.4})}}let u=(h,p)=>{let f=h*4,v=s[f]*3,m=s[f+1]*3,g=s[f+2]*3,_=s[f+3]*3,M=r[g]-r[v],y=r[g+1]-r[v+1],S=r[g+2]-r[v+2],b=r[_]-r[m],x=r[_+1]-r[m+1],w=r[_+2]-r[m+2],C=p*.125,E=(y*w-S*x)*C,I=(S*b-M*w)*C,R=(M*x-y*b)*C;a[v]+=E,a[v+1]+=I,a[v+2]+=R,a[m]+=E,a[m+1]+=I,a[m+2]+=R,a[g]+=E,a[g+1]+=I,a[g+2]+=R,a[_]+=E,a[_+1]+=I,a[_+2]+=R},d=(h,p)=>{let f=this.from[p],v=h*3;return xf*(o-this.lit[p])-Math.hypot(n.centre[v]-f[0],n.centre[v+1]-f[1],n.centre[v+2]-f[2])};for(let h of this.skin){let p=n.bay[h];if(l[p]<2e4||this.lit[p]>o)continue;let f=d(h,p);if(f<=0)continue;let v=1+1.6*Math.exp(-f/55),m=1-this.gone[h];u(h,l[p]*v*m*m*this.sign[h]*Math.min(1,f/12))}for(let h of this.walls){let p=n.bay[h],f=p?l[p-1]*c(p-1,p)-l[p]*c(p,p-1):0;if(Math.abs(f)<2e4)continue;let v=1-this.open(h);u(h,f*v*v*(n.normal[h*3]>0?1:-1))}for(let h of this.inner){let p=n.bay[h];if(l[p]<2e4||this.lit[p]>o)continue;let f=d(h,p);if(f<=0||f>160)continue;let v=this.from[p],m=h*3,g=(n.centre[m]-v[0])*n.normal[m]+(n.centre[m+1]-v[1])*n.normal[m+1]+(n.centre[m+2]-v[2])*n.normal[m+2];u(h,l[p]*.9*Math.exp(-f/50)*(g>0?1:-1)*Math.min(1,Math.abs(g)/12))}}sameHull(t){for(let e of this.sim.s.hulls??[])if(t===e.firstBay+e.bays-1)return!1;return!0}};var hl=class{constructor(t,e,n){this.source=e,this.radius=148*n**.2,this.pull=Math.sqrt(n)*(t.N<2e3?1.32:1),this.outer=new Float64Array(t.Q),this.bayReach=new Float64Array(t.bays).fill(1/0),this.pending=[];let[s,r,a]=e;for(let o=0;o<t.Q;o++){let l=0,c=1/0,u=-1/0;for(let h=0;h<4;h++){let p=t.quads[o*4+h]*3;l=Math.max(l,Math.hypot(t.rest[p]-s,t.rest[p+1]-r,t.rest[p+2]-a)),c=Math.min(c,t.rest[p]),u=Math.max(u,t.rest[p])}let d=t.bay[o];this.bayReach[d]=Math.min(this.bayReach[d],Math.max(0,c-s,s-u)),this.outer[o]=l,l<this.radius&&this.pending.push(o)}this.pending.sort((o,l)=>this.outer[l]-this.outer[o])}cut(t){return this.radius*Me(t,.18,1.8)}core(t,e){let[n,s,r]=this.source;return e&&n*e[0]+s*e[1]+r*e[2]>e[3]?0:this.radius*.39*Me(t,0,.58)*(1-Me(t,1.55,2.3))}contains(t,e,n,s){let[r,a,o]=this.source;return(t-r)**2+(e-a)**2+(n-o)**2<s*s}apply(t,e){let{x:n,v:s,m:r,f:a,N:o,time:l}=t,[c,u,d]=this.source,h=this.radius,p=this.cut(l+e);for(;this.pending.length&&this.outer[this.pending.at(-1)]<p;)t.consume(this.pending.pop());let f=Me(l,0,.28)*(1-Me(l,.74,1.4));if(f)for(let v=0;v<o;v++){let m=v*3,g=n[m]-c,_=n[m+1]-u,M=n[m+2]-d,y=g*g+_*_+M*M;if(y>4*h*h)continue;let S=Math.sqrt(y)/h,b=1-Me(S,.5,.88),x=1-Me(S,.88,1.95),w=(b*1270+x*12)*this.pull/Math.sqrt(y+576),C=b*(4+14*(1-Me(S,.12,.6)))+2.6*x,E=b*3.1*this.pull,I=r[v]*f;a[m]+=I*(-g*w-s[m]*C+M*E),a[m+1]+=I*(-_*w-s[m+1]*C),a[m+2]+=I*(-M*w-s[m+2]*C-g*E)}}};var a_=(i,t=0)=>{let e=Math.cos(i),n=Math.sin(i),s=Math.cos(t),r=Math.sin(t);return(a,o,l)=>{let c=a*s-o*r,u=a*r+o*s;return[c*e+l*n,u,-c*n+l*e]}},ul=([,i,t])=>{let e=Math.hypot(i,t)||1;return[0,-i/e,-t/e]},vf=(i,t=1)=>Math.min(31,Math.max(20,26*Math.sqrt(4181/Math.max(1200,i.N/t)))),pe={reactor:{name:"Reactor blast",short:"Blast",movable:!0,line:"The reactor bursts amidships. Gas runs from room to room, the skin swells between its frames, then splits and vents.",hulls:[{design:"ship"}],source:[-95,4,6],end:15,camera:{yaw:.56,pitch:.17,dist:1290,target:[-20,0,0]},pace:[[-1.6,1],[-.1,1],[.02,.15],[.45,.2],[1.3,.42],[3,.62],[7,1]],glide(i,t){let e=[i.x-this.source[0],i.y*2.2,i.z*1.7],n=Math.hypot(...e)||1,s=Math.exp(-(n*n)/(330*330)),r=(9+44*s)*(1+t()*.5);return{v:[e[0]/n*r*.8+Math.sign(e[0])*5,e[1]/n*r,e[2]/n*r],w:[t.range(-.03,.03),-Math.sign(e[0])*e[2]/n*.12*s,Math.sign(e[0])*e[1]/n*.12*s]}},build(i,{energy:t}){let e=new cl(i,{at:this.source,energy:62e12*t});return e.charge(Math.max(0,e.first-3),21e12*t,2.9),e.charge(Math.min(i.s.bays-2,e.first+4),19e12*t,5.2),i.fields.push((n,s)=>e.apply(n,s)),e}},strike:{name:"Broken back",short:"Break",movable:!0,line:"A slug hits the flank. The middle goes first, the ends lag behind on their own weight, and the hull folds until the far side rips.",hulls:[{design:"ship"}],source:[10,8,122],end:16,camera:{yaw:.34,pitch:.46,dist:1480,target:[0,0,-60]},pace:[[-1.6,1],[-.1,1],[.05,.4],[1.4,.45],[4,.8],[7,1]],glide(i,t){let e=(i.x-this.source[0])/270,n=Math.exp(-e*e),s=ul(this.source),r=78*n-14,a=156*e*n/270;return{v:[-Math.sign(e)*4,s[1]*r+t.range(-3,3),s[2]*r+t.range(-3,3)],w:[t.range(-.03,.03),s[2]*a,-s[1]*a]}},build(i,{energy:t}){let[e,n,s]=this.source,{s:r}=i,a=ul(this.source),o=175e9*t,l=.8,c=[],u=0;for(let d=0;d<r.N;d++){let h=r.rest[d*3]-e,p=r.rest[d*3+1]-n,f=r.rest[d*3+2]-s,v=p*a[1]+f*a[2],m=p*p+f*f-v*v,g=Math.exp(-(h*h)/11025-m/14400)*(1-Me(v,20,430))*i.m[d];g>i.m[d]*.01&&(c.push([d,g]),u+=g)}return i.fields.push(d=>{if(d.time>2.5&&!d.touch&&(d.touch=vf(r)),d.time>l)return;let h=o/l/u*1.5708*Math.sin(d.time/l*3.1416);for(let[p,f]of c)d.f[p*3+1]+=f*h*a[1],d.f[p*3+2]+=f*h*a[2]}),null}},twist:{name:"Runaway drive",short:"Twist",line:"The stern thrusters jam and wring the hull like a cloth. Slanting folds run along the waist before the welds let go.",hulls:[{design:"ship"}],source:[-330,0,0],end:18,camera:{yaw:-.55,pitch:.2,dist:1300,target:[-150,0,0]},pace:[[-1.2,1],[2,1],[3,.6],[7,.7],[10,1]],glide(i,t){let e=i.x<-300?.42:i.x<-120?.2:-.035;return{v:[(i.x<-300?-7:2)+t.range(-1,1),i.x>-300&&i.x<-120?t.range(-8,8):0,i.x>-300&&i.x<-120?t.range(-8,8):0],w:[e,t.range(-.01,.01),t.range(-.01,.01)]}},build(i,{energy:t}){let{s:e}=i,n=[],s=[],r=0,a=0;for(let l=0;l<e.N;l++){let c=e.rest[l*3],u=e.rest[l*3+1]**2+e.rest[l*3+2]**2,d=i.m[l];c<-445?(n.push(l),r+=d*u):c>-150&&(s.push(l),a+=d*u)}let o=26e11*t;return i.fields.push(l=>{let c=o*Me(l.time,0,1.4)*(1-Me(l.time,4.2,5.4));if(!(c<=0))for(let[u,d,h]of[[n,r,c],[s,a,-c]])for(let p of u){let f=p*3,v=i.m[p]*h/d;l.f[f+1]-=v*l.x[f+2],l.f[f+2]+=v*l.x[f+1]}}),null}},collision:{name:"Slow collision",short:"Ram",line:"A ship of four million tonnes drifts into a station. The bow crumples, plates fold up and the two grind together.",hulls:[{design:"ship",at:[-655,-14,24],yaw:0,v:[62,0,0]},{design:"spine",at:[118,0,-140],yaw:1.36,pitch:.05,v:[-48,0,0]}],source:[20,0,0],end:17,camera:{yaw:.3,pitch:.78,dist:1300,target:[-120,0,-20]},pace:[[-1.2,1],[.2,1],[.8,.5],[4,.62],[8,1]],build(i){return i.glow=.42,i.touch=vf(i.s,2),null}},well:{name:"Gravity well",short:"Well",movable:!0,line:"A black hole latches onto the hull. Plates curl inward and bulkheads shear. Gas vents as the well fades.",hulls:[{design:"ship"}],source:[-86,35,110],end:9,camera:{yaw:.42,pitch:.32,dist:1360,target:[-40,0,0]},pace:[[-1.2,1],[-.12,.85],[.18,.32],[1.35,.38],[2.5,.58],[4,1]],glide(i,t){let e=this.source[0]-i.x,n=this.source[1]-i.y,s=this.source[2]-i.z,r=Math.hypot(e,n,s),a=Math.exp(-r*r/36100),o=a*56/(r+30);return{v:[e*o,n*o,s*o],w:[t.range(-.16,.16)*a,.19*a,-e*o*.004]}},makeWell(i,t){return new hl(i,this.source,t)},build(i,{energy:t}){let e=i.well=this.makeWell(i.s,t);return i.glow=.83,i.fields.push((n,s)=>e.apply(n,s)),null}}};function Os(i,t,e,n,s){i.hulls.forEach((r,a)=>{if(!r.at)return;let o=a_(r.yaw??0,r.pitch??0),l=Math.sqrt(e);for(let c=0;c<t.N;c++)if(t.body[c]===a){let u=o(t.rest[c*3],t.rest[c*3+1],t.rest[c*3+2]);for(let d=0;d<3;d++)n[c*3+d]=u[d]+r.at[d],s&&(s[c*3+d]=r.v[d]*l)}})}var _f=new WeakMap;function o_(i){let t=_f.get(i);if(t)return t;let e=i.rest,n=i.quads,s=i.Q;t=new Float64Array(s*2);for(let r=0;r<s;r++){let a=r*4,o=n[a]*3,l=n[a+1]*3,c=n[a+2]*3,u=n[a+3]*3,d=(e[l]+e[c]-e[o]-e[u])*.5,h=(e[l+1]+e[c+1]-e[o+1]-e[u+1])*.5,p=(e[l+2]+e[c+2]-e[o+2]-e[u+2])*.5,f=(e[u]+e[c]-e[o]-e[l])*.5,v=(e[u+1]+e[c+1]-e[o+1]-e[l+1])*.5,m=(e[u+2]+e[c+2]-e[o+2]-e[l+2])*.5;t[r*2]=Math.sqrt(d*d+h*h+p*p),t[r*2+1]=Math.sqrt(f*f+v*v+m*m)}return _f.set(i,t),t}function Fr(i,t){let e=0,n=0,s=0,r=0;for(let o=0;o<i.N;o+=5){let l=o*3;e+=t[l],n+=t[l+1],s+=t[l+2],r++}e/=r||1,n/=r||1,s/=r||1;let a=0;for(let o=0;o<i.N;o+=5){let l=o*3,c=t[l]-e,u=t[l+1]-n,d=t[l+2]-s;a+=c*c+u*u+d*d}return{wide:Math.sqrt(a)||1}}function l_(i,t,e){let n=0,s=0,r=0,a=0;for(let l=0;l<i.N;l+=5){let c=l*3;n+=t[c],s+=t[c+1],r+=t[c+2],a++}n/=a||1,s/=a||1,r/=a||1;let o=0;for(let l=0;l<i.N;l+=5){let c=l*3,u=t[c]-n,d=t[c+1]-s,h=t[c+2]-r;o+=u*u+d*d+h*h}return Math.sqrt(o)/e.wide}function Bs(i,t,e,n,s=0,r=!1,a,o){let l=l_(i,t,n);if(r)return{tears:s,strain:0,meanStrain:0,spread:l};let c=o_(i),u=i.Q,d=a?.cut(o)??0,h=0,p=0,f=0;for(let v=0;v<u;v++){if(d&&a.outer[v]<d)continue;let m=c[v*2],g=c[v*2+1];if(m<1e-6||g<1e-6)continue;let _=v*4,M=e[_]*3,y=e[_+1]*3,S=e[_+2]*3,b=e[_+3]*3,x=(t[y]+t[S]-t[M]-t[b])*.5,w=(t[y+1]+t[S+1]-t[M+1]-t[b+1])*.5,C=(t[y+2]+t[S+2]-t[M+2]-t[b+2])*.5,E=(t[b]+t[S]-t[M]-t[y])*.5,I=(t[b+1]+t[S+1]-t[M+1]-t[y+1])*.5,R=(t[b+2]+t[S+2]-t[M+2]-t[y+2])*.5,N=Math.abs(Math.sqrt(x*x+w*w+C*C)/m-1),P=Math.abs(Math.sqrt(E*E+I*I+R*R)/g-1),B=N>P?N:P;B>h&&(h=B),p+=B,f++}return{tears:s,strain:h,meanStrain:f?p/f:0,spread:l}}function dl(i,t,e=null){if(t<=0||!i.length)return{t,tears:e??0,strain:0,meanStrain:0,spread:1};let n=i[i.length-1];if(t>=n.t)return{t,tears:e??n.tears,strain:n.strain,meanStrain:n.meanStrain,spread:n.spread};let s=0,r=i.length-1;for(;s+1<r;){let c=s+r>>1;i[c].t<=t?s=c:r=c}let a=i[s],o=i[r],l=(t-a.t)/(o.t-a.t||1);return{t,tears:e??Math.round(a.tears+(o.tears-a.tears)*l),strain:a.strain+(o.strain-a.strain)*l,meanStrain:a.meanStrain+(o.meanStrain-a.meanStrain)*l,spread:a.spread+(o.spread-a.spread)*l}}function yf(i,t=1){if(!i?.length)return`time_s,tears,peak_strain,spread
`;if(i.length===1){let{hasSim:o,series:l}=i[0],c=["time_s,tears,peak_strain,spread"];for(let u of l)c.push(`${(u.t*t).toFixed(4)},${o?u.tears:""},${u.strain.toFixed(4)},${u.spread.toFixed(4)}`);return c.join(`
`)+`
`}let e=["time_s"];for(let o of i)e.push(`${o.tech}_tears`,`${o.tech}_peak_strain`,`${o.tech}_spread`);let n=[];for(let o of i)for(let l of o.series)n.push(l.t);n.sort((o,l)=>o-l);let s=[];for(let o of n)(!s.length||o-s[s.length-1]>1e-4)&&s.push(o);let r=i.map(o=>o.series.length?o.series[o.series.length-1].t:-1),a=[e.join(",")];for(let o of s){let l=[(o*t).toFixed(4)];for(let c=0;c<i.length;c++){let u=i[c];if(!u.series.length||o>r[c]+1/240+1e-4){l.push("","","");continue}let d=u.at(o);l.push(u.hasSim?String(d.tears):"",d.strain.toFixed(4),d.spread.toFixed(4))}a.push(l.join(","))}return a.join(`
`)+`
`}var Ur=class{constructor(t,e,n,{every:s=16}={}){this.s=t,this.def=e,this.end=e.end,this.every=s;let r=this.sim=new Fs(t,{strength:n.strength,ductility:n.ductility});Os(e,t,n.energy,r.x,r.v),r.p.set(r.x),this.gas=e.build(r,n),this.well=r.well,this.p=this.gas?Float32Array.from(this.gas.p):null,this.damageRef=Fr(t,r.x),this.history=[],this._headTick=-1,this._headSample=null,this.tape=[],this.ticks=0,this.x=new Float64Array(r.cap*3),this.q=r.q,this.N=r.N,this.origin=r.origin,this.heat=new Float32Array(r.cap),this.note()}note(){let{sim:t,tape:e,gas:n}=this,s=e.at(-1),r=this.ticks*ke;e.push({t:r,N:t.N,x:Float32Array.from(t.x.subarray(0,t.N*3)),heat:Uint8Array.from(t.heat.subarray(0,t.N),o=>o*255),p:n?Float32Array.from(n.p):null,tears:t.tears,q:s&&s.tears===t.tears?s.q:t.s.N*3<65536?Uint16Array.from(t.q):Int32Array.from(t.q)});let a=this.ticks?Bs(this.s,t.x,t.q,this.damageRef,t.tears,!1,this.well,r):{tears:0,strain:0,meanStrain:0,spread:1};this.history.push({t:r,...a})}headDamage(){return this.history.length?this.ticks%this.every===0?this.history[this.history.length-1]:(this._headTick!==this.ticks&&(this._headTick=this.ticks,this._headSample={t:this.ticks*ke,...Bs(this.s,this.sim.x,this.sim.q,this.damageRef,this.sim.tears,!1,this.well,this.ticks*ke)}),this._headSample):{t:0,tears:0,strain:0,meanStrain:0,spread:1}}damageSeries(){return!this.history.length||this.ticks%this.every===0?this.history:[...this.history,this.headDamage()]}damageAt(t){if(t<=0)return{t,tears:0,strain:0,meanStrain:0,spread:1};let e=this.ticks*ke,n=this.tearsAt(t);return t>=e-1e-6?{...this.headDamage(),t,tears:n}:dl(this.damageSeries(),t,n)}run(t){let{sim:e}=this;for(;t>0;){let n=Math.min(t,this.every-this.ticks%this.every);e.advance(n),this.ticks+=n,t-=n;let s=Math.exp(-n*ke/2.6);for(let r=0;r<e.N;r++)e.heat[r]*=s;this.ticks%this.every===0&&this.note()}}to(t,e=1/0){this.t=t;let n=performance.now(),{sim:s}=this,r=Math.min(this.end,Math.max(0,t)),a=Math.floor(r/ke)-this.ticks;this.late=!1,a>e&&(a=e,this.late=!0),a>0&&this.run(a),this.late&&(this.t=this.ticks*ke);let o=Math.max(0,Math.min(r,this.t)),l=this.ticks*ke;if(this.replayed=o<l-1e-6,this.replayed)this.play(o);else{let c=Math.min(ke,o-l),u=s.N*3;for(let d=0;d<u;d++)this.x[d]=s.x[d]+s.v[d]*c;this.q=s.q,this.N=s.N,this.heat.set(s.heat.subarray(0,s.N)),this.p&&this.p.set(this.gas.p),this.tears=s.tears}this.cost=performance.now()-n}play(t){let{tape:e,every:n}=this,s=n*ke,r=Math.min(e.length-1,Math.floor(t/s)),a=e[r],o=e[r+1]??this.live(),l=o===a?0:Math.min(1,(t-a.t)/(o.t-a.t||1)),c=this.sim.parent,u=o.N,d=this.x,h=e[r-1]??a,p=e[r+2]??o;for(let f=0;f<u;f++){let v=f;for(;v>=a.N;)v=c[v];let m=v;for(;m>=h.N;)m=c[m];for(let g=0;g<3;g++){let _=a.x[v*3+g],M=o.x[f*3+g],y=(M-h.x[m*3+g])*.5,S=f<p.N?(p.x[f*3+g]-_)*.5:M-_,b=l*l,x=b*l;d[f*3+g]=(2*x-3*b+1)*_+(x-2*b+l)*y+(3*b-2*x)*M+(x-b)*S}this.heat[f]=(f<a.N?a.heat[f]+(o.heat[f]-a.heat[f])*l:o.heat[f]*l)/255}if(this.p){let f=a.p,v=o.p;for(let m=0;m<this.p.length;m++)this.p[m]=f[m]+(v[m]-f[m])*l}this.N=u,this.q=o.q,this.tears=t<=0?0:this.tearsAt(t)}tearsAt(t){let e=this.sim.events,n=0,s=e.length;for(;n<s;){let r=n+s>>1;e[r].time<=t+1e-9?n=r+1:s=r}return n}live(){let{sim:t,gas:e}=this;return{t:this.ticks*ke,N:t.N,x:t.x,tears:t.tears,heat:Uint8Array.from(t.heat.subarray(0,t.N),n=>n*255),p:e?e.p:null,q:t.q}}get pose(){return this}bytes(){let t=0,e=null;for(let n of this.tape)t+=n.x.byteLength+n.heat.byteLength+(n.p?n.p.byteLength:0),n.q!==e&&(t+=n.q.byteLength),e=n.q;return t}},fl=class extends Ur{constructor(t,e,n){super(t,e,n,{every:30}),this.ready=0}bake(t){let e=performance.now(),n=Math.round(this.end/ke);for(;this.ticks<n&&performance.now()-e<t;)this.run(Math.min(30,n-this.ticks));return this.ready=this.ticks/n,this.ready>=1}to(t){this.t=t;let e=performance.now();this.play(Math.min(this.end-.001,Math.max(0,t))),this.late=!1,this.cost=performance.now()-e}},pl=class{constructor(t,e,n){this.s=t,this.def=e,this.run=n;let s=Pe("lamps"),r=e.source,a=Array.from({length:t.bays},()=>[0,0,0,0]);for(let o=0;o<t.Q;o++){let l=a[t.bay[o]];for(let c=0;c<3;c++)l[c]+=t.centre[o*3+c];l[3]++}this.mid=a.map(o=>o.slice(0,3).map(l=>l/(o[3]||1))),this.dark=this.mid.map((o,l)=>{let c=t.hulls.length>1&&l>=t.hulls[1].firstBay,u=e.hulls.length>1?Math.abs(c?o[0]:o[0]-600):Math.abs(o[0]-r[0]);return(e.hulls.length>1?1+u/190:u/330+.12)+s()*1.6+0}),this.scorch=new Float32Array(t.N),this.seed=this.dark.map(()=>s()*50),this.flashes=null}list(){let t=this.run.gas;return t?t.flash:this.flashes?this.flashes:this.def.name==="Reactor blast"?this.flashes=[{time:.02,at:this.def.source,energy:6e13},{time:2.9,at:[-370,0,0],energy:24e12},{time:5.2,at:[310,0,0],energy:3e13}]:this.flashes=[]}lights(t,e,n){let{s}=this;e.forEach(o=>o.set(0,0,0,0));let r=[];for(let o of this.list()){let l=t-o.time;if(l<0)continue;let c=Math.cbrt(o.energy/6e13),u=(260*Math.exp(-l/.22)+70*Math.exp(-l/1.5)+13*Math.exp(-l/5.5))*c*(.86+.14*Math.sin(l*31+o.time*9)*Math.sin(l*13));r.push([u,o.at])}let a=this.hit(t);a&&r.push(a),r.sort((o,l)=>l[0]-o[0]),r.slice(0,4).forEach(([o,l],c)=>e[c].set(l[0],l[1],l[2],o));for(let o=0;o<s.bays&&o<40;o++){let l=t-this.dark[o],c=this.seed[o];n[o]=t<0?1:l>0?0:l>-.9?Math.sin(t*47+c)*Math.sin(t*23+c*2)>.1?.85:.12:1}this.flash=r.length?r[0][0]:0}hit(t){if(this.run.well)return[this.run.well.core(t)*.32,this.def.source];if(this.def.name==="Broken back"&&t>0&&t<4)return[150*Math.exp(-t/.25)+14*Math.exp(-t/1.3),this.def.source.map((s,r)=>r?s*1.25:s)];let e=this.run.sim?.hitAt??this.run.hitAt,n=this.run.sim?.firstHit??this.run.contact;if(this.def.hulls.length>1&&e&&t>n){let s=t-n;return[26*Math.exp(-s/3.5)*(.6+.4*Math.sin(t*37)*Math.sin(t*61)),e]}return null}soot(t){let{s:e,scorch:n}=this,s=this.def.name==="Reactor blast"?165:this.def.name==="Broken back"?70:0;if(!s)return n;let r=this.list().slice(0,6);for(let a=0;a<e.N;a++){let o=0;for(let l of r){let c=t-l.time;if(c<=0)continue;let u=s*Math.cbrt(l.energy/6e13),d=(e.rest[a*3]-l.at[0])**2+(e.rest[a*3+1]-l.at[1])**2+(e.rest[a*3+2]-l.at[2])**2;o=Math.max(o,Math.exp(-d/(u*u))*Me(c,0,1.4))}if(s===70&&t>0){let l=this.def.source;o=Math.exp(-((e.rest[a*3]-l[0])**2+(e.rest[a*3+1]-l[1])**2+(e.rest[a*3+2]-l[2])**2)/5200)*Me(t,0,.5)}n[a]=o}return n}};var Ie=(...i)=>new X(...i),ml=class{constructor(t,e,{energy:n=1,strength:s=1,bent:r=!1,seed:a="chunks"}){this.s=t,this.def=e,this.bent=r,this.end=e.end,this.energy=n,this.well=e.makeWell?.(t,n),this.well&&(this.flex=Math.pow(n/(r?s:1),.25));let o=this.r=Pe(a+e.name),l=t.hulls;this.parts=[],this.chunkOf=new Int16Array(t.Q),l.forEach((_,M)=>{let S=[-.31,-.12,.075,.27].map(w=>(w+o.range(-.02,.02))*_.length),b=o.range(.2,.5)*(o()<.5?-1:1),x=new Map;for(let w=_.firstQuad;w<_.firstQuad+_.quads.length/4;w++){let[C,E,I]=[0,1,2].map(q=>t.centre[w*3+q]),R=0;for(;R<4&&C+b*E-.2*I>S[R];)R++;let N=E>24?3:I<-36?1:I>36?2:0,P=r&&e.glide&&e.short!=="Blast",B=P?S.filter(q=>e.source[0]>q).length+(e.short==="Twist"?1:0):-1,V=P?R===B?R*4+N:R*4:R===0?N===3?1:0:R===4?N===2?18:17:R===2?R*4+N:R*4+(N===3?3:N===1?1:0);x.has(V)||(x.set(V,this.parts.length),this.parts.push({hull:M,col:R,quads:0,min:Ie(1e9,1e9,1e9),max:Ie(-1e9,-1e9,-1e9),mass:0,nodes:[]}));let G=x.get(V),j=this.parts[G];this.chunkOf[w]=G,j.quads++,j.mass+=t.quadMass[w],j.min.min(Ie(C,E,I)),j.max.max(Ie(C,E,I))}});let c=new Map,u=[],d=[];this.q=new Int32Array(t.Q*4);for(let _=0;_<t.Q*4;_++){let M=t.quads[_],y=this.chunkOf[_>>2],S=M*256+y;c.has(S)||(c.set(S,u.length),u.push(M),d.push(y),this.parts[y].nodes.push(u.length-1)),this.q[_]=c.get(S)}this.N=u.length,this.origin=Int32Array.from(u),this.home=Int16Array.from(d),this.x=new Float64Array(this.N*3),this.heat=new Float32Array(this.N);let h=new Map;u.forEach((_,M)=>{h.has(_)||h.set(_,[]),h.get(_).push(M)}),this.edge=new Float32Array(this.N).fill(1e6),this.other=new Int16Array(this.N).fill(-1);let p=[];for(let _ of h.values())if(_.length>1)for(let M of _)this.edge[M]=0,this.other[M]=d[_.find(y=>y!==M)],p.push(M);let f=Array.from({length:this.N},()=>new Set);for(let _=0;_<t.Q;_++)for(let M=0;M<4;M++){let y=this.q[_*4+M],S=this.q[_*4+(M+1)%4];f[y].add(S),f[S].add(y)}for(let _=0;_<p.length;_++){let M=p[_];if(!(this.edge[M]>130))for(let y of f[M]){let S=u[M]*3,b=u[y]*3,x=this.edge[M]+Math.hypot(...[0,1,2].map(w=>t.rest[S+w]-t.rest[b+w]));x<this.edge[y]-.5&&(this.edge[y]=x,this.other[y]=this.other[M],p.push(y))}}let v=Ie(...e.source),m=1200,g=_=>{let M=0,y=0;for(let S=0;S<t.Q;S++)this.parts[this.chunkOf[S]].col===_&&(M+=t.centre[S*3],y++);return M/(y||1)};for(let _ of this.parts){_.center=_.min.clone().add(_.max).multiplyScalar(.5);let M=_.max.clone().sub(_.min).divideScalar(m);_.radius=M.length()*m*.5;let y=Math.max(.15,M.x*.78+M.z*.95+M.y*.42),S=_.center.clone().sub(v),b=S.length()/m,x=S.clone();x.y*=2.1,x.z*=1.45,x.normalize();let w=Ie(o.range(-.24,.24),o.range(-.24,.24),o.range(-.24,.24));if(w.addScaledVector(x,-w.dot(x)),_.dir=x.clone().add(w).normalize(),_.dist=b*m,_.drift=_.dir.clone().multiplyScalar(m*n*o.range(.046,.078)/(.38+b*1.45)/y),_.axis=Ie(o()-.5,o()-.5,o()-.5).normalize(),_.spin=o.range(.14,.32)/y,_.start=r?.06+_.dist/1100+o.range(0,.12):.064+b*.24+o.range(.024,.121),_.bendAxis=Ie(0,o.range(-1,1),o.range(-1,1)).normalize(),_.bend=o.range(.5,1)*(o()<.5?-1:1)*Math.min(1.4,n)*.0011/Math.sqrt(s),_.wring=o.range(-1,1)*.0015*Math.min(1.5,n)/Math.sqrt(s),this.well){let C=this.flex,E=e.glide(_.center,o);_.drift.set(...E.v).multiplyScalar(C),_.axis.set(...E.w),_.spin=_.axis.length()*C,_.axis.normalize()}else if(r&&e.glide){let C=Math.sqrt(n/s),E=e.glide(e.short==="Blast"?_.center:Ie(g(_.col),_.center.y,_.center.z),o);_.pivot=e.short==="Blast"?_.center:Ie(g(_.col),0,0),_.arm=_.center.clone().sub(_.pivot),_.drift.set(...E.v).multiplyScalar(C);let I=Math.hypot(...E.w)||1e-6;_.axis.set(...E.w).divideScalar(I),_.spin=I*C}_.pos=Ie(),_.rot=new en}this.power=1,this.history=[{t:0,tears:0,strain:0,meanStrain:0,spread:1}],this.maxSampled=0,this.damageRef=null,this._tip=null,this._cur=null,e.hulls.length>1&&this.collide()}collide(){let{s:t,def:e,parts:n}=this,s=1/60,r=new Float64Array(t.N*3),a=this.rate=30;Os(e,t,1,r);let o=Math.sqrt(this.energy),l=e.hulls.map((f,v)=>{let m=n.filter(y=>y.hull===v),g=t.hulls[v],_=[0,0,0].map((y,S)=>Ie(r[(g.firstNode+0)*3],r[g.firstNode*3+1],r[g.firstNode*3+2]).getComponent(S)),M=new en().setFromAxisAngle(Ie(0,1,0),f.yaw??0).multiply(new en().setFromAxisAngle(Ie(0,0,1),f.pitch??0));return{own:m,at:Ie(...f.at),v:Ie(...f.v).multiplyScalar(o),rot:M}}),c=n.map(f=>f.nodes.filter((v,m)=>m%(t.N>3e3?4:2)===0).map(v=>Ie(...[0,1,2].map(m=>t.rest[this.origin[v]*3+m])).sub(f.center)));for(let f of l)for(let v of f.own)v.body=f,v.p=v.center.clone().applyQuaternion(f.rot).add(f.at),v.o=f.rot.clone(),v.v=f.v.clone(),v.w=Ie(),v.I=.4*v.mass*v.radius*v.radius;this.frames=[];let u=!1,d=34,h=Ie(),p=Ie();for(let f=0;f<=this.end*60;f++){if(f%2===0){let M=new Float32Array(n.length*7);n.forEach((y,S)=>M.set([y.p.x,y.p.y,y.p.z,y.o.x,y.o.y,y.o.z,y.o.w],S*7)),this.frames.push(M)}let v=new Map,m=M=>(Math.floor(M.x/d)+500)*1e6+(Math.floor(M.y/d)+500)*1e3+Math.floor(M.z/d)+500,g=c.map((M,y)=>M.map(S=>S.clone().applyQuaternion(n[y].o).add(n[y].p)));n.forEach((M,y)=>{if(M.hull===1)for(let S of g[y]){let b=m(S);v.has(b)||v.set(b,[]),v.get(b).push([y,S])}});let _=new Map;if(n.forEach((M,y)=>{if(M.hull===0)for(let S of g[y])for(let b=-1;b<2;b++)for(let x=-1;x<2;x++)for(let w=-1;w<2;w++){let C=v.get(m(h.set(S.x+b*d,S.y+x*d,S.z+w*d)));if(C)for(let[E,I]of C){let R=I.distanceTo(S);if(R<d){let N=_.get(y*99+E)??{i:y,j:E,n:Ie(),p:Ie(),k:0,deep:0};N.n.add(p.subVectors(I,S).divideScalar(R+.01)),N.p.add(S),N.k++,N.deep=Math.max(N.deep,d-R),_.set(y*99+E,N)}}}}),_.size&&!u){u=!0,this.contact=f*s;let M=[..._.values()][0],y=M.p.clone().divideScalar(M.k);this.hitAt=y.toArray();for(let S of n){let b=S.p.clone().sub(y),x=b.length();if(S.start=this.contact+x/2600,x<520){let w=this.bent?.2:1;S.v.addScaledVector(b.normalize(),26*w*o*(1-x/520)*(1+this.r())),S.w.copy(S.axis).multiplyScalar(.22*w*(1-x/520))}}}for(let M of _.values()){let y=n[M.i],S=n[M.j],b=M.n.normalize(),x=M.p.divideScalar(M.k),w=x.clone().sub(y.p),C=x.clone().sub(S.p),E=S.v.clone().add(p.crossVectors(S.w,C)).sub(y.v).sub(h.crossVectors(y.w,w)),I=E.dot(b),R=w.clone().cross(b),N=C.clone().cross(b),P=1/y.mass+1/S.mass+R.lengthSq()/y.I+N.lengthSq()/S.I,B=Math.min(M.deep,2.5)*.25/(1/y.mass+1/S.mass);if(y.p.addScaledVector(b,-B/y.mass),S.p.addScaledVector(b,B/S.mass),I<0){let V=-(this.bent?1:1.42)*I/P;y.v.addScaledVector(b,-V/y.mass),S.v.addScaledVector(b,V/S.mass),y.w.addScaledVector(R,-V/y.I),S.w.addScaledVector(N,V/S.I)}if(this.bent){let V=p.copy(y.v).multiplyScalar(y.mass).addScaledVector(S.v,S.mass).divideScalar(y.mass+S.mass);y.v.lerp(V,.05),S.v.lerp(V,.05),y.w.multiplyScalar(.985),S.w.multiplyScalar(.985)}}for(let M of n){M.p.addScaledVector(M.v,s);let y=M.w.length();y>1e-6&&M.o.premultiply(new en().setFromAxisAngle(p.copy(M.w).divideScalar(y),y*s))}}}move(t){let{parts:e,frames:n,bent:s}=this;if(n){let r=ae(t*this.rate,0,n.length-1.001),a=Math.floor(r),o=r-a,l=n[a],c=n[a+1],u=new en;e.forEach((d,h)=>{let p=h*7;d.pos.set(...[0,1,2].map(f=>l[p+f]+(c[p+f]-l[p+f])*o)),d.rot.set(l[p+3],l[p+4],l[p+5],l[p+6]).slerp(u.set(c[p+3],c[p+4],c[p+5],c[p+6]),o)});return}for(let r of e){let a=Math.max(0,t-r.start);if(this.well){let o=Me(a,0,1.35)+.052*Math.max(0,a-1.35);r.rot.setFromAxisAngle(r.axis,r.spin*o),r.pos.copy(r.center).addScaledVector(r.drift,o)}else if(s){let o=a-.9*(1-Math.exp(-a/.9));r.rot.setFromAxisAngle(r.axis,r.spin*o),r.pos.copy(r.arm).applyQuaternion(r.rot).add(r.pivot).addScaledVector(r.drift,o)}else{let o=1-Math.exp(-a*15);r.pos.copy(r.center).addScaledVector(r.drift,o*1.02+a*.36),r.rot.setFromAxisAngle(r.axis,r.spin*(o*.65+a*.85))}}}evalPose(t){this.move(t);let{s:e,x:n,parts:s,home:r,origin:a,N:o,bent:l,edge:c,other:u,heat:d}=this,h=e.rest,p=this.def.source,f=s.map(v=>{let{x:m,y:g,z:_,w:M}=v.rot;return[1-2*(g*g+_*_),2*(m*g-_*M),2*(m*_+g*M),2*(m*g+_*M),1-2*(m*m+_*_),2*(g*_-m*M),2*(m*_-g*M),2*(g*_+m*M),1-2*(m*m+g*g),v.pos.x,v.pos.y,v.pos.z]});for(let v=0;v<o;v++){let m=s[r[v]],g=m.center,_=a[v]*3,M=f[r[v]],y=v*3,S=h[_]-g.x,b=h[_+1]-g.y,x=h[_+2]-g.z,w=t-m.start;if(d[v]=c[v]<2&&w>0?Math.exp(-w/2.6)*(this.def.short==="Blast"?.95:.5):0,this.well&&(d[v]*=Math.exp(-m.dist*m.dist/6e4)),l){let R=this.shape(h,_,m,t,c[v],S,b,x,p);S=R[0],b=R[1],x=R[2]}let C=M[0]*S+M[1]*b+M[2]*x+M[9],E=M[3]*S+M[4]*b+M[5]*x+M[10],I=M[6]*S+M[7]*b+M[8]*x+M[11];if(l&&c[v]<120&&u[v]>=0){let R=u[v],N=f[R],P=s[R].center,B=S+g.x-P.x,V=b+g.y-P.y,G=x+g.z-P.z,j=N[0]*B+N[1]*V+N[2]*G+N[9],q=N[3]*B+N[4]*V+N[5]*G+N[10],K=N[6]*B+N[7]*V+N[8]*G+N[11],F=Math.hypot(j-C,q-E,K-I),O=.5*Math.exp(-c[v]/42)*(1-Me(F,16,52));C+=(j-C)*O,E+=(q-E)*O,I+=(K-I)*O}n[y]=C,n[y+1]=E,n[y+2]=I}}to(t){this.t=t;let e=Math.max(0,t),n=performance.now();this.evalPose(e),this.cost=performance.now()-n,this.recordDamage(e)}recordDamage(t){if(!this.damageRef){if(t<=0){this.damageRef=Fr(this.s,this.x),this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return}this.evalPose(0),this.damageRef=Fr(this.s,this.x),this.evalPose(t)}if(t<=0){this._cur={t:0,tears:0,strain:0,meanStrain:0,spread:1};return}let e=.15;if(t>this.maxSampled&&t-this.maxSampled>.35){let s=this.maxSampled;for(;;){let a=s<3||this.contact!=null&&Math.abs(s-this.contact)<2?this.bent?.2:.15:this.bent?.45:.35;if(s+=a,s>=t-.05)break;this.evalPose(s),this.history.push({t:s,...Bs(this.s,this.x,this.q,this.damageRef,0,!this.bent,this.well,s)})}this.evalPose(t)}let n={t,...Bs(this.s,this.x,this.q,this.damageRef,0,!this.bent,this.well,t)};this._cur=n,t>this.maxSampled&&(t>=this.maxSampled+e||t>=this.end-.001||this.history.length===1?(this.history.push(n),this.maxSampled=t,this._tip=null):this._tip=n)}damageSeries(){return this._tip&&this._tip.t>this.maxSampled?[...this.history,this._tip]:this.history}damageAt(t){return t<=0?{t,tears:0,strain:0,meanStrain:0,spread:1}:this._cur&&Math.abs(t-this._cur.t)<1e-6?this._cur:dl(this.damageSeries(),t,0)}shape(t,e,n,s,r,a,o,l,c){let u=t[e]-c[0],d=t[e+1]-c[1],h=t[e+2]-c[2],p=Math.hypot(u,d,h);if(this.well){let E=.48*this.flex*Me(s,.06,1.25)*(1-Me(p/this.well.radius,.45,1.48));return[a-E*(u-.24*h),o-E*d,l-E*(h+.24*u)]}let f=this.frames?ae((s-(this.contact??99))*.5,0,1)*Math.exp(-n.dist/500):1,v=Me(s-(this.frames?n.start??99:p/520),0,1.9)*(this.frames?f*.8:1);if(v<=0)return[a,o,l];let m=n.bend*a*a*v*(this.frames?1.2:1),g=n.wring*a*v,_=Math.cos(g),M=Math.sin(g),y=o*_-l*M+n.bendAxis.y*m,S=o*M+l*_+n.bendAxis.z*m,b=Math.hypot(t[e+1],t[e+2])+1,x=Math.exp(-r/46)*v*(9+15*Math.sin(t[e+1]*.043+t[e+2]*.037+n.dist)),w=this.frames||this.def.short!=="Blast"?0:Math.exp(-p*p/30625)*40*v;y+=t[e+1]/b*(x+w),S+=t[e+2]/b*(x+w);let C=Math.exp(-r/34)*v*4.5;return[a+Math.sin(t[e+1]*.075+t[e]*.05)*C,y+Math.sin(t[e]*.07+t[e+2]*.05)*C,S+Math.sin(t[e]*.062+t[e+1]*.07)*C]}get pose(){return this}bytes(){return this.parts.length*32}};var Mf=[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]],c_=["Outer hull","Deck","Keel web","Bulkhead","End cap"],Sf=new xr,h_=new ee,ts=new X,Hn=new X,Or=new X,ih=new X,Br=new X,sh=new X,gl=new Ln;function rh(i,t,e){let n=i[t*3]-i[e*3],s=i[t*3+1]-i[e*3+1],r=i[t*3+2]-i[e*3+2];return Math.sqrt(n*n+s*s+r*r)}function u_(i,t){if(!i?.length)return 1/0;let e=0,n=i.length;for(;e<n;){let s=e+n>>1;i[s].other<t?e=s+1:n=s}return e<i.length?i[e].time:1/0}function bf(i,t,e){let n=i.s.N,s=i.events,r=i.parent,a=t;for(;a>=n&&u_(s,a)>e+1e-6;){let o=r[a];if(o<0)break;a=o}return a}function Af(i,t,e,n,s=[0,0,0,0],r=6,a=!1){let{s:o,run:l,skin:c}=i,u=l.x,d=l.q,h=o.rest,p=o.quads,f=o.Q;Sf.setFromCamera(h_.set(e,n),t);let v=Sf.ray,m=v.origin,g=r*r,_=s[0]*s[0]+s[1]*s[1]+s[2]*s[2]>.5,M=l.well?.cut(l.t)??0,y=new Uint8Array(o.bays);if(_)y.fill(1);else if(c?.bays){for(let w=0;w<o.bays;w++)if(c.bays[w])for(let C=w-1;C<=w+1;C++)C>=0&&C<o.bays&&(y[C]=1)}let S=(w,C,E,I,R,N,P)=>{if(!_&&!M||(Yn.getBarycoord(ts,R,N,P,Hn),!Number.isFinite(Hn.x)))return!1;let B=p[w*4+C]*3,V=p[w*4+E]*3,G=p[w*4+I]*3,j=Hn.x*h[B]+Hn.y*h[V]+Hn.z*h[G],q=Hn.x*h[B+1]+Hn.y*h[V+1]+Hn.z*h[G+1],K=Hn.x*h[B+2]+Hn.y*h[V+2]+Hn.z*h[G+2];return j*s[0]+q*s[1]+K*s[2]>s[3]||M>0&&l.well.contains(j,q,K,M)},b=null,x=1/0;l.well&&(gl.center.fromArray(l.well.source),gl.radius=l.well.core(l.t,s),gl.radius>.1&&v.intersectSphere(gl,ts)&&(x=ts.distanceToSquared(m)));for(let w=0;w<f;w++){let C=o.kind[w];if(C!==xe.shell&&C!==xe.cap&&(a||!y[o.bay[w]]))continue;let E=w*4,I=d[E]*3,R=d[E+1]*3,N=d[E+2]*3,P=d[E+3]*3;if(Or.set(u[I],u[I+1],u[I+2]),ih.set(u[R],u[R+1],u[R+2]),Br.set(u[N],u[N+1],u[N+2]),sh.set(u[P],u[P+1],u[P+2]),v.intersectTriangle(Or,ih,Br,!1,ts)){let B=ts.distanceToSquared(m);B>=g&&B<x&&!S(w,0,1,2,Or,ih,Br)&&(x=B,b=w)}if(v.intersectTriangle(Or,Br,sh,!1,ts)){let B=ts.distanceToSquared(m);B>=g&&B<x&&!S(w,0,2,3,Or,Br,sh)&&(x=B,b=w)}}return b}function kr(i,t,e=1200){if(!i||t==null||t<0||t>=i.s.Q)return null;let{s:n,def:s,run:r,tech:a}=i,o=r.x,l=r.q,c=r.sim??null,u=!!c,d=r.t??0,h=n.kind[t],p=c_[h]??"Plate",f=n.hulls??[{design:n.design??"ship",firstQuad:0,firstBay:0,bays:n.bays}],v=f[0];for(let _t=f.length-1;_t>=0;_t--)if(t>=(f[_t].firstQuad??0)){v=f[_t];break}let m=f.length>1?v.design==="spine"?"Station":"Ship":null,g=n.bay[t]-(v.firstBay??0)+1,_=`${m?m+" \xB7 ":""}${p} \xB7 Bay ${g}`,M=t*4,y=l[M],S=l[M+1],b=l[M+2],x=l[M+3],w=(o[y*3]+o[S*3]+o[b*3]+o[x*3])*.25,C=(o[y*3+1]+o[S*3+1]+o[b*3+1]+o[x*3+1])*.25,E=(o[y*3+2]+o[S*3+2]+o[b*3+2]+o[x*3+2])*.25,I=s.hulls.length>1&&(r.sim?.hitAt??r.hitAt),R=r.sim?.firstHit??r.contact??1/0,N=I&&d>=R?I:s.source,P=Math.hypot(w-N[0],C-N[1],E-N[2])*(e/1200),B=r.well?"From well":s.short==="Blast"?"From blast":s.short==="Twist"?"From source":"From impact",V=c?c.tear0??c.tear:null,G=0,j=0,q=0,K=0,F=null,O=null,tt=0,W=null,rt=0,it=null,H=d>0&&(u||r.bent);for(let _t=0;_t<6;_t++){let Ht=t*6+_t,Nt=Mf[_t][0],qt=Mf[_t][1],me=u?c.L0[Ht]:rh(n.rest,n.quads[M+Nt],n.quads[M+qt]);if(me<1e-6)continue;let Qt=null;if(u){let kt=c.y0[Ht];(O===null||kt<O)&&(O=kt),Qt=Math.max(1e-6,V[Ht]-1),_t<4&&(W===null||Qt<W)&&(W=Qt)}if(!H)continue;let k=rh(o,l[M+Nt],l[M+qt]),re=k/me-1,It=Math.abs(re);if(It>j&&(j=It,G=re),re>q&&(q=re),-re>K&&(K=-re),u&&re>0){let kt=re/Qt;kt>tt&&(tt=kt,rt=re,it=Qt)}}u&&(it!==null&&tt>=.25?(G=rt,F=it):K>q?(G=-K,F=W??.2):(G=q,F=W??.2));let Q=u&&d>0&&(c.yieldAt?c.yieldAt[t]>=0&&c.yieldAt[t]<=d+1e-6:O!==null&&j>O),dt=0,ut=0,lt=0,ft=(_t,Ht)=>_t===Ht||d<=0?!1:u?bf(c,_t,d)!==bf(c,Ht,d):rh(o,_t,Ht)>.05;for(let _t=0;_t<4;_t++){let Ht=M+_t,Nt=n.next[Ht];if(Nt<0)continue;dt++;let qt=l[Ht],me=l[Nt*4+n.nextA[Ht]],Qt=l[M+(_t+1&3)],k=l[Nt*4+n.nextB[Ht]],re=ft(qt,me),It=ft(Qt,k);(re||It)&&ut++,re&&It&&lt++}let wt=0;d>0&&r.heat&&(wt=ae(Math.max(r.heat[y],r.heat[S],r.heat[b],r.heat[x]),0,1));let ct="Intact",Lt="intact",Bt=null;u?(dt>0&&lt===dt?(ct="Detached",Lt="detached",tt=1):ut>0?(ct="Torn",Lt="torn",tt=1):Q&&(ct="Yielded",Lt="yielded"),tt=ae(tt,0,1)):r.bent?(d>0&&ut>0?(ct="Section seam",Lt="bent"):j>.003&&(ct="Bent",Lt="bent"),Bt="Bent pre-cut sections \u2014 switch to Live plates or Baked for yield and fracture."):(d>0&&ut>0&&(ct="Section seam",Lt="intact"),Bt="Rigid pre-cut blocks \u2014 switch to Live plates or Baked for strain and fracture.");let se=r.well&&r.well.outer[t]<r.well.cut(d);return se&&(ct="Consumed",Lt="detached",Bt="The whole plate has fallen into the well. Rewind to inspect it."),{index:t,id:t+1,total:n.Q,tech:a,kind:h,kindLabel:p,bodyLabel:m,bay:g,zone:_,hasSim:u,bent:!!r.bent,strain:G,stretch:q,compress:K,tearLimit:F,tearRatio:tt,yieldLimit:O,yielded:Q,tornSeams:ut,openSeams:lt,joinedSeams:dt,heat:wt,distance:P,distLabel:B,status:ct,statusKey:Lt,note:Bt,consumed:se,section:r.chunkOf?r.chunkOf[t]+1:null}}var ah=4,wf=ah*4,d_=`precision highp float;
uniform mat4 viewMatrix,projectionMatrix;
in vec3 position,rest;
out vec3 vRest;
void main(){
  vRest=rest;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,f_=`precision highp float;
${il}
uniform vec3 uColor;
in vec3 vRest;
out vec4 o;
void main(){
  if(clipped(vRest))discard;
  o=vec4(uColor,1.);
}`,xl=class{constructor(t,e){this.pos=new Float32Array(wf*3),this.rest=new Float32Array(wf*3);let n=this.geometry=new De;n.setAttribute("position",new Ce(this.pos,3)),n.setAttribute("rest",new Ce(this.rest,3)),this.uColor={value:new X(.45,.94,1)},this.material=new zn({glslVersion:Qn,vertexShader:d_,fragmentShader:f_,uniforms:{uCut:t,uWell:e,uColor:this.uColor},depthTest:!0,depthWrite:!1}),this.line=new or(n,this.material),this.line.frustumCulled=!1,this.scene=new gn,this.scene.add(this.line),this.visible=!1}update(t,e,n,s=!1){let{s:r,run:a}=t;if(e==null||e<0||e>=r.Q){this.visible=!1;return}let o=a.x,l=a.q,c=r.rest,u=r.quads,d=e*4,h=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],p=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],f=0,v=0,m=0;for(let N=0;N<4;N++){let P=l[d+N]*3,B=u[d+N]*3;h[N][0]=o[P],h[N][1]=o[P+1],h[N][2]=o[P+2],p[N][0]=c[B],p[N][1]=c[B+1],p[N][2]=c[B+2],f+=h[N][0]*.25,v+=h[N][1]*.25,m+=h[N][2]*.25}let g=h[2][0]-h[0][0],_=h[2][1]-h[0][1],M=h[2][2]-h[0][2],y=h[3][0]-h[1][0],S=h[3][1]-h[1][1],b=h[3][2]-h[1][2],x=_*b-M*S,w=M*y-g*b,C=g*S-_*y,E=Math.hypot(x,w,C)||1;x/=E,w/=E,C/=E,(n.x-f)*x+(n.y-v)*w+(n.z-m)*C<0&&(x=-x,w=-w,C=-C);let I=r.kind[e]===xe.shell||r.kind[e]===xe.cap?2.2:1.1,R=0;for(let N=0;N<4;N++){let P=h[N],B=h[N+1&3],V=p[N],G=p[N+1&3];for(let j=0;j<ah;j++){let q=j/ah,K=1-q;this.pos[R]=P[0]*K+B[0]*q+x*I,this.pos[R+1]=P[1]*K+B[1]*q+w*I,this.pos[R+2]=P[2]*K+B[2]*q+C*I,this.rest[R]=V[0]*K+G[0]*q,this.rest[R+1]=V[1]*K+G[1]*q,this.rest[R+2]=V[2]*K+G[2]*q,R+=3}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.rest.needsUpdate=!0,s?this.uColor.value.set(1,1,1):this.uColor.value.set(.48,.96,1),this.visible=!0}hide(){this.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose()}};function Tf(i,t,e){t.orbitAuto?(i.yaw+=e*2*Math.PI/30,i.turnTime+=e):!i.held&&i.angle==="quarter"&&t.playing&&t.pace==="cinematic"&&(i.idle+=e)}function Ef(i,t,e,n,s){let r=new X(0,1,0).cross(e).normalize(),a=e.clone().cross(r),o=new X,l=Math.tan(n*Math.PI/360),c=l*s*.92,u=l*.8,d=0;for(let h of i)o.copy(h).sub(t),d=Math.max(d,o.dot(e)+Math.max(460,Math.abs(o.dot(r))/c,Math.abs(o.dot(a))/u));return d}var Y=i=>document.getElementById(i),fn=new URLSearchParams(location.search),pn={rigid:{name:"Rigid sections",short:"Rigid",line:"A dozen pieces that stay stiff"},bent:{name:"Bent sections",short:"Bent",line:"Pieces that bend before they part"},baked:{name:"Baked",short:"Baked",line:"Solved once, then played back"},live:{name:"Live plates",short:"Live",line:"Every plate stretches, buckles and tears"}},Xr={steel:{strength:50,ductility:50,title:"Balanced hull steel (1.00\xD7 strength, 20% stretch)"},armour:{strength:80,ductility:45,title:"Heavy armour plate (2.30\xD7 strength, 18% stretch)"},glass:{strength:40,ductility:12,title:"Brittle shattering hull (0.76\xD7 strength, 8% stretch)"},alloy:{strength:28,ductility:82,title:"Soft ductile alloy (0.54\xD7 strength, 42% stretch)"}},Cn=matchMedia("(max-width:820px),(max-height:480px)"),Vf=matchMedia("(max-width:560px),(max-width:740px) and (max-height:480px)"),fh=matchMedia("(max-width:740px) and (max-height:480px)"),ph=matchMedia("(pointer:coarse)").matches,Gf=matchMedia("(prefers-reduced-motion:reduce)"),Ws=Gf.matches,Al=(i,t,e)=>t.includes(i)?i:e,Hf=Object.keys(pn),Wf=Object.fromEntries(Object.entries(pe).map(([i,t])=>[i,[...t.source]])),zr=(i,t)=>{let e=fn.get(i);return e!==null&&e!==""&&Number.isFinite(+e)?Math.round(ae(+e,0,100)):t},Tl=Al(fn.get("tech"),Hf,"live"),qf=fn.has("with"),mh=Al(fn.get("with"),Hf,Tl==="rigid"?"live":"rigid");qf&&mh===Tl&&(mh=Tl==="rigid"?"live":"rigid");var ks=55;function p_(i){if(i===null||i==="")return{cutaway:!1,cutAxis:"side",cutDepth:ks};let t=i.trim().toLowerCase();if(t==="0"||t==="false")return{cutaway:!1,cutAxis:"side",cutDepth:ks};if(t==="1"||t==="true")return{cutaway:!0,cutAxis:"side",cutDepth:ks};let e=/^(side|slice)(?:[-,:](-?\d+(?:\.\d+)?))?$/.exec(t);return e?{cutaway:!0,cutAxis:e[1],cutDepth:e[2]!==void 0?Math.round(ae(+e[2],0,100)):ks}:{cutaway:!1,cutAxis:"side",cutDepth:ks}}var m_=p_(fn.get("cut")),Vr=i=>fn.has(i)&&!["0","false"].includes((fn.get(i)??"").trim().toLowerCase()),L={scene:Al(fn.get("scene"),Object.keys(pe),"reactor"),tech:Tl,other:mh,compare:qf,wipe:Vr("wipe"),cut:50,size:zr("size",50),strength:zr("strength",50),ductility:zr("ductility",50),energy:zr("energy",50),speed:zr("speed",60),pace:fn.get("pace")==="real"?"real":"cinematic",stress:Vr("stress"),plates:Vr("plates"),...m_,loop:Vr("loop"),quality:Al(fn.get("detail"),["low","medium","high"],"auto"),orbitAuto:Vr("orbit")&&!Ws,t:-1.6,playing:!0},Cf=fn.get("at");if(Cf&&pe[L.scene].movable){let i=Cf.split(",").map(Number);i.length===3&&i.every(Number.isFinite)&&(pe[L.scene].source=[ae(i[0],-700,700),ae(i[1],-200,200),ae(i[2],-200,200)])}var Gs=fn.get("t"),Rf=Gs!==null&&Gs!==""&&Number.isFinite(+Gs)?ae(+Gs,pe[L.scene].pace[0][0],pe[L.scene].end):null,Ui=fn.has("test"),Ph=()=>({strength:2**((L.strength-50)/25),ductility:2**((L.ductility-50)/30),energy:2**((L.energy-50)/25)}),sn=()=>Math.round(1200*5**((L.size-50)/50)/10)*10,Xf=()=>L.speed===60?1:L.speed<60?.1*10**(L.speed/60):4**((L.speed-60)/40),Yt,vn="medium",oh=new Map,vt=[],fe,$e=0,is=1,Wn={},dn=Y("view");function Ih(i){Y("note").hidden=!1,Y("note").textContent=i}function g_(){let i=th([jc({tier:"low"})]),t=new Fs(i);t.advance(30);let e=performance.now();return t.advance(60),(performance.now()-e)/60*4}function x_(i){let t=i.hulls.length>1?{high:"medium",medium:"low",low:"low"}[vn]:vn,e=i.hulls.map(n=>n.design).join("+")+t;if(!oh.has(e)){let n=th(i.hulls.map(s=>jc({design:s.design,tier:t,stations:s.design==="spine"?Math.round(Ns[t].stations*.8):void 0})));oh.set(e,{s:n,geometry:Hd(n,Ns[t],{detail:t==="low"?.55:1}),wave:1200/Ns[t].stations/(Ns[t].skin>3?2:1.4)})}return oh.get(e)}var gh=class{constructor(t){this.tech=t;let e=this.def=pe[L.scene],{s:n,geometry:s,wave:r}=x_(e);this.s=n,this.wave=r;let a=Ph();this.load=JSON.stringify(a),this.run=t==="live"?new Ur(n,e,a):t==="baked"?new fl(n,e,a):new ml(n,e,{...a,bent:t==="bent"});let o=this.run.sim?this.run.sim.cap:this.run.N;this.skin=new nl(n,o),this.model=new al(s,this.skin,n),this.story=new pl(n,e,this.run),this.effects=new ol(Yt.u,vn==="low"?{sparks:2400,plates:600,puffs:900}:{}),this.run.well&&(this.horizon=new ll(Yt.u,this.run.well)),this.outline=new xl(Yt.u.uCut,Yt.u.uWell),this.solids=new gn,this.solids.add(this.effects.sparks.m,this.effects.plates.m),this.gas=new gn,this.gas.add(this.effects.puffs.m),this.shown=0,this.seen=-9,this.before=new Float64Array(o*3),this.rect=[0,0,1,1],this.scissor=[0,0,1,1],this.bayOpen=new Float32Array(n.bays),this.run.to(-1),this.spread();let l=Float64Array.from(n.rest);Os(e,n,1,l),this.points=[];let c=1e9,u=-1e9,d=1e9,h=-1e9,p=1e9,f=-1e9;for(let v=0;v<n.N;v+=11){let m=l[v*3],g=l[v*3+1],_=l[v*3+2];this.points.push(new X(m,g,_)),m<c&&(c=m),m>u&&(u=m),g<d&&(d=g),g>h&&(h=g),_<p&&(p=_),_>f&&(f=_)}this.centre=new X((c+u)/2,(d+h)/2,(p+f)/2)}reset(){this.effects.clear(),this.skin.reset(),this.shown=0,this.seen=-9,this.count=0,this.met=!1,this.struck=!1,this.joins=!1,this.bayOpen.fill(0)}to(t,e){let{run:n,skin:s,model:r,story:a}=this;n.to(t,e);let o=n.t,l=performance.now();if(s.pose({x:n.x,q:n.q,N:n.N,origin:n.origin,heat:n.heat,scorch:a.soot(o),well:n.well,t:o}),this.skinCost=performance.now()-l,o>this.seen&&this.spawn(o),a.lights(o,r.fires,r.power),n.p&&o>0){let c=Me(o,0,.06);for(let u=0;u<this.s.bays&&u<40;u++)r.gas[u]=ae(n.p[u]/4e6,0,1)*c}else r.gas.fill(0);return r.upload(),this.effects.flush(),o}spawn(t){let{run:e,skin:n,s,effects:r,before:a,story:o}=this,l=Math.max(.001,t-this.seen),c=e.x,u=e.q,d=this.seen<-8,h=M=>d||l>.5?[0,0,0]:(M>=(this.count??0)?-1:M)<0?null:[0,1,2].map(S=>ae((c[M*3+S]-a[M*3+S])/l,-300,300)),p=n.opened,f=vn==="low"?70:160,v=Math.max(1,Math.ceil(p.length/f));for(let M=0;M<p.length;M+=v){let y=p[M],S=y>>2,b=y&3,x=u[y],w=u[S*4+(b+1)%4],C=u[S*4+(b+2)%4],E=s.bay[S],I=s.kind[S],R=[0,1,2].map(tt=>(c[x*3+tt]+c[w*3+tt])/2),N=h(C)??h(x)??[0,0,0],P=n.nodes,B=x*16,V=[0,1,2].map(tt=>s.normal[S*3+tt]),G=o.mid[E],j=(s.centre[S*3+1]-G[1])*V[1]+(s.centre[S*3+2]-G[2])*V[2]<0?-1:1,q=[0,1,2].map(tt=>(P[B+tt*4]*V[0]+P[B+tt*4+1]*V[1]+P[B+tt*4+2]*V[2])*j),K=Math.hypot(...q)||1,F=I===0||I===4;if(e.well){let tt=e.well;if(t<1.6){if(r.accrete(R,t,tt),F&&this.bayOpen[E]<5&&tt.contains(...R,tt.radius*1.45)){this.bayOpen[E]++;let W=r.r;r.puff(R,q.map(rt=>rt/K*45),1.6+W()*.45,2.4,4,26,.36,1)}continue}if(tt.contains(...R,tt.core(t)))continue}let O=e.p?ae(e.p[E]/4e6,0,1):this.def.name==="Reactor blast"?Math.exp(-t/2):0;F&&this.bayOpen[E]<14&&(O=Math.max(O,.42),this.bayOpen[E]++),F||(O*=.4),r.tear(R,N,q.map(tt=>tt/K),t,O,this.def.name==="Reactor blast"?1:.45,this.def.name==="Reactor blast"?O:0)}p.length=0;let m=o.list();for(;this.shown<m.length&&m[this.shown].time<=t;){let M=m[this.shown++];r.blast(M.at,[0,0,0],Math.max(0,M.time),M.energy*(this.shown>1&&M.energy<15e12?.5:1)),$e=Math.max($e,Math.cbrt(M.energy/6e13))}let g=e.sim?.hitAt??e.hitAt,_=e.sim?.firstHit??e.contact;if(this.def.hulls.length>1&&g&&t>=_){this.met||(this.met=!0,$e=Math.max($e,.5));let M=r.r,y=26*Math.exp(-(t-_)/5)*Math.min(l,.1)*(vn==="low"?.5:1);for(let S=0;S<y*8;S++){let b=this.rub(M);b&&r.spark(b,[M.range(-70,70),M.range(-90,90),M.range(-90,90)],t,M.range(1,3.5),M.range(.3,.9),M.range(.6,1))}for(let S=0;S<y*.7;S++){let b=this.rub(M);b&&r.puff(b,[M.range(-22,22),M.range(-45,45),M.range(-45,45)],t,M.range(3,6),M.range(5,12),M.range(10,24),M.range(.12,.32),M()<.5?1:2)}}if(this.def.name==="Broken back"&&t>=0&&!this.struck){this.struck=!0,$e=Math.max($e,.8);let M=r.r,y=this.def.source.map((x,w)=>w?x*1.04:x),S=ul(this.def.source).map(x=>-x),b=(x,w,C)=>{let E=M.range(x,w);return S.map((I,R)=>I*E+M.range(-C,C))};for(let x=0;x<420;x++)r.spark(y.map(w=>w+M.range(-22,22)),b(30,330,150),0,M.range(1.4,5),M.range(.4,1.3),M.range(.7,1.2));for(let x=0;x<54;x++){let w=M()**.6;r.puff(y.map(C=>C+M.range(-14,14)),b(15,260*w,26+80*w),M()*.35,M.range(.8,3.4),M.range(4,11),M.range(12,46),M.range(.18,.55),x%3===0?0:x%3)}for(let x=0;x<46;x++)r.plate(y.map(w=>w+M.range(-34,34)),b(20,150,70),M()*.3,M.range(1.5,7),.25)}for(let M=0;M<e.N*3;M++)a[M]=c[M];this.count=e.N,this.seen=t}drift(){let{run:t,s:e}=this,n=t.x,s=[0,0,0],r=0;for(let a=0;a<e.N;a+=5){r++;for(let o=0;o<3;o++)s[o]+=n[a*3+o]}for(let a=0;a<3;a++)s[a]/=r;return this.home??=s,s.map((a,o)=>a-this.home[o])}frame(t,e="quarter"){let n=fp(e,this.def),[,,s,r]=this.rect,a=e+"|"+s+"x"+r;if(this.fitted===a)return;this.fitted=a;let o=Math.tan(t.fov*Math.PI/360),l=s/r,c=new X(Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),Math.cos(n.yaw)*Math.cos(n.pitch)),u=new X(0,1,0).cross(c).normalize(),d=c.clone().cross(u),h=n.target?new X(...n.target):this.centre.clone(),p=h.clone(),f=new X,v=e==="quarter"&&this.def.hulls.length>1?1.06:.9,m=.72,g=0;if(e!=="quarter")for(let y of this.points)g=Math.max(g,f.copy(y).sub(h).dot(c));let _=e!=="quarter"?g+460:0,M=Math.max(900,_);for(let y=0;y<14;y++){let S=9,b=-9,x=9,w=-9;for(let C of this.points){f.copy(C).sub(p);let E=Math.max(50,M-f.dot(c)),I=f.dot(u)/E/o/l,R=f.dot(d)/E/o;S=Math.min(S,I),b=Math.max(b,I),x=Math.min(x,R),w=Math.max(w,R)}p.addScaledVector(u,(S+b)/2*o*l*M).addScaledVector(d,(x+w)/2*o*M),M=Math.max(_,M*(1+(Math.max((b-S)/2/v,(w-x)/2/m)-1)*.8))}this.base={scale:M/n.dist,shift:p.sub(h)}}spread(){let{run:t,s:e}=this,n=t.x,s=this.drift(),r=0;for(let a=0;a<e.N;a+=5)for(let o=0;o<3;o++)r+=(n[a*3+o]-s[o]-this.home[o])**2;return r=Math.sqrt(r),this.wide??=r,r/this.wide}rub(t){let e=this.run.sim?.pairs;if(!e?.length)return this.run.hitAt?this.run.hitAt.map(r=>r+t.range(-40,40)):null;let n=e[Math.floor(t()*e.length/2)*2]*3,s=this.run.x;return[s[n],s[n+1],s[n+2]]}dispose(){this.model.dispose(),this.outline.dispose(),this.horizon?.dispose();for(let t of this.effects.layers)t.m.geometry.dispose(),t.m.material.dispose()}};function Lh(i=[]){vt.forEach(t=>i.includes(t)||t.dispose()),vt=[L.tech,...L.compare?[L.other]:[]].map(t=>i.find(e=>e.tech===t)??new gh(t)),Fe&&(!vt[0]||vt[0].s!==Fe.s||Fe.plate>=vt[0].s.Q)&&ei(!1),Yt.u.uWave.value=vt[0].wave,mi(),Yt.lost||(Y("note").hidden=!0)}function Pf(){L.t=ie??=L.t,un=!0;let i=[L.tech,...L.compare?[L.other]:[]],t=JSON.stringify(Ph());Lh(vt.filter(e=>i.includes(e.tech)&&e.load===t)),Le()}function Yf(i=L.scene){let t=pe[i],e=Wf[i];return!!(t.movable&&t.source.some((n,s)=>Math.abs(n-e[s])>.05))}function $f(){return L.size!==50||L.strength!==50||L.ductility!==50||L.energy!==50||Yf()}var v_=()=>Object.keys(Xr).find(i=>Xr[i].strength===L.strength&&Xr[i].ductility===L.ductility)??null;function Zf(i){let t=Xr[i];!t||[L.tech,...L.compare?[L.other]:[]].every(n=>n==="rigid")||L.strength===t.strength&&L.ductility===t.ductility||(clearTimeout(Jr),L.strength=t.strength,L.ductility=t.ductility,hn(),qn(!0))}function Jf(){$f()&&(clearTimeout(Jr),L.size=L.strength=L.ductility=L.energy=50,pe[L.scene].source=[...Wf[L.scene]],hn(),qn(!0))}function El(i=!1){let t=new URL(location.href),e=new URLSearchParams,n=pe[L.scene];if(L.scene!=="reactor"&&e.set("scene",L.scene),(L.tech!=="live"||L.compare)&&e.set("tech",L.tech),L.compare&&e.set("with",L.other),L.compare&&L.wipe&&e.set("wipe","1"),L.size!==50&&e.set("size",String(L.size)),L.strength!==50&&e.set("strength",String(L.strength)),L.ductility!==50&&e.set("ductility",String(L.ductility)),L.energy!==50&&e.set("energy",String(L.energy)),L.speed!==60&&e.set("speed",String(L.speed)),L.pace!=="cinematic"&&e.set("pace",L.pace),L.stress&&e.set("stress","1"),L.plates&&e.set("plates","1"),L.cutaway&&e.set("cut",L.cutDepth===ks?L.cutAxis:`${L.cutAxis}-${L.cutDepth}`),L.loop&&e.set("loop","1"),L.orbitAuto&&e.set("orbit","1"),L.quality!=="auto"&&e.set("detail",L.quality),Yf()&&e.set("at",n.source.map(r=>+r.toFixed(1)).join(",")),i){let r=ae(ie??L.t,n.pace[0][0],n.end);e.set("t",String(+r.toFixed(3)))}let s=e.toString();return t.search=s?"?"+s:"",t.hash="",t.href}var xh=0,Kf=0,vh="",Zr=!1,If=0,Lf=0,Df=0;function Cl(i){if(!(Ui||Zr||i===vh)){clearTimeout(xh),vh=i,Kf=performance.now();try{history.replaceState(null,"",i)}catch{}}}function qn(i=!1){if(Ui||Zr)return;let t=El(!L.playing);if(t===vh)return;clearTimeout(xh);let e=i?0:Math.max(0,150-(performance.now()-Kf));e?xh=setTimeout(()=>Cl(El(!L.playing)),e):Cl(t)}function _h(){return Vf.matches?"Link":"Copy link"}async function __(){let i=El(!0);L.playing||Cl(i);let t=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(i),t=!0)}catch{}if(!t){let s=document.activeElement;try{let r=document.createElement("textarea");r.value=i,r.setAttribute("readonly",""),r.style.cssText="position:fixed;top:-9999px;opacity:0",document.body.append(r),r.select(),t=document.execCommand("copy"),r.remove()}catch{}s?.focus?.({preventScroll:!0})}t||Cl(i),clearTimeout(If);let e=Y("share"),n=t?"Link copied":"Link updated in address bar";e.textContent=t?"Copied":"Use URL",e.setAttribute("aria-label",n),e.classList.add("copied"),Y("announced").textContent=n,If=setTimeout(()=>{e.textContent=_h(),e.setAttribute("aria-label","Copy link"),e.classList.remove("copied"),Y("announced").textContent=""},1800)}function hn(i=null,t=1){clearTimeout(Jr);let e=pe[L.scene];if(Hs){vn=Hs,Hs=null;for(let n in Wn)delete Wn[n]}$e=0,ni=t,typeof i!="number"?(ie=null,un=!1,L.t=e.pace[0][0],L.playing=!0):(ie=i,un=!0,L.t=i,L.playing=!1,Y("time").value=Math.round((i-e.pace[0][0])/(e.end-e.pace[0][0])*1e3)),Lh(),Le()}function y_(){let i=pe[L.scene];$e=0,ni=1,ie=null,un=!1,!fe.held&&fe.angle==="quarter"&&(fe.idle=0),L.t=i.pace[0][0],L.playing=!0;for(let t of vt)t.reset();Pl(L.t)}function Qf(i){return typeof i=="boolean"&&i!==L.loop&&(L.loop=i,Le(!1),qn(!0)),L.loop}var Jr=0;function M_(){clearTimeout(Jr),Jr=setTimeout(()=>hn(),180)}var jf=()=>vt.length>1&&L.wipe;function Dh(i=!1){let t=innerWidth,e=innerHeight,n=Yt.dpr,s=document.body.classList.contains("plain"),r=Cn.matches||s?0:296,a=!i&&Cn.matches&&!s&&document.body.classList.contains("open"),o=document.querySelector("footer").offsetHeight,l=a&&e>t?Y("panel").offsetHeight:0,c=s?0:o+l,u=Math.min(dn.width,Math.max(1,Math.round((t-r)*n))),d=Math.round(c*n),h=Math.max(1,dn.height-d),p=jf(),f=!p&&vt.length>1&&Cn.matches&&e>t,v,m;if(vt.length<2)v=[[0,d,u,h]],m=v;else if(p){let g=ae(Math.round(u*L.cut/100),0,u);v=[[0,d,u,h],[0,d,u,h]],m=[[0,d,g,h],[g,d,u-g,h]]}else f?(v=[[0,d+(h>>1),u,h-(h>>1)],[0,d,u,h>>1]],m=v):(v=[[0,d,u>>1,h],[u>>1,d,u-(u>>1),h]],m=v);return{x:0,y:d,W:u,H:h,wipe:p,stacked:f,rects:v,scissors:m,open:a,foot:o}}function tp(){let i=document.querySelector("header").getBoundingClientRect();i.height>0&&document.documentElement.style.setProperty("--split-top",Math.max(16,Math.round(i.bottom+10))+"px")}function ep(){let i=L.compare&&L.wipe,t=L.cut,e=Math.round(t);Y("split").classList.toggle("wipe",i),Y("split").style.setProperty("--cut",t+"%");let n=Y("curtain");n.hidden=!i,n.setAttribute("aria-valuenow",String(e)),n.setAttribute("aria-valuetext",e+"%"),Y("nameA").classList.toggle("dim",i&&t<=1),Y("nameB").classList.toggle("dim",i&&t>=99)}function es(i){let t=ae(Math.round(i*10)/10,0,100);if(t===L.cut)return;L.cut=t,ep();let e=Dh(!1);vt.forEach((n,s)=>n.scissor=e.scissors[s]),Rn()}function np(i){let t=i==="curtain";t!==L.wipe&&(L.wipe=t,mi(),Le())}function ip(){!L.compare||vt.length!==2||([L.tech,L.other]=[L.other,L.tech],vt=[vt[1],vt[0]],mi(),Le(!1),qn(!0),Bh(),Y("announced").textContent=`Technique A is now ${pn[L.tech].name}. Technique B is now ${pn[L.other].name}.`)}function mi(){let i=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,vn==="low"?1.6:vn==="medium"?1.5:2);i*t*n*n>34e5&&(n=Math.sqrt(34e5/(i*t))),n*=wh,Ui&&fn.has("dpr")&&(n=+fn.get("dpr")),(Yt.w!==i||Yt.h!==t||Yt.dpr!==n)&&Yt.size(i,t,n);let s=Dh(!1);s.open&&t>480?document.documentElement.style.setProperty("--note-y",Math.round((t-s.foot-Y("panel").offsetHeight)/2)+"px"):document.documentElement.style.removeProperty("--note-y"),vt.forEach((r,a)=>{r.rect=s.rects[a],r.scissor=s.scissors[a]}),tp(),Il(),Rn()}function S_(){let i=L.t*sn()/1200,t=Math.abs(i)<5e-4?0:i;return`deform-${L.scene}-${L.tech}${vt.length>1?"-vs-"+L.other:""}-${t<0?"m":""}${Math.abs(t).toFixed(ni)}s.png`}var sp=()=>vt.length>0&&!Yt?.lost&&!qs()&&vt.every(i=>i.seen>=-8&&Math.abs(i.run.t-L.t)<.001);function rp(){let i=Y("savePng"),t=sp();t?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=t?L.compare?L.wipe?"Save curtain comparison as PNG":"Save side-by-side comparison as PNG":"Save current view as PNG":"Waiting for all views to reach the same moment"}var ap=()=>vt.length>0&&!qs();function b_(){let i=Y("exportCsv"),t=ap();t?i.removeAttribute("aria-disabled"):i.setAttribute("aria-disabled","true"),i.title=t?vt.length>1?"Export A/B damage curves as CSV":"Export damage curve as CSV":"Waiting for bake to finish"}function w_(){return`deform-${L.scene}-${L.tech}${vt.length>1?"-vs-"+L.other:""}.csv`}function op(){return yf(vt.map(i=>({tech:i.tech,hasSim:!!i.run.sim,series:i.run.damageSeries(),at:t=>i.run.damageAt(t)})),sn()/1200)}function lp(){if(!ap())return;let i=op(),t=w_(),e=new Blob([i],{type:"text/csv;charset=utf-8"}),n=URL.createObjectURL(e),s=document.createElement("a");s.href=n,s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4),clearTimeout(Df);let r=Y("exportCsv");r.textContent="Saved",r.setAttribute("aria-label","CSV saved"),r.classList.add("saved"),Y("announced").textContent="CSV saved",Df=setTimeout(()=>{r.textContent="Export CSV",r.setAttribute("aria-label","Export CSV"),r.classList.remove("saved"),Y("announced").textContent=""},1800)}function cp(){let i=vt[0],t=i.run,e=fe.target,n=i.drift();i.frame(Yt.camera,fe.preset);let s=fe.raw?n:[i.base.shift.x+n[0],i.base.shift.y+n[1],i.base.shift.z+n[2]],r=300;for(let a=0;a<t.N;a+=7){let o=Math.hypot(t.x[a*3]-e.x-s[0],t.x[a*3+1]-e.y-s[1],t.x[a*3+2]-e.z-s[2]);o>r&&(r=o)}return Math.min(r+40,1500)}function Nh(){return L.cutaway?L.cutAxis==="slice"?[1,0,0,pi(560,-560,L.cutDepth/100)]:[0,0,1,pi(130,-120,L.cutDepth/100)]:[0,0,0,0]}function hp(){let[i,t,e,n]=Nh();Yt.u.uCut.value.set(i,t,e,n)}function yh(i=0){let t=fe.target,e=cp();Yt.u.uStressView.value=L.stress?1:0,Yt.u.uPlateGrid.value=L.plates?1:0,hp(),Yt.u.uDetail.value=ae(sn()/1200,.35,5),Yt.u.uStreak.value=.05,Ll(i,i===0);for(let n of vt){Yt.u.uTime.value=n.run.t,Dl(L.t,n),gp(n);let[,,s,r]=n.scissor??n.rect;s>0&&r>0&&Yt.render(n,{focus:t.clone().add(new X(...n.off)),radius:e,exposure:is})}}function up(){if(!sp())return;let i=Dh(!0),t=vt.map(d=>d.rect),e=vt.map(d=>d.scissor),n=t.some((d,h)=>d.some((p,f)=>p!==i.rects[h][f]))||e.some((d,h)=>!d||d.some((p,f)=>p!==i.scissors[h][f]));n&&vt.forEach((d,h)=>{d.rect=i.rects[h],d.scissor=i.scissors[h]}),yh();let s=Math.max(0,dn.height-(i.y+i.H)),r=Math.min(i.W,dn.width-i.x),a=Math.min(i.H,dn.height-s),o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d");if(l.drawImage(dn,i.x,s,r,a,0,0,r,a),n&&(Yt.clear(),vt.forEach((d,h)=>{d.rect=t[h],d.scissor=e[h]}),yh()),vt.length>1){let d=Yt.dpr,h=Math.max(1,Math.round(d)),p=pn[vt[0].tech].name,f=pn[vt[1].tech].name;l.save();let v=()=>{l.font=`600 ${Math.round(14*d)}px "Inter",system-ui,-apple-system,"Segoe UI",sans-serif`,l.fillStyle="#e9e6df",l.shadowColor="#000",l.shadowBlur=8*d,l.shadowOffsetY=1*d};if(i.wipe){let m=i.scissors[0][2];m>0&&m<r&&(l.fillStyle="rgba(255,255,255,0.45)",l.fillRect(m-Math.floor(h/2),0,h,a)),v(),l.textBaseline="top",m>0&&(l.textAlign="left",l.fillText(p,16*d,16*d)),m<r&&(l.textAlign="right",l.fillText(f,r-16*d,16*d))}else if(i.stacked){let m=a-i.rects[1][3];l.fillStyle="rgba(255,255,255,0.25)",l.fillRect(0,m-Math.floor(h/2),r,h),v(),l.textAlign="left",l.textBaseline="bottom",l.fillText(p,16*d,m-10*d),l.textBaseline="top",l.fillText(f,16*d,m+10*d)}else{let m=i.rects[1][0];l.fillStyle="rgba(255,255,255,0.25)",l.fillRect(m-Math.floor(h/2),0,h,a),v(),l.textBaseline="bottom",l.textAlign="right",l.fillText(p,m-14*d,a-16*d),l.textAlign="left",l.fillText(f,m+14*d,a-16*d)}l.restore()}let c=S_(),u=d=>{let h=document.createElement("a");h.href=d,h.download=c,document.body.append(h),h.click(),h.remove(),d.startsWith("blob:")&&setTimeout(()=>URL.revokeObjectURL(d),3e4),clearTimeout(Lf);let p=Y("savePng");p.textContent="Saved",p.setAttribute("aria-label","PNG saved"),p.classList.add("saved"),Y("announced").textContent="PNG saved",Lf=setTimeout(()=>{p.textContent="Save PNG",p.setAttribute("aria-label","Save PNG"),p.classList.remove("saved"),Y("announced").textContent=""},1800)};o.toBlob?o.toBlob(d=>u(d?URL.createObjectURL(d):o.toDataURL("image/png")),"image/png"):u(o.toDataURL("image/png"))}function A_(i){let t=1200/sn();return L.pace==="real"?t:t*dp(i)}function dp(i){let t=pe[L.scene].pace,e=1;for(;e<t.length-1&&i>t[e][0];)e++;let[n,s]=[t[e-1],t[e]];return pi(n[1],s[1],Me(i,n[0],s[0]))}var T_=["quarter","side","top","bow"];function fp(i,t){return i==="side"?{yaw:0,pitch:0,dist:t.camera.dist,target:null}:i==="top"?{yaw:0,pitch:1.48,dist:t.camera.dist,target:null}:i==="bow"?t.hulls.length>1?{yaw:1.12,pitch:.48,dist:t.camera.dist,target:null}:{yaw:Math.PI/2,pitch:.16,dist:t.camera.dist,target:null}:t.camera}function pp(){document.querySelectorAll("#angles button").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.angle===fe?.angle)))}function Fh(){fe?.angle&&(fe.angle=null,pp())}function ss(i){return typeof i=="boolean"&&i!==L.orbitAuto&&(L.orbitAuto=Y("orbit").checked=i,i&&(fe.turnFrom=fe.turnScale,fe.turnTime=0,Fh(),Rn()),qn(!0)),L.orbitAuto}function Uh(i="quarter"){fe&&ss(!1);let t=T_.includes(i)?i:"quarter",e=pe[L.scene],n=fp(t,e),s=n.target?new X(...n.target):vt[0]?.centre.clone()??new X(...e.camera.target);fe=Object.assign(r=>ss(r),{yaw:n.yaw,pitch:n.pitch,dist:n.dist,target:s,held:!1,push:0,idle:0,turnTime:0,turnFrom:1,turnScale:1,manualFraming:!1,preset:t,angle:L.orbitAuto?null:t}),pp(),Rn()}function Rl(){Uh("quarter")}function Gr(i=!1){document.body.classList.contains("open")&&(document.body.classList.remove("open"),Y("more").setAttribute("aria-expanded","false"),i&&Cn.matches&&!document.body.classList.contains("plain")?Y("more").focus({preventScroll:!0}):Cn.matches&&Y("panel").contains(document.activeElement)&&document.activeElement.blur(),mi())}var gi=new Map,Je=null,Kr=!1,En=0;dn.addEventListener("pointerdown",i=>{ss(!1);let t=Cn.matches&&document.body.classList.contains("open");t&&Gr(),dn.setPointerCapture(i.pointerId),gi.set(i.pointerId,[i.clientX,i.clientY,i.button]),fe.held=!0,gi.size>1?(Kr=!0,Je=null,clearTimeout(En),En=0):i.button===0&&!t&&!document.body.classList.contains("plain")?(Kr=!1,Je={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}):Je=null});dn.addEventListener("pointercancel",i=>{gi.delete(i.pointerId),Je&&i.pointerId===Je.id&&(Je=null),gi.size||(Kr=!1)});dn.addEventListener("pointermove",i=>{let t=gi.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(!(!e&&!n)){if(Je&&i.pointerId===Je.id&&Math.hypot(i.clientX-Je.x,i.clientY-Je.y)>6&&(Je.moved=!0,clearTimeout(En),En=0),gi.size===2){let[s]=[...gi].filter(([o])=>o!==i.pointerId).map(([,o])=>o),r=Math.hypot(t[0]-s[0],t[1]-s[1]),a=Math.hypot(i.clientX-s[0],i.clientY-s[1]);fe.dist=ae(fe.dist*r/Math.max(a,1),130,9e3),Nf(e/2,n/2)}else t[2]===2||i.shiftKey?Nf(e,n):(fe.yaw-=e*.005,fe.pitch=ae(fe.pitch+n*.005,-1.5,1.5));t[0]=i.clientX,t[1]=i.clientY,Fh(),Rn()}});function Nf(i,t){fe.manualFraming=!0;let e=fe.dist/innerHeight*.7;fe.target.addScaledVector(Yt.u.uRight.value,-i*e).addScaledVector(Yt.u.uUp.value,t*e)}function mp(i){i.preventDefault(),ss(!1),fe.held=!0,fe.manualFraming=!0,fe.dist=ae(fe.dist*Math.exp(i.deltaY*.001),130,9e3),Fh(),Rn()}dn.addEventListener("contextmenu",i=>i.preventDefault());dn.addEventListener("wheel",mp,{passive:!1});var lh=0,ch=[0,0];dn.addEventListener("pointerup",i=>{gi.delete(i.pointerId);let t=Je&&i.pointerId===Je.id&&!Je.moved&&!Kr;if(Je&&i.pointerId===Je.id&&(Je=null),gi.size||(Kr=!1),!t)return;let e=performance.now(),n=Math.hypot(i.clientX-ch[0],i.clientY-ch[1])<24;if(e-lh<360&&n)clearTimeout(En),En=0,lh=0,pe[L.scene].movable?R_(i.clientX,i.clientY):Sh(i.clientX,i.clientY);else if(lh=e,ch=[i.clientX,i.clientY],pe[L.scene].movable){clearTimeout(En);let s=Oh(i.clientX,i.clientY);En=setTimeout(()=>{En=0,xp(s)},250)}else Sh(i.clientX,i.clientY)});var Fe=null,Qr="";function Mh(){if(!Fe||!vt.length)return null;let i=vt.find(t=>t.tech===Fe.tech);return i||(i=vt[0],Fe.tech=i.tech),i}function E_(){return!Fe||document.body.classList.contains("plain")||!vt[0]||vt[0].s!==Fe.s||Fe.plate>=vt[0].s.Q?-1:Fe.plate}function gp(i){let t=E_();Yt.u.uPick.value=t,t>=0&&i.seen>=-8?i.outline.update(i,t,Yt.camera.position,L.stress):i.outline.hide()}function ei(i=!0){if(clearTimeout(En),En=0,!!Fe){Fe=null,Qr="",Y("inspector").hidden=!0,Y("inspector").classList.remove("top");for(let t of vt)t.outline.hide();i&&Rn()}}function C_(i,t=null){if(clearTimeout(En),En=0,i===null||i===!1)return ei(!0),null;let e=(t&&vt.find(n=>n.tech===t))??vt[0];return!e||!Number.isInteger(i)||i<0||i>=e.s.Q?null:(Fe={plate:i,tech:e.tech,s:e.s},Qr="",Il(!0),Rn(),kr(e,i,sn()))}function Il(i=!1){if(!Fe){Y("inspector").hidden=!0;return}let t=Mh();if(!t||t.s!==Fe.s||Fe.plate>=t.s.Q){ei(!1);return}let e=kr(t,Fe.plate,sn()),n=Math.abs(e.strain)*100,s=n<.05?"0.0%":(e.strain>0?"+":"\u2212")+(n<99.95?n.toFixed(1):Math.round(n))+"%",r=n<.05?"":e.strain>0?"insPull":"insPress",a=e.hasSim?(e.tearLimit*100).toFixed(1)+"%":"\u2013",o=Math.round(e.heat*100),l=o+"%",c=Math.round(e.distance).toLocaleString("en")+" m",u=!e.consumed&&e.hasSim&&e.tornSeams>0?` \xB7 ${e.tornSeams}/${e.joinedSeams} seams torn`:"",d=e.zone+u,h=vt.indexOf(t),p=vt.length>1,f=pn[t.tech].short,v=p&&!L.wipe&&Cn.matches&&innerHeight>innerWidth&&h===1,m=e.hasSim?Math.round(e.tearRatio*100):0,g=e.statusKey==="torn"||e.statusKey==="detached"?"torn":e.tearRatio>=.5?"warn":"",_=`${e.id}|${e.status}|${d}|${s}|${a}|${l}|${c}|${e.distLabel}|${m}|${g}|${p?h+":"+f:"-"}|${v?1:0}|${e.note??""}`;if(!i&&_===Qr)return;Qr=_;let M=Y("insTechWrap"),y=Y("insSw");M.hidden=!p,p&&(y.className=h?"sw b":"sw a",Y("insTech").textContent=f),Y("insId").textContent=`Plate #${e.id}`;let S=Y("insStatus");S.textContent=e.status,S.dataset.status=e.statusKey,Y("insZoneText").textContent=d,Y("inspector").querySelector(".insGrid").hidden=!!e.consumed,Y("insMeter").hidden=!e.hasSim||!!e.consumed;let b=Y("insBar");b.style.width=m+"%",b.className=g;let x=Y("insStrain");x.textContent=s,x.className=r;let w=Y("insLimit");w.textContent=a,w.className=e.hasSim?"":"na";let C=Y("insHeat");C.textContent=l,C.className=o>=10?"insHot":"",Y("insDistLabel").textContent=e.distLabel,Y("insDist").textContent=c;let E=Y("insNote");E.hidden=!e.note,e.note&&(E.textContent=e.note),Y("inspector").classList.toggle("top",v),Y("inspector").hidden=!1}function Oh(i,t,e=!1){if(qs()||document.body.classList.contains("plain"))return{skip:!0};let n=i*Yt.dpr,s=(innerHeight-t)*Yt.dpr,r=vt.find(u=>{let d=u.scissor??u.rect;return n>=d[0]&&n<d[0]+d[2]&&s>=d[1]&&s<d[1]+d[3]});if(!r||r.seen<-8)return{skip:!0};Ll(0,!0),Dl(L.t,r);let a=Yt.camera;a.aspect=r.rect[2]/r.rect[3],a.updateProjectionMatrix(),a.updateMatrixWorld();let o=(n-r.rect[0])/r.rect[2]*2-1,l=(s-r.rect[1])/r.rect[3]*2-1;return{hit:Af(r,a,o,l,Nh(),6,e),tech:r.tech,s:r.s}}function xp(i){if(!i||i.skip||document.body.classList.contains("plain")||qs())return null;if(i.hit===null)return ei(!0),null;let t=vt.find(n=>n.tech===i.tech&&n.s===i.s)??(vt[0]?.s===i.s?vt[0]:null);if(!t||i.hit>=t.s.Q)return null;Fe={plate:i.hit,tech:t.tech,s:t.s},Qr="",Il(!0),Rn();let e=kr(t,i.hit,sn());return Y("announced").textContent=`Plate #${e.id}, ${e.zone}, ${e.status}`,i.hit}function Sh(i,t){return xp(Oh(i,t))}function R_(i,t){let e=pe[L.scene];if(!e.movable)return;if(e.makeWell){let{hit:y,s:S}=Oh(i,t,!0);if(y==null)return;ei(!1),e.source=[0,1,2].map(b=>+S.centre[y*3+b].toFixed(1)),hn();return}let n=i*Yt.dpr,s=(innerHeight-t)*Yt.dpr,r=vt.find(y=>{let S=y.scissor??y.rect;return n>=S[0]&&n<S[0]+S[2]&&s>=S[1]&&s<S[1]+S[3]});if(!r)return;Ll(0,!0),Dl(0,r);let a=Yt.camera,o=new X;a.aspect=r.rect[2]/r.rect[3],a.updateProjectionMatrix(),a.updateMatrixWorld();let l=(n-r.rect[0])/r.rect[2]*2-1,c=(s-r.rect[1])/r.rect[3]*2-1,u=null,d=.004,h=r.run.x,p=r.run.q,[f,v,m,g]=Nh(),_=L.cutaway;for(let y=0;y<r.s.Q;y++)if(r.s.kind[y]===0){if(_&&r.s.centre[y*3]*f+r.s.centre[y*3+1]*v+r.s.centre[y*3+2]*m>g)continue;o.set(0,0,0);for(let w=0;w<4;w++){let C=p[y*4+w]*3;o.x+=h[C]/4,o.y+=h[C+1]/4,o.z+=h[C+2]/4}let S=o.distanceTo(a.position);o.project(a);let b=(o.x-l)**2*a.aspect**2+(o.y-c)**2,x=b+S*1e-6;b<.004&&x<d&&(d=x,u=y)}if(u===null)return;ei(!1);let M=[0,1,2].map(y=>r.s.centre[u*3+y]);e.source=e.short==="Blast"?[M[0],M[1]*.3,M[2]*.3]:M,hn()}var bh=[0,0];function Ll(i,t=!1){t||Tf(fe,L,i),!t&&i>0&&($e*=Math.exp(-i*1.6),$e<.005&&($e=0));let e=!t&&L.pace==="cinematic"&&!Ws?$e*$e*7:0,n=performance.now()*.001;bh=[Math.sin(n*31)*e,Math.sin(n*37+1)*e]}function Dl(i,t){let e=jf()?vt[0]:t,n=e.drift(),s=fe.raw,r=fe,a=Yt.camera,o=r.idle*.021,l=1-.08*Me(r.idle,0,16);e.frame(a,r.preset),e!==t&&t.frame(a,r.preset);let c=r.held?r.apart??1:r.apart=ae(Math.max(...vt.map(v=>v.spread())),1,1.5),u=r.yaw+o,d=r.pitch,h=s?r.dist:r.dist*l*e.base.scale*c;if(a.position.set(Math.sin(u)*Math.cos(d),Math.sin(d),Math.cos(u)*Math.cos(d)),r.turnTime&&!s&&!r.manualFraming&&(!r.held||L.orbitAuto)){let v=Ef(e.points,r.target.clone().add(e.base.shift),a.position,a.fov,e.rect[2]/e.rect[3]);r.turnScale=pi(r.turnFrom,Math.max(1,v/h),Me(r.turnTime,0,.6))}a.position.multiplyScalar(s?h:h*r.turnScale).add(r.target);let p=r.target.clone(),f=s?n:[e.base.shift.x+n[0],e.base.shift.y+n[1],e.base.shift.z+n[2]];t.off=f;for(let v of[a.position,p])v.x+=f[0],v.y+=f[1],v.z+=f[2];p.x+=bh[0],p.y+=bh[1],a.lookAt(p)}var yl=0,Ml=0,zs=0,Sl=0,vl=0,wh=1,Hs=null,ie=null,un=!1,Hr=1,bl=!0,rs=0,Ah=!1,qs=()=>vt.some(i=>i.run.bake&&i.run.ready<1),P_=()=>$e>0&&L.pace==="cinematic"&&!Ws,Ff=()=>L.playing||ie!==null||qs()||P_()||Math.abs(Hr-is)>=.001;function Rn(){bl=!0,!Ah&&!rs&&!Ui&&!document.hidden&&!Yt?.lost&&vt.length&&(rs=requestAnimationFrame(vp))}function Yr(){rs&&(cancelAnimationFrame(rs),rs=0),yl=0,Ml=0,zs=0,Y("fps").textContent="\u2013"}function vp(i){if(rs=0,document.hidden||Yt.lost){Yr();return}let t=!bl&&!Ff();if(t&&!L.orbitAuto){Yr();return}bl=!1,Ah=!0;try{let e=yl?Math.min(.1,(i-yl)/1e3):.016;yl=i,zs||(zs=i),t?yh(e):Ch(e),vt.length===1&&!L.compare&&e<.1&&Rh(vt[0].tech,{fps:1/e}),Ml++,i-zs>500&&(Sl=Ml*1e3/(i-zs),Ml=0,zs=i,wl())}finally{Ah=!1}!document.hidden&&!Yt.lost&&(bl||L.orbitAuto||Ff())?rs||=requestAnimationFrame(vp):Yr()}function I_(){return vt.find(i=>i.tech==="live")??vt.find(i=>i.run.sim&&(i.run.ready??1)>=1)??null}function Nl(){let i=I_(),t=i?.run.sim?.events.find(n=>n.type==="tear");if(!t)return null;let e=pe[L.scene];return ae(Math.ceil((t.time+1e-6)*1e3)/1e3,e.pace[0][0],e.end)}var Uf="",Vs=!1;function Th(){let i=pe[L.scene],t=Nl(),e=Y("firstTear"),n=Y("tearMark"),s=t!==null&&!L.playing&&Math.abs((ie??L.t)-t)<.001,r=t!==null&&(!Vs||!e.hidden),a=sn()/1200,o=t===null?"":`${t}|${a}|${s?1:0}|${r?1:0}|${fh.matches?1:0}|${L.scene}`;if(o===Uf)return;if(Uf=o,t===null){e.hidden=n.hidden=!0,e.removeAttribute("aria-current");return}let l=ae((t-i.pace[0][0])/(i.end-i.pace[0][0]),0,1),c=(t*a).toFixed(1)+" s";if(n.style.setProperty("--at",l.toFixed(4)),n.hidden=!1,!r)return;e.hidden=!1,s?e.setAttribute("aria-current","time"):e.removeAttribute("aria-current"),e.setAttribute("aria-label",`Jump to first tear at ${c}`),e.title=`First tear at ${c} (T)`;let u=document.createElement("span");u.className="at",u.textContent=c,e.replaceChildren(document.createTextNode((fh.matches?"Tear":"First tear")+" "),u)}var Wr=.1,qr=.02,ni=1,Te="tears",_p=!0,Of="",Bf=i=>{let t=i*sn()/1200;return(t>=1?t.toFixed(1):t>=.095?+t.toFixed(2):+t.toFixed(3))+" s"};function L_(){return _p?vt.some(i=>i.run.sim)?"tears":vt.some(i=>i.tech==="bent")?"strain":"spread":Te}function yp(i,t=!0){["tears","strain","spread"].includes(i)&&(t&&(_p=!1),Te=i,document.querySelectorAll("#damageMetric button").forEach(e=>e.setAttribute("aria-checked",String(e.dataset.metric===Te))),$r(ie??L.t,!0))}function hh(i,t){if(i<=t)return t;let e=i*1.06,n=10**Math.floor(Math.log10(e)),s=e/n;for(let r of[1,1.5,2,2.5,3,4,5,6,8,10])if(s<=r)return r*n;return 10*n}var kf=i=>{let t=i*100;return t<.05?"0%":t<9.95?t.toFixed(1)+"%":Math.round(t)+"%"},uh=(i,t)=>t==="tears"?i>=1e3?(i/1e3).toFixed(i%1e3===0?0:1)+"k":String(Math.round(i)):t==="strain"?Math.round(i)+"%":(i>=10?i.toFixed(0):i.toFixed(1))+"\xD7",dh=(i,t)=>{let e=i*t,n=Math.abs(e);return(e<-.05?"\u2212":"")+(n>=10?Math.round(n):n<.05?"0":n.toFixed(1))+" s"};function $r(i,t=!1){if(!vt.length)return;let e=L_();if(e!==Te&&(Te=e,document.querySelectorAll("#damageMetric button").forEach(H=>H.setAttribute("aria-checked",String(H.dataset.metric===Te)))),!Y("damageDetails")?.open||Cn.matches&&!document.body.classList.contains("open"))return;let n=pe[L.scene],s=n.pace[0][0],r=n.end,a=r-s||1,o=sn()/1200,l=Nl(),c=vt.map(H=>{let Q=ie!==null?H.run.t:i;return{v:H,vt:Q,cur:H.run.damageAt(Q),series:H.run.damageSeries()}}),u=`${L.scene}|${Te}|${o.toFixed(4)}|${i.toFixed(3)}|${l??""}|`+c.map(({v:H,vt:Q,cur:dt,series:ut})=>{let lt=ut[ut.length-1];return`${H.tech}:${Q.toFixed(3)}:${dt.tears}:${ut.length}:${lt?lt.t.toFixed(3):0}:${lt?lt.tears:0}`}).join("|");if(!t&&u===Of)return;Of=u,document.querySelectorAll("#damageStats thead th[data-col]").forEach(H=>H.classList.toggle("on",H.dataset.col===Te));let d=Y("damageStats").tBodies[0];for(;d.rows.length>c.length;)d.deleteRow(d.rows.length-1);c.forEach(({v:H,cur:Q},dt)=>{let ut=d.rows[dt];if(!ut){ut=d.insertRow();let ft=document.createElement("th");ft.scope="row";let wt=document.createElement("i");wt.className=dt?"sw b":"sw a",ft.append(wt,document.createTextNode("")),ut.append(ft,document.createElement("td"),document.createElement("td"),document.createElement("td"))}ut.cells[0].lastChild.nodeValue=pn[H.tech].short;let lt=!!H.run.sim;ut.cells[1].textContent=lt?Q.tears.toLocaleString("en"):"\u2013",ut.cells[1].className=(Te==="tears"?"on ":"")+(lt?"":"na"),ut.cells[1].title=lt?"":"Pre-cut sections do not tear new plates",ut.cells[2].textContent=kf(Q.strain),ut.cells[2].className=Te==="strain"?"on":"",ut.cells[3].textContent=Q.spread.toFixed(2)+"\xD7",ut.cells[3].className=Te==="spread"?"on":""});let h=H=>Te==="tears"?H.tears:Te==="strain"?H.strain*100:H.spread,p=Te==="spread"?1:0,f=p,v=p;for(let{cur:H,series:Q}of c){let dt=h(H);dt<f&&(f=dt),dt>v&&(v=dt);for(let ut=0;ut<Q.length;ut++){let lt=h(Q[ut]);lt<f&&(f=lt),lt>v&&(v=lt)}}let m=0,g=10;Te==="tears"?(m=0,g=hh(v,10)):Te==="strain"?(m=0,g=hh(v,20)):(m=f<.98?Math.max(0,Math.floor(f*5)/5):.8,g=Math.max(1.2,hh(v,1.5)));let _=34,M=216,y=7,S=77,b=70,x=H=>_+ae((H-s)/a,0,1)*M,w=H=>S-ae((H-m)/(g-m||1),0,1)*b,C=H=>H.toFixed(1),E=(H,Q)=>H.toggleAttribute("hidden",!Q);Y("dmgYMax").textContent=uh(g,Te),Y("dmgYMid").textContent=uh((m+g)/2,Te),Y("dmgYMin").textContent=uh(m,Te),Y("dmgX0").textContent=dh(s,o),Y("dmgX1").textContent=dh((s+r)/2,o),Y("dmgX2").textContent=dh(r,o);let I=Y("dmgRef");if(Te==="spread"){let H=C(w(1));I.setAttribute("y1",H),I.setAttribute("y2",H),E(I,!0)}else E(I,!1);let R=Y("dmgZero");if(s<0){let H=C(x(0));R.setAttribute("x1",H),R.setAttribute("x2",H),E(R,!0)}else E(R,!1);let N=Y("dmgTear"),P=Y("dmgTearTip");if(l!==null){let H=x(l),Q=C(H);N.setAttribute("x1",Q),N.setAttribute("x2",Q),E(N,!0),P.setAttribute("points",`${C(H)},7 ${C(H+3)},10 ${C(H)},13 ${C(H-3)},10`),E(P,!0)}else E(N,!1),E(P,!1);let B=({v:H,vt:Q,series:dt})=>{let ut=[[s,p]],lt=dt[dt.length-1],ft=dt.length>1?lt.t:Math.max(s,Math.min(0,Q));if(s<0&&ft>=0?ut.push([0,p]):ft<0&&ut.push([ft,p]),dt.length>1){let Bt=Math.max(1,Math.ceil(dt.length/96));for(let se=0;se<dt.length;se+=Bt){let _t=dt[se];se===0&&_t.t===0&&ut[ut.length-1][0]===0||ut.push([_t.t,h(_t)])}ut[ut.length-1][0]<lt.t&&ut.push([lt.t,h(lt)])}let wt="",ct=_,Lt=S;for(let Bt=0;Bt<ut.length;Bt++)ct=x(ut[Bt][0]),Lt=w(ut[Bt][1]),wt+=(Bt?"L":"M")+C(ct)+","+C(Lt);return{d:wt,lx:ct,ly:Lt,flat:Te==="tears"&&!H.run.sim}},V=B(c[0]),G=Y("dmgLineA"),j=Y("dmgAreaA"),q=Y("dmgDotA");G.setAttribute("d",V.d),G.classList.toggle("flat",V.flat),Te==="spread"||V.flat?E(j,!1):(j.setAttribute("d",`${V.d}L${C(V.lx)},${S}L${_},${S}Z`),E(j,!0)),q.setAttribute("cx",C(x(c[0].vt))),q.setAttribute("cy",C(w(h(c[0].cur))));let K=Y("dmgLineB"),F=Y("dmgDotB");if(c.length>1){let H=B(c[1]);K.setAttribute("d",H.d),K.classList.toggle("flat",H.flat),E(K,!0),F.setAttribute("cx",C(x(c[1].vt))),F.setAttribute("cy",C(w(h(c[1].cur)))),E(F,!0)}else E(K,!1),E(F,!1);let O=x(i),tt=C(O);Y("dmgHead").setAttribute("x1",tt),Y("dmgHead").setAttribute("x2",tt),Y("dmgHeadTip").setAttribute("points",`${C(O-3)},3 ${C(O+3)},3 ${tt},7`);let W=Y("damageChart"),rt=Math.round(ae((i-s)/a,0,1)*1e3);W.setAttribute("aria-valuenow",String(rt));let it=c.map(({v:H,cur:Q})=>`${pn[H.tech].short} ${Te==="tears"?H.run.sim?Q.tears+" tears":"no plate tears":Te==="strain"?kf(Q.strain)+" peak strain":Q.spread.toFixed(2)+"x spread"}`).join(", ");W.setAttribute("aria-valuetext",`${Y("clock").textContent}, ${it}`)}function ns(i,t=!1,e=!0){let n=pe[L.scene],s=n.pace[0][0],r=n.end,a=ie??L.t,o=ae(Math.round((a+i)*1e3)/1e3,s,r),l=Math.abs(i*sn()/1200);(t||l<.095)&&(ni=Math.max(ni,l<.0095?3:2)),L.playing=!1,un=!1;for(let c of vt)c.joins=!1;(Math.abs(o-L.t)>1e-6||ie!==null)&&(ie=o,Y("time").value=Math.round((o-s)/(r-s)*1e3)),Le(),qn(e)}function Eh(){let i=Nl();if(i===null)return;let t=pe[L.scene];ni=1,L.playing=!1,un=!1,ie=i;for(let e of vt)e.joins=!1;Y("time").value=Math.round((i-t.pace[0][0])/(t.end-t.pace[0][0])*1e3),Y("note").hidden=!0,Le(),qn(!0)}function Pl(i){let t=pe[L.scene];ie===null&&(Y("time").value=Math.round((i-t.pace[0][0])/(t.end-t.pace[0][0])*1e3));let e=i*sn()/1200,n=Math.abs(e).toFixed(ni);Y("clock").textContent=(e<0&&+n>0?"\u2212":"")+n+" s";let s=ie??i,r=!L.playing&&s<=t.pace[0][0]+1e-6,a=!L.playing&&s>=t.end-1e-6;r?Y("stepBack").setAttribute("aria-disabled","true"):Y("stepBack").removeAttribute("aria-disabled"),a?Y("stepFwd").setAttribute("aria-disabled","true"):Y("stepFwd").removeAttribute("aria-disabled"),Th(),Bh(!1),$r(s),Il(),rp(),b_()}function Ch(i){let t=pe[L.scene];for(let c of vt)if(c.run.bake&&c.run.ready<1){let u=c.run.bake(Ui?1e9:24);if(Ih(`Baking ${Math.round(c.run.ready*100)} %`),!u){if(un)continue;Pl(L.t);return}Y("note").hidden=!0}let e=L.playing?i*A_(L.t)*Xf():0,n=Math.min(t.end,L.t+e),s=Ui?1/0:14;if(ie!==null&&!un&&(n=ie,s=48),un){let c=performance.now(),u=()=>vt.filter(d=>d.joins&&d.run.t<ie&&(d.run.ready??1)>=1);n=ie,$e=0;for(let d of vt)d.seen<-8?(d.joins=!0,d.to(t.pace[0][0])):(d.run.t>ie||!d.joins&&d.run.t<ie)&&d.to(ie,48);for(let d=u();d.length&&(Ui||performance.now()-c<30);d=u())for(let h of d)h.to(Math.min(ie,h.run.t+dp(h.run.t)/60));$e=0}else for(let c of vt){let u=c.to(n,s);u<n&&(n=u)}if(!un&&vt.length>1&&vt[0].run.t!==vt[1].run.t)for(let c of vt)c.run.t>n&&c.to(n,s);let r=!1;if(ie!==null){let c=vt.every(d=>(d.run.ready??1)>=1),u=c&&vt.every(d=>d.run.t>=ie-1e-6);if(u){ie=null,un=!1;for(let d of vt)d.joins=!1;r=!0}Y("note").hidden=u,!u&&c&&(Y("note").textContent=`Solving to ${(ie*sn()/1200).toFixed(1)} s`)}L.t=n;let a=fe.target,o=cp();Yt.u.uStressView.value=L.stress?1:0,Yt.u.uPlateGrid.value=L.plates?1:0,hp(),Yt.u.uDetail.value=ae(sn()/1200,.35,5),Yt.u.uStreak.value=.05;let l=Math.max(0,...vt.filter(c=>!un||c.run.t===n).map(c=>c.story.flash??0));Hr=L.stress?1.1:1.06/(1+l*.0035),i>0&&(is+=(Hr-is)*(1-Math.exp(-i*7)),Math.abs(Hr-is)<.001&&(is=Hr)),Ll(i,!1);for(let c of vt){Yt.u.uTime.value=c.run.t,Dl(n,c),gp(c);let u=performance.now(),[,,d,h]=c.scissor??c.rect;d>0&&h>0&&(Yt.begin(c.tech),Yt.render(c,{focus:a.clone().add(new X(...c.off)),radius:o,exposure:is}),Yt.end()),Rh(c.tech,{...c.tech==="live"&&c.run.replayed?{}:{solve:c.run.cost},skin:c.skinCost,draw:performance.now()-u})}if(Yt.poll((c,u)=>Rh(c,{gpu:u})),r&&(L.playing||($e=0),wl()),L.playing&&ie===null&&!qs()&&n>=t.end-.001){if(L.loop&&!Ui&&!Zr){wl(),y_();return}L.playing=!1,wl(),Le(!1)}!L.playing&&ie===null&&(L.pace!=="cinematic"||Ws)&&($e=0),Pl(n)}function Rh(i,t){if(L.t<.1||!L.playing||ie!==null)return;let e=Wn[L.scene+i]??={};for(let n in t){let s=e[n]??=[];s.push(t[n]),s.length>240&&s.shift()}}var _l=i=>i?.length?[...i].sort((t,e)=>t-e)[i.length>>1]:null;function wl(){Y("fps").textContent=Math.round(Sl)+" fps";let i=_l(Wn[L.scene+L.tech]?.gpu?.slice(-30));vl=L.quality==="auto"&&L.playing&&ie===null&&!document.hidden&&(Sl<42||i>17)&&Sl>4?vl+1:0;let t=Wn[L.scene+L.tech],e=(_l(t?.solve?.slice(-60))??0)+(_l(t?.skin?.slice(-60))??0);L.quality==="auto"&&!Hs&&t?.solve?.length>60&&e>13&&vn!=="low"&&(Hs=vn==="high"?"medium":"low"),vl>4&&wh>.62&&(wh*=.86,vl=0,mi());let n=Y("costs").tBodies[0],s=r=>r===null?"\u2013":r<.095?"<0.1":r<10?r.toFixed(1):Math.round(r);n.replaceChildren(...Object.entries(pn).map(([r,a])=>{let o=Wn[L.scene+r]??{},l=document.createElement("tr");vt.some(u=>u.tech===r)&&(l.className="now");let c=document.createElement("th");c.scope="row",c.textContent=a.short,l.append(c);for(let u of["fps","solve","skin","gpu"]){let d=document.createElement("td");d.textContent=s(_l(o[u])),l.append(d)}return l})),Bh()}var zf;function Bh(i=!0){let t=vt[0]?.s,e=vt.find(s=>s.run.sim),n=e?e.run.tears??0:null;!i&&n===zf||(zf=n,t&&(Y("fine").textContent=`Milliseconds, median. ${t.Q.toLocaleString("en")} plates, ${((vt[0].model.triangles||0)/1e3).toFixed(0)}k triangles`+(e?`, ${n.toLocaleString("en")} tear${n===1?"":"s"}`:"")+(vt.some(s=>s.tech==="baked")?`, ${(vt.find(s=>s.tech==="baked").run.bytes()/1e6).toFixed(1)} MB of keys`:"")+"."+(Yt.timer?"":" This browser hides GPU time.")))}function Le(i=!0){let t=pe[L.scene],e=ph?"Tap":"Click",n=ph?"Double-tap":"Double-click",s=t.makeWell?"move the well":"move the strike point";Y("line").textContent=t.line+` ${e} a plate to inspect it.`+(t.movable?` ${n} to ${s}.`:""),document.querySelectorAll("#scenes button").forEach(f=>f.setAttribute("aria-pressed",f.dataset.scene===L.scene)),document.querySelectorAll("#techniques button").forEach(f=>f.setAttribute("aria-checked",f.dataset.tech===L.tech)),document.querySelectorAll("#pace button").forEach(f=>f.setAttribute("aria-checked",f.dataset.pace===L.pace)),Y("compare").checked=L.compare,Y("other").value=L.other,Y("quality").value=L.quality,Y("stress").checked=L.stress,Y("plates").checked=L.plates,Y("cutaway").checked=L.cutaway,Y("cutControls").hidden=!L.cutaway,Y("loop").checked=L.loop,Y("orbit").checked=L.orbitAuto,document.querySelectorAll("#cutAxis button").forEach(f=>f.setAttribute("aria-checked",String(f.dataset.axis===L.cutAxis))),Y("cutDepth").value=L.cutDepth,Y("cutDepthOut").textContent=L.cutDepth+" %",Y("compareMode").hidden=Y("swapCompare").hidden=!L.compare,document.querySelectorAll("#compareMode button").forEach(f=>f.setAttribute("aria-checked",String(f.dataset.mode==="curtain"===L.wipe)));for(let f of["size","strength","ductility","energy","speed"])Y(f).value=L[f];let r=Ph(),a=sn();Y("sizeOut").textContent=a>=1e3?(a/1e3).toFixed(1)+" km":a+" m",Y("strengthOut").textContent=r.strength.toFixed(2)+"\xD7",Y("ductilityOut").textContent=Math.round(r.ductility*20)+" %",Y("energyOut").textContent=r.energy.toFixed(2)+"\xD7",Y("speedOut").textContent=Xf().toFixed(2)+"\xD7",Y("split").hidden=!L.compare,Y("nameA").textContent=pn[L.tech].name,Y("nameB").textContent=pn[L.other].name,ep(),tp();let o=[L.tech,...L.compare?[L.other]:[]],l={strength:o.every(f=>f==="rigid"),ductility:o.every(f=>f==="rigid"||f==="bent")};for(let f in l)Y(f).disabled=l[f],Y(f).parentElement.classList.toggle("off",l[f]),l[f]&&(Y(f+"Out").textContent="not used here");let c=v_(),u=l.strength&&l.ductility;Y("materials").classList.toggle("off",u),document.querySelectorAll("#materials button").forEach(f=>{f.setAttribute("aria-pressed",String(f.dataset.material===c)),u?(f.setAttribute("aria-disabled","true"),f.title="Not used by rigid sections"):(f.removeAttribute("aria-disabled"),f.title=Xr[f.dataset.material].title)});let d=Y("resetHull");$f()?d.removeAttribute("aria-disabled"):d.setAttribute("aria-disabled","true"),d.title=t.movable?"Reset hull sliders and strike point":"Reset hull sliders",Y("legend").hidden=!L.stress,Y("plateLegend").hidden=!L.plates,Y("plateLegend").classList.toggle("strain",L.stress),Y("play").classList.toggle("paused",!L.playing),Y("play").setAttribute("aria-label",L.playing?"Pause":"Play");let h=Bf(Wr),p=Bf(qr);Y("stepBack").setAttribute("aria-label",`Step back ${h}`),Y("stepBack").title=`Step back ${h} (\u2190, Shift+\u2190 for ${p})`,Y("stepFwd").setAttribute("aria-label",`Step forward ${h}`),Y("stepFwd").title=`Step forward ${h} (\u2192, Shift+\u2192 for ${p})`,Pl(L.t),qn(),i&&Rn()}function D_(){let i=matchMedia("(max-width:1120px),(max-height:480px)");for(let[n,s]of Object.entries(pe)){let r=document.createElement("button");r.type="button",r.dataset.scene=n,r.title=s.name;let a=()=>r.textContent=i.matches?s.short:s.name;a(),i.addEventListener("change",a),r.onclick=()=>{L.scene=n,ei(!1),Rl(),hn()},Y("scenes").append(r)}for(let[n,s]of Object.entries(pn)){let r=document.createElement("button");r.type="button",r.dataset.tech=n,r.setAttribute("role","radio"),r.textContent=s.name;let a=document.createElement("small");a.textContent=s.line,r.append(a),r.onclick=()=>{L.compare&&n===L.other&&(L.other=L.tech),L.tech=n,hn()},Y("techniques").append(r),Y("other").add(new Option(s.name,n))}for(let n of["techniques","pace","compareMode","damageMetric","cutAxis"])Y(n).addEventListener("keydown",s=>{let r={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[s.key];if(!r)return;s.preventDefault();let a=[...Y(n).querySelectorAll("button")],o=a[(a.indexOf(document.activeElement)+r+a.length)%a.length];o.focus(),o.click()});Y("compare").onchange=n=>{L.compare=n.target.checked,L.other===L.tech&&(L.other=L.tech==="rigid"?"live":"rigid"),Pf()},Y("other").onchange=n=>{L.other=n.target.value,L.other===L.tech&&(L.tech=Object.keys(pn).find(s=>s!==L.other)),L.compare=!0,Pf()},Y("swapCompare").onclick=ip,document.querySelectorAll("#compareMode button").forEach(n=>n.onclick=()=>np(n.dataset.mode)),document.querySelectorAll("#damageMetric button").forEach(n=>n.onclick=()=>yp(n.dataset.metric,!0)),Y("damageDetails").addEventListener("toggle",()=>{Y("damageDetails").open&&$r(ie??L.t,!0),Cn.matches&&document.body.classList.contains("open")&&mi()});{let n=Y("damageChart"),s=null,r=!1,a=[0,0],o=(l,c=!1)=>{let u=n.getBoundingClientRect();if(u.width<=0)return;let d=(l-u.left)/u.width*256,h=ae((d-34)/216,0,1),p=pe[L.scene],f=p.pace[0][0];ni=1,L.playing=!1,un=!1;for(let v of vt)v.joins=!1;ie=f+h*(p.end-f),Y("time").value=Math.round(h*1e3),Le(),c&&qn(!0)};n.addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"){if(l.button!==0)return;n.setPointerCapture(l.pointerId),s=l.pointerId,r=!0,Vs=!0,o(l.clientX,!1)}else s=l.pointerId,r=!1,a=[l.clientX,l.clientY]}),n.addEventListener("pointermove",l=>{if(l.pointerId===s){if(!r){let c=l.clientX-a[0],u=l.clientY-a[1];if(Math.abs(u)>8&&Math.abs(u)>=Math.abs(c)){s=null;return}if(Math.abs(c)>8&&Math.abs(c)>Math.abs(u)){r=!0,Vs=!0;try{n.setPointerCapture(l.pointerId)}catch{}o(l.clientX,!1)}return}o(l.clientX,!1)}}),n.addEventListener("pointerup",l=>{if(l.pointerId!==s)return;let c=r;s=null,r=!1,c?(e(),qn(!0)):Math.hypot(l.clientX-a[0],l.clientY-a[1])<=10&&o(l.clientX,!0)}),n.addEventListener("pointercancel",l=>{if(l.pointerId!==s)return;let c=r;s=null,r=!1,c&&(e(),qn(!0))}),n.addEventListener("keydown",l=>{if(l.ctrlKey||l.metaKey||l.altKey)return;let c=pe[L.scene],u=c.pace[0][0];if(l.key==="ArrowLeft"||l.key==="ArrowRight"||l.key==="ArrowUp"||l.key==="ArrowDown"){let d=l.key==="ArrowRight"||l.key==="ArrowUp"?1:-1;l.preventDefault(),ns(d*(l.shiftKey?qr:Wr),l.shiftKey,!l.repeat)}else l.key==="PageDown"||l.key==="PageUp"?(l.preventDefault(),ns(l.key==="PageUp"?1:-1,!1,!l.repeat)):(l.key==="Home"||l.key==="End")&&(l.preventDefault(),ns((l.key==="Home"?u:c.end)-(ie??L.t),!1,!0))})}{let n=Y("curtain"),s=null,r=[0,0],a=0,o=!1,l=0,c=d=>{let h=Y("split").getBoundingClientRect();if(!(h.width<=0)){if(d<=h.left+2){es(0);return}if(d>=h.right-2){es(100);return}es((d-a-h.left)/h.width*100)}};n.addEventListener("pointerdown",d=>{if(d.button!==0&&d.pointerType==="mouse")return;d.stopPropagation(),d.pointerType!=="mouse"&&d.preventDefault(),n.setPointerCapture(d.pointerId);let h=n.getBoundingClientRect();s=d.pointerId,r=[d.clientX,d.clientY],a=d.clientX-(h.left+h.width/2),o=!1,n.classList.add("dragging")}),n.addEventListener("pointermove",d=>{d.pointerId===s&&(!o&&Math.hypot(d.clientX-r[0],d.clientY-r[1])<=3||(o=!0,c(d.clientX)))});let u=d=>{if(d.pointerId===s&&(s=null,n.classList.remove("dragging"),d.type==="pointerup"&&!o&&d.pointerType!=="mouse")){let h=performance.now();h-l<360?(l=0,es(50)):l=h}};n.addEventListener("pointerup",u),n.addEventListener("pointercancel",u),n.addEventListener("dblclick",d=>{d.stopPropagation(),es(50)}),n.addEventListener("contextmenu",d=>d.preventDefault()),n.addEventListener("wheel",mp,{passive:!1}),n.addEventListener("keydown",d=>{if(d.ctrlKey||d.metaKey||d.altKey)return;let h=d.shiftKey?1:5,p={ArrowLeft:L.cut-h,ArrowDown:L.cut-h,ArrowRight:L.cut+h,ArrowUp:L.cut+h,PageDown:L.cut-10,PageUp:L.cut+10,Home:0,End:100}[d.key];p!==void 0&&(d.preventDefault(),es(p))})}for(let n of["size","speed"])Y(n).oninput=s=>{L[n]=+s.target.value,n==="speed"&&Math.abs(L.speed-60)<3&&(L.speed=60),Le()};for(let n of["strength","ductility","energy"])Y(n).oninput=s=>{L[n]=+s.target.value,Le(),M_()};Y("stress").onchange=n=>{L.stress=n.target.checked,Le()},Y("plates").onchange=n=>{L.plates=n.target.checked,Le()},Y("cutaway").onchange=n=>{L.cutaway=n.target.checked,Le()},Y("loop").onchange=n=>Qf(n.target.checked),Y("orbit").onchange=n=>ss(n.target.checked),document.querySelectorAll("#cutAxis button").forEach(n=>n.onclick=()=>{L.cutAxis!==n.dataset.axis&&(L.cutAxis=n.dataset.axis,Le())}),Y("cutDepth").oninput=n=>{L.cutDepth=+n.target.value,Le()},Y("quality").onchange=n=>{L.quality=n.target.value,ei(!1),Mp();for(let s in Wn)delete Wn[s];hn()},document.querySelectorAll("#pace button").forEach(n=>n.onclick=()=>{L.pace=n.dataset.pace,Le()});let t=()=>{if(!L.playing&&L.t>=pe[L.scene].end-.01){hn();return}L.playing=!L.playing,L.playing&&(ni=1),ie!==null&&!un&&(ie=null,Y("note").hidden=!0),Le()};Y("play").onclick=t,Y("again").onclick=()=>hn(),Y("stepBack").onclick=n=>{n.currentTarget.getAttribute("aria-disabled")!=="true"&&ns(-(n.shiftKey?qr:Wr),n.shiftKey,!0)},Y("stepFwd").onclick=n=>{n.currentTarget.getAttribute("aria-disabled")!=="true"&&ns(n.shiftKey?qr:Wr,n.shiftKey,!0)},Y("share").textContent=_h(),Vf.addEventListener("change",()=>{Y("share").classList.contains("copied")||(Y("share").textContent=_h())}),Y("share").onclick=__,Y("firstTear").onclick=Eh,fh.addEventListener("change",Th);let e=()=>{Vs&&(Vs=!1,Th())};Y("time").addEventListener("pointerdown",()=>{Vs=!0}),Y("time").addEventListener("change",e),Y("time").addEventListener("blur",e),addEventListener("pointerup",e),addEventListener("pointercancel",e),Y("time").oninput=n=>{let s=pe[L.scene];ni=1,L.playing=!1,un=!1,ie=s.pace[0][0]+n.target.value/1e3*(s.end-s.pace[0][0]),Le()},Y("more").onclick=()=>{document.body.classList.contains("open")?Gr(!0):(document.body.classList.add("open"),Y("more").setAttribute("aria-expanded","true"),mi(),$r(ie??L.t,!0))},Y("closePanel").onclick=()=>Gr(!0),Y("closeInspect").onclick=()=>{ei(!0),Y("announced").textContent="Plate inspector closed"},Cn.addEventListener("change",()=>{Cn.matches||(Gr(),$r(ie??L.t,!0))}),Y("measure").onclick=N_,Y("exportCsv").onclick=lp,Y("resetHull").onclick=Jf,Y("home").onclick=Rl,Y("savePng").onclick=up,document.querySelectorAll("#materials button").forEach(n=>n.onclick=()=>{n.getAttribute("aria-disabled")!=="true"&&Zf(n.dataset.material)}),document.querySelectorAll("#angles button").forEach(n=>n.onclick=()=>Uh(n.dataset.angle)),addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;if(n.key==="Escape"&&!n.defaultPrevented&&Cn.matches&&!document.body.classList.contains("plain")&&document.body.classList.contains("open")){n.preventDefault(),Gr(!0);return}if(n.key==="Escape"&&!n.defaultPrevented&&!document.body.classList.contains("plain")&&Fe){n.preventDefault(),ei(!0),Y("announced").textContent="Plate inspector closed";return}if((n.key==="ArrowLeft"||n.key==="ArrowRight")&&!n.defaultPrevented&&(n.target.id==="time"||!n.target.matches("input,select,textarea")&&!n.target.isContentEditable&&!n.target.closest('[role="radiogroup"],[role="slider"]'))){n.preventDefault(),ns((n.key==="ArrowRight"?1:-1)*(n.shiftKey?qr:Wr),n.shiftKey,!n.repeat);return}let s=n.key.toLowerCase(),r=n.target.matches("input,select,textarea")||n.target.isContentEditable;if(s==="o"&&!n.repeat&&(!r||n.target.matches("input[type=checkbox]"))&&ss(!L.orbitAuto),!r){if(n.key===" "){if(n.target.matches("button"))return;n.preventDefault(),t()}s==="r"&&hn(),s==="t"&&Eh(),s==="h"&&(document.body.classList.toggle("plain"),mi())}}),addEventListener("resize",mi),document.addEventListener("visibilitychange",()=>{document.hidden?Yr():Rn()}),Gf.addEventListener("change",n=>{Ws=n.matches,Ws&&ss(!1),Rn()}),dn.addEventListener("webglcontextlost",n=>{n.preventDefault(),Yt.lost=!0,Yr(),rp(),Ih("The graphics card dropped the page. Reload to continue.")})}async function N_(){let i={...L};Y("measure").disabled=!0,Zr=!0;for(let t in Wn)t.startsWith(L.scene)&&delete Wn[t];for(let t of Object.keys(pn))Y("measure").textContent=`Measuring ${pn[t].name.toLowerCase()}`,Object.assign(L,{tech:t,compare:!1,pace:"real",speed:60}),hn(),L.t=0,await new Promise(e=>{let n=performance.now(),s=()=>{L.t>4||performance.now()-n>25e3?e():setTimeout(s,100)};s()});Zr=!1,Object.assign(L,{tech:i.tech,compare:i.compare,pace:i.pace,speed:i.speed}),Y("measure").disabled=!1,Y("measure").textContent="Measure all four",hn()}function Mp(){if(Hs=null,L.quality!=="auto"){vn=L.quality;return}let i=g_();vn=ph||Cn.matches||i>5?"low":i>1.9?"medium":"high"}try{Mp(),Yt=new rl(dn,{low:vn==="low"}),D_(),Rl(),hn(Rf,Rf!==null&&Gs&&/^-?\d+\.\d{2}$/.test(Gs.trim())?2:1),window.lab={state:L,stage:Yt,costs:Wn,scenarios:pe,get views(){return vt},get goal(){return ie},firstTear:Nl,jumpFirstTear:Eh,step:ns,restart:hn,resetHull:Jf,material:Zf,controls:Rl,angle:Uh,cut:es,compareMode:np,swapCompare:ip,damageMetric:yp,damageCsv:op,exportCsv:lp,loop:Qf,inspect:(i,t)=>i===void 0?Fe&&Mh()?kr(Mh(),Fe.plate,sn()):null:C_(i,t),inspectAt:Sh,cutaway(i,t,e){typeof i=="boolean"&&(L.cutaway=i),(t==="side"||t==="slice")&&(L.cutAxis=t),typeof e=="number"&&Number.isFinite(e)&&(L.cutDepth=Math.round(ae(e,0,100))),Le()},link:El,savePng:up,get orbit(){return fe},tier:()=>vn,seek(i,t=1/30){for(;L.t<i-1e-6;){L.t=Math.min(i,L.t+t);for(let e of vt)e.run.bake&&e.run.bake(1e9),e.to(L.t)}L.playing=!1,Ch(0),Le()},draw:Ch,sync:Le,rebuild:Lh},Rn()}catch(i){console.error(i),Ih("This page needs WebGL 2 with float textures.")}
